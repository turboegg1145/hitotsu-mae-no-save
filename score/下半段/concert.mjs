import path from 'node:path';
import fs from 'node:fs';
import {setup} from '../第三版/bed.mjs';
import {lilt} from '../第三版/balance.mjs';
import {strip,patch,realimit,wave} from '../midi.mjs';
import {root,q,layout} from './form.mjs';
import {pitches} from '../ink.mjs';
export const voxdir=(dir,i=1)=>path.resolve(root,dir,'Teto_0'+i+'.wav');
export const performances={
 I2:['IV',0],I1:['IV',3],I0:['IG',0],G3:['IV',1],G2:['IG',1],U3:['IV',2],U1:['IG',2],U2:['IG',3],
 J1:['FK',0],J0:['FV',0],K0:['FK',1],K2:['FV',1],D1:['FV',2],D0:['FK',2],
 E3:['End',0],E4:['End',1],E5:['End',2],E0:['End',3],
 W2:['WV',0],W4:['WV',1],W5:['WQ',1],W6:['WQ',0],
 R0:['RA',0],R2:['RA',1],R3:['RA',2],R5:['RB',0],R6:['RB',1],R4:['RB',2],T6:['TP',0],T8:['TP',1],T9:['TP',2],T5:['TV',0],T3:['TV',1],T1:['TV',2],S4:['SV',0],S3:['SV',1],S2:['SV',2],P0:['PV',0],P1:['PV',1]
};
export function head(leadIn=true){
 const {a,bar,extra,cue,hook}=setup(16);
 if(!leadIn){
   for(const p of a.parts){p.a.length=0;p.events.length=0}
   for(const x of extra)if(x.items)x.items.length=0;
 }
 if(leadIn){
  cue(24,'Y4',0);hook(32);lilt(a,extra,24,32,1);
  for(const [n,k] of [[0,'右、右、上'],[4,'もう一度'],[8,'こんにちは'],[12,'お城は北'],[16,'おや、おや'],[20,'ひとつ下'],[22,'やくそう'],[23.875,'それでいいのに'],[25.875,'それがいいのに'],[27.875,'書き足した'],[30,'たった五文字'],[31.5,'あっ'],[32,'待って'],[36,'だって'],[39.625,'ひとつ前のセーブ'],[44,'残り四文字']])a.mark(n,k);
 }
 a.dub=a.parts.find(p=>p.id==='dub');
 a.tracks.dub=a.dub;
 const {T,parts}=a;
 const val=key=>pitches(key).map(n=>n+a.K);
 function mic(at,key,track=0,gain=0,opt={}){
   let [dir,i]=performances[key]??[opt.dir,0];
   let d=opt.bars??8;
   const start=opt.start??-5.98,end=opt.end??16*d+.1;
   const file=voxdir(dir,opt.channel);
   const label=opt.caption??key;
   const u=opt.offset??6+i*160;
   const dt=opt.delay??0;
   // Local vocal files are resolved at export, after the score has been assembled.
   extra[track].items.push(wave(file,label,(bar(at)+start)*q+dt,(end-start)*q,(u+start)*q,gain,opt.fi??.021,opt.fo??.039));
 }
 function piano(){
   if(a.piano)return a.piano;
   const part=a.part('21 Salamander','piano',5.12,.01,0x94b368,[strip(0,76,13800,280,-1.52,.87,2210,.78,1,.48,-23,1.81,24,110,.67,1,104)]);
   part.id='piano';part.room=-13.65;part.ctl(0,72,26);
   a.piano=part;a.tracks.piano=part;return part;
 }
 function snip(labels,from,end,tf=()=>true){
   let list=labels==='*'?parts:labels.split(' ').map(s=>a[s]);
   for(let p of list)if(p)for(let i=p.a.length-1;i>=0;i--){
     let n=p.a[i];
     if(n[0]>=from-.09&&n[0]<end-.105&&tf(n,p))p.a.splice(i,1)
   }
 }
 function tune(labels,from,end,f){
   snip(labels,bar(from),bar(end),(n,p)=>{f(n,p,(n[0]-bar(from))/16);return false})
 }
 function adjust(labels,from,end,f){
   tune(labels,from,end,(n,p,u)=>n[3]=Math.max(1,Math.min(127,Math.round(n[3]*(typeof f==='number'?f:f(n,p,u))))));
 }
 function save(id,bars,{release=false,guide=false,from=12,tail=1.56,master,filter=null,tracks=()=>true,extraFX=[],notes=[],onlyMarks=false}={}){
   let mix=parts.filter(p=>p.a.length&&(filter?filter(p):true));
   let audio=extra.filter(p=>(p.items?.length||p.receive)&&tracks(p)).map(p=>({...p}));
   let all=mix.concat(audio),room=audio.find(p=>p.receive);
   const refs=[a.orb,a.dub,a.rose,extra[0]];
   if(room)room.receive=room.receive.flatMap(([,d],i)=>{
      let j=all.findIndex(p=>p===refs[i]||p.name&&p.name===refs[i].name);
      return j<0?[]:[[j,d]];
   });
   if(guide)audio=audio.map(p=>({...p,items:[]}));
   const m=master??[strip(0,28,18000,601,-1.16,.68,2214,.65,.8,.13,-11,1.48,26,102,.8,.51,103),patch('Wings',2.46,4400,.83,2.82,5,3140,.92),...extraFX,realimit(-6.35,-1.28)];
   a.save(root,id,bar(bars),{marks:a.marks.sort((u,v)=>u[0]-v[0]),tail,filter:p=>mix.includes(p),release,pre:from,notes,master:m,extra:audio,
      room:{send:mix.map(p=>p.room).concat(audio.map(p=>p.room??-15.5)),fx:[1.04,17,6030,295,14,3,22,12,-1.4]}
   });
 }
 return Object.assign(a,{extra,adjust,tune,snip,mic,pianoPart:piano,concert:save,val});
}
export const backings={R2:['HI',0],G3:['HI',1],G2:['HI',2],U3:['HI',3],U1:['HI',4],J1:['HF',0],K2:['HF',1],D1:['HF',2],E4:['HF',3],J0:['HA',0],K0:['HA',1],U2:['HA',2]};
export function shade(a,at,k,track=4,vol=0,opt={}){
  if(!backings[k])return;
  let [dir,i]=backings[k];
  a.mic(at,k+'h',track,vol,{caption:'重ね '+k,dir,offset:i*160+12,delay:.008,start:-4,...opt});
}
