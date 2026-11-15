import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Vrije Evangelische Gemeente, Liefkensdwarsstraat 8 in Winschoten (gemeente Oldambt); bakstenen zaalkerk uit 1876.
// Zaal onder een zadeldak van 36° met een ingezwenkte, getrapte voorgevel naar de straat (westnoordwest): hoekpijlers die
// boven de goot uitsteken, twee pilasters, een kroonlijst, een rondboogportaal en twee rondboogvensters, en in de top een
// halfrond venster en trappen tot boven de nok. Langs de noordgevel vier rondboogvensters tussen lisenen. Aan de
// oostkant een lagere aanbouw onder een flauw lessenaarsdak die aan de zuidkant 2,3 m buiten de zaal uitsteekt.
// Gebouwstelsel: u langs de noordgevel van de voorgevel naar achteren (RD 23,95° onder oost, uit de BAG-gevels en de
// nok in de 3D BAG en het AHN), v 90° linksom (naar het noordnoordoosten). u=0 is de voorgevel, v=0 de zuidgevel van de
// zaal. De voorste 5,4 m van de zuidgevel staat in de BAG op v=1,11: die strook hoort bij het buurpand (Liefkensdwarsstraat
// 10), dat er tegenaan gebouwd is; het model volgt de BAG. z boven het maaiveld op NAP +2,45 (laagste AHN-DTM rondom, aan
// de oostkant; voor de kerk 2,85, langs de noordgevel 2,7).
const slug='vrije-evangelische-gemeente-winschoten',B=-.3,G=2.45,U0=11.8,V0=4.1;
const axis=[0.91389,-0.40589],O=[265278.48,574004.357];
const roofed=(poly,planes,z0,z=30)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const ring=(p,z)=>p.map(([x,y])=>[x,y,z]);

// Zaal: BAG 17,9 x 10,6 m. Nok NAP +12,30 op v=5,45 (AHN-DSM 12,2..12,4, 3D BAG 12,30..12,35), helling 0,735 (36°; 3D BAG
// en AHN-DSM aan beide kanten 0,72..0,74), goot NAP +8,51 aan de noordkant en +8,29 aan de zuidkant (AHN-DSM, 3D BAG).
const HL=17.93,HW=10.6,VR=5.45,S=.735,ZR=12.30-G;
const hallPlanes=(d=0)=>[[0,S,ZR-S*VR+d],[0,-S,ZR+S*VR+d]];
const roofAt=v=>ZR-S*Math.abs(v-VR);
const NS=5.4,NV=1.11; // BAG-inham van het buurpand in de zuidwesthoek
const hallPoly=[[0,NV],[NS,NV],[NS,0],[HL,0],[HL,HW],[0,HW]];
const hall=roofed(hallPoly,hallPlanes(),B);
// Goot: 0,3 m overstek op een kraag van 45° langs beide zijgevels (aan de zuidkant pas achter het buurpand).
const OV=.3;
const eave=(u0,u1,wall,dir)=>{const vo=wall+dir*OV,zf=roofAt(vo)-.25,zk=zf-OV;
  const slab=roofed(rect(u0,Math.min(wall-dir*.2,vo),u1,Math.max(wall-dir*.2,vo)),hallPlanes(),zf);
  const kraag=hull([...ring([[u0,wall],[u1,wall]],zk),...ring([[u0,vo],[u1,vo]],zf),...ring([[u0,wall-dir*.2],[u1,wall-dir*.2]],zf)]);
  return union([slab,kraag])};
const eaves=[eave(.6,HL,HW,1),eave(NS,HL,0,-1)];
const ZKN=roofAt(HW+OV)-.25-OV,ZKS=roofAt(-OV)-.25-OV;

// Voorgevel (u=0..0,5), symmetrisch om de nok (v=5,45; de deur en de top staan op foto's in één lijn). De gevel loopt van
// de noordelijke hoekpijler tot de BAG-grens met het buurpand op v=1,11, dat aan de zuidkant tegen de kerk staat: de
// zuidelijke hoekpijler staat daardoor 0,8 m dichter bij het midden dan de noordelijke. Hoogtes van frontale foto's,
// geschaald op de gevelbreedte; de top komt 0,2 m boven de nok uit, de treden en de zwenk 0,2..0,8 m boven het dak.
const VC=VR,GT=.5;
const curve=[];for(let i=0;i<=8;i++){const d=4.5-2.1*i/8;curve.push([d,7.6+1.24*((4.5-d)/2.1)**1.2])}
const half=[[4.5,B],...curve,[2.4,9.2],[1.4,9.2],[1.4,9.75],[.45,9.75],[.45,10.05]];
const profile=[...half,...half.slice().reverse().map(([d,z])=>[-d,z])];
// profiel (d,z) naar een plaat in het vlak u=0..GT: hull per strook zodat ook de holle zwenk klopt; daarna afgesneden op
// de BAG-grens aan de zuidkant
const gableCols=[];for(let i=0;i<half.length-1;i++){const [d0,z0]=half[i],[d1,z1]=half[i+1];if(Math.abs(d1-d0)<1e-6)continue;
  for(const s of [1,-1]){const a=VC+s*d0,b=VC+s*d1,p=[];for(const v of [a,b])for(const u of [0,GT]){p.push([u,v,B]);p.push([u,v,v===a?z0:z1])}gableCols.push(hull(p))}}
const gable=union(gableCols).intersect(prism(rect(-1,NV,GT+1,HW),B-1,20));
for(const [d,z] of profile)if(z>B&&z<roofAt(VC+d)+.2)throw new Error(`gevelrand te laag bij d=${d}`);
// Hoekpijlers van 0,65 m tot NAP +10,6 (0,45..0,55 m boven de zwenk), 0,3 m vóór de gevel; de noordelijke ook 0,25 m
// buiten de noordgevel. Pilasters van 0,9 m tot NAP +9,75, 0,25 m vóór de gevel.
const ZP=8.15,PS=NV+.65,PN=HW-.65;
const piers=[prism(rect(-.3,NV,.6,PS),B,ZP),prism(rect(-.3,PN,.6,HW+.25),B,ZP)];
const pilasters=[1,-1].map(s=>prism(rect(-.25,Math.min(VC+s*1.45,VC+s*2.35),.1,Math.max(VC+s*1.45,VC+s*2.35)),B,7.3));
// Kroonlijst over de gevel tussen de hoekpijlers: kraag van 45° van z 5,9 tot 6,2, 0,3 m uitstekend.
const cornice=hull([...ring([[0,PS],[0,PN]],5.9),...ring([[-.3,PS],[-.3,PN],[.1,PS],[.1,PN]],6.2),...ring([[.1,PS],[.1,PN]],5.9)]);
// Portaal: omlijsting van 2,4 m breed, 0,2 m vóór de gevel, met een spitse top van 45° tot z 4,75.
const portal=hull([...[[-.2],[.1]].flatMap(([u])=>[[u,VC-1.2,B],[u,VC+1.2,B],[u,VC-1.2,3.9],[u,VC+1.2,3.9],[u,VC-.35,4.75],[u,VC+.35,4.75]])]);

// Aanbouw: BAG u 17,36..23,67, v -2,32..10,6; lessenaarsdak van NAP +7,37 aan de zaal naar +6,73 aan de oostgevel
// (3D BAG en AHN-DSM 7,3..6,8).
const AU0=17.36,AU1=23.67,AV0=-2.32,AS=.107,AZ=7.37-G+AS*17.7;
const annex=roofed(rect(AU0,AV0,AU1,HW),[[-AS,0,AZ]],B);
// Oostgevel van de zaal: gevelrand 0,2 m boven het dak.
const eastGable=roofed(rect(HL-.45,0,HL,HW),hallPlanes(.2),B);
// Lisenen langs de zijgevels: 0,7 m breed, 0,25 m uit de muur, tot onder de gootkraag.
const lis=[];for(const u of [5.2,9,12.8,16.6])lis.push(prism(rect(u-.35,HW-.05,u+.35,HW+.25),B,ZKN));
for(const u of [12.8,16.6])lis.push(prism(rect(u-.35,-.25,u+.35,.05),B,ZKS));

let solid=union([hall,...eaves,gable,...piers,...pilasters,cornice,portal,annex,eastGable,...lis]);

// Blinde nissen (0,35 m diep) met een spitse top van 45° voor deur en vensters (in werkelijkheid rondbogen).
const niche=([pu,pv],[nu,nv],w,z0,z1,depth=.35,out=.3)=>{const r=w/2,tu=-nv,tv=nu,p=[];
  for(const [a,z] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [out,-depth])p.push([pu+tu*a+nu*d,pv+tv*a+nv*d,z]);return hull(p)};
const cuts=[];
// voorgevel: deur in het portaal, twee rondboogvensters, halfrond venster in de top
cuts.push(niche([-.2,VC],[-1,0],1.7,0,4.1,.55));
for(const s of [1,-1])cuts.push(niche([0,VC+s*3.02],[-1,0],1.2,2.3,5.1));
cuts.push(hull([-.3,.35].flatMap(u=>[[u,VC-.85,7.2],[u,VC+.85,7.2],[u,VC-.85,7.25],[u,VC+.85,7.25],[u,VC,8.1]])));
// zaal: vier rondboogvensters in de noordgevel, twee in de zuidgevel aan de tuin
for(const u of [3.3,7.1,10.9,14.7])cuts.push(niche([u,HW],[0,1],1.3,2.2,5.1));
for(const u of [10.9,14.7])cuts.push(niche([u,0],[0,-1],1.3,2.2,5.1));
// aanbouw: deur in de noordgevel
cuts.push(niche([20.5,HW],[0,1],1.0,0,2.4));
solid=solid.subtract(union(cuts)).translate([-U0,-V0,0]);

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7 m buiten de gevels: vier langs de noordgevel, twee langs de zuidgevel aan de tuin, één langs de
// zuidkant van de aanbouw, twee voor de voorgevel en twee langs de oostgevel.
const gp=[[3,HW+.7],[9,HW+.7],[15,HW+.7],[21,HW+.7],[11,-.7],[15.5,-.7],[20.5,AV0-.7],[-1,3],[-1,8.5],[AU1+.7,0],[AU1+.7,8]].map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Vrije Evangelische Gemeente Winschoten',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.1895100000003777'],description:'Zaalkerk uit 1876: zaal onder zadeldak met ingezwenkte, getrapte voorgevel met hoekpijlers, pilasters, kroonlijst en portaal naar de straat, lisenen en rondboogvensters langs de noordgevel, lagere aanbouw onder lessenaarsdak aan de oostkant; oorsprong in de zaal bij de aanbouw, X-as langs de noordgevel van de voorgevel naar achteren (voorgevel aan -X).',realWorld:{groundNapM:G,groundFrontNapM:2.85,ridgeNapM:+(ZR+G).toFixed(2),eaveNorthNapM:+(roofAt(HW)+G).toFixed(2),eaveSouthNapM:+(roofAt(0)+G).toFixed(2),roofPitchDeg:36,gableTopNapM:+(10.05+G).toFixed(2),piersTopNapM:+(ZP+G).toFixed(2),annexRoofNapM:[7.37,6.73],hallM:[HL,HW],annexM:[+(AU1-AU0).toFixed(2),+(HW-AV0).toFixed(2)],built:1876},sources:['https://www.openstreetmap.org/way/194936126','https://reliwiki.nl/index.php/Winschoten,_Liefkensdwarsstraat_8_-_Vrije_Evangelische_Gemeente','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1895100000003777','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
