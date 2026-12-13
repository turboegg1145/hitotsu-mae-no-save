import {head,shade} from './concert.mjs';
import {turnaround,still,firstStep} from './second.mjs';
import {greetLead} from './flow.mjs';
import {dynamics} from './dynamics.mjs';
import {inTheBag,choose} from './bag.mjs';
import {lastRefrain,showTheWay,together,keep} from './last.mjs';
import {get,root,q,layout} from './form.mjs';
import {fileURLToPath} from 'node:url';
import fs from 'node:fs';
import path from 'node:path';
export const chart=[[52,'W6','右、右'],[60,'S4','一歩'],[68,'P1','五文字、もう一度'],[76,'R2','ありがとう'],[84,'I2','かばんの中'],[92,'G3','白い矢印'],[100,'U3','またね'],[104,'J1','待って'],[112,'K2','二歩と一歩'],[120,'D1','ご案内'],[128,'E4','ひとつ下']];
export function complete(rev=1){
 const a=head();
 const {bar}=a;
 turnaround(a,48,1);still(a,52,'W6',0);firstStep(a,60,'S4',3);
 for(let [i,key]of ['声が届かない','つま先'].entries()){
    a.mic(52+8*i,'shade'+i,4,[-.32,-.14][i],{dir:'Hwalk',caption:key,offset:i*160+12,start:-3.5,end:126,delay:.009});
 }
 for(let n of a.ep.a)if(n[0]>=bar(61)&&n[0]<bar(61)+.5&&n[2]===a.K+59)n[2]++;
 greetLead(a,76,'R2',1,true);
 inTheBag(a,84,'I2',0);choose(a,92,'G3','U3',0);
 lastRefrain(a,104,'J1','K2',1);showTheWay(a,120,2);together(a,124,1);keep(a,128,'E4',0);
 for(let [n,k]of [[48,'もう一度　右、右'],[52,'「上」は？'],[56,'道案内'],[60,'つま先'],[63.875,'一歩'],[67.875,'そのままでいて'],[72,'最初に'],[75.625,'ありがとう'],[80,'かばん'],[84,'バラとやくそう'],[88,'白い矢印'],[92,'行ったり来たり'],[96,'今度は'],[98,'やくそう'],[100,'くるり'],[104,'待って'],[108,'歩けるんだよ'],[111.625,'ひとつ前のセーブ'],[116,'二歩と一歩'],[120,'ご案内'],[124,'ふたり'],[128,'上書きしますか？'],[130.625,'ひとつ下'],[133,'保存']])a.mark(n,k);
 a.solo.gain-=3.87;
 a.adjust('gR gL',88,92,.931);
 a.adjust('gR gL',124,128,.956);
 dynamics(a,[[76,'far']]);
 return a;
}
export const total=134;
