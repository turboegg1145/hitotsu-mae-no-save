// Note-level articulations for the Japanese VCV bank.
export function sing({idx,i,n,note,ms,dy,linked,last,pt,press,sweep,vib,next}){
 let final=!next||next.t-n.t-n.d>.008;
 let hard=n.hard??false,weak=n.weak??false,high=n.k>=72;
 let jump=linked?Math.abs(dy):0;
 let push=n.push??(weak?-25:hard?30:10);
 let glide=n.glide??(linked?Math.min(55,26+jump*4):42);
 let fall=n.fall??(final?ms>420?-10:-5.5:0);
 let peak=n.peak??(weak?-.8:linked?dy===0?-.9:dy>0?-1.25:1.7:2.6);
 pt(-Math.round(glide*.93),linked?dy*10:n.in??(hard?-29:-17));
 pt(Math.min(ms*.27,glide),peak,'o');
 if(ms>=164)pt(.38*ms,weak?-1.65:.12);
 if(ms>300)pt(.68*ms,-.66);
 pt(ms*(final?.97:.78),fall);
 press('vel',n.vel??(weak?108:/^[さしすせそたちつてとかきくけこはひふへほ]$/.test(n.sy)?126:115));
 press('vol',n.vol??(hard?112:weak?96:102));
 if(n.clr!=null)press('clr',n.clr);
 let cut=n.cut??(ms>380?-58:-37);
 sweep('dyn',[0,n.level??0],[.19,(n.level??0)+(hard?6:2)],[.64,n.level??0],[.96,(n.level??0)+(final?cut:-4)]);
 sweep('tenc',[0,push],[.6,push-4],[1,push-(final?25:0)]);
 sweep('brec',[0,weak?17:-2],[.65,weak?17:-5],[.98,final?24:0]);
 sweep('genc',[0,n.gen??(-3+(high?4:0))],[1,n.gen??-2]);
 if(ms>385&&!n.straight)Object.assign(vib,{length:Math.min(65,100-18500/ms),period:n.period??173,depth:n.depth??(weak?18:26),in:30,out:40});
}
