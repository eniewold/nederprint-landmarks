import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Rooms-katholieke kerk Onze Lieve Vrouw van Altijddurende Bijstand, Nieuw Wehlseweg 18 in Nieuw-Wehl (gemeente Doetinchem,
// Gelderland; gemeentelijk monument). Neoromaanse pseudobasiliek van Th.J. Geerts (Zevenaar), gebouwd 1924-1925 (BAG-bouwjaar
// 1920): westwerk met twee vierkante torens met tentdaken naast de topgevel van het schip, schip en koor onder één zadeldak met
// een kleine lichtbeukmuur boven de lessenaarsdaken van de zijbeuken, een dwarsschip met topgevels en de nok op dezelfde hoogte
// als het schip, zijkapellen naast het koor en een halfronde apsis. Het BAG-pand (0222100000595624) omvat ook de sacristievleugel
// ten oosten van het koor, de pastorie (1924-1925, ook van Geerts) en een aanbouw uit circa 2023-2025 die de lage
// verbindingsvleugel en de binnenplaats tussen kerk, sacristie en pastorie vervangt (sinds 2020 is het complex van zorginstelling
// Elver).
// Gebouwstelsel: u langs de as (16,4 graden in RD vanaf het noorden, de richting van de BAG-gevels en van de nokken in AHN en 3D
// BAG), van de voorgevel (u = -11,6, zuidzuidwest) naar de apsis (u = 23,6); v 90 graden linksom (westnoordwest). RD 209060 /
// 442440 ligt op u = 0, v = 0. De oorsprong ligt op de as van het schip (v = 3,0) bij u = 0; het model staat in x = u, y = v - 3.
// Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt rondom op +13,6 tot +13,8 (3D BAG +13,55); de modelnul ligt op +13,7.
const slug='onze-lieve-vrouwe-van-altijddurende-bijstand-wehl',G0=13.7,B=G0-.35;
const C0=[209060,442440],A=(90-16.4)*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]],VC=3.0;
const O=[+(C0[0]+VC*nx[0]).toFixed(2),+(C0[1]+VC*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
const box=(u0,v0,u1,v1,z0,z1)=>prism(rect(u0,v0,u1,v1),z0,z1);
// Veelhoek (tegen de klok in) met per zijde i (P[i] -> P[i+1]) een eigen verschuiving naar buiten.
const offset=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t}});
  return L.map((l,i)=>{const k=L[(i+L.length-1)%L.length],den=k.t[0]*l.t[1]-k.t[1]*l.t[0];
    const s=((l.p[0]-k.p[0])*l.t[1]-(l.p[1]-k.p[1])*l.t[0])/den;return [k.p[0]+k.t[0]*s,k.p[1]+k.t[1]*s]})};
// Overstek d langs de goot E met een onderkant van 45 graden, afgesneden door de dakvlakken. Zijden: zuid, oost, noord, west
// van rect() (v0, u1, v1, u0).
const eaves=(P,d,E,roofs)=>{const o=offset(P,d);return trim(hull([...at(P,E-.9),...at(o,E-.6),...at(o,E+8)]),roofs)};
const ridgeV=(K,R,vc)=>[[0,K,R-K*vc],[0,-K,R+K*vc]];   // nok langs u op v = vc
const ridgeU=(K,R,uc)=>[[K,0,R-K*uc],[-K,0,R+K*uc]];   // nok langs v op u = uc
const roofed=(poly,planes)=>trim(prism(poly,B,40),planes);
const up=(planes,dz)=>planes.map(([a,b,c])=>[a,b,c+dz]);

// Schip en koor (BAG): muren op v = -1,2 en 7,2 (8,4 m breed, as op v = 3,0), van de voorgevel tussen de torens (u = -11,6) tot
// de oostgevel van het koor op u = 17,9. Eén zadeldak met helling 0,934 (43 graden; AHN 0,93 over u = -8 tot 17,5, 3D BAG 43,3
// graden) en de nok op NAP +26,85 (AHN 26,65-26,75 op 0,5 m, 3D BAG 26,83); goot +22,93 met 0,3 m overstek.
const W=4.2,K=.934,R=26.85,E=R-K*W,NU0=-11.6,NU1=17.9,VN=VC+W,VS=VC-W;
const naveRoofs=ridgeV(K,R,VC);
const nave=roofed(rect(NU0,VS,NU1,VN),naveRoofs);
const naveEaves=eaves(rect(NU0,VS,NU1,VN),[.3,0,.3,0],E,naveRoofs);
// Topgevels van voorgevel en koor: 0,3 m boven het dak (foto's: gemetselde rand met een kruis op de top, het kruis is dunner
// dan 0,9 m).
const gables=[trim(box(NU0,VS,NU0+.5,VN,B,40),up(naveRoofs,.3)),trim(box(NU1-.5,VS,NU1,VN,B,40),up(naveRoofs,.3))];

// Zijbeuken (BAG): noord tot v = 9,84, zuid tot v = -4,24, van achter de torens (u = -9,5) tot het dwarsschip. Lessenaarsdak met
// helling 0,55 (29 graden; 3D BAG 28-29 graden) vanaf +21,0 tegen de lichtbeukmuur (AHN: 20,29 op 1,3 m en 19,74 op 2,3 m van
// de muur, aan beide kanten gelijk); de goot met 0,3 m overstek ligt op +19,4. Naast het koor (u = 14,25 tot 17,9) lopen ze als
// zijkapellen door: noord tot v = 10,4, zuid tot v = -4,4, het dak 0,45 m hoger (AHN 20,2-20,9).
const KA=.55,ZA=21.0;
const nRoof=(z)=>[[0,-KA,z+KA*VN]],sRoof=(z)=>[[0,KA,z-KA*VS]];
const zN=(v,z=ZA)=>z-KA*(v-VN),zS=(v,z=ZA)=>z-KA*(VS-v);
const aisle=(u0,u1,v0,v1,north,z)=>{const r=north?nRoof(z):sRoof(z),p=rect(u0,v0,u1,v1);
  return union([roofed(p,r),eaves(p,north?[0,0,.3,0]:[.3,0,0,0],north?zN(v1,z):zS(v0,z),r)])};
const ZC=ZA+.45;
const aisles=[aisle(-9.5,6.5,VN-.4,9.84,true,ZA),aisle(-9.5,6.5,-4.24,VS+.4,false,ZA),
  aisle(14,NU1,VN-.4,10.4,true,ZC),aisle(14,NU1,-4.4,VS+.4,false,ZC)];

// Dwarsschip (AHN/BAG): u = 6,25 tot 14,25, v = -4,6 tot 10,6 (de armen steken 0,7 m buiten de zijbeuken uit). Zadeldak met de
// nok langs v op u = 10,25 en dezelfde hoogte als het schip (Wikipedia; AHN 26,5-26,6), helling 1,05 (46 graden; 3D BAG 46,5);
// goot +22,65. Topgevels 0,3 m boven het dak.
const TU0=6.25,TU1=14.25,TUC=(TU0+TU1)/2,TV0=-4.6,TV1=10.6,KT=1.05,ET=R-KT*(TU1-TUC);
const tRoofs=ridgeU(KT,R,TUC);
const transept=union([roofed(rect(TU0,TV0,TU1,TV1),tRoofs),eaves(rect(TU0,TV0,TU1,TV1),[0,.3,0,.3],ET,tRoofs),
  trim(box(TU0,TV1-.5,TU1,TV1,B,40),up(tRoofs,.3)),trim(box(TU0,TV0,TU1,TV0+.5,B,40),up(tRoofs,.3))]);

// Apsis (BAG): halve cirkel met straal 4,25 m rond u = 19,35, v = 3,0, met een recht stuk vanaf de koorgevel (u = 17,9). Muren
// tot +21,0 (3D BAG: dakvlakken vanaf 20,7-21,0); halve kegel in 8 vlakken met 0,3 m overstek tot +25,1 (3D BAG 25,08, AHN
// 24,7-25,0 net achter de koorgevel), helling 0,92.
const AC=[19.35,VC],AR=4.25,AE=21.0,AT=25.1;
const half=(r,z)=>Array.from({length:9},(_,k)=>{const a=-Math.PI/2+k*Math.PI/8;return [AC[0]+r*Math.cos(a),AC[1]+r*Math.sin(a),z]});
const apse=union([prism([[NU1-.3,VC-AR],...half(AR,0).map(([u,v])=>[u,v]),[NU1-.3,VC+AR]],B,AE),
  hull([...half(AR,AE-.3),...half(AR+.3,AE),[NU1-.3,VC-AR,AE-.3],[NU1-.3,VC+AR,AE-.3],[NU1-.3,VC-AR-.3,AE],[NU1-.3,VC+AR+.3,AE],
    [NU1-.3,VC,AT],[AC[0],AC[1],AT]])]);

// Torens (BAG): noord u = -11,83 tot -9,02, v = 7,2 tot 10,2; zuid u = -11,8 tot -8,77, v = -4,24 tot -1,22 (tot de schipmuur op -1,2 doorgezet); hun voorgevels
// staan 0,2 m voor de gevel van het schip. Schacht tot +26,6 (foto's: lijst op 12,9 m), klokkenverdieping 0,1 m terug, kroonlijst
// op een kraag van 45 graden 0,2 m buiten de schacht op +29,05 en een vierzijdig tentdak met helling 2,0 (63 graden; 3D BAG
// 62-65 graden) tot +32,5 (AHN 32,1 en 32,7, 3D BAG 32,44 en 32,6). De kruisen zijn dunner dan 0,9 m.
const ZL=26.6,ZK=29.05,ZT=32.5;
const tower=(u0,u1,v0,v1)=>{const c=[(u0+u1)/2,(v0+v1)/2],g=(d,z)=>at(rect(u0-d,v0-d,u1+d,v1+d),z);
  return union([prism(rect(u0,v0,u1,v1),B,ZL),hull([...g(0,ZL-.1),...g(-.1,ZL),...g(-.1,ZK-.3)]),
    hull([...g(-.1,ZK-.6),...g(.2,ZK-.3),...g(.2,ZK)]),hull([...g(.2,ZK-.01),[c[0],c[1],ZT]])])};
const TWN=[-11.83,-9.02,7.2,10.2],TWS=[-11.8,-8.77,-4.24,-1.2];
const towers=[tower(...TWN),tower(...TWS)];

// Steunberen tegen de noordgevel (BAG): op u = -4,13 en 0,93 tegen de zijbeuk en op de hoeken van de noordarm van het dwarsschip
// (u = 6,25 en 13,9); 0,9 m breed (BAG 0,6-0,7, verbreed om printbaar te blijven) en 0,9 m uitsprong, met een afzaat van 45 graden
// tot 0,6 m onder de goot.
const buttress=(u,vw,d,ztop)=>{const p=[];for(const du of [-.45,.45])p.push([u+du,vw-.05,B],[u+du,vw+d,B],[u+du,vw+d,ztop-d],[u+du,vw-.05,ztop]);return hull(p)};
const buttresses=[buttress(-4.13,9.84,.9,zN(9.84)-.6),buttress(.93,9.84,.9,zN(9.84)-.6),buttress(6.7,TV1,.9,ET-1.5),buttress(13.8,TV1,.9,ET-1.5)];

// Sacristievleugel ten oosten van het koor (AHN, BAG): u = 11,9 tot 17,6, v = -4,2 tot -15,7; zadeldak met de nok langs v op
// u = 14,75 en +20,2 (AHN 19,95-20,2, 3D BAG 20,18), helling 1,0 (AHN, 3D BAG 44 graden); goot +17,35; topgevel aan de oostkant.
const SU0=11.9,SU1=17.6,SUC=(SU0+SU1)/2,KS=1.0,RS=20.2,ES=RS-KS*(SU1-SUC),SV0=-15.7;
const sRoofs=ridgeU(KS,RS,SUC);
const sacristy=union([roofed(rect(SU0,SV0,SU1,-3.9),sRoofs),eaves(rect(SU0,SV0,SU1,-3.9),[0,.3,0,.3],ES,sRoofs),trim(box(SU0,SV0,SU1,SV0+.4,B,40),up(sRoofs,.25))]);

// Aanbouw tussen kerk, sacristie en pastorie (BAG 2025, luchtfoto 2025 en de PDOK-gebouwtegel; het AHN van 2022 ziet hier nog
// de oude verbindingsvleugel met een pannendak en een open binnenplaats). Drie lage traveeën met flauwe zadeldaken (nok langs v)
// van de voorgevel (u = -8,76) tot u = 6,75: nokken op u = -6,5, -1,5 en 4,25 op +19,2, +19,1 en +19,0, kilgoten op u = -3,6 en
// 1,5 op +18,05 en +18,25, goten +18,4 (PDOK-tegel); tot v = -17,3 (tegen de pastorie), -15,22 en -15,95 (BAG). Daarachter een
// hoge zaal van u = 6,75 tot 14,0 en tot v = -18,25 (BAG) met een asymmetrisch zadeldak: nok langs v op u = 11,0 en +22,75,
// zuidvlak met helling 0,63 naar +20,07, noordvlak met helling 1,0 naar +19,75 tegen de sacristie (PDOK-tegel).
const bay=(u0,u1,v1,ur,zr,z0,z1)=>trim(prism(rect(u0,v1,u1,-3.9),B,40),[[(zr-z0)/(ur-u0),0,z0-(zr-z0)/(ur-u0)*u0],[-(zr-z1)/(u1-ur),0,z1+(zr-z1)/(u1-ur)*u1]]);
const annex=[bay(-8.76,-3.6,-17.3,-6.5,19.2,18.4,18.05),bay(-3.6,1.5,-15.22,-1.5,19.1,18.05,18.25),bay(1.5,6.75,-15.95,4.25,19.0,18.25,18.4),
  bay(6.75,14.0,-18.25,11.0,22.75,20.07,19.75)];

// Pastorie (AHN, BAG, 3D BAG): u = -14,36 tot -1,8, v = -17,3 tot -29,9; schilddak met helling 0,9 (42 graden) vanaf de goot op
// +21,2 en een plat dak op +24,72 (3D BAG 24,68-24,74, AHN 24,74); schoorsteen tegen de noordgevel tot +26,0 (AHN 26,1 bij
// u = -4,4, v = -17,7); erker voor de voorgevel (u = -15,65 tot -14,36, v = -18,12 tot -22,05, plat +17,7) en een platte aanbouw
// aan de zuidkant (u = -14,12 tot -8,25, v = -29,9 tot -33,8, +17,6).
const PU0=-14.36,PU1=-1.8,PV0=-29.9,PV1=-17.3,KP=.9,EP=21.2,FP=24.72;
const pRoofs=[[KP,0,EP-KP*PU0],[-KP,0,EP+KP*PU1],[0,KP,EP-KP*PV0],[0,-KP,EP+KP*PV1],[0,0,FP]];
const pastorie=union([roofed(rect(PU0,PV0,PU1,PV1),pRoofs),eaves(rect(PU0,PV0,PU1,PV1),[.3,.3,.3,.3],EP,pRoofs),
  box(-5.1,-18.4,-4.1,-17.35,B,26.0),box(-15.65,-22.05,PU0+.1,-18.12,B,17.7),box(-14.12,-33.8,-8.25,PV0+.1,B,17.6)]);

// Vensters, deuren en galmgaten als blinde nissen van 0,35 m; het profiel (s, z in NAP) op het gevelvlak wordt aan de
// achterkant evenveel verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt.
// Rondbogen zijn als spitsboog benaderd zodat ze printbaar blijven.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const square=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1],[-r,z1]]};
const niche=([u,v],deg,prof,depth=.35,front=.1)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Voorgevel (foto's 2009): rondboogportaal van 1,8 m tot 3,6 m boven het maaiveld (0,6 m diep), drie rondboogvensters van 0,7 m
// van 6,5 tot 9,3 m en twee vensters van 0,85 m op 1,9 tot 3,9 m.
cuts.push(niche([NU0,VC],180,pointed(1.8,G0+.05,G0+3.6),.6));
for(const s of [-.95,0,.95])cuts.push(niche([NU0,VC+s],180,pointed(.7,G0+6.5,G0+9.3)));
for(const s of [-2.9,2.9])cuts.push(niche([NU0,VC+s],180,pointed(.85,G0+1.9,G0+3.9)));
// Torens: op de voorgevel en de buitenzijde een venster van 0,85 m (1,9-3,9 m) en een van 0,75 m (7,0-8,9 m); in elke gevel van de
// klokkenverdieping drie galmgaten van 0,5 m (13,2-14,6 m boven het maaiveld).
for(const [u0,u1,v0,v1] of [TWN,TWS]){const uc=(u0+u1)/2,vc=(v0+v1)/2,outer=v0>0?[[uc,v1],90]:[[uc,v0],-90];
  for(const [p,deg] of [[[u0,vc],180],outer]){cuts.push(niche(p,deg,pointed(.85,G0+1.9,G0+3.9)),niche(p,deg,pointed(.75,G0+7.0,G0+8.9)))}
  for(const [p,deg] of [[[u0+.1,vc],180],[[u1-.1,vc],0],[[uc,v0+.1],-90],[[uc,v1-.1],90]]){const a=deg*Math.PI/180,t=[-Math.sin(a),Math.cos(a)];
    for(const s of [-.8,0,.8])cuts.push(niche([p[0]+s*t[0],p[1]+s*t[1]],deg,pointed(.5,G0+13.2,G0+14.6),.3))}}
// Noordzijbeuk: per travee twee rondboogvensters van 0,65 m (foto 2009 van de zuidkant: kleine gekoppelde vensters).
for(const u of [-6.8,-1.6,3.6])for(const s of [-.55,.55])cuts.push(niche([u+s,9.84],90,pointed(.65,G0+1.8,G0+4.0)));
// Dwarsschip: drie rondboogvensters van 0,7 m in de noordgevel (3,0-7,0 m); de zuidgevel gaat achter de aanbouw schuil.
for(const s of [-.95,0,.95])cuts.push(niche([TUC+s,TV1],90,pointed(.7,G0+3.0,G0+7.0)));
// Zijkapel noord naast het koor en de apsis: rondboogvensters van 0,8 m.
cuts.push(niche([16.0,10.4],90,pointed(.8,G0+1.8,G0+4.2)));
for(const d of [-50,0,50]){const a=d*Math.PI/180;cuts.push(niche([AC[0]+AR*Math.cos(a),AC[1]+AR*Math.sin(a)],d,pointed(.8,G0+2.4,G0+5.6)))}
// Sacristie: drie vensters in de oostgevel (u = 17,6) en twee in de topgevel (v = -15,7).
for(const v of [-7.2,-10.2,-13.2])cuts.push(niche([SU1,v],0,square(.9,G0+1.0,G0+2.6)));
for(const u of [13.6,15.9])cuts.push(niche([u,SV0],-90,square(.9,G0+1.0,G0+2.6)));
// Pastorie (foto 2009): twee bouwlagen met vensters van 1,0 m in de voorgevel en de noordgevel naast de aanbouw.
for(const v of [-24.6,-27.6])for(const z of [G0+1.0,G0+4.1])cuts.push(niche([PU0,v],180,square(1.0,z,z+1.7)));
cuts.push(niche([PU0,-20.1],180,square(1.0,G0+4.1,G0+5.8)));
for(const u of [-12.6,-10.3])for(const z of [G0+1.0,G0+4.1])cuts.push(niche([u,PV1],90,square(1.0,z,z+1.7)));
for(const u of [-12.6,-10.3,-6.0,-3.4])cuts.push(niche([u,PV0],-90,square(1.0,G0+4.1,G0+5.8)));

const solid=union([nave,naveEaves,...gables,...aisles,transept,apse,...towers,...buttresses,sacristy,...annex,pastorie])
  .subtract(union(cuts)).translate([0,-VC,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,9 m buiten de gevels (gebouwstelsel, omgerekend naar het model): voor de voorgevel en beide torens,
// langs de noordzijbeuk, voor de noordarm van het dwarsschip en de zijkapel, achter de apsis, voor de sacristie, voor de zaal en
// de lage traveeën van de aanbouw en voor de pastorie.
const gp=[[-12.4,3],[-12.6,8.7],[-12.6,-2.7],[-6.8,10.7],[-1.6,10.7],[10.25,11.4],[16,11.2],[24.4,3],[18.4,-10],[9,-19.1],[-9.6,-11],[-16.4,-26],[-11,-34.6]]
  .map(([u,v])=>[+u.toFixed(2),+(v-VC).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Onze Lieve Vrouw van Altijddurende Bijstand Nieuw-Wehl',origin:O,xAxis:axis,groundOffsetMetres:-.35,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0222100000595624'],
  description:'Rooms-katholieke kerk Onze Lieve Vrouw van Altijddurende Bijstand aan de Nieuw Wehlseweg in Nieuw-Wehl (Th.J. Geerts, 1924-1925): neoromaanse pseudobasiliek met twee vierkante torens met tentdak naast de topgevel, schip en koor onder één zadeldak, lessenaarsdaken op de zijbeuken, dwarsschip even hoog als het schip, zijkapellen en een halfronde apsis; met sacristievleugel, pastorie en een nieuwe aanbouw (lage traveeën en een hoge zaal) tussen kerk, sacristie en pastorie (één BAG-pand); vensters en galmgaten als blinde nissen; oorsprong op de as van het schip, x-as langs de as (16,4 graden vanaf het noorden, naar de apsis), +y naar het westnoordwesten.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:R,naveEavesNapM:+E.toFixed(2),naveRoofSlopeDeg:43,aisleEavesNapM:19.4,transeptRidgeNapM:R,transeptEavesNapM:+ET.toFixed(2),apseEavesNapM:AE,apseTopNapM:AT,towerSideM:3.0,towerEavesNapM:ZK,towerTopNapM:ZT,sacristyRidgeNapM:RS,annexHallRidgeNapM:22.75,annexLowRidgeNapM:19.2,presbyteryEavesNapM:EP,presbyteryTopNapM:FP,lengthM:23.6+11.83,built:'1924-1925 (BAG 1920)',architect:'Th.J. Geerts'},
  sources:['https://nl.wikipedia.org/wiki/Onze-Lieve-Vrouw_van_Altijddurende_Bijstandkerk_(Nieuw-Wehl)','https://reliwiki.nl/index.php/Nieuw_Wehl,_Nieuw_Wehlseweg_18_-_O.L._Vrouw_van_Altijddurende_Bijstand','https://commons.wikimedia.org/wiki/File:Kerk_Nieuw-Wehl.jpg','https://www.openstreetmap.org/way/269646318','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0222100000595624','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
