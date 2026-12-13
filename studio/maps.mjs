// Take only the articulations actually played. Use the original velocity and
// round-robin maps in a smaller, GUI-independent sfizz programme.
import fs from 'node:fs';
const root=process.env.INSTRUMENTS_DIR||'.runtime/Instruments',lib='BlackAndGreen',p=root+'/Session';
fs.mkdirSync(p,{recursive:true});
for(let c of ['green','black'])for(let style of ['ord','stac']){
 if(c==='black'&&style==='stac')continue;
 const map=fs.readFileSync(root+'/'+lib+'/Programs/modules/maps_'+c+'/'+style+'.sfz','utf-8')
   .replaceAll('\r','').replaceAll('sample=../Samples/','sample=../'+lib+'/Samples/').replace(/^lfo02_pitch_oncc.*$/gm,'');
 const body='// Brian Wood & Karoryfer Lecolds, Black and Green Guitars, CC0\n<global>\nampeg_attack=0.0015\nampeg_release='+(style==='ord'?'.138':'.064')+'\nbend_up=200 bend_down=-200 bend_smooth=12\nvolume='+(c==='green'?1:0)+'\n<group>\n'+map;
 fs.writeFileSync(p+'/'+c+'_'+style+'.sfz',body);
}
// The exposed green guitar also uses a second player's hammer-on articulation,
// plus recordings of the muted string at note-off. CC20 changes the attack.
const readMap=part=>fs.readFileSync(root+'/'+lib+'/Programs/modules/maps_green/'+part+'.sfz','utf8')
  .replaceAll('\r','').replaceAll('sample=../Samples/','sample=../'+lib+'/Samples/')
  .replace(/^(lfo02_pitch_oncc.*|bend_up=.*|bend_down=.*)$/gm,'');
fs.writeFileSync(p+'/green_solo.sfz',[
  '// Gretsch Anniversary. Black and Green Guitars, Brian Wood, CC0.',
  '<global> ampeg_attack=.0015 ampeg_release=.122 bend_up=200 bend_down=-200 bend_smooth=6',
  '<group> hicc20=63 volume=1',readMap('ord'),
  '<group> locc20=64 volume=6.2',readMap('hammer'),
  '<group> trigger=release ampeg_attack=.009 volume=-14',readMap('rel_tp')
].join('\n'));
