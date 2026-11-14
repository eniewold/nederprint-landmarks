import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde kerk van Hien (woonplaats Dodewaard, gemeente Neder-Betuwe) aan de Waalbandijk. Bakstenen toren van rond 1400 met
// drie geledingen (rijksmonument 12931), sinds 1787 met een leien spits: een lage vierzijdige voet met wijzerplaten en een
// achtkante naald. Het neogotische schip met driezijdig gesloten koor van 1842 staat op de fundamenten van de middeleeuwse
// kerk; het koor is 0,65 m smaller dan het schip en ligt onder hetzelfde zadeldak met schilden over de sluiting. Steunberen
// tussen de traveeën en op de hoeken van de sluiting, spitsboogvensters in het schip en het rechte koordeel, de sluiting zelf
// zonder vensters. Aan de noordkant een lage consistoriekamer met plat dak (Wikipedia, RCE-foto's 1960-1970, Commons-foto's
// 2009-2014, AHN, 3D BAG, BAG). Eén BAG-pand (1740100000014903) voor toren, kerk en consistorie.
// Gebouwstelsel: u langs de nok van de toren naar het koor (9,66 graden boven oost in RD: BAG-gevels 9,66-9,67 graden, nok in
// de 3D BAG evenwijdig), v 90 graden linksom (noord); (u, v) = (0, 0) op de zuidwesthoek van de toren, RD 174254,67 / 435541,78.
// De oorsprong van het model ligt op (u, v) = (16, 3,315) op de as van het schip. Alle hoogtes in NAP; het maaiveld rond de
// kerk ligt op NAP +9,3 tot 9,8 (AHN dtm_05m, iets hoger aan de dijkkant bij de toren), het model staat op NAP +9,5.
const slug='hervormde-kerk-dodewaard',deg=9.66,rad=deg*Math.PI/180,G0=9.5,B=G0-.3,U0=16,V0=3.315;
const C0=[174254.67,435541.78],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op de lijn door p0 de hoogte z0 heeft en met helling k stijgt tegen de buitennormaal n in.
const edgePlane=(p0,n,k,z0)=>{const l=Math.hypot(n[0],n[1]),a=n[0]/l,b=n[1]/l;return [-k*a,-k*b,z0+k*(a*p0[0]+b*p0[1])]};
// Buitennormaal van een muurstuk p→q bij een tegen de klok in doorlopen veelhoek.
const facetNormal=(p,q)=>[q[1]-p[1],-(q[0]-p[0])];
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
// Convexe veelhoek (tegen de klok in) d meter naar buiten verschoven: elke zijde evenwijdig, hoeken als snijpunt.
const offsetPoly=(poly,d)=>poly.map((p,i)=>{const a=poly[(i+poly.length-1)%poly.length],b=poly[(i+1)%poly.length];
  const n1=unit(facetNormal(a,p)),n2=unit(facetNormal(p,b)),m=[n1[0]+n2[0],n1[1]+n2[1]],k=d/(1+n1[0]*n2[0]+n1[1]*n2[1]);return [p[0]+m[0]*k,p[1]+m[1]*k]});
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
// Bouwdeel met dak en gootlijst: de muren tot onder de goot, daarboven een kraag die onder 50 graden 0,25 m uitkraagt; het
// dak (de vlakken) loopt over de kraag door, zodat de goot 0,25 m buiten de gevel ligt. Alleen voor convexe veelhoeken.
const roofedBody=(poly,planes,zE,top)=>{const off=offsetPoly(poly,.25);
  return trim(union([prism(poly,B,top),hull([...at(poly,zE-.7),...at(off,zE-.4),...at(off,top)])]),planes)};
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(t),cv+r*Math.sin(t),z]});
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];

// Schip (BAG: u = 6,9 tot 25,57, v = -1,34 tot 7,97): zadeldak met helling 0,87 (41 graden; 3D BAG 0,87 aan beide kanten) en de
// nok op de as v = 3,315 en NAP +19,85 (AHN 19,4-19,8 op 0,5 m; 3D BAG 19,87), goten op NAP +15,80 (3D BAG 15,7-15,9).
const RV=3.315,RZ=19.85,K=.87,NS=-1.34,NN=7.97,NE=25.57,TW=6.9;
const roofZ=v=>RZ-K*Math.abs(v-RV);
const ridgePlanes=[[0,K,RZ-K*RV],[0,-K,RZ+K*RV]];
const naveEave=+roofZ(NS).toFixed(2);
const nave=roofedBody(rect(TW-.3,NS,NE,NN),ridgePlanes,naveEave,RZ+1);
// Koor (BAG: v = -0,69 tot 7,37, driezijdige sluiting met hoekpunten (30,16, -0,69), (32,52, 1,64), (32,52, 4,99), (30,18, 7,37))
// onder dezelfde dakvlakken, dus met de goot 0,57 m hoger dan het schip (3D BAG 16,28); de schilden boven de sluiting hebben
// dezelfde helling en goothoogte (3D BAG 0,85-0,89 en 16,4-16,6), de nok eindigt daardoor op u = 28,5.
const CS=-.69,CN=7.37,choirEave=+roofZ(CS).toFixed(2);
const choirPoly=[[NE-.2,CS],[30.16,CS],[32.52,1.64],[32.52,4.99],[30.18,CN],[NE-.2,CN]];
const apse=choirPoly.slice(1,5);
const apsePlanes=apse.slice(0,-1).map((p,i)=>edgePlane(p,facetNormal(p,apse[i+1]),K,choirEave));
const choir=roofedBody(choirPoly,[...ridgePlanes,...apsePlanes],choirEave,RZ+1);

// Consistoriekamer tegen de noordkant van het schip en het koor (BAG u = 22,03 tot 30,25, tot v = 10,25): plat dak op NAP +12,1
// (3D BAG 12,03-12,14; AHN 12,0-12,1). Hij loopt 0,2 m in de muren van schip en koor door.
const CONS=12.1;
const consistory=prism(rect(22.03,7.17,30.25,10.25),B,CONS);

// Toren (BAG u = 0 tot 6,9, v = 0 tot 6,52): drie geledingen, elk 0,12 m ingesprongen (foto vanuit het westen). Hoogtes uit
// een zijfoto van verre (RCE 20112585), geschaald op de goot van de toren in het AHN: onderste geleding tot NAP +16,7,
// middelste tot +23,8, klokkenverdieping tot +27,3, dan een kraag van 0,25 m onder 50 graden. Daarop een vierzijdige
// voet (helling circa 1,2; AHN 28,1-28,9 op 2,5-3 m uit het hart, 3D BAG-gootpunten 27,1-27,9) tot de achtkante naald op
// NAP +29,6 met apothema 1,75 m (foto vanuit het westen: 3,0-3,3 m breed) en de top op NAP +37,4 (AHN 37,1 op 0,5 m; zijfoto
// 37,3 zonder kruis). Het hart van de spits ligt op (3,45, 3,26), het midden van de BAG-contour (AHN-top op (3,5, 3,5)).
const TU=3.45,TV=3.26,T1=16.7,T2=23.8,T3=27.3,TSET=.12,TC=27.6,TS=29.6,TA=1.75,TT=37.4;
const tRect=i=>rect(i*TSET,i*TSET,TW-i*TSET,6.52-i*TSET);
const tTop=tRect(2),tEave=offsetPoly(tTop,.25);
const tower=union([
  prism(tRect(0),B,T1),prism(tRect(1),T1-.1,T2),prism(tRect(2),T2-.1,T3),
  hull([...at(tTop,T3-.01),...at(tEave,TC),...at(tEave,TC+.15)]),
  hull([...at(tEave,TC+.14),...oct(TU,TV,TA,TS)]),
  hull([...oct(TU,TV,TA,TS-.01),[TU,TV,TT]])]);
// Wijzerplaten op de vier rechte vlakken van de naald, vlak boven de voet (foto's vanuit het westen, zuidwesten en oosten):
// schijf van 1,4 m die 0,15 m voor het vlak uitsteekt.
const dial=(n)=>{const pts=[];for(let i=0;i<16;i++){const t=i*Math.PI/8,s=.7*Math.cos(t),z=30.35+.7*Math.sin(t);
  for(const d of [1.1,TA+.15])pts.push([TU+n[0]*d-n[1]*s,TV+n[1]*d+n[0]*s,z])}return hull(pts)};
const dials=union([E,W,N,S].map(dial));

// Steunberen (foto's vanuit het zuidoosten): 0,9 m breed, 0,6 m diep, met een schuine kap tot circa 0,5 m onder de goot.
// Schip: tussen de vier traveeën op u = 11,57, 16,24 en 20,9 aan beide kanten en een aan de zuidkant vlak voor het smallere
// koor; koor: diagonaal op de vier hoeken van de sluiting.
const buttress=(u,v,n,zs,zt,w=.9,d0=.6,d1=.25)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [o,z] of [[-.3,B],[d0,B],[d0,zs],[d1,zt-d1],[-.3,zt+.3]])p.push([u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,z]);return hull(p)};
const vertexNormal=i=>{const p=apse[i],nIn=i>0?unit(facetNormal(apse[i-1],p)):[0,-1],nOut=i<apse.length-1?unit(facetNormal(p,apse[i+1])):[0,1];return [nIn[0]+nOut[0],nIn[1]+nOut[1]]};
const BAYS=[11.57,16.24,20.9];
const buttresses=union([
  ...BAYS.flatMap(u=>[buttress(u,NS,S,14.6,15.3),buttress(u,NN,N,14.6,15.3)]),buttress(NE-.45,NS,S,14.6,15.3),
  ...apse.map((p,i)=>buttress(p[0],p[1],vertexNormal(i),15.1,15.85))]);

// Vensters, galmgaten en deuren als blinde nissen; het profiel (s, z) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const niche=([u,v],n,prof,depth=.35)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[.1,.1],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
const cuts=[];
// Schip: een spitsboogvenster per travee aan beide kanten (foto's vanuit het zuidoosten: vier traveeën; de noordkant
// gespiegeld aangenomen, boven het dak van de consistorie); koor: een venster in het rechte deel aan beide kanten.
for(const u of [9.23,13.9,18.57,23.23]){cuts.push(niche([u,NS],S,pointed(1.1,12.4,14.9)));cuts.push(niche([u,NN],N,pointed(1.1,u>22?12.6:12.4,14.9)))}
cuts.push(niche([27.87,CS],S,pointed(1.1,12.4,14.9)),niche([27.87,CN],N,pointed(1.1,12.6,14.9)));
// Toren, onderste geleding: deur en spitsboogvenster in de westgevel (foto vanuit het westen).
cuts.push(niche([0,TV],W,pointed(1.3,G0+.3,12.3),.45),niche([0,TV],W,pointed(1.3,13.0,15.6),.4));
// Middelste geleding: drie hoge spitsboognissen per zijde; aan de oostkant pas boven de nok van het schip.
const f1=TSET,f2=2*TSET,tFaces=(f)=>[[[f,TV],W],[[TW-f,TV],E],[[TU,f],S],[[TU,6.52-f],N]];
for(const [[u,v],n] of tFaces(f1))for(const s of [-2,0,2]){const t=[-n[1],n[0]];cuts.push(niche([u+t[0]*s,v+t[1]*s],n,pointed(.9,n===E?20.3:17.2,23.2)))}
// Klokkenverdieping: vier spitsboognissen per zijde, de middelste twee als galmgat (dieper).
for(const [[u,v],n] of tFaces(f2)){const t=[-n[1],n[0]];
  for(const s of [-2.2,2.2])cuts.push(niche([u+t[0]*s,v+t[1]*s],n,pointed(.8,24.1,27.0)));
  for(const s of [-.75,.75])cuts.push(niche([u+t[0]*s,v+t[1]*s],n,pointed(.8,24.5,26.7),.5))}

const solid=union([nave,choir,consistory,tower,dials,buttresses]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-1,0 m buiten de gevels (modelcoördinaten): voor de westgevel van de toren, naast de toren, langs beide
// langsgevels van het schip tussen de steunberen, achter de consistorie en voor de sluiting van het koor.
const gp=[[-.8,1.5],[-.8,5.0],[3.4,-.8],[3.4,7.3],[9.2,-2.1],[18.6,-2.1],[23.2,-2.1],[9.2,8.8],[16,8.8],[26,11.0],[33.3,3.3],[31.8,-.6]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Hervormde Kerk Dodewaard',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1740100000014903'],
  description:'Hervormde kerk van Hien (Dodewaard) aan de Waalbandijk: middeleeuwse toren met drie geledingen, nissen en galmgaten, een vierzijdige leien voet met wijzerplaten en een achtkante naald, het neogotische schip van 1842 met steunberen en spitsboogvensters onder een zadeldak van 41 graden, het smallere koor met driezijdige sluiting en schilden, en de consistoriekamer met plat dak aan de noordkant; X langs de nok van de toren naar het koor (oost), Y naar het noorden, oorsprong op de as van het schip op het maaiveld (NAP +9,5).',
  realWorld:{groundNapM:G0,ridgeNapM:RZ,naveEavesNapM:naveEave,choirEavesNapM:choirEave,roofPitchDeg:41,consistoryRoofNapM:CONS,towerEavesNapM:T3,spireSetNapM:TS,spireTopNapM:TT,towerM:[TW,6.52],naveM:[+(NE-TW).toFixed(2),+(NN-NS).toFixed(2)],churchLengthM:32.52,towerBuilt:'circa 1400, spits 1787',naveBuilt:1842},
  sources:['https://nl.wikipedia.org/wiki/Hervormde_kerk_(Hien)','https://www.wikidata.org/wiki/Q17347306','https://monumentenregister.cultureelerfgoed.nl/monumenten/12931','https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk,_Hien','https://commons.wikimedia.org/wiki/File:Overzicht_op_het_westen_-_Hien_-_20112585_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Zuid-oost_gevel_-_Hien_-_20112588_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Dodewaard_Rijksmonument_12931_toren_NH_kerk_Hien.JPG','https://commons.wikimedia.org/wiki/File:Hien,_de_Nederlands_Hervormde_Kerk_RM12931_foto7_2014-11-24_11.40.jpg','https://www.openstreetmap.org/way/297908813','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1740100000014903','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
