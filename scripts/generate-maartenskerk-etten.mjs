import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Maartenskerk (Oude Kerk, Hervormde kerk) in Etten (gemeente Oude IJsselstreek), rijksmonument 16068. Laatgotische kerk van
// tufsteen en baksteen, gebouwd rond 1440 op de plaats van een ouder kerkje: een romaanse westtoren van drie tufstenen geledingen
// met een bakstenen klokkengeleding en een ingesnoerde naaldspits, een breed eenbeukig schip onder een zadeldak, een smaller koor
// met een veelhoekige sluiting, een portaal met topgevel en pinakels aan de zuidzijde en een consistoriekamer uit 1950 tegen de
// noordzijde van het koor (Wikipedia; foto's RCE 1950-1960 en Commons 2010-2025). Eén BAG-pand (1509100000205459) voor alles.
// Gebouwstelsel: u langs de as naar het oostnoordoosten (19,85 graden in RD: BAG-gevels 19,8-19,9 graden, AHN-nokken evenwijdig),
// v 90 graden linksom; (u, v) = (0, 0) op de zuidwesthoek van de toren, RD 220606,92 / 436832,90. De oorsprong van het model ligt
// op (u, v) = (9,5, 2,43) in het schip. Hoogtes in NAP; het maaiveld ligt op NAP +16,03 langs het schip, +15,96 langs het koor,
// +16,14 voor de toren, +16,22 aan de noordkant en +15,84 achter het koor (AHN dtm_05m); het model staat op NAP +16,05.
const slug='maartenskerk-etten',deg=19.85,rad=deg*Math.PI/180,G0=16.05,B=G0-.3,U0=9.5,V0=2.43;
const C0=[220606.92,436832.90],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(t),cv+r*Math.sin(t),z]});
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
// Dakvlak dat op de lijn door p0 met buitennormaal n op hoogte e begint en met helling k naar binnen oploopt.
const edgePlane=(p0,n,e,k)=>{const [nu,nv]=unit(n);return [-k*nu,-k*nv,e+k*(nu*p0[0]+nv*p0[1])]};
// Vlakken voor elke rand van een convexe veelhoek (tegen de klok in), elk met eigen goot e en helling k.
const polyPlanes=(poly,spec)=>poly.map((p,i)=>{const q=poly[(i+1)%poly.length],s=spec[i];return s&&edgePlane(p,[q[1]-p[1],p[0]-q[0]],s[0],s[1])}).filter(Boolean);
// Convexe veelhoek (tegen de klok in) d naar buiten verschoven.
const grow=(poly,d)=>poly.map((p,i)=>{const a=poly[(i+poly.length-1)%poly.length],b=poly[(i+1)%poly.length];
  const n1=unit([p[1]-a[1],a[0]-p[0]]),n2=unit([b[1]-p[1],p[0]-b[0]]),m=unit([n1[0]+n2[0],n1[1]+n2[1]]),c=m[0]*n1[0]+m[1]*n1[1];
  return [p[0]+m[0]*d/c,p[1]+m[1]*d/c]});
// Dak met een overstek van 0,3 m: kraag van 45 graden onder de goot, daarboven dezelfde dakvlakken.
const eaves=(poly,over,z0,top,planes)=>trim(hull([...at(poly,z0-.85),...at(over,z0-.55),...at(over,top)]),planes);

// Schip (BAG: u = 0 tot 12,0, v = -2,31 tot 7,15): zadeldak met de nok op v = 2,5 en NAP +31,65 (3D BAG LoD2.2: helling 1,51
// zuid en 1,54 noord, nok 31,72-31,75; AHN: nok 31,6-31,7, goot 24,4-24,6). Goot op NAP +24,4 aan de zuidkant en +24,5 aan de
// noordkant, met een overstek van 0,3 m langs de langsgevels; de topgevels zijn vlak.
const NU1=12.0,NV0=-2.31,NV1=7.15,NR=2.5,NZ=31.65,NKS=1.51,NKN=1.54;
const navePlanes=[[0,NKS,NZ-NKS*NR],[0,-NKN,NZ+NKN*NR]],naveEave=NZ-NKS*(NR-NV0);
const nave=union([trim(prism(rect(0,NV0,NU1,NV1),B,NZ+1),navePlanes),
  eaves(rect(0,NV0,NU1,NV1),rect(0,NV0-.3,NU1,NV1+.3),naveEave,NZ+1,navePlanes)]);

// Koor (BAG: u = 12,0 tot 23,91, v = -1,2 tot 6,12) met een driezijdige sluiting (BAG-hoeken op u = 21,84 en 21,64, oostzijde
// u = 23,91 van v = 0,81 tot 3,79): zadeldak met de nok op v = 2,5 en NAP +30,70 (3D BAG: helling 1,63 zuid en 1,60 noord,
// nok 30,75-30,84; AHN-snijlijn 30,65) en een schild op elke zijde van de sluiting (3D BAG 1,6-1,9; hier 1,62 vanaf NAP +24,75).
const CR=2.5,CZ=30.70,CKS=1.63,CKN=1.60,CE=24.75,CKA=1.62;
const choirPoly=[[12,-1.2],[21.84,-1.2],[23.91,.81],[23.91,3.79],[21.64,6.12],[12,6.12]];
const choirPlanes=[[0,CKS,CZ-CKS*CR],[0,-CKN,CZ+CKN*CR],...polyPlanes(choirPoly,[null,[CE,CKA],[CE,CKA],[CE,CKA],null,null])];
const choirOver=grow(choirPoly,.3);choirOver[0][0]=12;choirOver[5][0]=12;
const choir=union([trim(prism(choirPoly,B,CZ+1),choirPlanes),eaves(choirPoly,choirOver,CE,CZ+1,choirPlanes)]);

// Consistoriekamer uit 1950 tegen de noordkant van het koor (BAG: u = 11,45 tot 19,65, v tot 11,2): muren tot NAP +19,0
// (3D BAG-goten 18,9-19,0) met een schilddak over de noordelijke 3,8 m (3D BAG: nok NAP +21,97 op v = 9,3, hellingen 1,48 zuid,
// 1,54 noord en 1,38 op de schilden) en een plat dak tussen dat dak en de koormuur (AHN NAP +19,1-19,6).
const AU0=11.45,AU1=19.65,AV0=7.4,AV1=11.2,AZ=19.0;
const annex=union([prism(rect(AU0,6.12,AU1,AV1),B,AZ),
  trim(prism(rect(AU0,AV0,AU1,AV1),AZ-.1,AZ+4),[[0,1.48,AZ-1.48*AV0],[0,-1.54,AZ+1.54*AV1],[1.35,0,AZ-1.35*AU0],[-1.35,0,AZ+1.35*AU1]])]);

// Zuidportaal (BAG: u = 4,06 tot 8,17, tot v = -5,31): zadeldak dwars op het schip met de nok op u = 6,115 en NAP +22,45
// (3D BAG 22,44-22,47, hellingen 1,29-1,33), muren tot NAP +19,6 (foto RCE 20072474, geschaald op de portaalbreedte), een
// topgevel naar het zuiden met een pinakel op de top (AHN NAP +23,2) en vierkante pinakels op de voorhoeken (AHN 21,6-22,1).
const PU0=4.06,PU1=8.17,PV0=-5.31,PC=(PU0+PU1)/2,PZ=22.45,PK=1.4,PE=PZ-PK*(PC-PU0);
const pin=(cu,cv,w,z0,z1,zt)=>{const r=rect(cu-w/2,cv-w/2,cu+w/2,cv+w/2);return union([prism(r,z0,z1),hull([...at(r,z1-.01),[cu,cv,zt]])])};
const porch=union([trim(prism(rect(PU0,PV0,PU1,NV0+.3),B,PZ+1),[[PK,0,PZ-PK*PC],[-PK,0,PZ+PK*PC]]),
  pin(PU0+.15,PV0+.15,.9,B,21.25,22.0),pin(PU1-.15,PV0+.15,.9,B,21.25,22.0),pin(PC,PV0+.45,.9,PZ-.8,22.75,23.35)]);

// Toren (BAG: u = -4,78 tot 0, v = 0 tot 4,86) van vier geledingen, elk ingesprongen aan de west-, zuid- en noordzijde met een
// afzaat van 45 graden: de tufstenen onderbouw tot 5,1 m, de tweede geleding met de rondboogfries tot 9,0 m, de derde met de
// tweelichtvensters tot 12,8 m (foto RCE 20072472, frontaal, geschaald op de torenhoogte) en de bakstenen klokkengeleding tot
// de goot op NAP +33,0 (3D BAG-goot 32,7-32,9; AHN 33,2-33,4 op de rand met de overstek). De bovenste geleding is 4,4 bij 4,2 m
// (foto en AHN-rand). Daarop de ingesnoerde naaldspits: een vierkante voet die 0,25 m overkraagt en flauw (1,25, 3D BAG 1,29)
// naar een achtkant met apothema 1,45 m op NAP +34,1 loopt (AHN 33,6-34,0 op de voet), daarboven de achtkante naald tot NAP
// +43,5 (verhouding naald/toren op foto RCE 20072472 en Commons 2025; de bol en het kruis zijn te dun om te printen).
const TU0=-4.78,TU1=0,TV0=0,TV1=4.86,TI=[0,.15,.25,.35],TZ=[B,G0+5.1,G0+9.0,G0+12.8,33.0],TO=34.1,TA=1.45,TT=43.5;
const tRect=i=>rect(TU0+TI[i],TV0+TI[i],TU1,TV1-TI[i]);
const TCU=(TU0+TI[3]+TU1)/2,TCV=(TV0+TV1)/2,T4=TZ[4];
const tEave=rect(TU0+TI[3]-.25,TV0+TI[3]-.25,TU1+.25,TV1-TI[3]+.25);
const towerParts=[];
for(let i=0;i<4;i++){towerParts.push(prism(tRect(i),i?TZ[i]:B,TZ[i+1]));if(i<3)towerParts.push(hull([...at(tRect(i),TZ[i+1]-.01),...at(tRect(i+1),TZ[i+1]+TI[i+1]-TI[i])]))}
towerParts.push(hull([...at(tRect(3),T4-.3),...at(tEave,T4-.05),...at(tEave,T4+.05)]),
  hull([...at(tEave,T4+.04),...oct(TCU,TCV,TA,TO)]),hull([...oct(TCU,TCV,TA,TO-.01),[TCU,TCV,TT]]));
const tower=union(towerParts);

// Steunberen (foto's RCE 20072474, 20275364 en Commons 2025): aan het schip naast het portaal (BAG-uitsprongen tot v = -3,63)
// en op dezelfde plaatsen aan de noordkant, op de oosthoek van de zuidgevel en diagonaal op de westhoeken; aan het koor twee per
// langsgevel en één op elke hoek van de sluiting. 0,9 m breed, onder 1,0-1,35 m diep tot de afzaat op 2,6 m, daarboven 0,75 m
// diep met een schuine kap tot 7,3 m (schip) of 7,6 m (koor) boven het maaiveld.
const buttress=(u,v,n,{d0=1.0,d1=.75,w=.9,zs=G0+2.6,zt=G0+7.3}={})=>{const a=unit(n),t=[-a[1],a[0]];
  const pt=(s,o,z)=>[u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,z],lo=[],hi=[];
  for(const s of [-w/2,w/2]){for(const [o,z] of [[-.3,B],[d0,B],[d0,zs],[d1,zs+d0-d1],[-.3,zs+d0+.3]])lo.push(pt(s,o,z));
    for(const [o,z] of [[-.3,zs],[d1,zs],[d1,zt-d1],[-.3,zt+.3]])hi.push(pt(s,o,z))}
  return union([hull(lo),hull(hi)])};
const corner=(i)=>{const p=choirPoly[i],a=choirPoly[i-1],b=choirPoly[i+1];
  const n1=unit([p[1]-a[1],a[0]-p[0]]),n2=unit([b[1]-p[1],p[0]-b[0]]);return [p,[n1[0]+n2[0],n1[1]+n2[1]]]};
const cz={zt:G0+7.6};
const buttresses=union([
  ...[3.85,8.3].map(u=>buttress(u,NV0,S,{d0:1.35})),...[3.85,8.3].map(u=>buttress(u,NV1,N)),buttress(11.55,NV0,S),
  buttress(0,NV0,[-1,-1],{d0:1.1}),buttress(0,NV1,[-1,1],{d0:1.1}),
  ...[15.3,18.6].map(u=>buttress(u,-1.2,S,cz)),...[15.3,18.6].map(u=>buttress(u,6.12,N,cz)),
  ...[1,2,3,4].map(i=>{const [p,n]=corner(i);return buttress(p[0],p[1],n,cz)})]);

// Dakkapellen op het zuidelijke dakschild van schip en koor (foto RCE 20072474, luchtfoto) en een schoorsteen op het koordak
// tegen de oostgevel van het schip (foto's Commons 2012 en 2025; AHN-piek NAP +27,7).
const dormer=(u,planeB,planeC,{w=1.2,z0=26.3,ze=27.6,zr=28.4,L=2.5}={})=>{const vf=(z0-planeC)/planeB,r=[[u-w/2,vf],[u+w/2,vf],[u+w/2,vf+L],[u-w/2,vf+L]];
  return union([prism(r,z0-.3,ze),hull([[u-w/2,vf,ze-.01],[u+w/2,vf,ze-.01],[u,vf,zr],[u-w/2,vf+L,ze-.01],[u+w/2,vf+L,ze-.01],[u,vf+L,zr]])])};
const extras=union([dormer(6.1,NKS,NZ-NKS*NR),dormer(18.0,CKS,CZ-CKS*CR),prism(rect(11.9,4.9,12.8,5.8),24.0,28.2)]);

// Vensters, deuren en galmgaten als blinde nissen; het profiel (s, z boven het maaiveld) op het gevelvlak wordt aan de
// achterkant evenveel verlaagd als de nis diep is (niet onder de onderkant), zodat het plafond onder 45 graden de muur in loopt
// en zonder steun print.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(G0+z+dz,B+.05)]);return hull(p)};
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
const cuts=[];
// Schip: grote spitsboogvensters van 1,6 m (3,2-7,2 m) in de west- en oosttravee van de zuidgevel, drie aan de noordkant
// (foto RCE 20072474; noordkant geschat naar de zuidkant).
for(const u of [1.7,9.9])cuts.push(niche([u,NV0],S,pointed(1.6,3.2,7.2)));
for(const u of [1.7,6.1,9.9])cuts.push(niche([u,NV1],N,pointed(1.6,3.2,7.2)));
// Koor: drie spitsboogvensters van 1,2 m per langsgevel (aan de noordkant boven het dak van de consistorie) en één op elke zijde
// van de sluiting.
for(const u of [13.65,16.95,20.2]){cuts.push(niche([u,-1.2],S,pointed(1.2,3.0,7.4)));cuts.push(niche([u,6.12],N,pointed(1.2,3.6,7.4)))}
for(const i of [1,2,3]){const p=choirPoly[i],q=choirPoly[i+1];cuts.push(niche(mid(p,q),[q[1]-p[1],p[0]-q[0]],pointed(1.0,3.0,7.2)))}
// Portaal: spitsboognis van 2,4 m tot 5,0 m met de deur van 1,4 m erin en een rondboogvenstertje erboven.
cuts.push(niche([PC,PV0],S,pointed(2.4,.1,5.0),.3),niche([PC,PV0],S,round(1.4,.1,2.7),.7),niche([PC,PV0],S,round(.6,3.3,4.2),.6));
// Toren: rondboogportaal van 2,1 m met de deur van 1,2 m in de westgevel en een venstertje erboven, tweelichtvensters van 1,1 m
// in de derde geleding (10,8-12,4 m) en galmgaten van 1,0 m (14,0-15,5 m) op de vrije zijden (foto RCE 20072472).
cuts.push(niche([TU0,TCV],W,round(2.1,.1,3.6),.3),niche([TU0,TCV],W,round(1.2,.1,2.8),.65),niche([TU0,TCV],W,round(.6,4.0,4.9)));
for(const [p,n] of [[[TU0+TI[2],TCV],W],[[TCU,TV0+TI[2]],S],[[TCU,TV1-TI[2]],N]])cuts.push(niche(p,n,round(1.1,10.8,12.4),.4));
for(const [p,n] of [[[TU0+TI[3],TCV],W],[[TCU,TV0+TI[3]],S],[[TCU,TV1-TI[3]],N]])cuts.push(niche(p,n,round(1.0,14.0,15.5),.4));

const solid=union([nave,choir,annex,porch,tower,buttresses,extras]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,9 m buiten de gevels (modelcoördinaten): voor de toren, langs de zuidgevel van schip en koor, voor het
// portaal, achter de sluiting, langs de noordgevel van schip en consistorie.
const gp=[[-5.5,2.43],[-2.4,-.8],[1.7,-3.1],[13.6,-2.0],[17.0,-2.0],[6.1,-6.1],[24.7,2.3],[1.7,7.95],[6.1,7.95],[13.5,11.95],[18.0,11.95]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Maartenskerk Etten',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1509100000205459'],
  description:'Maartenskerk (Oude Kerk) in Etten: breed eenbeukig schip en smaller koor met driezijdige sluiting onder zadeldaken, steunberen, spitsboogvensters als nissen en dakkapellen, het zuidportaal met topgevel en pinakels, de consistoriekamer onder een schilddak tegen het koor, en de westtoren van vier geledingen met portaal, tweelichtvensters en galmgaten als nissen en een ingesnoerde achtkante naaldspits; oorsprong in het schip, x-as langs de nok naar het oostnoordoosten.',
  realWorld:{groundNapM:G0,naveRidgeNapM:NZ,naveEavesNapM:+naveEave.toFixed(2),choirRidgeNapM:CZ,choirEavesNapM:CE,porchRidgeNapM:PZ,consistoryRidgeNapM:21.86,towerEavesNapM:T4,spireOctagonNapM:TO,spireTopNapM:TT,towerM:[TU1-TU0,TV1-TV0],naveM:[NU1,+(NV1-NV0).toFixed(2)],choirM:[11.91,7.32],churchLengthM:28.7,built:'circa 1440 (toren ouder, romaans)',consistoryBuilt:1950},
  sources:['https://nl.wikipedia.org/wiki/Maartenskerk_(Etten)','https://www.wikidata.org/wiki/Q17189422','https://monumentenregister.cultureelerfgoed.nl/monumenten/16068','https://www.openstreetmap.org/way/50870562','https://commons.wikimedia.org/wiki/Category:Hervormde_kerk,_Etten','https://commons.wikimedia.org/wiki/File:Toren_naar_het_noord-oosten_-_Etten_-_20072472_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_zuid-zijde_naar_het_noord-oosten_-_Etten_-_20072474_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:2025-01-10_Etten_ZvD_09.jpg','https://commons.wikimedia.org/wiki/File:Etten,_de_Hervormde_kerk_RM16068_foto8_2012-07-22_14.21.JPG','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1509100000205459','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
