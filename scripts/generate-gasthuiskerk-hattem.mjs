import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Gasthuiskerk in Hattem (Achterstraat 9), in 1899 in gebruik genomen als de grote Gereformeerde Kerk aan de Gasthuisstraat
// (Reliwiki, de voorganger aan de Achterstraat), nu van de Nederlandse Gereformeerde Kerken; geen monumentstatus. Een brede
// zaalkerk van baksteen onder een steil zadeldak met de nok haaks op de Achterstraat, met aan beide kopse kanten een topgevel:
// een middenrisaliet met een grote rondboog, twee hoge rondboogvensters en een roosvenster, een smalle middenpijler die boven de
// nok uitsteekt, en zijtraveeën met elk een hoog rondboogvenster; aan de straatkant lage schouders met klauwstukken (foto Commons
// 'GasthuiskerkHattem2023-1.jpg'), aan de Gasthuissteeg een eenvoudige tuitgevel met pilasters langs het risaliet en een
// schoorsteenachtige pijler op de top ('Hattem Gasthuissteeg seen from the east.jpg'). Aan de westkant een later
// aangebouwd zalencentrum van twee lagen met de ingang en een luifel aan de Achterstraat, onder een rondom lopend steil dak
// (mansardrand) om een verdiept plat dak met zonnepanelen (3D BAG, AHN, luchtfoto). Eén BAG-pand (0244100000006064) voor alles;
// het oostelijke buurpand (0244100000006165) is een ander gebouw.
// Gebouwstelsel: u langs de goten naar het oosten (-1,16 graden in RD: AHN-dakvlakken, de nok loopt 1,16 graden rechtsom van
// het noorden; BAG-zuidgevel -1,2 graden), v 90 graden linksom (noord, langs de nok); (u, v) = (0, 0) op de nok halverwege,
// RD 201318,73 / 498805,00, en dat is ook de oorsprong van het model. Hoogtes in NAP. Maaiveld (AHN dtm_05m): NAP +5,7 tot
// +6,05 langs de Achterstraat (laagste in het oosten), +6,4 tot +6,7 in de Gasthuissteeg; het model staat op NAP +5,7 en de
// voet loopt door tot NAP +5,3.
const slug='gasthuiskerk-hattem',deg=-1.16,rad=deg*Math.PI/180,G0=5.7,B=5.3;
const C0=[201318.73,498805.00],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=C0,axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
const loc=([x,y])=>{const d=[x-C0[0],y-C0[1]];return [+(d[0]*ax[0]+d[1]*ax[1]).toFixed(3),+(d[0]*nx[0]+d[1]*nx[1]).toFixed(3)]};
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1];
// Dakvlak dat op de lijn door p0 met buitennormaal n op hoogte e begint en met helling k naar binnen oploopt.
const edgePlane=(p0,n,e,k)=>{const [nu,nv]=unit(n);return [-k*nu,-k*nv,e+k*(nu*p0[0]+nv*p0[1])]};
const outward=(p,q)=>[q[1]-p[1],p[0]-q[0]];// buitennormaal van een rand p→q van een veelhoek tegen de klok in
// Snijpunt van de lijnen p1 + s d1 en p2 + t d2.
const meet=(p1,d1,p2,d2)=>{const den=d1[0]*d2[1]-d1[1]*d2[0],s=((p2[0]-p1[0])*d2[1]-(p2[1]-p1[1])*d2[0])/den;return [p1[0]+s*d1[0],p1[1]+s*d1[1]]};
const shift=(p,n,d)=>{const m=unit(n);return [p[0]+m[0]*d,p[1]+m[1]*d]};

// BAG-contour (RD), gesplitst in de kerkzaal en de westelijke aanbouw langs de westmuur van de zaal (RD 201309,09 / 498794,96
// tot 201309,94 / 498814,65). Aan de Achterstraat springt het middenrisaliet 0,32 m voor de zijtraveeën uit en de noordoosthoek
// heeft een hoekpijler van 0,62 m.
const HALL=[[201309.09,498794.96],[201327.95,498794.56],[201328.26,498814.49],[201327.64,498814.49],[201327.64,498814.32],
  [201323.77,498814.32],[201323.77,498814.65],[201313.92,498814.66],[201313.92,498814.33],[201309.94,498814.33],[201309.94,498814.65]].map(loc);
const ANNEX=[[201296.97,498796.89],[201297.26,498796.57],[201297.74,498796.06],[201308.92,498794.96],[201309.09,498794.96],
  [201309.94,498814.65],[201308.38,498814.67],[201297.08,498814.85],[201296.46,498814.87]].map(loc);

// Kerkzaal: zadeldak met de nok op u = 0 en NAP +25,62 (AHN: nok 25,5-25,6, vlakken met helling 1,080 en 1,068, 3D BAG 47,0 en
// 46,9 graden, nok 25,60-25,62); goot op NAP +15,5 op u = ±9,43. Geen overstek: de oostgoot ligt tegen het platte dak van het
// buurpand (NAP +16,2).
const RZ=25.62,K=1.074,GU=9.43,SV=-10.24;
const hallRoof=[[K,0,RZ],[-K,0,RZ]];
const body=trim(prism(HALL,B,RZ+1),hallRoof);
const coping=(d)=>[[K,0,RZ+d],[-K,0,RZ+d]];
// Gevel aan de Gasthuissteeg (zuid): tuitgevel van 0,5 m die 0,4 m boven het dak uitsteekt, pilasters van 0,9 m langs het
// middenrisaliet (0,3 m voor de gevel) tot onder de gevelrand, en op de top een pijler van 1,5 m tot NAP +26,17 (AHN-piek
// 26,0-26,2 over 1,5 m op RD x 201317,75-201319,25).
const south=union([trim(prism(rect(-GU,SV,GU,SV+.5),B,RZ+1),coping(.4)),
  ...[-1,1].map(s=>trim(prism(rect(s<0?-5.0:4.1,SV-.3,s<0?-4.1:5.0,SV+.01),B,RZ+1),coping(.25))),
  prism(rect(-.75,SV,.75,SV+.9),B,26.17)]);
// Gevel aan de Achterstraat (noord): de zijtraveeën lopen als borstwering door tot NAP +17,3 met een klauwstuk (0,9 m, schuin
// naar binnen) op de buitenhoek; het risaliet (u = -5,0 tot 4,84) heeft hoekpilasters tot NAP +21,4 en een gevelrand 0,4 m boven
// het dak naar een middenpijler van 1,8 m tot NAP +25,9 met een puntig dakje tot NAP +26,45 (AHN-piek 26,45 op u = -0,17;
// het smeedijzeren ornament erop is weggelaten). Hoogtes van de schouders uit de foto en de AHN-randrij (15-17,6 boven de
// traveeën).
const NV=8.7,RU0=-5.0,RU1=4.84,RC=(RU0+RU1)/2;
const northBand=(u0,u1,z,planes=[])=>trim(prism(HALL,B,z).intersect(prism(rect(u0,NV,u1,11),B-1,z+1)),planes);
const claw=(u0,u1,outer,z0)=>{const p=[];for(const u of [u0,u1])for(const v of [NV,9.45]){p.push([u,v,z0-.01]);if(u===outer)p.push([u,v,z0+.9])}return hull(p)};
const north=union([northBand(-9.2,RU0+.01,17.3),northBand(RU1-.01,9.5,17.3),
  claw(-8.98,-8.08,-8.98,17.3),claw(7.82,8.72,8.72,17.3),northBand(8.7,9.5,17.6),
  northBand(RU0,RU1,RZ+1,coping(.4)),northBand(RU0,RU0+.9,21.4),northBand(RU1-.9,RU1,21.4),
  prism(rect(RC-.9,NV,RC+.9,9.7),B,25.9),hull([...at(rect(RC-.9,NV,RC+.9,9.7),25.89),[RC-.3,NV,26.45],[RC+.3,NV,26.45],[RC-.3,9.7,26.45],[RC+.3,9.7,26.45]])]);

// Aanbouw (zalencentrum): muren tot de goot op NAP +13,8; een rondom lopend dak van 60 graden (3D BAG 57-60,5 graden) loopt van
// de west-, noord- en zuidgevel op tot een nok op NAP +16,45 (AHN 16,3-16,45, 1,5 m binnen de gevel) en daalt aan de binnenkant
// onder 58 graden naar het verdiepte platte dak op NAP +13,88 (AHN 13,85-13,92, 3D BAG-contour van het platte vlak); aan de
// oostkant loopt het platte dak door tot de westmuur van de zaal. De zonnepanelen (0,3 m) zijn weggelaten.
const AE=13.8,AK=1.73,AR=16.45,AF=13.88,AI=1.6;
const annexPlanes=[];
for(let i=0;i<ANNEX.length;i++){const p=ANNEX[i],q=ANNEX[(i+1)%ANNEX.length];if(i===4)continue;// rand 4→5 = zaalmuur
  annexPlanes.push(edgePlane(p,outward(p,q),AE,AK))}
const ring=trim(prism(ANNEX,B,AR+.5),annexPlanes);
// Verdiept plat dak: binnenranden uit de 3D BAG (RD), oostrand in de zaalmuur; de schuine binnenvlakken als hull.
const FW=[loc([201300.06,498799.22]),loc([201299.66,498811.76])],FS=[loc([201300.06,498799.22]),loc([201309.15,498798.33])],FN=[loc([201299.66,498811.76]),loc([201309.49,498811.57])];
const HW=[ANNEX[4],ANNEX[5]];const dirOf=(a)=>[a[1][0]-a[0][0],a[1][1]-a[0][1]];
const EW=[shift(HW[0],[1,0],.6),dirOf(HW)];
const pitPoly=(d)=>{const w=[shift(FW[0],outward(FW[1],FW[0]),d),dirOf(FW)],s=[shift(FS[0],outward(FS[0],FS[1]),d),dirOf(FS)],n=[shift(FN[0],outward(FN[1],FN[0]),d),dirOf(FN)];
  return [meet(...w,...s),meet(...s,...EW),meet(...n,...EW),meet(...n,...w)]};
const pitTop=AR+.6,pit=hull([...at(pitPoly(0),AF),...at(pitPoly((pitTop-AF)/AI),pitTop)]);
const annex=ring.subtract(pit);
// Luifel boven de ingang aan de Achterstraat (foto): 0,9 m diep, bovenkant NAP +9,7, onderkant onder 45 graden naar de gevel.
const AV=9.46,canopy=hull([[-16.4,AV-.2,8.3],[-10.7,AV-.2,8.3],[-16.4,AV-.2,9.7],[-10.7,AV-.2,9.7],[-16.4,AV+.9,9.2],[-10.7,AV+.9,9.2],[-16.4,AV+.9,9.7],[-10.7,AV+.9,9.7]]);

// Vensters als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel verlaagd als de nis
// diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt.
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const disc=(d,zc)=>Array.from({length:12},(_,k)=>{const t=k*Math.PI/6;return [d/2*Math.cos(t),zc+d/2*Math.sin(t)]});
const box=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
// Gevelvlak van het risaliet aan de Achterstraat (BAG v = 9,56 tot 9,75) en van de zijtraveeën (9,19 en 9,46).
const rv=(u)=>9.56+(u-RU0)*(.19/(RU1-RU0));
const cuts=[];
// Achterstraat: grote rondboog van 6,2 m in het risaliet (0,3 m diep, NAP +6,6 tot +19,2) met daarin twee rondboogvensters van
// 1,4 m (NAP +7,0 tot +15,6) en een roosvenster van 2,0 m op NAP +17,3; in elke zijtravee een rondboogvenster van 1,9 m (NAP
// +7,2 tot +16,3). Maten geschat uit de foto.
cuts.push(niche([RC,rv(RC)],N,round(6.2,6.6,19.2),.3));
for(const s of [-1.3,1.3])cuts.push(niche([RC+s,rv(RC+s)-.3],N,round(1.4,7.0,15.6),.35));
cuts.push(niche([RC,rv(RC)-.3],N,disc(2.0,17.3),.35));
cuts.push(niche([-6.99,9.19],N,round(1.9,7.2,16.3)),niche([6.78,9.46],N,round(1.9,7.2,16.3)));
// Gasthuissteeg: dezelfde indeling, de vensters vanaf NAP +7,6 (hoger maaiveld); boog tot NAP +19,0.
cuts.push(niche([0,SV-.0],S,round(6.2,7.3,19.0),.3));
for(const s of [-1.3,1.3])cuts.push(niche([s,SV+.3],S,round(1.4,7.6,15.6),.35));
cuts.push(niche([0,SV+.3],S,disc(2.0,17.2),.35));
for(const u of [-6.9,6.9])cuts.push(niche([u,SV],S,round(1.9,7.6,16.0)));
// Aanbouw aan de Achterstraat: een band van zeven vensters van 1,1 m op de verdieping (NAP +10,3 tot +12,9) en de ingang van
// 3,2 m onder de luifel (tot NAP +8,3).
for(let k=0;k<7;k++){const u=-20.6+k*1.45;cuts.push(niche([u,9.42+(u+22.47)*(.04/11.93)],N,box(1.1,10.3,12.9)))}
cuts.push(niche([-13.6,9.48],N,box(3.2,5.8,8.3),.4));

const solid=union([body,south,north,annex,canopy]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1,0 m buiten de gevels (modelcoördinaten): langs de Achterstraat, in de Gasthuissteeg en in het steegje
// ten westen van de aanbouw.
const gp=[[-19,10.4],[-13,10.4],[-6,10.3],[0,10.6],[7,10.4],[-17,-10.3],[-6,-11.1],[0,-11.1],[6,-11.1],[-23.2,0],[-23.0,6]];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Gasthuiskerk Hattem',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0244100000006064'],
  description:'Gasthuiskerk (1899, gereformeerd, nu NGK) aan de Achterstraat in Hattem: brede zaalkerk onder een steil zadeldak met aan beide kopse kanten een topgevel met middenrisaliet, grote rondboog, rondboogvensters en roosvenster als nissen en een middenpijler boven de nok (aan de straat met schouders en klauwstukken, aan de Gasthuissteeg met pilasters), en aan de westkant het zalencentrum met ingang en luifel onder een rondom lopend steil dak om een verdiept plat dak; oorsprong op de nok halverwege, x-as langs de goten naar het oosten.',
  realWorld:{groundNapM:G0,baseNapM:B,ridgeNapM:RZ,eavesNapM:15.5,northPierNapM:26.45,southPierNapM:26.17,annexEavesNapM:AE,annexRidgeNapM:AR,annexFlatRoofNapM:AF,hallM:[18.86,19.8],annexM:[12.5,19.8],roofSlopeDeg:47,built:1899},
  sources:['https://www.openstreetmap.org/way/271811361','https://reliwiki.nl/index.php/Hattem,_Achterstraat_tpv_11_-_Gereformeerde_Kerk_(1839_-_1899)','https://commons.wikimedia.org/wiki/File:GasthuiskerkHattem2023-1.jpg','https://commons.wikimedia.org/wiki/File:Hattem_Gasthuissteeg_seen_from_the_east.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0244100000006064','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
