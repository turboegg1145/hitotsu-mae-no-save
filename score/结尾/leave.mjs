import {motion} from '../下半段/moves.mjs';
import {twang} from '../下半段/bag.mjs';
import {voice} from './session.mjs';
import {linespec} from './line.mjs';
function menu(a,t,v=1){
 a.box.n(t,.47,35,Math.round(86*v));a.bit.n(t+.039,.91,a.K+74,Math.round(78*v));a.rose.n(t+.08,1.36,a.K+74,Math.round(71*v));
}
function write(a,t,v=1){
 a.click(t-2.12,Math.round(105*v));a.box.n(t-2.07,.47,35,Math.round(80*v));
 a.song(t,'e g C',[[0,1.22],[1.55,1.13],[3.15,3.12]],1,Math.round(85*v),a.bit);
 a.song(t+.044,'e g C',[[0,1.39],[1.57,1.27],[3.15,4.02]],0,Math.round(89*v),a.dub);
 a.song(t+.059,'e g C',[[0,1.3],[1.57,1.3],[3.17,4.1]],1,Math.round(79*v),a.rose);
 a.menu.n(t+3.16,.5,57,Math.round(80*v));
}
export function lastWord(a,at,code='L3',mode=1,level=-1.88,bank='Last'){
 const {bar,hit,ch,ep,box,bass,sub,bit,menu:ui,dub,key,kit,pad,roll,pluck,rose,chip,orb,K,song}=a;
 const {kick,snap,hats,beat,melody,dot}=motion(a);
 const t=bar(at),long=code==='L3'||code==='L6',short=code==='L1';
 voice(a,at,code,level,bank);
 const accompany=(t,c,ks,v=79,d=7.42,extra=true)=>{
   const mid=ks?a.val(ks):ch(c).mid;
   hit(ep,t+.067,d,mid,v,false,.054);
   if(extra)hit(pad,t+.142,d+.31,mid.slice(0,3),v-16,false,.082);
   bass(t,c,[[0,d-.17,0,v+14]],{sub:-5,noBass:true});
 };
 const step=(o,k,v)=>box.n(o,.41,k,v);
 // The singer picks up on "hi-to-tsu" while both players give her room.
 accompany(t,'F','-a c f g',82,5.7);
 accompany(t+6,'Ce','-g c e g',79,9.11);
 beat(t,{kd:[0,6],v:108,sk:83,kind:'rim',hv:63,end:12});
 for(let u of [2,10])hit(key,t+u+.015,1.39,ch(u===2?'F':'Ce').mid,71,true,.038);
 if(long){
   menu(a,t+13.92,.98);
   accompany(t+16,'Dm',null,77,7.55,false);
   accompany(t+24,'G',null,76,7.68);
   beat(t+16,{kd:[0,8],v:105,sk:80,kind:'rim',hv:60,end:9});
   step(t+28,37,72);
   song(t+16,'g e',[[0,1.43],[2,1.38]],0,78,chip);
   song(t+16.062,'g e',[[0,1.78],[2,1.69]],1,76,pluck);
   hit(key,t+22.17,1.63,ch('Dm').mid,68,true,.051);
   accompany(t+32,'Cg',null,73,7.33);
   step(t+32,36,102);step(t+36,37,76);
   if(mode===2)menu(a,t+36.12,.86);
   accompany(t+40,'C',null,78,7.38);
   step(t+40,36,101);
 }else{
   if(short)menu(a,t+10.12,.97);
   else menu(a,t+13.86,.94);
   accompany(t+16,'Gs',null,79,7.46);
   beat(t+16,{kd:[0,8],v:108,sk:82,kind:'rim',hv:61,end:13});
   accompany(t+24,short?'C':'G',null,78,7.49);
   hit(key,t+22.15,1.24,ch('G').mid,69,true,.051);
   accompany(t+32,mode===2?'Am':'C',null,80,12.85);
   kick(t+32,108,19,false);step(t+36,37,75);
   if(mode===1)step(t+40,42,54);
   if(mode===2)twang(a,t+32,'e g',[[7.95,2.57,0,-.47],[12.03,2.42,-3]],76);
 }
}
export function sidewalk(a,at,style=1){
 const {bar,hit,ch,ep,box,bass,sub,bit,dub,key,kit,pad,roll,pluck,rose,chip,orb,K,song}=a;
 const {kick,snap,hats,beat,melody,dot}=motion(a);
 const t=bar(at);
 // Three more little bars after the last note of the line.
 if(style>=4)return after(a,t,style);
 const r=style===2;
 for(let [i,c]of ['F','G','C'].entries()){
   const o=t+i*16,n=ch(c);
   let mid=i===0?a.val('-a c f g'):n.mid;
   if(i===2)mid=a.val('-g c e g');
   bass(o,c,i===2?[[0,10.34,0,95]]:r?[[0,5.2,0,97],[6,1.41,0,85],[8,5.65,0,95]]:[[0,5.63,0,90],[8,5.6,0,88]],{sub:-7,fing:-9,noBass:!r||i===2});
   hit(ep,o+.061,i===2?10.7:6.38,mid,i===2?77:r?81:74,false,.068);
   if(i<2){
     hit(key,o+2.06,1.29,mid,70,true,.048);
     hit(ep,o+8.056,5.02,mid,74,true,.059);
     if(i===0)hit(key,o+10.07,1.38,mid,67,true,.042);
     if(r)beat(o,{kd:[0,6,8],kind:'side',v:108,hv:66,sk:85,end:i===1?9:16});
     else{
       kick(o,102,21,false);box.n(o+4,.43,37,72);
       if(!i){kick(o+8,95,23,false);if(style!==3)box.n(o+12,.34,37,68)}
     }
   }else{
     hit(pad,o+.118,12.91,mid.slice(0,3),57,false,.071);
     kick(o,99,18,false);
   }
 }
 if(style===1){
   write(a,t,.88);
   twang(a,t,'a g e d g',[[6.09,1.47,-1],[8.07,2.61,2,-.33],[12.08,2.73,-3],[16.04,3.64,0],[20.01,3.04,-2,-.42]],83);
   song(t+16,'d e g e c',[[0,1.65],[2,1.47],[4,2.87],[8,2.97],[16,5.89]],0,83,orb);
   song(t+24.04,'g g C',[[0,1.62,75],[4,1.4,68],[8,4.15,77]],0,75,dub);
   roll(t+24.09,'g g C',[0,4,8],77,pluck,1);
   rose.n(t+32.08,5.88,K+84,78);
 }else if(style===2){
   melody(t,'f a f a C',[[0,1.56],[2,1.16],[4,1.64],[6,1.02],[8,3.22,4]],{light:true,vol:95});
   twang(a,t,'a f d e g e d',[[12,1.46,1],[14,1.36,-3],[16,1.74,2],[18,1.34,-3],[20,1.63,2],[22,1.44,-4],[24,3.47,2,-.4]],91);
   roll(t+16,'d e g e d',[0,2,4,6,8],77,chip,0);
   write(a,t+32,.93);
 }else{
   write(a,t,.79);
   for(let [j,u]of [8,12,16].entries())dot(t+u,j,.76);
   song(t+16.04,'d e g e c',[[0,1.92],[2,1.61],[4,2.97],[8,3.78],[16,5.87]],0,87,orb);
   song(t+16.079,'-b c d c -g',[[0,1.74],[2,1.53],[4,2.83],[8,3.31],[16,6.11]],1,81,dub);
   roll(t+24.03,'g e c',[0,4,8],79,rose,1);
 }
}

// A bar over the tonic lets た release before the selection is confirmed.
// Leave only the notes that used to answer the opening figure in the last bar.
function after(a,t,style){
 const {bar,hit,ch,ep,box,bass,sub,bit,dub,key,kit,pad,roll,pluck,rose,chip,orb,K,song}=a;
 const {kick,snap,hats,beat,melody,dot}=motion(a);
 const long=style===6,dry=style===5;
 const call=[[0,1.68],[2,1.18],[4,1.66],[6,1.2],[8,3.44,4]];
 const resp=[[0,1.65],[2,1.63],[4,2.83],[8,3.02]];
 const cs=long?['C','F','Ce','G','C']:['C','F','G','C'];
 for(let [i,c]of cs.entries()){
   const o=t+i*16,n=ch(c),end=i===cs.length-1,home=c==='G',hush=dry||home;
   const mid=c==='F'?a.val('-a c f g'):n.mid;
   if(i===0){
     hit(ep,o+.038,11.8,n.mid,71,true,.061);
     hit(key,o+8.1,3.04,n.mid.slice(1),67,true,.036);
     bass(o,c,[[0,12.12,0,88]],{sub:-9,noBass:true});
     kick(o,89,18,false);
     write(a,t+6,.86);
     if(style!==5){
       song(o+11.99,'g e',[[0,1.52],[2,1.36]],0,76,dub);
       box.n(o+12.12,.47,37,69);
     }
     continue;
   }
   if(end){
     const triad=a.val('-g c e g');
     hit(ep,o+.064,11.93,triad,79,false,.074);
     hit(key,o+.083,7.19,triad.slice(0,3),74,true,.075);
     hit(pad,o+.165,12.49,triad.slice(0,3),54,false,.087);
     bass(o,'C',[[0,10.11,0,94]],{sub:-7,noBass:true});
     kick(o,94,17,false);
     song(o,'c',[[0,5.9]],0,82,orb);
     song(o+.03,'C',[[0,6.14]],0,87,dub);
     song(o+.057,'C',[[0,5.27]],1,74,rose);
     pluck.n(o+.11,4.83,72+K,74);box.n(o+.02,.35,37,74);
     continue;
   }
   const endBeat=home?8.1:16;
   const feet=home?[[0,3.47,0,88],[4,2.5,12,80],[8,4.21,0,88]]:
     [[0,4.67,0,94],[6,1.32,0,87],[8,5.36,0,95],[14,1.28,c==='Ce'?3:7,78]];
   bass(o,c,feet,{fing:-10,sub:-6,noBass:hush});
   if(hush){
     kick(o,99,18,false);box.n(o+4,.43,37,73);
     if(!home){kick(o+8,94,16,false);box.n(o+12,.41,37,70)}
   }else beat(o,{v:105,sk:85,hv:62,kind:'rim',kd:[0,6,8],end:endBeat});
   for(let u of [0,8])hit(ep,o+u+.043,u?4.53:5.33,mid,hush?73:78,!!u,.037);
   for(let u of home?[2,6]:[2,6,10,14])hit(key,o+u+.08,1.3,mid,hush?65:70,true,.048);
   if(i===1){
     if(dry){
       song(o,'f a f a C',call,0,88,orb);
       song(o+.055,'f a f a C',call,1,73,dub);
     }else melody(o,'f a f a C',call,{vol:90,light:true,slide:.64});
     if(!dry)twang(a,o,'a f',[[12,1.39,-1],[14,1.36,-3]],82);
     else roll(o,'a f',[12,14],81,rose,1);
   }else if(!home){
     twang(a,o,'e g e g C',call.map(([u,d,g])=>[u,d,g||0,u===8?-.69:0]),85);
     song(o+.034,'e g e g C',call,0,72,chip);
     roll(o,'g e',[12,14],80,pluck,1);
   }else{
     if(style===4){
       twang(a,o,'d e g e',resp,81);
       song(o+.051,'d e g e',resp,0,71,chip);
     }else song(o,'d e g e',resp,0,85,orb);
     for(let j of [0,1]){
       let u=o+8+j*4;
       box.n(u+.044,.42,37,71-j*3);
       pluck.n(u+.049,1.92,79+K,75-j*4);
       dub.n(u+.052,1.93,67+K,81-j*4);
       rose.n(u+.067,1.58,79+K,69-j*2);
     }
   }
 }
}
