import {dynamics} from './session.mjs';
import {motion} from '../下半段/moves.mjs';
import {twang} from '../下半段/bag.mjs';
// Keep the backbeat under the opening of the last line and let it thin down.
export function evening(a,j=124,version=1){
 const t=a.bar(j+16),{ep,ch,hit,roll,chip,pluck,rose,pad,dub,key,box,kit,K}=a;
 const {hats}=motion(a);
 if(version===1||version===2){
   hit(pad,t-7.84,7.34,ch('G').mid.slice(0,3),62,true,.083);
   hit(pad,t+16.14,7.57,ch('Dm').mid.slice(0,3),57,false,.068);
   for(let u of [12,14,26,28,30,32,34])hats(t,u,61-(u>26?7:0),false,false);
   box.n(t+12.03,.422,37,69);
   roll(t,'-a c -g c',[.12,4.14,6.12,10.13],70,pluck,0);
   roll(t,'-a c -b d -g c',[16.12,20.12,24.12,28.1,32.1,36.11],68,pluck,0);
   if(version===2){
     twang(a,t,'g d f e d c',[[ -7.98,5.31,-1,-.38],[.05,2.86,-3],[4,1.29,-2],[6,5.17,-3,-.35],[17.97,1.47],[20.03,1.41,-3]],76);
     roll(t,'g e d',[34.03,36.02,38.07],67,chip,0);
     roll(t,'e g',[42.13,44.08],69,pluck,1);
   }
 }
 for(const id of ['kit','box','gL','gR','solo','key','sub','finger','ep','orb','bit','buzz','pad','rose','pluck','dub','chip'])
   dynamics(a,id,[[j+12,0],[j+14,-.49],[j+15.27,-1.35],[j+16,-1.53],[j+18,-1.94],[j+19,-2.23],[j+20,-1.81],[j+22.81,-2.49],[j+24,-2.87],[j+25,-2.87]]);
}
