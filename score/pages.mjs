// Lines keep lyrics, readings and the sung subdivisions together.
// Absolute times within each page are in sixteenths. A bar is sixteen.
// Punctuation in a Japanese line follows the singing, not the menu text.
import {ln,check,shift,asVocal,pitch,base} from './ink.mjs';
export function lines(){
 let seq=[];
 function add(t,jp,zh,sy,ps,ts,end,opts={}){
  let ar=Array.isArray(sy)?sy:ln(t,sy,ps,ts,end);
  let {all={},...each}=opts;
  for(let [i,n] of ar.entries())Object.assign(n,all,each[i]||{});
  seq.push({t:ar[0].t,jp,zh,ns:ar});return ar;
 }
 return {seq,add};
}
export function notes(seq){return check(seq.flatMap(l=>l.ns))}
export function marks(seq,bar=0,key=0){return seq.map(l=>({...l,t:l.t+bar*16,ns:l.ns.map(n=>({...n,t:n.t+bar*16,k:n.k+key}))}))}
export function page(name,bar,seq,key=0){
 const ar=marks(seq,bar,key);return {name,bar,seq:ar,ns:notes(ar)};
}
export function singPage(p,pre=16,key=base){
 const a=asVocal(shift(p.ns,pre),key);
 return [Math.max(0,Math.floor(a[0].t)-1),p.name,a];
}
