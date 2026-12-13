export function lilt(a,extra,from,to,pass){
 if(pass===0)return;
 const {box,kit,ep,key,pluck,bass,bit,sub,finger,gL,gR,chip,rose,pad,bar}=a;
 const start=bar(from),end=bar(to);
 for(let [id,p] of Object.entries(a.tracks)) for(let n of p.a){
  const [t,d,k,v]=n;
  if(t<start-2.51||t>=end-.11)continue;
  const loc=(t-start)/16, early=loc<4, fulcrum=loc>5.85;
  const hard=loc>6.96;
  if(id==='kit'&&k===38||id==='box'&&[38,39].includes(k))n[3]=Math.round(v*(early?.89:fulcrum?.963:.94));
  if(id==='kit'&&k>=42&&k<47)n[3]=Math.round(v*.95);
  if(id==='sub'||id==='finger')n[3]=Math.round(v*(early?.966:fulcrum?1:.98));
  if(['key','ep'].includes(id))n[3]=Math.round(v*(early?.93:.975));
  if(id==='gR')n[3]=Math.round(v*.914);
  if(id==='gL')n[3]=Math.round(v*.91);
  if(['chip','rose','bit'].includes(id)&&early)n[3]=Math.round(v*.929);
 }
}
