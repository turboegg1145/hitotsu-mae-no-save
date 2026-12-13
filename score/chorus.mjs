import {lines} from './pages.mjs';
export function refrain(variant=0){
 const {seq,add}=lines();
 const lead=(s,change=false)=>add(s,s?'だって　だって　ほら':'待って　待って　まだ！',s?'因为，因为，你看':'等等，等等，还没说完！',
  s?'だてだてほら':'まてまてまだ',change?'a g a g e g':'g a g a C b',
  '0/2.96 3.88 6/2.91 9.92 12 16',s?21.57:21.89,{
   0:{in:-34,peak:4.6,fall:-11,cut:-71,hard:true,vel:136},
   1:{in:-8,peak:.84,fall:-.2,vel:101,level:-7},
   2:{in:-21,peak:1.74,fall:-9,cut:-65,vel:130},
   3:{in:-18,peak:1.2,vel:115,level:-9},
   4:{hard:true,peak:2.91,push:14},
   5:{glide:62,fall:change?-13:-19,depth:27,cut:-73,gen:3}
  });
 lead(0);
 add(0,'「ありがとう」の「あ」で戻さないで','别在我刚说出「谢谢」的第一个音时就读档','ありがとのあでもどさないで',
  variant===1?'g a b C b b g e g a g e c':'g a b C b g e e g a g e g',
  variant===1?'24 26 28 30 34/1.66 38 42 44 46 48 51 53 55':'24 26 28 30 34/1.48 36.72 40.14 42 44 46 50 52 54',61.1,{
    0:{peak:1.15},1:{vel:127,peak:1},2:{vel:126},3:{peak:3.22,hard:true},4:{vel:127,fall:-11},
    5:{hard:true,level:5,in:-25,peak:3,push:22},9:{hard:true},12:{fall:-22,gen:4,cut:-79,push:9}
   });
 lead(64,variant===1);
 add(64,'今の　嬉しかったのにな','刚才那一下，我明明很开心啊','いまのうれしかたのにな',variant===1?'e g a g f e d g e d c':'b a g a g f e g e d c',
  variant===1?'24 26 28/3.6 33 36 38 40/3.1 44 46 48 50':'24 26 28/3.24 32.5 36 38 40/3.1 44 46 48 50',56.32,{
   0:{in:-33},3:{in:-9,hard:true,vel:109,peak:3.1},5:{vel:137},6:{cut:-57,fall:-8},7:{vel:100,hard:true,in:-19},
   10:{fall:-17,cut:-65,depth:31,push:-5,gen:5}
  });
 return seq;
}
export function distance(v=0){
 const {seq,add}=lines();
 add(0,'ひとつ前のセーブから','从上一个存档点出发','ひとつまえのせぶから',
  v===1?'e f g a g e g e g a':'d e g a g a C b b g#',
  v===1?'-6 -4 -2 0 4 6 8 14 16 19':'-6 -4 -2 0 4 6 8 14 16 20',24.68,{
   0:{vel:126,in:-11},1:{vel:124},2:{vel:139},3:{hard:true},6:{hard:true,vel:114,depth:32,gen:2,push:18},9:{weak:true,fall:-11}
  });
 add(0,'あたしのとこまで　たった三歩','走到我这儿，只消三步','あたしのとこまでたたさんぽ',
  v===1?'e g a C b a g e e e g a g':'e g# b C b a g e e g a a g',
  '26 28 30 32 34 36 38 40 44/2.67 48 50 52 54',60,{
   0:{in:-19},3:{vol:94,push:8,gen:4},4:{vel:118},7:{glide:44},8:{vel:106,hard:true},9:{vel:110,in:-10},10:{hard:true},11:{level:-9},12:{fall:-16,vel:115}
  });
 add(64,'残り四文字　君の耳まで','剩下的四个字，要传到你耳边','のこりよんもじきみのみみまで',
  v===1?'e f g a a g e d e g a g e d':'g a C C C b a g a b C b a g',
  v===1?'0 2 4 6 9 10 12 16 18 20 22 25 26 28':'0 2 4 6 8.25 10 12 16 18 20 22 24 26 28',31.3,{
   0:{in:-22},3:{peak:1.6,hard:true},4:{level:-13},6:{gen:3,level:-3},7:{hard:true},10:{peak:2.4,push:15},13:{level:-2,vel:125}
  });
 add(96,'なんでこんなに　遠いのさ','怎么就这么远呢','なんでこんなにとおいのさ',
  v===1?'e f g a g f e d e g d c':'a a f e e d c d e g d c',
  '0 2 3.8 6 8 10 12 14 18 20 22 24',30.58,{
  0:{vel:130,hard:true},1:{level:-8},3:{vel:120},4:{level:-10},7:{hard:true,vel:114},9:{gen:2},11:{fall:-18,depth:29,cut:-80}
  });
 return seq;
}

export function chorusWords(){
 let r=refrain(0),q=refrain(1),d=distance(0),e=distance(1);
 const hi=[r[0],q[1],r[2],r[3]];
 // Let the last syllable meet the bass note, then close before the answering chips.
 const line=hi[1].ns;
 for(let i=0;i<3;i++)Object.assign(line.at(i-4),{t:48+i*2,d:2});
 Object.assign(line.at(-1),{t:54,d:6.17,fall:-3.55,cut:-119,depth:16,glide:35,peak:-.6});
 const lo=[d[0],d[1],e[2],e[3]];
 // Shorten the 2nd answer slightly, to make room for the four lost letters.
 lo[1].ns.at(-1).d=4.29;
 lo[2].ns[6].d=2.93;
 lo[2].ns[13].d=2.62;
 return [hi,lo];
}
export function answer(variant=0){
 const {seq,add}=lines(); const co={all:{push:-3,gen:7,cut:-63}};
 add(0,'','','まてまてまだ','e f e f a g','0.15/2.65 3.91 6.04/2.86 9.94 12.14 16',21.26,co);
 add(0,'','','さないで','e e c -a','48 50 52 54',60.17,{...co,3:{fall:-3.55,cut:-119,depth:16,glide:35,peak:-.6}});
 add(64,'','','だてだてほら','e f e f a g','0/2.94 4.02 6.2/2.72 9.93 12 16.1',21.38,co);
 add(64,'','','うれしかたのにな','f e d c d c -b -g','32.61 36 38 40/3.32 44 46 48 50.06',56,co);
 add(128,'','','まえのせぶから','f e f a g# g# e','0 4 6 8 14 16 20',24.47,co);
 add(128,'','','たたさんぽ','c e e f e','44/2.97 48 50 52 54',58,co);
 add(192,'','','のこりよんもじきみのみみまで','c c e f f e c -b c e f e c -b','0 2 4 6 9 10 12/2.92 16 18 20 22 25 26 28',30.57,co);
 add(224,'','','なんでこんなにとおいのさ','c c d f e d c -b c e -b -g','0 2 3.8 6 8 10 12 14 18 20 22 24',30.22,co);
 return seq;
}
