import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Pniël in Terwolde (gemeente Voorst, Gelderland), Wijkseweg 25: kapel van de Nederlands Hervormde Evangelisatie uit 1903,
// gemeentelijk monument, sinds midden jaren 2000 een woonhuis. Een zaaltje onder één zadeldak met een witgepleisterde
// topgevel aan de straat (rondvenster, twee rondboogvensters en een vooruitstekend ingangsportaal met een eigen frontonnetje,
// opschrift "PNIEL 1903"), bakstenen zijgevels met twee rondboogvensters, en achter het zaaltje een lagere, bredere aanbouw
// onder een scheef zadeldak (kort en steil naar het zuiden, lang en flauw naar het noorden) met een schoorsteen. In de hoek
// tussen zaaltje en aanbouw staat een houten berging. Alles samen is één BAG-pand (0285100000100590, bouwjaar 1903).
// Gebouwstelsel: u langs de zijgevels (11,74 graden in RD, de richting van de BAG-langsgevels en van beide nokken in het
// AHN en de 3D BAG), van de straatgevel (west) naar achteren; v 90 graden linksom (naar het noorden). De zuidwesthoek van het
// zaaltje, RD 204330,833 / 476027,677, ligt op u = 0, v = 0. De oorsprong ligt midden in het zaaltje (u = 5,035, v = 3,015).
// Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt op +5,67 tot +5,80 rondom; de modelnul ligt op +5,70.
const slug='pniel-terwolde',G0=5.70,B=G0-.3,UO=5.035,VO=3.015;
const C0=[204330.833,476027.677],A=Math.atan2(2.05,9.862),ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+UO*ax[0]+VO*nx[0]).toFixed(2),+(C0[1]+UO*ax[1]+VO*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
// Overstek langs de zijgevels (v = v0 en v = v1) van u0 tot u1: d m breed, onderkant onder 45 graden van E - drop aan de
// muur naar E - drop + d, afgesneden door de dakvlakken.
const eaves=(u0,u1,v0,v1,d,E0,E1,drop,roofs)=>union([
  trim(hull([...at(rect(u0,v0,u1,v0+.05),E0-drop),...at(rect(u0,v0-d,u1,v0),E0-drop+d),...at(rect(u0,v0-d,u1,v0+.05),E0+3)]),roofs),
  trim(hull([...at(rect(u0,v1-.05,u1,v1),E1-drop),...at(rect(u0,v1,u1,v1+d),E1-drop+d),...at(rect(u0,v1-.05,u1,v1+d),E1+3)]),roofs)]);

// Zaaltje (BAG): u = 0 tot 10,07, v = 0 tot 6,03. Zadeldak met helling 0,92 (42,6 graden; 3D BAG 0,907 en 0,926, AHN 0,9-0,95)
// tot de nok op NAP +12,78 (3D BAG 12,78, AHN 12,6-12,72) midden op v = 3,015; de goot ligt daarmee op +10,01 (3D BAG 9,97 en
// 10,07). Overstek 0,3 m langs beide zijgevels (gootlijst; AHN 10,2-10,6 op de muurlijn).
const NU1=10.07,NV1=6.03,VR=NV1/2,RN=12.78,KN=.92,EN=RN-KN*VR;
const naveRoofs=[[0,KN,RN-KN*VR],[0,-KN,RN+KN*VR]];
const nave=trim(prism(rect(0,0,NU1,NV1),B,20),naveRoofs);
const naveEaves=eaves(.45,NU1,0,NV1,.3,EN,EN,.9,naveRoofs);
// Topgevel aan de straat: de witte gevel steekt met een afdekking 0,3 m boven het dak uit (foto's), 0,45 m dik.
const gable=trim(prism(rect(0,0,.45,NV1),B,20),naveRoofs.map(([a,b,c])=>[a,b,c+.3]));
// Ingangsportaal (foto recht van voren, geschaald op de gevelbreedte van 6,03 m; AHN +9,36 op 0,5 m voor de gevel en +10,55
// tegen de gevel): 2,4 m breed, 0,6 m diep, kroonlijst op NAP +9,85 en een frontonnetje van 32 graden tot +10,6.
const PV=2.4,PD=.6,PZ=9.85,PA=10.6,PK=(PA-PZ)/(PV/2);
const portal=trim(prism(rect(-PD,VR-PV/2,.1,VR+PV/2),B,20),[[0,PK,PA-PK*VR],[0,-PK,PA+PK*VR]]);

// Aanbouw achter het zaaltje (BAG): u = 10,07 tot 17,91, v = 1,085 tot 8,59. Scheef zadeldak (3D BAG en AHN): de nok op
// NAP +10,82 op v = 3,17, in het verlengde van de nok van het zaaltje; naar het zuiden helling 0,85 (40 graden) tot de goot op
// +9,05, naar het noorden helling 0,44 (24 graden) tot de goot op +8,43. Overstek 0,25 m, onderkant 0,5 m onder de goot.
const AU0=NU1-.2,AU1=17.91,AV0=1.085,AV1=8.59,RA=10.82,VA=3.17,KS=.85,KNo=.44;
const annexRoofs=[[0,KS,RA-KS*VA],[0,-KNo,RA+KNo*VA]];
const annex=trim(prism(rect(AU0,AV0,AU1,AV1),B,20),annexRoofs);
const annexEaves=eaves(NU1,AU1,AV0,AV1,.25,RA-KS*(VA-AV0),RA-KNo*(AV1-VA),.5,annexRoofs);
// Schoorsteen op het noordelijke dakvlak (ortho en AHN: +10,55 op u = 14, v = 6,5; foto van het noordwesten), 0,9 m in het vierkant.
const chimney=prism(rect(13.45,6.05,14.35,6.95),8,10.6);
// Houten berging in de hoek tussen zaaltje en aanbouw (foto van het noordwesten, AHN +7,3 tot +8,1, BAG-strook u = 9,62):
// 1,9 bij 2,4 m, plat dak op NAP +8,0.
const shed=prism(rect(8.2,NV1-.1,NU1+.1,8.45),B,8.0);

// Vensters en deuren als blinde nissen van 0,35 m; het profiel (s, z in NAP) op het gevelvlak loopt aan de achterkant evenveel
// lager door als de nis diep is, zodat het plafond onder 45 graden de muur in loopt.
const arch=(w,z0,z1,n=6)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=n;k++){const a=k*Math.PI/n;p.push([r*Math.cos(a),z1-r+r*Math.sin(a)])}return p};
const disc=(r,z,n=12)=>Array.from({length:n},(_,k)=>{const a=k*2*Math.PI/n;return [r*Math.cos(a),z+r*Math.sin(a)]});
const niche=([u,v],deg,prof,depth=.35,front=.1)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Straatgevel (foto recht van voren): twee rondboogvensters van 0,8 m op 1,8 m naast de as, van NAP +7,2 tot +9,45; het
// rondvenster van 0,7 m in de top op +11,45; de deur van 1,05 m in het portaal tot +9,05, 0,45 m diep.
for(const s of [-1.8,1.8])cuts.push(niche([0,VR+s],180,arch(.8,7.2,9.45)));
cuts.push(niche([0,VR],180,disc(.35,11.45),.3),niche([-PD,VR],180,arch(1.05,B+.3,9.05),.45));
// Zijgevels van het zaaltje (foto's van het noordwesten en zuidwesten): twee rondboogvensters van 0,85 m op u = 3,4 en 6,8,
// van NAP +7,2 tot +9,05, onder de gootlijst.
for(const u of [3.4,6.8])cuts.push(niche([u,0],-90,arch(.85,7.2,9.05)),niche([u,NV1],90,arch(.85,7.2,9.05)));
// Aanbouw: een deur (0,95 m tot +7,7) en een venster (0,9 m, +6,7 tot +7,7) in de lage noordgevel, een venster (0,9 m, +6,6
// tot +8,3) in de zuidgevel.
cuts.push(niche([12.0,AV1],90,rect(-.475,B+.3,.475,7.7)),niche([15.5,AV1],90,rect(-.45,6.7,.45,7.7)),niche([13.0,AV0],-90,rect(-.45,6.6,.45,8.3)));

const solid=union([nave,naveEaves,gable,portal,annex,annexEaves,chimney,shed]).subtract(union(cuts)).translate([-UO,-VO,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,8 m buiten de gevels (gebouwstelsel, omgerekend naar het model): twee voor de straatgevel naast het
// portaal, drie langs de zuidgevel en twee langs de noordgevel van het zaaltje, twee langs elke zijgevel van de aanbouw en
// één achter de aanbouw. AHN-maaiveld op die punten +5,67 tot +5,80. groundOffsetMetres -0,45: met -0,3 lag de voet in de
// 1:1000-export binnen de muren maar mediaan 0,37 m onder het PDOK-maaiveld, met -0,45 is dat 0,52 m.
const gp=[[-1.3,1.0],[-1.3,5.0],[2,-.8],[5,-.8],[8,-.8],[2,6.8],[5,6.8],[12,.3],[16,.3],[12,9.4],[16,9.4],[18.7,4.5]]
  .map(([u,v])=>[+(u-UO).toFixed(2),+(v-VO).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Pniël Terwolde',origin:O,xAxis:axis,groundOffsetMetres:-.45,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0285100000100590'],
  description:'Pniël in Terwolde (Voorst, 1903), voormalige kapel van de Hervormde Evangelisatie, nu woonhuis: zaaltje onder één zadeldak van 43 graden met een witte topgevel aan de straat (afdekking boven het dak, rondvenster, twee rondboogvensters en een vooruitstekend ingangsportaal met frontonnetje), rondboogvensters als nissen in de zijgevels, een lagere aanbouw met scheef zadeldak en schoorsteen en een houten berging; oorsprong midden in het zaaltje, x-as langs de zijgevels (11,74 graden) van de straat naar achteren, +y naar het noorden.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:RN,naveEavesNapM:+EN.toFixed(2),naveRoofSlopeDeg:42.6,portalCorniceNapM:PZ,portalApexNapM:PA,annexRidgeNapM:RA,annexEavesSouthNapM:+(RA-KS*(VA-AV0)).toFixed(2),annexEavesNorthNapM:+(RA-KNo*(AV1-VA)).toFixed(2),chimneyTopNapM:10.6,naveM:[NU1,NV1],annexM:[AU1-NU1,AV1-AV0],built:1903},
  sources:['https://reliwiki.nl/index.php/Terwolde,_Wijkseweg_25_-_Pni%C3%ABl','https://www.openstreetmap.org/way/268398018','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0285100000100590','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
