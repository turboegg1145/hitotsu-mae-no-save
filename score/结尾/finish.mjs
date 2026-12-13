import {fileURLToPath} from 'node:url';
import path from 'node:path';
import {onward,first} from './session.mjs';
import {beat} from './line.mjs';
import {round} from './route.mjs';
import {bridge} from './crossing.mjs';
import {lastWord,sidewalk} from './leave.mjs';
import {evening} from './evening.mjs';
export const total=148, tail=1.89;
export const choice={code:'L3',bank:'Last',gain:-2.76,version:1};
export function song(){
 const a=onward();
 const {code,version,gain,bank}=choice;
 round(a,first,1);
 bridge(a,first+8,6,4);
 lastWord(a,140,code,6,gain,bank);
 sidewalk(a,143,6);
 evening(a,first,version);
 for(const [n,label] of [[124,'ふたりで'],[128,'交代'],[132,'街角の先'],[136,'並んで'],[139.625,'ひとつ前の'],[140.87,'↓'],[141.625,'ひとつ下'],[143.375,'保存'],[144,'帰り道'],[147,'三歩']])a.mark(n,label);
 return a;
}
