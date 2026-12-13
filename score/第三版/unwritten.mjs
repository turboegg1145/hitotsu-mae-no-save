export function mix(takes,L){
 Object.assign(L,{
  word:['言わせて　たった五文字','让我说完，就五个字','いわせてたたごもじ'],
  word2:['たった五文字　聞いてよ','听我说，就五个字','たたごもじきいてよ'],
  page:['セリフの最後に書き足した','我在台词末尾偷偷添了','せりふのさいごにかきたした'],
  plus:['たった五文字','短短五个字','たたごもじ'],
  aside:['ひとつだけ　聞いてよ','就一句，听我说','ひとつだけきいてよ'],
  only:['台本にない　あたしの','剧本里没有的、我自己的','だいほんにないあたしの'],
  note:['五文字を','五个字','ごもじお'],
  open:['ねえ、あたしにも','欸，也让我','ねあたしにも'],
  entry:['ひとつ選ばせて','选一次吧','ひとつえらばせて'],
  want:['「どうも」じゃなくて','比起「多谢」那句套话','ど お も じゃ な く て'],
  mine:['あたしの言葉で','我想用自己的话说','あたしのことばで'],
  no:['ボタンを押す　その前に','按下按钮前','ぼたんおおすそのまえに']
 });
 const old=(key,i=0)=>({...takes[key].ss[i]});
 const phrase=(u,w,ps,grid,end)=>({u,w,ps,grid,end});
 const add=(key,changes,arr,k='g',d=8,len=2.65,approach=3)=>{
    const chart=changes.split(' '),h=chart.length;
    let ss=arr.concat([phrase(16*h-d,'a',k,'0',len)]);
    takes[key]={h,changes:chart,formId:key[0],ss,approach}
 };
 const r0=old('C2'),s0=old('C2',1),a=old('A1'),b=old('A1',1);
 const r={...r0,grid:'-2 0 2 4 9.92 12 16',end:24.27};
 const s={...s0,grid:r.grid,end:24.56};
 const quick={...a,grid:'0 2 4 6 8 10 12',end:15.01};
 const fast={...b,grid:quick.grid,end:15.21};
 const late=phrase(32,'word2','f a g f a g f e d','0/2.78 4 6 8 10/3.45 14 16 18 20',23.31);
 const wh=phrase(64,'word','c d f a g f e d g','-2 0 2 4/3.16 8/2.92 12 14 16 18',22.34);
 const added=phrase(64,'page','c d e f a g f a g e d e g','-2 0 2 4 6 8 10 12 14 16 18 20 22',28.2);
 const five=phrase(96,'plus','d f a g g','0/2.85 4 6 10 12',19.32);
 add('N1','Am G6 F G',[quick,fast,late],'g',8,2.81);
 add('N2','F9 G Em Am Dm G',[r,s,wh],'g',8,2.52);
 add('N3','F9 G Em Am F Ce Dm G',[r,s,added,five],'d',8,2.79);
 add('N4','F9 G Em Am F G',[{...r,ps:'e f g a a f d'},{...s,ps:'e f g a a g e'}, {...wh,grid:'0 2 4 6/3.17 10/2.73 14 16 18 20',ps:'c f a g f a g f d',end:23.39}],'g',6,2.57,4);
 add('N5','C Gb Am Em F G',[quick,fast,
   phrase(32,'only','e e a g e d e g a g e','0 2 4 6 8 10 12/3.68 16 18 20 22',29.37),
   phrase(64,'plus','f a C a g','0/2.87 4 6 10 12',18.45)],'g',6,2.56,4);
 add('N6','Am G6 F G Em Am Dm G',[quick,fast,
    phrase(32,'open','a g f g a g','0/5.4 6 8 10 12 16',19.45),
    phrase(48,'entry','g a g d e g a g','6 8 10 12 14 16 18 20',25.22),
    phrase(80,'want','e f g e d c e','-4 0 2 4 6 8 10',15.48),
    phrase(96,'mine','d f a g f a b g','0 2 4 6 8 10 12 16',21.39)],'a',8,2.72);
 add('N7','Am G6 Dm G',[{...quick,ps:'e g a g f e c'},{...fast,ps:'e g a g e d d'},
   {...late,grid:'0/2.81 4 6 8 10/3.79 14 16 18 20',ps:'d f a g f g g d f'}],'e',6,2.29,4);
}

export function shape(takes){
 const from=(k,i)=>({...takes[k].ss[i]});
 const p=(u,w,ps,grid,end)=>({u,w,ps,grid,end});
 const r=from('N3',0),s=from('N3',1),m=from('N3',2),z=from('N3',3);
 const upper=p(96,'plus','f a C a g','0/2.94 4 6 10 12',18.85);
 const up=p(96,'plus','d f a g b','0/2.8 3.92 6 9.95 12',17.79);
 const match=p(96,'plus','d e f a g','0/2.9 3.94 6 9.95 12',19.48);
 const talk=p(96,'plus','f a g a b','0/2.88 3.94 6 9.95 12',19.34);
 const set=(n,ns,changes,k='g',time=120)=>{
  takes[n]={h:8,formId:'X',changes:changes.split(' '),ss:ns.concat([p(time,'a',k,'0',2.67)]),approach:time===120?3:4};
 };
 const trial=(n,units,lead,pickup=120,pos=0)=>{
      const tail={...upper,ps:units};set('Y'+n,[r,s,divide,tail],'F9 G Em Am F Ce F G',lead,pickup);
      const l=takes['Y'+n].ss;
      if(pos===1)l[0]={...r,ps:'e g a g f a d'};
 };

 const q1={...r,ps:'e g a g e g d'};
 const q2={...s,ps:'e g a g e g c'};
 const divide={...m,grid:'-2 0 2 4 6 8 10 12/1.39 14 16 18 20 22',ps:'c d e f a g f a g e d e g',end:28.45};
 trial(1,'f a C a g','d');
 trial(2,'f a C a g','e',122);
 trial(3,'f a C a b','g');
 trial(4,'f a C a g','g');
 set('X1',[r,s,divide,upper],'F9 G Em Am F Ce F G','g');
 set('X2',[r,s,m,match],'F9 G Em Am F Ce Dm G','g');
 set('X3',[q1,q2,divide,up],'F G Em Am F Ce Dm G','a');
 set('X4',[r,s,{...m,ps:'c d e f a g f e g a g e g'},talk],'F9 G Em Am Dm Ce F G','d',122);
 set('X5',[r,s,{...m,ps:'d e f g a g f e g e d e g',grid:'-2 0 2 4 6 8 10 12/1.51 16 18 20 22 24'}, {...z,ps:'d f a g d',end:20.71}],'F9 G Em Am Dm Em Dm G','g');
 set('X6',[r,s,p(64,'only','d e f g a g f e g a g','0 2 4 6 8 10 12/3.35 16 18 20 22',28.64),{...upper,ps:'f a C a b'}],'F9 G Em Am Dm Em F G','a');
}
