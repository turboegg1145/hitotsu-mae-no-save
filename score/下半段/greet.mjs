import {lines,notes,marks} from '../pages.mjs';
import {hello} from '../第二版/song.mjs';
const slow=['さっきのやくそう　嬉しかったよ','刚刚你送的那株药草，我很喜欢','さきのやくそうれしかたよ'];
const herb=['さっきの　やくそう','刚才你送的药草','さきのやくそお'];
const glad=['すごく　嬉しかったよ','我真的好开心','すごくうれしかたよ'];
const bag=['君はかばんを　のぞきこんで','你探头往背包里瞧了瞧','きみわかばんおのぞきこんで'];
const blink=['まばたき　ふたつ','眨巴了两下眼睛','まばたきふたつ'];
export function greet(v=0){
 const {seq,add}=lines();
 let opening=[0,1,4,5].includes(v),ask=[1,3,4].includes(v);
 let chart=opening?'C Gb Am Cg F Ce Dm G':'F G Em Am F Ce Dm G';
 if(v===5)chart='C Gb Am Cg Dm Ce F G';
 const greet=(s,ks,ts,e,long=false)=>add(0,'ありがとう','谢谢你',long?'ありがとお':'ありがと',ks,ts,e);
 if(opening){
   if(v===0)greet(0,'d e g e d','16 18 20 22 24',28.12,true);
   if(v===1)greet(0,'d e g d','16 18 20 22',28.51);
   if(v===4)greet(0,'d e g e','16 18 20 22',27.54);
   if(v===5)greet(0,'d e g e d','16 18 20 22 25.49',28.52,true);
   let m=v===4?'e g e g e g e g e d e c':v===1?'e g e g a g e g e d e c':'e g e g C g e g e g e c';
   add(32,...slow,m,'0/2.95 4 6 8 10 12/3.37 16 18 20 22/3.07 26 28',31.37);
 }else{
   if(v===2)greet(0,'d e g a','-6 -4 -2 0',5.68);
   if(v===3)greet(0,'g a g f','-6 -4 -2 0',5.38);
   if(v===6)greet(0,'g g a g','-8 -6 -4 -2',4.09);
   if(v===7)greet(0,'e g e f','-8 -6 -4 -2',4.09);
   add(0,...herb,v===3?'a g f d e g d':'a g e d e g d','8/2.95 12 14 16 18 20 23.84',27.88);
   add(32,...glad,v===3?'g a g e g a g e c':'g a g e g g a g e','0 2 4/3.51 8 10 12 14/3.19 18 20',26.32);
 }
 if(v===5){
  add(64,...bag,'d e f a g g f e g e d d c','0 2 4 6 8 10 12/3.22 16 18 20 22 24 26',30.39);
  add(96,...blink,'f a C a g e d','0 3.85 6 8/2.68 12 14 16',21.38);
 }else{
  add(64,...bag,ask?'c f a g f f a g e g d d c':'c f a g f f a e g e d d c','0 2 4 6 8 10 12/3.02 16 18 20 22 24 26',29.93);
  add(96,...blink,'d f a g f e d','0 3.85 6 8/2.75 12 14 16',21.69);
 }
 notes(marks(seq,1));
 return {seq,cs:chart.split(' '),h:8};
}
export function colorReply(k,ns,art,edit){
 let [hi,body,...more]=ns;
 art(hi,[1],0);
 edit(hi,[0,{in:-14,glide:33,gen:1,level:0,peak:1.08,push:5,vel:121}],[1,{hard:false,gen:0,level:0,peak:1.15,push:11,vel:114}],[2,{push:5,peak:1.41,vel:126,level:0,gen:2}],[3,{vel:117,glide:48,level:-1,gen:3}],[-1,{depth:14,cut:-69,fall:-4.41,gen:3,push:-3}]);
 if(more.length===3){
    const extra=more.shift();art(body,[0,3],2);
    edit(body,[0,{cut:-67,vel:124,peak:2.3,fall:-5.79}],[1,{vel:114,level:-2}],[2,{level:-3}],[3,{level:0,vel:108}],[4,{vel:128}],[5,{vel:127}],[-1,{cut:-61,fall:-3.96,push:3,depth:16}]);
    art(extra,[0,3,5],4);edit(extra,[2,{level:-3,cut:-57}],[3,{vel:108,in:-9}],[5,{vel:128}],[6,{vel:118,cut:-63,fall:-5.62}],[7,{vel:119,level:-1}],[-1,{level:-1,cut:-68,push:-1,gen:3,depth:16,fall:-6.38}]);
 }else{
   art(body,[0,3,6,8],4);
   edit(body,[0,{vel:132,level:1,peak:2.21,cut:-61,fall:-4.45}],[1,{vel:112}],[3,{vel:116,glide:39}],[4,{vel:128,level:-3,peak:.82}],[5,{vel:126,fall:-4.17,cut:-53}],[6,{vel:124,in:-12}],[8,{vel:134}],[9,{vel:115,cut:-64,fall:-5.52}],[-1,{gen:3,cut:-65,fall:-5.74}]);
 }
 const [b,c]=more;
 art(b,[0,3,7,10],3);
 edit(b,[2,{level:-4}],[5,{level:-10}],[6,{cut:-53,fall:-4.1}],[9,{vel:124}],[11,{level:-10}],[-1,{level:-2,fall:-5.5,gen:2}]);
 art(c,[0,4],2);
 edit(c,[0,{peak:1.95}],[2,{level:0,vel:114}],[3,{cut:-60,vel:136}],[4,{vel:123,peak:2.5,push:6}],[-1,{gen:1,cut:-74,depth:12,level:-2,fall:-7.4}]);
}
