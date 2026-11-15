import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Protestantse kerk Eijsden (Wilhelminastraat 1, hoek Diepstraat, gemeente Eijsden-Margraten): voormalige hervormde kerk
// uit 1906 naar een ontwerp van J.M. Odinot, rijksmonument 499028. Eenbeukige zaalkerk van baksteen met neogotische
// spitsboogvensters en lisenen onder een zadeldak in Maasdekking, aan de straatkant (west) een vierkante toren die in de
// voorgevel staat, met de ingang onder de toren, een kroonlijst op een rondboogfries en een leien tentdak met vier
// dakkapelletjes. Naast de toren een smal voorportaal met aan weerszijden een lessenaarsdakje en een rond venster.
// Stelsel: u langs de nok van west (toren) naar oost, -7,15° vanaf oost (BAG-langsgevels -7,1 en -7,2°, 3D BAG-dakvlakken
// op azimut 8 en -172); v haaks naar het noorden; (0, 0) op RD 177348,020 / 309506,559 in de nok van het schip.
// z boven NAP +56,5 (AHN-DTM voor de toren 56,5, achter de oostgevel 57,0..57,1).
const slug='protestantse-kerk-eijsden',B=-.45,G=56.5,O=[177348.02,309506.559],ANG=-7.15*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=30,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const sq=(c,h)=>rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h);

// Schip (BAG: u -3,75 .. 5,86, v -3,31 .. 3,31): zadeldak met de nok op NAP +64,65 (3D BAG 64,67, AHN 64,5..64,8),
// helling 1,13 per m (3D BAG 48,1° en 48,6°, AHN 1,12 en 1,14), goot daardoor op NAP +60,91 (3D BAG 60,82..60,93).
const NR=nap(64.65),K=1.13,NW=3.31,NE=NR-K*NW,NU=[-3.75,5.86];
const nave=roofed(rect(NU[0],-NW,NU[1],NW),[[0,K,NR],[0,-K,NR]]);
// Topgevels met een afdekking die 0,35 m boven het dak uitsteekt (foto's), op de hoeken een lisene met een blok tot 0,5 m
// boven de goot.
const gables=[NU[0],NU[1]-.5].map(u=>roofed(rect(u,-NW,u+.5,NW),[[0,K,NR+.35],[0,-K,NR+.35]],30,NE-1));
const cornerBlocks=[];for(const u of [NU[0],NU[1]-.7])for(const s of [1,-1])cornerBlocks.push(prism(rect(u,s>0?NW-.5:-NW-.25,u+.7,s>0?NW+.25:-NW+.5),B,NE+.5));
// Goten langs de langsgevels: bovenkant 0,1 m boven de dakrand, 0,25 m uit de muur, onderkant onder 45° terug.
const gutter=(s,u0,u1,w,E)=>{const i=w-s*.05,o=w+s*.25;return hull([[u0,i,E-.4],[u1,i,E-.4],[u0,w,E-.4],[u1,w,E-.4],[u0,o,E-.15],[u1,o,E-.15],[u0,o,E+.1],[u1,o,E+.1],[u0,i,E+.1],[u1,i,E+.1]])};
const naveGutters=[gutter(1,NU[0]+.7,NU[1]-.7,NW,NE),gutter(-1,NU[0]+.7,NU[1]-.7,-NW,NE)];
// Drie traveeën (foto's van de noord- en zuidkant): lisenen van 0,7 m breed en 0,25 m diep tot de goot tussen de traveeën.
const PIL=[-.43,2.54],pilasters=[];
for(const s of [1,-1])for(const u of PIL)pilasters.push(prism(rect(u-.35,s>0?NW-.1:-NW-.25,u+.35,s>0?NW+.25:-NW+.1),B,NE-.05));

// Voorportaal naast de toren (BAG: u -5,34 .. -3,75, v -2,83 .. 2,98): lessenaarsdakjes in de helling van het schip, 0,25 m
// lager (AHN 61,2..61,9), met een afdekking van 0,3 m op de voorgevel (foto's).
const PU=[-5.34,NU[0]+.05],PW=2.9,PR=NR-.25;
const porch=roofed(rect(PU[0],-PW,PU[1],PW),[[0,K,PR],[0,-K,PR]]);
const porchCoping=roofed(rect(PU[0],-PW,PU[0]+.4,PW),[[0,K,PR+.3],[0,-K,PR+.3]],30,PR-K*PW-1);

// Toren (BAG: u -6,76 .. -3,75, v -1,43 .. 1,59): 3,0 m in het vierkant, kroonlijst op NAP +67,7 (AHN 67,7 vlak over
// 3,5 m), tentdak met een kleine knik aan de voet tot NAP +71,4 (AHN 70,9 op 0,3 m van de top, zonder windvaan).
const TU=[-6.76,-3.75],TC=[(TU[0]+TU[1])/2,0],TH=1.5,TE=nap(67.7),TT=nap(71.4);
const shaft=prism(sq(TC,TH),B,TE-.35);
const towerCor=hull([...at(sq(TC,TH),TE-.6),...at(sq(TC,TH+.25),TE-.35),...at(sq(TC,TH+.25),TE)]);
const RB=TH+.05,RK=TH-.2,ZK=TE+.4;
const spire=union([hull([...at(sq(TC,RB),TE-.05),...at(sq(TC,RK),ZK)]),hull([...at(sq(TC,RK),ZK-.01),[TC[0],TC[1],TT]])]);
// Dakkapelletjes midden op elk dakvlak (foto's): 0,9 m breed, wand tot 0,95 m boven de kroonlijst, zadeldakje tot 1,45 m.
const dormers=[[1,0],[-1,0],[0,1],[0,-1]].map(n=>{const t=[-n[1],n[0]],p=[];for(const d of [RB-.15,.4])for(const [s,z] of [[-.45,TE+.15],[.45,TE+.15],[.45,TE+.95],[0,TE+1.45],[-.45,TE+.95]])p.push([TC[0]+n[0]*d+t[0]*s,TC[1]+n[1]*d+t[1]*s,z]);return hull(p)});

let solid=union([nave,...gables,...cornerBlocks,...naveGutters,...pilasters,porch,porchCoping,shaft,towerCor,spire,...dormers]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het model-nul; spitsboog met een top van
// 60° en een plafond dat onder 45° de muur in loopt, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=[[-r,z0,0],[r,z0,0],[r,z1-r*1.2,1],[0,z1,1],[-r,z1-r*1.2,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const roundWindow=(c,n,r,zc,depth=.3)=>{const t=[-n[1],n[0]],pts=[];for(let k=0;k<16;k++){const a=2*Math.PI*k/16;for(const [dd,rr] of [[-.1,r+.1],[depth,r-depth]])pts.push([c[0]+t[0]*rr*Math.cos(a)-n[0]*dd,c[1]+t[1]*rr*Math.cos(a)-n[1]*dd,zc+rr*Math.sin(a)])}return hull(pts)};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0],cuts=[];
// Schip: één spitsboogvenster van 0,9 m per travee aan beide kanten (foto's: 1,2 tot 3,9 m).
for(const s of [1,-1])for(const u of [-1.915,1.055,4.025])cuts.push(opening([u,s*NW],[0,s],.9,1.2,3.9));
// Toren: deur met spitsboogbovenlicht van 1,5 m (tot 4,0 m), galmgaten van 0,9 m op de drie vrije zijden (6,6 tot 8,7 m).
cuts.push(opening([TU[0],TC[1]],W,1.5,.1,4.0,{depth:.4}));
cuts.push(opening([TU[0],TC[1]],W,.9,6.6,8.7),opening([TC[0],TH],N,.9,6.6,8.7),opening([TC[0],-TH],S,.9,6.6,8.7));
// Voorportaal: ronde vensters van 0,8 m in de voorgevel op 3,9 m.
for(const v of [-2.2,2.2])cuts.push(roundWindow([PU[0],v],W,.4,3.9));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de toren, het voorportaal, beide langsgevels en de oostgevel (AHN-DTM +56,5 voor de
// toren tot +57,0 achter de oostgevel).
const gp=[[-7.6,0],[-7.5,-1.2],[-7.5,1.2],[-6.0,-3.6],[-6.0,3.7],[-2,-4.1],[2,-4.1],[5,-4.1],[-2,4.1],[2,4.1],[6.7,-2],[6.7,2]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Protestantse kerk Eijsden',origin:O,xAxis:axis,groundOffsetMetres:-.45,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0905100000011699'],description:'Voormalige hervormde zaalkerk uit 1906 (J.M. Odinot) met lisenen en spitsboogvensters onder een zadeldak, een smal voorportaal met lessenaarsdakjes en ronde vensters en een vierkante toren in de voorgevel met kroonlijst en leien tentdak met vier dakkapelletjes; oorsprong in de nok van het schip, X-as langs de nok van de toren (west) naar de oostgevel.',realWorld:{groundNapM:G,naveRidgeNapM:64.65,naveEaveNapM:+(G+NE).toFixed(2),naveRoofSlopeDeg:48.5,naveM:[9.61,6.62],porchM:[1.59,5.8],towerM:[3.0,3.0],towerCorniceNapM:67.7,spireTopNapM:71.4,built:1906},sources:['https://nl.wikipedia.org/wiki/Protestantse_Kerk_(Eijsden)','https://monumentenregister.cultureelerfgoed.nl/monumenten/499028','https://commons.wikimedia.org/wiki/File:Eijsden_Hervormde_kerk_1.jpg','https://commons.wikimedia.org/wiki/File:Eijsden-Wilhelminastraat_1_(1).JPG','https://www.openstreetmap.org/way/274774762','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0905100000011699','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
