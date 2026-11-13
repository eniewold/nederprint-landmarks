import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Vrije Evangelische kerk Leeuwarden (Molenpad 5-8 / Zuidvliet 14; 1915 naar ontwerp van Hero Feddema, in 1933 naar
// plannen van A.J. Feddema uitgebreid): bakstenen zaalkerk met een topgevel naar het Molenpad (jaartal 1915 in de
// witte top, schouderstukken en een pijler met witte kap op de oosthoek), daarachter een zadeldak met een
// halfschild naar het noorden; oostelijk een dwarse vleugel onder een zadeldak dat met kilgoten op het kerkdak
// aansluit, met een portiek en een vensterband onder een witte overstekende goot. Aan de noordkant lage aanbouwen.
// Gebouwstelsel: u langs de straatgevel naar het oosten (-2,0 graden in RD, gemeten op de gevel en de dwarsnok),
// v naar het noorden; oorsprong RD (182872, 579606) op maaiveld NAP +0,80 (Molenpad, AHN dtm_05m 0,8-0,9).
const slug='vrije-evangelische-gemeente-leeuwarden',B=-.3,O=[182872,579606],deg=-2.0,axis=[+Math.cos(deg*Math.PI/180).toFixed(5),+Math.sin(deg*Math.PI/180).toFixed(5)];
const G=.8; // NAP van het maaiveld; dakvlakken hieronder staan in NAP en worden met -G naar het model gezet.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-(c-G)/n)}return s};
const roofed=(poly,planes,z0=B)=>trim(prism(poly,z0,30),planes);
// Dakvlakken z = a u + b v + c (NAP) uit AHN dsm_05m (robuuste vlakfits, rms 0,03-0,09 m), nokken gelijkgezet:
// kerkzaal west 40,7 graden, oost 41,0 graden; de nok loopt 3,5 graden scheef ten opzichte van de straatgevel
// (BAG-zijgevels en 3D BAG-nok idem), nok NAP +12,70. Halfschild noord 38,5 graden.
const HW=[.858,-.068,15.11],HE=[-.868,.039,10.27],HN=[-.036,-.796,16.91];
// Dwarsvleugel: zuid 34,5 graden, noord 35,8 graden, nok op v = 0,29 op NAP +12,65 (net onder de zaalnok).
const WS=[0,.688,12.65-.688*.29],WN=[0,-.72,12.65+.72*.29];
const at=([a,b,c],u,v)=>a*u+b*v+c-G; // hoogte van een dakvlak boven maaiveld
// Plattegrond uit BAG/3D BAG 0080100000367480 in het gebouwstelsel; straatgevel op v = -7,83.
const SV=-7.83;
const hallPoly=[[-10.31,SV],[3.4,SV],[4.18,8.3],[.9,8.47],[.8,9.9],[-5.3,9.9],[-6.4,9.5],[-8.99,8.7]];
const wingPoly=[[-3.3,SV],[10.46,SV],[11.11,7.95],[4.18,8.3],[-2.3,8.3],[-2.6,.3]];
const hall=roofed(hallPoly,[HW,HE,HN]);
// Noordmuur van de zaal: vlakke bovenkant op NAP +10,0 achter het halfschild (AHN 10,0-10,3, 3D BAG 9,7-10,0).
const northTop=prism(rect(-5.1,9.0,.7,9.9),B,10.0-G);
// Vleugel alleen oostelijk van de zaalnok, anders steekt hij door het westelijke dakvlak.
const wing=roofed(wingPoly,[WS,WN]);
// Overstekende witte goot van de vleugel aan het Molenpad: 0,35 m over, boeiboord 0,35 m, kraag van 45 graden.
const OV=.35,eaveZ=at(WS,0,SV-OV),fascia=eaveZ-.35;
const ring=(r,z)=>r.map(([x,y])=>[x,y,z]);
const eave=union([
  trim(prism(rect(3.4,SV-OV,10.46,SV+.5),fascia,30),[WS]),
  hull([...ring(rect(3.4,SV-.02,10.46,SV+.5),fascia-OV-.05),...ring(rect(3.4,SV-OV,10.46,SV+.5),fascia)]),
]);
// Topgevel: borstwering 0,6 m dik die 0,4 m boven de dakvlakken uitsteekt, met een witte kap op de top en
// twee schouderstukken op de afdekking (foto's Commons 2017), toptje vlak op NAP +13,15.
const lift=([a,b,c],d)=>[a,b,c+d];
const gable=trim(prism(rect(-10.31,SV,3.4,SV+.6),B,13.15-G),[lift(HW,.4),lift(HE,.4)]);
const ridgeU=-3.29;
const shoulder=(u)=>{const z=Math.min(at(HW,u,SV),at(HE,u,SV))+.4;return prism(rect(u-.45,SV-.05,u+.45,SV+.65),z-1,z+.5)};
// Hoekpijlers met witte kap (45 graden): oost naast de vleugel tot NAP +9,3 (AHN 8,7 op 0,5 m; foto's ca. 1 m boven
// de gevelafdekking), west op de voet van de gevel tot NAP +8,5 (AHN 8,6-8,7).
const pier=(u0,u1,v0,v1,top)=>union([prism(rect(u0,v0,u1,v1),B,top-G-.3),hull([...ring(rect(u0,v0,u1,v1),top-G-.3),...ring(rect(u0+.3,v0+.3,u1-.3,v1-.3),top-G)])]);
const piers=union([pier(2.4,3.4,SV-.1,-6.85,9.3),pier(-10.31,-9.4,SV-.05,-6.9,8.5)]);
// Schoorsteen op het oosteinde van de dwarsnok (ortho en AHN dsm 13,3).
const chimney=prism(rect(9.45,.15,10.35,1.05),8,13.3-G);
// Twee kleine dakkapellen (zinken lessenaarsdakjes) op het westelijke zaaldak (ortho 8 cm): 1,6 m diep, 0,9 m breed,
// voorkant 1,0 m boven het dakvlak.
const dormer=(u0,v)=>{const u1=u0+1.6,zf=at(HW,u0,v)+1.0,zb=at(HW,u1,v),a=(zb-zf)/1.6;
  return trim(prism(rect(u0,v-.45,u1,v+.45),at(HW,u0,v)-1.5,30),[[a,0,zf-a*u0+G]])};
const dormers=union([dormer(-5.5,3.44),dormer(-6.2,-2.8)]);
// Lage aanbouwen aan de noordkant (3D BAG LoD2.2, AHN): west plat op NAP +3,0, midden +3,75, oost +3,1, en een
// uitbouw tegen de noordmuur (orgelgalerij van 1930) met een lessenaarsdak van NAP +6,0 naar +4,8.
const annexes=union([
  prism([[-8.99,8.7],[-5.2,9.5],[-5.3,9.95],[-6.2,11.45],[-8.6,11.68]],B,3.0-G),
  prism([[-6.2,11.45],[-5.3,9.8],[-1.15,9.68],[.5,9.73],[.49,11.32],[-4.99,12.01],[-5,11.28]],B,3.75-G),
  prism([[.5,8.47],[11.11,7.95],[11.21,10.16],[4.43,10.44],[4.36,9.57],[.5,9.78]],B,3.1-G),
  trim(prism(rect(-4.5,9.6,-1.5,10.7),B,30),[[0,-1.1,6.0+1.1*9.9]]),
]);
let solid=union([hall,northTop,wing,eave,gable,shoulder(ridgeU-2.1),shoulder(ridgeU+2.1),piers,chimney,dormers,annexes]);
// Vensters en deur als blinde nissen met een top van 45 graden (rondbogen benaderd); posities projectief gemeten op
// de foto van 2017 (Commons), hoogtes boven maaiveld met de witte lijst op 4,5 m als maat.
// niche(u, v, breedte, z0, z1 top, diepte): breedte langs u, diepte naar +v vanaf de straatgevel.
const niche=(u,v,w,z0,z1,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);return hull(p).translate([u,v,0])};
const F=SV-.1,cuts=[];
// Begane grond zaal: twee smalle vensters, de deur, een smal venster en een breed venster.
cuts.push(niche(-8.85,F,1.0,.9,3.4),niche(-7.15,F,.9,.9,3.4),niche(-4.5,F,1.4,0,3.4,.5),niche(-1.2,F,.9,.9,3.4),niche(1.2,F,1.8,1.1,3.4));
// Verdieping zaal: smal venster links, het hoge middenvenster (twee bouwlagen) en rechts een breed venster.
cuts.push(niche(-8.05,F,1.1,5.2,7.8),niche(-4.25,F,3.1,5.0,10.1),niche(.1,F,1.8,5.1,7.8));
// Vleugel: portiek van 2,3 m breed en 1,0 m diep (BAG-inham), daarboven een vensterband in twee groepen.
cuts.push(niche(4.66,F,2.3,0,3.9,1.15));
for(const u of [4.15,5.0,5.85,7.7,8.7,9.7])cuts.push(niche(u,F,.8,4.0,5.3,.35));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Vrije Evangelische kerk Leeuwarden',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-9,-8.6],[-5,-8.6],[-1,-8.6],[3,-8.6],[7,-8.6],[10,-8.6],[-9.8,10.5],[-9.8,12],[3,11],[6,11],[9,10.9]],
  replacesBuildings:['NL.IMBAG.Pand.0080100000367480'],
  description:'Zaalkerk uit 1915 (Hero Feddema, uitgebreid 1933) met topgevel naar het Molenpad, zadeldak met halfschild en een dwarse oostvleugel met overstekende goot, kilgoten, hoekpijlers, dakkapellen en lage aanbouwen; X langs de straatgevel naar het oosten, Y naar het noorden, oorsprong op maaiveld.',
  realWorld:{groundNapM:G,hallRidgeNapM:12.7,wingRidgeNapM:12.65,gablePeakNapM:13.15,hallEavesNapM:6.75,wingEavesNapM:7.15,hallRoofPitchDeg:41,wingRoofPitchDeg:35,builtYear:1915,extendedYear:1933},
  sources:['https://nl.wikipedia.org/wiki/Vrije_Evangelische_kerk_(Leeuwarden)','https://fy.wikipedia.org/wiki/Frije_Evangelyske_Tsjerke_(Ljouwert)','https://commons.wikimedia.org/wiki/File:Ljouwert,_tsjerke_fan_de_Frije_Evangelyske_Gemeente.jpg','https://commons.wikimedia.org/wiki/File:Ljouwert,_tsjerke_fan_de_Frije_Evangelyske_Gem._oan_it_M%C3%BBnepaad-Noardvliet.jpg','https://www.wikidata.org/wiki/Q31751017','https://www.openstreetmap.org/way/302420818','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0080100000367480','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
