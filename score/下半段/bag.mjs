import {motion} from './moves.mjs';
import {get} from './form.mjs';
import {pitches} from '../ink.mjs';
import {shade} from './concert.mjs';
import {map} from '../第二版/path.mjs';
// Answers are always played in the gaps left by Teto. The second pair
// trade instruments, then the menu moves the same shape across the scale.
export function twang(a,t,ps,grid,v=97){
 const keys=pitches(ps),p=a.solo;
 if(keys.length!==grid.length)throw Error(ps);
 for(let [i,k] of keys.entries()){
   const [u,d,g=0,bend=0]=grid[i],s=t+u+.043;
   p.ctl(s-.066,20,d<1.47?80:0);
   p.bend(s-.025,bend);
   if(bend!==0)p.curve(s,Math.min(d*.59,1.47),x=>bend*(1-x)**2,9);
   if(d>2.45)p.curve(s+1.52,d-1.67,x=>.17*x*Math.sin(x*(d-1.67)*3.67)-x**8*.31,Math.ceil(7*(d-1.67)));
   p.n(s,d,k+a.K,Math.round(v+g));
 }
}
export function inTheBag(a,at=84,k='I2',variant=0){
 const {bar,ch,hit,bass,pad,ep,key,mute,gL,gR,kit,box,roll,song,chip,bit,dub,rose,pluck,sub,K}=a;
 const {beat,fill,melody}=motion(a);
 a.mic(at,k,0,-.56,{caption:'バラがひとつ',bars:4});
 const small=variant===1;
 for(let [i,c]of map.entries()){
   const t=bar(at+i),n=ch(c),last=i===7,sing=i===0||i===2;
   const {mid,left,right}=n;
   const light=i<4,st=last?12.6:16;
   beat(t,{kd:sing?[0,8]:last?[0,6,8]:i%2?[0,6,8,14]:[0,6,10,12],sk:i<2?86:i<4?92:96,kind:i<2?'rim':i<4?'side':'thin',v:i<3?112:115,hv:i<4?68:72,end:st,open:i===3||i===5});
   if(i===3)fill(t,[[10,37,69],[13.17,38,63],[15,38,77]],.27);
   if(last)fill(t,[[10,38,71],[11,45,81],[13,41,85]],.23);
   if(i===4)kit.n(t,.53,55,82);
   const sh={Cg:5,Ce:3,Gb:3}[c]??7;
   const feet=last?[[0,3.63],[4,1.52,12,81],[6,1.32,0,93],[8,3.62]]:
     sing?[[0,3.64,0,100],[4,2.84,0,90],[8,3.72,0,98],[12,1.35,12,82],[14,1.46,sh,77]]:
     i%2?[[0,4.91],[6,1.39,0,94],[8,3.63],[12,1.38,sh,85],[14,1.39,12,86]]:
     [[0,3.68],[4,1.5,12,85],[6,3.35],[10,1.48,12,82],[12,3.63,0,101]];
   bass(t,c,feet,{sub:light?-6:-3,fing:light?-8:-4,noBass:i<2});
   const chops=last?[[0,3.25],[6,1.39],[8,3.35]]:light?[[0,5.04],[8,3.72]]:i%2?[[0,4.17],[6,1.53],[8,4.26],[14,1.3]]:[[0,3.98],[6,2.61],[10,1.33],[12,2.68]];
   for(let [u,d]of chops){
      hit(ep,t+u+.026,d,mid,light?82:84,!!(u%4),.033);
      if(!light&&!last&&variant!==1){
         if(u%4===0)hit(gR,t+u+.053,d-.17,right.slice(-2),77,false,.047);
         if(i===4||i===6)if(u===0||u===6)hit(gL,t+u-.048,d-.15,left.slice(0,2),77,!!(u%4),.05);
      }
   }
   for(let u of last?[2,6,10]:[2,6,10,14]){
     hit(key,t+u+.012,1.37,mid,light?74:78,!!(u%8>4),.033);
     if(!sing&&u%8===6)hit(mute,t+u+.053,.81,right.slice(-2),76,true,.038);
   }
   if(!last)hit(pad,t+.139,14.65,mid.slice(0,3),light?60:68,false,.041);
   if(sing){
     const us=k==='I1'?[0,4,10]:[0,4,12];
     const ks=k==='I1'?'e e C':i===0&&k==='I2'?'e C d':'e C c';
     song(t+.052,ks,us.map((u,z)=>[u,z===1?1.86:1.54,72+z*2]),1,78,rose);
     for(let u of [0,8])box.n(t+u+.12,.35,35,71);
     continue;
   }
   let on=(s,times,vol=97,flavor=0)=>melody(t,s,times,{vol,flavor,light:small||i<4});
   if(i===1){
     on('d e g e d',[0,2,4,6,[8,3.55,8]],97);
     roll(t,'d g',[12.04,14.07],82,rose,1);
   }
   if(i===3){
     on('d e g e c',[0,2,4,6,[8,3.53,8]],99);
     roll(t,'e g',[12.12,14.03],84,bit,1);
   }
   if(i===4||i===5){
     const rise=i===4,ps=rise?'f a f a C':'e g e g C',lo=rise?'c f a':'c e g';
     const r=[[0,1.68,3],[2,1.19,-5],[4,1.7,1],[6,1.12,-7],[8,3.42,9]];
     const give=variant===0&&i===5||variant===2&&i===4;
     if(give){
       twang(a,t,ps,r.map(([u,d,g],j)=>[u,d,g,j===4?-1.76:0]),101);
       song(t+.07,ps,r.map(([u,d,g])=>[u,d,g+75]),0,78,a.orb);
     }else on(ps,r,103,variant===2?1:0);
     let turn=rise?'a g f':'g f e';
     if(!give&&!small)twang(a,t,turn,[[11.98,1.24,4,-.46],[13.69,.93,-3],[14.81,.87,-5]],95);
     else song(t,turn,[[12,1.39],[13.76,.92],[14.94,.73]],0,87,chip);
     if(!small)song(t,lo,[[0,1.81],[4,1.88],[8,3.31]],0,76,dub);
   }
   if(i===6){
       on('d f a g f a C a',[0,2,4,6,8,10,12,14],101);
       if(!small)twang(a,t,'d f a',[[.01,2.94,-5],[6,1.57,-3],[12,3.32,2,-.71]],86);
   }
   if(i===7){
       on('b a g d g b g d',[0,2,4,6,8,9,10,[11,.82]],102);
       box.n(t+12.06,.49,35,78);a.click(t+13.35,95);
   }
 }
}

// A gesture once made by accident is repeated deliberately.
export function choose(a,at=92,k='G3',turn='U3',v=0){
 const {bar,ch,hit,bass,pad,ep,key,mute,gL,gR,kit,box,roll,song,chip,bit,dub,rose,pluck,sub,K,click}=a;
 const {kick,snap,beat,fill,hats}=motion(a);
 a.mic(at,k,0,-.18,{caption:'白い矢印'});
 shade(a,at,k,4,-.17);
 const which=at+8;
 a.mic(which,turn,0,-.23,{caption:'それじゃ、またね',bars:4,end:63.9});
 shade(a,which,turn,4,-.04,{bars:4});
 const cs=get(k).cs.concat(get(turn).cs);
 for(let [i,c]of cs.entries()){
   const o=bar(at+i),n=ch(c),{mid,right,left}=n;
   const end=i===11,late=i>=6,pair=i%2===1,stop=i===5,soft=i<4;
   if(stop){
      kick(o,105,19,false);
      hit(ep,o+.037,5.69,mid,83,true,.035);
      hit(pad,o+.108,5.73,mid.slice(0,3),60,false,.047);
      bass(o,c,[[0,4.92,0,94]],{sub:-4,noBass:true});
      // One deliberate move, then the same confirmation as the mistake in verse one.
      box.n(o+9,.48,35,84);bit.n(o+9.04,.96,K+74,81);
      click(o+12.31,117);box.n(o+12.44,.49,35,98);
      bit.n(o+13.19,1.01,K+79,91);bit.n(o+14.37,1.1,K+84,84);
      continue;
   }
   const pen=i===10;
   const kd=i===4?[0,8]:end?[0,6]:i===7?[0,6,8]:pair?[0,6,8,14]:late?[0,6,10,12]:[0,8,14];
   beat(o,{kd,kind:i<4?'side':i<8?'rim':'thin',v:i<6?113:115,sk:soft?91:i<8?88:98,hv:soft?68:71,open:i===3||i===9,end:end?7.59:16});
   if(i===3)fill(o,[[10.16,37,58],[13.03,37,65]],.2);
   if(i===7)fill(o,[[10,37,80],[14,38,78],[15,38,68]],.24);
   if(i===9)fill(o,[[10.18,38,58],[13.05,37,67]],.25);
   let fifth={Gb:3,Ce:3,Cg:5}[c]??7;
   const feet=end?[[0,3.68],[4,1.45,12,80],[6,1.47,0,96]]:i===7?[[0,3.72],[4,1.44,12,81],[6,1.41,0,94],[8,4.51]]:
      late&&!pair?[[0,3.55],[4,1.58,12,85],[6,3.56,0,102],[10,1.39,12,84],[12,3.51]]:
      pair?[[0,4.36],[6,1.4,0,92],[8,3.48],[12,1.45,fifth,79],[14,1.49,12,82]]:
      [[0,3.64],[4,1.45,12,82],[6,1.53,0,91],[8,3.71],[12,1.46,12,81],[14,1.51,fifth,87]];
   bass(o,c,feet,{sub:late?-4:-5,fing:late?-4:-7});
   const hits=end?[[0,3.82],[6,1.51]]:late&&!pair?[[0,4.45],[6,2.56],[10,1.52],[12,3.03]]:
      i===9?[[0,4.43],[6,1.49],[8,4.28],[14,1.42]]:[[0,5.01],[8,3.87]];
   for(let [u,d]of hits){
     const up=!!(u%4);
     hit(ep,o+u+.024,d,mid,i<8?82:84,up,.03);
     if(i>=8){
        hit(key,o+u+.015,d*.84,mid,up?73:81,up,.026);
        hit(gR,o+u+.028,d-.24,right.slice(-2),i>=10?78:68,up,.048);
        if(i>=10&&(u%4===0||u===6))hit(gL,o+u-.044,d-.27,left.slice(0,2),79,up,.041);
     }
   }
   if(i<8)for(let u of [2,6,10,14]){
     hit(key,o+u+.034,1.41,mid,77,!!(u%8>4),.029);
     if(soft&&u%8===6)hit(mute,o+u+.043,.94,right.slice(0,2),77,true,.037);
   }
   if(!end)hit(pad,o+.116,14.6,mid.slice(0,3),i>=8?69:61,false,.048);
   if(i<2||i===8||i===9){
     for(let [j,u]of [2,6,10,14].entries())pluck.n(o+u+.049,1.14,mid[(i%2?[1,2,1,0]:[0,1,2,1])[j]]+12,62+j%2*6);
   }
   if(i===2||i===3){
     box.n(o+14.03,.38,35,81);
     rose.n(o+14.063,1.29,K+(i===2?84:79),83);
   }
   if(i===7){roll(o,'d g',[12.02,14.08],81,rose,1);roll(o,'d g',[12.09,14.1],74,chip,0)}
   if(end){
      if(turn==='U1'){
         click(o+10.98,94);box.n(o+11.12,.47,35,89);
         roll(o,'g b D',[11.96,13.05,14.11],83,bit,1);
         fill(o,[[12,38,91],[14,45,85],[15,41,95]],.41);
      }else{
         if(v!==2){
           kick(o+8,111,17);hats(o,8,64);
           hit(ep,o+8.044,3.44,n.mid,84);hit(gR,o+8.021,3.21,right,81);
           bass(o,c,[[8,3.67,0,100]],{fing:-2,sub:-4});
         }
         fill(o,[[10.1,38,62],[12,38,98],[14,45,87],[15,41,97]],.41);
         box.n(o+12.09,.4,39,69);
      }
   }
 }
}
