// The accents in the first four bars are echoed in the guitar upstrokes.
import {pitch,pitches} from './ink.mjs';
export function chorusBand(a,at,choice=0,final=false){
 const {bar,kit,box,sub,finger,gL,gR,key,chip,pluck,line,ch,K,hit}=a;
 const chart=['F','G','Em','Am','F',choice===1?'Ce':'G','Dm G7','C',
 'F',choice===1?'G':'Egs','Am','Cg','F',choice===0?'Em Am':'G6','Dm G7','C'];
 for(let [b,text] of chart.entries()){
  const t=bar(at+b),j=b%4,A=j===0&&b<8;
  const q=b%8;
  let kicks=[
   [0,6,10,12],[0,6,8,14],[0,7,10],[0,6,8,11],
   [0,6,10,12],[0,6,8],[0,6,8,11],[0,4,8],
   [0,6,8,12],[0,4,8,12],[0,4,8,12],[0,6,8,12],
   [0,4,8,12],[0,4,8,12],[0,6,8,11],[0,8]
  ][b];
  if(b===3)kicks=[0,6,11];
  for(let u of kicks){
   let v=u%8===0?119:u%4===0?106:99;
   box.n(t+u,.6,36,v);kit?.n(t+u+.02,.42,36,v-11)
  }
  for(let u of b===7||b===15?[4]:[4,12]){
    box.n(t+u+.055,.7,38,kit?84:98);
    box.n(t+u+.135,.6,39,kit?65:76);
    kit?.n(t+u+.028,.8,38,u===4?108:110)
  }
  for(let u=0;u<(b===15?8:b===7?10:16);u+=2){
    let lift=(u===14&&j%2===1||u===10&&j===0);
    box.n(t+u+.01,.33,lift?46:42,(kit?32:48)+(u%4===0?-2:13));
    kit?.n(t+u+(u%4?.036:0),.41,lift?46:b>=8&&b<15?51:42,
      (b>=8?80:73)+(u%4===0?-12:6)+(u%8===2?6:0));
  }
  if([0,4,8,12,15].includes(b))kit?.n(t,.5,b===4?55:b===8?57:49,b===4?90:103);
  if(j===3){
   const ar=[
    [[10,38,60],[14,38,85],[15.04,38,74]],
    [[10,45,88],[11,45,70],[12,38,109],[14,41,95],[15,41,85]],
    [[9,38,60],[14,38,97]],
    [[10,48,88],[11,48,70],[12,38,110],[13,45,94],[14,41,108]]
   ][Math.floor(b/4)];
   for(let [u,k,v] of ar){
     kit?.n(t+u,.5,k,v);
     box.n(t+u+.05,.42,k===38?38:41,v*(kit?.48:.87));
   }
  }else if(j===1||j===2)kit?.n(t+(j===1?10.11:3.06),.38,38,46);
  const cs=text.split(' ');
  for(let [l,c] of cs.entries()){
   const {bass,mid,left,right}=ch(c);
   const o=t+l*8,double=cs.length===2;
   if(b===3){mid.pop();right.pop();}
   let pattern=b===3?[[0,3.68,0],[4,1.47,12],[6,4.87,0],[11,2.49,12],[14,1.56,7]]:double?[[0,3.5,0],[4,1.44,12],[6,1.43,c==='G7'?4:0]]:
    A?[[0,3.54,0],[4,1.41,12],[6,3.56,0],[10,1.37,12],[12,2.98,0],[15,.72,12]]:
    b===7?[[0,3.4,0],[4,1.68,12],[6,1.46,7],[8,2.8,0]]:
    b===15?[[0,4.96,0],[6,1.55,7],[8,5.5,12]]:
    b<8?[[0,3.6,0],[4,1.5,12],[6,1.32,0],[8,3.2,0],[12,1.43,12],[14,1.82,7]]:
    b===11?[[0,3.11,0],[4,1.37,12],[6,1.6,0],[8,1.62,0],[10,1.37,12],[12,1.75,7],[14,1.64,0]]:
    [[0,3.88,0],[4,1.78,0],[6,1.58,12],[8,3.45,0],[12,1.76,0],[14,1.55,12]];
   for(let [u,d,r] of pattern){
     let p=bass+r;
     let v=u===0?107:r>=12?88:101;
     if(p<29)p+=12;if(p>=46&&r>0)p-=12;
     sub.n(o+u+.027,d,p,v);
     let fp=bass+r;
     if(fp<33)fp+=12;
     if(fp>=53&&r!==12)fp-=12;
     if(r===12&&bass<33&&u!==14)fp+=12;
     finger?.n(o+u+.051,d+.06,fp,v+(r===12?2:4));
   }
   if((b>6&&b!==7||b===1||b===3||b===5)&&a.pad){
     let pd=b===15?8:double?7.65:14.66;
     hit(a.pad,o+.11,pd,mid.map((k,i)=>i===0&&mid.length===4?k+12:k),72)
   }
   let punches=b===3?[[0,4.19],[6,4.46],[12,1.72]]:double?[[0,3.8],[4,1.3],[6,1.3]]:
     A?[[0,4.88],[6,2.24],[10,1.38],[12,2.93]]:
     b===7?[[0,4.2],[6,1.56],[8,2.33]]:
     b===15?[[0,4.05],[6,1.7],[8,6.24]]:
     b===11?[[0,4.4],[6,1.32],[8,1.34],[10,1.33],[12,2.86]]:
     b>=8?[[0,4.91],[6,1.36],[8,4.77],[14,1.15]]:
     [[0,4.77],[6,1.61],[10,2.82],[14,1.15]];
   punches.forEach(([u,d],i)=>{
    const up=u%4>0;
    let v=up?(d>2?90:79):99;
    hit(key,o+u,d,mid,v-6,up,.021);
    let power=left[0]<40?[left[0]+7,left[0]+12,left[0]+19]:[left[0],left[0]+7,left[0]+12];
    if(['Egs','Ce','Cg','Em','Dm'].includes(c))power=left;
    const until=(punches[i+1]?.[0]??(double?8:16))-u;
    if(!up||d>2||b===1||A&&u===6||i===1&&b===3){
     let lg=A||b===7?d-.12:b===15&&u===8?5.87:until-.23;
     hit(gL,o+u-.05,lg,up&&d<2?power.slice(0,2):power,v+7,up,.048);
    }
    if(b===3)hit(gR,o+u+.028,d-.27,right,v-8,up,.048);
    else if(!A&&j===1&&i===2&&d>2){
      hit(gR,o+u+.024,1.31,right,v+5,true,.036);
      hit(gR,o+u+1.93,1.23,right.slice(0,2),v-6,false,.04);
    }else hit(gR,o+u+.034,d-(up?.36:.23),up?right.slice(1):right,v-1,up,.041);
   });
   if(b>7&&b<15&&!double){
    let notes=mid.map(n=>n+12);
    let walk=b%2?[1,0,1,2,1,0,1,2]:[0,1,2,1,2,1,0,1];
    walk.forEach((k,i)=>pluck.n(o+i*2+.047,1.3,notes[k],(i%2?76:65)+(i===0?13:0)));
   }
  }
 }
 // Leave just enough time for a single "a", and three quiet footsteps.
 hole(a,bar(at+2)+3.88,bar(at+2)+7.96,['box','kit','sub','finger','gL','gR','key','pad']);
 hole(a,bar(at+11)+5.87,bar(at+12)-.16,['box','kit','sub','finger','gL','gR','key','pad','pluck']);
 steps(a,bar(at+11)+8);
 // Keep the resolution in the middle of the stereo image.
 for(let p of [gL,gR])if(p)for(let n of p.a){
   let u=n[0]-bar(at+3);
   if(u>=-.15&&u<14)n[3]=Math.round(n[3]*(u>4?.75:.81));
 }
 // Bleeps only in the spaces between lines.
 for(let b of [1,5]){
  let t=bar(at+b);
  line(chip,t,b===1?'D b g':'g b D',[[5.14,.74,82],[6.11,.75,93],[7.1,.79,88]],88);
 }
 line(chip,bar(at+3),'e g a C',[[12.46,.45],[13.12,.72],[14,.79],[15,.72]],74,1);
 line(chip,bar(at+9),choice===1?'d g':'e b',[[8.44,.89],[9.42,.51]],74,1);
 line(a.bit,bar(at+7),'g d e',[[8.07,1.1,74],[9.28,.32,67],[9.78,.44,73]],72,1);
}
export function hole(a,start,end,parts){
 for(let id of parts)if(a.tracks[id]){
  let list=a.tracks[id].a;
  for(let i=list.length-1;i>=0;i--){
   let n=list[i];
   if(n[0]>=end)continue;
   if(n[0]>=start-.01)list.splice(i,1);else if(n[0]+n[1]>start)n[1]=start-n[0];
  }
 }
}
export function steps(a,t,rev=false,scale=1,level=1){
 for(let [i,k] of (rev?['C','g','g']:['g','g','C']).entries()){
  const x=t+scale*(2.52*i);
  a.bit.n(x,.85*scale,pitch(k)+12+a.K,[82,77,93][i]*level);
  a.pluck.n(x+.12,1.38*scale,pitch(k)+a.K,[77,81,85][i]*level);
  a.box.n(x,.66,37,[83,78,85][i]*level);
 }
}
