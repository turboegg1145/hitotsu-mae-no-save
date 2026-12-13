// Batch frontend to the public OpenUtau.Core 0.1.576 phrase renderer.
// Keep UI callbacks on their original thread, as the Avalonia host normally would.
using System;
using System.Text;
using System.Linq;
using System.IO;
using System.Globalization;
using System.Threading;
using System.Threading.Tasks;
using System.Collections.Concurrent;
using OpenUtau.Classic;
using OpenUtau.Core;
using OpenUtau.Core.Render;
using OpenUtau.Core.Ustx;
using OpenUtau.Core.Util;
using Format = OpenUtau.Core.Format.Ustx;
using NAudio.Wave;
using Serilog;

public sealed class Callbacks : SynchronizationContext {
    public readonly BlockingCollection<Action> queue = new();
    public override void Post(SendOrPostCallback cb, object arg) => queue.Add(()=>cb(arg));
    public void Until(Func<bool> done) {
        var end = DateTime.UtcNow.AddMinutes(2);
        while (!done()) {
            if (DateTime.UtcNow > end) throw new TimeoutException("Phonemizer/phrase builder timed out.");
            if (queue.TryTake(out var action, 20)) action();
        }
        Pump();
    }
    public void Pump() {
        while(queue.TryTake(out var run)) run();
    }
}
public static class StartupHook {
    static readonly Callbacks ui = new();
    public static void Initialize() {
        int status = 0;
        try {
            Encoding.RegisterProvider(CodePagesEncodingProvider.Instance);
            CultureInfo.DefaultThreadCurrentCulture = CultureInfo.InvariantCulture;
            SynchronizationContext.SetSynchronizationContext(ui);
            Log.Logger = new LoggerConfiguration().MinimumLevel.Warning().WriteTo.Console().CreateLogger();
            Run(Environment.GetCommandLineArgs().Skip(1).ToArray());
        } catch(Exception ex) {
            Console.Error.WriteLine(ex); status=1;
        }
        Environment.Exit(status);
    }
    static void Run(string[] args) {
        var doc = DocManager.Inst;
        if (int.TryParse(Environment.GetEnvironmentVariable("OU_THREADS"),out var threads)) Preferences.Default.NumRenderThreads=Math.Clamp(threads,1,4);
        ToolsManager.Inst.Initialize();
        doc.Initialize(Thread.CurrentThread, TaskScheduler.FromCurrentSynchronizationContext());
        doc.PostOnUIThread = action => ui.queue.Add(action);
        SingerManager.Inst.Initialize();
        foreach(var s in SingerManager.Inst.Singers.Values) {
            s.EnsureLoaded();
            Console.WriteLine($"OpenUtau {System.Reflection.Assembly.GetEntryAssembly().GetName().Version}  {s.Id}  loaded={s.Loaded}");
        }
        if (args.Length==0) return;
        var project=Format.Load(Path.GetFullPath(args[0]));
        doc.ExecuteCmd(new LoadProjectNotification(project));
        var parts=project.parts.OfType<UVoicePart>().ToArray();
        var singers = project.tracks.Where(t=>parts.Any(p=>p.trackNo==t.TrackNo)).ToArray();
        foreach (var guide in project.parts.OfType<UWavePart>()) {
            if (!File.Exists(guide.FilePath) || guide.Duration <= 0) throw new Exception("Missing guide: "+guide.FilePath);
            Console.WriteLine($"Guide: {guide.FilePath}  {guide.fileDurationMs:F3} ms.");
        }
        foreach (var t in singers) {
            Console.WriteLine($"{t.TrackName} {t.PhonemizerTag} {t.RendererSettings.Renderer}");
            if (t.Singer?.Loaded != true) throw new Exception("Missing singer: "+t.singer);
        }
        Console.WriteLine(string.Join(" | ",project.tracks[0].VoiceColorExp.options.Select((s,i)=>i+"="+s)));
        ui.Until(()=>parts.All(p=>p.PhonemesUpToDate));
        int errors=0, count=0;
        string dest=args.Length>1?Path.GetFullPath(args[1]):Path.GetDirectoryName(project.FilePath);
        Directory.CreateDirectory(dest);
        using (var log = File.CreateText(Path.Combine(dest,"phones.tsv"))) {
            log.WriteLine("track\tpart\ttime_ms\tduration_ms\tpreutter_ms\tkey\tlyric\talias\tstatus");
            foreach(var p in parts) {
                foreach (var n in p.notes.Where(n=>n.Error)) {
                    Console.Error.WriteLine($"Note error {p.name}: {n}"); errors++;
                }
                foreach(var ph in p.phonemes) {
                    count++;
                    log.WriteLine($"{p.trackNo}\t{p.name}\t{ph.PositionMs:F2}\t{ph.DurationMs:F2}\t{ph.preutter:F2}\t{ph.Parent.tone}\t{ph.Parent.lyric}\t{ph.phonemeMapped}\t{(ph.Error?"ERROR":"OK")}");
                    if (ph.Error || ph.oto==null) {
                        Console.Error.WriteLine($"Unmapped in {p.name} @ {ph.PositionMs:F1}: {ph.Parent.lyric} -> {ph.phoneme} / {ph.ErrorException}"); errors++;
                    }
                }
            }
        }
        Console.WriteLine($"{parts.Length} parts, {parts.Sum(p=>p.notes.Count)} notes, {count} phones, {errors} errors.");
        if(errors>0||count<1) throw new Exception("Fix source before rendering.");
        ui.Until(()=>parts.All(p=>p.renderPhrases.Count>0));
        if(args.Length>2 && args[2]!="-") Format.Save(Path.GetFullPath(args[2]),project);
        if(args.Contains("--check")) return;
        var progress = new OpenUtau.Core.Render.Progress(count);
        var cancel = new CancellationTokenSource();
        int length=(int)Math.Ceiling(project.timeAxis.TickPosToMsPos(project.EndTick)*44.1)+44100;
        foreach(var t in singers) {
            var data=new float[length];
            var filename=Path.Combine(dest,$"Teto_{t.TrackNo+1:00}.wav");
            int offsetMax=0;
            foreach(var p in parts.Where(p=>p.trackNo==t.TrackNo)) {
                Console.WriteLine($"{t.TrackName} {p.name}   {p.renderPhrases.Count} phrases");
                foreach(var phrase in p.renderPhrases.ToArray()) {
                    var res=t.RendererSettings.Renderer.Render(phrase,progress,t.TrackNo,cancel,true).GetAwaiter().GetResult();
                    if(res.samples==null || res.samples.Length==0) throw new Exception("No samples at "+phrase.position);
                    int first=(int)Math.Round((res.positionMs-res.leadingMs)*44.1);
                    for(int i=Math.Max(-first,0);i<res.samples.Length && first+i<data.Length;i++) data[first+i]+=res.samples[i];
                    offsetMax=Math.Max(offsetMax,first+res.samples.Length);
                    ui.Pump();
                }
            }
            float peak=0;
            foreach(float x in data) peak=Math.Max(peak, Math.Abs(x));
            if(!float.IsFinite(peak) || peak<0.0001) throw new Exception("Silent or invalid output: "+filename);
            using var writer=new WaveFileWriter(filename,WaveFormat.CreateIeeeFloatWaveFormat(44100,1));
            writer.WriteSamples(data,0,Math.Min(length, offsetMax+22050));
            Console.WriteLine($"{filename}   peak {20*Math.Log10(peak):F1} dBFS");
        }
    }
}
