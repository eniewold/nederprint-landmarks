import {union,hull,prism,rect,circle,ring3,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// O.L. Vrouw Onbevlekt Ontvangenkerk in Terwinselen (Kerkrade, Sint Hubertuslaan 80 / Dr. Nolensstraat 2; rijksmonument 513738):
// eclectische kruiskerk van J.H.H. van Groenendael (1921-1923) met dubbele kruisarmen. Westgevel met een uitspringend middendeel
// dat in een topgevel uitloopt, een portaal met zadeldak en twee terugliggende hoekdelen met steile halve schilddaken; schip en
// zijbeuken onder één brede kap met steunberen; eerste dwarsschip met topgevels zo hoog als het schip; tussen de kruisarmen lage
// kapellen met een tentdak (noord met een plat aanbouwtje, zuid met platte sacristie-aanbouwen); tweede, lager dwarsschip met
// topgevels; priesterkoor met halfronde apsis onder een kegeldak. Vierkante toren in de oksel van schip en noordelijke kruisarm
// met een hoog leien tentdak met vier dakkapelletjes.
// Stelsel: u langs de nok van het schip van de westgevel naar het koor (azimut 9,9°; BAG-gevels en AHN-nokken), v haaks naar het
// noorden; (0, 0) op RD 200016,03 / 319989,80, op de as van het schip. z boven NAP +151,6 (AHN-DTM 152,0 aan de westkant, 151,4 tot
// 151,6 aan de oostkant).
const slug='ol-vrouw-onbevlekt-ontvangenkerk-kerkrade',B=-.4,G=151.6,O=[200016.03,319989.8],TH=9.9*Math.PI/180;
const axis=[+Math.cos(TH).toFixed(6),+Math.sin(TH).toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=50,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op hoogte E op de muurlijn door p (uitwendige normaal n) begint en met k per meter naar binnen stijgt.
const pl=(p,n,E,k)=>{const l=Math.hypot(...n),m=[n[0]/l,n[1]/l];return [-k*m[0],-k*m[1],E+k*(p[0]*m[0]+p[1]*m[1])]};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const S=[0,-1],N=[0,1],W=[-1,0],E=[1,0];
// Kroonlijst langs de muur p0→p1 met uitwendige normaal n: bovenkant E+0,1, uitkraging o op een kraag van 45°.
const cor=(p0,p1,n,E,o=.3)=>{const pts=[];for(const e of [p0,p1]){const P=(d,z)=>[e[0]+n[0]*d,e[1]+n[1]*d,z];
  pts.push(P(-.05,E-o-.1),P(0,E-o-.1),P(o,E-.1),P(o,E+.1),P(-.05,E+.1))}return hull(pts)};
// Steunbeer op de muur in p (uitwendige normaal n): breedte w, diepte d, tot z1 met een afzaat van 45°.
const buttress=(p,n,w,d,z1)=>{const t=[-n[1],n[0]],pts=[];for(const s of [-w/2,w/2])for(const [dd,z] of [[-.1,B],[d,B],[d,z1],[-.1,z1+d+.1]])
  pts.push([p[0]+t[0]*s+n[0]*dd,p[1]+t[1]*s+n[1]*dd,z]);return hull(pts)};

// ---------- Schip ----------
// Schip en zijbeuken onder één kap (AHN-DSM en 3D BAG: nok NAP +169,7 op v 0, goten +160,9 op de zijmuren v ±8,5, helling 46°),
// van de hoekdelen (u -20,2) tot in het eerste dwarsschip.
const R=nap(169.7),NV=8.5,NE=nap(160.9),NK=(R-NE)/NV;
const nave=roofed(rect(-20.2,-NV,0,NV),[pl([0,NV],N,NE,NK),pl([0,-NV],S,NE,NK)]);
// Uitspringend middendeel van de westgevel (BAG u -22,2, v ±5,2) onder dezelfde kap: de topgevel.
const FU=-22.2,FV=5.2,front=roofed(rect(FU,-FV,-20,FV),[pl([0,NV],N,NE,NK),pl([0,-NV],S,NE,NK)]);
// Portaal met zadeldak (BAG u -23,75, v ±2,25; 3D BAG: goot NAP +156,5, nok +158,7).
const PU=-23.75,PV=2.25,PE=nap(156.5),porch=roofed(rect(PU,-PV,FU+.1,PV),[pl([0,PV],N,PE,2.2/PV),pl([0,-PV],S,PE,2.2/PV)]);
// Terugliggende hoekdelen (BAG u -20,2 .. -17,2, |v| 4,4 .. 8,5; 3D BAG: goot NAP +163,5, steile halve schilddaken van 69° met de nok
// haaks op de gevel op +167,4).
const KE=nap(163.5),KK=2.6,corner=sg=>{const y=v=>sg*v;return roofed(rect(-20.2,y(4.4),-17.2,y(NV)),[pl([-20.2,0],W,KE,KK),pl([-17.2,0],E,KE,KK),pl([0,y(NV)],[0,sg],KE,2.5)])};
const corners=[corner(1),corner(-1)];

// ---------- Eerste dwarsschip, kapellen en het oostelijke schip ----------
// Dwarsschip (BAG u -2,2 .. 9,4, v -12,8 .. 12,9; AHN: nok NAP +169,6 op u 3,6, goten +164,0, topgevels aan beide kopse kanten).
const T1=[-2.2,9.4],T1C=3.6,T1V=[-12.8,12.9],T1E=nap(164.0),T1K=(nap(169.6)-T1E)/(T1C-T1[0]);
const transept1=roofed(rect(T1[0],T1V[0],T1[1],T1V[1]),[pl([T1[0],0],W,T1E,T1K),pl([T1[1],0],E,T1E,T1K)]);
// Schip tussen de kruisarmen (3D BAG en AHN: muren v ±6,3, goot NAP +164,0, nok +169,7).
const EV=6.3,EE=nap(164.0),EK=(R-EE)/EV;
const naveEast=roofed(rect(9,-EV,14.6,EV),[pl([0,EV],N,EE,EK),pl([0,-EV],S,EE,EK)]);
// Kapellen met tentdak tussen de kruisarmen (3D BAG: u 9,6 .. 13,8, |v| 6,0 .. 11,4, goot NAP +160,1, nok +162,2 op u 11,7).
const CE_=nap(160.1),chapel=sg=>roofed(rect(9.2,sg*5.9,14.5,sg*11.4),[pl([9.6,0],W,CE_,1.0),pl([13.8,0],E,CE_,1.0),pl([0,sg*11.4],[0,sg],CE_,1.0)]);
const chapels=[chapel(1),chapel(-1)];
// Plat aanbouwtje van één laag voor de noordkapel (3D BAG: u 8,7 .. 13,6, v 11,3 .. 12,9, NAP +155,4) en de sacristie-aanbouwen aan
// de zuidkant (AHN-DSM: lessenaarsdak tegen de kopgevel van NAP +157,7 naar +155,2, plat op +155,4 en +157,6).
const annexN=prism(rect(8.7,11.2,13.6,12.9),B,nap(155.4));
const annexS=[roofed(rect(6.6,-15.0,8.6,-12.7),[pl([0,-15.0],S,nap(155.2),2.5/2.2)],nap(157.8)),prism(rect(8.5,-15.0,12.2,-11.2),B,nap(155.4)),prism(rect(12.1,-15.0,14.5,-11.2),B,nap(157.6))];

// ---------- Tweede dwarsschip, koor en apsis ----------
// Tweede, lagere dwarsschip (BAG u 14,4 .. 23,1, v -15,0 .. 15,4; AHN: nok NAP +166,6 op u 18,75, goten +161,5, topgevels).
const T2=[14.4,23.1],T2C=18.75,T2V=[-15.0,15.4],T2E=nap(161.5),T2K=(nap(166.6)-T2E)/(T2C-T2[0]);
const transept2=roofed(rect(T2[0],T2V[0],T2[1],T2V[1]),[pl([T2[0],0],W,T2E,T2K),pl([T2[1],0],E,T2E,T2K)]);
// Priesterkoor (3D BAG: v ±5,3, goot NAP +165,0, nok +169,7 doorlopend tot de oostgevel op u 23,8).
const QV=5.3,QE=nap(165.0),QU=23.8,QK=(R-QE)/QV;
const choir=roofed(rect(14.4,-QV,QU,QV),[pl([0,QV],N,QE,QK),pl([0,-QV],S,QE,QK)]);
// Halfronde apsis (AHN-DSM: straal 3,1, muur tot NAP +159,3, kegeldak tegen de koorgevel tot +163,3).
const AR_=3.1,AE=nap(159.3),half=Array.from({length:13},(_,k)=>{const a=-Math.PI/2+Math.PI*k/12;return [QU-.05+AR_*Math.cos(a),AR_*Math.sin(a)]});
const apse=union([prism(half,B,AE+.02),hull([...ring3(half,AE),[QU-.05,0,nap(163.3)]])]);

// ---------- Toren ----------
// Vierkante toren in de oksel van schip en noordarm (AHN-DSM: u -8,0 .. -1,0, v 7,4 .. 14,4; kroonlijst NAP +183,0) met hoeklisenen
// tot de goot van het schip, een kroonlijst op een kraag en een leien tentdak van 75° tot +195,8 (AHN-DSM-top 195,9; kruis niet).
const TW=[-8.0,7.4,-1.0,14.4],TC=[(TW[0]+TW[2])/2,(TW[1]+TW[3])/2],TT=nap(182.6),TR=nap(183.05),TTOP=nap(195.8);
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);
const tower=prism(rect(...TW),B,TT+.02);
const towerFoot=union([0,1,2,3].map(k=>{const cx=k&1?TW[2]:TW[0],cy=k&2?TW[3]:TW[1],sx=k&1?1:-1,sy=k&2?1:-1;
  // hoeklisene 1,3 m breed per zijde, 0,25 m uitspringend, met een afzaat van 45° op NAP +166,0
  const big=rect(Math.min(cx,cx-sx*1.3),Math.min(cy,cy-sy*1.3),Math.max(cx,cx-sx*1.3),Math.max(cy,cy-sy*1.3));
  const out=rect(Math.min(cx-sx*1.3,cx+sx*.25),Math.min(cy-sy*1.3,cy+sy*.25),Math.max(cx-sx*1.3,cx+sx*.25),Math.max(cy-sy*1.3,cy+sy*.25));
  return hull([...at(out,B),...at(out,nap(166.0)),...at(big,nap(166.3))])}));
const towerCor=hull([...at(grow(TW,-.05),TT-.4),...at(grow(TW,.3),TT-.05),...at(grow(TW,.3),TR),...at(grow(TW,-.05),TR)]);
const spire=hull([...at(grow(TW,.3),TR-.02),[TC[0],TC[1],TTOP]]);
// Dakkapelletjes op elk vlak van het tentdak (foto's: ca. 2,7 m boven de goot, 1,1 m breed); de onderkant ligt op het dakvlak.
const SPH=TTOP-TR+.02,SPR=3.5+.3,rAt=z=>SPR*(TTOP-z)/SPH;
const lucarnes=[[1,0],[-1,0],[0,1],[0,-1]].map(n=>{const t=[-n[1],n[0]],z0=nap(185.6),h=1.2,P=(r,s,z)=>[TC[0]+n[0]*r+t[0]*s,TC[1]+n[1]*r+t[1]*s,z];
  // front 0,35 m voor het dakvlak; de onderkant loopt steiler dan 45° terug naar het dakvlak.
  const rf=rAt(z0)+.35;return hull([P(rAt(z0-.45),-.55,z0-.45),P(rAt(z0-.45),.55,z0-.45),P(rf,-.55,z0),P(rf,.55,z0),P(rf,-.55,z0+h),P(rf,.55,z0+h),P(rf,0,z0+h+.55),P(rAt(z0+h)-.3,-.55,z0+h),P(rAt(z0+h)-.3,.55,z0+h),P(rAt(z0+h+.55)-.3,0,z0+h+.55)])});

// ---------- Steunberen en kroonlijsten ----------
// Schip: drie traveeën van 5 m met steunberen (register; foto's); kruisarmen: steunberen op de hoeken (tot NAP +157,5).
const BZ=nap(157.5);
const buttresses=[...[-12.2,-7.2].map(u=>buttress([u,-NV],S,.9,.7,BZ)),buttress([-12.2,NV],N,.9,.7,BZ),
  ...[[T1[0],T1V[0]],[T1[1],T1V[0]],[T1[1],T1V[1]],[T2[0],T2V[0]],[T2[1],T2V[0]],[T2[0],T2V[1]],[T2[1],T2V[1]]].flatMap(([u,v])=>{
    const su=u===T1[0]||u===T2[0]?-1:1,sv=Math.sign(v);return [buttress([u-su*.45,v],[0,sv],.9,.6,BZ),buttress([u,v-sv*.45],[su,0],.9,.6,BZ)]})];
const cornices=[cor([-17.2,NV],[TW[0],NV],N,NE),cor([-17.2,-NV],[T1[0],-NV],S,NE),
  cor([T1[0],-NV],[T1[0],T1V[0]],W,T1E),...[1,-1].map(sg=>cor([T1[1],sg*EV],[T1[1],sg>0?T1V[1]:T1V[0]],E,T1E)),
  ...[1,-1].flatMap(sg=>[cor([T2[0],sg*EV],[T2[0],sg>0?T2V[1]:T2V[0]],W,T2E),cor([T2[1],sg*QV],[T2[1],sg>0?T2V[1]:T2V[0]],E,T2E)]),
  ...[1,-1].map(sg=>cor([T2[1],sg*QV],[QU,sg*QV],[0,sg],QE))];

// Twee dakkapelletjes op het schip tussen de kruisarmen (luchtfoto: één per dakvlak bij u 12), 1,0 m breed met een puntdakje.
const dormer=(p0,d,zf,w=1.0,len=1.6)=>{const t=[-d[1],d[0]],pts=[];for(const dd of [0,len]){const b=[p0[0]+d[0]*dd,p0[1]+d[1]*dd];
  for(const s of [-w/2,w/2])pts.push([b[0]+t[0]*s,b[1]+t[1]*s,zf-.15],[b[0]+t[0]*s,b[1]+t[1]*s,zf+1.0]);pts.push([b[0],b[1],zf+1.5])}return hull(pts)};
const DZ=nap(165.4),dormers=[1,-1].map(sg=>dormer([12.0,sg*(EV-(DZ-EE)/EK)],[0,-sg],DZ));
let solid=union([nave,front,porch,...corners,transept1,naveEast,...dormers,...chapels,annexN,...annexS,transept2,choir,apse,tower,towerFoot,towerCor,spire,...lucarnes,...buttresses,...cornices]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1; rondboog, rond of recht, met een plafond dat onder 45° de
// muur in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch='round'}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const zc=(z0+z1)/2,hh=(z1-z0)/2;
  const prof=arch==='oval'?Array.from({length:16},(_,k)=>{const a=2*Math.PI*k/16;return [r*Math.cos(a),zc+hh*Math.sin(a),Math.sin(a)>0?1:0]}):arch==='diamond'?[[0,z0,0],[r,zc,0],[0,z1,1],[-r,zc,0]]:arch==='round'?[[-r,z0,0],[r,z0,0],...Array.from({length:9},(_,k)=>{const a=Math.PI*k/8;return [r*Math.cos(a),z1-r+r*Math.sin(a),1]})]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const cuts=[];
// Westgevel: deur in het portaal, beeldnis, rond venster in de topgevel; zij-ingangen en vensters in de hoekdelen.
cuts.push(opening([PU,0],W,1.8,0,nap(154.9),{depth:.5}),opening([FU,0],W,1.0,nap(159.2),nap(161.6)),opening([FU,0],W,2.0,nap(165.0),nap(167.0),{arch:'oval'}));
for(const sg of [1,-1]){cuts.push(opening([-20.2,sg*6.5],W,1.1,0,nap(154.2),{arch:'flat'}),opening([-20.2,sg*6.5],W,.8,nap(158.3),nap(160.4)),
  opening([-18.7,sg*NV],[0,sg],.9,nap(155.0),nap(158.0)),opening([FU,sg*3.3],W,1.4,nap(159.9),nap(161.3),{arch:'oval'}))}
// Schip: een rondboogvenster per travee (noord twee, de derde travee ligt achter de toren).
for(const u of [-14.7,-9.7,-4.7])cuts.push(opening([u,-NV],S,1.5,nap(154.6),nap(159.4)));
for(const u of [-14.7,-10.4])cuts.push(opening([u,NV],N,1.5,nap(154.6),nap(159.4)));
// Kopgevels van de kruisarmen: twee rondboogvensters en een ruit in de topgevel.
for(const [v,sg] of [[T1V[1],1],[T1V[0],-1]]){const n=[0,sg];for(const u of [1.7,5.5])cuts.push(opening([u,v],n,1.4,nap(155.2),nap(160.6)));
  if(sg>0)cuts.push(opening([T1C,v],n,1.4,nap(165.0),nap(167.0),{arch:'diamond'}))}
for(const [v,sg] of [[T2V[1],1],[T2V[0],-1]]){const n=[0,sg];for(const u of [17.0,20.5])cuts.push(opening([u,v],n,1.3,nap(155.0),nap(159.6)));
  cuts.push(opening([T2C,v],n,1.3,nap(162.4),nap(164.4),{arch:'diamond'}))}
// Kopgevel zuidarm eerste dwarsschip: de ruit boven het lessenaarsdak.
cuts.push(opening([T1C,T1V[0]],S,1.4,nap(165.0),nap(167.0),{arch:'diamond'}));
// Kapellen: een venster in de buitengevel; apsis: drie rondboogvensters.
for(const sg of [1,-1])cuts.push(opening([11.6,sg*11.4],[0,sg],1.0,nap(156.6),nap(159.2)));
for(const a of [-50,0,50]){const r=a*Math.PI/180,n=[Math.cos(r),Math.sin(r)];cuts.push(opening([QU+AR_*n[0],AR_*n[1]],n,.9,nap(154.8),nap(158.0),{depth:.25}))}
// Toren: galmgat op elke zijde, wijzerplaat en paneel met lisenen op noord, west en oost, rond venster onderin de noordgevel.
const tf=[[[TW[0],TC[1]],W],[[TW[2],TC[1]],E],[[TC[0],TW[1]],S],[[TC[0],TW[3]],N]];
for(const [c,n] of tf){cuts.push(opening(c,n,1.5,nap(178.9),nap(181.6),{depth:.4}));
  if(n!==S)cuts.push(opening(c,n,1.6,nap(175.2),nap(176.8),{arch:'oval'}),opening(c,n,3.0,nap(169.4),nap(174.6),{arch:'flat',depth:.3}))}
cuts.push(opening([TC[0],TW[3]],N,2.6,nap(153.7),nap(156.3),{arch:'oval'}));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten het portaal, de hoekdelen, de toren, beide kruisarmen, de kapellen en de apsis. Het terrein
// loopt van NAP +152,0 aan de westkant naar +151,4 aan de oostkant.
const gp=[[-24.5,0],[-21,7.5],[-21,-7.5],[-12,9.3],[-4.5,15.2],[3.6,13.7],[3.6,-13.6],[-10,-9.3],[18.75,16.2],[18.75,-15.8],[24,9],[24,-9],[27.5,0]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'O.L. Vrouw Onbevlekt Ontvangenkerk Kerkrade',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0928100000124843'],description:'Rooms-katholieke O.L. Vrouw Onbevlekt Ontvangenkerk in Terwinselen (Kerkrade): eclectische kruiskerk met dubbele kruisarmen van J.H.H. van Groenendael (1921-1923), met een westgevel met topgevel, portaal en twee hoekdelen onder steile halve schilddaken, schip en zijbeuken onder één kap met steunberen, een eerste dwarsschip met topgevels, kapellen met tentdak en platte aanbouwen tussen de kruisarmen, een lager tweede dwarsschip, priesterkoor met halfronde apsis onder een kegeldak en een vierkante toren met een leien tentdak met vier dakkapelletjes in de oksel van schip en noordarm; oorsprong op de as van het schip, X-as langs de nok van west naar oost.',realWorld:{groundNapM:G,groundWestNapM:152.0,groundEastNapM:151.5,naveRidgeNapM:169.7,naveEaveNapM:160.9,naveWidthM:17.0,transept1RidgeNapM:169.6,transept1EaveNapM:164.0,transept1M:[11.6,25.7],transept2RidgeNapM:166.6,transept2EaveNapM:161.5,transept2M:[8.7,30.4],choirEaveNapM:165.0,apseRadiusM:3.1,apseTopNapM:163.3,cornerBaysRidgeNapM:167.4,chapelRidgeNapM:162.2,towerM:[7.0,7.0],towerCorniceNapM:183.0,towerTopNapM:195.8,lengthM:50.4,built:'1921-1923 (J.H.H. van Groenendael), mijnschade 1939 hersteld'},sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/513738','https://reliwiki.nl/index.php/Kerkrade,_Sint_Hubertuslaan_80_-_O.L._Vrouw_Onbevlekt_Ontvangenkerk','https://commons.wikimedia.org/wiki/Category:Onbevlekt_Ontvangen_Maagd_Mariakerk_(Kerkrade)','https://www.openstreetmap.org/way/283477165','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0928100000124843','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
