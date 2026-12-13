import {verse,takes} from './notes.mjs';
import {writeSong} from '../ustx.mjs';
import {sing} from '../phrase.mjs';
import {page,singPage} from '../pages.mjs';
import {name,BPM} from '../ink.mjs';
// Only here do the little pitch curves get attached to the piano tune.
const emphasis={word:[1,4,6],word2:[0,2,5],plus:[0,2],page:[4,8],note:[0],only:[0,5,7],wrong:[4,6],kind:[4,6],stay:[0,5],five:[0,2],grow:[2,8],new:[0],ok:[1,3],best:[1,2,3],one:[0,6],hey:[1,3],script:[3,6],extra:[4,9],listen:[0,5],now:[0,2],menu:[0,4,8]};
export function take(key){
 const src=verse(key);
 for(let [j,line] of src.entries()){
   const {w}=takes[key].ss[j],l=line.ns;
   for(const [i,n] of l.entries()){
     const loud=emphasis[w]?.includes(i),high=n.k>=69,final=i===l.length-1;
     const soft='はのわをおがにん'.includes(n.sy)&&!final&&!loud&&i!==0;
     const join=i&&n.t-l[i-1].t-l[i-1].d<.02;
     const last=!l[i+1]||l[i+1].t-n.t-n.d>.02;
     const up=j>0&&j<src.length-1;
     n.push=loud?(up?25:14):soft?-8:up?9:5;
     n.gen=high?(loud?2:1):soft?3:-1;
     n.level=soft?-4:loud?1:final?-1:0;
     if(n.sy==='ん')n.level=-8;
     if(!join)n.in=loud?-27:-16;
     if(loud)n.peak=high?2.08:2.87;
     if(soft)n.vel=124;
     if(n.d>4)Object.assign(n,{depth:up?23:17,period:172,gen:2});
     if(last){
       n.cut=final?-62:-52;
       n.fall=final?(j===0?-3.5:j===1?-6.2:-8.5):-5.3;
     }
   }
   if(['ok','best'].includes(w)){
     l[3].vel=113;l[3].in=-17;l[4].level=-1;l[4].glide=49;
     if(w==='best')l[2].level=3;
   }
   if(w==='wrong'||w==='kind'){
     l[4].cut=-64;l[5].vel=119;l[5].level=-3;
     l[6].vel=128;l[7].level=w==='kind'?-7:-3;
   }
   if(w==='word'||w==='word2'||w==='plus'){
      let j=w==='word'?4:0;
      l[j].in=-23;l[j].peak=2.1;l[j].cut=-68;l[j].fall=-7.55;
      l[j+1].level=-4;l[j+1].vel=119;
      l[j+2].vel=110;l[j+2].peak=3.35;l[j+2].hard=true;
      if(w==='plus'){l[3].level=-1;l[4].fall=-3.25;l[4].cut=-73;l[4].depth=18}
   }
   if(w==='page'){l[0].in=-15;l[3].level=-3;l[4].vel=114;l[7].level=-3;l[9].vel=134;l[11].vel=126;l[12].cut=-58;l[12].fall=1.36;}
   if(/^[XY]/.test(key)){
      if(w==='ok'||w==='best'){
        l[0].vel=130;l[0].level=-1;l[1].vel=126;l[1].level=1;
        l[2].in=-17;l[2].level=w==='best'?2:0;l[3].fall=-2;
        l[4].level=-3;l[5].vel=125;l[5].level=-2;
        Object.assign(l[6],{push:w==='ok'?-2:5,cut:-66,peak:0,gen:3,fall:w==='ok'?-4.74:-8.26,depth:18});
      }
      if(w==='plus'){
        l[1].level=-5;l[3].level=-4;l[4].gen=1;l[4].peak=1.6;
        Object.assign(l[2],{hard:true,in:-19,glide:42,peak:2.89,push:16,vel:114,level:1});
      }
   }
   if(w==='a')Object.assign(l[0],{hard:true,in:-29,push:13,peak:3.12,cut:-3,fall:1.4,gen:2,vel:119,level:0});
 }
 return src;
}
