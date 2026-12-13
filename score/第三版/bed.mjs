import {build,lyric,wave,strip,voice,old,vox,patch,realimit,V} from '../第二版/path.mjs';
import {title} from '../第二版/turn.mjs';
import {street} from '../第二版/town.mjs';
import {clothes} from '../第二版/sound.mjs';
import {chorusBand} from '../band.mjs';
import {takes} from './notes.mjs';
import {cache,Q} from './ways.mjs';
import path from 'node:path';
import fs from 'node:fs';
import {play} from './run.mjs';
export const mics={};
export function mic(bank,order){
  order.split(' ').forEach((name,i)=>mics[name]=[bank,i])
}
mic('XU1','X1 X2 X3');mic('XU2','X4 X5 X6');
mic('YU','Y1 Y2 Y3');mics.Y4=['XU1',0];
mic('T3','N1 N2 N3 N4');mic('T4','N5 N6 N7');
mic('T1','A1 B2 C0 E0');mic('T2','F2 D2 C2');
export function setup(pre=16){
 const a=build(true,pre); const {bar,parts,T}=a;
 title(a,0,1);street(a,8,2);
 const main=voice([lyric(a,'U7',8,16,-.95,0,1,'右、右、上'),null]);
 const extra=[main,{name:'重音テト • 返事',color:0xc85b71,pan:-.29,level:-15,fx:[strip(0,242,10422,520,-1.6,.8,2510,-1.97,1,0,-19,2.5,5.2,85,1,1.4,100,28)],items:[]},
   {name:'息',level:-19.5,fx:[strip(0,460,7400)],items:[]}];
 // Retain the exact first twenty-four bars, including the bars where the third step is displaced.
 clothes(a,extra,10);
 extra[1].items.length=0;
 extra[4].items.splice(5);
 // Remove all pickups belonging to the former bridge. Store actual track references, not indexes.
 for(let p of parts){
  let keep=p.a.filter(n=>n[0]<bar(24)-.11);
  p.a.splice(0,p.a.length,...keep);
 }
 const room=extra[5], dub=parts.find(p=>p.id==='dub');
 const refs=[a.orb,dub,a.rose,extra[0]];
 function print(id,bars,{release=false,from=0,tail=1.34,notes=[],guide=false}={}){
   let mix=parts.filter(p=>p.a.length>0);
   let audio=extra.filter(p=>p.items?.length||p.receive);
   let all=mix.concat(audio);
   room.receive=room.receive.map(([,d],i)=>[all.indexOf(refs[i]),d]);
   if(guide)audio=audio.map(tr=>({...tr,items:[]}));
   a.save(cache,id,bar(bars),{
     marks:a.marks,tail,filter:p=>mix.includes(p),release,pre:from,notes,
     master:[strip(0,28,18000,601,-1.16,.68,2214,.65,.8,.13,-11,1.48,26,102,.8,.51,103),patch('Wings',2.46,4400,.83,2.82,5,3140,.92),realimit(-6.35,-1.28)],
     extra:audio,room:{send:mix.map(p=>p.room).concat(audio.map(it=>it.room??-15.5)),fx:[1.04,17,6030,295,14,3,22,12,-1.4]}
   });
 }
 function cue(at,key,mode=0){
   const f=takes[key],h=f.h,[folder,i]=mics[key];
   const file=path.resolve(cache,folder,'Teto_01.wav');
   const origin=(bar(at)-4)*Q;
   const delta=mode===1?-.78:-.68;
   extra[0].items.push(wave(file,key,origin,h*16*Q+.079,i*144*Q,delta,.012,.018));
   play(a,at,key,mode,extra);
   return at+h;
 }
 function hook(at,count=16){
  chorusBand(a,at,2);
  if(count<16){
   for(let p of a.parts){
     for(let i=p.a.length-1;i>=0;i--){
       let n=p.a[i],end=bar(at+count)-.13;
       if(n[0]>=end)p.a.splice(i,1);
       else if(n[0]+n[1]>end)n[1]=end-n[0];
     }
   }
  }
  extra[1].items.push(lyric(a,'../V7',at,count===16?16.2:count+.18,0,0,1,'待って'));
  extra[2].items.push(wave(V('../V7',2),'答',(bar(at)-4)*T+.009,count===16?23.5:(count*16+2)*T));
 }
 return {a,bar,extra,print,cue,hook};
}
