import {union,hull,prism,rect,circle,ring3,writeLandmark,scale,downFaces,toStl} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Remigiuskerk Klimmen (Voerendaal, Vrijthof; rijksmonument 37911): romaanse kerk op het hoogste punt van het dorp, met een
// mergelstenen westtoren onder een tentdak (rondboogfries, cordonlijst, gekoppelde galmgaten), een schip met lessenaarsdaken over
// beide zijbeuken en een kleine dakkapel per kant, een dwarsschip met topgevels, een kort koor met een halfronde apsis onder een
// halve kegel, een ronde traptoren met kegeldak in de noordoosthoek, lage aanbouwen naast het koor en bij de toren, en achter de
// apsis de sacristie onder een tentdak, die aan de straatkant tot op de weg doorloopt.
// Stelsel: u langs de nok van het schip van de toren naar de apsis (azimut 60,4° vanaf het noorden, ofwel 29,6° boven de RD-x-as;
// BAG-gevels en 3D BAG-dakvlakken), v haaks naar het noordwesten; (0, 0) op RD 190091,955 / 320913,819 op de as van het schip
// onder de nok van het dwarsschip. z boven NAP +136,3 (AHN-DTM op de kerkheuvel: 136,3 bij de apsis, 136,7 aan de noordkant,
// 137,4 voor de toren; de straat aan de oostkant ligt op 132,1 tot 132,5 achter een keermuur).
const slug='sint-remigiuskerk-klimmen',G=136.3,B=-3.0,PB=-.5,O=[190091.955,320913.819],TH=29.6*Math.PI/180;
const axis=[+Math.cos(TH).toFixed(6),+Math.sin(TH).toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
// De muren lopen tot B door: het PDOK-terrein zakt ten zuidoosten van het dwarsschip al naar de straat (2 tot 3 m onder de
// kerkheuvel, waar het AHN-DTM +136,3 meet); zo zweeft het model daar niet. Wat onder de kerkheuvel ligt, blijft onzichtbaar.
const SB=nap(132.0); // onderkant van de sacristie aan de straatkant
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op hoogte E op de muurlijn door p (uitwendige normaal n) begint en met k per meter naar binnen stijgt.
const pl=(p,n,E,k)=>{const l=Math.hypot(...n),m=[n[0]/l,n[1]/l];return [-k*m[0],-k*m[1],E+k*(p[0]*m[0]+p[1]*m[1])]};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);
const ngon=(c,r,n=24,ph=0)=>circle(c,r,n,ph);
// Kroonlijst langs de muur p0→p1 met uitwendige normaal n: bovenkant E+0,1, uitkraging o op een kraag van 45°.
const cor=(p0,p1,n,E,o=.25)=>{const pts=[];for(const e of [p0,p1]){const P=(d,z)=>[e[0]+n[0]*d,e[1]+n[1]*d,z];
  pts.push(P(-.05,E-o-.1),P(0,E-o-.1),P(o,E-.1),P(o,E+.1),P(-.05,E+.1))}return hull(pts)};
// Lijstband om een rechthoekige schacht: bovenkant z+0,05, uitkraging o op een kraag van 45°.
const band=(r,z,o=.25)=>hull([...at(grow(r,-.05),z-o-.1),...at(grow(r,o),z-.1),...at(grow(r,o),z+.05),...at(grow(r,-.05),z+.05)]);
const ringBand=(c,r,z,o=.2,n=24)=>hull([...ring3(ngon(c,r-.05,n),z-o-.1),...ring3(ngon(c,r+o,n),z-.1),...ring3(ngon(c,r+o,n),z+.05),...ring3(ngon(c,r-.05,n),z+.05)]);
const S=[0,-1],N=[0,1],W=[-1,0],E=[1,0];

// ---------- Westtoren ----------
// Mergelstenen toren (BAG-westgevel u -25,65 over v -3,77 .. 3,77; 3D BAG en AHN-DSM: oostgevel u -19,25, goot NAP +156,85,
// top van het tentdak +161,75 met hellingen van 50 tot 55°). Rondboogfries als lijst onder de goot, cordonlijst onder de
// galmgaten (foto's: ongeveer NAP +153,7).
const TW=[-25.65,-3.77,-19.25,3.77],TC=[-22.45,0],TT=nap(156.85);
const tower=prism(rect(...TW),B,TT);
const frieze=band(TW,TT-.05,.3),cordon=band(TW,nap(153.7),.15);
const tent=hull([...at(grow(TW,.3),TT),[TC[0],TC[1],nap(161.75)]]);
// Lage aanbouw met lessenaarsdak tegen de zuidgevel van de toren (BAG, 3D BAG: NAP +140,35 tegen de toren, +138,9 buiten).
const towerAnnex=roofed(rect(-25.3,-8.25,-19.25,-3.6),[pl([0,-8.25],S,nap(138.9),(140.35-138.9)/4.55)]);

// ---------- Schip en zijbeuken ----------
// Schip (3D BAG en AHN-DSM: muren v ±4,7, goten NAP +145,55, nok +151,13; helling 50°) van de toren tot in de viering.
const NW_=4.7,NE_=nap(145.55),NR=nap(151.13),NK=(NR-NE_)/NW_;
const nave=roofed(rect(-20.3,-NW_,0,NW_),[pl([0,NW_],N,NE_,NK),pl([0,-NW_],S,NE_,NK)]);
// Zijbeuken onder lessenaarsdaken (BAG en 3D BAG): noord tot v 9,55 (NAP +142,9 tegen het schip, +140,5 aan de buitenmuur),
// zuid tot v -9,29 (+142,6 en +140,35).
const AU0=-20.1,AU1=-3.9;
const aisleN=roofed(rect(AU0,NW_-.1,AU1,9.55),[pl([0,9.55],N,nap(140.5),(142.9-140.5)/4.85)]);
const aisleS=roofed(rect(AU0,-9.29,AU1,-NW_+.1),[pl([0,-9.29],S,nap(140.35),(142.6-140.35)/4.59)]);

// ---------- Dwarsschip, koor en apsis ----------
// Dwarsschip (BAG-kopgevels v 12,0 en -11,9, zijmuren u ±3,95; 3D BAG: nok NAP +149,8 op u 0, goten +145,75, 46°) met topgevels.
const TU=3.95,TE=nap(145.75),TR=nap(149.8),TK=(TR-TE)/TU,TN=12.0,TS=-11.9;
const transept=roofed(rect(-TU,TS,TU,TN),[pl([TU,0],E,TE,TK),pl([-TU,0],W,TE,TK)]);
// Koor (3D BAG: muren v ±3,9, goten NAP +145,15, nok +149,8 in het verlengde van het dwarsschip) tot de apsis op u 8,8.
const CV=3.9,CE=nap(145.15),CK=(TR-CE)/CV,AC=[8.8,0];
const choir=roofed(rect(3.5,-CV,AC[0],CV),[pl([0,CV],N,CE,CK),pl([0,-CV],S,CE,CK)]);
// Halfronde apsis (BAG-boog, 3D BAG): straal 3,9, muur tot NAP +142,95, halve kegel tot +147,8 tegen de koorgevel.
const AR=3.9,AE=nap(142.95);
const apse=union([prism(ngon(AC,AR),B,AE),ringBand(AC,AR,AE,.15),
  hull([...ring3(ngon(AC,AR+.1),AE+.04),[AC[0],AC[1],nap(147.8)]]).trimByPlane([1,0,0],AC[0])]);
// Ronde traptoren in de hoek van het noordelijke dwarsschip en het koor (BAG, AHN-DSM-piek NAP +149,2 op 0,5 m uit het hart;
// foto's): schacht met straal 1,75 tot +146,2, lijst en een steil kegeldak tot +150,0 (kruis niet).
const ST=[4.6,10.15],SR=1.75,STE=nap(146.2);
const stair=union([prism(ngon(ST,SR),B,STE),ringBand(ST,SR,STE,.2),hull([...ring3(ngon(ST,SR+.2),STE+.04),[ST[0],ST[1],nap(150.0)]])]);
// Lage aanbouwen naast het koor (BAG en 3D BAG): noord met een lessenaarsdak van NAP +142,5 naar +140,7, zuid met een
// lessenaarsdak dat van het dwarsschip (+142,4) naar het oosten afloopt (+140,45).
const leanN=roofed(rect(3.9,CV-.1,8.5,8.3),[pl([0,8.3],N,nap(140.7),(142.49-140.7)/4.4)]);
const leanS=roofed(rect(3.9,-9.82,8.55,-CV+.1),[pl([8.55,0],E,nap(140.45),(142.37-140.45)/4.65)]);

// ---------- Sacristie ----------
// Tussenlid met plat dak tussen apsis en sacristie (3D BAG: NAP +139,8).
const link=prism(rect(11.1,-4.05,14.2,3.75),B,nap(139.8));
// Sacristie (BAG en 3D BAG: u 13,9 .. 19,85, v -4,35 .. 3,65) onder een tentdak (goot NAP +141,0, top +143,75; 43° en 35°). Ze
// staat op de rand van de kerkheuvel; aan de straatkant lopen de gevels door tot op de weg (+132,0), net als die van de platte
// aanbouw aan de zuidkant (+138,65).
const SAC=[13.9,-4.35,19.85,3.65],SE_=nap(141.0),SEW=(143.75-141.0)/2.975,SNS=(143.75-141.0)/4.0;
const sacristy=roofed(rect(...SAC),[pl([SAC[2],0],E,SE_,SEW),pl([SAC[0],0],W,SE_,SEW),pl([0,SAC[3]],N,SE_,SNS),pl([0,SAC[1]],S,SE_,SNS)],40,SB);
const sacAnnex=prism(rect(13.9,-7.15,19.6,-4.3),SB,nap(138.65));

// Dakkapellen: front op de plek waar het dakvlak hoogte zf heeft (p0 op het dak, d de richting naar binnen), 1,0 m breed.
const dormer=(p0,d,zf,w=1.0,len=1.8)=>{const t=[-d[1],d[0]],pts=[];for(const dd of [0,len]){const b=[p0[0]+d[0]*dd,p0[1]+d[1]*dd];
  for(const s of [-w/2,w/2])pts.push([b[0]+t[0]*s,b[1]+t[1]*s,zf-.15],[b[0]+t[0]*s,b[1]+t[1]*s,zf+.9]);pts.push([b[0],b[1],zf+1.3])}return hull(pts)};
// Eén kleine dakkapel midden op elk dakschild van het schip (foto's van noord en zuid).
const DZ=nap(147.4),DD=(DZ-NE_)/NK;
const dormers=[dormer([-11.5,NW_-DD],[0,-1],DZ),dormer([-11.5,-NW_+DD],[0,1],DZ)];
// Bakgoten als kroonlijsten op een kraag van 45°.
const cornices=[cor([-19.25,NW_],[-TU,NW_],N,NE_),cor([-19.25,-NW_],[-TU,-NW_],S,NE_),
  ...[1,-1].flatMap(sg=>[cor([-TU,sg*NW_],[-TU,sg>0?TN:TS],W,TE),cor([TU,sg*CV],[TU,sg>0?TN:TS],E,TE)]),
  cor([TU,CV],[AC[0],CV],N,CE),cor([TU,-CV],[AC[0],-CV],S,CE)];

let solid=union([tower,frieze,cordon,tent,towerAnnex,nave,aisleN,aisleS,transept,choir,apse,stair,leanN,leanS,link,sacristy,sacAnnex,...dormers,...cornices]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1; rondboog of recht, met een plafond dat onder 45° de
// muur in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch='round'}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=arch==='round'?[[-r,z0,0],[r,z0,0],...Array.from({length:9},(_,k)=>{const a=Math.PI*k/8;return [r*Math.cos(a),z1-r+r*Math.sin(a),1]})]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const radial=(c,r,a)=>{const n=[Math.cos(a),Math.sin(a)];return [[c[0]+n[0]*r,c[1]+n[1]*r],n]};
const cuts=[];
// Lichtbeuk: vijf rondboogvensters per kant boven de zijbeukdaken; zijbeuken: vier vensters per kant, noord een rondboogdeur bij
// de toren (foto's).
const BAYS=[-17.2,-14.2,-11.2,-8.2,-5.2];
for(const sg of [1,-1]){const n=[0,sg];for(const u of BAYS){cuts.push(opening([u,sg*NW_],n,.8,nap(143.3),nap(145.0)));
  if(u>-17)cuts.push(opening([u,sg*(sg>0?9.55:9.29)],n,.8,nap(138.3),nap(139.8)))}}
cuts.push(opening([-17.6,9.55],N,1.5,0,nap(139.6),{depth:.45}));
// Kopgevels van het dwarsschip: twee rondboogvensters en een venster in de top; zijmuren: een venster boven de aanbouwen.
for(const sg of [1,-1]){const n=[0,sg],y=sg>0?TN:TS;for(const u of [-1.5,1.5])cuts.push(opening([u,y],n,.9,nap(140.0),nap(142.6)));
  cuts.push(opening([0,y],n,.6,nap(146.0),nap(147.3)));cuts.push(opening([-TU,sg*8.3],W,.9,nap(141.0),nap(143.4)))}
// Apsis: drie rondboogvensters.
for(const a of [-Math.PI/2.6,Math.PI/2.6]){const [c,n]=radial(AC,AR,a);cuts.push(opening(c,n,.8,nap(139.6),nap(141.6)))}
// Toren: twee galmgaten naast elkaar op elke zijde boven de cordonlijst, een venster in het onderste deel van de west- en zuidgevel.
const tf=[[[TW[0],0],W,[0,1]],[[TW[2],0],E,[0,1]],[[TC[0],TW[1]],S,[1,0]],[[TC[0],TW[3]],N,[1,0]]];
for(const [c,n,t] of tf)for(const s of [-.55,.55])cuts.push(opening([c[0]+t[0]*s,c[1]+t[1]*s],n,.65,nap(153.95),nap(155.4),{depth:.4}));
cuts.push(opening([TW[0],0],W,.6,nap(142.0),nap(143.4)));
// Traptoren: twee smalle vensters; sacristie: twee vensters per verdieping in de oost- en noordgevel.
for(const a of [Math.PI/4,Math.PI/2]){const [c,n]=radial(ST,SR*Math.cos(Math.PI/24),a);cuts.push(opening(c,n,.4,nap(142.0),nap(143.2),{depth:.25}))}
for(const v of [-2.1,1.5])for(const [z0,z1] of [[134.3,135.9],[137.6,139.6]])cuts.push(opening([SAC[2],v],E,.8,nap(z0),nap(z1),{arch:'flat'}));
for(const u of [15.4,18.4])cuts.push(opening([u,SAC[3]],N,.8,nap(137.6),nap(139.6),{arch:'flat'}));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de toren, beide zijbeuken, de kopgevels van het dwarsschip, de noordelijke aanbouw en de
// apsis, allemaal op het vlakke deel van de kerkheuvel (PDOK +136,6 tot +137,3). Niet ten zuidoosten van het dwarsschip en niet
// aan de straatkant: daar laat het PDOK-terrein de heuvel al aflopen en zou het model 2,5 m wegzakken (eerste controle).
const gp=[[-26.5,0],[-26.2,-6],[-16,10.4],[-7,10.4],[0,12.8],[7.8,9.1],[10.6,4.6],[-4.5,-12.6],[-7,-10.1],[-16,-10.1]];
await writeLandmark({slug,base:SB,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Remigiuskerk Klimmen',origin:O,xAxis:axis,groundOffsetMetres:-.45,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0986100000492784'],description:'Rooms-katholieke Sint-Remigiuskerk op het hoogste punt van Klimmen: romaanse kerk met mergelstenen westtoren onder een tentdak (rondboogfries, cordonlijst, galmgaten), schip met lessenaarsdaken over beide zijbeuken, dwarsschip met topgevels, koor met halfronde apsis onder een halve kegel, ronde traptoren met kegeldak, lage aanbouwen en een sacristie onder een tentdak die aan de straatkant tot op de weg doorloopt; oorsprong op de as van het schip onder de nok van het dwarsschip, X-as langs de nok van toren naar apsis.',realWorld:{groundNapM:G,churchyardWestNapM:137.4,streetEastNapM:132.1,towerM:[6.4,7.54],towerEaveNapM:156.85,towerTopNapM:161.75,naveWidthM:9.4,naveEaveNapM:145.55,naveRidgeNapM:151.13,aisleWallNapM:140.5,transeptM:[7.9,23.9],transeptRidgeNapM:149.8,choirEaveNapM:145.15,apseRadiusM:3.9,apseEaveNapM:142.95,stairTurretTopNapM:150.0,sacristyEaveNapM:141.0,sacristyTopNapM:143.75,lengthM:45.5,built:'schip vroeg-romaans, westtoren 14e eeuw, koorpartij en zijbeuken 1904-1908 (Jos. Cuypers), sacristie begin 19e eeuw'},sources:['https://nl.wikipedia.org/wiki/Sint-Remigiuskerk_(Klimmen)','https://monumentenregister.cultureelerfgoed.nl/monumenten/37911','https://commons.wikimedia.org/wiki/Category:Sint-Remigiuskerk_(Klimmen)','https://www.wikidata.org/wiki/Q2868663','https://www.openstreetmap.org/way/276833848','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0986100000492784','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug);
// De los te printen STL krijgt een vlakke onderkant 0,5 m onder het maaiveld: wat onder de kerkheuvel ligt, valt eraf.
await writeFile(path.join(dir,`${slug}-1-${scale}.stl`),toStl(solid.trimByPlane([0,0,1],PB).translate([0,0,-PB]),`NederPrint Sint-Remigiuskerk Klimmen 1:${scale} mm Z-up`).buffer);
const input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
