import {connect} from './connect.mjs';
import {takes,verse} from './notes.mjs';
import {pitch,pitches} from '../ink.mjs';
import {wave,old} from '../第二版/path.mjs';
import path from 'node:path';
const vo={
 'F':['-a c e','-c -a c e'],'F9':['-a c f g','-a c f g'],
 'Ce':['-g c e g','-g c e'],'C':['-g c e','-g c e g'],
 'Am':['-a c e g','-a c e'],'Dm':['-a c d f','-a d f'],
 'Em':['-b d g','-g -b d e'],'G':['-b d g','-g -b d g'],
 'G7':['-b d f g','-b d f'],'Gs':['-a c d g','-g c d g'],'G6':['-b d e g','-b d e g']
};
const bassUp={Ce:3,Cg:5,Gb:3};
export function play(a,at,key,mode,extra){
 const {kit,box,sub,finger,key:tines,ch,hit,bass,ep,stab,bar,song,roll,rose,bit,pluck,chip,K,gR,gL,pad,menu}=a;
 const {changes,h,ss,approach,formId:id}=takes[key];
 if(approach>=3){connect(a,at,key,mode,extra);return}
 const first=bar(at),end=bar(at+h);
 const quick='AE'.includes(id),arch='CF'.includes(id),rise=id==='D', skip=id==='B';
 const early=ss[0].grid.startsWith('-');
 if(early){
   for(let p of [rose,chip])for(let i=p.a.length-1;i>=0;i--)if(p.a[i][0]>first-4.3&&p.a[i][0]<first)p.a.splice(i,1);
   if(at===24)box.n(first-2.05,.4,36,86);
 }
 for(let [i,pair] of changes.entries()){
   const t=first+16*i, last=i===h-1,pen=i===h-2;
   const late=i>=h-4, second=i>=h/2;
   let v=quick?1:skip?.94:late?1:.95;
   let stop=last?(approach===1?9:approach===2?6.28:7.71):16;
   const cs=pair.split(':');
   let accents=quick?[0,6,8,14]:skip?(i%2?[0,6,8,12]:[0,6,10,12]):rise?[0,8,14]:i%2?[0,6,8,14]:[0,8,14];
   if(late&&!quick)accents=i%2?[0,6,8,14]:[0,6,10,12];
   if(pen)accents=[0,6,10,12];
   if(last)accents=approach===1?[0,6,8]:[0,6];
   // Same backbeat as the verse. Accents on 1 and 2-and move from the bass to the whole group.
   for(let u of accents)if(u<stop){
    const vel=u%8===0?115:u===6?101:u===12?104:91;
    box.n(t+u,.46,36,vel*v);
    kit.n(t+u+.018,.51,36,vel*v-.6-(second?13:21));
   }
   for(let u of [4,12])if(u<stop){
      box.n(t+u+.049,.48,second?38:37,second?69:87);
      box.n(t+u+.115,.53,39,second?65:56);
      kit.n(t+u+.024,.48,second?38:40,second?96:88);
   }
   for(let u=0;u<stop;u+=2){
      let open=u===14&&i%2===1;
      kit.n(t+u+.028,.42,open?46:42,(u%4?72:44)+(second?5:0));
      box.n(t+u+.006,.31,42,(u%4?48:31));
   }
   if(arch&&i===3)for(let [u,k,d]of [[10,38,47],[13.08,37,71],[15,38,65]])kit.n(t+u,.41,k,d);
   if(pen&&approach!==2)for(let [u,k,d]of [[10,38,56],[14,45,82],[15,41,82]])kit.n(t+u+.029,.37,k,d);
   if(last&&approach===1)kit.n(t+7,.42,45,91);
   for(let [j,c] of cs.entries()){
     const o=t+8*j, length=Math.min(16/cs.length,stop-8*j);
     if(length<.4)continue;
     const {bass:r,mid,left,right}=ch(c),oct=bassUp[c]??7;
     let notes=vo[c]?pitches(vo[c][i%2]).map(n=>n+K):mid;
     const weight=quick||pen||late&&arch;
     let pulse=weight?[[0,3.57,0,103],[4,1.34,12,81],[6,3.54,0,97],[10,1.41,12,79],[12,2.63,0,100],[15,.75,oct,81]]:
       i%2?[[0,4.87,0,103],[6,1.63,0,92],[8,3.42,0,97],[12,1.46,oct,82],[14,1.49,12,87]]:
       [[0,3.78,0,103],[4,1.54,12,75],[6,1.57,0,91],[8,3.69,0,101],[12,1.43,12,86],[14,1.52,oct,80]];
     if(last)pulse=[[0,3.66,0,106],[4,1.42,12,81],[6,1.68,0,97]];
     if(j)pulse=[[0,1.22,0,99]];
     pulse=pulse.filter(([u])=>u+.43<length).map(([u,d,delta,v])=>[u,Math.min(length-u-.13,d),delta,v]);
     bass(o,c,pulse,{fing:late?-2:-6,sub:late?-3:-5});
     const edge=(n,d,len=length)=>Math.min(len-.16-n,d);
     const core=weight?[[0,4.44,82],[6,2.93,81],[10,1.52,75],[12,2.67,79]]:
       rise?[[0,6.3,84],[8,6.11,79]]:[[0,5.17,82],[8,4.34,83]];
     if(last)core.splice(0,core.length,[0,3.72,90],[6,1.48,84]);
     for(let [u,d,vol] of core)if(u+.48<length)hit(ep,o+u+.035,edge(u,d),notes,vol,false,.035);
     let chops=weight?[2,6,10,14]:[2,6,10,14];
     if(last)chops=[2,6];
     for(let u of chops)if(u+.46<length)hit(tines,o+u+.017,edge(u,weight?1.56:1.4),notes.slice(-3),weight?80:73,false,.029);
     if(!last)hit(pad,o+.118,length-1.22,notes.slice(0,3),second?69:61,false,.042);
     if(!last&&late&&(id==='F'||skip||pen||id==='C'&&i>4)) {
       for(let [u,d,vol] of (pen?[[0,3.71,73],[6,2.21,66],[10,1.51,65],[12,2.52,70]]:[[0,3.18,65],[8,3.67,64]])){
         if(u+.7<length)hit(gR,o+u+.035,edge(u,d),right.slice(-2),vol,!!(u%4),.045);
       }
     }
     if(!last&&late&&arch&&second&&i>4){
       let ks=left[0]<40?left.map(n=>n+12):left;
       for(let u of [0,6,12])if(u+.73<length)hit(gL,o+u+.071,edge(u,u===0?3.25:1.91),ks.slice(0,2),69,u===6,.053);
     }
     if(!last&&rise){
        for(let [i,j] of [0,2,1,2,0,2,1,2].entries())if(2*i+.86<length)pluck.n(o+2*i+.02,1.54,notes[j]+12,64+(i%2)*7);
     }
   }
 }
 if(arch||rise||skip){
   for(let n of [0,1]){
    const t=first+32*n;
    const l=id==='C'?[11.78,13.89]:skip?[10.08,12.12]:[13.02,14.72];
    const chord=changes[2*n+1].split(':')[0];
    const phrase=['G','G6'].includes(chord)?'d g':chord==='Em'?'e g':chord==='Am'?'e a':'e g';
    roll(t+16,phrase,l,79,rose,1);
    roll(t+16,phrase,l,73,chip,0);
   }
 }
 // The interrupt itself is on the pulse. Leave some subdivisions in the accompaniment audible.
 if(approach===1){
  a.click(end-4.31,113);menu.n(end-3.75,.4,52,111);
  roll(end-3.68,'g d -b',[0,1.02,2.03],93,bit,1);
 }else{
  a.click(end-5.71,113);menu.n(end-5,.53,51,105);
  roll(end-5,'g d -b -g',[0,1.02,1.97,3.02],91,bit,1);
 }
 if(approach===2||quick){
   kit.n(end-4,.43,38,94);box.n(end-3.947,.43,39,63);
   kit.n(end-2,.45,45,85);kit.n(end-1,.5,41,89);
 }
}
