// General purpose MIDI + REAPER writer.
import fs from 'node:fs';
import path from 'node:path';
import {project,player,js,realimit,surge,wave} from './rpp.mjs';
export {js,player,realimit,surge,wave};
export function patch(id,...params){
 return js('Slot/'+id+'.jsfx',params);
}
const Q=960,fmt=t=>+t.toFixed(9),hex=i=>i.toString(16).padStart(2,'0');
const ccPitch=v=>Math.max(0,Math.min(16383,Math.round(8192+4096*v)));
export function strip(...params){return js('Migimimi/Channel.jsfx',params)}
export function amp(...params){return js('Migimimi/Amp.jsfx',params)}
export function session(bpm,division=6){
 const parts=[],T=60/bpm/division,tk=t=>Math.round(t*Q/division),seconds=t=>fmt(t*T);
 function part(title,inst,gain,pan,color,fx=[],opts={}){
   const a=[],events=[];
   const n=(t,l,k,v=84)=>{
    if(!Number.isFinite(t+l+k+v)||!Number.isInteger(k)||k<0||k>127||v<1||v>127||l<=0||t<-.0001)throw Error(title+' '+JSON.stringify([t,l,k,v]));
    a.push([t,l,k,Math.round(v)]);
   };
   const chord=(t,l,ks,v=88,spread=.022,tilt=1)=>ks.forEach((k,i)=>n(t+spread*i,l-spread*i,k,v+tilt*i));
   const ctl=(t,num,val)=>events.push([tk(t),176,num,Math.round(val)]);
   const bend=(t,v)=>{let b=ccPitch(v);events.push([tk(t),224,b&127,b>>7]);};
   const curve=(t,d,fn,c=13)=>{for(let i=0;i<=c;i++)bend(t+i*d/c,fn(i/c))};
   let type=typeof inst==='string'&&!inst.startsWith('<')?(inst.includes('/')?surge(inst):player(inst)):inst;
   if(inst==='piano'){type=type.replace('SFZ | Migimimi','SFZ | Aural').replace('local.migimimi.sfizz.','local.aural.sfizz.');
     n(0,.15,13,30);ctl(0,20,32);ctl(0,21,21);ctl(0,22,7);ctl(0,72,33);
   }
   const p={title,inst,type,gain,pan,color,fx,n,chord,ctl,bend,curve,opts,a,events};
   parts.push(p);return p;
 }
 function list(p,until){
   const all=p.events.map(e=>e.slice()),prev=new Map();
   for(const [t,d,k,v] of p.a.toSorted((a,b)=>a[0]-b[0])){
    let time=Math.max(0,tk(t)),end=[Math.min(tk(until)-1,tk(t+d)),128,k,0];
    let last=prev.get(k);if(last&&last[0]>=time)last[0]=time-1;
    prev.set(k,end);all.push([time,144,k,v],end);
   }
   const pri=x=>x===128?-1:x===144?2:0;
   all.push([tk(until),176,123,0]);
   all.sort((a,b)=>a[0]-b[0]||pri(a[1])-pri(b[1]));
   let live=new Set();
   for(const [t,k,n,v] of all){
     if(t>tk(until)||t<0||!Number.isFinite(t+n+v)||n>127||v>127||n<0||v<0)throw Error('Time or MIDI '+p.title+[t,k,n,v]);
     if(k===128&&!live.delete(n)||k===144&&live.has(n))throw Error('Conflicting '+p.title+' '+n+' '+t);
     if(k===144)live.add(n);
   }
   if(live.size)throw Error(p.title+' open notes');
   return all;
 }
 function midi(p,end){
   let prev=0;
   let ev=list(p,end).map(([t,...b])=>{const d=t-prev;prev=t;return '    E '+d+' '+b.map(hex).join(' ')}).join('\n');
   return ['<ITEM','  POSITION 0','  LENGTH '+seconds(end),'  LOOP 0','  BEAT 1','  FADEIN 1 0 0 1 0 0','  FADEOUT 1 0 0 1 0 0','  NAME "'+p.title+'"','  <SOURCE MIDI','    HASDATA 1 '+Q+' QN','    CCINTERP 32',ev,'    IGNTEMPO 0 '+bpm+' 4 4','  >','>'].join('\n');
 }
 function save(dir,name,end,{marks=[],master=[],notes=[],extra=[],release=false,pre=0,tail=0,room=null,filter=()=>true,stems=false}={}){
  fs.mkdirSync(dir,{recursive:true});
  let tracks=parts.filter(filter).map(p=>({name:p.title,fx:[p.type,...p.fx],color:p.color,level:p.gain,pan:p.pan,items:[midi(p,end)],select:stems,height:75,...p.opts}));
  
  tracks.push(...extra);
  if(room){
   const receive=tracks.flatMap((tr,i)=>room.send[i]!=null?[[i,room.send[i]]]:[]);
   if(receive.length)tracks.push({name:'Room  ·  空间',color:0x6b839a,receive,fx:[js('Migimimi/Halo.jsfx',room.fx)]});
  }
  let s=project({target:release?'.':path.resolve(dir),pattern:name,start:seconds(pre),duration:seconds(end-pre)+tail,stems:stems?3:0,bits:release?24:32,tracks,fx:master,notes,zoomp:Math.max(8,Math.floor(1010/seconds(end)))});
  s=s.replace(/TEMPO [0-9.]+ 4 4(?=\n  MASTER_VOLUME)/,'TEMPO '+bpm+' 4 4'+marks.map(([t,label],i)=>'\n  MARKER '+(i+1)+' '+seconds(t)+' "'+label+'" 0 0 1 B').join(''));
  fs.writeFileSync(dir+'/'+name+'.rpp',s);
  if(release&&parts.some(filter))writeSmf(dir+'/'+name+'.mid',end,marks,parts.filter(filter));
 }
 function writeSmf(file,end,marks,src){
  const i32=v=>[v>>>24,(v>>>16)&255,(v>>>8)&255,v&255],buf=s=>[...Buffer.from(s)];
  function vlq(v){let a=[v&127];while(v>>=7)a.unshift((v&127)|128);return a}
  const block=(key,x)=>[...buf(key),...i32(x.length),...x];
  const str=(k,s)=>[255,k,...vlq(Buffer.byteLength(s)),...buf(s)];
  function track(name,ms){
   let prev=0,data=[0,...str(3,name)];
   for(const [t,...bytes] of ms){data.push(...vlq(t-prev),...bytes);prev=t}
   data.push(...vlq(tk(end)-prev),255,47,0);return block('MTrk',data)
  }
  let filedata=[...block('MThd',[0,1,0,src.length+1,Q>>8,Q&255]),...track('Tempo',[[0,255,81,3,...i32(Math.round(6e7/bpm)).slice(1)],[0,255,88,4,4,2,24,8],...marks.map(([n,s])=>[tk(n),...str(6,s)])])];
  src.forEach((p,i)=>{
   const ch=p.inst==='pearl'?9:i>=9?i+1:i;
   const ns=list(p,end).filter(a=>!(p.inst==='piano'&&((a[2]===13&&(a[1]===144||a[1]===128))||a[1]===176&&[20,21,22,72].includes(a[2]))));
   filedata.push(...track(p.title,ns.map(([t,k,n,v])=>[t,k+(ch%16),n,v])));
  });
  fs.writeFileSync(file,Buffer.from(filedata));
 }
 return {part,parts,save,T,seconds,tk,midi}
}
