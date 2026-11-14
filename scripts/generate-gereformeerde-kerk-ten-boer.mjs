import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Gereformeerde Kerk Ten Boer (gemeente Groningen), Wigboldstraat 3, Reliwiki 01236: eclectische zaalkerk met dakruiter uit
// 1896, vergroot in 1934; die vleugel is in 1980 gesloopt en vervangen door een grotere platte aanbouw (zelfde BAG-pand).
// Geen monumentstatus. De kerk staat met de voorgevel (getrapte fries, roosvenster, hoekpijlers met pinakels) naar het
// zuidwesten, naar de Wigboldstraat; de aanbouw ligt langs de zuidoostkant en achter de kerk.
// Stelsel: u langs de nok naar het noordoosten (RD 45,7° vanaf oost, uit de BAG-gevels en de nok in de 3D BAG), v haaks naar
// het noordwesten; (u, v) = (0, 0) op RD 242096,40 / 588621,81, het midden van de voorgevel en de oorsprong van het model.
// z boven NAP +0,5 (AHN-DTM rond de kerk 0,42..0,59).
const slug='gereformeerde-kerk-ten-boer',B=-.5,G=.5,O=[242096.40,588621.81],ANG=45.7*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};

// Schip (BAG u 0 .. 22,87, v -5,89 .. 5,89): zadeldak van 38,4° (3D BAG 38,4 en 38,7°, AHN 0,79 per m), nok NAP +12,27 op
// v 0 (3D BAG; AHN 12,2), goot NAP +7,6. Achter een schild van 46,7° (3D BAG; AHN 1,06..1,13 per m) tot de goot op de
// achtergevel; de voorgevel is een topgevel.
const L=22.87,W=5.89,RZ=nap(12.27),RS=.793,HS=1.06,EZ=nap(7.6);
const nave=roofed(rect(0,-W,L,W),[[0,RS,RZ],[0,-RS,RZ],[-HS,0,EZ+HS*L]]);
// Bakgoten van 0,35 m langs beide langsgevels, met een onderkant van 45° tegen de muur.
const gutter=s=>hull([0.9,L].flatMap(u=>[[u,s*W,EZ-.7],[u,s*(W+.35),EZ-.35],[u,s*(W+.35),EZ],[u,s*(W-.3),EZ+.24]]));
// Hoekpijlers van de voorgevel (foto's: 0,7 m, hier 0,9 m) die 0,15 m uitspringen, tot NAP +9,0 en met een vierzijdige
// pinakel tot NAP +10,5 (foto recht van voren, 52 px/m).
const cornerPier=s=>{const r=s>0?rect(-.15,W-.75,.9,W+.15):rect(-.15,-W-.15,.9,-W+.75),c=[.375,s*(W-.3)];
  return union([prism(r,B,nap(9.0)),hull([...r.map(([x,y])=>[x,y,nap(9.0)-.01]),[c[0],c[1],nap(10.5)]])])};
// Lisenen langs de noordwestgevel (foto's van de zijkant: zes traveeën met elk een smal rondboogvenster), 0,5 m breed en
// 0,25 m diep, tot onder de bakgoot; de laatste staat op de achterhoek.
const LIS=[4.4,7.9,11.4,14.9,18.4,22.62];
const lisenes=LIS.map(u=>prism(rect(u-.25,W-.05,Math.min(u+.25,L),W+.25),B,EZ-.4));

// Dakruiter vlak achter de top van de voorgevel (AHN-DSM tot 19,1 op u 1,5, v 0; foto's recht van voren en van het RCE):
// vierkante houten voet van 2,2 m tot NAP +12,95, een plaat van 2,5 m tot NAP +13,2 (onderkant 45°), de balustrade als dichte
// rand tot NAP +13,8, de lantaarn van 1,9 m met rondboogopeningen als nissen tot NAP +14,75, een kroonlijst van 2,4 m tot
// NAP +15,3 (onderkant 45°) en een achtzijdige leien spits met uitzwenkende voet tot NAP +19,3.
const DC=[1.4,0],sq=(h,c=DC)=>rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h),ring=(pts,z)=>pts.map(([x,y])=>[x,y,z]);
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4;return [DC[0]+r*Math.cos(a),DC[1]+r*Math.sin(a),z]});
const ruiter=union([
  prism(sq(1.1),nap(10.5),nap(12.95)),
  hull([...ring(sq(1.1),nap(12.8)),...ring(sq(1.25),nap(12.95)),...ring(sq(1.25),nap(13.2))]),
  prism(sq(1.2),nap(13.2),nap(13.8)),
  prism(sq(.95),nap(13.8),nap(14.75)),
  hull([...ring(sq(.95),nap(14.5)),...ring(sq(1.2),nap(14.75)),...ring(sq(1.2),nap(15.3))]),
  hull([...oct(.78,nap(15.29)),...oct(.55,nap(15.75))]),
  hull([...oct(.55,nap(15.7)),[DC[0],DC[1],nap(19.3)]])]);

// Aanbouw van 1980 (BAG en 3D BAG, alles plat): de strook langs de zuidoostgevel met schuine dakranden van 38,5° naar de
// straat en het zuidoosten (3D BAG: vlak z = 0,556 u + 0,57 v + 5,75 en z = 0,812 v + 15,84, goot NAP +3,45) en een plat dak
// op NAP +5,12; het blok in de zuidoosthoek op NAP +5,08; achter het schip een plat dak op NAP +4,12 met een lagere strook
// met een V-vormige inham op NAP +3,57.
const strip=roofed([[3.38,-5.5],[3.38,-7.37],[11.43,-15.15],[28.65,-15.19],[28.65,-11.85],[28.32,-11.87],[22.87,-12.28],[22.87,-5.5]],
  [[.556,.57,nap(5.75)],[0,.812,nap(15.835)]],nap(5.12));
const seBlock=prism([[28.65,-18.1],[45.51,-18.13],[45.54,-6.59],[29.01,-6.71],[28.32,-11.87],[28.65,-15.19]],B,nap(5.08));
// (Onder de hogere blokken iets doorgetrokken, zodat de delen overlappen in plaats van langs een haarlijn te raken.)
const back=prism([[22.8,-1.14],[22.8,-12.6],[28.6,-12.2],[29.3,-6.9],[45.3,-6.9],[45.23,10.63],[37.23,10.65],[37.21,4.05],[36.8,-.82]],B,nap(4.12));
const backLow=prism([[37.45,4.05],[35.72,4.06],[32.49,.69],[29.16,3.89],[22.8,3.9],[22.8,-1.4],[37,-1.1]],B,nap(3.57));
// Lichtkap op het dak van het zuidoostblok (AHN 6,0..6,3 over u 42,5 .. 44, v -7,2 .. -6).
const hood=prism(rect(42.5,-7.2,44,-6),nap(4),nap(6.25));

let solid=union([nave,gutter(1),gutter(-1),cornerPier(1),cornerPier(-1),...lisenes,ruiter,strip,seBlock,back,backLow,hood]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP; rondboog als punt onder 45°, plafond onder 45°
// de muur in, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{arch=true,depth=.3,out=.4}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  const prof=arch?[[-r,z0,0],[r,z0,0],[r,z1-r,1],[0,z1,1],[-r,z1-r,1]]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
// Ronde nis (roosvenster): schuin cilindertje onder 45° de muur in.
const roundNiche=(c,n,d,zc,depth=.3)=>{const t=[-n[1],n[0]],pts=[];zc=nap(zc);
  for(let k=0;k<24;k++){const a=2*Math.PI*k/24,s=d/2*Math.cos(a),z=zc+d/2*Math.sin(a);
    for(const [dd,dz] of [[-.4,.4],[depth,-depth]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z+dz])}return hull(pts)};
const F=[-1,0],NW=[0,1],cuts=[];
// Voorgevel (foto recht van voren, 53,8 px/m op de gevelbreedte van 11,78 m): rondboogdeur van 1,7 m tot 3,9 m boven het
// maaiveld, twee hoge rondboogvensters van 1,45 m op v ±3,57 en het roosvenster van 1,9 m op 8,6 m boven het maaiveld.
cuts.push(opening([0,0],F,1.7,G+.05,G+3.9,{depth:.4}));
for(const v of [-3.57,3.57])cuts.push(opening([0,v],F,1.45,G+1.8,G+5.4));
cuts.push(roundNiche([0,0],F,1.9,G+8.6));
// Dakruiter: rondboogopeningen van de lantaarn aan vier kanten.
for(const [c,n] of [[[DC[0]-.95,0],F],[[DC[0]+.95,0],[1,0]],[[DC[0],.95],NW],[[DC[0],-.95],[0,-1]]])cuts.push(opening(c,n,1.0,13.85,14.45,{depth:.25,out:.05}));
// Noordwestgevel: zes smalle rondboogvensters van 0,9 m tussen de lisenen (foto's van de zijkant), van NAP +2,2 tot +6,4.
for(const u of [2.65,6.15,9.65,13.15,16.65,20.15])cuts.push(opening([u,W],NW,.9,2.2,6.4));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6..0,9 m buiten de voorgevel, de noordwestgevel, de aanbouw en de achterkant (AHN-DTM 0,42..0,59).
const gp=[[-.8,-4],[-.8,0],[-.8,4],[5,6.7],[12,6.7],[19,6.7],[41,11.4],[46.2,0],[46.2,-12],[37,-18.9],[20,-15.9],[2.6,-7]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Gereformeerde Kerk Ten Boer',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0009100007678862'],description:'Eclectische zaalkerk uit 1896 met een zadeldak met schild achter, een voorgevel met hoekpijlers, pinakels en roosvenster, een dakruiter met lantaarn en achtzijdige spits, lisenen langs de noordwestgevel en de platte aanbouw van 1980 langs de zuidoostkant en achter; oorsprong in het midden van de voorgevel, X-as langs de nok naar het noordoosten (de voorgevel staat naar -X, zuidwest).',realWorld:{groundNapM:G,ridgeNapM:12.27,eaveNapM:7.6,ruiterCorniceNapM:15.3,spireTopNapM:19.3,naveM:[22.87,11.78],annexRoofNapM:[3.57,4.12,5.12],built:1896,annex:1980,reliwiki:'01236'},sources:['https://reliwiki.nl/index.php/Ten_Boer,_Wigboldstraat_3_-_Gereformeerde_Kerk','https://commons.wikimedia.org/wiki/File:Overzicht_noordwestgevel_met_dakruiter_-_Ten_Boer_-_20364889_-_RCE.jpg','https://www.openstreetmap.org/way/52798893','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0009100007678862','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
