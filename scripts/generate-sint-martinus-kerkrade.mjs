import {union,hull,prism,rect,circle,ring3,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Martinuskerk Spekholzerheide (Kerkrade, Kerkstraat/Patronaatstraat): waterstaatskerk van J.Th. Weustenrath (1850-1851),
// rond 1900 verrijkt en de toren opgetrokken, in 1933 door J.W.A. Groenendaal neoromaans uitgebreid tot kruiskerk. Ongelede
// westtoren met vier topgevels en een achtkante leien spits, twee lage aanbouwen naast de toren met westelijke topgevels,
// driebeukig schip van drie traveeën met zijbeuken onder een dwars zadeldak per travee, dwarsschip met topgevels, roosvensters,
// beeldnissen op een pijler en een klein portaal aan de westkant van elke kopgevel, koor van één travee met een halfronde apsis
// onder een half kegeldak, twee vierkante koortorens met tentdak in de oksels van koor en dwarsschip, een platte omgang ten
// zuiden van het koor en een sacristie met zadeldak in het zuidoosten.
// Stelsel: u langs de nok van schip en koor van de toren naar de apsis (azimut 87,7°; AHN-nok en BAG-gevels), v haaks naar het
// noorden; (0, 0) op RD 200019,99 / 318656,85, op de nok onder de nok van het dwarsschip. z boven NAP +155,6 (AHN-DTM aan de
// oost- en zuidoostkant 155,6 tot 155,8; het maaiveld loopt naar het noordwesten op tot 156,9).
const slug='sint-martinus-kerkrade',B=-.4,G=155.6,O=[200019.99,318656.85],TH=2.3*Math.PI/180;
const axis=[+Math.cos(TH).toFixed(6),+Math.sin(TH).toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=50,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op hoogte E op de muurlijn door p (uitwendige normaal n) begint en met k per meter naar binnen stijgt.
const pl=(p,n,E,k)=>{const l=Math.hypot(...n),m=[n[0]/l,n[1]/l];return [-k*m[0],-k*m[1],E+k*(p[0]*m[0]+p[1]*m[1])]};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);
const ngon=(c,r,n=8,ph=Math.PI/8)=>circle(c,r,n,ph);
// Kroonlijst langs de muur p0→p1 met uitwendige normaal n: bovenkant E+0,1, uitkraging o op een kraag van 45°.
const cor=(p0,p1,n,E,o=.3)=>{const pts=[];for(const e of [p0,p1]){const P=(d,z)=>[e[0]+n[0]*d,e[1]+n[1]*d,z];
  pts.push(P(-.05,E-o-.1),P(0,E-o-.1),P(o,E-.1),P(o,E+.1),P(-.05,E+.1))}return hull(pts)};
// Lijstband om een rechthoekige schacht: bovenkant z, uitkraging o op een kraag van 45°.
const band=(r,z,o=.25)=>hull([...at(grow(r,-.05),z-o-.1),...at(grow(r,o),z-.1),...at(grow(r,o),z+.05),...at(grow(r,-.05),z+.05)]);
const S=[0,-1],N=[0,1],W=[-1,0],E=[1,0];

// ---------- Schip, koor en dwarsschip ----------
// Schip en koor onder één nok (AHN-DSM: nok NAP +172,9 op v 0, helling 42,6°; 3D BAG 41,6 tot 42,8°), muren op v ±7,0, goot +166,45;
// van de westgevel achter de toren (u -25,2) tot de oostgevel van het koor (u 13,2).
const R=nap(172.9),NV=7.0,NE_=nap(166.45),NK=(R-NE_)/NV,NU=-25.2,CU=13.2;
const nave=roofed(rect(NU,-NV,CU,NV),[pl([0,NV],N,NE_,NK),pl([0,-NV],S,NE_,NK)]);
// Dwarsschip (AHN-DSM, BAG): u -6,9 .. 6,9, zelfde nok, topgevels vlak met de zijbeukmuren op v -11,1 (zuid) en 10,65 (noord).
const TU=6.9,TS=-11.1,TN=10.65,TE=nap(166.55),TK=(R-TE)/TU;
const transept=roofed(rect(-TU,TS,TU,TN),[pl([TU,0],E,TE,TK),pl([-TU,0],W,TE,TK)]);
// Zijbeuken: drie traveeën per kant (AHN-DSM: kilgoten op u -19,1 en -12,9) met elk een dwars zadeldak van 45° (3D BAG 44,5 tot
// 45,8°), nok NAP +165,2 haaks op het schip, topgevel in de buitenmuur.
const BB=[NU,-19.1,-12.9,-TU],AR=nap(165.2),AK=1.0;
const bays=BB.slice(0,3).map((u0,i)=>[u0,BB[i+1]]);
const aisles=bays.flatMap(([u0,u1])=>{const m=(u0+u1)/2;return [1,-1].map(sg=>roofed(rect(u0,sg>0?NV-.2:TS,u1,sg>0?TN:-NV+.2),[[-AK,0,AR+AK*m],[AK,0,AR-AK*m]]))});
// Koor: halfronde apsis (BAG) om (13,2, 0,3) met straal 3,9, goot NAP +166,5 en een half kegeldak tot +170,5 (3D BAG 166,0 tot 170,4).
const AC=[CU,.3],AP=3.9,AE=nap(166.5),AT=nap(170.5);
const half=Array.from({length:13},(_,k)=>{const a=-Math.PI/2+Math.PI*k/12;return [AC[0]+AP*Math.cos(a),AC[1]+AP*Math.sin(a)]});
const apsePoly=[[CU-.6,AC[1]-AP],...half,[CU-.6,AC[1]+AP]];
const apse=union([prism(apsePoly,B,AE),hull([...ring3(apsePoly,AE-.02),[AC[0],AC[1],AT],[CU-.6,AC[1],AT]])]);
// Schoorsteen op de koornok (AHN-DSM-piek NAP +174,1 op u 11, foto van het noordoosten).
const chimney=prism(rect(10.5,-.25,11.5,.75),nap(171.5),nap(174.1));

// ---------- Westbouw ----------
// Toren (BAG en AHN-DSM): u -31,25 .. -25,0, v -3,3 .. 3,0, ongeleed tot de goten van de vier topgevels op NAP +177,8; topgevels
// tot +181,8 (AHN 181,6 tot 181,9 midden op elke zijde), achtkante leien spits tot +191,5 (AHN: 187,3 op 1,1 m en 183,6 op 2,15 m
// uit het hart; 3D BAG 191,7 met kruis). De spits zakt met de graten tussen de topgevels tot op de goot.
const TW=[-31.25,-3.3,-25.0,3.0],TC=[(TW[0]+TW[2])/2,(TW[1]+TW[3])/2],TT=nap(177.8),TG=nap(181.8);
const tower=prism(rect(...TW),B,TT+.02);
const tku=(TG-TT)/((TW[2]-TW[0])/2),tkv=(TG-TT)/((TW[3]-TW[1])/2);
const gables=union([roofed(rect(...TW),[pl([0,TW[3]],N,TT,tkv),pl([0,TW[1]],S,TT,tkv)],TG+1,TT-.05),
  roofed(rect(...TW),[pl([TW[2],0],E,TT,tku),pl([TW[0],0],W,TT,tku)],TG+1,TT-.05)]);
const spire=hull([...ring3(ngon(TC,3.0/Math.cos(Math.PI/8)),TT),...ring3(ngon(TC,2.4/Math.cos(Math.PI/8)),nap(182.8)),[TC[0],TC[1],nap(191.5)]]);
// Lisenen op de hoeken (foto's): 1,0 m breed, 0,2 m voor de gevel, tot onder de goot; lijst onder de topgevels.
const lisenen=[[TW[1],-1],[TW[3],1]].map(([v,sv])=>prism(rect(TW[0]-.2,sv<0?v-.2:v-1.0,TW[0]+1.0,sv<0?v+1.0:v+.2),B,TT-.6));
const towerCor=band(TW,TT,.25);
// Aanbouwen naast de toren (AHN-DSM: nok NAP +165,2 langs het schip op v -7,2 en 6,8, goten +161,7; topgevel naar het westen op
// u -30,25, oostkant tegen de eerste travee van de zijbeuken).
const WK=.9,WU=-30.25;
const annexS=roofed(rect(WU,TS,NU+.2,TW[1]+.05),[pl([0,TS],S,AR-WK*3.9,WK),pl([0,TW[1]],N,AR-WK*3.9,WK)]);
const annexN=roofed(rect(WU,TW[3]-.05,NU+.2,TN),[pl([0,TN],N,AR-WK*3.825,WK),pl([0,TW[3]],S,AR-WK*3.825,WK)]);

// ---------- Portalen, koortorens, omgang en sacristie ----------
// Portalen aan de westkant van beide kopgevels van het dwarsschip (BAG; AHN-DSM nok NAP +160,6 haaks op de gevel, goten +159,7).
const porch=(v0,v1)=>roofed(rect(-6.1,v0,-3.95,v1),[pl([-3.95,0],E,nap(159.7),.85),pl([-6.1,0],W,nap(159.7),.85)]);
const porches=[porch(-14.07,TS+.1),porch(TN-.1,13.52)];
// Koortorens in de oksels van koor en dwarsschip (BAG: 2,95 m in het vierkant; AHN-DSM): schacht tot NAP +174,6 met een lijst op
// de hoogte van de koorgoot en onder de kap, tentdak tot +177,4 (3D BAG 177,5).
const CT=[[8.275,8.275],[8.275,-8.275]],CH=1.475;
const ctRect=c=>[c[0]-CH,c[1]-CH,c[0]+CH,c[1]+CH];
const choirTowers=CT.map(c=>union([prism(rect(...ctRect(c)),B,nap(174.6)),band(ctRect(c),nap(166.45),.2),band(ctRect(c),nap(174.6),.2),
  hull([...at(grow(ctRect(c),.2),nap(174.62)),[c[0],c[1],nap(177.4)]])]));
// Omgang ten zuiden van het koor (AHN-DSM): plat op NAP +162,35 met een afgeschuinde rand naar de buitenmuur (+161,2 op v -11,1).
const ambPoly=[[TU-.1,TS],[14.2,TS],[14.2,-4.75],[16.05,-4.75],[16.05,-2.8],[CU-.2,-2.8],[CU-.2,-NV+.1],[TU-.1,-NV+.1]];
const ambulatory=roofed(ambPoly,[pl([0,TS],S,nap(161.2),.8)],nap(162.35));
// Sacristie (BAG en AHN-DSM): u 14,0 .. 21,93, v -11,1 .. -4,75, zadeldak met de nok op NAP +163,8 langs het koor, goten +161,45
// (3D BAG 38,7 tot 39,1°), topgevels naar oost en west.
const SK=(163.8-161.45)/3.175;
const sacristy=roofed(rect(14.0,TS,21.93,-4.75),[pl([0,TS],S,nap(161.45),SK),pl([0,-4.75],N,nap(161.45),SK)]);

// Bakgoten als kroonlijsten op een kraag van 45°.
const cornices=[...[1,-1].flatMap(sg=>[cor([NU,sg*NV],[-TU,sg*NV],[0,sg],NE_),cor([TU,sg*NV],[CU,sg*NV],[0,sg],NE_),
  cor([-TU,sg*NV],[-TU,sg>0?TN:TS],W,TE),cor([TU,sg*NV],[TU,sg>0?TN:TS],E,TE)])];
// Pijlers met een beeldnis in de kopgevels van het dwarsschip (foto's): 1,0 m breed, 0,5 m voor de gevel, tot NAP +161,6.
const pier=(v,sg)=>hull([...at(rect(-.5,sg<0?v-.5:v-.05,.5,sg<0?v+.05:v+.5),B),...at(rect(-.5,sg<0?v-.5:v-.05,.5,sg<0?v+.05:v+.5),nap(161.6)),
  ...at(rect(-.5,v-.05,.5,v+.05),nap(162.1))]);
const piers=[pier(TS,-1),pier(TN,1)];

let solid=union([nave,transept,...aisles,apse,chimney,tower,gables,spire,...lisenen,towerCor,annexS,annexN,...porches,...choirTowers,ambulatory,sacristy,...cornices,...piers]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1; rondboog, rond of recht, met een plafond dat onder 45° de
// muur in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch='round'}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const zc=(z0+z1)/2,hh=(z1-z0)/2;
  const prof=arch==='oval'?Array.from({length:16},(_,k)=>{const a=2*Math.PI*k/16;return [r*Math.cos(a),zc+hh*Math.sin(a),Math.sin(a)>0?1:0]}):arch==='round'?[[-r,z0,0],[r,z0,0],...Array.from({length:9},(_,k)=>{const a=Math.PI*k/8;return [r*Math.cos(a),z1-r+r*Math.sin(a),1]})]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const cuts=[];
// Zijbeuken: drie rondboogvensters in elke topgevel (het middelste hoger); lichtbeuk: een venster boven elke kilgoot (foto's).
for(const [u0,u1] of bays){const m=(u0+u1)/2;for(const sg of [1,-1]){const n=[0,sg],v=sg>0?TN:TS;
  cuts.push(opening([m,v],n,1.0,nap(159.2),nap(163.3)));for(const s of [-1.3,1.3])cuts.push(opening([m+s,v],n,.8,nap(159.2),nap(162.4)))}}
for(const u of [-19.1,-12.9])for(const sg of [1,-1])cuts.push(opening([u,sg*NV],[0,sg],.8,nap(162.8),nap(165.6)));
// Kopgevels van het dwarsschip: roosvenster, twee hoge vensters en een beeldnis boven de pijler; deur in het portaal.
for(const [v,sg] of [[TS,-1],[TN,1]]){const n=[0,sg];cuts.push(opening([0,v],n,2.6,nap(167.3),nap(169.9),{arch:'oval'}),opening([0,v+sg*.5],n,1.0,nap(162.2),nap(164.4),{depth:.8,out:.1}));
  for(const u of [-3.0,3.0])cuts.push(opening([u,v],n,1.2,nap(161.2),nap(166.4)));
  cuts.push(opening([-5.03,sg<0?-14.07:13.52],n,1.1,0,nap(158.9),{arch:'round',depth:.4}))}
// Apsis: drie hoge rondboogvensters; koor: een venster boven de omgang aan de zuidkant en twee aan de noordkant.
for(const a of [-50,0,50].map(d=>d*Math.PI/180)){const n=[Math.cos(a),Math.sin(a)],r=AP*Math.cos(Math.PI/24);cuts.push(opening([AC[0]+n[0]*r,AC[1]+n[1]*r],n,1.0,nap(159.6),nap(164.6)))}
cuts.push(opening([11.4,-NV],S,1.0,nap(162.8),nap(165.7)));for(const u of [10.9,12.3])cuts.push(opening([u,NV],N,.8,nap(160.0),nap(164.6)));
// Toren: deur en venster in de westgevel, een smal venster halverwege en een galmgat van twee lichten op elke zijde.
const tf=[[[TW[0],TC[1]],W,[0,1]],[[TW[2],TC[1]],E,[0,1]],[[TC[0],TW[1]],S,[1,0]],[[TC[0],TW[3]],N,[1,0]]];
for(const [c,n,t] of tf){for(const s of [-.55,.55])cuts.push(opening([c[0]+t[0]*s,c[1]+t[1]*s],n,.75,nap(173.4),nap(175.9),{depth:.4}));
  if(n!==E)cuts.push(opening(c,n,.7,nap(168.6),nap(170.4)))}
cuts.push(opening([TW[0],TC[1]],W,1.7,0,nap(159.4),{depth:.5}),opening([TW[0],TC[1]],W,1.0,nap(162.2),nap(164.6)));
// Aanbouwen naast de toren: oculus en deur of venster in de westgevel, twee vensters in de zijgevel.
for(const [v0,v1] of [[TS,TW[1]],[TW[3],TN]]){const m=(v0+v1)/2,sg=Math.sign(m);cuts.push(opening([WU,m],W,1.0,nap(162.2),nap(163.2),{arch:'oval'}));
  cuts.push(sg>0?opening([WU,m],W,1.4,0,nap(158.9),{depth:.4}):opening([WU,m],W,.9,nap(158.4),nap(160.8)));
  for(const u of [-28.9,-27.2])cuts.push(opening([u,sg>0?TN:TS],[0,sg],.8,nap(158.6),nap(160.9)))}
// Koortorens: galmgat op de drie vrije zijden; sacristie: twee vensters in de zuidgevel en een in de oostgevel.
for(const c of CT){const sg=Math.sign(c[1]);for(const [p,n] of [[[c[0]+CH,c[1]],E],[[c[0],c[1]+sg*CH],[0,sg]]])cuts.push(opening(p,n,.9,nap(171.6),nap(173.8),{depth:.3}))}
for(const u of [16.5,19.5])cuts.push(opening([u,TS],S,.9,nap(157.6),nap(159.9)));cuts.push(opening([21.93,-7.93],E,.9,nap(157.6),nap(160.2)));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de toren, de aanbouwen, beide zijbeuken, de portalen, de apsis en de sacristie. Het laagste
// punt ligt aan de oost- en zuidoostkant (AHN-DTM 155,6 tot 155,8); aan de noordwestkant ligt het maaiveld 1,2 m hoger.
const gp=[[-32.1,0],[-31.0,-7.2],[-31.0,6.8],[-22,-11.8],[-15,-11.8],[-8,-11.8],[-5,-14.8],[2,-11.8],[10,-11.8],[18,-11.8],[22.7,-8],
  [17.9,.3],[11,7.7],[8.3,10.5],[2,11.4],[-5,14.3],[-12,11.4],[-22,11.4]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Martinuskerk Spekholzerheide',origin:O,xAxis:axis,groundOffsetMetres:0,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0928100000126732'],description:'Rooms-katholieke Sint-Martinuskerk in Spekholzerheide (Kerkrade): waterstaatskerk van J.Th. Weustenrath (1850-1851), in 1933 door J.W.A. Groenendaal neoromaans uitgebreid tot kruiskerk met ongelede westtoren met vier topgevels en een achtkante spits, aanbouwen naast de toren, zijbeuken met een dwars zadeldak per travee, dwarsschip met roosvensters en portalen, koor met halfronde apsis, twee koortorens met tentdak, omgang en sacristie; oorsprong op de nok van het schip onder de nok van het dwarsschip, X-as langs de nok van toren naar apsis.',realWorld:{groundNapM:G,groundNorthWestNapM:156.8,naveRidgeNapM:172.9,naveEaveNapM:166.45,naveRoofSlopeDeg:42.6,naveWidthM:14.0,aisleBayRidgeNapM:165.2,aisleValleyNapM:162.15,transeptM:[13.8,21.75],towerM:[6.25,6.3],towerEaveNapM:177.8,towerGableNapM:181.8,spireTopNapM:191.5,choirTowersM:[2.95,2.95],choirTowerTopNapM:177.4,apseRadiusM:3.9,apseTopNapM:170.5,sacristyRidgeNapM:163.8,lengthM:53.2,widthM:21.75,built:'1850-1851 (J.Th. Weustenrath), toren rond 1900 opgetrokken, uitbreiding 1933 (J.W.A. Groenendaal)'},sources:['https://nl.wikipedia.org/wiki/Sint-Martinuskerk_(Spekholzerheide)','https://commons.wikimedia.org/wiki/Category:Sint-Martinuskerk_(Spekholzerheide)','https://www.openstreetmap.org/way/283445565','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0928100000126732','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
