import {union,hull,prism,rect,circle,writeLandmark,scale,Manifold,CrossSection,ccw} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Eben-Haëzer Zaltbommel, Korte Steigerstraat 11: gebouwd als Gereformeerde Kerk (reliwiki: 1900, architect E.G. Wentink;
// BAG-bouwjaar 1920), sinds 2004 Hersteld Hervormde Kerk, geen monument. Bakstenen zaalkerk met de topgevel aan de straat:
// zadeldak onder 45 graden met een wolfseind aan de achterzijde, op de topgevel een open achtkante dakruiter met een uivormige
// koepel op een leien voet. Voorgevel met hoeklisenen die boven de goot uitsteken, twee binnenlisenen, een getande lijst langs
// de gevelrand, een middendeur met bovenlicht, een hoog middenvenster met roos en twee zijvensters boven gekoppelde vensters.
// Links (zuid) een lager aanbouwdeel met trapgevel aan de straat (zadeldak 49 graden, schild achter), achter dat deel een plat
// aanbouwsel; achter de noordhoek een lage lessenaar. Eén BAG-pand (0297100000011937).
// Gebouwstelsel: u langs de nok van achter (west-zuidwest) naar de straat (oost-noordoost), 26,88 graden in RD (de richting
// van de nok in de 3D BAG; het AHN geeft dezelfde nok), v 90 graden linksom (noord-noordwest). Het westeinde van de nok,
// RD 145452,56 / 425092,09, ligt op u = 0, v = 0. De oorsprong ligt op de nok midden in de zaal (u = 6,6, v = 0); het model
// staat in x = u - 6,6, y = v; de voorgevel kijkt naar +x, het trapgeveldeel ligt aan -y.
// Hoogtes ten opzichte van het maaiveld: AHN dtm_05m NAP +6,12 tot +6,23 langs de straat, +6,7 tot +6,9 in de tuinen achter
// (3D BAG-grondvlak 5,95); de modelnul op NAP +6,15.
const slug='eben-haezer-zaltbommel',G0=6.15,B=-.3,UO=6.6,VO=0;
const C0=[145452.56,425092.09],A=Math.atan2(7.0,13.81),ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+UO*ax[0]+VO*nx[0]).toFixed(2),+(C0[1]+UO*ax[1]+VO*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// z >= a u + b v + c voor elk vlak [a, b, c].
const above=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([-a/n,-b/n,1/n],c/n)}return s};
const ring=(r,z)=>r.map(([u,v])=>[u,v,z]);
const lift=(planes,d)=>planes.map(([a,b,c])=>[a,b,c+d]);

// Zaal (BAG): u = -2,32 tot 15,55, v = -4,26 (achter u = 0,9: -3,58) tot 4,55. Zadeldak uit een vlakfit op het AHN-DSM:
// noordvlak 45,1 en zuidvlak 45,7 graden, nok op v = 0,03 en NAP +17,18 (3D BAG 17,15-17,18); model 45 graden beide kanten,
// goten op NAP +12,63 (noord) en +12,78 (zuid). Achter een wolfseind: vlakfit 41,3 graden (3D BAG 45,2), vanaf de nok op
// u = 0,2 tot NAP +14,9 boven de achtergevel; model helling 0,9.
const R=17.18-G0,VR=.03,FU=15.55;
const hallRoof=[[0,-1,R+VR],[0,1,R-VR],[.9,0,R-.9*.2]];
const hallPoly=[[-2.32,-3.58],[.9,-3.58],[.9,-4.26],[FU,-4.26],[FU,4.55],[-2.32,4.55]];
const hall=trim(prism(hallPoly,B,30),hallRoof);
// Topgevel aan de straat: de gevel staat 0,35 m boven het dak, met een getande lijst (foto's: bakstenen tandlijst met witte
// blokjes) als band van 0,2 m uitspringend en 1,1 m hoog langs de gevelrand.
const gableRoof=hallRoof.slice(0,2);
const gableTop=trim(prism(rect(FU-.6,-4.26,FU,4.55),B,30),lift(gableRoof,.35));
const band=above(trim(prism(rect(FU-.3,-4.26,FU+.2,4.55),0,30),lift(gableRoof,.35)),lift(gableRoof,-.75));
// Hoeklisenen van de voorgevel (BAG-sprong u = 15,59 op v = -4,64 tot -3,78; foto's): 0,9 m breed, 0,3 m voor de gevel, tot
// NAP +14,1 (AHN 13,9-14,1 op beide hoeken) met een vierzijdig pinakeltje van 0,6 m.
const corner=(v0,v1)=>{const t=14.1-G0,p=rect(FU-.6,v0,FU+.3,v1);return union([prism(p,B,t),hull([...ring(p,t),[FU-.15,(v0+v1)/2,t+.6]])])};
// Binnenlisenen naast het middenvenster (foto's): 0,7 m breed, 0,25 m uitspringend, tot onder de getande lijst.
const lisene=v=>trim(prism(rect(FU-.1,v-.35,FU+.25,v+.35),B,30),lift(gableRoof,-.6));

// Dakruiter op de topgevel (foto's; AHN-DSM tot NAP +21,6 rond u = 14,5-15, v = 0): achtkant, middelpunt u = 14,5.
// Leien voet tot NAP +18,15 met een afgeschuinde bovenrand, open lantaarn (hier dicht, de stijlen zijn dunner dan 0,9 m) tot
// NAP +20,0, kroonlijst met een kraag van 45 graden, uivormige achtkante koepel tot NAP +21,55 en een makelaar tot NAP +22,8.
const TC=[14.5,VR],oct=(r,z)=>ring(circle(TC,r,8,Math.PI/8),z),Z=h=>h-G0;
const pedestal=hull([...oct(1.1,R-1.4),...oct(1.1,Z(18.0)),...oct(.95,Z(18.2))]);
const lantern=prism(circle(TC,1.0,8,Math.PI/8),Z(18.1),Z(19.9));
const cornice=hull([...oct(1.0,Z(19.8)),...oct(1.2,Z(20.0)),...oct(1.2,Z(20.2))]);
const onionProfile=[[0,Z(20.15)],[1.12,Z(20.15)],[1.18,Z(20.5)],[1.02,Z(20.9)],[.7,Z(21.25)],[.47,Z(21.55)],[.47,Z(21.95)],[0,Z(21.95)]];
const onion=Manifold.revolve(new CrossSection([ccw(onionProfile)]),8).rotate([0,0,22.5]).translate([TC[0],TC[1],0]);
const finial=hull([...oct(.47,Z(21.9)),[TC[0],TC[1],Z(22.8)]]);

// Trapgeveldeel (BAG u = 6,9 tot 15,25, v = -10,45 tot -4,26): zadeldak uit een vlakfit op het AHN-DSM (48,5 en 49,7 graden;
// 3D BAG 49,3), nok op v = -7,23 en NAP +13,43 (3D BAG 13,42), goten op NAP +9,8 (zuid) en +10,05 (noord); achter een schild
// (vlakfit 50,4 graden) met de nok tot u = 9,47. Model helling 1,155 (49,1 graden) op alle vlakken.
const RW=13.43-G0,VW=-7.23,KW=1.155,WU=15.25;
const wingRoof=[[0,KW,RW-KW*VW],[0,-KW,RW+KW*VW],[KW,0,RW-KW*9.47]];
const wing=trim(prism(rect(6.9,-10.45,WU,-4.26),B,30),wingRoof);
// Trapgevel aan de straat (foto's; AHN tot NAP +14,0 op v = -7): een topstuk van 1,0 m tot NAP +14,3 en drie treden per kant
// van 0,85-0,9 m breed, elk 0,45 m boven het dak op de binnenrand van de trede; de gevel staat 0,1 m voor de gevel.
const steps=[];
steps.push(prism(rect(WU-.5,VW-.5,WU+.1,VW+.5),B,14.3-G0));
for(const [s,edges] of [[-1,[.5,1.4,2.3,3.22]],[1,[.5,1.4,2.3,2.97]]])for(let k=0;k+1<edges.length;k++){
  const [d0,d1]=[edges[k],edges[k+1]],top=RW-KW*d0+.45,[v0,v1]=[VW+s*d0,VW+s*d1].sort((a,b)=>a-b);
  steps.push(prism(rect(WU-.5,v0,WU+.1,v1),B,top))}
// Waterlijst op goothoogte over de trapgevel (foto's: doorlopende lijst onder de trapgevel): 0,2 m uitspringend, onderkant 45 graden.
const wingLedge=hull([...ring(rect(WU,-10.45,WU+.1,-4.64),3.45),...ring(rect(WU,-10.45,WU+.3,-4.64),3.65),...ring(rect(WU,-10.45,WU+.3,-4.64),3.9)]);

// Plat aanbouwsel achter het trapgeveldeel (3D BAG NAP +8,66 tot +8,92, AHN 8,5-9,0): NAP +8,85.
const flat=prism([[.88,-4.26],[6.95,-4.26],[6.95,-10.35],[3.91,-10.29],[4.02,-7.53],[2.76,-7.51],[2.88,-4.55],[.88,-4.51]],B,8.85-G0);
// Lessenaar achter de noordhoek (BAG u = -2,32 tot 1,93, v = 4,55 tot 8,13): dak van NAP +11,25 aan de achtergevel aflopend
// naar +8,9 (3D BAG 11,36 tot 8,88, 30,6 graden; AHN 11,0 tot 9,4).
const leanTo=trim(prism([[-2.32,4.5],[1.87,4.5],[1.93,8.05],[-.14,8.13],[-.19,7.75],[-2.32,7.83]],B,10),[[-.6,0,11.25-G0-.6*2.15]]);

let solid=union([hall,gableTop,band,corner(3.65,4.55),corner(-4.64,-3.74),lisene(1.55),lisene(-1.55),pedestal,lantern,cornice,onion,finial,
  wing,...steps,wingLedge,flat,leanTo]);

// Vensters en deuren als blinde nissen met een spitse bovenkant van 45 graden (zo zijn de rondbogen benaderd).
// niche(u, v, hoek, breedte, z0, z1, diepte, uitloop): (u, v) op het geveloppervlak, hoek = richting de muur in.
const niche=(u,v,ang,w,z0,z1,depth=.35,out=.6)=>{const r=w/2,p=[];
  for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-out,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,ang-90]).translate([u,v,0])};
const cuts=[];
// Voorgevel (u = 15,55; foto's 2009 en 2015, frontaal): middendeur met rondboogbovenlicht (1,5 m, 0-3,4 m), hoog middenvenster
// met roos (1,2 m, 4,0-7,2 m), zijvensters (1,3 m, 3,6-6,1 m) boven gekoppelde vensters (samen 1,3 m, 1,6-3,1 m).
cuts.push(niche(FU,VR,180,1.5,0,3.4),niche(FU,VR,180,1.2,4.0,7.2));
for(const v of [2.65,-2.6])cuts.push(niche(FU,v,180,1.3,3.6,6.1),niche(FU,v,180,1.3,1.6,3.1));
// Trapgevel (u = 15,35): twee vensters en de deur bij de kerk op de begane grond, een venster met luiken in de gevel.
cuts.push(niche(WU+.1,-9.3,180,1.2,.9,3.1),niche(WU+.1,-7.2,180,1.2,.9,3.1),niche(WU+.1,-5.3,180,1.0,0,2.9),niche(WU+.1,VW,180,1.0,4.4,6.0));
// Zijgevels (binnenfoto's: hoge rondboogvensters boven de galerij aan beide kanten): zuid boven het aanbouwsel en het
// trapgeveldeel, noord waar geen buurpand tegen de muur staat (u < 6).
for(const u of [1.8,5.0,8.2,11.4])cuts.push(niche(u,-4.26,90,1.1,4.5,6.3,.35,.2));
for(const u of [1.8,5.0])cuts.push(niche(u,4.55,-90,1.1,4.2,6.3));
// Achtergevel (binnenfoto's: twee ronde venstertjes hoog in de gevel naast het orgel).
for(const v of [2.2,-2.2])cuts.push(niche(-2.32,v,0,.9,6.6,7.6));
solid=solid.subtract(union(cuts)).translate([-UO,-VO,0]);

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,5-1 m buiten de gevels: drie op de straat voor de voorgevel en de trapgevel, twee achter de achtergevel,
// twee in de tuin achter het aanbouwsel en twee op het binnenplaatsje aan de noordzijde.
const groundSamplePoints=[[16.3,-8],[16.3,-2],[16.3,3],[-3,-1.5],[-3,2],[.4,-5.5],[-.5,-6.5],[3,5.3],[5,5.3]].map(([u,v])=>[+(u-UO).toFixed(2),+(v-VO).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Eben-Haëzer Zaltbommel',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0297100000011937'],
  description:'Zaalkerk met topgevel aan de Korte Steigerstraat (+x): zadeldak met wolfseind, achtkante dakruiter met uivormige koepel op de topgevel, hoeklisenen, getande gevellijst, trapgeveldeel aan -y met plat aanbouwsel en lessenaar achter; oorsprong op de nok midden in de zaal.',
  realWorld:{groundNapM:G0,ridgeNapM:17.18,eavesNapM:[12.63,12.78],roofPitchDeg:45,turretTopNapM:22.8,turretDomeNapM:21.55,wingRidgeNapM:13.43,wingPitchDeg:49.1,stepGableTopNapM:14.3,hallM:[17.87,8.81]},
  sources:['https://reliwiki.nl/index.php/Zaltbommel,_Korte_Steigerstraat_11_-_Eben_Ha%C3%ABzer','https://www.openstreetmap.org/way/273070679','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0297100000011937','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
