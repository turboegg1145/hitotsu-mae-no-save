import fs from 'node:fs';
import path from 'node:path';
import {complete} from '../下半段/make.mjs';
import {wave} from '../midi.mjs';
import {beat,linespec} from './line.mjs';
export const work='build',first=124;
export function onward(){
 // Clear only the notes, pitch bends, takes and markers belonging to the old tag.
 const a=complete(1);
 const edge=a.bar(first)-.10;
 const take=(arr,keep)=>{const result=arr.filter(keep);arr.length=0;arr.push(...result)};
 for(const p of a.parts){
   take(p.a,n=>n[0]<edge);
   take(p.events,e=>e[0]<edge*240);
 }
 for(const t of a.extra)if(t.items)take(t.items,item=>+item.match(/POSITION (\S+)/)[1]<edge*beat);
 take(a.marks,e=>e[0]<edge);
 const save=a.save;
 a.save=(dir,...args)=>save(work,...args);
 return a
}
export function voice(a,bar,code,gain,bank='Last'){
 const src=path.join(work,bank);
 const off=16;
 const file=path.resolve(src+'/Teto_01.wav');
 const lead=10,tail=linespec[code][2]+3.6;
 a.extra[0].items.push(wave(file,'ひとつ前の、ひとつ下',(a.bar(bar)-lead)*beat,(lead+tail)*beat,(off-lead)*beat,gain,.028,.13));
}
export function dynamics(a,id,points){
 const slot=a[id]?.opts??(id==='main'?a.extra[0]:null);
 if(!slot||!slot.envs?.[0])throw Error('Missing track '+id);
 let f=slot.envs[0].split('\n');
 const last=f.pop();
 for(const [n,db] of points)f.push('  PT '+(a.bar(n)*beat).toFixed(9)+' '+(10**(db/20)).toFixed(9)+' 0');
 slot.envs[0]=[...f,last].join('\n');
}
