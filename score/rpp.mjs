import fs from 'node:fs';
import path from 'node:path';
const bpm=168,sections=[],time=u=>u*15/bpm,bars=0,U=240,PPQ=960;
export const root=process.cwd();
export const db=x=>Number((10**(x/20)).toFixed(9));
export const col=x=>(x&255)<<16|(x&65280)|((x>>16)&255)|0x1000000;
const fix=t=>Number(t.toFixed(9));
const tabs=(s,n)=>s.trim().split('\n').map(x=>' '.repeat(n)+x).join('\n');
const q=name=>'"'+String(name).replaceAll('"','’')+'"';
const hx=v=>Math.round(v).toString(16).padStart(2,'0');
const data=(b)=>b.toString('base64').match(/.{1,120}/g).join('\n');
const names={pearl:'Black Pearl 2023',green:'Green Twang',black:'Black Twang',greenmuted:'Green Staccato',blackmuted:'Black Staccato',bridge:'Behind the Bridge',bass:'Growlybass Clean',basspick:'Growlybass Vicious',piano:'Salamander C5'};
names.solo='Green Lead';
export function player(key){
 if(!names[key])throw Error('Instrument '+key);
 return '<CLAP "CLAPi: '+names[key]+' (SFZ | Migimimi)" local.migimimi.sfizz.'+key+' ""\n  CFG 4 0 0 ""\n  <OUT_PINS\n  >\n>';
}
export function surge(preset){
 const dir=process.env.SURGE_DATA_HOME;
 if(!dir) return '<CLAP "CLAPi: Surge XT (Surge Synth Team)" org.surge-synth-team.surge-xt "'+preset.split('/').at(-1)+'"\n  CFG 4 0 0 ""\n>';
 const s=fs.readFileSync(path.join(dir,'patches_factory',preset+'.fxp'));
 if(s.toString('ascii',60,64)!=='sub3')throw Error('Invalid patch '+preset);
 return '<CLAP "CLAPi: Surge XT (Surge Synth Team)" org.surge-synth-team.surge-xt "'+preset.split('/').at(-1)+'"\n  CFG 4 0 0 ""\n  <OUT_PINS\n  >\n  <STATE\n'+tabs(data(s.subarray(60)),4)+'\n  >\n>';
}
export function js(fx,values=[],title=''){
 return '<JS '+q(fx)+' '+q(title)+'\n  '+values.map(x=>typeof x==='string'&&x.includes(' ')?q(x):x).join(' ')+' - - - - - - - -\n>';
}
// ReaLimit configuration from a native 7.86 project with true peak enabled,
// high quality mode and 19.4 dB/s release. VST state stores the two dB values
// as doubles, separate from the normalized parameters exposed to ReaScript.
export function realimit(threshold=-7.4,ceiling=-1.25){
 if(!(threshold>=-60&&threshold<=12&&ceiling<=0&&ceiling>=-24))throw Error('Invalid limiter values');
 const chunk=Buffer.from('AwAAAAEAAAAAAAAAmpkdwAAAAID///O/AgAAAAAAAAAAAAAAAAAAAJdOmiIoVLs/','base64');
 chunk.writeDoubleLE(threshold,8);
 chunk.writeDoubleLE(ceiling,16);
 return `<VST "VST: ReaLimit (Cockos)" realimit.vst.so 0 "" 1919708532<565354726C6D747265616C696D697400> ""
  dG1scu5e7f4CAAAAAQAAAAAAAAACAAAAAAAAAAIAAAABAAAAAAAAAAIAAAAAAAAAMAAAAAEAAAAAABAA
  ${data(chunk)}
  AAAQAAAA
>`;
}
export function chain(fx,master=false){
 if(!fx?.length)return '';
 return '<'+(master?'MASTER':'')+'FXLIST\n  SHOW 0\n  LASTSEL 0\n  DOCKED 0\n'+fx.map(f=>tabs('BYPASS 0 0 0\n'+f+'\nWAK 0 0',2)).join('\n')+'\n>';
}
export function wave(file,name,from=0,len=time(bars*16),offset=0,gain=0,fade=.003,fadeout=.012,rate=1) {
 return '<ITEM\n  POSITION '+fix(from)+'\n  LENGTH '+fix(len)+'\n  LOOP 0\n  BEAT 0\n  FADEIN 1 '+fade+' 0 1 0 0\n  FADEOUT 1 '+fadeout+' 0 1 0 0\n  NAME '+q(name)+'\n  SOFFS '+fix(offset)+'\n  PLAYRATE '+rate+' 0 0 -1 0 0.0025\n  VOLPAN '+db(gain)+' 0 1 -1\n  <SOURCE WAVE\n    FILE '+q(file)+'\n  >\n>';
}
export function envelope(field,points){
 const gain=field.startsWith('VOL');
 return '<'+field+'\n  ACT 1 -1\n  VIS 0 1 1\n  LANEHEIGHT 0 0\n  ARM 0\n  DEFSHAPE 0 -1 -1\n'+points.map(([u,v,shape=0])=>'  PT '+fix(time(u))+' '+(gain?db(v):v)+' '+shape).join('\n')+'\n>';
}
export function track({name,level=0,pan=0,color=0x486aa8,fx=[],items=[],envs=[],select=false,mute=false,folder=0,send=1,receive=[],height=0}){
 const out=['<TRACK','  NAME '+q(name),'  PEAKCOL '+col(color),'  VOLPAN '+db(level)+' '+pan+' -1 -1 1','  MUTESOLO '+(+mute)+' 0 0','  ISBUS '+(folder>0?'1 1':folder<0?'2 '+folder:'0 0'),'  SEL '+(+select),'  TRACKHEIGHT '+height+' 0 0 0 0 0 0','  NCHAN 2','  FX 1','  MAINSEND '+send+' 0'];
 for(const [i,v,p=0] of receive)out.push('  AUXRECV '+i+' 0 '+db(v)+' '+p+' 0 0 0 0 0 -1:U 0 -1 ""');
 for(const e of envs)out.push(tabs(e,2));
 if(fx.length)out.push(tabs(chain(fx).replace('<FXLIST','<FXCHAIN'),2));
 for(const item of items)out.push(tabs(item,2));
 return out.join('\n')+'\n>';
}
export function project({target='build',pattern='test',start=0,duration=time(bars*16),stems=0,bits=24,tracks=[],fx=[],markers=false,notes=[],level=0,fade=0,zoomp=9}){
 let header=['<REAPER_PROJECT 0.1 "7.86/linux-x86_64" 0','  <NOTES 0 2',...notes.map(s=>'    |'+s),'  >','  RIPPLE 0','  AUTOXFADE 1','  PANLAW 1','  PANMODE 3','  GRID 3199 8 1 8 1 0 0 0 1 0 0 0','  TIMEMODE 1 5 -1 30 0 0 -1','  CURSOR 0','  ZOOM '+zoomp+' 0 0','  VZOOMEX 6 0','  RECORD_PATH "Audio" ""','  SAMPLERATE 48000 1 0','  RENDER_FILE '+q(path.isAbsolute(target)?target:target),'  RENDER_PATTERN '+q(pattern),'  RENDER_FMT 0 2 48000','  RENDER_1X 0 0','  RENDER_RANGE 0 '+fix(start)+' '+fix(start+duration)+' 0 0','  RENDER_RESAMPLE 9 0 1','  RENDER_ADDTOPROJ 0','  RENDER_STEMS '+stems,'  RENDER_DITHER 0','  <RENDER_CFG','    '+(bits===32?'ZXZhdyAAAA==':'ZXZhdxgAAA=='),'  >','  TEMPO '+bpm+' 4 4','  MASTER_VOLUME '+db(level)+' 0 -1 -1 1','  MASTER_FX 1'];
 if(bits===24)header[header.indexOf('  RENDER_DITHER 0')]='  RENDER_DITHER 1';
 if(markers)sections.forEach(([m,n,c],i)=>header.push('  MARKER '+(i+1)+' '+fix(time(m*16))+' '+q(n)+' 0 '+col(c)+' 1 B'));
 if(fx.length)header.push(tabs(chain(fx,true),2));
 return header.join('\n')+'\n'+tracks.map(t=>tabs(track(t),2)).join('\n')+'\n>\n';
}
