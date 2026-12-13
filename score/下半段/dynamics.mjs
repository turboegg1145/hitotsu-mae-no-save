import {envelope} from '../rpp.mjs';
// Points relative to the bar where "to" lands. Three fader rides are correlated,
// but they reach the bottom in a different order.
export const rides={
 even:[[ -8,0,0,0],[8,0,0,0]],
 near:[[-6,0,0,0],[-4,-.39,-.22,-.47],[-2,-1.55,-.68,-1.67],[-1,-2.73,-1.51,-3.05],[-.39,-3.54,-2.08,-3.86],[.39,-3.91,-2.89,-4.39],[1.58,-4.08,-3.16,-4.21],[2.45,-3.54,-2.55,-3.76],[3.7,-1.73,-1.03,-2.05],[5.5,-.61,-.36,-.7],[7.61,0,0,0]],
 far:[[-6,0,0,0],[-4,-.74,-.42,-.93],[-2,-2.81,-1.8,-3.04],[-1.22,-4.48,-2.97,-4.87],[-.43,-6.77,-4.81,-7.24],[.28,-7.31,-5.92,-7.69],[1.6,-6.55,-5.26,-7.09],[2.7,-4.68,-3.61,-5.2],[4.32,-2.07,-1.51,-2.45],[6,-.6,-.41,-.79],[7.65,0,0,0]],
 trail:[[-4,0,0,0],[-2,-.52,-.29,-.78],[-.51,-2.71,-1.48,-2.92],[.46,-3.75,-2.87,-4.17],[2.1,-5.24,-4.42,-5.33],[3.43,-5.89,-5.02,-6.08],[3.93,-5.51,-4.67,-5.91],[5.76,-2.01,-1.41,-2.21],[7.39,0,0,0]]
};
export function dynamics(a,cues){
 if(!cues.length)return;
 const make=idx=>envelope('VOLENV2',[[0,0,0],...cues.flatMap(([bar,k])=>rides[k].map(p=>[a.bar(bar+p[0]),p[idx],0]))]);
 for(let p of a.parts)if(p.a.length)p.opts.envs=[make(['kit','box','gL','gR','mute','bit','rose'].includes(p.id)?3:1)];
 for(let [i,p] of a.extra.entries())if(p.items?.length)p.envs=[make(i<2?2:3)];
}
