// Quarter-note timing is host-independent. Use the OpenUtau API (Studio/Voice.cs)
// for actual VCV mapping, resampling and export. All times in this file are
// relative to a 480 PPQ OpenUtau score.
import fs from 'node:fs';
import path from 'node:path';
export function writeSong(dst,bpm,name,parts,{guide=null,end=0,notes='',tunings=[],volumes=[]}={}){
 const bank='重音テト OU用日本語統合ライブラリー',phon='OpenUtau.Plugin.Builtin.JapanesePresampPhonemizer';
 const project={name,comment:notes,ustx_version:'0.10',key:0,bpm,time_signatures:[{bar_position:0,beat_per_bar:4,beat_unit:4}],tempos:[{position:0,bpm}],
 tracks:parts.map((p,i)=>({singer:bank,phonemizer:phon,track_name:p.name,track_color:['Red','Orange','Blue','Purple'][i],volume:volumes[i]??(i?-14:-4),pan:0,renderer_settings:{renderer:p.engine??'WORLDLINE-R1.1'}})),voice_parts:[],wave_parts:[]};
 for(const [idx,part] of parts.entries()){
  const mod=tunings[idx];
  for(const [base,label,lines] of part.items){
   const para={name:label,position:Math.round(480*base),track_no:idx,notes:[],curves:[]};
   const curves={};let last;
   for(const [i,n] of lines.entries()){
    const t=Math.round(n.t*480)-para.position,d=Math.round((n.t+n.d)*480)-para.position-t;
    const ms=d*60000/(bpm*480),dy=last?.tone-n.k;
    const linked=last&&t===last.position+last.duration;
    if(t<0||d<30||last&&t<last.position+last.duration)throw Error('length '+JSON.stringify(n));
    const pts=[],expr=[],press=(abbr,value)=>expr.push({abbr,index:0,value:Math.round(value)});
    function pt(x,y,shape='io'){pts.push({x:Math.round(x),y:+y.toFixed(3),shape})}
    const sweep=(abbr,...ar)=>{const cv=curves[abbr]??=new Map();for(let [f,v] of ar)cv.set(Math.max(0,5*Math.round((t+f*d)/5)),Math.round(v))};
    let vib={length:0,period:155,depth:22,in:35,out:40,shift:3,drift:0};
    const note={position:t,duration:d,tone:n.k,lyric:n.sy,pitch:{data:pts,snap_first:!!linked},tuning:0,vibrato:vib,phoneme_expressions:expr};
    mod({idx,i,n,note,ms,dy,linked,last,pts,pt,press,sweep,vib,next:lines[i+1]});
    if(pts.some((p,j)=>j&&p.x<=pts[j-1].x))throw Error('pitch curve '+n.t+' '+JSON.stringify(pts));
    para.notes.push(note);last=note;
   }
   for(let [abbr,data] of Object.entries(curves)){let xs=Array.from(data.keys()).sort((x,y)=>x-y);para.curves.push({abbr,xs,ys:xs.map(x=>data.get(x))})}
   para.duration=last.position+last.duration;
   project.voice_parts.push(para);
  }
 }
 if(guide){
  if(!fs.existsSync(guide))throw Error('Guide missing');
  project.tracks.push({track_name:'练习伴奏',phonemizer:'OpenUtau.Core.DefaultPhonemizer',volume:-10,pan:0,track_color:'Green'});
  project.wave_parts.push({name:'Backing',position:0,track_no:parts.length,relative_path:path.relative(path.dirname(path.resolve(dst)),path.resolve(guide)),file_duration_ms:end*1000});
 }
 fs.writeFileSync(dst,JSON.stringify(project));
}

