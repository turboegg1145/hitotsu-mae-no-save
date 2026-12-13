import {pitch,pitches,map} from './path.mjs';
import {hole} from '../band.mjs';
// The player takes three steps. The only new hint in the second pair
// is the last note of the answer, dropping to the tonic.
const A=['e g e g C',[[0,1.78,105],[2,1.07,98],[4,1.78,104],[6,1.05,96],[8,3.65,117]]];
const R=['d e g e d',[[0,1.79,107],[2,1.75,89],[4,1.73,99],[6,1.56,88],[8,3.58,110]]];
const plain=[
 A,R,A,['d e g e c',R[1]],
 A,R,A,['b a g e d',R[1]]
];
const echo=[
 A,R,A,['d e g e c',R[1]],
 A,R,
 ['f a f a C',A[1]],['b a g d b g d',[[0,1.72],[2,1.61],[4,2.01],[7,.77],[8,1.27],[10,.75],[11,.72]]]
];
const spring=[
 A,R,A,['d e g e c',R[1]],
 ['f a f a C',A[1]],['e g e g C',A[1]],
 ['d f a g f a',[[0,1.49],[2,1.57],[4,1.68],[6,1.67],[8,1.59],[10,3.18]]],
 ['g b a g d g b',[[0,1.72],[2,1.58],[4,1.51],[6,1.54],[8,1.33],[10,.76],[11,.71]]]
];
export function title(a,at=0,version=0){
 const {bar,click,box,kit,orb,pluck,rose,key,ep,bit,chip,buzz,lead,sub,hit,ch,menu,mute,gL,gR,K,song,bass,stab,roll}=a;
 let us=[plain,echo,spring][version%3];
 function core(t,ps,ts,oct,density,ds=0){
   pitches(ps).forEach((n,i)=>{
    let [u,d,v]=ts[i];
    v=(v??(u%4===0?101:92))+ds;
    let p=n+K+12*oct;
    orb.bend(t+u,0);
    if(d>2.2){
     orb.curve(t+u,.47,x=>-1.18*(1-x)**2,7);
     orb.curve(t+u+d-.55,.48,x=>-.41*x*x,6)
    }
    orb.n(t+u,d,p,v);
    if(i>=4||density>=2||i===0||i===2)bit.n(t+u,d*.86,p+12,v-(density===0?27:22));
    if(density>=1)buzz.n(t+u+.035,d*.94,p,v-25);
    if(density>=2&&d>1.36)rose.n(t+u+.046,d*.85,p+12,v-27);
   });
 }
 for(let [b,[ps,ts]] of us.entries()){
   let t=bar(at+b),second=b>=4,ask=!(b%2),e=b===7;
   let chord=map[b],{mid,left,right}=ch(chord);
   let first=b===0;
   core(t,ps,ts,0,second?2:first?0:1,b===7?-3:0);
   if(ask&&b!==6){
    // The little answer sits in the gap after the leap.
    song(t,'g e',[[12,1.29,97],[14,1.53,89]],0,88,chip);
    song(t,'g e',[[12.03,1.08,91],[14.04,1.26,81]],1,84,pluck);
   }
   if(b===6&&version%3!==2){
    song(t,'a f',[[12,1.28],[14,1.42]],0,94,chip);
    song(t,'a f',[[12.06,1.12],[14.02,1.11]],1,83,pluck);
   }
   if(!ask&&!e){
    // The same upward call after each half-answer.
    let ab=b===1?'d g':b===3?'e g':'e g';
    roll(t,ab,[12.17,14.16],88,bit,1);
    roll(t,ab,[12.27,14.24],91,rose,1);
   }
   if(e)continue;
   let cycle=(b===1?'Gb':b===3?'Cg':b===5?'Ce':null);
   let octave=cycle==='Gb'?3:cycle==='Cg'?5:cycle==='Ce'?3:7;
   let pattern=ask?
    [[0,3.4,0,110],[4,1.53,12,87],[6,1.12,0,83],[8,3.63,0,108],[12,1.53,12,87],[14,1.44,7,94]]:
    [[0,3.19,0,106],[4,1.55,12,81],[6,1.55,0,88],[8,3.66,0,107],[12,1.43,octave,92],[14,1.38,12,82]];
   if(first)pattern=[[0,3.32,0,105],[4,2.67,0,93],[8,3.64,0,113],[12,1.38,12,88],[14,1.49,7,94]];
   bass(t,chord,pattern,{sub:!second?0:-2,noBass:!second,fing:-5});
   if(!first){
    stab(t,chord,[[2,1.36,81],[6,1.45,85],[10,1.32,83],[14,1.31,84]],key);
    if(ep)stab(t,chord,[[0,4.46,84],[8,3.45,86]],ep)
   }else {
    stab(t,chord,[[8,2.77,100],[14,1.35,81]],key);
    if(ep)stab(t,chord,[[8,4.11,90]],ep);
   }
   if(second){
    if(mute)for(let u of [2,6,10,14])hit(mute,t+u+.041,.94,right.slice(0,2),87,!!(u%8>3),.049);
    if(gR)for(let u of [0,8])hit(gR,t+u+.02,u===0?2.59:3.36,right.slice(1),85,false,.043);
   }
   const kd=first?[0,8]:ask?[0,6,8]:[0,6,8,14];
   for(let u of kd){
    box.n(t+u,.62,36,u%8===0?120:100);
    if(!first||u>0)kit?.n(t+u+.016,.41,36,u%8===0?103:94);
   }
   for(let u of [4,12]){
    if(!first||u===12)kit?.n(t+u+.016,.51,second?38:40,second?105:90);
    box.n(t+u+.065,.47,38,first&&u===4?99:82);
    box.n(t+u+.115,.42,39,first&&u===4?59:73);
   }
   for(let u=first?8:0;u<16;u+=2){
    const open=u===14&&b%2===1&&b!==5;
    box.n(t+u,.43,open?46:42,u%4?57:34);
    kit?.n(t+u+.031,.39,open?46:42,u%4?78:53);
   }
   if(b===4)kit?.n(t,.41,55,97);
   if(first)for(let u of [0,4,8])box.n(t+u+.012,.41,37,u<8?82:69);
   if(b===3){
     for(let [u,k,v] of [[10,38,58],[13,45,76],[14,45,88],[15,41,93]])kit?.n(t+u,.51,k,v);
   }
 }
 let t=bar(at+7);
 bass(t,'G',[[0,3.62],[4,1.55,12,85],[6,1.51,0,91],[8,3.17,0,107]]);
 stab(t,'G',[[0,3.44,91],[6,1.39,83],[8,3.33,99]],ep);
 stab(t,'G',[[2,1.39,86],[6,1.34,82],[8,3.42,99]],key);
 if(gL)hit(gL,t+8,2.48,ch('G').left,86,false,.049);
 for(let u of [0,6,8]){
    box.n(t+u,.6,36,u===0?117:110);kit?.n(t+u+.014,.47,36,104)
 }
 kit?.n(t+4,.61,38,106);box.n(t+4.06,.54,39,72);kit?.n(t+8,.47,49,83);
 for(let u of [0,2,4,6])kit?.n(t+u,.39,42,u%4?83:63);
 for(let [u,k,v] of [[10.17,38,78],[11,45,88],[12,41,95]])kit?.n(t+u,.43,k,v);
 click(t+14.08,98);
}
