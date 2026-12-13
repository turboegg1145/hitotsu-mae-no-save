import {session,patch,strip,amp,realimit,js,wave} from './midi.mjs';
import {pitch,pitches,base,BPM,cache} from './ink.mjs';
import path from 'node:path';
// Each part stays on one instrument for live editing and sectional printing.
export function stage({real=false,pre=4,key=base}={}){
 const S=session(BPM,4);
 let instruments={};
 function arm(id,title,color,inst,fader,pan,ret,...fx){
  const p=S.part(title,inst,fader,pan,color,fx);p.id=id;p.room=ret;
  return instruments[id]=p;
 }
 arm('box','01 Punch',0xd3484d,patch('Accent',-9,53,.94,.54,1.01),real?-7.65:-3.6,0,-22,patch('Wings',1.57,4910,1.2,2,19.5,2280,.76));
 if(real)arm('kit','02 Pearl',0xe87b4b,'pearl',1.25,0,-18,strip(.61,43,16500,373,-2.2,.87,3700,2.3,.88,1,-18,2.72,13,91,1.8,.45,117,0),patch('Wings',1.66,7080,1.09,3.5,24.5,1660,1.032));
 arm('sub','03 Pop',0x5754a3,patch('Glass',0,-11.5,2.1,180,64,64,2450,3.2,.43,0,0,5,2,0,29),real?-4:-1,0,null);
 if(real)arm('finger','04 Bass',0x5784bb,'bass',-.85,0,-32,strip(4,55,6250,238,-1.7,1.32,985,3.2,1.1,1,-20,3.77,18,77,6.6,1.15,0,0));
 if(real)arm('gL','05 Green',0x2e9566,'green',1.6,-.83,-18,amp(27.7,5.2,142,5180,1.85,-16,10),strip(0,150,8900,395,-2.3,.8,2990,1.67,.97,1,-22,1.5,6,75,1,.1,92,0));
 if(real)arm('gR','06 Noir',0x469c84,'black',2.6,.84,-19,amp(27.8,4,158,5610,.7,-16.1,11),strip(0,167,9420,521,-2.6,.95,3350,1.82,.84,.46,-22,1.4,6,74,2,.12,98,0));
 arm('key','07 Tines',0xebac47,patch('Glass',6,-18,3.38,310,21,121,4890,1,.38,7,0,6,2,0,68),real?-6.8:-3,-.14,-18);
 arm('chip','08 Bleep',0x31afc3,patch('Glass',3,-16,1.7,192,45,46,4900,1.25,.23,5,8,6,2,0,52),-1.5,.26,-12);
 arm('pluck','09 Drop',0x6fc4ba,patch('Glass',5,-17,2.32,267,5.2,199,7400,.2,.48,4,0,5,2,0,48),-2.2,-.43,-13);
 if(real)arm('pad','10 Cloud',0xc591b2,'Pads/MKS-70 Warm Pad',-6.84,.03,-19,strip(0,242,10400,470,-1.6,.93,2520,-1.8,1,0,-21,1.46,11,108,0,0,108,0));
 arm('bit','11 Select',0x6cdcf2,patch('Glass',3,-16,.81,132,24,44,8830,1.48,.125,3,0,7,12,0,24),-2,.02,-14,patch('Wings',1.12,4478,1.7,4.8,25,1200,.92));
 arm('lead','12 Cursor',0xf79d4c,patch('Glass',1,-15,4.2,176,61,56,7200,1.1,.236,9,16,6.4,2,0,62),-2.75,-.05,-12,strip(0,198,10930,764,-1.95,.86,3530,-.7,1,.62,-19,1.9,16,80,0,.72,100,0),patch('Wings',0,3230,1,2.1,17,1870,.78));
 arm('buzz','13 Mint',0xcda256,patch('Glass',3,-16,2,127,43,47,4620,1.7,.492,2,1,5.9,2,0,11),-4.39,-.21,-15);
 if(real)arm('ep','14 Room',0xdca84e,'Keys/Soft Suitcase',-2.74,.095,-15,strip(0,142,12130,355,-2.1,.92,2610,1.14,1,1,-22,2.3,12,98,.4,1,104,0));
 if(real)arm('mute','15 Pocket',0x2d886e,'greenmuted',.38,-.39,-15.9,amp(30.7,1.3,180,6850,1.36,-14,22),strip(.64,204,10500,506,-1.1,.88,2700,.6,1,.8,-20,2,7,73,1.5,.42,109));
 arm('menu','16 Menu',0x8d82dc,patch('Return',-13,key,82),-1.4,0,-14,strip(0,83,14100,1170,-.9,.74,2500,-.7,.88,0,-18,1.8,12,84,0,0,98,0));
 if(real)arm('solo','17 Wire',0xe9575d,'solo',.94,.145,-12,amp(33.5,7.82,158,5560,1.39,-14.11,7.8),strip(0,181,8410,405,-1.28,.97,2980,-.72,.87,.69,-22,2.41,6,86,1.4,2.09,100,0),patch('Wings',0,2400,1,1.7,18,1050,1.36));
 let marks=[];
 function print(id,bars,vo=null,{master=[strip(0,28,18000,601,-1.16,.68,2214,.65,.8,.13,-11,1.48,26,102,.8,.51,103),patch('Wings',2.46,4400,.83,2.82,5,3140,.92),realimit(-6.35,-1.28)],tail=1.11,extra=[],...opts}={}){
   if(vo)extra.push({name:'重音テト',level:-3.21,color:0xe64763,fx:[vox()],items:[wave(path.resolve(cache,vo,'Teto_01.wav'),'Main',0,(pre+bars*16)*S.T+.5)]});
   let mix=S.parts.filter(p=>p.a.length>0),send=mix.map(p=>p.room);
   S.save(cache,id,pre+bars*16,{marks,filter:p=>mix.includes(p),master,tail,extra,room:{send:send.concat(extra.map(()=>-15.5)),fx:[1.04,17,6030,295,14,3,22,12,-1.4]},...opts});
 }
 function line(p,t,s,notes,v=85,oct=0){
   if(!p)return;
   let keys=pitches(s);
   const a=notes.map(x=>typeof x==='number'?[x]:x);
   if(keys.length!==a.length)throw Error('shape '+[s,a.length]);
   keys.forEach((n,i)=>{
    let [u,l=a[i+1]?a[i+1][0]-u-.08:1.8,vel=v]=a[i];p.n(t+u,l,n+key+12*oct,vel)
   });
 }
 function ch(id){
   let [r,a,g,rh]=shapes[id]??[];
   if(!r)throw Error('chord '+id);
   let tr=s=>pitches(s).map(p=>p+key);
   return {bass:pitch(r)+key,mid:tr(a),left:tr(g),right:tr(rh)};
 }
 function hit(p,o,l,ks,v,up=false,delay=.036){
  if(!p)return;
  let s=up?[...ks].reverse():ks;
  p.chord(o,l,s,v,delay,up?-2:1)
 }
 return {...S,...instruments,tracks:instruments,pre,K:key,line,ch,print,marks,hit,bar:n=>pre+n*16}
}
export function vox(){return strip(0,146,14200,746,-2.4,.82,2910,.28,1.26,1.37,-18.5,2.81,6,77,1.35,2.3,100,30)}
// Nominal C major. The player transposes the entire band.
export const shapes={
 C:['--c','-g c e g','--c --g -e','-g c e'],
 C7g:['---g','-bb c e g','--g -c -g','-bb c e'],
 Cg:['---g','-g c e g','--g -c -g','-g c e'],
 Ce:['---e','-g c e g','--e --b -g','-g c e'],
 C9:['--c','-g c d g','--c --g -c','-g d e'],
 Fb:['---b','-a c f','--b -f -a','-a c f'],
 Gm:['---g','-bb d f g','--g -d -bb','-bb d f'],
 Bb:['---bb','-bb d f','--bb -f -bb','-bb d f'],
 Ab:['---ab','-ab c eb','--ab -eb -ab','-ab c eb'],
 D:['---d','-a d f#','--d --a -f#','-a d f#'],
 F:['---f','-a c e g','--f -c -a','-a c e'],
 F9:['---f','-a c f g','--f -c -f','-a c g'],
 G:['---g','-b d g','--g -d -g','-b d g'],
 Gs:['---g','-a c d g','--g -d -g','-a c g'],
 G6:['---g','-b d e g','--g -d -b','-b e g'],
 G7:['---g','-b d f g','--g -d -g','-b d f'],
 Gb:['---b','-b d g','--b -d -g','-b d g'],
 Em:['---e','-b d g','--e --b -g','-b d g'],
 Am:['---a','-a c e g','--a -e -a','c e g'],
 Dm:['---d','-a c f','--d --a -f','-a c f'],
 Dm9:['---d','-a c e f','--d --a -f','c e f'],
 E7:['---e','-b d e g#','--e --b -g#','-b d g#'],
 Egs:['---g#','-b d e g#','--g# -e -g#','-b d e'],
 A7:['---a','-a c# e g','--a -e -a','c# e g'],
 Fm6:['---f','-ab c d f','--f -c -ab','-ab c d'],
 Fm:['---f','-ab c f','--f -c -ab','-ab c f']
};
