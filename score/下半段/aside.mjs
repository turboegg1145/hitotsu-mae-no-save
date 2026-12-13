import {lines,page,singPage,marks,notes} from '../pages.mjs';
import {name,BPM,pitch,pitches} from '../ink.mjs';
import {words} from './acting.mjs';
import {sing} from '../phrase.mjs';
import {writeSong} from '../ustx.mjs';
import {harmony} from '../第三版/foot.mjs';
import {chorusWords,answer} from '../chorus.mjs';
import {get} from './form.mjs';
export function shadow(key){
 const base=words(key);
 let {seq,add}=lines();
 function follow(i,j,ps,shift=0,level=0,gen=5){
   const keys=pitches(ps);
   const a=base[i].ns.slice(j,j+keys.length);
   if(a.length!==keys.length)throw Error('count '+key+' '+ps);
   const ns=a.map((p,n)=>({
     t:p.t+shift,d:p.d-(n===a.length-1?.105:0),sy:p.sy,k:keys[n],
     weak:true,push:-5,gen,cut:-69,fall:n===a.length-1?-4.8:0,depth:15,vel:p.vel??119,level:(p.sy==='ん'?-9:0)+level
   }));
   add(0,'','',ns);
 }
 const plain={all:{weak:true,gen:5,depth:14,push:-8,cut:-65}};
 switch(key){
  case 'W6':
    follow(2,7,'-b c e c -g');
    follow(3,4,'c f');follow(3,10,'c e');
    follow(4,0,'-a d f e d d f');break;
  case 'S4':
    follow(0,0,'e c e c',.04,-1);
    follow(1,0,'f c f c f g e c -g',.023);
    follow(2,4,'f e d c -b e g');
    follow(3,7,'-b d -b -b -g',0,-2);break;
  case 'P1':
    const old=harmony(0);
    for(let [j,i]of [1,2,3].entries()){
      const ns=old[i].ns;
      for(let [idx,n]of ns.entries()){
        n.sy=base[i].ns.at(idx-ns.length).sy;
      }
      add(0,'','',ns);
    }
    break;
  case 'R2':
    follow(2,3,'c e e f e c',.031,-2);
    follow(4,4,'c c -b',.043,-3);
    break;
  case 'R6':
    follow(2,3,'c e e f e c',.031,-2);
    follow(4,4,'c c -b',.043,-3);break;
  case 'I2':case 'I1':
    follow(0,3,'e c -b',0,-3);follow(1,3,'e c -a',0,-4);break;
  case 'G2':case 'G3':
    follow(0,6,'-b c e f e c -b',.017);
    follow(1,6,'-b c e c -g',.022,-1);
    follow(2,6,'f d -ab d -ab',.023,-1);
    follow(3,0,'-a d f d d d c -b d');
    break;
  case 'U1':case 'U3':case 'U2':
    follow(0,0,key==='U3'?'-a c f':'e f a',0,-2);
    follow(1,0,'-a d f e d f',.02);break;
  case 'J0':case 'J1':{
    const shadows=answer();
    seq.push(shadows[0]);
    follow(1,9,'e e c -a');
    seq.push(shadows[2]);
    if(key==='J1')follow(3,4,'e d c d c -b -g');
    else follow(3,4,'f e d c e c -g');
    break;
  }
  case 'K0':case 'K2':{
    const shadows=answer();
    seq.push(...marks([shadows[4],shadows[5]],-8));
    follow(2,0,key==='K2'?'c c e f e e f g a g e':'c c e f e -b c e f e -b');
    follow(3,0,'c c d f e d c -b c e -b -g');
    break;
  }
  case 'D1':
    follow(0,4,'c f');follow(0,10,'c e');
    follow(1,0,'-a d f e d f e c -b c -b -g');
    break;
  case 'E4':
    follow(2,3,'f e c -b c e c -g',.024,-1);break;
  default:throw Error('Key '+key);
 }
 notes(marks(seq,1));
 return seq;
}
