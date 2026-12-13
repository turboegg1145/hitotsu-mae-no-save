import fs from 'node:fs';
import {L} from './ways.mjs';
import {lines,notes,marks} from '../pages.mjs';
export const {seed,takes}=JSON.parse(fs.readFileSync(new URL('./pool.json',import.meta.url)));
import {mix,shape} from './unwritten.mjs';mix(takes,L);shape(takes);
export function verse(key){
 const {seq,add}=lines();let x=takes[key];
 for(const {w,grid,end,ps,u} of x.ss)add(u,...L[w],ps,grid,end);
 notes(marks(seq,1));return seq;
}
