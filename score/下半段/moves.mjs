import {pitches,pitch} from '../ink.mjs';
export function motion(a){
 const {box,kit,pluck,chip,ep,key,sub,finger,bit,ch,hit,orb,rose,K,roll,bar,menu,buzz,dub}=a;
 function kick(t,v=111,w=14,real=true){box.n(t,.57,36,v);if(real)kit.n(t+.019,.47,36,v-w)}
 function snap(t,v=98,kind='normal',real=true){
    let rim=kind==='rim',side=kind==='side',thin=kind==='thin';
    if(real)kit.n(t+.021,.53,rim?37:side?40:38,v);
    box.n(t+.053,.55,rim||side?37:38,Math.round(v*(thin?.63:rim?.91:.79)));
    if(!rim||v>=80)box.n(t+.118,.46,39,Math.round(v*(rim?.46:thin?.48:.61)));
 }
 function hats(t,u,vol=73,open=false,real=true,ride=false){
    const v=vol-(u%4===0?20:0)+(u%8===2?4:0);
    if(real)kit.n(t+u+.03,.43,open?46:ride?51:42,v);
    box.n(t+u+.013,.31,open?46:42,Math.round(v*(real?.61:.78)));
 }
 function beat(t,{kd=[0,6,8],sn=[4,12],kind='normal',end=16,v=112,sk=96,hv=72,open=false,real=true,ride=false}={}){
    for(let u of kd)if(u<end)kick(t+u,v-(u%8===0?0:u%4===0?11:u===6?15:20),16,real);
    for(let u of sn)if(u<end)snap(t+u,sk+(u===12?1:0),kind,real);
    for(let u=0;u<end-.24;u+=2)hats(t,u,hv,u===14&&open,real,ride);
 }
 function fill(t,shape,l=.45){
   for(let [u,k,v] of shape){
     kit.n(t+u+.016,.51,k,v);if(l>0)box.n(t+u+.047,.44,[38,37,40].includes(k)?38:41,v*l);
   }
 }
 function dot(t,i=0,force=1,under=false){
   const k=[67,67,72][i]+K-(under?12:0);
   bit.n(t,.84,k+12,[82,77,93][i]*force);pluck.n(t+.105,1.37,k,[77,81,85][i]*force);
   box.n(t,.41,37,[83,78,85][i]*force);
   rose.n(t+.051,.94,k+12,(83+2*i)*force);
 }
 function melody(t,s,r,{vol=102,oct=0,flavor=0,light=false,slide=1}={}){
   const ns=pitches(s);
   if(r.length!==ns.length)throw Error('solo '+s);
   for(let [i,z] of r.entries()){
      let [u,d,g]=Array.isArray(z)?z:[z];
      const next=r[i+1];
      d=d??(next!=null?Math.max(.45,(Array.isArray(next)?next[0]:next)-u-.16):1.75);
      let v=vol+(g??(u%4===0?2:-7));
      let k=ns[i]+K+12*oct;
      const own=flavor===1?a.lead:flavor===2?chip:orb;
      let o=t+u;
      own.bend(o,0);
      if(d>2.31&&slide){
        own.curve(o,.42,x=>-1.15*slide*(1-x)**2,6);
        own.curve(o+d-.51,.47,x=>-.46*slide*x*x,5);
      }
      own.n(o,d,k,v);
      if(!light||u%4===0)bit.n(o+.012,Math.max(.4,d*.85),k+12,v-(light?29:24));
      if(flavor!==2)buzz.n(o+.033,d*.91,k,v-(light?29:23));
      if(d>1.39&&!light)dub.n(o+.049,d*1.04,k+12,v-24);
   }
 }
 return {kick,snap,hats,beat,fill,dot,melody};
}
