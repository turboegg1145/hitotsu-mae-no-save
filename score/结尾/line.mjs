// A final, slightly private echo of ひとつ前のセーブから. Clock in sixteenths.
import {lines,notes,page,singPage} from '../pages.mjs';
import {art,edit} from '../下半段/acting.mjs';
import {writeSong} from '../ustx.mjs';
import {sing} from '../phrase.mjs';
import {name,BPM} from '../ink.mjs';
import {fileURLToPath} from 'node:url';
import fs from 'node:fs';
import path from 'node:path';
export const linespec={
 L1:['d e g a g e d e g e c','-6 -4 -2 0 4 6/3.65 12 14 16 20 24',34.31],
 L2:['d e g a g e d e g d c','-6 -4 -2 0 4 6/5.31 18 20 22 24 32',44.71],
 L3:['d e g a g e d e g e c','-6 -4 -2 0 4 6/6.05 26 28 30 32 40',50.61],
 L4:['d e g a g a g e g d c','-6 -4 -2 0 4 6/6.28 18 20 22 24 32',42.62],
 L5:['d e g a g e d e g e c','-6 -4 -2 0 4 6/4.87 18 20 22 24 32',42.27],
 L6:['d e g a g e d e g e c','-6 -4 -2 0 4 6/5.43 26 28 30 32 40',49.82],
 L7:['d e g a g e d e g e c','-6 -4 -2 0 4 6/5.16 18 20 22 24 32',42.32],
 L8:['d e g a g e d e g d c','-6 -4 -2 0 4 6/6.04 18 20 22 24 32',41.2]
};
export function line(code){
 const {seq,add}=lines();
 const part=linespec[code];
 const ns=add(0,'ひとつ前の　ひとつ下','上一个存档的下一格','ひとつまえのひとつした',...part);
 const soft=code==='L2'||code==='L3'||code==='L5';
 art(ns,[0,3,6,9],soft?-5:1,soft);
 edit(ns,[0,{in:-15,vel:124,push:3,peak:1.16}],[1,{vel:121}],[2,{vel:135,glide:33,level:-1}],
  [3,{vel:115,gen:3,glide:39,push:4,level:1,peak:1.47}],[4,{push:-3,glide:60}],
  [5,{cut:-78,vel:109,depth:13,push:-8,fall:-4.31,gen:4,glide:61}],
  [6,{vel:126,in:-15,push:1,peak:1.2}],[7,{vel:123}],[8,{vel:133,level:-1,push:1}],
  [9,{vel:131,level:0,push:0,glide:48,gen:2}],[10,{vel:114,glide:72,gen:4,peak:1.21,push:-7,depth:15,period:174,cut:-98,fall:-4.87}]);
 if(['L6','L7','L8'].includes(code)){
   edit(ns,[0,{in:-21}],[3,{vel:121,peak:2.04}],[5,{fall:-3.76,cut:-61,push:-9}],
   [6,{in:-16,peak:1.8,vel:115}],[9,{fall:-2.97,vel:132,peak:1.77,depth:14,gen:3}],
   [10,{in:-12,vel:108,peak:1.3,push:-12,weak:true,depth:20,period:189,cut:-107,fall:-7.8,gen:5,glide:68}]);
   if(code==='L8')for(const x of ns.slice(6)){x.clr=5;x.level+=3;x.weak=true}
 }
 if(code==='L3')for(const x of ns.slice(6)){x.clr=5;x.level+=2}
 if(code==='L5')for(const x of ns){x.clr=6;x.level+=1}
 return seq;
}
export const beat=15/BPM;
