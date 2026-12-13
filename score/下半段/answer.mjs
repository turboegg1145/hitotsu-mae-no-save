import {motion} from './moves.mjs';
import {get,q} from './form.mjs';
import {pitch,pitches} from '../ink.mjs';
import {patch,strip,wave} from '../midi.mjs';
import {voxdir} from './concert.mjs';
export function receive(a,at,k='T5',v=0){
 const {bar,bass,hit,ch,val,ep,pad,pluck,kit,box,sub,rose,roll,key,dub,chip,bit,K,extra,finger}=a;
 const {beat,dot,kick,snap,hats,fill}=motion(a);
 const m=get(k),piano=v===2||v===3?a.pianoPart():ep,warm=v===1||v===3;
 const fx=k==='T5'?-1.06:k==='T3'?-.86:k==='T1'?-.36:-1.7;
 const idx={T5:0,T3:1,T1:2,T6:0,T8:1,T9:2}[k]??0;
 a.mic(at,k,0,fx,{caption:'ありがとう',start:-11.97,offset:idx*160+12});
 for(let [i,c]of m.cs.entries()){
   const o=bar(at+i),late=i>=4,n=ch(c),s=i%2,tri=n.mid.filter((k,j)=>n.mid.length===3||j<3);
   const root=n.bass,mid=i===0&&c==='F'?val('-a c f'):tri;
   const real=piano!==ep;
   const ff=real?0:4;
   // A rocking left hand, a deliberately unbroken top note of the chord.
   if(i===0||i===2){
      let upper=mid;
      if(!warm||i===2)hit(piano,o+.027,6.75,upper,79+ff,false,.128);
      else hit(piano,o+3.96,3.52,upper.slice(-2),79+ff,false,.092);
      if(real){
        piano.n(o+.007,warm&&i===0?5.96:6.91,root+12,77);
        if(i!==0||warm)piano.n(o+8.04,6.41,root+12,71);
      }
      if(i===0){
        if(!warm)bass(o,c,[[0,7.12,12,82]],{noBass:true,sub:-5});
        hit(pad,o+.19,15.52,mid,60,false,.076);
        if(!warm)hit(piano,o+8.12,6.71,mid.slice(-2),68+ff,true,.071);
      }else{
        bass(o,c,[[0,6.67,0,86],[8,6.66,12,77]],{noBass:true,sub:-6});
        hit(pad,o+.151,14.86,mid,67,false,.059);
        hit(piano,o+8.18,4.69,mid,74+ff,true,.065);
        if(warm)box.n(o,.43,36,83);
      }
   }else if(!late){
      const shell=c==='Fm6'?val('-ab c f'):c==='G'?val('-b d g'):c==='Ce'?val('-g c e'):tri;
      hit(piano,o+.09,7.68,shell,74+ff,false,.132);
      if(real){
        piano.n(o+.019,9.42,root+12,74);
      }
      hit(pad,o+.257,i===3?12.52:13.84,shell,67,false,.084);
      if(!warm||i===3)bass(o,c,[[0,9.66,0,84]],{noBass:true,sub:-7});
      let high=(c==='G'||c==='Gb')?'b d':c==='Ce'?'g e':c==='C7g'?'bb g':c==='Cg'?'g e':c==='Fm6'?'ab f':'e c';
      if(i===1){
        for(let [j,h]of pitches(high).entries()){
          let p=h+K+(h<65?12:0);
          piano.n(o+5.97+2*j,1.86,p,real?68:81);
          rose.n(o+6.042+2*j,1.41,p+12,v>=2?54+6*j:68+5*j);
        }
      }else{
        let h=c==='Fm6'?'f d':'e g';
        roll(o,h,[8.12,10.18],76,dub,1);roll(o,h,[8.17,10.2],78,pluck,0);
        for(let u of [8,12])box.n(o+u+.04,.53,37,u===8?74:83);
        for(let u of [10,14])hats(o,u,51,false,false);
      }
   }else{
      let last=i===7;
      const mid2=c==='F'?val('-a c f'):n.mid;
      for(let u of last?[0]:[0,8]){
        hit(piano,o+u+.019,last?6.12:u?3.16:5.6,mid2,78+ff,!!u,.053);
        if(real)piano.n(o+u,u===0?6.26:4.01,root+12,u===0?76:65);
      }
      bass(o,c,last?[[0,5.78,0,95],[6,1.37,0,81]]:[[0,5.47,0,94],[6,1.54,12,74],[8,5.64,0,95],[14,1.47,12,75]],{sub:-6,noBass:i<6,fing:-9});
      for(let u of last?[2,6]:[2,6,10,14])hit(key,o+u+.027,1.33,n.mid.slice(-3),71,false,.032);
      beat(o,{kind:'rim',sk:80,hv:61,kd:i===5?[0,6,8]:[0,8],v:104,real:i>=6,end:last?7.6:16});
      if(!last)hit(pad,o+.123,14.28,mid2.slice(0,3),62,false,.041);
      if(i===5)box.n(o+12.61,.42,35,79);
      if(last)blink(a,o+10,1);
   }
 }
}
export function blink(a,t,v=1){
 const {bit,box,rose,dub,K}=a;
 for(let i of [0,1]){
    let o=t+i*3,vel=(i?86:92)*v,k=K+(i?79:74);
    bit.bend(o,0);bit.curve(o,.69,x=>-.33+1.26*Math.sin(x*Math.PI),9);
    bit.n(o,.767,k,vel);bit.bend(o+.92,0);
    rose.n(o+.033,.93,k,vel-6);dub.n(o+.052,1.08,k-12,vel+1);
    box.n(o+.01,.43,35,vel+4);
 }
}
