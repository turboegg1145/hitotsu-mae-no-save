import {lines} from '../pages.mjs';
import {sing} from '../phrase.mjs';
import {page,singPage} from '../pages.mjs';
import {writeSong} from '../ustx.mjs';
import {BPM,name} from '../ink.mjs';
export function harmony(v=0){
 const {seq,add}=lines();
 const cast={all:{weak:true,gen:6,clr:v===1?5:0,push:-5,cut:-63}};
 if(v!==2)add(0,'','','それでいいのに','-b c f e d e -b','-2 0 2 4 9.92 12 16',24.11,{...cast,3:{peak:1.89,level:-1},4:{level:-5},5:{level:-1},6:{depth:13,cut:-73}});
 add(32,'','','それがいいのに','c e f e c c -a','-2 0 2 4 9.92 12 16',24.36,{...cast,3:{peak:1.77,level:-1},4:{level:-5},5:{level:-1},6:{depth:15,cut:-74}});
 add(64,'','','かきたした','e c -b c e','14 16 18 20 22',28.08,{...cast,1:{level:-1},3:{level:-2}});
 add(96,'','','たたごもじ',v===2?'c e g f e':'c f a f e','0/2.79 4 6 10 12',18.84,{...cast,0:{cut:-81},1:{level:-6},2:{level:1},3:{level:-6}});
 return seq;
}
