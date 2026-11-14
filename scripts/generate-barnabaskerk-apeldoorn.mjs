import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Barnabaskerk Apeldoorn (Canadalaan 25), Christelijke Gereformeerde Kerk van 1919-1920 naar ontwerp van J.A. Heuvelink:
// kruiskerk zonder toren met een topgevel aan de straat, een middenrisaliet met trapvormige bekroning, twee lage portalen
// met schilddak in de oksels van de voorgevel en een lagere achterbouw met mansardekap. Alles is één BAG-pand: 0200100000085524.
// Stelsel: u langs de nok van het schip naar de voorgevel (RD 150,3 graden, zuidzuidoost; uit de nokken en gevels in BAG en
// 3D BAG, die in dit stelsel recht op elkaar staan), v naar het oostnoordoosten; u = 0 / v = 0 op RD 194127,9 / 470512,3
// (de kruising van de nokken); z = 0 op NAP +16,05, het maaiveld rondom (AHN-DTM 16,02..16,30, 3D BAG 15,94).
const slug='barnabaskerk-apeldoorn',B=-.3,NAP=16.05,O=[194127.9,470512.3],axis=[.49480,-.86901];
const nap=z=>z-NAP;
// Dakvlakken als z <= a u + b v + c.
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat vanaf een gootlijn door a met binnenwaartse normaal n (eenheidsvector in u/v) oploopt met helling k.
const eaveLine=(a,n,z0,k)=>[k*n[0],k*n[1],z0-k*(n[0]*a[0]+n[1]*a[1])];

// Kruisdak: schip en dwarsschip hebben dezelfde nok op NAP +30,15 (3D BAG 30,09..30,17, AHN-DSM 30,05..30,07) en dakvlakken van
// 49,5 graden (helling 1,17; 3D BAG 47..50 graden, goten NAP +23,2..23,8).
const RIDGE=nap(30.15),K=1.17,HIP=1.066;
// Schip (BAG u -9,65..14,85, v -5,73..5,73): zadeldak met topgevel aan de voorkant, achter een wolfseind (nok tot u -6,97, het
// schild loopt tot NAP +27,3 op de achtergevel, daaronder een rechte gevel boven de achterbouw).
const nave=roofed(rect(-9.65,-5.73,14.85,5.73),[[0,-K,RIDGE],[0,K,RIDGE],[HIP,0,RIDGE+HIP*6.97]]);
// Dwarsschip (BAG u -5,42..5,92, v -10,54..10,6): zadeldak met de nok op u = 0 en wolfseinden: de nok loopt tot v = +-7,92, het
// schild tot NAP +27,4, daaronder een rechte topgevel (3D BAG: driehoeken van 30,17 naar 27,4 op u = +-2,35).
const transept=roofed(rect(-5.42,-10.54,5.92,10.6),[[-K,0,RIDGE],[K,0,RIDGE],[0,-HIP,RIDGE+HIP*7.92],[0,HIP,RIDGE+HIP*7.92]]);
// Dakkapellen op het voorste dakvlak van beide armen (foto's van voren en AHN-DSM-bult tot NAP +25,74 op u 4,4..5,1 / v 7,4..8,5):
// wit, 1,9 m breed met plat dak op NAP +25,65.
const dormers=[-1,1].map(s=>prism(rect(3.6,s*8-.95,5.45,s*8+.95),6.5,nap(25.65)));
// Lage portalen met deur in de oksels van voorgevel en dwarsschip (BAG u 5,9..8,8, v 5,73..9,68 met een afgeschuinde hoek):
// schilddak van 45 graden vanaf de goot op NAP +21,45, plat afgekapt op NAP +22,85 tegen het dwarsschip (3D BAG).
const porch=s=>{const P=[[5.85,5.6],[8.8,5.6],[8.8,8.85],[7.9,9.68],[5.85,9.68]].map(([u,v])=>[u,s*v]);
  const a=[8.8,s*8.85],b=[7.9,s*9.68],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/L*s,(b[0]-a[0])/L*s],g=nap(21.45);
  const nin=n[0]<0?n:[-n[0],-n[1]];
  return roofed(P,[eaveLine([8.8,0],[-1,0],g,1),eaveLine([0,s*9.68],[0,-s],g,1),eaveLine(a,nin,g,1),[0,0,nap(22.85)]])};
// Achterbouw (BAG u -9,0..-21,6, v -7,35..7,45, achtergevel schuin): muren tot NAP +20,85, mansardekap van 63 graden rondom
// (3D BAG 62..63,5 graden) tot het platte dak op NAP +23,85 (AHN-DSM 23,84 over het hele vlak).
const rearA=[-18.55,-6.75],rearB=[-21.6,7.45],RL=Math.hypot(rearB[0]-rearA[0],rearB[1]-rearA[1]),rearN=[(rearB[1]-rearA[1])/RL,-(rearB[0]-rearA[0])/RL];
const MW=nap(20.85),MK=1.96;
const rear=roofed([[-9,-7.35],[-18.4,-7.35],rearA,rearB,[-9,7.45]],[eaveLine([0,-7.35],[0,1],MW,MK),eaveLine([0,7.45],[0,-1],MW,MK),eaveLine(rearA,rearN,MW,MK),[0,0,nap(23.85)]]);
// Lage platte aanbouwen in de achterste oksels (3D BAG): noordoost NAP +18,95 en +20,1, zuidwest NAP +20,1.
const lowNE=prism(rect(-9.05,5.6,-5.35,9.06),B,nap(18.95)),lowNE2=prism(rect(-8.74,5.6,-5.35,7.6),B,nap(20.1));
const lowSW=prism(rect(-8.95,-7.04,-5.35,-5.6),B,nap(20.1));

// Middenrisaliet van de voorgevel (foto's van voren): 2,93 m breed, 0,35 m voor de gevel, met een trapvormige bekroning boven de
// dakrand: schouders van 3,55 m tot NAP +28,85, treden van 2,93 en 1,9 m tot NAP +29,5 en +30,1 en een pijler van 0,96 m tot
// NAP +30,75 met een piramidekapje tot NAP +31,1. De treden zijn 1,3 m diep (de gevel is achter de bekroning opgemetseld).
const F=14.85,RF=F+.35;
const risalit=prism(rect(F-.5,-1.465,RF,1.465),B,nap(29.5));
const shoulders=prism(rect(F-1,-1.78,F,1.78),nap(26),nap(28.85));
const tier=prism(rect(F-.95,-.95,RF,.95),nap(28),nap(30.1));
const cap=prism(rect(RF-.96,-.48,RF,.48),nap(29.5),nap(30.75));
const capTop=hull([[RF-.96,-.48,nap(30.75)],[RF,-.48,nap(30.75)],[RF,.48,nap(30.75)],[RF-.96,.48,nap(30.75)],[RF-.48,0,nap(31.1)]]);
// Hoeklisenen van 0,5 m op de voorgevel tot vlak onder de goot.
const lisenes=[-1,1].map(s=>prism(rect(F-.2,s>0?5.23:-5.73,F+.3,s>0?5.73:-5.23),B,7.0));
// Ingangsportaal: natuurstenen omlijsting van 3,3 m breed en 0,3 m voor het risaliet, met een puntige kap van 45 graden.
const PF=RF+.3;
const portal=hull([[F,-1.65,B],[PF,-1.65,B],[PF,1.65,B],[F,1.65,B],[F,-1.65,4.6],[PF,-1.65,4.6],[PF,1.65,4.6],[F,1.65,4.6],[F,0,6.25],[PF,0,6.25]]);

let solid=union([nave,transept,...dormers,porch(1),porch(-1),rear,lowNE,lowNE2,lowSW,risalit,shoulders,tier,cap,capTop,...lisenes,portal]);

// Vensters en deuren als blinde nissen van 0,4 m met een spitse (45 graden) top; maten uit de foto's van voren (Commons 2005,
// 2016 en 2024; Reliwiki 2000, 2011, 2016).
const niche=(x,y,w,z0,z1,angle=0,depth=.5)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);return hull(p).rotate([0,0,angle]).translate([x,y,0])};
// Rond venster als druppel (onderste helft rond, top op 45 graden) zodat de nis zonder steun print.
const drop=(x,y,r,zc,angle=-90,depth=.5)=>{const p=[];for(let k=0;k<=8;k++){const a=Math.PI+k*Math.PI/8;for(const d of [0,depth])p.push([d,r*Math.cos(a),zc+r*Math.sin(a)])}for(const d of [0,depth])p.push([d,0,zc+r*Math.SQRT2]);return hull(p).rotate([0,0,angle+90]).translate([x,y,0])};
const cuts=[];
// Voorgevel: hoog tweelichtvenster in het risaliet, rond venster in de bekroning, deur met waaiervenster in het portaal,
// twee hoge tweelichtvensters opzij en daaronder per kant een paar lage vensters.
cuts.push(niche(RF-.4,0,1.5,6.45,10.2,-90),drop(RF-.4,0,.42,12.1),niche(PF-.4,0,1.8,.3,4.3,-90));
for(const s of [-1,1])cuts.push(niche(F-.4,s*3.35,1.3,4.9,7.9,-90),niche(F-.4,s*3.35,1.45,2.0,3.5,-90));
// Zijgevels van het voorste travee: een hoog smal venster en een laag venster.
for(const y of [5.33,-5.83])cuts.push(niche(11.6,y,.9,4.2,7.0),niche(11.6,y,.9,1.3,3.0));
// Portalen: deur met bovenlicht en een paar kleine vensters erboven in de voorkant.
for(const s of [-1,1])cuts.push(niche(8.8-.4,s*7.4,1.1,.1,3.3,-90),niche(8.8-.4,s*7.4,1.1,3.75,4.7,-90));
// Dakkapellen: venster in de voorkant.
for(const s of [-1,1])cuts.push(niche(5.45-.3,s*8,1.3,7.95,9.2,-90,.4));
// Kopgevels van het dwarsschip: een hoog rondboogvenster (geschat, geen foto van de zijkanten).
for(const s of [-1,1])cuts.push(niche(0,s>0?10.6-.4:-10.54-.1,1.6,2.6,8.4));
// Achtergevels van het dwarsschip en zijgevels van de achterbouw: vensters (geschat, geen foto van de achterkant).
for(const y of [-8.6,8.6])cuts.push(niche(-5.42+.4,y,1.3,3.3,6.6,90));
for(const u of [-11.5,-14.2,-16.9])cuts.push(niche(u,7.45-.4,1.1,1.2,3.4),niche(u,-7.35-.1,1.1,1.2,3.4));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());

// Maaiveldpunten 0,75..0,9 m buiten de gevels (AHN-DTM overal NAP +16,0..16,3).
const groundSamplePoints=[[15.7,-4],[15.7,4],[9.6,-8],[9.6,8],[0,-11.35],[0,11.4],[-7.2,-7.85],[-7.2,9.85],[-14,-8.15],[-14,8.25],[-20,-4],[-21.5,3]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Barnabaskerk',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0200100000085524'],
  description:'Kruiskerk van 1920 (J.A. Heuvelink) zonder toren, met topgevel en trapvormig bekroond middenrisaliet aan de Canadalaan, wolfseinden, twee lage portalen en een achterbouw met mansardekap; X langs de nok naar de voorgevel, oorsprong op de kruising van de nokken op NAP +16,05.',
  realWorld:{groundNapM:NAP,ridgeNapM:30.15,naveEavesNapM:23.46,porchEavesNapM:21.45,rearRoofNapM:23.85,frontPinnacleTopNapM:31.1},
  sources:['https://reliwiki.nl/index.php/Apeldoorn,_Canadalaan_25_-_Barnabaskerk','https://nl.wikipedia.org/wiki/Barnabaskerk','https://www.openstreetmap.org/way/262999962','https://commons.wikimedia.org/wiki/File:Barnabaskerk,_Apeldoorn.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0200100000085524','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
