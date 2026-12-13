import {motion} from './moves.mjs';
import {get,q} from './form.mjs';
import {connect} from '../第三版/connect.mjs';
import {lilt} from '../第三版/balance.mjs';
import {steps} from '../band.mjs';
export function turnaround(a,at=48,rev=0){
 const {bar,hit,ch,bass,gR,gL,kit,pad,ep,key,orb,chip,pluck,rose,bit,dub,roll,box}=a;
 const {beat,melody,fill}=motion(a);
 const lines=[
  [['e g e g C', [0,[2,1.02],4,[6,1.08],[8,3.56,9]]],
   ['d e g e c',[0,2,4,6,[8,3.58,6]]],
   ['f a f a C a',[0,[2,1.14],4,[6,1.13],[8,2.92,6],[12,1.78]]],
   ['b a g d b g d',[0,2,[4,1.9],7,[8,1.43],10,[11,.79]]]],
  [['g a g a C',[ [0,2.82],4,[6,2.91],10,[12,3.69,9]]],
   ['b g e g e',[ [0,3.77],4,[6,3.28],10,[12,3.32]]],
   ['f a f a C a',[0,[2,1.14],4,[6,1.13],[8,2.92,6],[12,1.78]]],
   ['b a g d b g d',[0,2,[4,1.9],7,[8,1.43],10,[11,.79]]]],
  [['g a g a C',[ [0,2.82],4,[6,2.89],10,[12,3.67,10]]],
   ['b g e g e',[ [0,3.75],4,[6,3.3],10,[12,3.24]]],
   ['a g e f a g f',[0,2,4,6,[8,2.77],12,14]],
   ['d g a b D b g d',[0,2,4,6,8,9,10,[11,.72]]]]
 ];
 const full=rev>0;
 for(let [i,[s,ts]] of lines[rev].entries()){
    let x=bar(at+i),cut=i===3,even=i%2===0,c=['F','Ce','Dm','G'][i];
    let {mid,right,left}=ch(c);
    let big=full&&i<2;
    beat(x,{kd:big?[0,6,10,12]:cut?[0,6,8]:[0,6,8,14],v:115,sk:i<2?102:96,hv:74,end:cut?9:16,open:i===1});
    if(i===0)kit.n(x,.53,55,94);
    if(i===1)fill(x,[[13.18,38,54],[14.94,38,73]],.32);
    if(cut)fill(x,[[9.97,38,88],[10.97,45,87],[12,41,102]]);
    bass(x,c,big?[[0,3.63,0,106],[4,1.39,12,83],[6,3.49],[10,1.4,12,89],[12,3.47,0,102]]:
       cut?[[0,3.54],[4,1.57,12,84],[6,1.34,0,91],[8,3.71,0,106]]:
       [[0,3.68],[4,1.58,12,87],[6,1.48,0,94],[8,3.69],[12,1.35,12,83],[14,1.33,7,91]],{sub:-1,fing:-2});
    const chops=big?[[0,3.6],[6,2.5],[10,1.47],[12,3.34]]:cut?[[0,3.3],[6,1.3],[8,3.47]]:[[0,4.29],[6,1.5],[8,4.1],[14,1.3]];
    for(let [u,d]of chops){
       let up=!!(u%4);
       hit(ep,x+u+.019,d,mid,up?76:88,up,.028);
       if(i<3){
         hit(gR,x+u+.031,d*.9,right,up?77:82,up,.041);
         if((i<2&&!up)||big&&u===6)hit(gL,x+u-.046,d-.114,left.slice(0,2),88,up,.051);
       }
    }
    for(let u of (cut?[2,6,8]:[2,6,10,14]))hit(key,x+u+.012,1.38,mid,81);
    if(!cut)hit(pad,x+.11,14.2,mid.slice(0,3),71);
    melody(x,s,ts,{vol:rev===2?102:106,flavor:rev===2&&i<2?1:0,light:cut});
    if(i<2&&!big||i===2&&rev!==2){
       let p=i===2?'f d':i?'e g':'g e';
       let taps=i===2?[14,15]:[12,14];
       roll(x,p,taps,87,chip,0);roll(x+.056,p,taps,92,pluck,1);
    }
    if(cut)a.click(x+14.12,102);
 }
}
export function still(a,at,k='W6',v=0){
 const {bar,hit,ch,bass,kit,pad,ep,key,orb,chip,pluck,rose,bit,roll,box,sub,finger,mute,dub,click}=a;
 const {beat,dot,snap,kick,fill,hats}=motion(a);
 a.mic(at,k,0,.09,{caption:'右、右……あれ？'});
 for(let [i,c] of get(k).cs.entries()){
   const t=bar(at+i),{mid,right}=ch(c),light=i<2;
   if(!i){
      for(let u of [0,4]){
        dot(t+u,u/4,.96);
        kick(t+u,u===0?110:93,18,false);
        sub.n(t+u+.016,2.85,ch(c).bass,94);
        hit(ep,t+u+.034,2.33,mid,80);
      }
      if(v===1)hats(t,8,67,false,false);
      if(v>1){hit(key,t+12,1.43,mid,73);box.n(t+12,.47,37,82)}
      continue;
   }
   if(i===1){
     if(k==='W4'||k==='W5'||v!==1){
       bass(t,c,[[0,5.76,0,89],[8,3.48,0,93]],{noBass:true,sub:-4});
       hit(ep,t+.028,3.9,mid,81);hit(ep,t+8.043,3.12,mid.slice(0,2),76,true);
       for(let u of [4,12])box.n(t+u+.04,.46,37,u===4?87:81);
       for(let u of [2,6,10,14])hats(t,u,56,false,false);
     }else{
       hit(ep,t+6.06,5.6,mid,84);
       box.n(t+12,.49,37,91);box.n(t+14,.38,42,42);
     }
     continue;
   }
   let last=i===7;
   beat(t,{kd:i===3?[0,6,8]:last?[0,6,8]:i%2?[0,6,8,14]:[0,8,14],kind:'rim',v:113,sk:89,hv:65,end:i===3?9.63:16,real:i>3});
   const foot=last?[[0,3.62],[4,1.43,12,81],[6,1.51,0,88],[8,4.69]]:
      i%2?[[0,5.73],[6,1.31,0,88],[8,3.5],[12,1.36,c==='Ce'?3:7,77],[14,1.34,12,79]]:
      [[0,3.59],[4,1.49,12,81],[6,1.53,0,91],[8,3.71],[12,1.49,12,82],[14,1.55,7,86]];
   if(i===3){foot.splice(3);foot[2][1]=1.59}
   bass(t,c,foot,{sub:-6,noBass:i<4,fing:-8});
   for(let u of [0,8])hit(ep,t+u+.042,u?i===3?1.51:3.67:4.9,mid,82,false,.031);
   for(let u of i===3?[2,6]:last?[2,6,10]:[2,6,10,14]){
      hit(key,t+u+.031,1.32,mid,76,!!(u%8===6),.022);
      if(i>=4&&u%8===6)hit(mute,t+u+.066,.93,right.slice(1),72,true,.049);
   }
   if(i>3)hit(pad,t+.141,last?12.12:14.92,mid.slice(0,3),59,false,.04);
   if(i===2)a.song(t+.049,'e g C g',[[0,1.42],[4,1.47],[10,1.7],[12,1.32]],0,73,dub);
   if(i===3){
      for(let u of [10.05,12.05])dot(t+u,u>12?1:0,1.01);
   }
   if(i===4||i===5){box.n(t+8,.48,35,76);pluck.n(t+8.032,1.23,a.K+(i===4?81:79),83)}
   if(last)fill(t,[[10,37,71],[14,37,83]],.12);
 }
}

// The missing button returns alone, after "one square down".
export function firstStep(a,at,k='S4',version=0){
 const {bar,hit,bass,ch,pad,ep,key,chip,pluck,rose,bit,roll,box,sub,kit,mute,dub}=a;
 const {beat,kick,snap,dot,fill,hats}=motion(a);
 const score=get(k);
 a.mic(at,k,0,-.35,{caption:'はじめての一歩'});
 const S4=k==='S4',S2=k==='S2',off=S2?6:8;
 for(let [i,c] of score.cs.entries()){
   const t=bar(at+i),{mid,bass:r,right}=ch(c),head=i<4&&i%2===0,next=i===1||i===3,final=i===7,cut=final?7.69:16;
   if(head){
     // Keep the same rim shot underneath two attempts at taking the step.
     for(let u of [0,off]){
       kick(t+u,110,19);
       hit(ep,t+u+.023,2.79,mid,85,false,.027);
       hit(key,t+u+.042,2.64,mid.slice(0,3),79);
       if(version!==1)hit(mute,t+u+.069,1.16,right.slice(-2),77,false,.041);
     }
     for(let u of [4,12])snap(t+u,86,'rim');
     for(let u of [2,6,10,14])hats(t,u,66,false,true);
     bass(t,c,[[0,3.03,0,101],[4,1.21,12,78],[off,3.19,0,99],[off+4,1.29,12,80],[14,1.61,7,79]],{sub:-5,fing:-9});
     if(version!==1)for(let u of [0,off]){
       const note=score.seq[i/2].ns[u?2:0].k;
       pluck.n(t+u+.036,1.47,note+12+a.K,81);
     }
     continue;
   }
   if(next){
     const heavy=version===2;
     beat(t,{kd:heavy?[0,6,8,14]:[0,8],kind:heavy?'side':'rim',sk:heavy?93:86,hv:66,v:111,open:i===3});
     bass(t,c,[[0,4.21],[6,1.48,0,91],[8,3.3],[12,1.61,c==='Ce'?3:7,83],[14,1.53,12,78]],{sub:-5,fing:-7});
     for(let u of [0,8])hit(ep,t+u+.026,4.07,mid,81);
     for(let u of [2,6,10,14])hit(key,t+u+.018,1.47,mid,76);
     if(version!==1){
       const notes=i===1&&c==='G'?'d g':i===1?'e g':'e g';
       roll(t,notes,[11.97,14.03],79,bit,1);
       roll(t+.067,notes,[11.99,14.04],88,rose,1);
     }
     if(i===3)fill(t,[[10.13,37,61],[14.13,37,72],[15,37,64]],.12);
     continue;
   }
   if(final){
     kick(t,109);snap(t+4,85,'rim');hats(t,2,64);
     bass(t,c,[[0,3.69],[4,1.4,12,79],[6,1.34,0,85]],{sub:-6,fing:-8});
     hit(ep,t+.035,5.81,mid,83);
     hit(key,t+2.017,1.28,mid,72);
     hit(key,t+6.032,1.16,mid,74);
     dot(t+(k==='S3'?12.036:10.13),2,1.17);
     continue;
   }
   let aim=i===6;
   beat(t,{kd:i===4?[0,6,8]:[0,8,14],kind:i===5?'side':'rim',sk:89,hv:69,v:113,open:i===5});
   bass(t,c,[[0,3.54],[4,1.46,12,78],[6,1.53,0,92],[8,3.53,0,101],[12,1.54,12,83],[14,1.57,7,85]],{sub:-6,fing:-7});
   for(let u of [0,8])hit(ep,t+u+.026,4.51,mid,84,false,.03);
   for(let u of [2,6,10,14])hit(key,t+u+.039,1.46,mid,77,!!(u%8>4),.031);
   hit(pad,t+.071,14.69,mid.slice(0,3),62,false,.044);
   if(version!==1&&i===5){
     a.song(t,'g e',[[11.04,1.08],[13.09,1.31]],1,75,pluck);
   }
   if(!aim&&version!==1)for(let u of [6,14])hit(mute,t+u+.041,1.03,right.slice(-2),71,true,.042);
 }
}
export function count(a,at,k='P1',v=0){
 const {bar,extra}=a;
 const n=extra[4].items.length;
 connect(a,at,'Y4',0,extra);lilt(a,extra,at,at+8,1);
 extra[4].items.splice(n);
 a.snip('*',bar(at+8)-6.05,bar(at+8)+.02);
 a.mic(at,k,0,-.68,{caption:'そのままでいて',end:118.5});
 if(v===2)extra[3].items.pop();
}

export function city(a,settings={}){
 const {walk='S4',turn=1,piano=2,reply='T6',stillness=0,decor=0,back=1}=settings;
 turnaround(a,48,turn);still(a,52,'W6',stillness);firstStep(a,60,walk,decor);count(a,68,'P1');
 // The first lead in each scene stays on its own.
 if(back){
   for(let [i,key]of ['声が届かない','つま先','そのままで'].entries()){
      if(i===1&&walk!=='S4')continue;
      a.mic(52+8*i,'shade'+i,4,[-.32,-.14,-.26][i],{dir:'Hwalk',caption:key,offset:i*160+12,start:-3.5,end:i===2?118:126,delay:.009});
   }
 }
 if(decor===3){
    const x=a.bar(61);
    for(let n of a.ep.a)if(n[0]>=x&&n[0]<x+.5&&n[2]===a.K+59)n[2]++;
 }
}
