import {chart} from '../下半段/make.mjs';
import {rides} from '../下半段/dynamics.mjs';
import {words} from '../下半段/acting.mjs';
import {shadow} from '../下半段/aside.mjs';
import {beat as q,line} from './line.mjs';
import {work as root} from './session.mjs';
import {total,choice,tail as decay} from './finish.mjs';
import {page,singPage} from '../pages.mjs';
import {writeSong} from '../ustx.mjs';
import {BPM,name,check} from '../ink.mjs';
import {sing} from '../phrase.mjs';
import {hello,gift} from '../第二版/song.mjs';
import {take} from '../第三版/sing.mjs';
import {harmony} from '../第三版/foot.mjs';
import {side,echo} from '../第二版/side.mjs';
import {chorusWords,answer} from '../chorus.mjs';
import fs from 'node:fs';

const [out=root+'/score.ustx',guide]=process.argv.slice(2);
const [hi,lo]=chorusWords();
const lead=[page('右、右、上',8,hello(6)),page('バラのひとつ下',16,gift(6)),page('五文字',24,take('Y4')),page('待って',32,hi),page('三歩',40,lo)];
const back=[page('こんばんは',8,side(6)),page('あたしに？',16,echo(6)),page('書き足した',24,harmony(0).slice(1)),page('横顔',32,answer())];
const breath=page('息',31,[{t:6.775,ns:[{sy:'息1',k:57,t:6.775,d:2,vel:102,level:0,vol:105,cut:-17}]}]);
for(let [b,k,title] of chart.slice(0,-1)){
 lead.push(page(title,b,words(k)));
 if(k!=='I2'&&k!=='R2')back.push(page(title+' ・和声',b,shadow(k)));
}
lead.push(page('ひとつ下',140,line(choice.code)));
for(let ps of [lead,back])check(ps.flatMap(p=>p.ns));
const data=[lead,back,[breath]];
const partTitles=['主唱','和声','息'];
// OpenUtau has its own audition mix. The REAPER takes are dry, with separate volume lanes.
// Add the same ride to DYN for playback with the instrumental, once, in tenths of a dB.
function preview(project){
 const faders=rides.far;
 for(const part of project.voice_parts){
   if(part.track_no>1)continue;
   let dyn=part.curves.find(c=>c.abbr==='dyn');
   if(part.name==='ひとつ下'&&part.track_no===0){
     dyn.ys=dyn.ys.map(y=>Math.max(-240,y+Math.round(10*choice.gain)));continue;
   }
   const column=part.track_no===0?2:3;
   dyn.ys=dyn.ys.map((y,i)=>{
     const t=(part.position+dyn.xs[i])/1920-77;
     const j=faders.findIndex(a=>a[0]>=t);
     if(j<=0)return y;
     const left=faders[j-1],right=faders[j],u=(t-left[0])/(right[0]-left[0]);
     const coeff=(1-u)*10**(left[column]/20)+u*10**(right[column]/20);
     return Math.max(-240,y+Math.round(200*Math.log10(coeff)));
   });
 }
 project.comment+=' 「ありがとう」のフェードは試聴用のDYNに反映。';
 return project;
}
const tail=(total+1)*q*16+decay;
writeSong(out,BPM,name,data.map((ps,i)=>({name:'重音テト • '+partTitles[i],items:ps.map(p=>singPage(p,16))})),{
 tunings:[sing,sing,sing],volumes:[-4.1,-17.3,-19.5],guide,end:tail,notes:'ひとつ前のセーブ　E♭・168 BPM　演奏は2小節目から。'});
if(guide)fs.writeFileSync(out,JSON.stringify(preview(JSON.parse(fs.readFileSync(out,'utf8')))));
for(let [i,ps]of data.entries()){
 console.log(partTitles[i],ps.reduce((n,p)=>n+p.ns.length,0));
}
const pad=x=>String(x).padStart(2,'0'),time=t=>{
 const n=Math.max(0,Math.round(100*((t+4)*q-.29)));
 return pad(Math.floor(n/6000))+':'+pad(Math.floor(n/100)%60)+'.'+pad(n%100)
};
function lrc(from,where){
 const events=lead.flatMap(p=>p.seq).filter(r=>r.t>=from*16).map(r=>[r.t,r.jp,r.zh]);
 for(const bar of [48,87,124,143.25])if(bar>=from)events.push([bar*16,'','']);
 events.sort((a,b)=>a[0]-b[0]);
 const rec=['[ti:ひとつ前のセーブ]','[ar:重音テト]','[offset:0]'];
 if(!from)rec.push('[00:00.00]ひとつ前のセーブ　/　上一个存档');
 for(let [t,jp,zh]of events)rec.push('['+time(t-from*16)+']'+(jp?jp+'　/　'+zh:''));
 fs.writeFileSync(where,rec.join('\r\n')+'\r\n');
}
lrc(0,root+'/whole.lrc');lrc(120,root+'/outro.lrc');
fs.writeFileSync(root+'/guide.json',JSON.stringify(data.map(ps=>ps.map(({name,bar,ns})=>({name,bar,ns})))));

