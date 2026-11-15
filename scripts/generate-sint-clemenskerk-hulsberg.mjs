import {union,hull,prism,rect,circle,ring3,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Clemenskerk Hulsberg (Beekdaelen, Kerkheuvel 7; rijksmonument 507193): neoromaanse kruiskerk op een kerkheuvel. Westtoren
// van de kerk van 1820 met een vlakke gevel en een ingesnoerde koperen spits, met een voorportaal met fronton en twee lage
// zijkapellen onder schilddaken; schip van Jos. Cuypers (1930) met zijbeuken onder zaagdaken (vijf dwarse zadeldakjes per kant),
// een lichtbeuk en dakkapellen; dwarsschip met schilden en een dakruiter op de viering; priesterkoor van Jan Stuyt (1908) met een
// driezijdige sluiting, twee sacristieën onder schilddaken en twee achtkante torentjes met een klokvormige kap in de hoeken.
// Stelsel: u langs de nok van het schip van de toren naar het koor (azimut 91,5°; BAG-gevels en AHN-nokken), v haaks naar het
// noorden; (0, 0) op RD 188357,29 / 322303,00, op de as van het schip onder de nok van het dwarsschip. z boven NAP +120,5 (AHN-DTM
// 120,4 tot 120,8 aan de oostkant; het kerkhof rond de toren ligt op 121,6 tot 121,8).
const slug='sint-clemenskerk-hulsberg',B=-.4,G=120.5,O=[188357.292,322303.0],TH=-1.5*Math.PI/180;
const axis=[+Math.cos(TH).toFixed(6),+Math.sin(TH).toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op hoogte E op de muurlijn door p (uitwendige normaal n) begint en met k per meter naar binnen stijgt.
const pl=(p,n,E,k)=>{const l=Math.hypot(...n),m=[n[0]/l,n[1]/l];return [-k*m[0],-k*m[1],E+k*(p[0]*m[0]+p[1]*m[1])]};
// Dakvlak door de muurlijn p→q op hoogte E en door het punt A.
const plA=(p,q,E,A)=>{const d=[q[0]-p[0],q[1]-p[1]],l=Math.hypot(...d);let m=[d[1]/l,-d[0]/l];const di=(A[0]-p[0])*m[0]+(A[1]-p[1])*m[1];if(di>0)m=[-m[0],-m[1]];return pl(p,m,E,(A[2]-E)/Math.abs(di))};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);
const ngon=(c,r,n=8,ph=Math.PI/8)=>circle(c,r,n,ph);
// Kroonlijst langs de muur p0→p1 met uitwendige normaal n: bovenkant E+0,1, uitkraging o op een kraag van 45°.
const cor=(p0,p1,n,E,o=.3)=>{const pts=[];for(const e of [p0,p1]){const P=(d,z)=>[e[0]+n[0]*d,e[1]+n[1]*d,z];
  pts.push(P(-.05,E-o-.1),P(0,E-o-.1),P(o,E-.1),P(o,E+.1),P(-.05,E+.1))}return hull(pts)};
// Lijstband om een rechthoekige schacht: bovenkant z, uitkraging o op een kraag van 45°.
const band=(r,z,o=.25)=>hull([...at(grow(r,-.05),z-o-.1),...at(grow(r,o),z-.1),...at(grow(r,o),z+.05),...at(grow(r,-.05),z+.05)]);
const ringBand=(c,r,z,o=.2,n=8)=>hull([...ring3(ngon(c,r-.05,n),z-o-.1),...ring3(ngon(c,r+o,n),z-.1),...ring3(ngon(c,r+o,n),z+.05),...ring3(ngon(c,r-.05,n),z+.05)]);
const S=[0,-1],N=[0,1],W=[-1,0],E=[1,0];

// ---------- Schip, zijbeuken en dwarsschip ----------
// Schip (AHN-DSM en 3D BAG: nok NAP +136,5 op v 0, goten +130,85 op de lichtbeukmuren v ±6,25, helling 42°): van de westgevel achter
// de toren (u -25,0) tot in het dwarsschip.
const R=nap(136.5),NW_=6.25,NEAVE=nap(130.85),NK=(R-NEAVE)/NW_,NU=-25.0;
const nave=roofed(rect(NU,-NW_,0,NW_),[pl([0,NW_],N,NEAVE,NK),pl([0,-NW_],S,NEAVE,NK)]);
// Zijbeuken (BAG-muren v ±10,7) onder zaagdaken: vijf dwarse zadeldakjes van 4,0 m per kant, nokken NAP +127,85 haaks op het schip,
// kilgoten +126,1 (AHN-DSM, 3D BAG 43°).
const AV=10.7,AR=nap(127.85),AV_=nap(126.1),AK=(AR-AV_)/2,BAYS=[0,1,2,3,4].map(k=>NU+4*k);
const aisles=BAYS.flatMap(u0=>[1,-1].map(sg=>roofed(rect(u0,sg>0?NW_-.2:-AV,u0+4,sg>0?AV:-NW_+.2),[[-AK,0,AR+AK*(u0+2)],[AK,0,AR-AK*(u0+2)]])));
// Dwarsschip (BAG-kopgevels v ±10,75, AHN-DSM: nok op u 0 NAP +136,5, goten +130,9 op u ±5,2): schilden aan beide kopse kanten (49°).
const TU=5.2,TV=10.75,TE=nap(130.9),TK=(R-TE)/TU,THK=(R-TE)/4.8;
const transept=roofed(rect(-TU,-TV,TU,TV),[pl([TU,0],E,TE,TK),pl([-TU,0],W,TE,TK),pl([0,TV],N,TE,THK),pl([0,-TV],S,TE,THK)]);
// Priesterkoor van 1908 (3D BAG en AHN: muren v ±5,0, goot NAP +131,0, nok +136,5) met een driezijdige sluiting van drie gelijke
// zijden van 4,9 m (BAG-oostgevel u 13,63); de schilden lopen naar het eind van de nok op u 9,45.
const CV=5.0,CE=nap(131.0),CA=[9.45,0,R],CP=[[0,-CV],[9.45,-CV],[13.63,-2.45],[13.63,2.45],[9.45,CV],[0,CV]];
const choir=roofed(CP,[pl([0,CV],N,CE,(R-CE)/CV),pl([0,-CV],S,CE,(R-CE)/CV),plA(CP[1],CP[2],CE,CA),plA(CP[2],CP[3],CE,CA),plA(CP[3],CP[4],CE,CA)]);
// Dakruiter op de viering (AHN-DSM-piek NAP +140,8; foto's): achtkante voet en lantaarn met galmgaten tot +138,3, lijst en een
// klokvormige kap tot +140,9.
const DC=[0,0],DR=.95,DT=nap(138.3);
const turret=union([prism(ngon(DC,DR),nap(134.8),DT),ringBand(DC,DR,DT,.2),hull([...ring3(ngon(DC,DR+.1),DT+.04),...ring3(ngon(DC,.85),DT+.8),...ring3(ngon(DC,.5),DT+1.8),[0,0,nap(140.9)]])]);

// ---------- Westbouw ----------
// Toren (AHN-DSM: muren u -29,8 .. -23,8, v ±3,05, bovenkant NAP +141,9), vlak met de gevel van de zijkapellen (BAG). Kroonlijst,
// een laag tentdak, een achtkante tamboer met kleine vensters en acht wimpergjes, en de achtkante koperen naald tot +154,8 (AHN:
// 145,9 op 1,7 m, 148,3 op 1,2 m en 150,8 op 0,7 m uit het hart; bol, kruis en haan niet).
const TW=[-29.8,-3.05,-23.8,3.05],TC=[(TW[0]+TW[2])/2,0],TT=nap(141.9),DRUM=2.0,D0=nap(142.55),D1=nap(143.9);
const tower=prism(rect(...TW),B,TT+.02);
const towerCor=band(TW,TT+.05,.3);
const tent=hull([...at(rect(...TW),TT+.06),...ring3(ngon(TC,DRUM+.05),nap(142.6))]);
const drum=prism(ngon(TC,DRUM),D0,D1);
const gablets=Array.from({length:8},(_,k)=>{const a=k*Math.PI/4,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],rf=DRUM*Math.cos(Math.PI/8);
  const P=(s,d,z)=>[TC[0]+n[0]*(rf-d)+t[0]*s,TC[1]+n[1]*(rf-d)+t[1]*s,z];return hull([P(-.6,0,D1-.05),P(.6,0,D1-.05),P(-.6,.3,D1-.05),P(.6,.3,D1-.05),P(0,0,nap(144.8)),P(0,.3,nap(144.8))])});
const spire=hull([...ring3(ngon(TC,1.75),D1-.02),[TC[0],TC[1],nap(154.8)]]);
// Voorportaal met fronton (foto's van het westen; AHN 1,5 m voor de toren): 5,6 m breed, goot NAP +125,3, nok +126,8.
const PU=-31.3,porch=roofed(rect(PU,-2.8,TW[0]+.1,2.8),[pl([0,2.8],N,nap(125.3),1.5/2.8),pl([0,-2.8],S,nap(125.3),1.5/2.8)]);
const porchCor=[cor([PU,-2.8],[TW[0],-2.8],S,nap(125.3),.2),cor([PU,2.8],[TW[0],2.8],N,nap(125.3),.2)];
// Zijkapellen naast de toren (BAG: tot u -25,0, schuine buitenhoeken van 1,75 m; AHN-DSM: goot NAP +125,5, nok +128,55 haaks op
// het schip op u -26,9): schilddaken van 46° tegen de toren.
const KE=nap(125.5),KK=1.05,chapel=sg=>{const y=v=>sg*v;
  const poly=[[TW[0],y(2.9)],[NU,y(2.9)],[NU,y(AV)],[-28.05,y(AV)],[TW[0],y(AV-1.75)]];
  return roofed(poly,[pl([TW[0],0],W,KE,KK),pl([-24.0,0],E,KE,KK),pl([0,y(AV)],[0,sg],KE,KK),pl([TW[0],y(AV-1.75)],[-1,sg],KE,KK)])};
const chapels=[chapel(1),chapel(-1)];

// ---------- Koorpartij ----------
// Sacristieën (BAG en 3D BAG): zuid u 4,8 .. 12,7, v -12,5 .. -4,7 onder een afgeknot schilddak (goot NAP +125,35, plat +128,3);
// noord u 5,0 .. 12,7, v 4,7 .. 10,75 onder een schilddak met de nok langs het koor op +128,5.
const SE_=nap(125.35),SK=1.05;
const sacS=roofed(rect(4.8,-12.5,12.7,-4.7),[pl([0,-12.5],S,SE_,SK),pl([12.7,0],E,SE_,SK),pl([4.8,0],W,SE_,SK),pl([0,-4.7],N,SE_,SK)],nap(128.3));
const sacN=roofed(rect(5.0,4.7,12.7,TV),[pl([0,TV],N,SE_,SK),pl([12.7,0],E,SE_,SK),pl([0,4.7],S,SE_,SK)]);
// Achtkante torentjes in de hoeken van koor en dwarsschip (AHN-DSM-pieken NAP +137,4 op u 5,4, v ±5,3; 3D BAG: schacht tot +133,4):
// lijst, klokvormige kap, lantaarn en een naaldje tot +138,0.
const corner=c=>union([prism(ngon(c,1.3),B,nap(133.4)),ringBand(c,1.3,nap(133.4),.2),
  hull([...ring3(ngon(c,1.35),nap(133.44)),...ring3(ngon(c,1.1),nap(134.4)),...ring3(ngon(c,.55),nap(135.3))]),
  prism(ngon(c,.5),nap(135.2),nap(136.3)),hull([...ring3(ngon(c,.5),nap(136.28)),[c[0],c[1],nap(138.0)]])]);
const turrets=[corner([5.4,5.3]),corner([5.4,-5.3])];

// Dakkapellen: front op de plek waar het dakvlak hoogte zf heeft (p0 op het dak, d de richting naar binnen), 1,0 m breed.
const dormer=(p0,d,zf,w=1.0,len=2.0)=>{const t=[-d[1],d[0]],pts=[];for(const dd of [0,len]){const b=[p0[0]+d[0]*dd,p0[1]+d[1]*dd];
  for(const s of [-w/2,w/2])pts.push([b[0]+t[0]*s,b[1]+t[1]*s,zf-.15],[b[0]+t[0]*s,b[1]+t[1]*s,zf+1.0]);pts.push([b[0],b[1],zf+1.5])}return hull(pts)};
const onRoof=(zf,E0,k)=>(zf-E0)/k; // afstand vanaf de muur waar het dak hoogte zf heeft
const dormers=[...[-18.7,-10.9].flatMap(u=>[1,-1].map(sg=>dormer([u,sg*(NW_-onRoof(nap(132.0),NEAVE,NK))],[0,-sg],nap(132.0)))),
  ...[1,-1].map(sg=>dormer([0,sg*(TV-onRoof(nap(132.0),TE,THK))],[0,-sg],nap(132.0))),
  dormer([13.63-onRoof(nap(132.2),CE,(R-CE)/4.18),0],[-1,0],nap(132.2),1.0,1.5),
  dormer([8.6,-12.5+onRoof(nap(126.0),SE_,SK)],[0,1],nap(126.0),1.0,1.5),dormer([8.6,TV-onRoof(nap(126.0),SE_,SK)],[0,-1],nap(126.0),1.0,1.5)];
// Bakgoten op consoles als kroonlijsten op een kraag van 45°.
const cornices=[cor([NU,NW_],[-TU,NW_],N,NEAVE),cor([NU,-NW_],[-TU,-NW_],S,NEAVE),
  ...[1,-1].flatMap(sg=>[cor([-TU,sg*TV],[TU,sg*TV],[0,sg],TE),cor([-TU,sg*NW_],[-TU,sg*TV],W,TE),cor([TU,sg*CV],[TU,sg*TV],E,TE),cor([TU,sg*CV],[9.45,sg*CV],[0,sg],CE)]),
  cor([13.63,-2.45],[13.63,2.45],E,CE)];

let solid=union([nave,...aisles,transept,choir,turret,tower,towerCor,tent,drum,...gablets,spire,porch,...porchCor,...chapels,sacS,sacN,...turrets,...dormers,...cornices]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1; rondboog, rond of recht, met een plafond dat onder 45° de
// muur in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch='round'}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const zc=(z0+z1)/2,hh=(z1-z0)/2;
  const prof=arch==='oval'?Array.from({length:16},(_,k)=>{const a=2*Math.PI*k/16;return [r*Math.cos(a),zc+hh*Math.sin(a),Math.sin(a)>0?1:0]}):arch==='round'?[[-r,z0,0],[r,z0,0],...Array.from({length:9},(_,k)=>{const a=Math.PI*k/8;return [r*Math.cos(a),z1-r+r*Math.sin(a),1]})]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const cuts=[];
// Zijbeuken: een rondboogvenster in elke topgevel; lichtbeuk: twee rondboogvensters per travee (foto's van zuid en noord).
for(const u0 of BAYS)for(const sg of [1,-1]){const n=[0,sg];cuts.push(opening([u0+2,sg*AV],n,1.3,nap(123.1),nap(125.0)));
  for(const s of [-1,1])cuts.push(opening([u0+2+s,sg*NW_],n,.8,nap(128.4),nap(130.1)))}
// Kopgevels van het dwarsschip: drie hoge rondboogvensters en een deur.
for(const sg of [1,-1]){const n=[0,sg];for(const u of [-1.75,0,1.75])cuts.push(opening([u,sg*TV],n,1.1,nap(125.0),nap(129.7)));
  cuts.push(opening([-1.75,sg*TV],n,1.4,0,nap(124.2),{arch:'flat',depth:.4}))}
// Koor: oculi in de zijmuren boven de sacristieën en in de schuine zijden van de sluiting.
for(const [a,b] of [[CP[1],CP[2]],[CP[4],CP[3]]]){const sg=Math.sign(a[1]),d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d);
  let nn=[d[1]/l,-d[0]/l];if(nn[0]<0)nn=[-nn[0],-nn[1]];
  cuts.push(opening([7.3,sg*CV],[0,sg],1.4,nap(127.6),nap(129.0),{arch:'oval'}),opening([(a[0]+b[0])/2,(a[1]+b[1])/2],nn,1.3,nap(127.6),nap(128.9),{arch:'oval'}))}
cuts.push(opening([13.63,0],E,1.3,nap(127.6),nap(128.9),{arch:'oval'}),opening([13.63,0],E,1.1,nap(123.0),nap(125.4)));
// Toren: drie galmgaten op elke zijde, een venster in de westgevel boven het portaal.
const tf=[[[TW[0],0],W,[0,1]],[[TW[2],0],E,[0,1]],[[TC[0],TW[1]],S,[1,0]],[[TC[0],TW[3]],N,[1,0]]];
for(const [c,n,t] of tf)for(const s of [-.9,0,.9])cuts.push(opening([c[0]+t[0]*s,c[1]+t[1]*s],n,.65,nap(137.6),nap(139.4),{depth:.4}));
cuts.push(opening([TW[0],0],W,1.1,nap(127.0),nap(128.6),{arch:'flat'}));
for(const [c,n] of [[[TW[0],-2.1],W],[[TW[0],2.1],W],[[TC[0],TW[1]],S],[[TC[0],TW[3]],N]])cuts.push(opening(c,n,1.0,nap(133.0),nap(134.6)));
// Portaal: deur met kolommen als diepe nis; zijkapellen: een deur in de westgevel en twee vensters in de zijgevel.
cuts.push(opening([PU,0],W,2.2,0,nap(124.8),{arch:'flat',depth:.6}));
for(const sg of [1,-1]){cuts.push(opening([TW[0],sg*5.6],W,1.3,0,nap(124.2),{arch:'flat',depth:.4}));
  for(const u of [-28.2,-26.4])cuts.push(opening([u,sg*AV],[0,sg],.8,nap(123.1),nap(124.6)))}
// Hoektorentjes: vier vensters boven de sacristiedaken; dakruiter: vier galmgaten.
for(const c of [[5.4,5.3],[5.4,-5.3]])for(const k of [0,2,3,5]){const a=k*Math.PI/4,n=[Math.cos(a),Math.sin(a)],r=1.3*Math.cos(Math.PI/8);
  if((c[1]>0&&n[1]<-.5)||(c[1]<0&&n[1]>.5)||n[0]<-.5)continue;cuts.push(opening([c[0]+n[0]*r,c[1]+n[1]*r],n,.5,nap(131.0),nap(132.8),{depth:.25}))}
for(let k=0;k<8;k+=2){const a=k*Math.PI/4,n=[Math.cos(a),Math.sin(a)],r=DR*Math.cos(Math.PI/8);cuts.push(opening([n[0]*r,n[1]*r],n,.5,DT-1.9,DT-.5,{depth:.25}))}
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten het portaal, de zijkapellen, beide zijbeuken, de kopgevels van het dwarsschip, de sacristieën
// en de koorsluiting. Het laagste punt ligt aan de oostkant (AHN-DTM 120,4 tot 120,8); rond de toren ligt het kerkhof 1,1 m hoger.
// groundOffsetMetres 0: met -0,3 lag de voet in de mediaan 1,31 m onder het PDOK-maaiveld binnen de muren (de kerkheuvel loopt op).
const gp=[[-32.2,0],[-30.6,6.5],[-30.6,-6.5],[-20,11.5],[-10,11.5],[0,11.5],[9,11.5],[13.6,8],[14.5,0],[13.6,-9],[8.5,-13.3],[0,-11.5],[-12,-11.5],[-22,-11.5]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Clemenskerk Hulsberg',origin:O,xAxis:axis,groundOffsetMetres:0,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0951100000003244'],description:'Rooms-katholieke Sint-Clemenskerk op de kerkheuvel van Hulsberg: neoromaanse kruiskerk met westtoren van 1820 (ingesnoerde koperen spits, voorportaal met fronton en twee zijkapellen onder schilddaken), schip van Jos. Cuypers (1930) met zijbeuken onder zaagdaken, lichtbeuk en dakkapellen, dwarsschip met schilden en dakruiter, en koor van Jan Stuyt (1908) met driezijdige sluiting, twee sacristieën en twee achtkante hoektorentjes; oorsprong op de as van het schip onder de nok van het dwarsschip, X-as langs de nok van toren naar koor.',realWorld:{groundNapM:G,churchyardNapM:121.7,naveRidgeNapM:136.5,naveEaveNapM:130.85,naveRoofSlopeDeg:42,naveWidthM:12.5,aisleWidthM:4.45,aisleGableRidgeNapM:127.85,aisleValleyNapM:126.1,transeptM:[10.4,21.5],transeptEaveNapM:130.9,choirEaveNapM:131.0,towerM:[6.0,6.1],towerTopNapM:141.9,spireTopNapM:154.8,crossingTurretNapM:140.9,cornerTurretsNapM:138.0,sacristyEaveNapM:125.35,lengthM:44.9,built:'toren 1820, koor en sacristieën 1908 (Jan Stuyt), schip en dwarsschip 1930 (Jos. Cuypers)'},sources:['https://nl.wikipedia.org/wiki/Sint-Clemenskerk_(Hulsberg)','https://monumentenregister.cultureelerfgoed.nl/monumenten/507193','https://commons.wikimedia.org/wiki/Category:Sint-Clemenskerk_(Hulsberg)','https://www.wikidata.org/wiki/Q1906387','https://www.openstreetmap.org/way/278050016','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0951100000003244','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
