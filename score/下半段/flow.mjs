import {get,q} from './form.mjs';
import {motion} from './moves.mjs';
import {count} from './second.mjs';
import {blink} from './answer.mjs';
import {performances} from './concert.mjs';
// The rhythm section keeps walking from the very first syllable of the pickup.
export function greetLead(a,at,k='R0',v=0,back=true){
 const {bar,adjust,tune,snip,ep,key,gL,gR,bass,hit,sub,box,kit,pluck,rose,bit,roll,chip,orb,dub,pad,ch,K,song}=a;
 const {kick,snap,beat,fill,hats,melody}=motion(a);
 let form=get(k),intro=form.seq[0].t>0,t=bar(at),round=v===1||v===3;
 count(a,at-8,'P1',2);
 if(back)a.mic(at-8,'shade2',4,-.26,{dir:'Hwalk',caption:'そのままで',offset:2*160+12,start:-3.5,end:118,delay:.009});
 // Let the first pre-chorus keep the accented guitar strokes. Here the rim and the
 // electric piano from the verse reappear under "go mo ji", never after a rest.
 adjust('gL gR',at-4,at-2,.77);
 snip('gL gR',t-32,t-.06);
 adjust('kit box',at-2,at,.954);
 if(round)snip('gL gR',t-64,t-.06);
 if(v===3){
   adjust('kit box',at-4,at-2,.951);
   snip('key',t-64,t-.09);
 }
 let x=t-16;
 if(round){
   snip('ep key kit box sub finger pad',x,t);
   hit(ep,x+.047,5.24,ch('Gs').mid,81,false,.033);
   hit(key,x+2.038,1.32,ch('Gs').mid.slice(-3),77,true,.027);
   hit(key,x+6.033,1.26,ch('G').mid,74,true,.027);
   bass(x,'G',[[0,4.21,0,102],[6,1.36,0,88]],{sub:-5,fing:-7});
   beat(x,{kd:[0,6],kind:'side',sk:88,hv:69,v:112,end:8});
   hit(pad,x+.088,12.86,ch('G').mid,61);
 }else{
   hit(pad,x+6.09,7.64,ch('G').mid,62);
 }
 kick(x+8,110,20);
 snap(x+12,round?89:93,round?'rim':'side');
 for(let u of [8,10,12,14])hats(x,u,67);
 bass(x,'G',[[8,3.48,0,100],[12,1.47,12,81],[14,1.44,7,84]],{sub:-5,fing:-6});
 hit(ep,x+8.038,4.51,ch('G').mid,82,false,.037);
 for(let u of [10,14])hit(key,x+u+.021,1.38,ch('G').mid,74);
 if(intro){
    roll(x,'d g',[10.03,12.07],78,rose,1);roll(x+.046,'d g',[10.06,12.11],77,chip,0);
 }
 const idx=performances[k][1];
 a.mic(at,k,0,intro?-.34:-.52,{caption:'ありがとう',start:intro?12:-11.99,offset:idx*160+12});
 const shift={Ce:3,Cg:5,Gb:3};
 for(let [i,c]of form.cs.entries()){
   const o=t+i*16,n=ch(c),r=n.bass,last=i===7,early=i<2;
   const mid=c==='F'&&i<4?a.val('-a c f g'):n.mid;
   const kd=last?[0,6]:early?[0,8,14]:i%2?[0,6,8,14]:[0,8,14];
   beat(o,{kd,kind:i>=4||round?'rim':'side',sk:early?87:89,hv:early?67:69,v:113,end:last?8:16,open:i===3});
   const foot=last?[[0,4.21,0,96],[6,1.36,0,85]]:
    (early||i%2)?[[0,5.38,0,102],[6,1.41,0,89],[8,3.62,0,98],[12,1.48,12,81],[14,1.36,shift[c]??7,77]]:
    [[0,3.62,0,98],[4,1.51,12,77],[6,1.39,0,87],[8,3.64,0,101],[12,1.61,12,82],[14,1.36,shift[c]??7,84]];
   bass(o,c,foot,{noBass:round&&i>3,sub:-6,fing:-7});
   for(let u of last?[0]:[0,8])hit(ep,o+u+.023,u?3.98:5.17,mid,81,!!u,.032);
   for(let u of last?[2,6]:[2,6,10,14])hit(key,o+u+.024,1.35,mid,75,!!(u%8>4),.026);
   if(!last)hit(pad,o+.146,14.65,mid.slice(0,3),i<4?63:57,false,.055);
   if(early&&!i&&intro){
      if(v!==2){
        melody(o,'e g e g C g e',[0,[2,1.11],4,[6,1.19],[8,3.08,10],[12,1.48],[14,1.46]],{vol:94,light:true});
      }else{
        song(o,'e g e g C g e',[[0,1.69],[2,1.2],[4,1.71],[6,1.19],[8,3.33,105],[12,1.42],[14,1.62]],0,92,chip);
        song(o,'g g C',[[0,1.68],[4,1.54],[8,3.38]],1,81,dub);
      }
   }
   if(i===1){
     roll(o,'d g',[12.1,14.11],76,bit,1);roll(o+.094,'d g',[12.1,14.11],80,rose,1);
   }
   if(i===3&&!intro){
     roll(o,'e g',[12.19,14.12],78,rose,1);roll(o+.05,'e g',[12.16,14.13],72,chip,0);
   }
   if(i>3&&i<6){
     for(let u of [2,6,10,14])if(i===5?u!==14:u<10)pluck.n(o+u+.06,1.01,mid[(u>6?2:1)]+12,61);
   }
   if(last)blink(a,o+10,.96);
 }
}
