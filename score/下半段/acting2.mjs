import {art,edit} from './acting.mjs';
export function continueStory(k,v,rows,ns){
 const [a,b,c,d]=ns;
 switch(k[0]){
 case 'I':{
   for(let [j,line]of [a,b].entries()){
     const second=line.length-3;
     art(line,[0,2,second],-4,false);
     edit(line,[0,{vel:124,peak:2.32,in:-23,gen:-2}],[1,{vel:129,level:-2}],[2,{vel:135,push:4,peak:1.5,level:-1}],[-3,{vel:126,peak:1.55,gen:1}],[-1,{vel:123,fall:-3.79,cut:-54}]);
     if(v>0)for(let n of line){n.gen=6;n.push=-4;n.level-=1}
   }
   break;
 }
 case 'G':
    art(a,[0,3,6,9],7);
    edit(a,[0,{in:-22,cut:-64,peak:2.73,fall:-5.18}],[1,{vel:115,level:-3}],[5,{vel:123,cut:-57}],[6,{vel:124,level:0}],[11,{level:-2}],[-1,{fall:-5.46,gen:2}]);
    art(b,[0,3,6,9],4);
    edit(b,[0,{vel:119,peak:2.21}],[2,{level:-4}],[5,{fall:-4.1,cut:-59}],[6,{cut:-64,fall:-4.83,peak:2.7}],[7,{vel:105,in:-11,level:-2}],[-1,{cut:-61,fall:2.32,peak:-.45}]);
    art(c,[0,2,4,6,9],8);
    edit(c,[0,{in:-26,vel:126}],[4,{vel:125,fall:-5.1,cut:-67}],[5,{vel:111,level:-3}],[6,{glide:34,peak:1.38,level:-1}],[9,{vel:132,gen:2}],[10,{fall:-5.7,cut:-61,level:0,gen:1}]);
    break;
 case 'U':
    art(a,[0,2,3,7,10],6);
    edit(a,[0,{in:-21,vel:128}],[2,{peak:2.4,vel:117,fall:-3,cut:-51}],[3,{vel:134,in:-14}],[5,{vel:124,level:1}],[7,{level:0,gen:1}],[-1,{cut:-58,level:0,depth:17,fall:-3.51}]);
    art(b,[0,2,3,5,7],7);
    edit(b,[2,{vel:114,peak:2.91,level:2,fall:-6.25,cut:-48}],[3,{in:-16,push:1,level:0}],[5,{peak:2,fall:1.18,level:1}],[6,{push:-8,gen:1,level:-5,vel:134}],[-1,{vel:115,gen:2,fall:1.55,cut:-59}]);
    if(c){art(c,[0],4);edit(c,[0,{in:-22,peak:3.2,vel:123,push:10,cut:-8,fall:1.35}]);}
    break;
 case 'J':
    // Kept on the approved four-note subdivision, including the last vowel release.
    edit(b,[0,{vel:129,in:-13}],[1,{vel:127}],[2,{vel:119,level:0}],[3,{gen:2,level:0}],[4,{vel:119}],[5,{gen:2,level:2,push:14,glide:40}],[6,{level:-3,vel:132}],[7,{vel:118,level:1}],[8,{vel:124}],[9,{hard:true,vel:122,level:1}]);
    art(d,[0,2,4,6,9],9);
    edit(d,[0,{in:-25,vel:116,peak:2.67,level:0}],[2,{vel:139,level:0}],[3,{vel:121,cut:-44,push:3,level:-1}],[4,{vel:107,peak:3.26,in:-11,glide:45}],[6,{vel:126,peak:1.32}],[8,{level:-9}],[9,{vel:112}],[-1,{cut:-72,depth:23,period:167,fall:-9.67,push:0,gen:3}]);
    break;
 case 'K':
    art(c,[0,3,5,9],10);
    edit(c,[0,{vel:129,in:-21,peak:2.72,level:2}],[2,{vel:118,level:-4}],[3,{peak:1.98,level:1,gen:1}],[4,{vel:125,cut:-49,fall:-4.7}],[5,{vel:116,in:-15,level:1}],[7,{vel:133}],[8,{level:-4}],[9,{vel:123,peak:2.46,push:17,cut:-51,fall:-4.82}],[-1,{vel:105,level:1,gen:1,cut:-54,fall:-3.45}]);
    edit(d,[0,{vel:116,in:-21}],[2,{vel:109,glide:39,level:2}],[7,{vel:135,gen:-2,push:21,level:1}],[8,{vel:125,gen:1}],[10,{level:-10,vel:114}],[11,{vel:116,fall:-8.22,peak:1.27,depth:21,cut:-66,gen:3}]);
    break;
 case 'D':
    art(b,[0,3,5,7,b.length-2],9);
    edit(b,[0,{vel:121,in:-22,level:1}],[2,{vel:136,peak:1.22,cut:-53}],[4,{vel:129}],[7,{hard:true,push:15,peak:2.31}],[-1,{vel:111,gen:3,fall:-6.91,level:0,depth:23,cut:-67}]);
    break;
 case 'E':
    art(a,[0,2,4],2);
    edit(a,[0,{in:-15,level:1,peak:1.64}],[4,{vel:128,peak:1.91}],[6,{vel:139,level:-2}],[-1,{peak:-1.41,gen:1,cut:-54,fall:6.67}]);
    art(b,[0],-2);
    edit(b,[0,{in:-17,glide:25,level:0}],[1,{vel:117,push:6,level:0,cut:-45,fall:-5.3}]);
    if(k==='E4'||v===1)for(let n of a){n.gen=5;n.push=-8;n.straight=true}
    if(k==='E5'||v===1)for(let n of b){n.clr=5;n.level=2;n.push=4;n.vel=125}
    art(c,[0,3,6,9],1);
    edit(c,[0,{vel:125}],[1,{vel:127}],[2,{vel:135}],[3,{vel:117,level:1,peak:2.33}],[5,{gen:2,level:-2,fall:-4.7,cut:-59}],[6,{vel:122,peak:1.82}],[-1,{vel:111,gen:4,push:0,depth:17,fall:-4.34,cut:-63}]);
    break;
 }
}
