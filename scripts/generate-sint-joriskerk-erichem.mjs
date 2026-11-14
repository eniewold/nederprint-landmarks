import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Joriskerk (Hervormde kerk) in Erichem (gemeente Buren), Binnenstraat 1. Eenbeukige laatgotische kerk: de toren heeft
// een tufstenen onderbouw uit de tweede helft van de 13e eeuw en een bakstenen bovenbouw uit de 14e eeuw, drie geledingen en
// een ingesnoerde naaldspits; het schip kwam rond 1500 tot stand (kap 1611), met steunberen van baksteen en tufsteen. Het
// 15e-eeuwse koor is op één travee na gesloopt en vervangen door een consistorie, die bij de restauratie van 1979-1981 een
// tweede bouwlaag onder een schilddak kreeg en nu de oostgevel van het schip bedekt (Stenvert e.a., Monumenten in Nederland:
// Gelderland; archimon.nl; foto's RCE 1900-1975 en Commons 2010-2021). Eén BAG-pand (0214100000002206, bouwjaar 1350) voor
// toren, schip en consistorie.
// Gebouwstelsel: u langs de as naar het oosten (17,6 graden in RD: BAG-langsgevels 17,5 en 17,6 graden, de AHN-nok evenwijdig),
// v 90 graden linksom (naar het noordnoordwesten); (u, v) = (0, 0) op de zuidwesthoek van het schip, RD 152429,1 / 434647,4.
// De oorsprong van het model ligt op (u, v) = (13, 4,83) in het schip. Alle hoogtes in NAP; het maaiveld ligt op NAP +6,37
// langs de zuidgevel, +6,26 langs de noordgevel, +6,16 voor de toren en +6,05 achter de consistorie (AHN dtm_05m; 3D BAG
// +6,03); het model staat op NAP +6,25.
const slug='sint-joriskerk-erichem',deg=17.6,rad=deg*Math.PI/180,G0=6.25,B=G0-.3,U0=13,V0=4.83;
const C0=[152429.1,434647.4],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(t),cv+r*Math.sin(t),z]});
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
// Zadeldak met de nok langs u op v = rv, hoogte rz en helling k.
const ridgeU=(rv,rz,k)=>[[0,k,rz-k*rv],[0,-k,rz+k*rv]];

// Schip (BAG: u = 0 tot 20,15, v = 0 tot 9,66): zadeldak met de nok op het midden v = 4,83 en NAP +19,33 (AHN-vlakken:
// helling 1,13 zuid en 1,17 noord, rms 0,10-0,14 m, snijlijn op v = 4,88 en NAP +19,33; 3D BAG nok 19,19). Onderaan knikt het
// dak naar een flauwer opgelicht schort (AHN: van NAP +14,95 op 1,0 m binnen de muur tot +14,2 op de gootlijn 0,3 m buiten de
// muur; foto's vanuit het zuiden), met een afgeschuinde onderkant onder de overstek.
const NU1=20.15,NV=9.66,NR=NV/2,NZ=19.33,NK=1.15,KZ=14.2,KO=.3,KI=1.0;
const kickZ=NZ-NK*(NR-KI),kk=(kickZ-KZ)/(KI+KO);
const naveMain=trim(prism(rect(0,0,NU1,NV),B,NZ+1),ridgeU(NR,NZ,NK));
const naveKick=trim(hull([...at(rect(0,0,NU1,NV),KZ-.7),...at(rect(0,-KO,NU1,NV+KO),KZ-.4),...at(rect(0,-KO,NU1,NV+KO),NZ)]),
  [[0,kk,KZ+kk*KO],[0,-kk,KZ+kk*(NV+KO)]]);
// Topgevel van het schip boven de consistorie met een gemetselde pinakel op de top (foto 2010 vanuit het zuidoosten; AHN NAP
// +19,8 op de gevel).
const pinnacle=hull([...at(rect(NU1-.6,NR-.45,NU1+.3,NR+.45),NZ-1.5),...at(rect(NU1-.6,NR-.45,NU1+.3,NR+.45),NZ+.55),[NU1-.15,NR,NZ+.95]]);

// Consistorie op de plaats van het koor (BAG: u = 20,15 tot 28,6, v = 0,33 tot 8,86): twee bouwlagen onder een schilddak met
// goten op NAP +13,65 (AHN-vlakken: zuid 1,08, noord 1,14, oostschild 1,31; snijlijn NAP +18,33 op v = 4,6, schild tot u = 25,1;
// 3D BAG 18,3) en een witte kroonlijst van 0,3 m overstek (foto 2010).
const CU0=20.1,CU1=28.6,CV0=.33,CV1=8.86,CZ=13.65,CK=1.1,CKE=1.3;
const cMid=(CV0+CV1)/2,cRidge=+(CZ+CK*(CV1-CV0)/2).toFixed(2);
const cPlanes=[[0,CK,CZ-CK*CV0],[0,-CK,CZ+CK*CV1],[-CKE,0,CZ+CKE*CU1]];
const consistory=union([
  trim(prism(rect(CU0,CV0,CU1,CV1),B,cRidge+1),cPlanes),
  trim(hull([...at(rect(CU0,CV0,CU1,CV1),CZ-.85),...at(rect(CU0,CV0-.3,CU1+.3,CV1+.3),CZ-.55),...at(rect(CU0,CV0-.3,CU1+.3,CV1+.3),cRidge)]),cPlanes)]);

// Toren (BAG: u = -2,0 tot 0 vrij voor de westgevel, v = 2,41 tot 7,24; het AHN toont de torenrand tot u = 2,5, dus 4,5 bij
// 4,83 m en 2,5 m in het schip). Drie geledingen, elk 0,12 m ingesprongen met een afzaat van 45 graden: de tufstenen onderbouw
// tot 4,5 m en de tweede geleding tot 10,0 m boven het maaiveld (foto's 2021 en RCE 20072015, geschaald op de torenhoogte),
// de bovenste tot de goot op NAP +23,1 (AHN-rand 23,2-23,4 met de overstek; 3D BAG 23,17). Daarop de ingesnoerde naaldspits:
// een vierkante voet die 0,25 m overkraagt en steil naar een achtkant met apothema 1,15 m op NAP +25,0 loopt, daarboven de
// achtkante naald tot NAP +29,9 (AHN: 24,2-24,9 op 1,1-1,5 m uit het hart, 26,4-27,8 op 0,8 m, 29,75 op 0,3 m; de punten tot
// NAP +31,9 zijn de bol en het kruis, te dun om te printen).
const TU0=-2.0,TU1=2.5,TV0=2.41,TV1=7.24,TSET=.12,T1=G0+4.5,T2=G0+10.0,T3=23.1,TO=25.0,TA=1.15,TT=29.9;
const TCU=(TU0+TU1)/2,TCV=(TV0+TV1)/2;
const tRect=i=>rect(TU0+i*TSET,TV0+i*TSET,TU1-i*TSET,TV1-i*TSET);
const tEave=rect(TU0+2*TSET-.25,TV0+2*TSET-.25,TU1-2*TSET+.25,TV1-2*TSET+.25);
const tower=union([
  prism(tRect(0),B,T1),hull([...at(tRect(0),T1-.01),...at(tRect(1),T1+TSET)]),
  prism(tRect(1),T1,T2),hull([...at(tRect(1),T2-.01),...at(tRect(2),T2+TSET)]),
  prism(tRect(2),T2,T3),
  hull([...at(tRect(2),T3-.3),...at(tEave,T3-.05),...at(tEave,T3+.05)]),
  hull([...at(tEave,T3+.04),...oct(TCU,TCV,TA,TO)]),
  hull([...oct(TCU,TCV,TA,TO-.01),[TCU,TCV,TT]])]);

// Steunberen (AHN-bulten tot 6,1-6,4 m boven het maaiveld op 0,5-1 m buiten de langsgevels; foto's 2021 en RCE 20072015,
// 20072029): zes per langsgevel op u = 3,2 / 6,6 / 10,2 / 13,5 / 16,8 / 19,6, 1,0 m breed en 1,2 m diep tot de afzaat op
// 2,4 m, dan 0,85 m diep met een schuine leien kap tot 6,3 m; op de westhoeken van het schip diagonaal.
const buttress=(u,v,n,{d0=1.2,d1=.85,w=1.0,zs=G0+2.4,zt=G0+6.3}={})=>{const a=unit(n),t=[-a[1],a[0]];
  const pt=(s,o,z)=>[u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,z],lo=[],hi=[];
  for(const s of [-w/2,w/2]){for(const [o,z] of [[-.3,B],[d0,B],[d0,zs],[d1,zs+d0-d1],[-.3,zs+d0+.3]])lo.push(pt(s,o,z));
    for(const [o,z] of [[-.3,zs],[d1,zs],[d1,zt-d1],[-.3,zt+.3]])hi.push(pt(s,o,z))}
  return union([hull(lo),hull(hi)])};
const BU=[3.2,6.6,10.2,13.5,16.8,19.6];
const buttresses=union([...BU.map(u=>buttress(u,0,S)),...BU.map(u=>buttress(u,NV,N)),
  buttress(0,0,[-1,-1],{d0:1.0,d1:.75}),buttress(0,NV,[-1,1],{d0:1.0,d1:.75})]);

// Vensters, deuren en galmgaten als blinde nissen; het profiel (s, z boven het maaiveld) op het gevelvlak wordt aan de
// achterkant evenveel verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const square=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1],[-r,z1]]};
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],G0+z+dz]);return hull(p)};
const cuts=[];
// Schip: in elke travee een spitsboog van 1,7 m (1,6-6,2 m); de twee westelijke traveeën aan de zuidkant zijn blind, de andere
// vensters (foto's 2010, 2021; RCE 20072015, 20072029). Noordkant: een rondboogdoorgang van 1,2 m onder het venster van de
// derde travee (RCE 20072053, 20072054).
const bays=[1.6,4.9,8.4,11.85,15.15,18.2];
for(const u of bays){cuts.push(niche([u,0],S,pointed(1.7,1.6,6.2)));cuts.push(niche([u,NV],N,pointed(1.7,u===8.4?3.0:1.6,6.2)))}
cuts.push(niche([8.4,NV],N,round(1.2,.15,2.5)));
// Westgevel van het schip naast de toren: rondboogvenster van 0,9 m (foto 2021).
cuts.push(niche([0,1.6],W,round(.8,3.0,5.2)),niche([0,8.05],W,round(.8,3.0,5.2)));
// Toren: rondboogdeur van 1,3 m tot 2,7 m in de westgevel, een smal venster in de tweede geleding en op elke zijde een
// rondboogvormig galmgat van 0,9 m (13,4-15,2 m) onder de wijzerplaat (foto 2021).
cuts.push(niche([TU0,TCV],W,round(1.3,.15,2.7)),niche([TU0+TSET,TCV],W,round(.6,6.6,8.2)));
for(const [p,n] of [[[TU0+2*TSET,TCV],W],[[TCU,TV0+2*TSET],S],[[TCU,TV1-2*TSET],N],[[TU1-2*TSET,TCV],E]])cuts.push(niche(p,n,round(.9,13.4,15.2),.4));
// Consistorie: oostgevel met twee hoge vensters op de verdieping en drie lage op de begane grond, zuidgevel met een deur en
// twee vensters op de verdieping (foto 2010).
for(const v of [2.75,6.45])cuts.push(niche([CU1,v],E,square(1.0,3.6,6.3)));
for(const v of [1.9,4.6,7.3])cuts.push(niche([CU1,v],E,square(.8,.8,2.4)));
cuts.push(niche([24.6,CV0],S,round(1.0,.15,2.3)));
for(const u of [22.6,26.4])cuts.push(niche([u,CV0],S,square(1.0,3.6,6.3)));

const solid=union([naveMain,naveKick,pinnacle,consistory,tower,buttresses]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,9 m buiten de gevels (modelcoördinaten): voor de toren, langs de zuid- en noordgevel tussen de
// steunberen, langs de consistorie en achter de oostgevel.
const gp=[[-2.8,4.83],[1.6,-.8],[8.4,-.8],[15.15,-.8],[1.6,10.45],[8.4,10.45],[15.15,10.45],[24.4,-.45],[24.4,9.65],[29.4,2.5],[29.4,7.0]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Joriskerk Erichem',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0214100000002206'],
  description:'Sint-Joriskerk in Erichem (Binnenstraat 1): eenbeukig schip onder een zadeldak met opgelicht schort, steunberen, spitsboogvensters en een rondboogdoorgang als nissen, de consistorie van twee bouwlagen onder een schilddak op de plaats van het koor met de topgevel en pinakel van het schip erboven, en de westtoren van drie geledingen met deur en galmgaten als nissen en een ingesnoerde achtkante naaldspits; oorsprong in het schip, x-as langs de nok naar het oosten.',
  realWorld:{groundNapM:G0,naveRidgeNapM:NZ,naveEavesNapM:KZ,naveRoofPitchDeg:49,consistoryEavesNapM:CZ,consistoryRidgeNapM:cRidge,towerEavesNapM:T3,spireOctagonNapM:TO,spireTopNapM:TT,towerM:[TU1-TU0,TV1-TV0],naveM:[NU1,NV],consistoryM:[CU1-CU0,+(CV1-CV0).toFixed(2)],churchLengthM:30.6,towerBuilt:'2e helft 13e eeuw (tufsteen), 14e eeuw (baksteen)',naveBuilt:'circa 1500',consistoryRebuilt:'1979-1981'},
  sources:['https://www.dbnl.org/tekst/sten009monu05_01/sten009monu05_01_0078.php','https://archimon.nl/gelderland/erichemherv.html','https://en.wikipedia.org/wiki/Erichem','https://www.openstreetmap.org/way/277258473','https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk_(Erichem)','https://commons.wikimedia.org/wiki/File:ERICHEM_ST.JORISKERK_02.jpg','https://commons.wikimedia.org/wiki/File:N-H_St.Joris-kerk_Erichem.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_vanuit_het_zuiden_-_Erichem_-_20072015_-_RCE.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0214100000002206','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
