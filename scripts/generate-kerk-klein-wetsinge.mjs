import {union,hull,prism,rect,circle,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Kerk van Klein Wetsinge (Wetsinge, gemeente Het Hogeland): sobere neoclassicistische zaalkerk van P.M. Kruizinga (BAG-bouwjaar
// 1840, Wikipedia 1846), die de in 1840 gesloopte kerken van Sauwerd en Groot Wetsinge verving; 2011..2014 door de Stichting Oude
// Groninger Kerken gerestaureerd en verbouwd, met een uitkijkpunt in het dak. Bakstenen zaal van zes traveeën met lisenen en hoge
// rondboogvensters onder een zadeldak met een schild aan de westkant. De voorgevel staat op het oosten (naar de weg Sauwerd-Winsum):
// een topgevel met een middenrisaliet, een witte ingangspartij en daarboven een hoofdgestel met kroonlijst waarop de houten
// torenbekroning staat: een vierkante uurwerkkamer met wijzerplaten, een balustrade, een open achtkante klokkenkamer en een
// ingesnoerde achtkante spits met knop en windvaan.
// Stelsel: x (u) langs de nok naar het oosten, 6,07° vanaf oost (BAG-langsgevels 6,07..6,09°, nok in de 3D BAG 6,04°), y (v)
// haaks naar het noorden; (0, 0) op RD 231169,068 / 590984,695, het midden van het BAG-pand (19,51 bij 8,95 m).
// z boven NAP +0,8 (AHN-DTM rond de kerk 0,7..0,9).
const slug='kerk-klein-wetsinge',B=-.45,G=.8,O=[231169.068,590984.695],ANG=6.07*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const oct=(c,rin,z)=>circle(c,rin/Math.cos(Math.PI/8),8,Math.PI/8).map(([x,y])=>[x,y,z]);
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);

// Zaal (BAG u -9,75 .. 9,75, v -4,48 .. 4,48): zadeldak met de nok op NAP +11,2 (AHN 11,0..11,1, 3D BAG 11,27) midden boven de
// gevels, helling 1,08 per m (47°; AHN zuid en noord 1,08..1,13, 3D BAG 48° en 46,5°), muur tot NAP +6,36. Aan de westkant een
// schild van 1,25 per m (51°; 3D BAG 51,1°, AHN 1,2..1,3), dat de nok bij u -5,9 laat beginnen.
const L=9.75,W=4.48,K=1.08,KW=1.25,R=nap(11.2),EAVE=R-K*W;
const body=roofed(rect(-L,-W,L,W),[[0,K,R],[0,-K,R],[KW,0,EAVE+KW*L]]);
// Houten bakgoot op klossen langs de langsgevels en om het schild heen (foto's van de zijgevel): bovenkant NAP +6,5, 0,45 m buiten
// de muur, onderkant onder 45° terug tegen de muur. Aan de voorgevel loopt hij dood tegen de topgevel.
const GT=nap(6.5);
const gutter=hull([...at(rect(-L,-W,L,W),GT-.75),...at(rect(-L-.45,-W-.45,L,W+.45),GT-.3),...at(rect(-L-.45,-W-.45,L,W+.45),GT)]);
// Lisenen tussen de zes traveeën van 3,25 m (foto zijgevel) en op de hoeken, 0,3 m uit de muur, tot in de goot.
const pil=[];
for(const u of [-6.5,-3.25,0,3.25,6.5])for(const s of [-1,1])pil.push(prism(rect(u-.25,s>0?W-.05:-W-.3,u+.25,s>0?W+.3:-W+.05),B,GT-.4));
for(const s of [-1,1]){
  pil.push(prism(rect(-L-.3,s>0?W-.75:-W-.3,-L+.75,s>0?W+.3:-W+.75),B,GT-.4));
  pil.push(prism(rect(L-.75,s>0?W-.75:-W-.3,L+.3,s>0?W+.3:-W+.75),B,GT));
}
// Voorgevel (oost): topgevel 0,25 m boven het dakvlak, middenrisaliet van 3,3 m dat 0,3 m uitspringt tot onder het hoofdgestel
// (NAP +9,75; foto recht van voren: daar komen de schouders van de topgevel tegen het risaliet), en een witte ingangspartij van
// 2,2 m breed tot 4,0 m boven het maaiveld, 0,2 m voor het risaliet.
const eastGable=roofed(rect(L-.35,-W,L,W),[[0,K,R+.25],[0,-K,R+.25]]);
const risalit=prism(rect(L-.35,-1.65,L+.3,1.65),B,nap(9.75));
const portal=prism(rect(L+.3,-1.1,L+.5,1.1),B,4.0);
// Toren (AHN: hart op u 8,1, v 0; uurwerkkamer en balustrade NAP +12,0..14,2, 3D BAG plat dak 12,6; klokkenkamer 14,5..15,6; top
// 21,5): hoofdgestel van 3,3 m (zo breed als het risaliet) van NAP +9,0 (in het dak) tot 10,2 met een kroonlijst van 0,3 m tot 10,55, houten uurwerkkamer van
// 3,1 m tot 12,45 met een afdeklijst tot 12,6, de balustrade als dichte borstwering van 2,9 m tot 13,3, de achtkante klokkenkamer
// van 2,1 m tot 14,75 met een kroonlijst tot 15,0, en de ingesnoerde achtkante spits tot 20,4 met knop en naald tot 21,4.
const TC=[8.1,0],ENT=[6.4,-1.65,L+.3,1.65],ST=[6.55,-1.55,9.65,1.55];
const entablature=prism(rect(...ENT),nap(9.0),nap(10.2));
const cornice=hull([...at(rect(...ENT),nap(10.15)),...at(grow(ENT,.3),nap(10.45)),...at(grow(ENT,.3),nap(10.55))]);
const stage=prism(rect(...ST),nap(10.5),nap(12.4));
const stageCap=hull([...at(rect(...ST),nap(12.3)),...at(grow(ST,.12),nap(12.45)),...at(grow(ST,.12),nap(12.6))]);
const parapet=prism(rect(6.65,-1.45,9.55,1.45),nap(12.55),nap(13.3));
const lantern=hull([...oct(TC,1.05,nap(13.25)),...oct(TC,1.05,nap(14.75))]);
const lanternCap=hull([...oct(TC,1.05,nap(14.7)),...oct(TC,1.22,nap(14.9)),...oct(TC,1.22,nap(15.0))]);
const SPIRE=[[1.22,15.0],[.95,15.3],[.78,15.7],[.07,20.4]];
const spire=union(SPIRE.slice(1).map(([r,z],k)=>hull([...oct(TC,SPIRE[k][0],nap(SPIRE[k][1])),...oct(TC,r,nap(z))])));
const finial=hull([...oct(TC,.07,nap(20.35)),...oct(TC,.3,nap(20.6)),...oct(TC,.3,nap(20.75)),[TC[0],TC[1],nap(21.4)]]);
// Wijzerplaten van 1,1 m op de oost-, zuid- en noordzijde van de uurwerkkamer, 0,12 m voor het houtwerk (onderkant onder 45°).
const dial=(c,n)=>{const t=[-n[1],n[0]],pts=[];for(const s of [-.55,.55])for(const [d,z0] of [[-.05,-.55],[.12,-.38]])for(const z of [z0,.55])pts.push([c[0]+t[0]*s+n[0]*d,c[1]+t[1]*s+n[1]*d,nap(11.5)+z]);return hull(pts)};
const dials=[dial([9.65,0],[1,0]),dial([TC[0],-1.55],[0,-1]),dial([TC[0],1.55],[0,1])];
// Uitkijkpunt (2011..2014) op het zuidelijke dakvlak naast het schild: kap van 2,0 m breed met een vlak dak op NAP +10,6 en een
// schuin glasvlak tot v -2,4 (luchtfoto: lichte kap met glas aan de zuidkant; AHN 10,3..10,6 bij u -6,5..-5, v -1,5..-1).
const lookout=hull([-6.6,-4.6].flatMap(u=>[[u,-2.4,nap(8.3)],[u,-2.0,nap(10.6)],[u,-.3,nap(10.6)],[u,-.3,nap(8.3)]]));

let solid=union([body,gutter,...pil,eastGable,risalit,portal,entablature,cornice,stage,stageCap,parapet,lantern,lanternCap,spire,finial,...dials,lookout]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het modelmaaiveld; rondboog met een punt onder 45°
// en een plafond dat onder 45° de muur in loopt, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=[[-r,z0,0],[r,z0,0],[r,z1-r,1],[0,z1,1],[-r,z1-r,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const S=[0,-1],N=[0,1],E=[1,0],Wd=[-1,0],cuts=[];
// Langsgevels: per travee een rondboogvenster van 1,1 m van 2,0 tot 5,0 m boven het maaiveld (foto zijgevel; in de westelijke
// travee een dichtgezette nis van dezelfde maat).
for(const u of [-8.125,-4.875,-1.625,1.625,4.875,8.125])cuts.push(opening([u,-W],S,1.1,2.0,5.0),opening([u,W],N,1.1,2.0,5.0));
// Westgevel onder het schild: twee rondboognissen (alleen schuin op de foto van de zijgevel te zien).
for(const v of [-2.4,2.4])cuts.push(opening([-L,v],Wd,1.1,2.0,5.0));
// Voorgevel (foto recht van voren, 106 px/m): twee rondboogvensters van 1,15 m van 2,0 tot 4,75 m, de deur met bovenlicht van
// 1,2 m tot 3,5 m in de ingangspartij, en een rondboogvenster van 0,8 m van 6,3 tot 7,45 m in het risaliet.
for(const v of [-2.9,2.9])cuts.push(opening([L,v],E,1.15,2.0,4.75));
cuts.push(opening([L+.5,0],E,1.2,0,3.5,{depth:.45}),opening([L+.3,0],E,.8,6.3,7.45));
// Klokkenkamer: rondboognis van 0,5 m in elk van de acht vlakken (in werkelijkheid open galmgaten).
for(let k=0;k<8;k++){const a=k*Math.PI/4,n=[Math.cos(a),Math.sin(a)];cuts.push(opening([TC[0]+1.05*n[0],TC[1]+1.05*n[1]],n,.5,nap(13.45),nap(14.55),{depth:.25}))}
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,8 m buiten de langsgevels en voor beide kopse kanten (west 0,75 m buiten de goot, oost voor de ingang).
const gp=[[-8,-5.3],[-4,-5.3],[0,-5.3],[4,-5.3],[8,-5.3],[-8,5.3],[-4,5.3],[0,5.3],[4,5.3],[8,5.3],[-10.6,-2.5],[-10.6,2.5],[10.9,-2.5],[10.9,2.5]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Kerk van Klein Wetsinge',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0053100000001837'],description:'Neoclassicistische zaalkerk van zes traveeën met lisenen en rondboogvensters onder een zadeldak met westelijk schild en bakgoot, een uitkijkpunt in het zuidelijke dakvlak, en een oostelijke voorgevel met middenrisaliet, ingangspartij en hoofdgestel waarop een houten uurwerkkamer met wijzerplaten, borstwering, achtkante klokkenkamer en ingesnoerde achtkante spits staan; oorsprong in het midden van het pand, X-as langs de nok naar het oosten (de voorgevel en de toren staan naar +X).',realWorld:{groundNapM:G,ridgeNapM:11.2,eaveNapM:6.36,gutterNapM:6.5,roofSlopeDeg:47,hipSlopeDeg:51,naveM:[19.51,8.95],corniceNapM:10.55,clockStageTopNapM:12.6,belfryTopNapM:15.0,spireTopNapM:20.4,finialTopNapM:21.4,built:1840,architect:'P.M. Kruizinga'},sources:['https://nl.wikipedia.org/wiki/Kerk_van_Klein_Wetsinge','https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Wetsinge)','https://www.openstreetmap.org/way/51880955','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0053100000001837','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
