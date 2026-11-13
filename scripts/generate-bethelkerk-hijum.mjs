import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Bethelkerk Hijum (S. Wierda Wzn, 1877; sinds 2014 woning): zaalkerk met dwarsvleugel achter het schip
// (wolfseinden), voorgevel met middenrisaliet die doorloopt tot een witte houten klokkenstoel met
// achtzijdige spits, plat aanbouwtje en het woonhuis met schilddak in hetzelfde BAG-pand.
// Gebouwstelsel: u langs de nok van het schip (46,8 graden RD, naar achteren), v naar het noordwesten.
const slug='bethelkerk-hijum',B=-.3,O=[180296,589424],deg=46.8,axis=[+Math.cos(deg*Math.PI/180).toFixed(5),+Math.sin(deg*Math.PI/180).toFixed(5)];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Maten (m boven maaiveld NAP +0,95) uit BAG-contour en AHN dsm_05m.
const NAVE={u0:-9.45,u1:-.2,v0:-5.98,v1:2.58,ridge:9.45,slope:.96};     // 44 graden, goot 5,35
const WING={u0:-.2,u1:6.8,v0:-7.6,v1:4.28,ridge:9.55,slope:1.2,hip:8.3,hipSlope:.84}; // 50 graden, wolfseinden
const nc=(NAVE.v0+NAVE.v1)/2,wc=(WING.u0+WING.u1)/2;
const nave=roofed(rect(NAVE.u0,NAVE.v0,NAVE.u1+.5,NAVE.v1),[[0,NAVE.slope,NAVE.ridge-NAVE.slope*nc],[0,-NAVE.slope,NAVE.ridge+NAVE.slope*nc]]);
const wing=roofed(rect(WING.u0,WING.v0,WING.u1,WING.v1),[[WING.slope,0,WING.ridge-WING.slope*wc],[-WING.slope,0,WING.ridge+WING.slope*wc],
  [0,WING.hipSlope,WING.hip-WING.hipSlope*WING.v0],[0,-WING.hipSlope,WING.hip+WING.hipSlope*WING.v1]]);
// Plat aanbouwtje achter de dwarsvleugel en platte strook langs het woonhuis (AHN +3,85).
const annex=prism([[6.7,-7.6],[8.7,-7.6],[8.62,-4.68],[9.94,-4.61],[9.71,-2.77],[22.79,-1.76],[22.55,1.73],[8.04,.62],[8.08,0],[6.7,0]],B,3.85);
// Woonhuis achter de kerk: schilddak in eigen stelsel (BAG-gevel 4,4 graden gedraaid), nok +7,0, goten +4,35.
const H={s0:8.06,s1:22.59,t0:-1.0,t1:4.3,ridge:7.0,slope:1.0},ht=(H.t0+H.t1)/2;
const house=roofed(rect(H.s0,H.t0,H.s1,H.t1),[[0,H.slope,H.ridge-H.slope*ht],[0,-H.slope,H.ridge+H.slope*ht],
  [H.slope,0,H.ridge-H.slope*(H.s0+2.65)],[-H.slope,0,H.ridge+H.slope*(H.s1-2.65)]]).rotate([0,0,4.4]);
// Middenrisaliet (2,2 m breed, 1,05 m voor de gevel) als schacht tot +9,9, klokkenstoel en achtzijdige spits.
const RV0=-2.8,RV1=-.6,rv=(RV0+RV1)/2,RU0=-10.49,RU1=-8.29,ru=(RU0+RU1)/2;
const shaft=prism(rect(RU0,RV0,RU1,RV1),B,9.9);
const belfry=prism(rect(ru-.95,rv-.95,ru+.95,rv+.95),9.8,12.6);
const oct=(c,r,z)=>Array.from({length:8},(_,i)=>{const a=(i+.5)*Math.PI/4;return [c[0]+r*Math.cos(a),c[1]+r*Math.sin(a),z]});
const spire=hull([...oct([ru,rv],.98,12.5),[ru,rv,17.25]]);
const belfryCap=hull([[ru-.95,rv-.95,12.5],[ru+.95,rv-.95,12.5],[ru+.95,rv+.95,12.5],[ru-.95,rv+.95,12.5],...oct([ru,rv],.9,12.95)]);
// Diagonale steunberen op de hoeken van voorgevel en risaliet, met piramidekap.
const buttress=(u,v,top,s=.9)=>{const r=s/Math.SQRT2,sq=[[u-r,v],[u,v-r],[u+r,v],[u,v+r]];return union([prism(sq,B,top),hull([...sq.map(([a,b])=>[a,b,top-.01]),[u,v,top+r]])])};
const buttresses=[buttress(NAVE.u0,NAVE.v0,5.6),buttress(NAVE.u0,NAVE.v1,5.6),buttress(RU0,RV0,6.2),buttress(RU0,RV1,6.2)];
let solid=union([nave,wing,annex,house,shaft,belfry,belfryCap,spire,...buttresses]);
// Vensters en deur als blinde nissen (spitse of ronde top).
const niche=(x,y,w,z0,z1,angle=0,depth=.5)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);return hull(p).rotate([0,0,angle]).translate([x,y,0])};
const cuts=[];
for(const u of [-2.2,-4.8])cuts.push(niche(u,NAVE.v0-.1,1.0,1.8,4.6),niche(u,NAVE.v1-.4,1.0,1.8,4.6));
cuts.push(niche(-7.3,NAVE.v0-.1,1.0,2.0,3.2),niche(-7.3,NAVE.v1-.4,1.0,2.0,3.2));
cuts.push(niche(wc,WING.v0-.1,1.4,1.3,7.2),niche(wc,WING.v1+.1,1.4,1.3,7.2,180));
for(const v of [-4.4,1.0])cuts.push(niche(NAVE.u0-.1,v,1.0,1.6,5.8,-90));
cuts.push(niche(RU0-.1,rv,1.2,.05,2.6,-90),niche(RU0-.1,rv,1.1,4.2,6.6,-90));
cuts.push(hull(oct([rv,3.4],.45,0).flatMap(([v,z])=>[[RU0-.1,v,z],[RU0+.3,v,z]])));
for(const [x,y,ang] of [[ru,rv-.95-.1,0],[ru,rv+.95+.1,180],[ru-.95-.1,rv,-90],[ru+.95+.1,rv,90]])cuts.push(niche(x,y,.9,10.3,12.2,ang,.4));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Bethelkerk Hijum',origin:O,xAxis:axis,groundOffsetMetres:-.3,replacesBuildings:['NL.IMBAG.Pand.0081100000003653'],
  description:'Voormalige gereformeerde kerk (1877) met dwarsvleugel, middenrisaliet met klokkenstoel en spits, en het woonhuis uit hetzelfde BAG-pand; X langs de nok van het schip naar achteren (noordoost).',
  realWorld:{groundNapM:.95,naveRidgeNapM:10.4,wingRidgeNapM:10.5,eavesNapM:6.3,spireTopNapM:18.2,houseRidgeNapM:7.95,navePlanM:[9.25,8.56],wingPlanM:[7.0,11.88]},
  sources:['https://www.reliwiki.nl/index.php/Hijum,_Lege_Hearewei_7_-_Bethel_(1877_-_2014)','https://commons.wikimedia.org/wiki/File:2022_Hijum,_(eardere)_grifformearde_tsjerke_Bethel_mei_de_pastorij.jpg','https://commons.wikimedia.org/wiki/File:2022_Hijum,_(eardere)_grifformearde_tsjerke_Bethel.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0081100000003653','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
