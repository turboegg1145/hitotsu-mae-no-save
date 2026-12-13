import {greet} from './greet.mjs';
import {lines,marks,notes} from '../pages.mjs';
import {hello,gift,call,callT} from '../第二版/song.mjs';
import {take} from '../第三版/sing.mjs';
import {chorusWords} from '../chorus.mjs';
import {pitch,pitches} from '../ink.mjs';
export const root='takes/full',q=15/168;
export const layout={return:48,wait:52,walk:60,preface:68,thanks:76,bag:84,give:92,turn:100,again:104,together:112,home:120,duet:124,save:128,end:134};
const group=(h,cs,seq)=>{ if(cs.split(' ').length!==h)throw Error('Harmony length '+cs);notes(marks(seq,2));return {h,cs:cs.split(' '),seq}};
export function book(){
 const {seq,add}=lines();
 const say=(j,t,ja,zh,sy,ks,grid,end,params={})=>add(16*j+t,ja,zh,sy,ks,grid,end,params);
 return {seq,add,say,done:(cs)=>group(cs.split(' ').length,cs,seq)};
}
export function wait(v=0){
 const {seq,say,done}=book(),hello1=hello(6);
 const one=hello1[0].ns;
 const right=one.slice(0,4).map(n=>({...n}));
 right[3].d=1.4;
 if(v===5||v===6){
    seq.push({t:0,jp:'右、右……',zh:'右、右……',ns:right});
    if(v===5)say(0,0,'あれ？　「上」が来ない','咦？怎么没往上走？','あれうえがこない',
    'e g g e d e d d','12 14/1.16 17 19 21 23 25 27',30.16);
    if(v===6)say(0,0,'あれ？　「上」は？','咦？说好的「上」呢？','あれうえわ',
    'd e g e d','16 18/1.7 22 24 26',29.67);
 }else if(v===1||v===4){
    seq.push({t:0,jp:'右、右……',zh:'右、右……',ns:right});
    say(0,0,'あれ？　「上」が来ない','咦？怎么没往上走？','あれうえがこない',
     v===1?'e g d e g e d d':'e g d e g e d -b','12 14/1.47 16 18 20 22 24 26',29.51);
 }else if(v===2){
    seq.push({t:0,jp:'右、右……',zh:'右、右……',ns:right});
    say(0,0,'あれ？　「上」は？','咦？「上」呢？','あれうえわ','d e g e d','16 18/1.53 20 22 24',27.83);
 }else{
    seq.push({t:0,jp:'右、右……',zh:'右、右……',ns:right});
    say(0,0,'「上」が来ない','怎么没往上走？','うえがこない',
       v===3?'d e g b a g':'d e g e d d','16 18 20 22 24 26',29.44);
 }
 if(v===4||v===3)say(2,0,'そこじゃ「はなす」が　届かない','隔着一格，「交谈」够不着呀',
   'そ こ じゃ は な す が と ど か な い','e g e g C g e d e g e c',callT+' 16 18 20 22 24',26.1);
 else say(2,0,'そこじゃ「はなす」が　届かない','站在那里，「交谈」可够不着呀',
   'そ こ じゃ は な す が と ど か な い','e g e g C g e d e g e c','0 2 4/3.32 8 10 12 14 16 18 20 22 24',26.08);
 seq.push({...hello1[2]});
 if([2,4,5,6].includes(v))say(6,0,'道ならぜんぶ　知ってるよ','镇上的路我全知道呀','みちならぜんぶしてるよ',
    'd f a g f f a g e d -b','0 2 4 6 8 10 12/2.63 16/3.15 20 22 24',29.9);
 else say(6,0,'道ならぜんぶ　知ってるよ','镇上的路我全知道呀','みちならぜんぶしてるよ',
    'd f a g f f a g e d g','0 2 4 6 8 10 12/2.6 16/3.02 20 22 24',29.15);
 return done('C Gb Am Cg F Ce Dm G');
}
const sa='そ と そ と つ ま さ き お',ch='ちょ と ちょ と ま え に だ す';
const lines1=['そっと　そっと　つま先を','轻轻，轻轻，把脚尖',sa];
const lines2=['ちょっと　ちょっと　前に出す','一点，一点，往前探出去',ch];
const third=['生まれて初めての一歩','我有生以来的第一步','うまれてはじめてのいぽ'];
const fourth=['いつもの場所の　ひとつ下','就在老地方的下面一格','い つ も の ば しょ の ひ と つ し た'];
const steps=[
 ['Am Em F Ce Dm Em F G',
   'e g e g a g e d e','f a f a C g e d c',
   '0/2.9 4 6/2.92 10 12 14 16 18 20',24.55,
   'd e f g a g e d e g b','0 2 4 6 8 10 12 14 16 18/3.51 22',27.29,
   'a g f e f a g g e d b g','-2 0 2 4 6 8 10/2.71 14 16 18 20 22',24.65],
 ['Am Em F Ce Dm Em F G',
   'a g a g e g b g e','a g a g e g C g e',
   '-2/3.17 2 4/2.96 8 10 12 14 16 20',24.72,
   'd f a g a g f e d e g','-2 0 2 4 6 8 10 12 14 16/3.22 20',24.76,
   'c d e g f a g d e g e d','-2 0 2 4 6 8 10/3.13 14 16 18 20 22',24.76],
 ['Am G6 F Ce Dm Em F G',
   'e g e g C b a g d','e g e g C b a g e',
   '0/2.83 4 6/2.83 10 12 14 16 18 22',26.91,
   'f g a g f e d e g b g','0 2 4 6 8 10 12 14 16 18/3.05 22',26.1,
   'e f a g c f a g d e g d','-2 0 2 4 6 8 10/2.65 14 16 18 20 22',25.32],
 ['F G Em Am Dm Ce F G',
   'f e f e f a g e d','g e g e g b a g e',
   '0/3.04 4/1.4 8/3.21 12 14 16 18 20 22',26.8,
   'd f a g f a g e g a g','0 2 4 6 8 10 12 14 16 18/3.01 22',27.16,
   'a a g e f a g d e g b g','0 2 4 6 8 10 12/2.92 16 18 20 22 24',27.97],
 ['Am G F Ce Dm Em F G',
   'a e a e a C b a g','a e a e a C g e c',
   '0/2.93 4/1.45 8/3.11 12 14 16 18 20 22',26.5,
   'd e f a a g f e d g b','-2 0 2 4 6 8 10 12 14 16/3.11 20',25.65,
   'e f a g f a g d g e d -b','-2 0 2 4 6 8 10/2.91 14 16 18 20 22',24.61],
 ['Dm G Em Am Dm G F G',
   'd f d f a g f e d','e g e g b a g e c',
   '-2/3.03 2/1.52 6/3.03 10 12 14 16 18 20',24.76,
   'd e f a g f d e g b g','-2 0 2 4 6 8 10 12 14 16/3.05 20',25.04,
   'c d e f a g f d e g b g','-2 0 2 4 6 8 10/2.74 14 16 18 20 22',24.69],
];
export function walk(v=0){
 let {say,done}=book();
 let [chart,x,y,t,e,z,s,f,w,u,g]=steps[v];
 say(0,0,...lines1,x,t,e);say(2,0,...lines2,y,t,e);
 say(4,0,...third,z,s,f);say(6,0,...fourth,w,u,g);
 return done(chart);
}
export function preface(v=0){
 const {seq,say,done}=book(),old=take('Y4');
 const use=(i,jp,zh,sy)=>{
   const l=structuredClone(old[i]);
   l.ns.forEach((n,j)=>{n.sy=sy[j];if(n.sy===undefined)throw Error('Too few syllables')});
   seq.push({...l,jp,zh});
 };
 use(0,'そのままでいて','先别动呀','そのままでいて');
 use(1,'そのままでいて','就站在那儿呀','そのままでいて');
 if(v===1)say(4,0,'セリフの最初に置いてみた','我试着把它挪到开场白','せりふのさいしょにおいてみた'.replace('しょ','X').split('').map(n=>n==='X'?'しょ':n).join(' '),
         'c d e f a g f a g e d e g','-2 0 2 4 6 8 10 12/1.5 14 16 18 20 22',28.45);
 else say(4,0,'セリフの頭に持ってきた','我把那句话挪到了最前面','せりふのあたまにもてきた',
         'c d e f a g f a g d e g','-2 0 2 4 6 8 10 12/1.44 14/3.07 18 20 22',28.45);
 seq.push(old[3]);
 return done('F9 G Em Am F Ce F G');
}
export function get(t){
 const [,tag,idx]=t.match(/^([a-zA-Z]+)([0-9]*)$/);
 return ({W:wait,S:walk,P:preface,T:thanks,R:greet,I:inventory,G:giftAgain,U:turnAway,J:finalA,K:finalB,D:directions,E:ending})[tag](Number(idx||0));
}

// Same countdown, first open vowel. The two answers take different lengths.
const sayThanks=[
 ['C Gb Am Cg F Ce Dm G',
 'g a C b g','-8 -2 0 6 12',22.52,
 'g e g a g e c','26/2.98 30 32/3.35 36 40 42 44',55.9,
 'c d f a g f e e g e d c','-4 -2 0 4 6 8 10/3.74 16 18 20 22 26',30.24,
 'd f a g f e d','0 4 6 8 10 12 16',24.43],
 ['F Ce Dm Cg F Ce Dm G7',
 'g a g a C','-8 -2 0 6 12',22.79,
 'b g e f e d c','26/3 30 32/3.13 36 40 42 44',56.19,
 'f g a C a g f e g e g e','0 2 4 6 8 10 12/2.95 16 18 20 22 26',30.19,
 'a g f e f e d','0 4 6 8 10 12 16',24.64],
 ['F G Em Am F Ce Dm G',
 'g a g a C','-8 0 4 6 12',20.43,
 'b a g g a g e','24/3.07 28 30/2.7 34 36 38 40',49.51,
 'e g a C a g f g e g a g','-6 -4 -2 0 6 8 10/3.76 14 16 18 20 22',26.52,
 'd f a g e d g','-2 0 2 4 6 8 12',20.28],
 ['C C7g F Fm6 Ce Am Dm G',
 'g e f g e','-8 0 4 6 12',22.3,
 'g g a C a g f','26/2.96 30 32/3.03 36 40 42 44',54.81,
 'c d e g e g a g e d e c','-4 -2 0 6 8 10 12/2.99 16 18 20 22 26',29.96,
 'd f a g f e d','0 4 6 8 10 12 16',24.28],
 ['Am G6 F Ce Dm Am F G',
 'g e g C b','-8 -4 -2 0 8',18.3,
 'g e g a g e c','24/2.96 28 30/3 34 36 38 40',48.45,
 'c d e f a g f e d e g e','-6 -4 -2 0 4 6 8/3.49 12 14 16 18 20',24.32,
 'a g f a g e d','-2 0 2 4 6 8 12',21.45],
 ['F G Em Am Dm Ce F G',
 'g a C a g','-8 -2 0 6 12',22.38,
 'g e g a g e c','26/2.96 30 32/3.54 36 40 42 44',54.74,
 'd e f a g f d e g e g e','-4 -2 0 6 8 10 12/2.83 16 18 20 22 26',30.36,
 'a g f e g d g','0 4 6 8 10 12 16',24.3],
];
export function thanks(v=0){
 const {done,say}=book();
 const [chart,x,t,e,y,s,f,z,r,g,u,l,d]=sayThanks[({6:5,7:5,8:3,9:5})[v]??v];
 if(v>=6){
   const rising=v===7, low=v===8;
   if(rising)say(0,0,'ありがとう。','谢谢你。','ありがとお','g a g a C','-8 -2 0 6 12',22.1);
   else say(0,0,'ありがとう。','谢谢你。','ありがとお',x,t,e-.48);
   if(low)say(0,0,'さっきの　やくそう','谢谢你刚才送我的药草','さきのやくそお',y,s,f-.91);
   else say(0,0,'さっきの　やくそう','刚才你送的那株药草','さきのやくそお',
    rising?'b g e f a g e':'g e g a g e c','26/2.94 30 32/2.87 36 39.95 42 45.92',54.22);
   const low2=low||v===9;
   say(4,0,'君はかばんを　のぞきこんで','你探头往背包里瞧了瞧','きみわかばんおのぞきこんで',
      low2?'c d e g e e g a g e d d c':'d e f a g g f e g e d d c',
      '-4 -2 0 4 6 8 10/3.04 14 16 18 20 22 24',28.42);
   say(6,0,'まばたき　ふたつ','眨巴了两下眼睛','まばたきふたつ',
     low2?'d f a g f e d':'f a C a g e d','0 3.85 6 8/2.68 12 14 16',21.38);
   return done(low?chart:v===9?'F G Em Am Ce Am Dm G':'F G Em Am Dm Ce F G');
 }
 say(0,0,'ありがとう。','谢谢你。','ありがとお',x,t,e);
 say(0,0,'さっきの　やくそう','刚才的那株药草','さきのやくそお',y,s,f);
 const mel=z.split(' '),ti=r.split(' ');
 const at=Number(ti.at(-1));ti.splice(11,0,String(at-1.63));mel.splice(11,0,mel[10]);
 say(4,0,'君はかばんを　のぞきこんで','你探头往背包里瞧了瞧','きみわかばんおのぞきこんで',mel,ti,g);
 say(6,0,'まばたき　ふたつ','眨巴了两下眼睛','まばたきふたつ',u,l,d);
 return done(chart);
}


// Menu, second gift, the interrupted farewell.
export function inventory(v=0){
 const {seq,say,done}=book();
 let first=['バラが　ひとつ','玫瑰一朵','ばらがひとつ'],two=['やくそう　ひとつ','药草一株',v===3?'やくそおひとつ':'やくそひとつ'];
 const j=v===1||v===3;
 let n=v===2?'e g C g e d':j?'e g e g C g':'e g C g e c';
 let tp=j?'0 2 4/2.52 8 10 12':'0 2 4/2.73 8 10 12';
 say(0,0,...first,n,tp,14.66);
 if(v===3){
    say(2,0,...two,'e g e e g C g','0 2 4 6/1.32 8 10 12',14.59);
 }else{
    say(2,0,...two,v===1?'e g e g C g':v===2?'e g C g e c':'e g C g e c',tp,14.64);
 }
 return done('C Gb Am Cg F Ce Dm G');
}
export function giftAgain(v=0){
 let {seq,say,done}=book();
 const x=['行ったり来たり　白い矢印','那支白箭头，来来回回','いたりきたりしろいやじるし'];
 const y=['バラで止めて　こっちを見て','你把它停在玫瑰上，抬头看了看我','ばらでとめてこちおみて'];
 const z=['今度はそっと　ひとつ下','这一次，轻轻往下一格','こんどわそとひとつした'];
 const v1=v===1||v===2,hi=v===2||v===3;
 say(0,0,...x,v1?'g a g e g e d e g a g e d':'e g e g e g C b a g e d g',
     v1?'-2/3 2 4 6 8 10/3.42 14 16 18 20 22 24 26':'0/2.89 4 6 8 10 12 14 16 18 20 22 24 26',29.78);
 say(2,0,...y,v1?'e g a g e c d e g e c':'e g e g C g d e g e c',
     '0 2 4 6 8 10/3.34 16/2.95 20 22 24 26',29.46);
 if(hi)say(4,0,...z,'c c f g a f ab f d f d','0 2 4 6 8/3 12 14 16 18 20 22',24.88);
 else say(4,0,...z,'c c f g a f g f e d c','-2 0 2 4 6/3.08 10 12 14 16 18 20',23.67);
 seq.push(gift(6)[3]);
 return done('C Gb Am Cg F '+(hi?'Fm6':'Ce')+' Dm G');
}
export function turnAway(v=0){
 const {seq,say,done}=book();
 if(v>=2){
    say(0,0,'くるり　背中を向けた君','你转过身，就要走了','くるりせなかおむけたきみ',v===3?'c f a c f a g g e d e g':'g a C a g a g e d e d c',
       '0 2 4/3.31 8 10 12 14 16 18 20 22 24',28.86);
    say(2,0,'「それじゃ、またね」を　飲み込んだ','我把那句「那就回见」咽了回去','そ れ じゃ ま た ね お の み こ ん だ',
       v===3?'d f a g f a g e d e e g':'d f a g f a g e d e e -b',
       '0 2 4/3.15 8 10 12/3.24 16 18 20 22 24 26',29.04);
    return done('F Ce Dm G');
 }
 if(v===1){
   say(0,0,'くるり　背中を向けた君','你转过身，就要走了','くるりせなかおむけたきみ','g a C a g a g e d e d c','0 2 4/3.31 8 10 12 14 16 18 20 22 24',28.84);
   say(2,0,'「それじゃ、またね」……の、','「那就回见」的……','そ れ じゃ ま た ね の','d f a g f a g','0 2 4/3.05 8 10 12/3.39 16',19.47);
 }else{
   say(0,0,'くるり　きびすを返す君','你一转身，就要走了','くるりきびすおかえすきみ','c f a g f a g g e d e g','0 2 4/3.1 8 10 12 14 16 18 20 22 24',29.04);
   say(2,0,'「それじゃ、またね」……の、','「那就回见」的……','そ れ じゃ ま た ね の','d f a g f a g','0 2 4/3.05 8 10 12/3.39 16',19.48);
 }
 say(2,0,'「そ」っ……','「那」……','そ','g','24',26.53);
 return done('F Ce Dm G');
}

function text(line,jp,zh,kana){
 let l=structuredClone(line);
 let sy=kana.includes(' ')?kana.split(' '):[...kana];
 if(l.ns.length!==sy.length)throw Error('mora count '+jp+' '+l.ns.length+' / '+sy.length);
 l.ns.forEach((n,i)=>n.sy=sy[i]);
 return {...l,jp,zh};
}
export function finalA(v=0){
 const {seq,say,done}=book(),hi=chorusWords()[0];
 seq.push({...hi[0],zh:'等等，等等，还没完呢！'});
 seq.push(text(hi[1],'「それじゃ、またね」で　終わらないで','别就这么说声「回见」就结束呀','そ れ じゃ ま た ね で お わ ら な い で'));
 seq.push(hi[2]);
 if(v===1)say(4,0,'あたしも　歩けるんだよ','我也会走路了呀','あたしもあるけるんだよ','b a g a g f e g e d c','24 26 28 30/1.62 32.52 36 38 40 44 46 48',56.43);
 else say(4,0,'あたしも　歩けるんだよ','我也会走路了呀','あたしもあるけるんだよ','b a g e a g f e g e c','24 26 28 30/1.68 32.52 36 38 40 44 46 50',56.28);
 return done('F G Em Am F G Dm:G7 C');
}
export function finalB(v=0){
 const {seq,say,done}=book(),lo=chorusWords()[1];
 seq.push(lo[0],lo[1]);
 let p=['君が二歩　あたしが一歩','你走了两步，我走了一步','きみがにほあたしがいぽ'];
 if(v===3)say(4,0,...p,'e f g a e d e g a g e','0 2 4 6 10/3.13 14 16 18 20 22/3.15 26',30.63);
 else if(v===0)say(4,0,...p,'e f g a g d e g a g d','0 2 4 6 10/3.05 16 18 20 22 24/3.01 28',30.86);
 else if(v===1)say(4,0,...p,'e f g a e d e g a g d','0 2 4 6 10/2.92 14 16 18 20 22/3.21 26',30.23);
 else say(4,0,...p,'e f g a g g a b C b g','0 2 4 6 10/3.49 14 16 18 20 22/3.24 26',30.66);
 seq.push(text(lo[3],'なんだ　こんなに　近いんだ','什么嘛，原来就这么近啊','なんだこんなにちかいんだ'));
 return done('F Egs Am Cg F G6 Dm:G7 C');
}
export function directions(v=0){
 const {seq,say,done}=book(),source=hello(6)[2];
 seq.push({...source,t:0,ns:source.ns.map(n=>({...n,t:n.t-64}))});
 if(v===0)say(2,0,'本日はそこまで　ご案内！','今天就由我带路，一直送你到门口！','ほんじつわそこまでごあんない',
    'd d f a g f e d e g a a g c','0 2 4 6 8 10 12 14 16 18 20 22 24 26',30.62);
 else say(2,0,'今日はそこまで　ご案内！','今天我带你走过去！','きょ お わ そ こ ま で ご あ ん な い','d f a g f a g e d e d c','0 2 4/3.19 8 10 12 14/1.6 16 18 20 22 24',30.11);
 return done('F Ce Dm C');
}
export function ending(v=0){
 const {seq,say,done}=book();
 if(v>=3){
    say(0,0,'上書きしますか？','要覆盖上一个存档吗？','うわがきしますか','e g e g C g e d','0 2 4 6 8 12 14 16',20.43);
    if(v===3)say(0,0,'いいえ','不','いえ','e g','24 28',31.12);
    else if(v===4)say(0,0,'いいえ','否','いえ','g e','26 30',33.41);
    else say(0,0,'いいえ','否','いえ','g e','24 28',31.73);
    if(v===3)say(2,0,'ひとつ前の　ひとつ下','上一个存档的下一格','ひとつまえのひとつした',
       'd e g a g e d e g d c','2 4 6 8 12 14/3.63 20 22 24 28 32',38.5);
    else if(v===5)say(3,0,'ひとつ前の　ひとつ下','上一个存档的下一格','ひとつまえのひとつした',
       'd e g a g a g e d e c','-6 -4 -2 0 4 6/3.59 10 12 14 16 20',25.59);
    else say(3,0,'ひとつ前の　ひとつ下','上一个存档的下一格','ひとつまえのひとつした',
       'd e g a g e d e g e c','-6 -4 -2 0 4 6/3.67 12 14 16 20 24',29.47);
    return done(v===3?'C Gb F G C -':'C G Cg F G:C -');
 }
 say(0,0,'上書きしますか？','要覆盖上一个存档吗？','うわがきしますか','e g e g C g e d','0 2 4 6 8 12 14 16',19.98);
 say(0,0,'いいえ','否','いえ','e c','21.89 24',25.44);
 say(2,0,'ひとつ前の　ひとつ下','上一个存档的……下面一格','ひとつまえのひとつした',
    v===2?'d e g a g e d e g e d':'d e g a g e d e g d c','-6 -4 -2 0 4 6/3.55 12 14 16 20 22',26.16);
 return done('C G F G C -');
}
