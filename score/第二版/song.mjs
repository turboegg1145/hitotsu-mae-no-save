// The same short climb is passed from the lead to the girl at the corner.
// Degree names use C as 1. The session transposes everything up a minor third.
import {lines,notes} from '../pages.mjs';
import {pitch,pitches,ln} from '../ink.mjs';
export const call='e g e g C g e',reply='d e g e d';
export const callT='0 2/1.44 4 6/1.36 8 12 14';
const headOpts={
 0:{in:-22,gen:0,push:11,level:1,vel:124},1:{fall:-6,level:-3,cut:-47},
 2:{in:-14,vel:124,push:8},3:{fall:-5,cut:-57,level:-2},
 4:{vel:121,hard:true,peak:2.6,glide:38,gen:1,level:0,push:14},5:{glide:44,level:-1},6:{level:-4},
 7:{vel:118,level:2},8:{level:-9},9:{peak:2.21,push:11},10:{vel:131},11:{gen:3,cut:-68,fall:-8}
};
export function hello(v=0){
 if(v>=6)return clipped(streets(3),v);
 if(v>=3)return streets(v);
 const {seq,add}=lines();
 const a0=v===1?'0 2/1.48 6 8/1.5 12 15 17/2.44 20 22 24 26 28':callT+' 16 18 20 22 24';
 let f=v===1?'e g e g C b g':call;
 add(0,'右、右、上で　こんにちは','右、右、上，你好呀','みぎみぎうえでこんにちわ',f+' '+reply,a0,v===1?31.46:28.27,headOpts);
 add(32,'右、右、上で　こんばんは','右、右、上，晚上好','みぎみぎうえでこんばんわ',f+' d e g e c',a0,v===1?31.42:28.3,{
  ...headOpts,0:{in:-19,push:7,vel:128},4:{vel:125,glide:34,peak:1.47,level:1,push:8},9:{vel:111,hard:true,gen:-2},10:{level:-9},11:{gen:4,cut:-72,fall:-11,glide:42}
 });
 add(64,'お城は北　宿屋は西','城堡往北，旅店往西','おしろわきたやどやわにし',
  v===2?'c f f e f a c e e d e g':'c f a g f a c e g f e g',
  '0 2 4 6 8 10/3.96 16 18 20 22 24 26',29.69,{
   0:{in:-16,level:1},1:{vel:136},2:{peak:1.9,push:14},4:{vel:112},5:{fall:-5,cut:-64},6:{in:-17,vel:121},8:{push:16},10:{vel:128},11:{fall:-6.7,cut:-65}
  });
 add(96,'「それじゃ、またね」の　はずなのに','按说，讲到「那就回见」就结束了','そ れ じゃ ま た ね の は ず な の に',
  v===2?'d f a g f a g f e d c -b':'d f a g f a g e d e d -b',
  '0 2 4 6 8 10/3.86 14 16 18 20 22 24',29.55,{
   0:{in:-23},1:{level:1},2:{push:14},3:{gen:-2},5:{fall:-9,cut:-56},6:{vel:139,level:-2},7:{vel:112},8:{vel:124},11:{fall:1.8,push:-4,depth:17,cut:-66,gen:1}
  });
 return seq;
}
export function gift(v=0){
 if(v>=6)return clipped(parcels(3),v);
 if(v>=3)return parcels(v);
 const {seq,add}=lines();
 add(0,'おや、おや、今日は　どうしたの？','咦，咦，今天怎么啦？','お や お や きょ お わ ど し た の',
  call+' d e g d',callT+' 16 20 22 24',28.28,{
   ...headOpts,0:{in:-24},1:{fall:3,cut:-54},2:{in:-17},3:{fall:2,cut:-51},4:{vel:126,glide:42,peak:3.1,push:18},7:{vel:111,hard:true},8:{vel:128,level:0},9:{push:10},10:{fall:6.5,peak:-2.2,level:-2,gen:1,depth:12,cut:-58}
  });
 // どれどれ / あたしに is a little quicker. The landing stays put.
 add(32,'どれ、どれ、あたしに　くれるのかい？','让我瞧瞧，是给我的？','どれどれあたしにくれるのかい',
  v===1?'e g e g C b a g e g a g e c':'e g e g C b a g e g a g e d',
  '0 2/1.4 4 6/1.58 8 10 12 14 16 18 20 22 24 26',29.81,{
   ...headOpts,0:{in:-19,vel:112},1:{fall:-4.1,cut:-49},2:{in:-25,vel:110},3:{fall:-3.4,cut:-49},4:{vel:130,peak:2.8,push:14},7:{level:-3},8:{vel:131,level:2},10:{level:1},11:{fall:0,gen:1},12:{vel:111},13:{gen:4,push:-5,fall:4.9,cut:-60}
  });
 add(64,'バラの　ひとつ下を　ぽちっ！','玫瑰的下一格，啪嗒一点！','ばらのひとつしたおぽち',
   v===2?'a g e f g a ab f d d g':'c f a g f a ab f d d g',
   '0 2 4/1.81 6 8 10 14 16 18/2.83 23.84 26.15',27.94,{
    0:{in:-26,vel:105},1:{gen:-1},2:{push:15},3:{in:-8,vel:141},5:{vel:131,level:-2},6:{vel:129,push:4,level:1},8:{fall:-9,cut:-63,level:-2},
    9:{in:-32,vel:107,push:-14,peak:3,gen:-6},10:{peak:6,vel:105,fall:3,cut:-62}
   });
 add(96,'「やくそう」を　手に入れた！','获得了「药草」！','やくそおてにいれた',
  'd f a f g f e d g','0 2 4 8.18/3.17 14 16 18 20 22',27.64,{
   0:{in:-31,gen:4},1:{vel:132},2:{hard:true,peak:4},3:{cut:-45,level:-7},4:{hard:true,vel:119},8:{fall:-6,level:1,push:19,depth:29}
  });
 return seq;
}

// A little space on "north" and "west" prepares the two-part replies in the next verse.
function streets(v){
 const {seq,add}=lines();
 seq.push(...hello().slice(0,2));
 const pair=v===3?'0 2 4 6/1.47 10 12 16 18 20 22/1.44 26 28':'0 2 4/3.86 8 10 12 16 18 20/3.86 24 26 28';
 add(64,'お城は北　宿屋は西','城堡往北，旅店往西','おしろわきたやどやわにし',
     'c f a g f a c e g f e g',pair,30.41,{
      0:{vel:121,in:-18,level:2},1:{vel:133},2:{peak:3,level:1,cut:-58},3:{cut:-55,level:-3},
      4:{in:-12,vel:135,push:8,level:1},5:{push:-5,cut:-51,fall:-8},6:{in:-23},7:{vel:128},8:{level:1,peak:2.4,cut:-53},9:{cut:-57,level:-4},
      10:{in:-16,vel:117,gen:1,push:7},11:{cut:-63,level:-1,fall:-5}
     });
 add(96,'「それじゃ、またね」の　はずなのに','按说，讲到「那就回见」就结束了','そ れ じゃ ま た ね の は ず な の に',
    v===3?'d f a g f a g e d e d -b':'d f a g f a g f e d -b c',
    v===3?'0 2 4/3.21 8 10 12/3.41 16 18 20 22 24 26':'0 2 4/1.7 6 8 10/3.62 14 16 18 20 22 24',v===3?30.48:29.54,{
     0:{in:-15,level:1},1:{vel:131},2:{level:2,push:19,peak:2.6,cut:-54},3:{vel:127,level:-1,gen:-1},4:{vel:121},
     5:{level:2,cut:-58,fall:1},6:{in:-12,push:-6,level:-4},7:{in:-18,vel:115,hard:true},8:{vel:123},
     10:{level:-2},11:{level:0,gen:3,fall:1.22,cut:-67,depth:17}
    });
 return seq;
}
function parcels(v){
 const {seq,add}=lines();
 seq.push(gift()[0]);
 if(v===3)
  add(32,'なに、なに、これを　あたしに？','什么，什么，这个送给我？','なになにこれおあたしに',
   call+' d e g c',callT+' 16 20 22 24',28.74,{
    ...headOpts,0:{in:-22,vel:117},1:{cut:-44,level:-1},2:{vel:112},4:{hard:true,level:2,vel:111},
    7:{in:-27,level:1,push:4},8:{vel:119,level:1},9:{vel:139,level:1},10:{gen:2,cut:-62,level:1,fall:4,depth:15,peak:-1.1}
   });
 if(v===4)
  add(32,'なに、なに、あたしに　くれるの？','什么，什么，要送给我？','なになにあたしにくれるの',
   'e g e g C b a g e g e d','0 2/1.54 4 6/1.33 8 10 12 14/1.57 18 20 22 24',28.78,{
    ...headOpts,0:{in:-22,vel:117},1:{cut:-44,level:-1},2:{vel:112},4:{gen:-1,push:14,level:1,vel:121},6:{vel:136},
    7:{cut:-64,level:-3},8:{in:-27,vel:118,level:1},9:{level:1},10:{level:0},11:{gen:2,cut:-68,level:0,fall:5.9,peak:-2.22,depth:17}
   });
 if(v===5)
  add(32,'どれどれ、これは……　あたしに？','让我瞧瞧，这个……是给我的？','どれどれこれわあたしに',
   'e g e g C g e d e g e','0 2/1.54 4 6/1.33 8 12 14/1.53 18 20 22 24',28.97,{
    ...headOpts,0:{in:-16,vel:119},1:{cut:-53},2:{vel:121},4:{vel:122,peak:2.5},6:{cut:-68,level:-3},
    7:{hard:true,level:2},8:{vel:128,level:1},9:{vel:131},10:{cut:-71,level:1,fall:5,depth:15}
   });
 add(64,'バラの　ひとつ下を　ぽちっ！','玫瑰的下一格，啪嗒一点！','ばらのひとつしたおぽち',
   v===5?'c f a g f a ab f d d g':v===3?'c f a g f a ab f d d g':'c f a g f a g f d d g',
   v===3?'0 2 4/3.42 8 10 12/3.28 16 18 20/1.54 23.92 26.16':v===4?'0 2 4/1.75 6 8 10 14 16 18/2.63 23.92 26.16':'0 2 4/1.69 6 8 10/3.64 14 16 18/2.88 23.92 26.16',
   27.9,{0:{in:-28,vel:106},1:{vel:125},2:{peak:1.8,push:13,cut:-59},3:{vel:138,gen:-2},4:{vel:126},
    5:{cut:-59,level:0},6:{in:-15,vel:119,level:1},7:{vel:124},8:{fall:-7,level:-1,cut:-51},
    9:{in:-29,vel:111,hard:true,level:-2,peak:4,gen:-4},10:{peak:4,vel:113,level:-1,fall:1.5,cut:-61}
   });
 seq.push(gift()[3]);
 return seq;
}

function clipped(seq,v){
 const last=seq[1].ns.at(-1);
 last.d=v===6?1.91:2.43;
 last.fall=seq[1].jp.startsWith('右')?-5.7:3.05;
 last.glide=34; last.cut=-52;last.peak=1.33;
 return seq;
}
