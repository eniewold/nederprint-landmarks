import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// St. Joriskerk (Kerk van Westerlee, gemeente Oldambt): bakstenen zaalkerk uit 1776 met lisenen tussen vier rondboogvensters per
// langsgevel, een zadeldak met wolfeinden aan beide kopse kanten en een westtoren die in de 19e eeuw is verhoogd (versnijding
// boven de schipnok), met een vierzijdige tentdak met uitgezwenkte voet, een open lantaarn en een spitsje. In de noordgevel van
// de toren de ingang met een wit gevelsteenportaal (1776, Sint Joris en de draak); de noordwesthoek van het schip is afgeschuind
// met een oculus.
// Stelsel: x (u) langs de nok naar het oosten, 15,66° vanaf oost (gemiddelde van de BAG-langsgevels: zuid 15,54°, noord 15,78°),
// y (v) haaks naar het noorden; (0, 0) op RD 261694,0 / 573999,0, ongeveer het midden van het schip.
// z boven NAP +1,95 (AHN-DTM: zuidkant 1,95..2,05, noordkant 2,05..2,15, westkant 1,8..1,9, oostkant 1,9..2,0).
const slug='st-joriskerk-westerlee',B=-.45,G=1.95,O=[261694.0,573999.0],ANG=15.66*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const sq=(c,h,z)=>rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h).map(([x,y])=>[x,y,z]);

// Schip (BAG: u -11,33 .. 11,53, v -4,9 .. 5,24; noordwesthoek afgeschuind van (-11,36, 2,96) naar (-10,49, 5,22)).
// Zadeldak: nok NAP +14,45 (3D BAG 14,50, AHN 14,2..14,4) boven het midden v 0,17, helling 1,2 per m (50°; 3D BAG 49,2 en 50,6°,
// AHN 1,2..1,27), muur tot NAP +8,37. Wolfeinden: het schilddeel begint op NAP +10,52 (3D BAG oostschild 10,52..14,49, driehoek
// van 6,6 m breed) met dezelfde helling; westelijk bevestigt het AHN het schild tussen de toren en u -8 (NAP 12,4..13,5).
const VS=-4.9,VN=5.24,VC=(VS+VN)/2,K=1.2,R=nap(14.45),HIP=nap(10.52),UE=11.53,UW=-11.36;
const NAVE=[[UW,VS],[UE,VS],[UE,VN],[-10.49,VN],[-11.02,3.86],[UW,2.96]];
const nave=roofed(NAVE,[[0,K,R-K*VC],[0,-K,R+K*VC],[-K,0,HIP+K*UE],[K,0,HIP-K*UW]]);
// Bakgoot langs beide langsgevels: bovenkant NAP +8,6, 0,3 m buiten de muur (AHN tot v -5,3), onderkant onder 45° terug.
const GT=nap(8.6),vin=(R-GT)/K;
const gutter=(vw,s,u0,u1)=>{const pts=[];for(const u of [u0,u1])for(const [d,z] of [[-(Math.abs(vw-VC)-vin)-.05,GT],[.3,GT],[.3,GT-.25],[0,GT-.55],[-(Math.abs(vw-VC)-vin)-.05,GT-.55]])pts.push([u,vw+s*d,z]);return hull(pts)};
// Lisenen: 0,6 m breed, 0,3 m uit de muur, tot in de goot; op de hoeken en tussen de vier traveeën (foto's zuid- en noordgevel).
const PIL=[-5.55,.1,5.75];
const pilasters=[];
for(const [vw,s] of [[VS,-1],[VN,1]]){
  const ends=s<0?[UW+.3,UE-.3]:[-10.49+.3,UE-.3];
  for(const u of [...PIL,...ends])pilasters.push(prism(rect(u-.3,s<0?vw-.3:vw-.1,u+.3,s<0?vw+.1:vw+.3),B,GT-.2));
}

// Toren (BAG: u -14,56 .. ±-10,28, v -1,9 .. 2,37; AHN: daklijst tot u -10,0, piek boven u -12,45): onderbouw van 4,28 m tot NAP
// +12,4, versnijding van 0,2 m onder 45° (foto's noordwest en zuid), verhoogde bovenbouw van 3,88 m tot NAP +14,85, daklijst met
// onderkant van 47° tot 2,5 m uit het hart, tentdak met uitgezwenkte voet tot NAP +16,15 en daarboven 71° (3D BAG 71..72°) tot
// NAP +20,3, open lantaarn van 1,1 m tot NAP +21,7 met een lijst, en een spitsje tot NAP +24,0 (AHN-piek 23,8; 3D BAG 24,22).
const TC=[-12.42,.235],TL=2.14,TU=1.94;
const towerLow=prism(rect(TC[0]-TL,TC[1]-TL,TC[0]+TL,TC[1]+TL),B,nap(12.4));
const setback=hull([...sq(TC,TL,nap(12.35)),...sq(TC,TL,nap(12.4)),...sq(TC,TU,nap(12.7))]);
const towerUp=prism(rect(TC[0]-TU,TC[1]-TU,TC[0]+TU,TC[1]+TU),nap(12.5),nap(14.85));
const cornice=hull([...sq(TC,TU,nap(14.8)),...sq(TC,2.5,nap(15.4)),...sq(TC,2.5,nap(15.55))]);
const flare=hull([...sq(TC,2.5,nap(15.5)),...sq(TC,1.95,nap(16.15))]);
const tent=hull([...sq(TC,1.95,nap(16.1)),...sq(TC,.55,nap(20.3))]);
const lantern=prism(rect(TC[0]-.55,TC[1]-.55,TC[0]+.55,TC[1]+.55),nap(20.25),nap(21.7));
const lanternCap=hull([...sq(TC,.55,nap(21.65)),...sq(TC,.72,nap(21.82)),...sq(TC,.72,nap(21.92))]);
const needle=hull([...sq(TC,.72,nap(21.9)),[TC[0],TC[1],nap(24.0)]]);

// Ingangsportaal in de noordgevel van de toren (foto's RCE 20254377 en Commons): hoofdgestel van 3,0 m breed op 3,0..3,75 m,
// 0,25 m uit de muur met een onderkant van 45°, daarboven de gevelsteen met Sint Joris van 1,5 m breed tot 5,2 m en een
// gebogen kap (hier een punt onder 45°).
const TN=TC[1]+TL,portal=[
  hull([TC[0]-1.5,TC[0]+1.5].flatMap(u=>[[u,TN-.05,3.0],[u,TN+.25,3.3],[u,TN+.25,3.75],[u,TN-.05,3.75]])),
  hull([TC[0]-.75,TC[0]+.75].flatMap(u=>[[u,TN-.05,3.7],[u,TN+.2,3.7],[u,TN+.2,5.2],[u,TN-.05,5.2]]).concat([[TC[0],TN-.05,5.6],[TC[0],TN+.2,5.6]])),
];

let solid=union([nave,gutter(VS,-1,UW,UE),gutter(VN,1,-10.49,UE),...pilasters,towerLow,setback,towerUp,cornice,flare,tent,lantern,lanternCap,needle,...portal]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het modelmaaiveld; rondboog met een punt onder 45°,
// plafond onder 45° de muur in, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=[[-r,z0,0],[r,z0,0],[r,z1-r,1],[0,z1,1],[-r,z1-r,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const S=[0,-1],N=[0,1],E=[1,0],W=[-1,0],cuts=[];
// Langsgevels: vier rondboogvensters van 1,3 m per kant, sponning 1,7 m, top 5,0 m boven het maaiveld (foto's zuid en noordwest).
for(const u of [-8.45,-2.72,2.92,8.64])cuts.push(opening([u,VS],S,1.3,1.7,5.0),opening([u,VN],N,1.3,1.7,5.0));
// Oculus van 0,8 m in de afgeschuinde noordwesthoek.
{const a=[-11.36,2.96],b=[-10.49,5.22],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/L,(b[0]-a[0])/L];cuts.push(opening([(a[0]+b[0])/2,(a[1]+b[1])/2],n,.8,5.0,5.8,{depth:.25}))}
// Toren: rondboogdeur van 1,6 m tot 2,9 m in de noordgevel; galmgaten van 1,0 m (10,9..12,5 m) in alle vier de gevels van de
// bovenbouw (op de noordgevel met de wijzerplaat ervoor); kleine vensters van 0,8 m: noord 7,6..9,0, zuid 5,3..6,8, west 1,3..2,8.
cuts.push(opening([TC[0],TN],N,1.6,0,2.9,{depth:.4}));
const TF={N:[[TC[0],TC[1]+TU],N],S:[[TC[0],TC[1]-TU],S],E:[[TC[0]+TU,TC[1]],E],W:[[TC[0]-TU,TC[1]],W]};
for(const [c,n] of Object.values(TF))cuts.push(opening(c,n,1.0,10.9,12.5));
cuts.push(opening([TC[0],TN],N,.8,7.6,9.0),opening([TC[0],TC[1]-TL],S,.8,5.3,6.8),opening([TC[0]-TL,TC[1]],W,.8,1.3,2.8));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,75 m buiten de langsgevels (0,45 m buiten de lisenen), voor de oostgevel, voor de toren en naast de toren.
const gp=[[-8.4,-5.65],[-3,-5.65],[2.9,-5.65],[8.6,-5.65],[-8.4,6.0],[-3,6.0],[2.9,6.0],[8.6,6.0],[12.3,-2.5],[12.3,2.5],[-15.3,.2],[-12.4,-3.2],[-12.4,3.4]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'St. Joriskerk',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.1895100000014333'],description:'Bakstenen zaalkerk uit 1776 met lisenen en vier rondboogvensters per langsgevel, zadeldak met wolfeinden, afgeschuinde noordwesthoek met oculus, en een westtoren met versnijding, ingangsportaal in de noordgevel, galmgaten, daklijst, tentdak met uitgezwenkte voet, lantaarn en spitsje; oorsprong ongeveer in het midden van het schip, X-as langs de nok naar het oosten (de toren staat naar -X, west).',realWorld:{groundNapM:G,ridgeNapM:14.45,eaveNapM:8.37,gutterNapM:8.6,hipStartNapM:10.52,roofSlopeDeg:50,naveM:[22.9,10.1],towerM:[4.28,4.28],towerCorniceNapM:14.85,towerRoofTopNapM:20.3,lanternTopNapM:21.7,towerTopNapM:24.0,built:1776}, sources:['https://nl.wikipedia.org/wiki/Kerk_van_Westerlee','https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Westerlee,_Groningen','https://www.openstreetmap.org/way/184612936','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1895100000014333','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
