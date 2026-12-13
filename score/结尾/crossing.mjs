import {rhythm} from './route.mjs';
import {motion} from '../下半段/moves.mjs';
import {twang} from '../下半段/bag.mjs';
import {pitches} from '../ink.mjs';
// Two long-short pairs recall the accents in "matte matte", with a different answer.
const patterns={
 ease:[[0,3.33,3,-.33],[4,1.39,-5],[6,1.47,1],[8,3.42,-2],[12,1.53,-1],[14,1.58,-3]],
 skip:[[0,2.83,5,-.57],[4,1.54,-2],[6,2.93,4],[10,1.4,-4],[12,3.62,5,-.86]],
 step:[[0,4.91,7,-.93],[6,1.39,-5],[8,1.65,0],[10,1.52,-4],[12,1.83,2],[14,1.4,-4]],
 rush:[[0,1.63,1],[2,1.13,-5],[4,1.8,1],[6,1.31,-5],[8,3.52,7,-.56],[12,1.37,-3],[14,1.52,0]],
 land:[[0,5.7,4,-.42],[6,1.51,-3],[8,1.55,1]],
 talk:[[0,2.81,4,-.36],[3.91,1.41,-3],[6,1.62,1],[8,3.45,8,-.94],[12,1.38,-3],[14,1.39,-2]],
 lift:[[0,3.11,4,-.55],[4,1.62,0],[6,4.92,6,-.72],[12,1.55,-3],[14,1.52,2]],
 run:[[0,1.71,4],[2,1.56,-5],[4,1.72,0],[6,1.41,-3],[8,1.71,3],[10,1.44,-4],[12,1.83,2],[14,1.59,-3]],
 rest:[[0,2.89,3,-.31],[4,1.55,-2],[6,3.81,5,-.68],[12,1.46,1],[14,1.41,-4]]
};
const notes=[
 [
 ['F','a C a C D','f a f a f','skip'],
 ['G','b g a b g d','g d f g e -b','step'],
 ['Em','g b g b C','e g e g e','skip'],
 ['Am','a e g a C b','e c e f a g','step'],
 ['Dm','a C a C D','f a f a a','skip'],
 ['Em','b D b D E','g b g b b','skip'],
 ['F','C b a g f a C a','a g f e d f a f','run'],
 ['G','b a g','g f d','land']
 ],
 [
 ['F','a C D C a g','f a b a f e','talk'],
 ['G','b g d e g','g d -b c d','rest'],
 ['Em','g b C b g e','e g a g e c','talk'],
 ['Am','a g e d e','e e c -b c','rest'],
 ['F','f a C a g e','c f a f e c','talk'],
 ['Ce','g C D C g e','e g b g e c','talk'],
 ['Dm','f a C D C a g f','d f a a a f e d','run'],
 ['G','d e g','-b c d','land']
 ],
 [
 ['F','a g C a g','f e a f e','lift'],
 ['G','b a g d g','g f d -b d','lift'],
 ['Em','g e b g e','e c g e c','lift'],
 ['Am','a g e d e','e e c -b c','lift'],
 ['Dm','f a f a D C a','d f d f a a f','rush'],
 ['Ce','g C g C E D C','e g e g C b a','rush'],
 ['F','a C D C a g f','f a a a f e d','rush'],
 ['G','g d g','d -b d','land']
 ]
];
export function bridge(a,at,v=1,voicing=1){
 let rows=structuredClone(notes[(v-1)%3]);
 if(v===4||v===5){
   rows.splice(4,4,
     ['Dm','a C a C D','f a f a a','skip'],
     ['Em','b D b D E','g b g b b','skip'],
     v===4?['F','C b a g f a','a g f e d f','ease']:['F','C b a g f e','a g f e d c','ease'],
     ['G','d e g','-b c d','land']);
 }
 if(v===4){rows[2]=['Em','g b g b C','e g e g e','skip'];rows[3]=['Am','a e g a C b','e c e f a g','step']}
 if(v===6||v===7){
   if(v===6)rows=structuredClone(notes[1]);
   rows.splice(4,4,...(v===6?[
     ['Dm','a C D C a f','f a a a f d','talk'],
     ['Em','b D E D b g','g b b b g e','talk']]:[
     ['Dm','f a f a C','d f d f a','skip'],
     ['Em','g b g b D','e g e g b','skip']]),
     ['F','C b a g f e','a g f e d c','ease'],
     ['G','d e g','-b c d','land']);
 }
 const {bar,kit,box,key,ep,pad,pluck,rose,bit,dub,chip,bass,roll,song,hit,ch,K}=a;
 const {melody,fill,kick,snap,hats}=motion(a);
 for(let [i,[cs,high,low,pat]]of rows.entries()){
   const t=bar(at+i),pair=i%2,last=i===7,ans=pair&&i<4;
   let g=structuredClone(patterns[pat]);
   const skip=pat==='skip'||pat==='lift';
   const kd=skip?[0,6,10,12]:last?[0,6]:pair?[0,6,8,14]:[0,6,8,12];
   rhythm(a,t,cs,i+8,{skip,kd,stop:last?7.8:16,power:i===6?-2:0,removeLeft:i===6});
   if(i===1||i===5)fill(t,[[10,38,56],[14,38,70]],.23);
   if(i===3)fill(t,[[10.05,38,66],[13.12,38,74],[14.04,45,86],[15,41,89]],.35);
   if(i===4)kit.n(t+.047,.45,49,89);
   if(i===6)fill(t,[[10,38,68],[13,38,72],[14,45,84],[15,45,63]],.24);
   if(last){
     kick(t+8,111,17,false);
     hit(ep,t+8.033,5.59,ch('G').mid,78);
     bass(t+8,'G',[[0,5.72,0,101]],{sub:-4,fing:-7});
     snap(t+12,87,'rim');
     for(let u of [10,12,14])hats(t,u,65);
   }
   if(v>=4&&i>=6){
     if(i===6)twang(a,t,'a g f',[[0,3.38,1,-.56],[4,1.48,-4],[6,1.52,0]],87);
     melody(t,high,g,{vol:i===6?101:94,light:true,slide:.7});
     continue;
   }
   let alt=voicing===2&&ans;
   let guitar=alt?high:low,synth=alt?low:high;
   let shadow=g.map(([u,d,v=0,bend=0])=>[u,d*.92,v-.8,bend*.55]);
   const picking=!ans&&i<4&&voicing!==0;
   if(picking){
     let idx=pat==='skip'?[0,2,4]:[0,2,3,4];
     let ks=guitar.split(' ');guitar=idx.map(j=>ks[j]).join(' ');shadow=idx.map(j=>shadow[j]);
   }
   if(voicing>=3&&i<4) {
     if(ans){
       twang(a,t,high,g,voicing>3?96:101);song(t+.047,high,g.map(([u,d])=>[u,.81*d,75]),0,75,chip);
     }else melody(t,high,g,{vol:104,light:true});
   }else{
     twang(a,t,guitar,shadow,alt?103:i>=4?89:90);
     melody(t,synth,g,{vol:alt?88:i===6?99:102,slide:.81,light:alt||i>=4||picking});
   }
   if((i===4||i===5)&&v<6){
     const keys=pitches(high);
     for(let [j,[u,d]]of g.entries())if(d>2.5)rose.n(t+u+.067,d*.72,keys[j]+K+12,70);
   }
 }
}
