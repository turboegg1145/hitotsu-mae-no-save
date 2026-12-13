import {takes,verse} from './notes.mjs';
import {pitch,pitches} from '../ink.mjs';
import {wave,old} from '../第二版/path.mjs';
import path from 'node:path';
// All seven rewrites share only the point of arrival. The phrase shrinks
// from four to three to two beats; the fourth one belongs to the player.
const notes={
 Am:'-a c e g',F:'-a c f',F9:'-a c f g',C:'-g c e g',Ce:'-g c e g',G6:'-b d e g',G:'-b d g',Em:'-b d g',Dm:'-a c d f',Gb:'-b d g'
};
const shift={Ce:3,Gb:3,Cg:5};
export function connect(a,at,key,mode,extra){
 const {bar,K,hit,box,kit,bass,ch,ep,sub,finger,rose,bit,chip,roll,song,pluck,pad,gL,gR,menu,click}=a;
 const {h,changes,ss,approach}=takes[key];
 const t=bar(at),end=bar(at+h),long=ss[0].grid.startsWith('-'),late=approach===4;
 if(long){
    for(let p of [chip,rose]) for(let j=p.a.length-1;j>=0;j--) if(p.a[j][0]>t-4.3&&p.a[j][0]<t)p.a.splice(j,1);
    box.n(t-2.02,.44,36,82);kit.n(t-1.96,.38,42,51);
 }
 const line=verse(key);
 for(let [i,label] of changes.entries()){
    let o=t+16*i,isEnd=i===h-1,before=i===h-2,part=i>=h-2?3:i>=h-4?2:1;
    let march=(key==='N5'||key==='N6')&&i<2;
    let d=ch(label),mid=pitches(notes[label]).map(n=>n+K);
    const light=long&&i<=3;
    const lock=!light&&part>=2;
    const stop=!isEnd?16:late?10.14:7.69;
    const rim=light&&i<2||march;
    let kick=i%2?[0,6,8,14]:[0,8,14];
    if(lock)kick=i%2?[0,6,8,14]:[0,6,10,12];
    if(isEnd)kick=late?[0,6,8]:[0,6];
    if(before)kick=[0,6,10,12];
    // backbeat moves from the sidestick to a quieter version of the chorus snare
    for(let u of kick){
       let v=u%8===0?114:u%4===0?102:u===6?101:93;
       box.n(o+u,.57,36,v-(light?3:0));
       kit.n(o+u+.017,.44,36,v-(light?20:14));
    }
    for(let u of [4,12])if(u<stop){
       box.n(o+u+.054,.47,rim?37:38,rim?89:part>=2?75:69);
       box.n(o+u+.111,.5,39,part>1?68:60);
       kit.n(o+u+.023,.57,rim?40:38,rim?83:part>=2?101:93);
    }
    for(let u=0;u<stop-.25;u+=2){
       const open=u===14&&(i%2===1)&&!isEnd&&!before;
       box.n(o+u+.015,.41,42,u%4?43:30);
       kit.n(o+u+.03,.47,open?46:42,(u%4?71:46)+(u%8===2?4:0)+(lock?4:0));
    }
    if(!isEnd&&lock&&i%2)kit.n(o+10.11,.46,38,47);
    if(before&&late){kit.n(o+13.017,.42,38,62);kit.n(o+15,.45,45,73)}
    const fall=shift[label]??7;
    let feet=march?[[0,3.88],[4,1.57,12,85],[6,1.41,0,91],[8,3.36],[12,1.47,12,84],[14,1.32,fall,80]]:
       light?[[0,5.41,0,103],[6,1.57,0,88],[8,3.41,0,102],[12,1.71,12,87],[14,1.54,fall,81]]:
       i%2?[[0,3.68,0,105],[4,1.35,12,83],[6,1.34,0,91],[8,3.57,0,101],[12,1.55,fall,81],[14,1.63,12,86]]:
       [[0,3.63,0,107],[4,1.48,12,85],[6,3.48,0,102],[10,1.42,12,86],[12,2.92,0,103],[15,.71,12,78]];
    if(isEnd)feet=late?[[0,3.56,0,108],[4,1.31,12,84],[6,1.34,0,97],[8,1.68,0,105]]:[[0,3.55,0,106],[4,1.43,12,84],[6,1.45,0,95]];
    bass(o,label,feet,{sub:light?-5:part===3?-2:-3,fing:light?-7:part===3?0:-3});
    let cuts=lock&&!march?i%2?[[0,4.39,87],[6,1.36,78],[8,4.28,84],[14,1.6,77]]:[[0,4.59,84],[6,2.37,81],[10,1.43,75],[12,3.05,86]]:
      [[0,5.21,82],[8,3.76,82]];
    if(isEnd)cuts=late?[[0,4.44,87],[6,1.43,76],[8,1.97,91]]:[[0,4.15,88],[6,1.45,82]];
    const upper=d.right;
    for(let [u,len,v] of cuts){
      let up=u%4!==0;
      let ns=isEnd&&u===0&&long?[K+55,K+60,K+62,K+67]:mid;
      hit(ep,o+u+.027,len,ns,v-(lock?3:0),up,.026);
      if(!rim&&lock)hit(a.key,o+u+.008,len*.82,ns,82-(up?10:1),up,.027);
      if(part>=2&&!light&&(!march||isEnd)&&(!isEnd||u<8)){
         hit(gR,o+u+.033,Math.min(3.61,len-.07),upper.slice(-2),v-(part===3?9:17),up,.041);
         if((before||isEnd)&&u%4===0){
            let left=d.left.slice(0,2).map(n=>n<40?n+12:n);
            if(left[0]>=left[1])left=[left[1],left[0]];
            hit(gL,o+u-.032,len*.92,left,part===3?80:73,up,.04);
         }
      }
    }
    if(rim||!lock)for(let u of [2,6,10,14]){
        if(u<stop-.35)hit(a.key,o+u+.021,1.36,mid,77+((u%8===6)?2:0),u%8===6,.033);
    }
    if(!isEnd){
      hit(pad,o+.098,before?14.88:15.32,mid.slice(0,3),light?61:part>=2?71:63,false,.043);
      if(light||march)for(let [j,m]of [0,1,2,1].entries()) {
        const p=mid[m]+12;
        pluck.n(o+2+j*4+.05,1.02,p,57+(j%2?6:0));
      }
    }
 }
 if(/^[XY]/.test(key))arrive(a,at,key,mode,extra);
 if(long){
    for(let i of [0,1]){
      const o=t+i*32;
      const ps=i===0?'d g':'e g';
      roll(o,ps,[25.79,27.85],81,bit,1);
      roll(o,ps,[25.92,27.88],87,rose,1);
    }
 }else if(h>=6){
   roll(t,'d g',[28.17,30.13],73,rose,1);
   roll(t,'d g',[28.08,30.07],68,chip,0);
 }
 const undo=late?end-3.87:end-5.47;
 click(undo-.37,114);menu.n(undo,.57,late?52:51,104);
 box.n(undo+.063,.43,37,92);
 if(late)roll(undo,'g d -b',[.13,1.15,2.19],96,bit,1);
 else roll(undo,'g d -b -g',[.09,1.13,2.18,3.21],91,bit,1);
 if(!late)kit.n(end-4,.44,38,89);
 for(let [u,k,v]of [[-2,45,80],[-1,41,92]])kit.n(end+u+.026,.41,k,v);
}

function arrive(a,at,key,mode,extra){
 const {bar,ep,box,kit,pluck,chip,bit,rose,sub,finger,gR,gL,ch,pad,roll,song,hit,K}=a;
 const t=bar(at), w=bar(at+6),end=bar(at+8), c=takes[key].changes;
 const quiet=mode===1, short=mode===2;
 function range(part,from,to,fn){
   for(let i=part.a.length-1;i>=0;i--){
     const n=part.a[i];
     if(n[0]>=from-.098&&n[0]<to-.11)if(fn(n,n[0]-from))part.a.splice(i,1);
   }
 }
 // Onsets of ta-(t)-ta go-mo-ji arrive at the positions of ma-(t)-te ma-(t)-te ma...
 // The bass takes the long fifth note into the last bar. The snare and hat stay in time.
 for(let p of [gL,gR,ep,a.key]){
   range(p,t+64,end,(n,u)=>{n[3]=Math.round(n[3]*(p===gR?.82:p===gL?.79:.95))});
 }
 for(let b of [0,2]){
   let o=t+16*b;
   for(let [i,u] of [0,4,10,12].entries()){
     const k=key==='X3'?[67,67,64,67]:b===0?[67,67,65,67]:[67,67,64,64];
     rose.n(o+u+.066,1.56,K+k[i]+12,i===0?67:i===1?74:65);
   }
   let l=bar(at+b+1);
   if(!quiet){
     const d=ch(c[b+1]);
     // Thin shell on beat 1, no change to the pattern under the answer.
     hit(ep,l+6.023,1.7,d.mid.slice(-2),75,true,.044);
   }
 }
 let chord=ch(c[6]);
 for(let b of [4,5]){
    let r=ch(c[b]).mid,q=bar(at+b);
    if(!short)for(let [j,u] of [2,6,10,14].entries())if(j!==3||b!==5){
      let up=r[[0,2,1,2][j]];
      pluck.n(q+u+.056,1.41,up+12,64+3*(j%2));
    }
    if(b===5&&!quiet){
      kit.n(q+13.05,.46,37,60);kit.n(q+15.06,.47,38,81);
    }
 }
 if(quiet){
   for(let p of [gL,gR])range(p,t,end,()=>true);
 }
 if(!short){
   for(let [step,u] of [0,4,6,10,12].entries()){
     const held=step===0||step===2;
     const note=verse(key)[3].ns[step].k;
     if(held||step===4){
       pluck.n(w+u+.022,held?1.92:2.64,note+K,step===4?80:76);
       if(step!==4)rose.n(w+u+.044,2.17,note+K+12,67);
     }
   }
 }
 if(key==='X1'||key==='X4'||key==='X6'||key.startsWith('Y')){
   // Keep a restless 2 and 4; remove the unmotivated drum run.
   range(kit,w,w+16,(n,u)=>u>12.6&&[45,38].includes(n[2]));
   for(let p of [gL,gR,ep,a.key]){
     range(p,w,w+16,(n,u)=>{if(u<4&&n[1]>3.46)n[1]=3.46});
   }
   if(!quiet){
      hit(ep,w+4.08,1.49,chord.mid.slice(0,2),70,true,.021);
   }
 }
 range(kit,w+16,end,(n,u)=>n[2]===42&&u>6.29);
 if(key.startsWith('Y'))decorate(a,at,key,mode,extra);
 // One unaccented upbeat tends into the first note. No riser or pre-played chorus.
 if(!short){
    let dur=key==='X4'?4.76:3.32;
    hit(pad,w+16.08,dur,ch('G').mid,67,false,.04);
 }
 if(quiet){
    range(kit,w+16,end,(n,u)=>u>4.25);
    range(box,w+16,end,(n,u)=>u>4.25);
 }
}

// Reinforce only the parts of the sentence that the listener has heard before.
// A restrained low harmony answers the second "sore" and the word "five".
function decorate(a,at,key,mode,extra){
 const {bar,K,box,kit,pluck,chip,rose,hit,ch,song,roll}=a;
 const t=bar(at), end=bar(at+8);
 const natural=mode===0, soft=mode===1||mode===3, k=soft?1:0;
 const bands=k===1?[[1.91,2.15,-1],[4.95,.96,-.61],[6.08,1.36,2]]: [[1.89,1.99,-.58],[4.94,.95,-.65],[6.08,1.35,.72]];
 let slice=bands;
 if(mode===2)slice=[[1.68,2.07,-1],[5.92,1.52,.72]];
 if(mode===4)slice=[];
 for(let [b,d,db] of slice){
   if(b<1)continue;
   const big=mode===2?2:k;
   extra[4].items.push(wave(path.resolve(old,'v3/SH/Teto_01.wav'),'裏声'+big,(bar(at+b)-4)*a.T+.008,16*a.T*d,(144*big+16*b)*a.T,db,.04,.04))
 }
 if(natural||mode===2){
   const m=(end-10.03)*a.T;
   extra[3].items.push(wave(path.resolve(old,'breath/Teto_01.wav'),'息',m,.178,.196,-2.46,.056,.044));
 }
 if(mode!==2&&mode!==4){
    // Same two note pickup, now answered slightly left of centre.
    for(let b of [1,3]){
       const abs=bar(at+b);
       let ks=ch(b===1?'G':'Am').mid;
       if(mode===0){
           hit(a.key,abs+12.097,1.32,ks.slice(-2),72,true,.025);
       }
       if(mode===3)for(let n of bitSafe(a))if(n[0]>=abs+9.5&&n[0]<abs+13.98)n[3]-=7;
    }
 }
 function bitSafe(a){return a.bit.a}
 if(mode===1||mode===3){
    for(let p of [kit,box])for(let n of p.a){
       if(n[0]>=t+64&&n[0]<end-.08&&n[2]===38)n[3]=Math.round(n[3]*.95);
    }
 }
 if(mode===2){
    let last=bar(at+7);
    for(let p of [a.gL,a.gR])for(let n of p.a)if(n[0]>=last-32&&n[0]<end-.08)n[3]=Math.round(n[3]*.87);
 }
}
