import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Martinuskerk Eijsden (Breust, Sint Martinusstraat 3, gemeente Eijsden-Margraten): rooms-katholieke kerk, rijksmonument
// 15487. Laatgotische mergelstenen toren van circa 1500 in vier geledingen, in 1892 gerestaureerd en bekroond met een
// achtkante leien naaldspits op een uitgezwenkte vierkante voet met vier wijzergeveltjes; driebeukig schip van 1722 met een
// lichtbeuk uit 1851, zijbeuken onder lessenaarsdaken (de zuidbeuk breder dan de noordbeuk), een halfronde koorsluiting uit
// 1851 onder een halve kegel, sacristieën in het verlengde van de zijbeuken en tegen de noordkant van het koor een
// neogotische grafkapel uit 1879.
// Stelsel: u langs de nok van de toren (west) naar het koor (oost), 2,0° vanaf oost (3D BAG-dakvlakken op azimut 178 en -2,
// vlakfit op het AHN-DSM van het noordelijke dakvlak 2,1°); v haaks naar het noorden; (0, 0) op RD 177795,017 / 309897,5 in
// de nok van het schip. z boven NAP +53,75 (AHN-DTM rond de kerk +53,5 tot +54,0; 3D BAG-maaiveld 53,68).
const slug='sint-martinuskerk-eijsden',B=-.45,G=53.75,O=[177795.017,309897.5],ANG=2.0*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);
const oct=(c,r,ph=Math.PI/8)=>Array.from({length:8},(_,k)=>[c[0]+r*Math.cos(ph+k*Math.PI/4),c[1]+r*Math.sin(ph+k*Math.PI/4)]);
const arc=(c,r,a0,a1,n)=>Array.from({length:n+1},(_,k)=>{const a=a0+(a1-a0)*k/n;return [c[0]+r*Math.cos(a),c[1]+r*Math.sin(a)]});

// Schip (BAG-contour bij de koorsluiting v -3,78 .. 4,0; 3D BAG-goten op v ±4,0..4,3): muren op v ±3,9, van de toren (u -16,73)
// tot het begin van de sluiting op u 15,1. Zadeldak met de nok op NAP +69,35 (AHN 69,3..69,47, 3D BAG 69,32), helling 1,29 per
// m (3D BAG 52,7°, AHN-vlakfit 51,8°), goot daardoor op NAP +64,32 aan de muur.
const NR=nap(69.35),K=1.29,NW=3.9,NE=NR-K*NW,NU=[-16.73,15.1];
const nave=roofed(rect(NU[0],-NW,NU[1],NW),[[0,K,NR],[0,-K,NR]]);
// Goten op een kraag van 45°: bovenkant 0,1 m boven de dakrand, 0,3 m uit de muur.
const gutter=(s,u0,u1,w,E)=>{const i=w-s*.05,o=w+s*.3;return hull([[u0,i,E-.45],[u1,i,E-.45],[u0,w,E-.45],[u1,w,E-.45],[u0,o,E-.15],[u1,o,E-.15],[u0,o,E+.1],[u1,o,E+.1],[u0,i,E+.1],[u1,i,E+.1]])};
const naveGutters=[gutter(1,NU[0],NU[1],NW,NE),gutter(-1,NU[0],NU[1],-NW,NE)];
// Halfronde koorsluiting (BAG: middelpunt u 15,1, straal 3,9 tot u 19,0) onder een halve kegel met dezelfde helling als het
// schip tot in de nok (3D BAG-kegelvlakken 51,8..53,6°, goot 63,95..64,5).
const AC=[NU[1],0],apsePts=arc(AC,NW,-Math.PI/2,Math.PI/2,24);
const apse=hull([...at(apsePts,B),...at(apsePts,NE),[AC[0],AC[1],NR]]);
const apseCor=hull([...at(arc(AC,NW-.05,-Math.PI/2,Math.PI/2,24),NE-.45),...at(arc(AC,NW+.3,-Math.PI/2,Math.PI/2,24),NE-.15),...at(arc(AC,NW+.3,-Math.PI/2,Math.PI/2,24),NE+.1)]).intersect(prism(rect(AC[0],-5,AC[0]+5,5),0,20));
// Schoorsteen tegen de noordelijke lichtbeukmuur (AHN-DSM 69,2 op u 9..10, v 4..5; foto vanaf het noorden).
const chimney=prism(rect(9.05,3.75,10.0,4.75),B,nap(69.2));

// Zijbeuken met de sacristieën in hun verlengde (BAG): zuid u -17,0 .. 14,87 tot de buitenmuur op v -8,37 (west) .. -8,67
// (oost), lessenaarsdak van NAP +61,91 tegen de lichtbeuk naar +59,77 aan de buitenmuur (AHN 0,467 per m, 3D BAG 25,8°);
// noord u -16,76 .. 14,85 tot v 7,91 .. 8,15, van NAP +61,9 naar +59,8 (AHN 0,5 per m, 3D BAG 27,6°).
const KS=.467,KN=.5,SR=nap(61.91),NRr=nap(61.9);
const aisleS=roofed([[-17.0,-3.6],[14.87,-3.6],[14.87,-8.67],[-17.0,-8.37]],[[0,KS,SR+KS*NW]]);
const aisleN=roofed([[-16.76,3.6],[14.85,3.6],[14.85,8.15],[-16.76,7.91]],[[0,-KN,NRr+KN*NW]]);
const wallS=u=>-8.37-.3*(u+17.0)/31.87,wallN=u=>7.91+.24*(u+16.76)/31.61;

// Grafkapel van 1879 tegen de noordkant van het koor (BAG u 11,11 .. 14,85 tot v 10,15): zadeldak met de nok haaks op de kerk
// (3D BAG: nok NAP +59,5 aan de voorgevel, goten +56,5..56,6), topgevel naar het noorden met een spitsboogportaal en
// hoekpinakels (foto van de noordoostkant).
const GU=[11.11,14.85],GC=(GU[0]+GU[1])/2,GV=10.15,GE=nap(56.6),GR=nap(59.45),KG=(GR-GE)/((GU[1]-GU[0])/2);
const chapel=roofed(rect(GU[0],7.6,GU[1],GV),[[KG,0,GR-KG*GC],[-KG,0,GR+KG*GC]]);
const pinnacles=[GU[0]+.45,GU[1]-.45].map(u=>union([prism(rect(u-.45,GV-.75,u+.45,GV+.15),B,GE+.75),hull([...at(rect(u-.45,GV-.75,u+.45,GV+.15),GE+.75),[u,GV-.3,GE+1.95]])]));

// Toren (BAG u -23,95 .. -16,73, v -4,25 .. 3,6, 7,2 bij 7,85 m): mergel in vier geledingen met lijsten op 8,6, 14,0 en 18,3 m
// (foto's van zuidwest en zuid, geschat), plint van breuksteen tot 1,6 m; kroonlijst op NAP +76,0 (AHN-DSM 75,9..76,3 langs de
// rand, 0,4 m buiten de muren). Daarop een uitgezwenkte vierkante voet die op 1,2 m binnen de rand NAP +77,1 bereikt en
// overgaat in een achtkante naald (AHN 82,7..84,6 op 2,3 m en 89..92 op 1,3 m uit het hart) tot NAP +100,0 (AHN-DSM 101,7
// met bol, kruis en haan).
const TU=[-23.95,-16.73],TV=[-4.25,3.6],TC=[(TU[0]+TU[1])/2,(TV[0]+TV[1])/2],TR=[TU[0],TV[0],TU[1],TV[1]],TE=nap(76.0),TT=nap(100.0),SB=nap(79.5),SRr=2.9;
const shaft=prism(rect(...TR),B,TE);
const plinth=hull([...at(grow(TR,.3),B),...at(grow(TR,.3),1.3),...at(rect(...TR),1.6)]);
const bands=[8.6,14.0,18.3].map(z=>hull([...at(rect(...TR),z-.3),...at(grow(TR,.3),z),...at(grow(TR,.3),z+.2)]));
const skirt=hull([...at(rect(...TR),TE-.4),...at(grow(TR,.4),TE),...at(grow(TR,-.8),nap(77.1)),...at(oct(TC,SRr),SB)]);
const needle=hull([...at(oct(TC,SRr),SB-.1),[TC[0],TC[1],TT]]);
// Wijzergeveltjes op de vier hoofdzijden van de naald (AHN-DSM 80,3..81,3 op 2,6..3,1 m uit het hart): 1,7 m breed, voorkant
// 3,15 m uit het hart, goot op NAP +79,5, top op +81,0.
const dormers=[[1,0],[-1,0],[0,1],[0,-1]].map(n=>{const t=[-n[1],n[0]],p=[];for(const d of [3.15,1.2])for(const [s,z] of [[-.85,TE],[.85,TE],[.85,nap(79.5)],[0,nap(81.0)],[-.85,nap(79.5)]])p.push([TC[0]+n[0]*d+t[0]*s,TC[1]+n[1]*d+t[1]*s,z]);return hull(p)});

let solid=union([nave,...naveGutters,apse,apseCor,chimney,aisleS,aisleN,chapel,...pinnacles,shaft,plinth,...bands,skirt,needle,...dormers]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het model-nul; spitsboog (top 60°), rondboog of
// recht, met een plafond dat onder 45° de muur in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch='pointed'}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=arch==='pointed'?[[-r,z0,0],[r,z0,0],[r,z1-r*1.2,1],[0,z1,1],[-r,z1-r*1.2,1]]:arch==='round'?[[-r,z0,0],[r,z0,0],...Array.from({length:9},(_,k)=>{const a=Math.PI*k/8;return [r*Math.cos(a),z1-r+r*Math.sin(a),1]})]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0],cuts=[];
// Zijbeuken: rondboogvensters van 1,3 m (1,3 tot 4,9 m) met een rechte deur; zuid zes vensters en de sacristiedeur, noord zes
// vensters met de deur tussen de derde en vierde (foto's vanaf het zuiden en het noorden).
for(const u of [-14,-9.5,-5,-.5,4,8.5])cuts.push(opening([u,wallS(u)],S,1.3,1.3,4.9,{arch:'round'}));
cuts.push(opening([12.4,wallS(12.4)],S,1.1,.1,2.4,{arch:'flat'}));
for(const u of [-13.8,-9.4,-5.0,.6,5.2,9.8])cuts.push(opening([u,wallN(u)],N,1.3,1.3,4.9,{arch:'round'}));
cuts.push(opening([-2.2,wallN(-2.2)],N,1.2,.1,2.5,{arch:'flat'}));
// Lichtbeuk: zeven rondboogvenstertjes van 0,9 m per zijde tussen het lessenaarsdak en de goot.
for(const s of [1,-1])for(const u of [-13,-9,-5,-1,3,7,11])cuts.push(opening([u,s*NW],[0,s],.9,8.45,10.0,{arch:'round'}));
// Koorsluiting: een hoog rondboogvenster aan weerszijden (foto vanaf het zuiden), op 50° uit de as.
for(const s of [1,-1]){const a=s*50*Math.PI/180,nn=[Math.cos(a),Math.sin(a)];cuts.push(opening([AC[0]+NW*nn[0],AC[1]+NW*nn[1]],nn,1.3,2.0,6.8,{arch:'round'}))}
// Toren zuid: rondboogportaal met een nis erboven, twee blinde lancetten in de derde en twee galmgaten in de vierde geleding.
cuts.push(opening([TC[0],TV[0]],S,1.6,.1,3.0,{arch:'round',depth:.5,out:.4}),opening([TC[0],TV[0]],S,.8,3.7,5.2));
for(const du of [-1,1])cuts.push(opening([TC[0]+du,TV[0]],S,.9,14.5,17.8),opening([TC[0]+du,TV[0]],S,1.0,18.7,21.7));
// Toren noord: deurtje, twee lancetten in de derde en twee galmgaten in de vierde geleding; oost twee galmgaten boven de
// schipnok; west één klein venster in de bovenste geleding (foto vanaf het zuidwesten).
cuts.push(opening([TC[0],TV[1]],N,1.2,.1,2.6,{out:.4}));
for(const du of [-1,1])cuts.push(opening([TC[0]+du,TV[1]],N,.9,14.5,17.8),opening([TC[0]+du,TV[1]],N,1.0,18.7,21.7),opening([TU[1],TC[1]+du],E,1.0,18.7,21.7));
cuts.push(opening([TU[0],TC[1]],W,.7,19.2,20.9));
// Grafkapel: spitsboogportaal in de topgevel en een spitsboogvenstertje in beide zijwanden.
cuts.push(opening([GC,GV],N,1.4,.1,3.0,{depth:.4}),opening([GU[1],9.0],E,.7,1.0,2.3),opening([GU[0],9.0],W,.7,1.0,2.3));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,8 tot 1 m buiten de toren, beide zijbeuken, de koorsluiting, de sacristie en de grafkapel (AHN-DTM +53,52
// ten noorden van de noordbeuk tot +53,97 ten zuiden van de zuidbeuk).
const gp=[[-24.8,-2],[-24.8,2.5],[-20,-5.1],[-17.8,-7],[-8,-9.3],[6,-9.6],[16.5,-4.6],[19.9,0],[13,11],[0,8.9],[-12,8.7],[-17.6,6]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Martinuskerk Eijsden',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0905100000010771'],description:'Rooms-katholieke kerk in Breust (Eijsden): laatgotische mergelstenen toren van circa 1500 met lijsten, galmgaten en een achtkante naaldspits uit 1892 op een uitgezwenkte voet met vier wijzergeveltjes, een driebeukig schip met lichtbeuk onder een zadeldak, zijbeuken onder lessenaarsdaken, een halfronde koorsluiting onder een halve kegel, een schoorsteen en de neogotische grafkapel uit 1879; oorsprong in de nok van het schip, X-as langs de nok van de toren naar het koor (oost).',realWorld:{groundNapM:G,naveRidgeNapM:69.35,naveEaveNapM:+(G+NE).toFixed(2),naveRoofSlopeDeg:52.2,naveM:[31.8,7.8],apseRadiusM:NW,aisleSouthNapM:[59.77,61.91],aisleNorthNapM:[59.8,61.9],towerM:[7.2,7.85],towerCorniceNapM:76.0,spireTopNapM:100.0,spireTopWithCrossAhnNapM:101.7,chapelRidgeNapM:59.45,chimneyNapM:69.2,built:'ca. 1500 (toren), 1722 (schip), 1851 (lichtbeuk en koor), 1879 (grafkapel), 1892 (spits)'},sources:['https://nl.wikipedia.org/wiki/Sint-Martinuskerk_(Eijsden)','https://reliwiki.nl/index.php/Eijsden,_Sint_Martinusstraat_3_-_Martinus','https://monumentenregister.cultureelerfgoed.nl/monumenten/15487','https://commons.wikimedia.org/wiki/Category:Sint-Martinuskerk_(Eijsden)','https://www.wikidata.org/wiki/Q1962992','https://www.openstreetmap.org/way/274775392','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0905100000010771','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
