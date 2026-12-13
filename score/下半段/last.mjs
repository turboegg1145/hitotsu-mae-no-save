import {motion} from './moves.mjs';
import {get} from './form.mjs';
import {chorusBand,hole} from '../band.mjs';
import {shade} from './concert.mjs';
import {twang} from './bag.mjs';
export function lastRefrain(a,at,j='J1',k='K2',v=0){
 const {bar,snip,tune,adjust,ch,hit,bass,K,ep,kit,box,key,gL,gR,chip,rose,bit,dub,roll,song,pluck,pad}=a;
 const {dot,beat,snap,kick,fill,hats}=motion(a);
 chorusBand(a,at,2);
 a.mic(at,j,1,-.06,{caption:'待って、まだ！',end:120.88,fo:.028});
 a.mic(at+8,k,1,.05,{caption:'二歩と一歩',start:-7.12,fi:.014,offset:172,end:129.07});
 shade(a,at,j,2,.06,{end:122,start:-3.69});shade(a,at+8,k,2,.01,{end:128.01});
 if(!v)return;
 const q=bar(at);
 // Replies in the second four and the two short holds in the first refrain.
 for(let [i,hi]of [[1,false],[5,true]]){
   const o=bar(at+i);
   let tones=hi?'g b D':'D b g';
   song(o+.046,tones,[[5.14,.73,78],[6.1,.79,82],[7.03,.77,79]],0,80,dub);
   if(i===5){
      hit(ep,o+.07,4.82,ch('G').mid,80,false,.04);
      roll(o+.04,'g b D',[5.07,6.12,7.13],78,pluck,1);
   }
 }
 if(v!==2){
   for(let i of [4,5,6]){
     const t=bar(at+i),cs=['F','G','Dm'][i-4];
     for(let u of i===6?[0,4]:[0,6,12]){
       let notes=ch(cs).mid;
       pluck.n(t+u+.071,1.47,notes[u===6?2:1]+12,71);
     }
   }
   // A stepwise bass answer to "I can walk".
   const o=bar(at+7);
   snip('sub finger',o+6,o+10);
   bass(o,'C',[[6,1.36,7,85],[8,1.5,12,99],[10,1.47,14,93],[12,1.51,16,98]],{noSub:true});
   a.sub.n(o+6.03,1.47,ch('C').bass+7,88);
   a.sub.n(o+8.03,3.28,ch('C').bass,101);
   for(let i of [8,9,10]){
      let t=bar(at+i),label=['F','Egs','Am'][i-8];
      hit(ep,t+.124,4.41,ch(label).mid,78,false,.05);
      hit(ep,t+8.04,3.54,ch(label).mid,74,true,.05);
   }
 }
 // 'Three steps': who takes the third? First let two pings speak unaccompanied.
 const o=bar(at+11);
 snip('bit pluck box',o+7.76,o+15.65);
 dot(o+8,0,1.06);dot(o+10.52,1,1.04);
 if(v===1){
   const m=bar(at+12);
   // The first answer stays on the light side of the backbeat, then the third
   // step just before 'atashi' calls the electric guitars back in.
   snip('box kit finger sub gL gR key pad pluck',m,m+13.61);
   kick(m,111,16);kick(m+6,99,16);
   snap(m+4,90,'side');
   for(let u of [0,2,4,6,8,10])hats(m,u,69);
   bass(m,'F',[[0,4.44,0,102],[6,4.01,0,97]],{sub:-2,fing:-2});
   const mid=ch('F').mid;
   for(let u of [0,6]){
     hit(ep,m+u+.016,3.92,mid,83);
     hit(key,m+u+.036,3.74,mid,79,true,.029);
   }
   hit(pad,m+.11,11.29,mid.slice(0,3),66);
   dot(m+12.29,2,1.12);
   box.n(m+14,.54,36,102);kit.n(m+14.06,.45,38,83);
 }else{
   const m=bar(at+13);
   snip('box kit sub finger gL gR pluck key pad',m+6,m+15.96);
   for(let id of ['sub','finger','gL','gR','key','pad','pluck'])for(let n of a[id].a){
     if(n[0]>=m-.12&&n[0]<m+6&&n[0]+n[1]>m+6)n[1]=m+5.93-n[0]
   }
   dot(m+10.05,2,1.12);
   fill(m,[[13.91,38,95],[15,45,86]]);
 }
 let pen=bar(at+14),end=bar(at+15);
 if(v!==2){
   kit.n(pen+.05,.47,55,87);
   hit(ep,pen+.137,6.58,ch('Dm').mid,79);
 }
 // A high answer to "near", now in the two halves of the stereo field.
 adjust('gL gR',at+13.96,at+15.95,.967);
 if(v===1){
    snip('kit box',end+9.4,end+15.8);
    fill(end,[[10,38,75],[12,38,103],[14,45,91],[15,41,82]],.4);
 }
}
export function showTheWay(a,at,v=0){
 const {bar,ep,ch,hit,key,bass,sub,pad,box,kit,bit,pluck,rose,roll,chip,dub,orb,gL,gR}=a;
 const {beat,melody,dot,fill,kick,snap,hats}=motion(a);
 a.mic(at,'D1',0,.06,{caption:'ご案内！',bars:4});
 shade(a,at,'D1',4,1.11,{bars:4});
 for(let [i,c]of ['F','Ce','Dm','G'].entries()){
    const t=bar(at+i),mid=ch(c).mid,left=ch(c).left,right=ch(c).right;
    let light=v===0||v===2&&i<=1;
    let first=i<2;
    let end=i===3;
    beat(t,{kd:first?[0,6,8,14]:[0,6,8,12],sk:light?91:99,kind:light?'side':'thin',end:end?7.91:16,hv:light?69:75,v:light?114:117,open:i===1});
    if(i===0&&!light)kit.n(t+.041,.52,55,89);
    bass(t,c,end?[[0,3.46,0,102],[4,1.43,12,87],[6,1.44,0,91]]:
     [[0,3.58],[4,1.43,12,84],[6,1.49,0,96],[8,3.68],[12,1.44,12,85],[14,1.61,i===1?3:7,88]],{sub:light?-5:-3,fing:light?-5:-2});
    let cuts=end?[[0,3.65],[6,1.45]]:[[0,4.31],[6,1.42],[8,3.56],[12,2.93]];
    for(let [u,d] of cuts){
      hit(ep,t+u+.03,d,mid,81,!!(u%4),.028);
      if(!light)hit(gR,t+u+.031,d-.25,right,81,!!(u%4),.041);
      if(!light&&u%8===0)hit(gL,t+u-.047,d+.21,left.slice(0,2),83,false,.042);
    }
    for(let u of end?[2,6]:[2,6,10,14])hit(key,t+u+.032,1.31,mid,76);
    if(!end)hit(pad,t+.09,14.33,mid.slice(0,3),69,false,.04);
    if(first){
       box.n(t+8,.43,35,79);pluck.n(t+8.02,1.57,a.K+(i===0?81:79),86);
       if(v!==0)roll(t,i?'g e':'a f',[7.93,9.06],80,dub,1);
    }
    if(end){
      const n=ch('C');
      bass(t+8,'C',[[0,4.75,0,102]]);
      hit(ep,t+8.03,4.58,n.mid,92);
      hit(key,t+8.04,4.41,n.mid,84);
      if(v!==0){hit(gL,t+7.955,4.47,n.left,92);hit(gR,t+8.05,4.28,n.right,86);}
      kick(t+8,118);kit.n(t+8,.41,55,87);
      fill(t,[[11,38,62],[12,38,104],[13.04,45,85],[14.05,45,79],[15.01,41,92]],.36);
    }
 }
}

// Resolve the first four bars of the title. One part starts low, the reply
// starts high. The same two rests always belong to the other part.
export function together(a,at,mode=1){
 const {bar,ch,hit,roll,pluck,key,kit,ep,bass,gL,gR,bit,a1,pad,chip,box,rose,dub,K}=a;
 const {melody,beat,dot,fill}=motion(a);
 let last=mode===2;
 for(let [i,c]of ['C','Gb','Am','Cg'].entries()){
   const t=bar(at+i),n=ch(c),ask=i%2===0,end=i===3;
   const grid=[[0,1.72,4],[2,1.09,-5],[4,1.74,3],[6,1.04,-7],[8,3.46,9]];
   let ps=ask?'e g e g C':end?'d e g e c':'d e g e d';
   let ts=ask?grid:[0,2,4,6,[8,end?2.01:3.31,5]];
   melody(t,ps,ts,{vol:mode===0?100:105,flavor:0,light:mode===0||end});
   if(mode!==0){
      if(ask){
        twang(a,t,'c e g e c',[[0,2.85,0,-.36],[4,2.94,-2],[8,3.51,4,-1.01],[12,1.38,1],[14,1.45,-1]],92);
      }else if(!end){
        twang(a,t,'-b d g b g',[[0,2.53],[4,2.74],[8,3.36,4,-.7],[12,1.45],[14,1.37,-2]],90);
      }else twang(a,t,'-g c e c',[[.09,2.87],[4.14,1.57],[6.1,1.29],[8,1.83]],89);
   }
   let bright=ask?'g e':'d g';
   if(!end){
      roll(t,bright,[12.12,14.12],91,chip,0);
      roll(t,bright,[12.15,14.16],94,pluck,1);
      roll(t,bright,[12.07,14.21],81,rose,1);
   }
   beat(t,{kd:end?[0,6,8]:ask?[0,6,8]:[0,6,8,14],end:end?8.4:16,hv:75,v:117,sk:101,open:i===1,ride:i<2});
   if(i===0)kit.n(t,.54,49,100);
   if(i===1)fill(t,[[10.05,38,57],[13.98,38,89],[15,38,71]],.38);
   const cuts=end?[[0,3.83],[6,1.35],[8,1.67]]:[[0,3.54],[6,1.48],[8,3.27],[14,1.42]];
   for(let [u,d]of cuts){
      let down=u%4===0;
      hit(ep,t+u+.038,d,n.mid,down?86:77,!down,.031);
      if(mode!==0){
        if(down)hit(gL,t+u-.036,d+.05,n.left.slice(0,2),92,false,.045);
        hit(gR,t+u+.029,d-.13,n.right,down?86:78,!down,.048);
      }
   }
   bass(t,c,end?[[0,3.85],[4,1.44,12,84],[6,1.5,0,92],[8,1.81,0,106]]:
       [[0,3.53,0,104],[4,1.44,12,88],[6,1.51,0,94],[8,3.5,0,106],[12,1.49,12,87],[14,1.48,i===1?3:7,86]],{sub:-1,fing:-2});
   for(let u of end?[2,6]:[2,6,10,14])hit(key,t+u+.029,1.37,n.mid,81);
   hit(pad,t+.087,end?9.13:14.58,n.mid.slice(0,3),69);
   if(end){
     // The first complete set of steps after they meet.
     for(let u of [0,1,2]){
        let s=t+10.19+u*1.983;
        dot(s,u,1.09);
        if(mode!==0)dub.n(s+.062,1.48,K+(u<2?64:67),83);
     }
   }
 }
}
export function keep(a,at,k='E4',mode=0){
 const {bar,ch,hit,key,bass,sub,ep,rose,box,kit,song,roll,click,chip,bit,dub,pluck,menu,pad}=a;
 const {beat,snap,kick,dot,melody}=motion(a);
 const ending=get(k);
 const fine=k==='E4',short=k==='E3',x=bar(at);
 a.mic(at,k,0,-.19,{caption:'上書きしますか？',bars:6});
 if(fine&&mode!==2)shade(a,at,k,4,-1.17,{start:45,bars:6});
 const little=mode===2,full=mode===1;
 const c=ch('C');
 for(let i of [0,1]){
    let o=x+16*i,n=ch(i===0?'C':short?'Gb':'G');
    if(!little)kick(o,i===0?107:97,18,false);
    hit(ep,o+.051,5.03,n.mid,81,false,.048);
    if(i===0){
      if(!little)bass(o,'C',[[0,5.73,0,96],[8,3.67,0,94]],{noBass:true,sub:-6});
      for(let u of [4,12])box.n(o+u+.022,.41,37,84);
      hit(ep,o+8.031,4.04,n.mid,80,false,.043);
      for(let u of [2,6,10,14]){
        if(!little)box.n(o+u,.42,42,48);
        if(full)hit(key,o+u+.025,1.24,n.mid,74);
      }
      song(o+.038,'g g C',[[0,1.65,79],[4,1.66,76],[8,3.32,84]],0,78,dub);
      for(let u of [0,4,8])box.n(o+u+.115,.47,35,57);
    }else{
       if(!little)bass(o,short?'Gb':'G',[[0,5.71,0,93]],{noBass:true,sub:-6});
       if(!little)box.n(o+4.05,.45,37,75);
       let sel=fine?7.97:6.04;
       box.n(o+sel,.51,35,88);
       bit.n(o+sel+.046,.77,a.K+74,84);rose.n(o+sel+.089,.89,a.K+74,80);
       let d=fine?10:8;
       hit(key,o+d+.043,2.93,c.mid.slice(1,3),73,true,.039);
       if(fine)click(o+18.54,93);
    }
 }
 const st=bar(at+2),last=bar(at+4);
 if(short){
    for(let [i,cs]of ['F','G'].entries()){
      let b=st+i*16;
      hit(ep,b+.041,9.35,ch(cs).mid,81,false,.127);
      if(!little)bass(b,cs,[[0,7.14,0,85]],{noBass:true,sub:-8});
      if(full)for(let u of [4,12])box.n(b+u,.46,37,71);
    }
 }else{
   if(!little){
      hit(ep,st+.072,6.11,c.mid,76,true,.063);
      bass(st,'Cg',[[0,4.21,0,90]],{sub:-6,noBass:true});
      for(let u of [4,8])box.n(st+u+.07,.42,37,u===4?67:75);
   }
   if(full)roll(st,'g e',[5.98,7.99],77,rose,1);
   let t=st+16;
   for(let [o,label,len]of [[t,'F',12],[last,'G',5.98]]){
      let mid=ch(label).mid;
      hit(ep,o+.087,len*.68,mid,82,false,.082);
      hit(pad,o+.119,len,mid.slice(0,3),58,false,.058);
      if(!little)bass(o,label,[[0,5.08,0,91]],{noBass:true,sub:-6});
      if(o===t){
        hit(key,o+6.06,2.98,mid.slice(-2),74);
        if(!little)box.n(o+4,.43,37,73);
        if(!little)box.n(o+12,.4,37,69);
        if(full)bass(o,label,[[8,3.67,12,79]],{noBass:true,sub:-6});
      }
   }
 }
 const t=last+(short?0:fine?8:4);
 hit(ep,t+.029,8.14,c.mid,90,false,.073);
 hit(key,t+.077,5.52,c.mid.slice(1),81,true,.04);
 bass(t,'C',[[0,6.22,0,99]],{noBass:true,sub:-3});
 kick(t,101,17,false);
 if(!little)hit(pad,t+.059,9.07,c.mid.slice(0,3),63);
 // Another slot, one line down. Give the selection sound its own beat.
 const save=last+16;
 click(save-1.98,112);
 box.n(save-2.05,.47,35,79);
 if(mode===2){
    for(let i=0;i<3;i++)dot(save+2*i,i,.98);
 }else{
    roll(save,'e g C',[0,1.54,3.13],91,bit,1);
    roll(save+.03,'e g C',[0,1.57,3.16],89,dub,0);
    song(save+.043,'e g C',[[0,1.33],[1.54,1.37],[3.15,4.11,89]],1,81,rose);
    menu.n(save+3.18,.48,57,86);
    if(mode===1)hit(ep,save+3.26,6.98,c.mid,78,false,.097);
 }
}
