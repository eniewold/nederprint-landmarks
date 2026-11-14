import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Rooms-katholieke Sint-Victor-en-Gezellenkerk, Sint Victorstraat 1 in Wamel (gemeente West Maas en Waal, Gelderland). Een
// driebeukige kruisbasiliek in traditionalistische trant van J.J.M. van Halteren, gebouwd 1952-1954 ter vervanging van de in 1944
// verwoeste kerk (Reliwiki; BAG-bouwjaar 1555 is het jaartal van de oude parochie). Lager westbouw met roosvenster en een
// portiek van drie bogen, traptorentje in de zuidwesthoek en doopkapel met een driezijdige uitbouw in de noordwesthoek; schip
// en koor onder één zadeldak tussen topgevels met een schoorsteenvormige top, lessenaarsdaken op de zijbeuken, een dwarsschip
// met topgevels, een halfronde apsis, twee lage vleugels met zadeldak naast het koor (sacristie en gang naar de pastorie) en een
// slanke vierkante toren met een laag tentdak in de hoek van de zuidarm en het koor. Alles is één BAG-pand
// (0668100000000741); de pastorie ten zuiden (0668100000019414) blijft een eigen PDOK-pand.
// Gebouwstelsel: u langs de as (13,6 graden in RD, de richting van de BAG-langsgevels en de nok in AHN en 3D BAG), van west
// (voorgevel u = -23,54) naar oost (apsis u = 25,8); v 90 graden linksom (noord). RD 160535 / 432510 ligt op u = 0, v = 0.
// De oorsprong ligt op de as van het schip (v = -1,1) bij u = 0; het model staat in x = u, y = v + 1,1.
// Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt aan de noord-, west- en oostkant op +9,6 tot +9,9 en aan de zuidkant op
// +9,2 tot +9,4 (3D BAG +9,24); de modelnul ligt op +9,4.
const slug='st-victor-kerk-wamel',G0=9.4,B=G0-.35;
const C0=[160535,432510],A=13.6*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]],VC=-1.1;
const O=[+(C0[0]+VC*nx[0]).toFixed(2),+(C0[1]+VC*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
const sq=(c,h,z)=>at(rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h),z);
const box=(u0,v0,u1,v1,z0,z1)=>prism(rect(u0,v0,u1,v1),z0,z1);
// Veelhoek (tegen de klok in) met per zijde i (P[i] -> P[i+1]) een eigen verschuiving naar buiten.
const offset=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t}});
  return L.map((l,i)=>{const k=L[(i+L.length-1)%L.length],den=k.t[0]*l.t[1]-k.t[1]*l.t[0];
    const s=((l.p[0]-k.p[0])*l.t[1]-(l.p[1]-k.p[1])*l.t[0])/den;return [k.p[0]+k.t[0]*s,k.p[1]+k.t[1]*s]})};
// Overstek van 0,3 m langs de goot E met een onderkant van 45 graden, afgesneden door de dakvlakken.
const eaves=(P,d,E,roofs)=>{const o=offset(P,d);return trim(hull([...at(P,E-.9),...at(o,E-.6),...at(o,E+8)]),roofs)};
const ridgeV=(K,R,vc)=>[[0,K,R-K*vc],[0,-K,R+K*vc]];   // nok langs u op v = vc
const ridgeU=(K,R,uc)=>[[K,0,R-K*uc],[-K,0,R+K*uc]];   // nok langs v op u = uc
const roofed=(poly,planes)=>trim(prism(poly,B,40),planes);
const up=(planes,dz)=>planes.map(([a,b,c])=>[a,b,c+dz]);

// Schip en koor (BAG): middenbeuk tussen de muren v = 5,4 en -7,6 (koor: 5,47 en -7,56), van de westgevel op u = -17,4 tot
// de oostgevel op u = 21,85. Eén zadeldak met helling 0,75 (37 graden; 3D BAG 36-37 graden) en de nok op NAP +25,65 (AHN
// 25,5-25,7 over de hele lengte, 3D BAG 25,72); de goot met 0,3 m overstek ligt op +20,55 (AHN 20,5-20,6).
const W=6.5,K=.75,R=25.65,E=R-K*W,NU0=-17.4,NU1=21.85;
const naveRoofs=ridgeV(K,R,VC);
const nave=roofed(rect(NU0,VC-W,NU1,VC+W),naveRoofs);
const naveEaves=eaves(rect(NU0,VC-W,NU1,VC+W),[.3,0,.3,0],E,naveRoofs);
// Topgevels: 0,35 m boven het dak, met op de top een schoorsteenvormig blok (AHN: west +27,4 over u = -17,3 tot -15,7 en 2 m
// breed, oost +27,15; foto's 2010-2012: west getrapt, oost recht).
const gables=[trim(box(NU0,VC-W,NU0+.5,VC+W,B,40),up(naveRoofs,.35)),trim(box(NU1-.5,VC-W,NU1,VC+W,B,40),up(naveRoofs,.35)),
  box(-17.3,VC-1.1,-15.7,VC+1.1,B,26.55),box(-17.1,VC-.7,-15.9,VC+.7,B,27.4),box(NU1-.9,VC-.8,NU1,VC+.8,B,27.15)];

// Zijbeuken (BAG): noord tot v = 8,42 (u = -16,44 tot -0,9) en 9,44 (u = -0,9 tot 4,35), zuid tot v = -10,72 (u = -20,31 tot
// -1,05) en -11,87 (u = -1,05 tot 4,35). Lessenaarsdak met helling 0,57 (30 graden; 3D BAG 29,4) van +16,75 tegen de
// middenbeuk (AHN 16,4-16,6 op 0,6 m van de muur) naar een goot op +15,0 (AHN 14,6-15,0). De zuidbeuk loopt door tot naast het
// westbouw en heeft daar een schild.
const KA=.57,ZA=16.75,VN=VC+W,VS=VC-W;
const nRoof=[[0,-KA,ZA+KA*VN]],sRoof=[[0,KA,ZA-KA*VS]],sHip=[[.75,0,14.97+.75*20.75]];
const zN=v=>ZA-KA*(v-VN),zS=v=>ZA-KA*(VS-v);
const aisles=[roofed(rect(-16.44,VN-.4,-.9,8.42),nRoof),eaves(rect(-16.44,VN-.4,-.9,8.42),[0,0,.3,0],zN(8.42),nRoof),
  roofed(rect(-.9,VN-.4,4.35,9.44),nRoof),eaves(rect(-.9,VN-.4,4.35,9.44),[0,0,.3,0],zN(9.44),nRoof),
  roofed(rect(-20.45,-10.72,-1.05,-5.65),[...sRoof,...sHip]),eaves(rect(-20.45,-10.72,-1.05,-5.65),[.3,0,0,.3],zS(-10.72),[...sRoof,...sHip]),
  roofed(rect(-1.05,-11.87,4.35,VS+.4),sRoof),eaves(rect(-1.05,-11.87,4.35,VS+.4),[.3,0,0,0],zS(-11.87),sRoof)];

// Westbouw (BAG): u = -23,54 tot de westgevel van het schip, v = -5,65 tot 3,34 (9 m breed, op de as). Zadeldak met helling
// 0,72 en de nok op +22,1 (AHN 22,0-22,3); goot +18,86 (AHN 18,6-19,2 met overstek). De voorgevel staat 0,3 m boven het dak en
// heeft op de top een blok van 1,5 m breed tot +23,7 (AHN 23,7; foto's).
const WV0=-5.65,WV1=3.34,WC=(WV0+WV1)/2,KW=.72,RW=22.1,EW=RW-KW*(WV1-WC);
const westRoofs=ridgeV(KW,RW,WC);
const westwork=union([roofed(rect(-23.54,WV0,NU0+.5,WV1),westRoofs),eaves(rect(-23.54,WV0,NU0+.5,WV1),[.3,0,.3,0],EW,westRoofs),
  trim(box(-23.54,WV0,-23.04,WV1,B,40),up(westRoofs,.3)),box(-23.54,WC-.75,-22.74,WC+.75,B,23.7)]);
// Traptorentje in de zuidwesthoek (BAG-afronding u = -22,57 tot -20,43): achtkant met straal 1,15 m tot +16,2 en een
// achtzijdig tentdak tot +17,7 (AHN 17,5-17,75; foto's 2010-2012).
const TT=[-21.4,-5.95],oct=(c,r,z)=>Array.from({length:8},(_,k)=>{const a=(k+.5)*Math.PI/4;return [c[0]+r*Math.cos(a),c[1]+r*Math.sin(a),z]});
const turret=union([prism(oct(TT,1.15,0).map(([u,v])=>[u,v]),B,16.2),hull([...oct(TT,1.15,16.18),[TT[0],TT[1],17.7]])]);

// Doopkapel in de noordwesthoek (BAG u = -21,49 tot -16,44, v = 3,34 tot 8,95): schilddak met de nok langs v op +16,3 (AHN
// 16,2-16,3), helling 0,75, goot +14,4 (AHN 14,0-14,8); met een driezijdige uitbouw tot v = 10,0 onder een lager schilddak
// (goot +11,8, AHN 11,7-13,5).
const BU0=-21.49,BU1=-16.44,BUC=(BU0+BU1)/2,BV1=8.95,KB=.75,RB=16.3,EB=RB-KB*(BU1-BUC);
const baptRoofs=[...ridgeU(KB,RB,BUC),[0,-KB,EB+KB*BV1]];
const bapt=union([roofed(rect(BU0,3.0,BU1,BV1),baptRoofs),eaves(rect(BU0,3.0,BU1,BV1),[0,.3,.3,.3],EB,baptRoofs)]);
const BP=[[BU0,BV1],[BU1,BV1],[-17.57,10.0],[-20.09,10.02]];
const bayRoofs=[];
for(const i of [1,2,3]){const p=BP[i],q=BP[(i+1)%4],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  // z <= 11.8 + afstand naar binnen vanaf de zijde p-q (helling 1)
  bayRoofs.push([-n[0],-n[1],11.8+n[0]*p[0]+n[1]*p[1]])}
const bay=roofed([[BU0,BV1-.3],[BU1,BV1-.3],BP[2],BP[3]],bayRoofs);

// Dwarsschip (BAG): u = 4,35 tot 14,1, v = -16,05 tot 13,65. Zadeldak met de nok langs v op +21,7 (AHN 21,6-21,7, 3D BAG
// 21,69) en helling 0,82 (39 graden; 3D BAG 39,2-39,7); goot +17,7 (AHN 17,4 met overstek). Topgevels 0,35 m boven het dak met
// een blok van 1,1 m tot +23,0 (AHN 22,7-23,0; foto's).
const TU0=4.35,TU1=14.1,TUC=(TU0+TU1)/2,TV0=-16.05,TV1=13.65,KT=.82,RT=21.7,ET=RT-KT*(TU1-TUC);
const tRoofs=ridgeU(KT,RT,TUC);
const transept=union([roofed(rect(TU0,TV0,TU1,TV1),tRoofs),eaves(rect(TU0,TV0,TU1,TV1),[0,.3,0,.3],ET,tRoofs),
  trim(box(TU0,TV1-.5,TU1,TV1,B,40),up(tRoofs,.35)),trim(box(TU0,TV0,TU1,TV0+.5,B,40),up(tRoofs,.35)),
  box(TUC-.55,TV1-.9,TUC+.55,TV1,B,23.0),box(TUC-.55,TV0,TUC+.55,TV0+.9,B,23.0)]);

// Apsis (BAG): halve cirkel met straal 3,9 m op de oostgevel (u = 21,85, v = -1,1), muren tot +18,85 (foto 2012: goot 9,1 m
// boven het maaiveld) en een halve kegel met 0,3 m overstek tot +21,35 tegen de gevel (AHN 21,1-21,8 op 1-1,5 m van het hart).
const AC=[NU1,VC],AR=3.9,AE=18.85,AT=21.35,half=(r,z)=>Array.from({length:13},(_,k)=>{const a=-Math.PI/2+k*Math.PI/12;return [AC[0]+r*Math.cos(a),AC[1]+r*Math.sin(a),z]});
const apse=union([prism(half(AR,0).map(([u,v])=>[u,v]),B,AE),hull([...half(AR,AE-.3),...half(AR+.3,AE),[AC[0],AC[1]-AR-.3,AE],[AC[0],AC[1],AT]])]);

// Vleugels naast het koor (BAG): noord u = 14,1 tot 20,3, v tot 14,6 (sacristie), zuid u = 13,96 tot 20,15, v tot -21,5
// (gang naar de pastorie). Zadeldak met de nok langs v op +16,9 (AHN 16,8-16,9 bij u = 17,0-17,5) en helling 0,72 (AHN), goot
// +14,67. De noordvleugel eindigt in een topgevel met schoorsteen (foto 2012), de zuidvleugel sluit aan op de pastorie.
const KV=.72,RV=16.9;
const wing=(u0,u1,v0,v1)=>{const uc=(u0+u1)/2,r=ridgeU(KV,RV,uc),e=RV-KV*(u1-uc);return union([roofed(rect(u0,v0,u1,v1),r),eaves(rect(u0,v0,u1,v1),[0,.3,0,.3],e,r)])};
const wings=[wing(14.1,20.3,VN-.4,14.6),wing(13.96,20.15,-21.5,VS+.4),box(16.75,13.7,17.65,14.6,B,17.9)];

// Toren (AHN): 2,9 m in het vierkant op u = 14,65, v = -9,2, in de hoek van de zuidarm en het koor; muren tot +29,2, tentdak
// met 0,15 m overstek en helling 0,56 (29 graden; 3D BAG 28 graden) tot +30,1 (AHN 30,0-30,2). Kruis dunner dan 0,9 m.
const TC=[14.65,-9.0],TH=1.45,ZT=29.2,ZS=30.1;
const tower=union([prism(rect(TC[0]-TH,TC[1]-TH,TC[0]+TH,TC[1]+TH),B,ZT),
  hull([...sq(TC,TH,ZT-.2),...sq(TC,TH+.15,ZT-.05),...sq(TC,TH+.15,ZT+.02),[TC[0],TC[1],ZS]])]);

// Lisenen tussen de traveeën (foto's 2010-2012): 0,9 m breed en 0,25 m uit de gevel, op de lichtbeukmuren van +16,3 tot 0,8 m
// onder de goot en op de zijbeukmuren tot 0,7 m onder de goot, met een schuin kapje.
const lis=(u,vw,s,z0,z1)=>{const p=[];for(const du of [-.45,.45])p.push([u+du,vw-s*.05,z0],[u+du,vw+s*.25,z0],[u+du,vw-s*.05,z1],[u+du,vw+s*.25,z1-.3]);return hull(p)};
const BAYS=[-13.78,-10.15,-6.53,-2.9,.73];
const lisenes=[];
for(const u of BAYS){lisenes.push(lis(u,VN,1,16.3,E-.8),lis(u,VS,-1,16.3,E-.8));
  const vn=u>-.9?9.44:8.42,vs=u>-1.05?-11.87:-10.72;lisenes.push(lis(u,vn,1,B,zN(vn)-.7),lis(u,vs,-1,B,zS(vs)-.7))}

// Vensters, deuren, roos en galmgaten als blinde nissen van 0,35 m; het profiel (s, z in NAP) op het gevelvlak wordt aan de
// achterkant evenveel verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt.
// Ronde bogen zijn als spitsboog benaderd zodat ze printbaar blijven.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const square=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1],[-r,z1]]};
const octo=(d,zc)=>Array.from({length:8},(_,k)=>{const a=(k+.5)*Math.PI/4;return [d/2*Math.cos(a),zc+d/2*Math.sin(a)]});
const niche=([u,v],deg,prof,depth=.35,front=.1)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Westbouw: portiek van drie bogen (1,4 m, tot 3,3 m boven het maaiveld, 0,9 m diep) en het roosvenster van 2,6 m op +16,9.
for(const v of [WC-2.2,WC,WC+2.2])cuts.push(niche([-23.54,v],180,pointed(1.4,G0+.1,G0+3.3),.9));
cuts.push(niche([-23.54,WC],180,octo(2.6,16.9)));
// Lichtbeuk: een rondboogvenster van 1 m per travee aan beide zijden, ook in het koor (twee per zijde).
for(const u of [-15.6,-11.96,-8.34,-4.71,-1.09,2.54,17.0,20.0])cuts.push(niche([u,VN],90,pointed(1,17.25,19.7)),niche([u,VS],-90,pointed(1,17.25,19.7)));
// Zijbeuken: per travee een venster van 1,1 m (de gekoppelde rondboogjes).
for(const u of [-15.6,-11.96,-8.34,-4.71])cuts.push(niche([u,8.42],90,pointed(1.1,G0+1.6,13.4)),niche([u,-10.72],-90,pointed(1.1,G0+1.6,13.4)));
cuts.push(niche([1.73,9.44],90,pointed(1.1,G0+1.6,13.0)),niche([1.65,-11.87],-90,pointed(1.1,G0+1.6,13.0)));
// Dwarsschip: een groot rondboogvenster van 1,8 m in elke kopgevel.
cuts.push(niche([TUC,TV1],90,pointed(1.8,11.2,17.0)),niche([TUC,TV0],-90,pointed(1.8,11.2,17.0)));
// Apsis: drie rondboogvensters van 1 m (foto 2012: 4,9 tot 8,2 m boven het maaiveld).
for(const d of [-45,0,45]){const a=d*Math.PI/180;cuts.push(niche([AC[0]+AR*Math.cos(a),AC[1]+AR*Math.sin(a)],d,pointed(1,14.5,17.8)))}
// Toren: twee galmgaten van 0,75 m op elke zijde (foto's 2010).
for(const [deg,c] of [[0,[TC[0]+TH,TC[1]]],[180,[TC[0]-TH,TC[1]]],[90,[TC[0],TC[1]+TH]],[-90,[TC[0],TC[1]-TH]]])
  for(const s of [-.5,.5]){const a=deg*Math.PI/180,t=[-Math.sin(a),Math.cos(a)];cuts.push(niche([c[0]+s*t[0],c[1]+s*t[1]],deg,pointed(.75,25.3,27.4),.3))}
// Vleugels: vensters op de begane grond in de oostgevels (foto 2012).
for(const v of [8.3,11.0,13.4])cuts.push(niche([20.3,v],0,square(.9,G0+1.0,G0+2.6)));
for(const v of [-10.3,-13.2,-16.1,-19.0])cuts.push(niche([20.15,v],0,square(.9,G0+1.0,G0+2.6)));

const solid=union([nave,naveEaves,...gables,...aisles,westwork,turret,bapt,bay,transept,apse,...wings,tower,...lisenes])
  .subtract(union(cuts)).translate([0,-VC,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8-0,9 m buiten de gevels (gebouwstelsel, omgerekend naar het model): voor het portiek, de doopkapel, langs
// beide zijbeuken, voor de kopgevels van het dwarsschip, voor de noordvleugel, de apsis, de zuidvleugel en het traptorentje.
const gp=[[-24.4,-1.1],[-22.3,6.0],[-12,9.3],[-4,9.3],[9.3,14.5],[17.2,15.4],[26.7,-1.1],[21.0,-14.0],[9.3,-16.9],[-9,-11.6],[-16,-11.6],[-23.4,-7.0]]
  .map(([u,v])=>[+u.toFixed(2),+(v-VC).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'St. Victorkerk Wamel',origin:O,xAxis:axis,groundOffsetMetres:-.25,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0668100000000741'],
  description:'Rooms-katholieke Sint-Victor-en-Gezellenkerk aan de Sint Victorstraat in Wamel (J.J.M. van Halteren, 1952-1954): driebeukige kruisbasiliek met westbouw (portiek van drie bogen, roosvenster), traptorentje, doopkapel met uitbouw, schip en koor onder één zadeldak tussen topgevels met schoorsteenvormige top, lessenaarsdaken op de zijbeuken, dwarsschip, halfronde apsis, twee lage vleugels naast het koor en een slanke toren met laag tentdak; vensters en galmgaten als blinde nissen; oorsprong op de as van het schip, x-as langs de as (13,6 graden in RD, naar de apsis), +y naar het noorden.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:R,naveEavesNapM:+E.toFixed(2),naveRoofSlopeDeg:37,aisleEavesNapM:15.0,westworkRidgeNapM:RW,transeptRidgeNapM:RT,transeptEavesNapM:+ET.toFixed(2),apseEavesNapM:AE,towerSideM:2*TH,towerEavesNapM:ZT,towerTopNapM:ZS,wingRidgeNapM:RV,lengthM:23.54+25.8,transeptSpanM:TV1-TV0,built:'1952-1954 (BAG 1555)',architect:'J.J.M. van Halteren'},
  sources:['https://reliwiki.nl/index.php/Wamel,_Sint_Victorstraat_1_-_Victor','https://www.openstreetmap.org/way/293709073','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0668100000000741','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
