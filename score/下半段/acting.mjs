import {colorReply} from './greet.mjs';
import {continueStory} from './acting2.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {get,root,q} from './form.mjs';
import {marks,page,singPage,notes} from '../pages.mjs';
import {writeSong} from '../ustx.mjs';
import {sing} from '../phrase.mjs';
import {name,BPM} from '../ink.mjs';
export function art(row,accents=[],base=2,soft=false) {
 for(let [i,n] of row.entries()){
   let stress=accents.includes(i),end=!row[i+1]||row[i+1].t-n.t-n.d>.016;
   let start=!i||n.t-row[i-1].t-row[i-1].d>.016;
   let thru=(!start&&!stress)&&('にがのわおもをとで'.includes(n.sy)||n.sy==='ん');
   let high=n.k>=71,hollow='しすつくち'.includes(n.sy);
   let light=thru||n.sy==='ん';
   Object.assign(n,{
    level:n.sy==='ん'?-8:stress?1:light?-4:high?-1:0,
    push:base+(stress?14:light?-11:soft?-10:3),
    gen:soft?4:light?2:high?1:-1,
    vel:hollow?133:light?125:stress?112:117,
    depth:soft?16:21,period:173,weak:soft
   });
   if(stress){n.peak=high?1.78:2.38;n.hard=true;}
   if(start)n.in=stress?-24:-16;
   if(end){n.cut=-64;n.fall=soft?-5.82:-7.22}
 }
 return row;
}
export function edit(list,...edits){for(const [i,v] of edits)Object.assign(list.at(i),v)}
function words(k,ver=0){
 const m=get(k),rows=m.seq,ns=rows.map(l=>l.ns);
 if(k[0]==='W'){
  let z=ns[1];
  art(z,[0,z.length-3]);
  if(rows[1].jp.startsWith('あれ'))edit(z,[0,{vel:119,peak:2,gen:-2}],[1,{vel:115,level:0,fall:4.84,in:-20,cut:-41}]);
  if(k==='W2'||k==='W6'){
    edit(z,[2,{vel:118,level:1,in:-21,peak:3.67,gen:-3}],[-1,{vel:114,cut:-59,gen:1,fall:6.72,peak:-2.52,depth:15}]);
  }else edit(z,[-1,{fall:-7.53,cut:-70,gen:2}]);
  if(k==='W6'||k==='W5'){
    edit(z,[0,{clr:5,vel:132,in:-24,level:3,gen:-3,hard:false}],[1,{clr:5,vel:137,level:4,gen:-3,peak:2.2,fall:9.67,cut:-29}]);
    if(k==='W6')edit(z,[2,{hard:true,vel:128,in:-15,glide:38}],[-1,{fall:10.31,level:2,push:11}]);
  }
  art(ns[2],[0,3,4,7]);
  edit(ns[2],[2,{glide:43,level:-1,cut:-52}],[5,{vel:135}],[6,{level:-5}],[8,{level:-1}],[-1,{cut:-53,fall:-4.5}]);
  art(ns[4],[0,4,7],6);
  edit(ns[4],[4,{vel:114}],[5,{vel:106,level:-8}],[7,{vel:124,cut:-57,fall:-4.8}],[-1,{fall:1.66,gen:2,cut:-70,depth:14}]);
 }else if(k[0]==='S'){
  for(let i of [0,1]){
    let z=art(ns[i],[0,2,4,7],i?6:1);
    for(let j of [0,2])edit(z,[j,{vel:i?116:124,fall:-5.3,cut:-71,peak:i?2.56:1.92,push:i?16:8}],[j+1,{vel:114,level:-5,cut:-56,fall:-3.4}]);
    edit(z,[-1,{fall:i?-6.64:-2.9,gen:3,level:i?-1:-3,cut:-66}]);
  }
  art(ns[2],[0,4,9],7);edit(ns[2],[9,{cut:-51,fall:-5.86,vel:116}],[-1,{vel:105,gen:0,depth:18,cut:-65,fall:1.95}]);
  art(ns[3],[0,4,7,10],6);
  edit(ns[3],[5,{vel:122,push:14}],[7,{vel:123,level:1}],[-1,{fall:-4.43,level:1,cut:-52,gen:2}]);
 }else if(k[0]==='T'){
   const isWeak=(ver===1),color=ver===2?6:ver===1?5:0;
   let z=art(ns[0],[2,3],-4,isWeak);
   for(let n of z)if(color)n.clr=color;
   edit(z,
    [0,{in:-29,peak:3.1,vel:119,push:12,gen:2,fall:-1.7,depth:15,hard:true,cut:-4}],
    [1,{level:-2,vel:132,glide:41,peak:.87,gen:1}],
    [2,{level:1,vel:116,peak:1.15,gen:2,depth:18,glide:44}],
    [3,{vel:123,peak:1.07,level:0,gen:4,glide:51,push:3}],
    [4,{glide:76,level:-1,cut:-72,push:-10,gen:5,fall:-6.31,depth:17,peak:.54,period:188}]);
   const x=art(ns[1],[0,3],-3);
   edit(x,[0,{cut:-60,fall:-6.63,in:-21}],[1,{level:-1,vel:117}],[2,{vel:116,cut:-56,fall:-2.17}],[3,{peak:2.46,vel:123,gen:1}],[4,{vel:135,level:-2}],[5,{vel:135}],[6,{level:-1,gen:4,push:-9,fall:-8.22,cut:-70,depth:17}]);
   if(color)for(let n of x)n.clr=color;
   const y=art(ns[2],[1,3,7,10]);
   edit(y,[2,{vel:113,level:-3}],[3,{vel:122}],[5,{level:-10}],[6,{cut:-63,fall:-6.04}],[9,{vel:128,level:-1}],[11,{vel:116,level:-10}],[-1,{level:-1,cut:-63,fall:1.34}]);
   let b=art(ns[3],[0,4],0);edit(b,[0,{vel:121,peak:2.54,push:11}],[4,{vel:117,in:-17,peak:2.2}],[-1,{cut:-65,depth:12,level:-2,gen:1,fall:-4.87,push:4}]);
   if(Number(k.slice(1))>=6){
     edit(z,[0,{level:-1,peak:3.08,gen:2,push:12}],[1,{vel:105,level:-1,peak:1.1}],[2,{vel:112,push:9,level:0,glide:55,peak:1.65}],[3,{vel:110,level:-1}],[4,{cut:-74,level:-2,depth:17,period:179,fall:-7.62,glide:92,push:-16}]);
     edit(x,[0,{vel:134,level:0,push:3,gen:3}],[1,{level:-1,vel:114}],[2,{cut:-74,level:-5}],[3,{vel:116,push:9,peak:1.64}],[4,{vel:121}],[5,{vel:121,glide:37}],[6,{glide:75,level:-2,depth:14,cut:-75,fall:-5.54}]);
     edit(y,[1,{hard:false,level:0,vel:124}],[2,{level:-5}],[3,{vel:115,level:1}],[5,{level:-9}],[-3,{vel:126,hard:false,level:0}],[-1,{cut:-57,fall:-3.13,level:-3}]);
     edit(b,[1,{vel:123}],[2,{peak:1.97,level:0,vel:123,push:13}],[3,{vel:137,cut:-52,fall:-4.43}],[4,{vel:125,glide:39,level:-1}],[-1,{cut:-72,level:-3,gen:1,depth:12,fall:-8.17}]);
     if(k==='T9')for(let i of [0,1,2]){z[i].glide=i?37:40;z[i].in=-25}
   }
 }else if(k[0]==='P'){
   for(let i of [0,1])edit(ns[i],[0,{vel:133,in:-14}],[2,{vel:119,level:0}],[3,{vel:120,peak:1.2}],[4,{vel:127,level:-3}],[5,{vel:127,level:1}]);
   let z=art(ns[2],[0,4,8,ns[2].length-1],10);
   edit(z,[3,{level:-4}],[4,{peak:2.92,vel:128,gen:1}],[7,{cut:-43,level:-4}],[-1,{cut:-58,fall:1.36}]);
 }else if(k[0]==='R')colorReply(k,ns,art,edit);
 else continueStory(k,ver,rows,ns);
 return rows;
}
export {words};
