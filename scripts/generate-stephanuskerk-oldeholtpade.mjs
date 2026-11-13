import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Stephanuskerk Oldeholtpade (Hoofdweg): laatgotische eenbeukige kerk uit 1545/1546 (BAG 1546) met steunberen en een
// driezijdig gesloten koor onder een leien zadeldak dat boven het koor in drie schilden afloopt. Tegen de westgevel de
// ongelede toren van 1608 (Wikipedia: circa 37 m) met een smalle uitbouw aan de zuidkant tot onder de galmgaten, twee
// rondboogvormige galmgaten per zijde, een kroonlijst met omgang en een ingesnoerde achtzijdige naaldspits met bol.
// Kerk en toren zijn één BAG-pand: 0098100000016518.
// Stelsel: u oost langs de nok (RD +1,77°, kleinste-kwadratenlijn door beide BAG-langsgevels tussen de steunberen),
// v noord; u = 0 / v = 0 op RD 199710,733 / 545529,406 (midden van de westgevel van de toren, op de as van het schip);
// z boven maaiveld NAP +3,10 m (AHN-DTM 3,0..3,3 rond schip en koor, 2,9 voor de toren).
const slug='stephanuskerk-oldeholtpade',B=-.3,NAP=3.1,O=[199710.733,545529.406],axis=[.999523,.03089];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};

// Schip: BAG-langsgevels op v -4,27 / +4,27 (tussen de steunberen), van de toren (u 6,0) tot het koor (u 29,15).
// Zadeldak 55,4° (AHN-DSM 1,45 per m aan beide kanten, 3D BAG 1,47 / 1,40) met de nok op NAP +15,3 op v 0 (AHN: lijnen
// door beide dakvlakken snijden op 15,29; 3D BAG 15,2); goot aan de muur NAP +9,11 (3D BAG h_dak_min 9,09).
const VS=-4.27,VN=4.27,U0=6.0,UC=29.15,UE=31.42,VE=1.72,S=1.45,RN=15.3-NAP,E=RN-S*VN;
// Driezijdig koor: schuine zijden van (29,15, ±4,27) naar (31,42, ±1,72) en een oostzijde op u 31,42 (BAG). De drie
// schilden lopen van hun goot naar het nokeinde op u 28,6 (3D BAG: oostschild 64°, schuine schilden 62°).
const RU=28.6,outline=[[U0,VS],[UC,VS],[UE,-VE],[UE,VE],[UC,VN],[U0,VN]];
const facet=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[t[1],-t[0]],
  d=-((RU-a[0])*n[0]+(0-a[1])*n[1]),s=(RN-E)/d;return [-s*n[0],-s*n[1],E+s*(a[0]*n[0]+a[1]*n[1])]};
const planes=[[0,S,RN],[0,-S,RN],facet([UC,VS],[UE,-VE]),facet([UE,-VE],[UE,VE]),facet([UE,VE],[UC,VN])];
const nave=roofed(outline,planes);
// Westgevel van het schip naast de toren: gemetselde gevelrand 0,3 m boven de dakvlakken (foto's 1965 en 2023).
const gable=roofed(rect(5.9,VS,6.4,VN),[[0,S,RN+.3],[0,-S,RN+.3]]);
// Houten bakgoot op klossen rondom schip en koor: kraag van 45° tot 0,3 m buiten de muur.
const gutter=(a,b,e0,e1)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]),t=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[t[1],-t[0]],p=[];
  for(const s of [-e0,L+e1])for(const [d,z] of [[-.3,E-.95],[.3,E-.25],[.3,E+.05],[-.3,E+.3]])p.push([a[0]+t[0]*s+n[0]*d,a[1]+t[1]*s+n[1]*d,z]);return hull(p)};
const gutters=[];for(let k=0;k<5;k++)gutters.push(gutter(outline[k],outline[k+1],k===0?0:.35,k===4?0:.35));

// Steunberen (BAG, 0,6..0,7 m breed): zes per langsgevel, diagonaal op de koorhoeken en op de noordwesthoek van het
// schip. Rechte schoot tot 1,0 m onder de goot, daarboven een waterlijst die naar de muur oploopt (foto's).
const buttress=(a,b,c,d)=>{const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],o=[(c[0]+d[0])/2,(c[1]+d[1])/2],L=Math.hypot(o[0]-m[0],o[1]-m[1]),
  r=[(o[0]-m[0])/L,(o[1]-m[1])/L],p=[];for(const q of [a,b])for(const z of [B,E-.2])p.push([q[0]-.4*r[0],q[1]-.4*r[1],z]);
  for(const q of [c,d])for(const z of [B,E-1.0])p.push([q[0],q[1],z]);return hull(p)};
const butts=[];
for(const [u0,u1] of [[8.83,9.56],[11.87,12.57],[14.85,15.51],[17.97,18.61],[21.13,21.81],[24.95,25.6]])butts.push(buttress([u0,VS],[u1,VS],[u0,VS-.6],[u1,VS-.6]));
for(const [u0,u1] of [[8.9,9.57],[11.98,12.6],[15.06,15.77],[18.16,18.87],[21.26,21.94],[24.94,25.59]])butts.push(buttress([u0,VN],[u1,VN],[u0,VN+.6],[u1,VN+.6]));
butts.push(buttress([28.99,-4.24],[29.52,-4.08],[29.13,-4.75],[29.67,-4.59]),buttress([31.26,-1.91],[31.4,-1.34],[31.84,-2.03],[31.96,-1.45]),
  buttress([31.43,1.49],[31.15,2.08],[31.99,1.74],[31.72,2.34]),buttress([29.24,4.05],[28.54,4.29],[29.51,4.61],[28.86,4.94]),
  buttress([6.5,4.3],[6.1,3.74],[5.98,4.83],[5.45,4.32]));

// Toren (BAG u 0..6,05, v -3,15..3,06): muren tot de kroonlijst op NAP +20,9 (AHN-DSM: vlakke rand 20,8..20,9 rondom),
// kroonlijst op een kraag van 45° 0,3 m buiten de muur (foto 1965 zuidzijde).
const TU0=0,TU1=6.05,TV0=-3.15,TV1=3.06,TC=20.9-NAP,CU=(TU0+TU1)/2,CV=(TV0+TV1)/2,HU=(TU1-TU0)/2,HV=(TV1-TV0)/2;
const sq=(du,dv,z)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[CU+a*du,CV+b*dv,z]);
const tower=prism(rect(TU0,TV0,TU1,TV1),B,TC-.6);
const cornice=hull([...sq(HU,HV,TC-.75),...sq(HU+.3,HV+.3,TC-.4),...sq(HU+.3,HV+.3,TC)]);
// Uitbouw aan de zuidkant (BAG u 1,93..4,24, 0,6 m uit de muur) tot 13,2 m, met een lessenaarskapje van 45° (foto's).
const PZ=13.2,annex=hull([[1.93,TV0+.3,B],[4.24,TV0+.3,B],[1.93,-3.79,B],[4.24,-3.79,B],[1.93,-3.79,PZ],[4.24,-3.79,PZ],[1.93,TV0+.3,PZ+.65],[4.24,TV0+.3,PZ+.65]]);
// Ingesnoerde spits: binnen de omgang (0,5 m) een vierkante voet die tot NAP +23,0 insnoert naar een achtkant van 3,5 m
// over de vlakken (AHN 22,3..23,5 op 1,5..2 m van het hart), daarboven de achtzijdige naald met een bol van 1,3 m rond
// NAP +35,7 (AHN 35,3..36,9 op 0,5 m van het hart, 38,1 op de mast met kruis en haan, te dun). De naald houdt onder de
// bol 0,84 m over de vlakken, zodat de export de top onder de bredere bol niet hoeft te verdikken (≥ 0,8 mm op 1:1000).
const oct=(rf,z)=>{const rc=rf/Math.cos(Math.PI/8);return Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4;return [CU+rc*Math.cos(a),CV+rc*Math.sin(a),z]})};
const SK=23.0-NAP,BZ=35.7-NAP,BR=.65;
const foot=hull([...sq(HU-.5,HV-.5,TC-.05),...oct(1.75,SK)]);
const needle=hull([...oct(1.75,SK-.05),...oct(.42,BZ-.3)]);
const knob=hull([...oct(BR,BZ),[CU,CV,BZ-.8],[CU,CV,BZ+BR]]);

let solid=union([nave,gable,...gutters,...butts,tower,cornice,annex,foot,needle,knob]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 hoogte, top van 50°.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.4,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const N=[0,1],Z=[0,-1],O_=[1,0],W=[-1,0],cuts=[];
// Langsgevels: zes rondboogvensters van 1,5 m (2,5..5,4 m) in de traveeën tussen de steunberen (foto's 1965 en 2023);
// in de westelijke travee aan de noordkant de ingang.
for(const u of [10.72,13.71,16.74,19.87,23.38,27.3])cuts.push(niche([u,VS],Z,1.5,2.5,5.4));
for(const u of [10.78,13.83,16.97,20.07,23.44,27.07])cuts.push(niche([u,VN],N,1.5,2.5,5.4));
cuts.push(niche([7.6,VN],N,1.1,0,2.4));
// Koor: groot rondboogvenster in de zuidoostzijde, dichtgezette spitsbogen in de oost- en noordoostzijde (foto's 1965).
const SE=[.7469,-.6649],NE=[.7469,.6649];
cuts.push(niche([30.285,-2.995],SE,1.8,2.4,5.4),niche([UE,0],O_,1.8,2.4,5.4),niche([30.285,2.995],NE,1.8,2.4,5.4));
// Toren: twee galmgaten per zijde (13,9..15,5 m), met de uitbouw eronder aan de zuidkant.
for(const s of [-.6,.6]){cuts.push(niche([CU+s,TV0],Z,.8,13.9,15.5),niche([CU+s,TV1],N,.8,13.9,15.5),niche([TU0,CV+s],W,.8,13.9,15.5),niche([TU1,CV+s],O_,.8,13.9,15.5))}
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de toren, beide langsgevels en het koor.
const gp=[[-.8,-2],[-.8,2],[3,3.9],[3,-4.6],[10.5,5.2],[17,5.2],[24,5.2],[10.5,-5.2],[17,-5.2],[24,-5.2],[32.5,0],[30.8,-3.6],[30.8,3.6]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Stephanuskerk Oldeholtpade',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0098100000016518'],description:'Laatgotische eenbeukige kerk met steunberen, rondboogvensters en een driezijdig koor onder een zadeldak met drie koorschilden, en een westtoren met zuidelijke uitbouw, galmgaten, kroonlijst en ingesnoerde achtzijdige naaldspits met bol; oorsprong midden voor de westgevel van de toren, X-as oost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:+(E+NAP).toFixed(2),ridgeNapM:15.3,towerCorniceNapM:20.9,spireWaistNapM:23.0,knobNapM:35.7,spireTopNapM:+(BZ+BR+NAP).toFixed(2),naveM:[23.15,8.54],lengthM:31.42,towerM:[6.05,6.21],built:1545,towerBuilt:1608,bagBuilt:1546},sources:['https://nl.wikipedia.org/wiki/Stephanuskerk_(Oldeholtpade)','https://commons.wikimedia.org/wiki/File:2023_Aldeholtpea,_Stefanustsjerke_(1).jpg','https://commons.wikimedia.org/wiki/File:Zuidgevel_-_Oldeholtpade_-_20172431_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Oostgevel_-_Oldeholtpade_-_20172430_-_RCE.jpg','https://www.openstreetmap.org/way/282424471','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0098100000016518','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
