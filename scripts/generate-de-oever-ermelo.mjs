import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// De Oever, kerkgebouw van de Nederlands Gereformeerde Kerk Ermelo-Harderwijk-Putten aan de Van Beekweg 15 in Ermelo. Gebouwd
// in 1900 als jeugdgebouw van de Hervormde Gemeente (gevelsteen 'Jeugdgebouw der Ned. Herv. Gem. 1900'), sinds 1983 kerk van
// de NGK, in 2003-2004 gerestaureerd en uitgebreid met een vleugel aan de achterkant (Reliwiki). Geen monument.
// Bakstenen zaal met een gebroken kap (mansardekap) en een tuitgevel naar het pleintje aan de noordoostkant, met daarachter
// en langs de noordwestgevel een platte uitbreiding van één bouwlaag en een lager aanbouwtje bij de voorgevel.
// Eén BAG-pand (0233100000014344, bouwjaar 1900) voor de zaal en de platte uitbreiding.
// Gebouwstelsel: u langs de zuidoostgevel naar het noordoosten (26,48 graden in RD: BAG-gevels 26,48, nok in het AHN en in de
// 3D BAG evenwijdig), v 90 graden linksom (noordwest); (u, v) = (0, 0) op de zuidhoek van het pand, RD 171411,002 / 479168,257.
// De oorsprong van het model ligt midden in de zaal, (u, v) = (21,4, 4,555). Alle hoogtes in NAP; het maaiveld rond de kerk
// ligt op NAP +14,65 tot 14,8 (AHN dtm_05m), het model staat op NAP +14,75.
const slug='de-oever-ermelo',deg=26.48,rad=deg*Math.PI/180,G0=14.75,B=G0-.3,U0=21.4,V0=4.555;
const C0=[171411.002,479168.257],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const N=[0,1],S=[0,-1],E=[1,0];

// Zaal (BAG: u = 13,6 tot 29,18 boven de uitbreiding, v = 0 tot 9,11) onder een symmetrische gebroken kap: goten op NAP +20,9
// (3D BAG 20,8-21,0 zuidoost, AHN-vlak 20,7-21,0), steil ondervlak met helling 1,54 (57 graden) tot de knik 1,4 m binnen de
// gevels op NAP +23,05 (3D BAG 23,1 op 1,55 m, AHN-knik 22,9-23,1 op 1,25-1,5 m), daarboven helling 0,54 (28 graden) tot de nok
// op NAP +24,75 midden boven de zaal (AHN 24,45-24,65 over de hele lengte, 3D BAG 24,7). Tuitgevels op beide kopse kanten (AHN:
// de nok stopt scherp bij u = 13,7 en 29,2).
const HU0=13.6,HU1=29.18,HW=9.11,VC=HW/2,ZE=20.9,ZK=23.05,VK=1.4,ZR=24.75;
const k1=(ZK-ZE)/VK,k2=(ZR-ZK)/(VC-VK);
const hallPlanes=[[0,k1,ZE],[0,-k1,ZE+k1*HW],[0,k2,ZR-k2*VC],[0,-k2,ZR+k2*VC]];
const hall=trim(prism(rect(HU0,0,HU1,HW),B,ZR+1),hallPlanes);
// Platte uitbreiding van 2003-2004 en ouder (AHN en 3D BAG: dak op NAP +18,6-18,65): achter de zaal (u = 0 tot 13,6) en als
// strook langs de noordwestgevel tot u = 25,05, met de BAG-contour als grens (schuine erfgrens naar het buurpand van 2024).
// Bij de voorgevel een lager aanbouwtje van u = 25,05 tot 28,89 met een plat dak op NAP +17,3.
const ZF=18.65,ZA=17.3;
const flatPoly=[[0,0],[HU0+.3,0],[HU0+.3,HW-.3],[25.05,HW-.3],[25.05,12.6],[21.83,12.57],[3.65,15.36],[3.65,12.9],[0,12.9]];
const wing=prism(flatPoly,B,ZF);
const annex=prism(rect(25.0,HW-.3,28.89,11.27),B,ZA);
// Daklijst: de zaal heeft op beide langsgevels een gemetselde, overkragende goot (foto's 1983 en 2016); als kraag van 0,25 m
// onder 45 graden onder de goot, alleen waar de gevel vrij staat (zuidoost over de hele lengte, noordwest boven de uitbreiding).
const cornice=v0=>{const o=v0===0?-.25:.25,p=[];for(const u of [HU0,HU1])p.push([u,v0-o/5,ZE-.6],[u,v0+o,ZE-.35],[u,v0+o,ZE],[u,v0-o/5,ZE]);return hull(p)};
const cornices=union([cornice(0),cornice(HW)]);

// Vensters en deuren als blinde nissen; het profiel (s, z boven het maaiveld) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const seg=(w,z0,z1,rise=.25)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=4;k++){const s=-r+k*w/4;p.push([s,z1-rise+rise*(1-(s/r)**2)])}return p};
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],G0+z+dz]);return hull(p)};
const cuts=[];
// Voorgevel (noordoost, foto's 2016 en 1983): dubbele deur van 1,8 m met bovenlicht onder een segmentboog tot 4,8 m, twee kleine
// vensters van 1,05 m (2,05-3,5 m) op 2,4 m uit de hoeken en twee zoldervensters van 1,05 m (6,5-8,6 m) in de gevelspits.
cuts.push(niche([HU1,VC],E,seg(1.8,.15,4.8,.4),.45,.3));
for(const v of [2.4,HW-2.4])cuts.push(niche([HU1,v],E,seg(1.05,2.05,3.5)));
for(const v of [VC-1.3,VC+1.3])cuts.push(niche([HU1,v],E,seg(1.05,6.5,8.6)));
// Zuidoostgevel van de zaal (foto's 1983, 2016): een klein venster bij de voorgevel en drie hoge vensters van 1,2 m (1,2-4,4 m).
cuts.push(niche([HU1-2.8,0],S,seg(1.0,2.2,3.5)));
for(const u of [22.2,18.6,15.1])cuts.push(niche([u,0],S,seg(1.2,1.2,4.4)));
// Uitbreiding, zuidoostgevel (foto 2016): ingang van 1,6 m met een bovenlicht, 4,1 m van de zaal.
cuts.push(niche([HU0-4.1,0],S,[[-.8,.15],[.8,.15],[.8,2.4],[-.8,2.4]],.45,.3),niche([HU0-4.1,0],S,[[-.75,2.65],[.75,2.65],[.75,3.15],[-.75,3.15]]));

const solid=union([hall,wing,annex,cornices]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,8 m buiten de gevels (modelcoördinaten): langs de zuidoostgevel, voor de voorgevel en het aanbouwtje,
// achter de uitbreiding en in de hoek bij de noordwestelijke erfgrens.
const gp=[[2,-.7],[8,-.7],[14,-.7],[20,-.7],[26,-.7],[29.9,2],[29.9,7],[29.6,10.3],[-.7,3],[-.7,10],[1.8,13.6]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'De Oever Ermelo',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0233100000014344'],
  description:'De Oever in Ermelo (Van Beekweg 15), het jeugdgebouw van 1900 dat sinds 1983 kerk van de NGK is: bakstenen zaal onder een gebroken kap met tuitgevels, overkragende goten, voorgevel met deur onder een segmentboog, kleine vensters en zoldervensters, hoge vensters in de zuidoostgevel als nissen, en de platte uitbreiding achter en naast de zaal met de ingang; X langs de zuidoostgevel naar de voorgevel (noordoost), Y naar het noordwesten, oorsprong midden in de zaal op het maaiveld (NAP +14,75).',
  realWorld:{groundNapM:G0,eavesNapM:ZE,kneeNapM:ZK,ridgeNapM:ZR,roofPitchDeg:{lower:57,upper:28},flatRoofNapM:ZF,annexRoofNapM:ZA,hallM:[+(HU1-HU0).toFixed(2),HW],buildingM:[29.18,15.36],built:1900,renovated:'2003-2004'},
  sources:['https://www.reliwiki.nl/index.php/Ermelo,_van_Beekweg_15_-_Jeugdgebouw','https://www.openstreetmap.org/way/285521492','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0233100000014344','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
