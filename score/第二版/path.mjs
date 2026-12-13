// The first beat of the vocal page can be located without hearing the drums.
import {stage,vox} from '../palette.mjs';
import {BPM,name,base,pitch,pitches,cache as old} from '../ink.mjs';
import {strip,realimit,patch,wave} from '../midi.mjs';
import {envelope} from '../rpp.mjs';
import {chorusBand} from '../band.mjs';
import path from 'node:path';
export {pitch,pitches,old,strip,realimit,patch,wave,vox,BPM,name,base,chorusBand};
export const cache=old+'/v2',V=(v,i=1)=>path.resolve(cache,v,'Teto_0'+i+'.wav');
export const build=(real=true,pre=4)=>{
 const a=stage({real,pre}),{bar,part,hit,ch,T}=a;
 function more(id,title,inst,vol,pan,col,room,extras=[]){
  const p=part(title,inst,vol,pan,col,extras);p.id=id;p.room=room;
  a.tracks[id]=p;a[id]=p;
 }
 more('orb','18 Marble',patch('Glass',4,-13.2,2.3,179,54,64,5890,1.8,.243,4,7,6,2,0,24),-2.21,-.03,0x59bedc,-14,[strip(0,171,10200,680,-1.6,1,3190,-1.84,.95,.4,-19,2.3,9.1,63,1.1,1.44,105),patch('Wings',1.03,5360,1.46,1.8,18,1600,1.05)]);
 more('rose','19 Bud',patch('Glass',5,-15.7,3.4,347,8,229,7990,.6,.4,4,0,5,2,0,21),-3.09,.27,0xe699a7,-13,[strip(0,256,12900,589,-1.5,1,3230,-1.12,1,.54)]);
 // A note, paired with the fingertip on a button. No material from a game.
 function click(t,v=92){a.menu.n(t,.4,55,v)}
 function song(t,ps,ts,octave=0,v=89,p=a.bit){
  if(!p)return;
  let ns=pitches(ps);
  if(ns.length!==ts.length)throw Error('line '+ps);
  for(let [i,[u,d,g]] of ts.map(r=>Array.isArray(r)?r:[r]).entries()){
    p.n(t+u,d??1.36,ns[i]+octave*12+a.K,g??v);
  }
 }
 function roll(t,ps,ts,v=84,p=a.pluck,octave=1){
   song(t,ps,ts.map((z,i)=>[z,i===ts.length-1?1.34:.89,v-i*2]),octave,v,p);
 }
 function flip(t,octave=1,v=92){
  song(t,'g g C',[[0,.64,v-3],[1.43,.69,v-7],[2.89,1.41,v+2]],octave,v,a.bit);
  song(t+.04,'g g C',[[0,1.14],[1.43,1.24],[2.89,1.83]],octave-1,v-7,a.rose);
 }
 // Real bass samples extend down to A1 in MIDI numbering, including the octave offset.
 function bass(t,label,seq,flags={}){
   let r=ch(label).bass;
   for(let [u,d,add=0,v=101] of seq){
      let p=typeof add==='number'?r+add:pitch(add)+a.K;
      if(p<28)p+=12;
      if(!flags.noSub)a.sub.n(t+u+.016,d,p,v+(flags.sub||0));
      if(!flags.noBass&&a.finger){
        let f=p<33?p+12:p;
        a.finger.n(t+u+.044,d-.011,f,v+(flags.fing||0));
      }
   }
 }
 function stab(t,n,seq,which=a.key,len=2,level=0){
   if(!which)return;
   let notes=typeof n==='string'?ch(n).mid:n;
   for(let [i,s] of seq.entries()){
    let [u,d=len,v=84,up=false]=Array.isArray(s)?s:[s];
    hit(which,t+u+.02,d,notes,v+level,up,.027);
   }
 }
 function drum(t,ps,layer,kit=a.kit){ // [onset, velocity, sound] with an optional second layer
   for(let [u,v,k] of ps){
    if(kit)kit.n(t+u+.018,.34,k,v);
    if(layer)a.box.n(t+u,.43,k,Math.round(v*layer));
   }
 }
 function fade(ids,points){
   let env=envelope('VOLENV2',points.map(([b,v,off=0])=>[bar(b)+off,v,0]));
   for(let id of ids.split(' '))if(a[id])a[id].opts.envs=[env]
 }
 function mark(b,title,off=0){a.marks.push([bar(b)+off,title])}
 function print(id,bars,items=[],opts={}){
   let mix=a.parts.filter(p=>p.a.length>0);
   a.save(cache,id,pre+bars*16,{
     marks:a.marks,tail:1.34,filter:p=>mix.includes(p),
     master:[strip(0,28,18000,601,-1.16,.68,2214,.65,.8,.13,-11,1.48,26,102,.8,.51,103),patch('Wings',2.46,4400,.83,2.82,5,3140,.92),realimit(-6.35,-1.28)],
     extra:items,room:{send:mix.map(p=>p.room).concat(items.map(it=>it.room??-15.5)),fx:[1.04,17,6030,295,14,3,22,12,-1.4]},...opts
   });
 }
 return Object.assign(a,{click,song,roll,flip,bass,stab,drum,mark,print,fade});
};
export function voice(items,opts={}){
 return {name:'重音テト • ことば',level:-3.21,color:0xe64763,fx:[vox()],items,...opts};
}
export function lyric(a,folder,b,len=8,db=0,off=0,track=1,title=folder){
 return wave(V(folder,track),title,a.bar(b)*a.T-4*a.T,16*len*a.T,off*a.T,db,.014,.038);
}
export const map=['C','Gb','Am','Cg','F','Ce','Dm','G7'];
