import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Andreaskerk Westeremden (gemeente Eemsdelta), rijksmonument 34513, op een wierde van ruim 5 m: restant van een
// romanogotische kruiskerk (na de brand van 1238, ingewijd 1259). Het dwarsschip is in de 15e eeuw afgebroken; aan de
// zuidkant staat nog de dichtgezette spitsboog ervan in de gevel. De zadeldaktoren van 33 m is in 1808 gesloopt en vervangen
// door een dakruiter op de westgevel: een vierkante, met leien beklede voet met twee galmgaten per zijde en uurwerk, een
// kroonlijst en een vierkante naaldspits met klokvormige voet, knop en windvaan. Eenbeukig schip met rechtgesloten koor onder
// één doorlopend zadeldak (geen steunberen), oostgevel met twee rijen rondboognissen, drie spitsboogvensters per langsgevel,
// hooggeplaatste dichtgezette romaanse vensters, een ingang met wit omlijst portaal in de noordgevel en een rondboogdeur in de
// westgevel.
// Stelsel: x (u) langs de nok naar het oosten, 12,6° vanaf oost (BAG-langsgevels 12,2° en 13,1°, dakvlakken in de 3D BAG
// 12,5..12,7°), y (v) haaks naar het noorden; (0, 0) op RD 243199,89 / 596053,88, het midden van de BAG-contour
// (28,6 x 10,8 m). z boven NAP +5,45 (AHN-DTM rond de kerk: west 5,5, zuid 5,6..5,7, noord 5,4..5,5, oost 5,3..5,4).
const slug='andreaskerk-westeremden',B=-.45,G=5.45,O=[243199.89,596053.88],ANG=12.6*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const sq=(c,h,z)=>rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h).map(([x,y])=>[x,y,z]);

// Schip en koor (BAG u -14,3 .. 14,3, v -5,4 .. 5,4): één zadeldak, nok NAP +20,0 (AHN 19,96..20,0 over de hele lengte, 3D BAG
// 20,0..20,05) midden boven de gevels, helling 1,28 per m (52°; AHN zuid 1,28, noord 1,29, 3D BAG 52,0° beide kanten); muur tot
// NAP +13,1 waar het dakvlak de gevel snijdt (3D BAG-goot 12,85..13,3; foto zuidgevel ~8 m boven het maaiveld).
const L=14.3,W=5.4,K=1.28,R=nap(20.0);
const body=roofed(rect(-L,-W,L,W),[[0,K,R],[0,-K,R]]);
// Bakgoot langs beide langsgevels (wit, op klossen; foto's): bovenkant NAP +13,3, 0,35 m buiten de muur, onderkant onder 45°
// terug tegen de muur.
const GT=nap(13.3);
const gutter=s=>{const vin=(R-GT)/K,pts=[];for(const u of [-L,L])for(const [v,z] of [[vin-.05,GT],[W+.35,GT],[W+.35,GT-.3],[W,GT-.65],[vin-.05,GT-.65]])pts.push([u,s*v,z]);return hull(pts)};
// Topgevels: 0,3 m boven het dakvlak, 0,7 m dik (foto's van west en oost: de gevels steken als een smalle rand boven de pannen).
const westGable=roofed(rect(-L,-W,-L+.7,W),[[0,K,R+.3],[0,-K,R+.3]]);
const eastGable=roofed(rect(L-.7,-W,L,W),[[0,K,R+.3],[0,-K,R+.3]]);
// Wit omlijst portaal voor de ingang in de noordgevel (foto's van noord en noordwest): 2,3 m breed, 0,3 m voor de muur, tot
// 3,1 m boven het maaiveld, bovenkant onder 45° terug de muur in.
const PU=-8.7;
const portal=hull([PU-1.15,PU+1.15].flatMap(u=>[[u,W-.1,B],[u,W+.3,B],[u,W+.3,3.0],[u,W-.1,3.4]]));
// Lisene in de noordgevel ten westen van het middelste venster (foto noordnoordwest): 0,9 m breed, 0,3 m voor de muur, van de
// voet tot onder de goot, kop onder 45°.
const lisene=hull([-7.75,-6.85].flatMap(u=>[[u,W-.1,B],[u,W+.3,B],[u,W+.3,6.9],[u,W-.1,7.3]]));

// Dakruiter (AHN-DSM: hart op u -11,95, v 0; voet 3,0 m in het vierkant, kroonlijst 3,4 m tot NAP +21,9..22,4, spits tot NAP
// +28,4 in het 0,5 m-raster; foto's van zuidwest voor galmgaten, kroonlijst en klokvormige spitsvoet; de luchtfoto toont vier
// dakvlakken): vierkante voet tot NAP +21,6, kroonlijst met onderkant onder 45° tot 21,9, klokvormige voet van de spits tot
// 1,1 m halve breedte op 23,0, vierkante naald tot 28,6, knop en windvaan als dunne naald tot 30,0 (niet breder dan de
// spits eronder, zodat hij zonder steun print).
const DC=[-11.95,0];
const ruiterBase=prism(rect(DC[0]-1.5,-1.5,DC[0]+1.5,1.5),nap(16),nap(21.6));
const cornice=hull([...sq(DC,1.5,nap(21.55)),...sq(DC,1.7,nap(21.75)),...sq(DC,1.7,nap(21.9))]);
const bell=hull([...sq(DC,1.7,nap(21.85)),...sq(DC,1.1,nap(23.0))]);
const needle=hull([...sq(DC,1.1,nap(22.95)),[DC[0],DC[1],nap(28.6)]]);
const finial=hull([...sq(DC,.11,nap(28.0)),[DC[0],DC[1],nap(30.0)]]);

let solid=union([body,gutter(1),gutter(-1),westGable,eastGable,portal,lisene,ruiterBase,cornice,bell,needle,finial]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het modelmaaiveld; rondboog (punt onder 45°) of
// spitsboog (schouders op 1,5 r onder de top), plafond onder 45° de muur in, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{arch='round',depth=.3,out=.1}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const sh=arch==='lancet'?1.5*r:r;
  const prof=[[-r,z0,0],[r,z0,0],[r,z1-sh,1],[0,z1,1],[-r,z1-sh,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const S=[0,-1],N=[0,1],E=[1,0],Wd=[-1,0],cuts=[];
// Langsgevels (zuidgevel recht van voren en noordgevel van noordnoordwest, perspectief gecorrigeerd): drie spitsboogvensters
// tegenover elkaar op u -4,35, 3,3 en 10,15, zuid 1,4..1,6 m breed van 2,5 tot 6,75 m, noord 1,6 m (witte dagkanten) van 1,9 tot
// 6,75 m boven het maaiveld (het middelste zuidvenster 0,6 m diep, het staat in de dwarsschipnis).
for(const [u,w,d] of [[-4.35,1.4,.3],[3.3,1.5,.6],[10.15,1.6,.3]])cuts.push(opening([u,-W],S,w,2.5,6.75,{arch:'lancet',depth:d}),opening([u,W],N,1.6,1.9,6.75,{arch:'lancet'}));
// Dichtgezette romaanse vensters hoog in de muur: zuid u -10,35 (1,1 m), noord u -11,0 (1,0 m) en u -2,75 (0,8 m), 4,4 .. 7,0 m.
cuts.push(opening([-10.35,-W],S,1.1,4.4,7.0),opening([-11.0,W],N,1.0,4.4,7.0),opening([-2.75,W],N,.8,4.4,7.0));
// Zuidgevel: dichtgezette spitsboog van het afgebroken zuidelijke dwarsschip (u 2,2 .. 6,2, top 7,1 m) als ondiepe nis, met
// daarin een laag spitsboognisje (u 5,7, 0,8 m, 1,35 .. 2,9 m); twee hoge blinde panelen met visgraatmetselwerk bij de oosthoek
// (u 11,65 en 12,65). Noordgevel: dezelfde panelen naast het oostelijke venster (u 8,7 en 11,6).
cuts.push(opening([4.2,-W],S,4.0,.9,7.1,{arch:'lancet',depth:.3}),opening([5.7,-W],S,.8,1.35,2.9,{arch:'lancet',depth:.6}));
for(const u of [11.65,12.65])cuts.push(opening([u,-W],S,.7,4.4,7.0));
for(const u of [8.7,11.6])cuts.push(opening([u,W],N,.6,4.4,7.0));
// Ingang in het portaal: rondboogdeur van 1,1 m tot 2,2 m.
cuts.push(opening([PU,W+.3],N,1.1,0,2.2,{depth:.7}));
// Westgevel (foto's van noordwest en zuidwest): rondboogdeur van 1,5 m tot 3,1 m in het midden, twee rondboogvensters van 0,9 m
// op v ±1,9 van 5,4 tot 7,0 m, en een galmgat van 0,7 m hoog in de top (11,2 .. 12,5 m).
cuts.push(opening([-L,0],Wd,1.5,0,3.1,{depth:.5}),opening([-L,-1.9],Wd,.9,5.4,7.0),opening([-L,1.9],Wd,.9,5.4,7.0),opening([-L,0],Wd,.7,11.2,12.5));
// Oostgevel (foto's van noordoost, perspectief gecorrigeerd): onder zes rondboognissen van 3,2 m tot 6,4..6,8 m, oplopend in
// breedte naar het noorden; in de top vijf getrapte rondboognissen van 8,0 m tot 10,6 / 11,6 / 12,2 m en twee lage zijnissen.
for(const [v,w,z1] of [[-4.2,.8,6.4],[-2.85,.8,6.5],[-1.45,1.2,6.5],[.1,1.3,6.8],[1.7,1.3,6.7],[3.4,1.1,6.7]])cuts.push(opening([L,v],E,w,3.2,z1));
for(const [v,z1] of [[-3.4,9.6],[-2.2,10.6],[-1.1,11.6],[0,12.2],[1.1,11.6],[2.2,10.6],[3.4,9.6]])cuts.push(opening([L,v],E,.9,8.0,z1));
// Dakruiter: twee rondboog-galmgaten van 0,55 m per zijde (zuid, noord, oost; aan de westkant staan ze achter de geveltop),
// NAP +18,7 .. 20,2.
for(const s of [-.55,.55]){cuts.push(opening([DC[0]+s,DC[1]-1.5],S,.55,nap(18.7),nap(20.2),{depth:.3}),opening([DC[0]+s,DC[1]+1.5],N,.55,nap(18.7),nap(20.2),{depth:.3}),opening([DC[0]+1.5,DC[1]+s],E,.55,nap(18.7),nap(20.2),{depth:.3}))}
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,75 m buiten de langsgevels (aan de noordkant naast het portaal) en 0,75 m voor beide topgevels.
const gp=[[-12,-6.15],[-5,-6.15],[2,-6.15],[9,-6.15],[13,-6.15],[-12,6.15],[-5,6.15],[2,6.15],[9,6.15],[13,6.15],[-15.05,-3],[-15.05,3],[15.05,-3],[15.05,3]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Andreaskerk Westeremden',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0024100000148019'],description:'Eenbeukige romanogotische kerk op een wierde met rechtgesloten koor onder één zadeldak, verhoogde topgevels, oostgevel met twee rijen rondboognissen, drie spitsboogvensters per langsgevel, de dichtgezette dwarsschipboog in de zuidgevel, een portaal in de noordgevel en een dakruiter met galmgaten, kroonlijst en vierkante naaldspits op de westgevel; oorsprong in het midden van het pand, X-as langs de nok naar het oosten (de dakruiter staat naar -X, west).',realWorld:{groundNapM:G,ridgeNapM:20.0,eaveNapM:13.1,gutterNapM:13.3,roofSlopeDeg:52,naveM:[28.6,10.8],dakruiterCorniceNapM:21.9,spireNapM:28.6,vaneTopNapM:30.0,built:'1238..1259, dakruiter 1808',rijksmonument:34513},sources:['https://nl.wikipedia.org/wiki/Andreaskerk_(Westeremden)','https://commons.wikimedia.org/wiki/Category:Andreaskerk,_Westeremden','https://www.openstreetmap.org/way/50984620','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0024100000148019','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
