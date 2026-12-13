// Score is in sixteenths. The lower-case octave starts on middle C.
// A token "onset:kana pitch/length" can separate a consonant from a rest.
export const name='ひとつ前のセーブ',base=3,BPM=168,cache='takes';
const pc={c:0,d:2,e:4,f:5,g:7,a:9,b:11};
export function pitch(s){
 if(typeof s==='number')return s;
 let m=s.match(/^([+-]*)([cdefgabCDEFGAB])([#b]?)$/);
 if(!m)throw Error('Pitch '+s);
 let [,oct,a,b]=m;
 return 60+pc[a.toLowerCase()]+(a===a.toUpperCase()?12:0)+(b==='#'?1:b==='b'?-1:0)+[...oct].reduce((v,c)=>v+(c==='+'?12:-12),0);
}
export const pitches=s=>s.trim().split(/ +/).map(pitch);
export const shift=(p,x)=>p.map(n=>({...n,t:n.t+x}));
export function ln(t,sy,ps,ts,end=null){
 const lyrics=Array.isArray(sy)?sy:sy.includes(' ')?sy.trim().split(/ +/):[...sy],keys=Array.isArray(ps)?ps:ps.trim().split(/ +/);
 const times=(typeof ts==='string'?ts.split(' ').filter(x=>x!==''):ts).map(t=>String(t).split('/').map(Number));
 if(lyrics.length!==keys.length||times.length!==keys.length)throw Error('lengths '+[sy,lyrics.length,keys.length,times.length]);
 return keys.map((a,i)=>{
  const [u,d]=times[i],l=d??(times[i+1]?.[0]??end)-u;
  if(l<=0||!Number.isFinite(u+l)||i&&u<times[i-1][0])throw Error('duration '+[t,sy,ps,ts,end,i]);
  return {t:t+u,d:l,k:pitch(a),sy:lyrics[i]};
 });
}
export function check(notes){
 let tm=-1,prev;
 for(let n of notes){
  if(n.t<tm-1e-5)throw Error('Overlap '+JSON.stringify([prev,n]));
  if(n.d<.25||!n.sy||!Number.isFinite(n.t+n.d+n.k))throw Error('Invalid '+JSON.stringify(n));
  tm=n.t+n.d;prev=n;
 }
 return notes;
}
export function asVocal(notes,trans=base){
 return check(notes).map(n=>({...n,k:n.k+trans,t:n.t/4,d:n.d/4}));
}
