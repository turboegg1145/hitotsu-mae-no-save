import {pitch,pitches,map} from './path.mjs';
import {hole} from '../band.mjs';
export function street(a,at=8,kind=0){
 const {bar,box,kit,key,ep,sub,finger,hit,ch,rose,pluck,menu,mute,bit,chip,orb,K,lead,song,stab,bass,roll}=a;
 const chart=[...map,'C','Gb','Am',kind===2?'Cg':'Em','F','Fm6','Dm','G'];
 for(let [b,c] of chart.entries()){
  let t=bar(at+b),j=b%8,later=b>=8;
  const first=j<4,up=j%2>0;
  let {mid,bass:r,right}=ch(c);
  let turn=[7,15].includes(b),cut=b===13;
  let light=b===0||b===1;
  // Learn the timing from the little fanfare, now sung. Off-beat guitar stays to the side.
  let beats=light?[0,8]:b===13?[0]:up?[0,6,8,14]:[0,8,14];
  if(turn)beats=[0,6,8];
  for(let u of beats){
    box.n(t+u,.58,36,(u%8===0?118:94)-(light?4:0));
    if(b>=4&&!cut)kit?.n(t+u+.015,.5,36,(u%8===0?98:82)-(first?6:0));
  }
  for(let u of [4,12])if(!cut){
    let v=light?80:91;
    box.n(t+u+.052,.48,37,v);
    if(b>1)box.n(t+u+.109,.57,39,later?69:54);
    kit?.n(t+u+.026,.44,b<8||turn?37:40,b<8?86:90);
  }
  for(let u=0;u<16;u+=2){
    if(cut)break;
    const open=u===14&&b%4===3&&!turn;
    if(u%4)box.n(t+u+.009,.41,light?40:42,light?61:49);
    else if(!light)box.n(t+u,.35,42,33);
    if(!light)kit?.n(t+u+.02,.4,open?46:42,(u%4?71:44)+(b>=8?4:0));
  }
  if(b===7)for(let [u,k,v] of [[10,37,69],[14,38,71],[15.03,38,54]])kit?.n(t+u,.41,k,v);
  if(b===15)for(let [u,k,v] of [[10,37,83],[13.06,37,64]])kit?.n(t+u,.54,k,v);
  const fifth={Ce:3,Cg:5,Gb:3}[c]??7;
  const foot=light?[[0,5.71,0,102],[8,3.82,0,104],[12,1.39,12,81],[14,1.64,fifth,77]]:
   cut?[[0,3.01,0,92]]:
   turn?[[0,3.72],[4,1.46,12,74],[6,1.55,0,92],[8,4.6,0,103]]:
   !up?[[0,3.82],[4,1.65,12,77],[6,1.28,0,86],[8,3.68],[12,1.57,12,85],[14,1.6,fifth,88]]:
   [[0,4.14],[6,1.44,0,91],[8,3.62],[12,1.38,fifth,79],[14,1.38,12,82]];
  bass(t,c,foot,{noBass:b<6||cut,sub:b<6?-6:-5,fing:-5});
  let n=mid;
  if(ep)stab(t,n,cut?[[0,3.15,84]]:b===15?[[0,4.3,86],[8,3.65,79]]:[[0,5.21,85],[8,2.86,77]],ep,2,light?0:-3);
  if(cut)continue;
  if(!light||!ep)stab(t,n,turn?[[2,1.43,81],[6,1.21,83],[10,1.41,82]]:
   first&&!up?[[2,1.28,84],[6,1.33,83],[10,1.31,81],[14,1.04,73]]:
   [[2,1.38,81],[6,1.3,77],[10,1.28,79],[14,1.32,76]],key,2,b>=4?-6:-3);
  if(mute&&b>1){
    const times=turn?[2,6,10]:b%2?[2,6,10,14]:[2,6,14];
    for(let u of times)hit(mute,t+u-.007,.83,(u%8>4?right.slice(1):right.slice(0,2)),(u===6?81:76)+(b>=8?2:0),u%8===6,.043);
  }
 }


 // A pair of notes in the right channel finish the second line in each pair.
 const t=bar(at);
 for(let j of [1,3,9,11]){
   let x=t+j*16;
   let ps=j===1||j===9?'d g':'e g';
   if(j!==11){
    roll(x,ps,[12.19,14.14],81,bit,1);
    roll(x,ps,[12.31,14.19],90,rose,1);
   }else{
    roll(x,'e g',[13.54,14.79],76,bit,1);
   }
 }
 for(let i of [0,4,8]){
   // Two small ticks, then a pitch in unison with "up".
   let z=t+i;
   box.n(z,.42,35,i===8?65:57);
   pluck.n(z+.02,.71,K+(i===8?84:79),i===8?82:71);
 }
 for(let i of [4,5,12]){
  let z=bar(at+i);
  if(i===12)continue;
  let ps=i===4?'f a':'e g';
  song(z,ps,[[13.44,.84],[14.86,.75]],1,76,chip);
 }
 a.click(t+220.45,119);
 box.n(t+220.61,.34,35,101);
 bit.n(t+221.25,.91,K+79,84);
 bit.n(t+222.33,1.17,K+84,86);
 // 'got an herb' ends the scene. The two bells turn into the heart rhythm.
 roll(t+240,'d g',[11.95,14],81,rose,1);
 roll(t+240,'d g',[12,14],67,chip,0);
 if(kind>=1){
  for(let id of ['mute','ep','key'])if(a[id])for(let n of a[id].a)if(n[0]>=t&&n[0]<t+256)n[3]=Math.round(n[3]*(id==='mute'?.84:.935))
 }
}
