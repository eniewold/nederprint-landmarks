import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Gereformeerde Kerk Vlagtwedde (gemeente Westerwolde), Vledderkamp 60, Reliwiki 01310: zaalkerk uit 1920 met een vierkante
// geveltoren midden voor de noordgevel; geen monumentstatus (alleen het orgel is rijksmonument 460737). Achter de zaal een
// lagere aanbouw met een dwars zadeldak en een strook met een langskap langs de westkant, en oost een platte aanbouw.
// Stelsel: u langs de nok naar het noorden (RD 91,81° vanaf oost, uit de BAG-langsgevels), v haaks naar het westen;
// (u, v) = (0, 0) op RD 272193,34 / 561100,00, de top van de voorgevel en de oorsprong van het model.
// z boven het maaiveld op NAP +3,85 (AHN-DTM rond de kerk 3,7..4,0).
const slug='gereformeerde-kerk-vlagtwedde',B=-.5,G=3.85,O=[272193.34,561100.00],ANG=91.81*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const ring=(pts,z)=>pts.map(([x,y])=>[x,y,z]),grow=([[x0,y0],,[x1,y1]],d)=>rect(x0-d,y0-d,x1+d,y1+d);

// Zaal (BAG u -16,3 .. 0; muren op v ±5,0): zadeldak van 45° (AHN: hellingen 1,000 en 0,998 per m, rms 0,05), nok NAP +13,35
// (AHN 13,34, 3D BAG 13,35), voor en achter een topgevel met een verhoogde rand (foto's: stenen dekplaat boven de pannen).
const L=16.3,W=5.0,RZ=nap(13.35),EZ=RZ-W;
const hall=roofed(rect(-L,-W,0,W),[[0,1,RZ],[0,-1,RZ]]);
const verge=(u0,u1)=>roofed(rect(u0,-W,u1,W),[[0,1,RZ+.4],[0,-1,RZ+.4]]);
// Bakgoten van 0,3 m langs de langsgevels, onderkant onder 45° tegen de muur; oost alleen langs het vrije deel van de gevel.
const gutter=(s,u0)=>hull([u0,0].flatMap(u=>[[u,s*W,EZ-.4],[u,s*(W+.3),EZ-.1],[u,s*(W+.3),EZ+.05],[u,s*(W-.3),EZ+.3]]));
// Lisenen van 0,6 m breed en 0,25 m diep op de hoeken en tussen de vier traveeën (foto's van de westgevel), tot onder de goot.
const LIS=[[-.6,0],[-4.38,-3.78],[-8.45,-7.85],[-12.53,-11.93],[-L,-L+.6]];
const lisenes=[...LIS.map(([a,b])=>prism(rect(a,W-.05,b,W+.25),B,EZ-.4)),
  ...LIS.slice(0,4).map(([a,b])=>prism(rect(a,-W-.25,b,-W+.05),B,EZ-.4))];

// Geveltoren (BAG: 3,18 m breed, 1,86 m voor de gevel): onderbouw tot NAP +11,4 met een schuine afdekking tot NAP +12,1
// (AHN 11,3 voor de toren), smallere schacht van 2,3 m tot NAP +15,0 (foto recht van voren: 0,75 van de onderbouw; AHN-top
// rond u 0,4), kroonlijst tot NAP +15,3 (AHN 15,0..15,6) en een vierzijdige spits met uitzwenkende voet tot NAP +18,4 (AHN-max
// 18,2; foto's: vlakken evenwijdig aan de torengevels, graten op de hoeken). Een luifel van 4,2 m breed en 0,5 m diep rond de
// voor- en zijkanten van de onderbouw op NAP +7,1 .. +8,4 (foto recht van voren).
const LT=rect(-.3,-1.6,1.86,1.6),UT=rect(-.75,-1.15,1.55,1.15),TC=[.4,0];
const sq=h=>rect(TC[0]-h,TC[1]-h,TC[0]+h,TC[1]+h);
const tower=union([
  prism(LT,B,nap(11.4)),
  hull([...ring(LT,nap(11.25)),...ring(grow(LT,.15),nap(11.4)),...ring(grow(LT,.15),nap(11.6)),...ring(grow(UT,.02),nap(12.1))]),
  prism(UT,nap(9),nap(15.0)),
  hull([...ring(UT,nap(14.85)),...ring(grow(UT,.15),nap(15.0)),...ring(grow(UT,.15),nap(15.3))]),
  hull([...ring(sq(1.32),nap(15.29)),...ring(sq(1.06),nap(15.65))]),
  hull([...ring(sq(1.06),nap(15.6)),[TC[0],TC[1],nap(18.4)]]),
  hull([...ring(rect(-.1,-1.6,1.86,1.6),nap(7.1)),...ring(rect(-.1,-2.1,2.36,2.1),nap(7.6)),...ring(rect(-.1,-2.1,2.36,2.1),nap(7.75)),...ring(rect(-.1,-1.6,1.86,1.6),nap(8.4))])]);

// Aanbouw achter (BAG u -24,99 .. -16,3) met de dakvlakken uit het AHN en de 3D BAG:
// - dwars zadeldak van 33° over de volle breedte tot v -11,14, nok NAP +9,20 op u -21,6 (AHN: z = 0,648 u + 23,20 en
//   z = -0,652 u - 4,89), oost een topgevel;
// - strook langs de westkant (v -1,6 .. 4,07) met een langskap van 45° en nok NAP +9,54 op v 1,24 (3D BAG), zuid een topgevel;
// - platte aanbouw oost en achter de zaal op NAP +6,85 (AHN 6,81..6,9).
const cross=roofed(rect(-24.75,-11.14,-18.14,1.24),[[.648,0,23.197-G],[-.652,0,-4.885-G]]);
const strip=roofed(rect(-24.99,-1.6,-16.35,4.07),[[0,-1,nap(9.54)+1.24],[0,1,nap(9.54)-1.24]]);
const flat=prism([[-18.14,-10.99],[-11.88,-11.17],[-11.75,-4.9],[-16.4,-4.9],[-16.4,-1.4],[-18.2,-1.4]],B,nap(6.85));

let solid=union([hall,verge(-.45,0),verge(-L,-L+.45),gutter(1,-L),gutter(-1,-11.75),...lisenes,tower,cross,strip,flat]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het maaiveld; plafond onder 45° de muur in.
const opening=(c,n,w,z0,z1,{depth=.3,out=.4}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of [[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]])
    pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const N=[1,0],Wn=[0,1],E=[0,-1],cuts=[];
// Voorgevel (foto recht van voren, geschaald op de gevelbreedte van 10 m en de goot): deur van 1,6 m in de toren, twee
// vensters van 1,9 m beneden en twee van 1,1 m hoger in de topgevel.
cuts.push(opening([1.86,0],N,1.6,.05,2.75,{depth:.35}));
for(const v of [-3.35,3.35])cuts.push(opening([0,v],N,1.9,1.55,2.95));
for(const v of [-2.95,2.95])cuts.push(opening([0,v],N,1.1,4.1,5.5));
// Toren: zijvensters onder de luifel, vensters boven de luifel (voor 1,0 m, zij 0,7 m) en galmgaten in de schacht.
for(const s of [-1,1])cuts.push(opening([.95,s*1.6],[0,s],.9,1.4,2.9),opening([.95,s*1.6],[0,s],.7,5.0,7.0),opening([TC[0],s*1.15],[0,s],.7,8.9,10.6,{depth:.25}));
cuts.push(opening([1.86,0],N,1.0,5.0,7.0),opening([1.55,0],N,.7,8.9,10.6,{depth:.25}));
// Zaal: grote vensters van 1,8 m in elke travee (west vier, oost drie naast de platte aanbouw).
for(const u of [-2.04,-6.12,-10.2,-14.27])cuts.push(opening([u,W],Wn,1.8,1.75,3.9));
for(const u of [-2.04,-6.12,-10.2])cuts.push(opening([u,-W],E,1.8,1.75,3.9));
// Westgevel van de aanbouw: vier kleine vensters van 0,85 m (foto van de westkant).
for(const u of [-17.6,-19.35,-21.1,-22.9])cuts.push(opening([u,4.07],Wn,.85,1.0,2.45,{depth:.25}));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,7 m buiten de voorgevel, de toren, beide langsgevels, de aanbouw en de achterkant (AHN-DTM 3,6..4,0).
const gp=[[-3,5.7],[-10,5.7],[-21,4.8],[-25.7,1],[-25.5,-7],[-21,-11.8],[-15,-11.8],[-8,-5.7],[-2,-5.7],[.7,3.5],[.7,-3.5],[2.6,0]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Gereformeerde Kerk Vlagtwedde',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0048100000002317'],description:'Zaalkerk uit 1920 onder een zadeldak van 45° met verhoogde topgevels, lisenen en grote vensters, een vierkante geveltoren met luifel, smallere schacht en vierzijdige spits met uitzwenkende voet, en achter een lagere aanbouw met dwars zadeldak, langskap en platte vleugel; oorsprong in de top van de voorgevel, X-as langs de nok naar het noorden (de toren staat aan +X).',realWorld:{groundNapM:G,ridgeNapM:13.35,eaveNapM:8.35,towerBodyNapM:11.4,towerCorniceNapM:15.3,spireTopNapM:18.4,hallM:[16.3,10.0],annexRidgeNapM:[9.2,9.54],flatAnnexNapM:6.85,built:1920,reliwiki:'01310'},sources:['https://reliwiki.nl/index.php/Vlagtwedde,_Vledderkamp_60_-_Gereformeerde_Kerk','https://www.openstreetmap.org/way/286762104','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0048100000002317','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
