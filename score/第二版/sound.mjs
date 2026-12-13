import {steps} from '../band.mjs';
import {lyric} from './path.mjs';
import {js} from '../midi.mjs';
import {patch,strip,vox,V,wave} from './path.mjs';
export function clothes(a,extra,s){
 if(!s)return;
 const {bar,tracks:tr,orb,key,bit,buzz,chip,rose,pad,hit,ep,box,kit,gR,gL,mute,sub,finger,roll,song}=a;
 function modify(id,from,to,fn){
    let p=tr[id];
    if(p)for(let n of p.a){
      if(n[0]>=bar(from)-.09&&n[0]<bar(to)-.11)fn(n,(n[0]-bar(0))/16);
    }
 }
 function vel(id,from,to,d){modify(id,from,to,n=>n[3]=Math.round(n[3]*d))}
 for(let [id,d] of Object.entries({gR:.67,gL:.83,mute:.81,rose:.88,bit:.91,buzz:.92}))vel(id,4,8,d);
 modify('orb',0,8,(n,b)=>{n[1]*=b<4?1.024:.978;n[3]-=b<4?1:3});
 vel('orb',30,30.75,.92);
 vel('orb',30.75,31.2,.71);
 vel('rose',30,31.32,.86);
 vel('pluck',30,31.25,.001+0.5);
 vel('chip',26,30,.86);
 vel('mute',8,26,.89);
 if(s>=2)climb(a,extra,s>=4?2:s,modify,vel,s);
}

// A/B for the first 8 bars and the dry verse. Leave the chorus on its own buses.
function climb(a,extra,s,modify,vel,pass){
 const {bar,tracks:tr,orb,key,bit,buzz,chip,pluck,rose,pad,hit,ep,box,kit,gR,gL,mute,sub,finger,roll,song,K,ch}=a;
 function remove(p,from,to,ifnote=()=>true){
   for(let i=p.a.length-1;i>=0;i--){
    const x=p.a[i][0];
    if(x>=bar(from)-.085&&x<bar(to)-.08&&ifnote(p.a[i],x-bar(from)))p.a.splice(i,1)
   }
 }
 // Leave the offbeats mostly to the electric piano. A single upstroke at the end of each bar.
 remove(gR,4,7);
 remove(mute,4,7,(_,x)=>x%16<12);
 remove(kit,4,5,n=>[55,57].includes(n[2]));
 remove(bit,4,7,(n,x)=>Math.round(x)%4!==0);
 remove(rose,4,7,(n,x)=>Math.round(x)%4===0&&x%16<8);
 if(s===3) {
   remove(mute,0,24); remove(gL,7,8);
   remove(kit,0,8,n=>[42,46,49].includes(n[2])&&n[3]<87);
   vel('box',.24,8,.94);
   orb.type=patch('Glass',3,-12.26,3.15,191,43,73,5570,1.64,.361,9,11,6.3,2,0,39);
 }else{
   orb.type=patch('Glass',4,-12.97,3.3,223,47,86,5240,1.67,.272,8,7.2,6,2,0,34);
 }
 // Give the "up" in the second phrase a little weight. Pitch motion only on the held notes.
 orb.room=-10.93;
 orb.fx[1]=patch('Wings',.44,5490,1.23,2,21,1540,1.16);
 orb.fx.push(strip(0,172,11000,1360,-1.4,1.3,3840,-.97,.84,0,-18,1.24,14,50,.58,.7,114));
 vel('buzz',4,7,1.01);
 vel('box',4,8,.91);
 modify('kit',4,8,n=>{if(n[2]===38&&n[3]>99)n[3]=94});
 for(let b=4;b<=6;b++){
    const chord=['F','Ce','Dm'][b-4],t=bar(b),{mid,left,right}=ch(chord);
    if(s===2){ // double the climb lightly, so the second pair sounds a little wider
     hit(pad,t+.18,12.98,mid.slice(0,3),73,false,.065);
     hit(ep,t+12.08,1.91,mid.slice(1,3),79,true,.036);
    }
    if(s===3){
     hit(ep,t+12.05,1.94,mid.slice(0,3),72,true,.04);
     hit(ep,t+14.09,1.56,mid.slice(0,2),73,true,.035);
    }
 }
 for(let b of [8,10,16,18]){
    const t=bar(b);
    if(b===8)continue;
    if(s===2){
     song(t,'e g e g C',[[0,1.26,70],[2,1.05,65],[4,1.53,72],[6,.93,67],[8,2.6,79]],1,80,rose)
    }else if(s===3)roll(t,'g g C',[.07,4.08,8.03],77,rose,1);
 }
 // Accent the gap left after "castle" instead of playing behind both directions.
 for(let b of [12,13]){
  const x=bar(b);
  remove(chip,b,b+1);
  if(s===2){
    a.box.n(x+8,.41,35,79);
    a.pluck.n(x+8.02,1.61,K+(b===12?81:79),86)
  }
 }
 if(s===2){
   for(let b of [14,21]){
     if(b===21)continue;
     // answering two notes start in the same place as the little click.
     chip.n(bar(b)+6.04,1.08,K+77,75);
   }
 }
 // Enlarge the playback image with two discrete keyboard parts.
 ep.pan=.385;
 mute.pan=-.54;
 ep.room=-13.5;
 rose.pan=.48;rose.room=-10.79;
 for(let i of [1,3,9,11])for(let n of rose.a)if(n[0]>bar(8+i)+12&&n[0]<bar(9+i))n[3]+=2;
 for(let b of [12,13,14,16,17,18,19,20,22]){
   let o=bar(b),q=['F','Ce','Dm','G','C','Gb','Am','Cg','F','Fm6','Dm'][b-12], notes=ch(q).mid;
   if(s===3&&q==='Cg')q='Em',notes=ch(q).mid;
   const chord=notes.slice(0,3);
   hit(pad,o+.12,b===14?11.42:b===20?13.76:14.98,chord,(b>14?62:55),false,.042);
 }
 // The two knocks and the tiny skip just before the answer remain audible on a phone.
 if(s===2){
  for(let b of [26,28]){
   for(let u of [0,6])box.n(bar(b)+u+.07,.37,35,82);
   remove(rose,b,b+1);
   roll(bar(b),'g e g e',[0,2.11,6,8.04],75,rose,1)
  }
  remove(pluck,30,31);
  modify('orb',30,31.4,(n,b)=>{if(b>=30.75)n[1]*=.84});
  modify('rose',30,31.4,(n,b)=>{if(b>=30.75)n[3]-=7});
 }
 const lead=extra[0];
 const first=lead.items.splice(0,lead.items.length-1);
 const track={...lead,name:'重音テト • 街角',color:0xdc566a,items:first,level:-3.16,
    fx:[strip(0,134,14700,762,-2.31,.83,1246,-1.23,1.42,.95,-18.2,2.6,7.9,74,1.29,2.12,100,26),js('Migimimi/Silk.jsfx',[2800,-33,1.54,5930,-38,1.33,.36]),patch('Wings',.51,4760,.9,3,16,1820,.86)],room:-11.68};
 extra.unshift(track);
 if(pass>=4)backstep(a,extra,pass,modify,vel,remove);
}

// The three steps are a musical tag. Each return occupies space first left by a cadence.
function backstep(a,extra,pass,modify,vel,remove){
 const {bar,orb,key,bit,chip,pluck,rose,pad,ep,box,kit,gR,gL,mute,sub,finger,roll,song,K,ch,hit}=a;
 const slit=pass===4||pass===6||pass>=8;
 // Individual muted guitar upstrokes were masking the short answers.
 remove(mute,0,8);
 remove(gL,0,8);
 if(!slit||pass>=6)remove(mute,8,26);
 remove(kit,3,4,(n,x)=>x>=9.5&&[38,41,45].includes(n[2]));
 if(!slit){
   orb.type=patch('Glass',3,-12.18,3.14,213,49,68,5400,1.49,.329,10,10.4,6.35,2,0,39);
   vel('box',0,8,.91);
 }
 for(let b of (slit||pass>=6?[3,11,19]:[3,19])){
   let t=bar(b);
   for(let p of [bit,rose,box,kit,key,mute,chip])remove(p,b,b+1,(n,x)=>x>=9.93&&(p!==kit||![42,46].includes(n[2])));
   for(let p of [sub,finger]){
     remove(p,b,b+1,(n,x)=>x>=11.61);
     modify(p.id,b,b+1,(n,r)=>{if(n[0]>t+7.85)n[1]=b===3?3.95:3.87})
   }
   if(pass>=6){
     let start=slit?10.05:9.64;
     for(let p of [kit,ep,pad,bit,a.buzz,key,box,orb,rose,mute,chip,sub,finger]){
       remove(p,b,b+1,(n,x)=>x>9.64);
       modify(p.id,b,b+1,(n,r)=>{
         if(n[0]+n[1]>=t+9.61)n[1]=Math.max(.21,t+9.49-n[0])
       });
     }
     steps(a,t+start,false,slit?2/2.52:1,b===3?1.12:1.05);
     for(let j of [0,1,2]){
        let u=t+start+j*(slit?2:2.52);
        rose.n(u+.06,.9,K+(j===2?84:79),(slit?83:79)+2*j);
     }
     if(!slit&&b===11){
       sub.n(t+12.06,1.77,K+31,77);
       box.n(t+12.12,.52,36,73);
     }
     continue;
   }
   steps(a,t+10.04,false,1,slit?(b===3?1.06:.91):.94);
   if(b===3&&slit)kit.n(t+15.06,.33,38,87);
   if(b===3&&!slit)box.n(t+14,.6,38,70);
 }
 if(!slit){
   remove(rose,8,20,(n,x)=>x%16<10);
   remove(kit,0,8,n=>n[2]===49||n[2]===55);
   modify('bit',4,8,n=>n[3]=Math.min(105,Math.round(n[3]*1.13)));
   modify('kit',0,8,n=>{if([42,46].includes(n[2]))n[3]=Math.round(n[3]*.9)});
   for(let b of [4,5,6]){
     let t=bar(b),c=ch(['F','Ce','Dm'][b-4]);
     for(let [i,k] of [0,2,1,2].entries()){
       let u=2+4*i;
       pluck.n(t+u+.07,1.13,c.mid[k]+12,73+i*2)
     }
   }
 }
 // Variation between the two answers. Some rests stay empty.
 const dirs=[[4.21,1.8,0],[6.68,3.92,-1.45],[11.43,2.86,0],[14.4,3.09,.49],[20.01,2.96,1.08],[26.67,2.05,-1.63],[29.69,2.02,-.04]];
 const clips=dirs.flatMap(([start,d,db],i)=>{
    if(pass<6&&!slit&&[1,2,3,5].includes(i))return [];
    if(pass>=6&&!slit&&[0,5].includes(i))return [];
    return [wave(V(pass>=10?'S2':'S1'),'余韻 '+(i+1),bar(8)*a.T-4*a.T+start+.011,d,start,db,.031,.032)];
 });
 extra.push({name:'重音テト • 片隅',color:0xb36392,pan:slit?-.28:-.37,level:slit?-16.91:-17.6,fx:[strip(0,221,10320,643,-2.1,.88,2710,-2,1.04,-.8,-20,2.45,6.1,77,1,1.37,100,23)],items:clips,room:-13.2});
 // Softer pan of the pre-echo, whose length is cued twice before the lead carries it.
 modify('orb',30,31.5,(n,b)=>{if(b>=30.749){n[3]-=3;n[1]+=.39}});
 if(pass>=6){finishPass(a,extra,pass,modify,vel,remove);return}
 if(!slit){
  modify('rose',30,31.4,n=>{n[3]-=6});
  for(let u of [0,6,12]){
   sub.n(bar(30)+u+1.93,.75, ch('G').bass+12,65);
  }
 }
}

function finishPass(a,extra,pass,modify,vel,remove){
 const {bar,parts,tracks:tr,orb,key,bit,chip,pluck,rose,pad,ep,box,kit,gR,gL,mute,sub,finger,roll,song,K,ch,hit}=a;
 const slow=pass===6||pass>=8;
 // Scored rests for directions, the 5th and 6th bars of the verse.
 for(let b of [12,13]){
   if(slow){
     remove(kit,b+.495,b+.621,n=>n[2]===36);
   }
 }
 if(!slow){
   remove(kit,1,7.9,n=>n[2]===46);
   vel('box',4,7,1.04);
 }
 // Soft attacks across the stereo field. The four pitches are never re-harmonised here.
 const dub=a.part('20 Echo',patch('Glass',5,-15.9,6.6,479,3,220,7380,1.26,.42,10.3,3.35,6.4,2,0,36),slow?-3.08:-4.16,-.55,0x53b0a4,[strip(0,245,12200,460,-1.45,1,3113,-2.16,1,.79,-21,1.64,12,91,.43,.5,125)]);
 dub.id='dub';dub.room=-9;
 for(let [b,ps] of [[0,'g g C'],[2,'g g C'],[8,'g g C'],[10,'g g C'],[16,'g g C'],[18,'g g C']]){
    let t=bar(b);
    song(t+.021,ps,[[0,1.86,b===0?93:80],[4,1.78,b===0?89:76],[8,3.3,b===0?101:86]],b<4?1:0,80,dub);
 }
 for(let b of [4,6,26,28]){
    let t=bar(b),p=b===4?'e g e g C':b===6?'f a f a C':'g e g e';
    if(b<8)song(t+.043,p,[[0,1.76,85],[2,1.34,78],[4,1.72,84],[6,1.12,75],[8,2.715,91]],1,80,dub);
    else song(t+.05,p,[[0,1.06,76],[2.02,1.71,71],[6,1.03,75],[8,1.68,71]],0,74,dub);
 }
 if(slow){
  for(let b of [1,5,9,17]){
    let t=bar(b);
    song(t+.045,b===1||b===9||b===17?'d g':'e g',[[12.12,1.48,83],[14.03,1.32,86]],1,80,dub);
  }
 }
 if(pass>=8){
    for(let p of [bit,pluck,rose,box]){
      // The last, high step belongs to the next bar this time.
      modify(p.id,19.85,20,(n,b)=>{
         n[0]+=2;
         n[1]*=1.29;
         n[3]=Math.round(n[3]*(pass===8||pass>=10?.69:.54));
      });
    }
    // The lead answers by itself on the next two beats.
    if(pass===9){
      remove(bit,20,20.2);
      remove(rose,20,20.2);
    }
    remove(box,19.85,20.09,n=>n[2]===37);
    // Keep the edge of a low note only, to ease the step into "heart".
    modify('ep',22,24,n=>{n[3]=Math.round(n[3]*.965)});
    modify('sub',22,24,n=>{n[1]*=.957});
    // This is the only place the two opposing walls meet under the word "north".
    for(let n of dub.a)if(n[0]>bar(4)&&n[0]<bar(8))n[3]-=3;
    for(let item of extra)if(item.name.includes('片隅'))item.level=-17.72;
    if(pass>=9) {
      // Last little reply is left to the two singers. The bleep enters on the next phrase.
      remove(chip,29.64,30);
      remove(dub,26,31);
      modify('rose',26,29.91,n=>{n[3]-=6});
      modify('orb',30,31.23,n=>{n[3]-=4});
    }
 }
 // Keep a single warm halo around the lead instead of widening the dry vocal.
 let tracks=parts.filter(p=>p.a.length);
 const pick=(p,gain)=>[tracks.indexOf(p),gain];
 const recv=[pick(orb,-14.5),pick(dub,-16.31),pick(rose,-18.91),[tracks.length,-17.83]];
 extra.push({name:'余白',color:0x5698bd,receive:recv,room:null,fx:[js('Migimimi/Halo.jsfx',[1.33,31,4700,356,slow?43:28,3,12,44,-.7]),strip(0,307,6240,831,-2.41,.93,2270,-1.4,.8,0,-23,1.32,17,49,.61,0,135)]});
}
