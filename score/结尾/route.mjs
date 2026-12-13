import {motion} from '../下半段/moves.mjs';
import {twang} from '../下半段/bag.mjs';
import {pitches} from '../ink.mjs';
const base=['C','Gb','Am','Cg','F','Ce','Dm','G'];
const first=['e g e g C','d e g e d','e g e g C','d e g e c','e g e g C','d e g e d','f a f a C','b a g d b g d'];
const times=[
  [[0,1.72,4],[2,1.08,-6],[4,1.76,2],[6,1.11,-6],[8,3.45,9,-1.13]],
  [[0,1.75,3],[2,1.68,-6],[4,1.72,0],[6,1.66,-5],[8,3.29,5,-.31]],
  [[0,1.74,3,-.61],[2,1.68,-5],[4,2.03,0],[7,.8,-6],[8,1.38,3],[10,.72,-3],[11,.76,-5]]
];
export function rhythm(a,t,c,i,{power=0,stop=16,skip=false,side=false,cuts,kd,removeLeft=false,plain=false}={}){
 const {ep,box,kit,gL,gR,key,hit,bass,pad,mute,pluck}=a;
 const {beat,kick,snap,hats,fill}=motion(a);
 const n=a.ch(c),g=power,even=i%2===0;
 const mid=['F','F9'].includes(c)?a.val('-a c f g'):n.mid;
 const shift={Gb:3,Ce:3,Cg:5}[c]??7;
 const feet=kd??(even?[0,6,8]:[0,6,8,14]);
 beat(t,{kd:feet,kind:side?'rim':g<0?'thin':'normal',sk:99+g,hv:74+g,v:116+g,open:(i===1||i===5||i===9||i===13)&&!side,ride:i<2||i>=8&&i<10,end:stop});
 const pattern=skip?[[0,4.1,0,105],[6,3.18,0,98],[10,1.56,12,87],[12,3.1,0,101]]:
  [[0,3.47,0,103],[4,1.57,12,86],[6,1.39,0,93],[8,3.47,0,103],[12,1.45,even?12:shift,85],[14,1.39,even?shift:12,88]];
 bass(t,c,pattern.filter(([u])=>u<stop-.02).map(([u,d,h,v])=>[u,Math.min(d,stop-u),h,v]),{sub:g-2,fing:g-3});
 const hands=cuts??(skip?[[0,4.14],[6,2.84],[10,1.46],[12,3.15]]:even?[[0,3.48],[6,1.42],[8,3.4],[14,1.38]]:[[0,4.12],[6,1.54],[8,3.21],[12,2.63]]);
 for(let [u,d]of hands)if(u<stop-.24){
   let down=u%4===0;
   d=Math.min(d,stop-u);
   hit(ep,t+u+.038,d,mid,(down?85:76)+g,!down,.035);
   if(!plain){
     if(!removeLeft&&(u%8===0||skip&&u===6))hit(gL,t+u-.036,d-.02,n.left.slice(0,2),88+g,false,.04);
     hit(gR,t+u+.031,d-.16,n.right.slice(even?0:1),(down?81:74)+g,!down,.047);
   }
 }
 for(let u of [2,6,10,14])if(u<stop){
   hit(key,t+u+.028,1.32,mid,78+g,!!(u%8>4),.032);
   if(i>=4&&i<8&&u%8>4)hit(mute,t+u+.078,.87,n.right.slice(-2),70,!!(i%2),.052);
 }
 if(stop>5)hit(pad,t+.13,Math.min(stop-.3,14.5),mid.slice(0,3),67+g,false,.042);
 if(i===0||i===8)kit.n(t+.039,.51,i===0?49:55,i===0?98:91);
}
// The first 8 bars have the same top line as the opening. A player is allowed
// to finish what the other player started, before both parts share a rhythm.
export function round(a,at,v=1){
 const {bar,dub,bit,orb,rose,pluck,chip,box,ep,key,gL,gR,kit,K,hit,bass,roll,song}=a;
 const {melody,dot,fill,kick,snap,hats}=motion(a);
 for(let [i,c]of base.entries()){
   const t=bar(at+i),ps=first[i],last=i===7,ask=i%2===0,close=i===3;
   const grid=structuredClone(times[last?2:i%2]);
   const stop=last?11.61:close?10:16;
   rhythm(a,t,c,i,{power:i<2?0:-1,stop,removeLeft:i===5});
   if(close)grid.at(-1)[1]=1.86;
   let give=v===2?!ask&&i!==3||i===6:v===3?i===1||i===4||i===5||i===6:i>=4&&!last;
   const tail=ask?i===6?'a f':'g e':i===5?'e g':'d g';
   if(!give){
     melody(t,ps,grid,{vol:i===7?101:104,light:i===3||i===7,slide:.91});
     if(!close&&!last){
       const answer=v===2&&i===2?'g e c':tail;
       twang(a,t,answer,answer.length===5?[[11.59,1.12,3,-.34],[13.23,.86,-3],[14.6,1.04,-2]]:[[12.016,1.35,2,-.36],[14.04,1.46,-1]],101);
       roll(t,tail,[12.13,14.11],77,pluck,1);
       if(v!==1)roll(t,tail,[12.15,14.11],79,rose,1);
     }
   }else{
     twang(a,t,ps,grid,102);
     // The lighter voice doubles the three accented notes only.
     let vs=pitches(ps);
     for(let j of [0,2,4]){
       const [u,d]=grid[j];
       dub.n(t+u+.063,d*.827,vs[j]+K+12,79);
       if(v!==2)chip.n(t+u+.047,d*.66,vs[j]+K,77);
     }
     if(!last)melody(t,tail,[[12.01,1.28,3],[14.01,1.35,-1]],{vol:96,light:true,slide:0});
   }
   if(i===1)fill(t,[[10.1,38,60],[13.98,38,85],[15.03,38,64]],.32);
   if(i===3){
     for(let j=0;j<3;j++){
       const o=t+10.05+2*j;
       dot(o,j,.99);dub.n(o+.063,1.38,K+(j===2?67:64),79);
     }
     if(v===2)fill(t,[[12.04,38,84],[14,45,77],[15,41,80]],.21);
   }
   if(i===4)kit.n(t+.032,.41,55,86);
   if(i===5)fill(t,[[10.02,38,58],[14.05,38,71]],.27);
   if(last){
     fill(t,[[12,38,105],[13,38,66],[14.04,45,89],[15,41,94]],.37);
     // The guitar carries the handoff across the end of the old repeat.
     if(!give)twang(a,t,'d g b',[[12,1.42,0,-.58],[14,.75,-4],[15,.77,0]],95);
     else roll(t,'d g b',[12,14,15],86,chip,0);
   }
 }
}
