import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Protestantse kerk (hervormde kerk), Kerkstraat 16 in Varik (gemeente West Betuwe, Gelderland). Een eenbeukige neogotische
// kruiskerk uit 1880 (Monumenten in Nederland: Gelderland; BAG-bouwjaar 1890) met een driezijdig gesloten koor en een
// voorgebouwde toren van drie geledingen onder een ingesnoerde hoge tentspits. Tegen de oostarm van het dwarsschip en het koor
// staat de consistorie onder een laag schilddak, aan de westkant verbindt een plat gedekte gang het koor met het verenigingsgebouw
// van 1974 (eigen BAG-pand, niet in dit model). Kerk, consistorie en gang zijn samen één BAG-pand (0304100000003879).
// Gebouwstelsel: u langs de zijgevels van het schip (93,2 graden in RD, de richting van de BAG-langsgevels en de nok in AHN en
// 3D BAG), van de voorgevel van het schip (u = 0) naar het koor (noord); v 90 graden linksom (west). De westhoek van de voorgevel
// van het schip, RD 154035,944 / 426459,010, ligt op u = 0, v = 0; het schip loopt tot v = -8,42. De oorsprong ligt op de as
// (v = -4,21) bij u = 8; het model staat in x = u - 8, y = v + 4,21, de toren kijkt naar -x.
// Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt rondom op +4,8 tot +5,1 (3D BAG +4,80); de modelnul ligt op +4,88.
const slug='protestantse-kerk-varik',G0=4.88,B=G0-.3,UO=8,VC=-4.21;
const C0=[154035.944,426459.01],A=Math.atan2(12.106,-.683),ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+UO*ax[0]+VC*nx[0]).toFixed(2),+(C0[1]+UO*ax[1]+VC*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
const sq=(c,h,z)=>at(rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h),z);
// Veelhoek (tegen de klok in) met per zijde i (P[i] -> P[i+1]) een eigen verschuiving naar buiten.
const offset=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t}});
  return L.map((l,i)=>{const k=L[(i+L.length-1)%L.length],den=k.t[0]*l.t[1]-k.t[1]*l.t[0];
    const s=((l.p[0]-k.p[0])*l.t[1]-(l.p[1]-k.p[1])*l.t[0])/den;return [k.p[0]+k.t[0]*s,k.p[1]+k.t[1]*s]})};
// Overstek van 0,3 m langs de goot E met een onderkant van 45 graden, afgesneden door de dakvlakken.
const eaves=(P,d,E,roofs)=>{const o=offset(P,d);return trim(hull([...at(P,E-.9),...at(o,E-.6),...at(o,E+8)]),roofs)};
const ridgeRoofs=(K,R,vc)=>[[0,K,R-K*vc],[0,-K,R+K*vc]];

// Schip (BAG): voorgevel op u = 0, zijgevels op v = 0 en -8,42, tot het dwarsschip op u = 12,13. Zadeldak met helling 1,12
// (48 graden; 3D BAG 1,105 en 1,124) tot de nok op NAP +15,45 (AHN 15,4-15,5, 3D BAG 15,50); de goot ligt daarmee op +10,73
// (AHN 10,7-11,0). De nok loopt door tot op de nok van het dwarsschip (u = 14,6, AHN) en eindigt daar met een klein schild.
const NV1=-8.42,NU1=12.13,K=1.12,R=15.45,E=R-K*4.21;
const naveRoofs=[...ridgeRoofs(K,R,VC),[-1.7,0,R+1.7*14.6]];
const nave=trim(prism(rect(0,NV1,15.2,0),B,40),naveRoofs);
const naveEaves=eaves([[0,NV1],[NU1,NV1],[NU1,0],[0,0]],[.3,0,.3,0],E,naveRoofs);
// Topgevel van de voorgevel naast de toren: 0,35 m boven het dak, 0,5 m dik (foto's RCE).
const frontGable=trim(prism(rect(0,NV1,.5,0),B,40),ridgeRoofs(K,R+.35,VC));

// Dwarsschip (BAG): u = 12,13 tot 17,0, v = -10,9 tot 2,25 (armen van 2,48 en 2,25 m). Zadeldak met de nok langs v op
// NAP +14,6 (AHN 14,5-14,8, 3D BAG 14,6-14,8) en helling 1,70 (60 graden; 3D BAG 1,65-1,79), goot op +10,46. De kopgevels
// staan 0,35 m boven het dak, met op de top een schoorsteentje (AHN +15,3 op de westgevel; foto's RCE).
const TU0=12.13,TU1=17.0,TUC=(TU0+TU1)/2,TV0=-10.9,TV1=2.25,RT=14.6,KT=1.70,ET=RT-KT*(TU1-TUC);
const tRoofs=[[KT,0,RT-KT*TUC],[-KT,0,RT+KT*TUC]];
const transept=trim(prism(rect(TU0,TV0,TU1,TV1),B,40),tRoofs);
const tEaves=eaves(rect(TU0,TV0,TU1,TV1),[0,.3,0,.3],ET,tRoofs);
const tGables=[TV1,TV0].map(vE=>{const s=Math.sign(vE);return union([
  trim(prism(rect(TU0,vE-s*.5,TU1,vE),B,40),tRoofs.map(([a,b,c])=>[a,b,c+.35])),
  prism(rect(TUC-.45,vE-s*.9,TUC+.45,vE),13.8,15.35)])});

// Koor (BAG): driezijdig gesloten, 6,6 m breed (v = -0,91 tot -7,51, op de as van het schip), rechte zijden tot u = 19,1 en de
// oostzijde op u = 20,79 (BAG), 2,84 m breed. Zadeldak met dezelfde helling als het schip (3D BAG 1,08-1,16) tot de nok op
// +14,6, gelijk met het dwarsschip; de goot ligt op +10,9 (3D BAG 10,8-11,0). De drie schilden van de sluiting komen in één
// top op de nok bij u = 17,49 (AHN 17,5).
const CP=[[16.9,-7.51],[19.1,-7.51],[20.79,-5.63],[20.79,-2.79],[19.1,-.91],[16.9,-.91]];
const RC=14.6,EC=RC-K*3.3,UA=20.79-3.3;
const apse=[];
for(const i of [1,2,3]){const p=CP[i],q=CP[i+1],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  const d=(p[0]-UA)*n[0]+(p[1]-VC)*n[1],s=(RC-EC)/d;apse.push([-s*n[0],-s*n[1],RC+s*(UA*n[0]+VC*n[1])])}
const choirRoofs=[...ridgeRoofs(K,RC,VC),...apse];
const choir=trim(prism(CP.map(([u,v])=>[u<17?14.6:u,v]),B,40),choirRoofs);
const choirEaves=eaves(CP,[.3,.3,.3,.3,.3,0],EC,choirRoofs);

// Consistorie (BAG): u = 17,0 tot 21,13, v = -7,75 tot -10,9, tegen het koor en de oostarm. Laag schilddak dat naar buiten
// afloopt: helling 0,4 (22 graden; AHN +10,1 tegen het koor, +9,6 op v = -9, +9,0 op v = -10,5; 3D BAG 0,31) met een goot op
// +8,84 aan de oost- en noordzijde, overstek 0,3 m (foto RCE).
const SU0=16.9,SU1=21.13,SV0=-10.9,SV1=-7.4,ES=8.84;
const sacRoofs=[[0,.4,ES-.4*SV0],[-.4,0,ES+.4*SU1]];
const sacristy=trim(prism(rect(SU0,SV0,SU1,SV1),B,40),sacRoofs);
const sacEaves=eaves(rect(SU0,SV0,SU1,SV1),[.3,.3,0,0],ES,sacRoofs);

// Gang naar het verenigingsgebouw (BAG-pand van de kerk tussen het koor en pand 0304100000003878): plat dak op +7,40 (3D BAG
// 7,40-7,43, AHN 7,4).
const link=prism([[16.9,-1.2],[19.3,-1.2],[23.87,2.66],[19.55,2.66],[18.05,1.45],[16.9,1.45]],B,7.4);

// Toren (BAG u = -2,09 tot 0,94, v = -2,70 tot -5,73: 3,03 m in het vierkant, 2,09 m voor de voorgevel). Muren tot +16,9 (AHN
// +17,3 op de rand met de voet van de spits), daarop een gootlijst van 45 graden naar een overstek van 0,2 m op +17,2. De
// ingesnoerde tentspits heeft vier vlakken: een voet van 1,72 naar 1,2 m (halve breedte) tussen +17,3 en +17,85 (AHN +18,1-18,8
// op 1 m van de as) en dan een steile naald tot +22,0 (3D BAG +22,1; AHN-cel +23,2 met kruis en haan; frontale foto RCE 4,5 m
// boven de gootlijst). Kruis en haan zijn dunner dan 0,9 m en weggelaten.
const TC=[-.575,-4.215],TH=1.515,ZT=16.9,ZE=17.2,TO=1.72,ZF=17.85,TF=1.2,ZA=22.0;
const tower=union([prism(rect(TC[0]-TH,TC[1]-TH,TC[0]+TH,TC[1]+TH),B,ZT),
  hull([...sq(TC,TH,ZT-.25),...sq(TC,TO,ZE-.05),...sq(TC,TO,ZE+.1)]),
  hull([...sq(TC,TO,ZE+.08),...sq(TC,TF,ZF)]),
  hull([...sq(TC,TF,ZF-.02),[TC[0],TC[1],ZA]])]);

// Hoekberen met een kapje (pinakels) op de hoeken van de voorgevel en de kopgevels van het dwarsschip: 0,9 m in het vierkant,
// 0,35 m naar buiten, tot de goot met een piramidekapje van 45 graden (foto's RCE).
const corner=([u,v],su,sv,z)=>{const pts=[];for(const a of [-.55,.35])for(const b of [-.55,.35])pts.push([u+su*a,v+sv*b]);
  return union([prism(pts,B,z),hull([...at(pts,z-.02),[u-su*.1,v-sv*.1,z+.45]])])};
const corners=[corner([0,0],-1,1,E),corner([0,NV1],-1,-1,E),
  ...[[TU0,TV1,-1,1],[TU1,TV1,1,1],[TU0,TV0,-1,-1],[TU1,TV0,1,-1]].map(([u,v,su,sv])=>corner([u,v],su,sv,ET))];
// Steunberen op de hoeken van de koorsluiting (op de bissectrice): 0,9 m breed, 0,8 m diep aan de voet, versnijding van 45
// graden op 2 m boven het maaiveld naar 0,6 m, tot 0,9 m onder de goot met een zadeldakje (foto RCE van de oostzijde).
const normalDeg=(P,i)=>{const p=P[i],q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]);return Math.atan2(-t[0],t[1])*180/Math.PI};
const buttress=([u,v],deg,w=.9)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]];
  const pt=(e,s,z)=>[u+e*n[0]+s*t[0],v+e*n[1]+s*t[1],z],Z0=G0+2,ZB=EC-.9,D1=.8,D2=.6,p1=[],p2=[],p3=[];
  for(const s of [-w/2,w/2]){p1.push(pt(-.6,s,B),pt(D1,s,B),pt(D1,s,Z0),pt(D2,s,Z0+D1-D2),pt(-.6,s,Z0+D1-D2));
    p2.push(pt(-.6,s,Z0),pt(D2,s,Z0),pt(D2,s,ZB),pt(-.6,s,ZB))}
  for(const e of [-.6,D2])p3.push(pt(e,-w/2,ZB-.02),pt(e,w/2,ZB-.02),pt(e,0,ZB+w/2));
  return union([hull(p1),hull(p2),hull(p3)])};
const buttresses=[];
for(const i of [2,3,4]){let a=normalDeg(CP,i-1),b=normalDeg(CP,i);if(b-a>180)b-=360;if(a-b>180)a-=360;buttresses.push(buttress(CP[i],(a+b)/2))}
// Lisenen tussen de traveeën van het schip (u = 3,03, 6,07 en 9,1): 0,9 m breed, 0,25 m uit de gevel, tot 1 m onder de goot met
// een schuin kapje.
const lisene=(u,s)=>{const vw=s<0?NV1:0,p=[];for(const du of [-.45,.45])p.push([u+du,vw-s*.05,B],[u+du,vw+s*.25,B],[u+du,vw-s*.05,E-.9],[u+du,vw+s*.25,E-1.2]);return hull(p)};
const lisenes=[3.03,6.07,9.1].flatMap(u=>[lisene(u,1),lisene(u,-1)]);

// Vensters, deuren en spaarvelden als blinde nissen van 0,35 m; het profiel (s, z in NAP) op het gevelvlak wordt aan de
// achterkant evenveel verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt.
// Maten uit de frontale foto RCE (45,9 px/m op de torenbreedte) en de schuine foto's RCE en 2011-2015.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const diamond=(w,zc)=>{const r=w/2;return [[0,zc-r],[r,zc],[0,zc+r],[-r,zc]]};
const niche=([u,v],deg,prof,depth=.35,front=.1)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Schip: vier smalle spitsboogvensters van 0,8 m in elke zijgevel.
for(const u of [1.55,4.55,7.6,10.6])cuts.push(niche([u,0],90,pointed(.8,G0+1.9,E-1.0)),niche([u,NV1],-90,pointed(.8,G0+1.9,E-1.0)));
// Toren: spitsboogdeur (1,4 m tot 2,9 m) en het hoge spitsboogvenster (1,4 m, 3,4 tot 7,4 m) in de voorgevel; een galmgat van
// 0,75 m op de voor- en zijvlakken van de bovenste geleding.
const TW=TC[0]-TH;
cuts.push(niche([TW,TC[1]],180,pointed(1.4,B+.3,G0+2.9),.4),niche([TW,TC[1]],180,pointed(1.4,G0+3.4,G0+7.4)));
cuts.push(niche([TW,TC[1]],180,pointed(.75,15.25,16.6),.3),niche([TC[0],TC[1]-TH],-90,pointed(.75,15.25,16.6),.3),niche([TC[0],TC[1]+TH],90,pointed(.75,15.25,16.6),.3));
// Dwarsschip: in elke kopgevel een spitsboogvenster van 1,1 m en een rond venster (als ruit van 0,9 m) in de top; in de
// zuidgevels van de armen een spaarveld met spitsboog van 1,3 m.
for(const [vE,deg] of [[TV1,90],[TV0,-90]])cuts.push(niche([TUC,vE],deg,pointed(1.1,7.7,11.8)),niche([TUC,vE],deg,diamond(.9,13.0),.3));
cuts.push(niche([TU0,1.125],180,pointed(1.3,G0+1.5,9.4)),niche([TU0,-9.66],180,pointed(1.3,G0+1.5,9.4)));
// Koor: spitsboogvensters van 0,9 m in de oostzijde en de westelijke schuine zijde (de oostelijke zit grotendeels achter de
// consistorie).
for(const i of [2,3]){const p=CP[i],q=CP[i+1];cuts.push(niche([(p[0]+q[0])/2,(p[1]+q[1])/2],normalDeg(CP,i),pointed(.9,G0+2.6,EC-1.0)))}
// Consistorie: een venster in de oostgevel en een in de noordgevel.
cuts.push(niche([19.0,SV0],-90,pointed(.8,G0+1.2,G0+2.9)),niche([SU1,-9.3],0,pointed(.8,G0+1.2,G0+2.9)));

const solid=union([nave,naveEaves,frontGable,transept,tEaves,...tGables,choir,choirEaves,sacristy,sacEaves,link,tower,...corners,...buttresses,...lisenes])
  .subtract(union(cuts)).translate([-UO,-VC,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8-0,9 m buiten de gevels (gebouwstelsel, omgerekend naar het model): voor de toren, naast de toren voor de
// voorgevel, langs beide zijgevels van het schip, voor de kopgevels van het dwarsschip, voor het koor, de consistorie en bij de gang.
const gp=[[-2.9,-4.2],[-.9,-1.0],[-.9,-7.4],[3,.8],[8,.8],[3,-9.2],[8,-9.2],[14.5,3.1],[14.5,-11.8],[21.6,-4.2],[21.9,-9.3],[18.0,2.4]]
  .map(([u,v])=>[+(u-UO).toFixed(2),+(v-VC).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Protestantse Kerk Varik',origin:O,xAxis:axis,groundOffsetMetres:-.45,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0304100000003879'],
  description:'Hervormde kerk aan de Kerkstraat in Varik (1880): eenbeukige neogotische kruiskerk met driezijdig gesloten koor onder leien zadeldaken, een voorgebouwde toren met ingesnoerde vierzijdige tentspits, hoekpinakels, lisenen en steunberen, de consistorie onder een laag schilddak en de platte gang naar het verenigingsgebouw; vensters en deur als blinde nissen; oorsprong op de as van het schip bij u = 8, x-as langs de zijgevels (93,2 graden, naar het koor), +y naar het westen.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:R,naveEavesNapM:+E.toFixed(2),naveRoofSlopeDeg:48,transeptRidgeNapM:RT,transeptEavesNapM:+ET.toFixed(2),choirRidgeNapM:RC,choirEavesNapM:+EC.toFixed(2),towerSideM:2*TH,towerCorniceNapM:ZE,spireTopNapM:ZA,sacristyEavesNapM:ES,linkRoofNapM:7.4,naveM:[NU1,-NV1],totalLengthM:20.79+2.09,transeptSpanM:TV1-TV0,built:'1880 (BAG 1890)'},
  sources:['https://www.dbnl.org/tekst/sten009monu05_01/sten009monu05_01_0204.php','https://commons.wikimedia.org/wiki/File:Exterieur_WESTGEVEL_-_Varik_-_20295508_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_ZUIDWEST_GEVEL_-_Varik_-_20295509_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_ZUID,_OOSTGEVEL_-_Varik_-_20295510_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Varik_NH_Kerk.jpg','https://commons.wikimedia.org/wiki/File:N-H_kerk_Varik.jpg','https://www.openstreetmap.org/way/273742096','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0304100000003879','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
