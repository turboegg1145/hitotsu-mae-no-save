import {lines} from '../pages.mjs';
// Small VCV answers. These stay set behind the first occurrence.
export function side(v=0){
 let {add,seq}=lines();
 const opt={all:{weak:true,push:-7,gen:5,cut:-66,clr:v===2?5:0}};
 add(48,'','','こんばんわ','-b c e c -g','0 2 4 6 8',v>=6?(v===6?9.84:10.36):11.94,{...opt,1:{level:-10},3:{level:-9}});
 add(64,'','','きた','c f','10 12',14.31,opt);
 add(80,'','','にし','c e','10 12',14.33,opt);
 add(96,'','','そ れ じゃ ま た ね','-a d f e d f','0 2 4/3.1 8 10 12',15.35,opt);
 return seq;
}
export function echo(v=0){
 let {add,seq}=lines();
 const opt={all:{weak:true,push:-4,gen:4,cut:-68,clr:v===2?5:0}};
 add(0,'','','おやおや','c e c e','0 2/1.36 4 6',7.44,opt);
 add(16,'','','どしたの','-b c e -b','0 4 6 8',11.76,opt);
 add(32,'','','なになに','c e c e','0 2/1.37 4 6',7.48,opt);
 add(48,'','','あたしに','-g c e -g','0 4 6 8',v>=6?(v===6?9.88:10.32):12.41,opt);
 add(96,'','','やくそお','-a d f d','0 2 4 8.18',11.27,opt);
 add(110,'','','てにいれた','d d c -b d','0 2 4 6 8',13.48,opt);
 return seq;
}
export function gloss(v=0){
 let {add,seq}=lines();
 const opt={all:{weak:true,push:-16,gen:2,cut:-82,clr:v===2?5:0}};
 add(44,'','','もひとつ','e d -b -b','0 6 8 10',15.53,opt);
 add(76,'','','きみのぶん','f e c -g -g','0 4 6 8 10',15.42,opt);
 return seq;
}
