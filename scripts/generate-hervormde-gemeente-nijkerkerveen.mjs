import {union,hull,prism,rect,box,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde Kerk (Grote Kerk) van de Hervormde Gemeente Nijkerkerveen, Nieuwe Kerkstraat 75; gemeentelijk monument.
// Neogotische zaalkerk van J. Pothoven (Amersfoort), in gebruik genomen op 9 december 1908 (BAG-bouwjaar 1913): een schip van
// zes traveeën onder één zadeldak met lisenen en rondboogvensters, een voorgevel aan de straat met twee hoektorentjes met
// achtkante spitsjes, een slanke toren die half uit de voorgevel steekt met ingangsportaal, galmgaten, uurwerk, een
// gemetselde fries en een spits die van vierzijdig naar zeszijdig overgaat, en een achtergevel met vlechtingen, een
// rondboogvenster, een blinde boog en een galmgaatje. Aan de noordwestzijde achteraan de platte consistoriekamer van 1968.
// Het hele complex is één BAG-pand (0267100000006410).
// Gebouwstelsel: u langs de nok naar de straat (60,96 graden in RD: de BAG-langsgevels, de nok in het AHN ligt over de hele
// lengte op v = 6,45-6,5 en de 3D BAG-dakvlakken hebben a = 0,00), v 90 graden linksom (noordwest); (u, v) = (0, 0) op de
// zuidhoek van het schip, RD 160350,84 / 467373,29. De oorsprong van het model ligt op (u, v) = (12,3, 6,5) in het schip.
// Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt rondom op NAP +3,39 tot +3,79, langs de gevels meest 3,45-3,5.
const slug='hervormde-gemeente-nijkerkerveen',G0=3.47,B=G0-.3,U0=12.3,V0=6.5;
const C0=[160350.84,467373.29],D=[160362.8-C0[0],467394.83-C0[1]],LD=Math.hypot(...D),ax=[D[0]/LD,D[1]/LD],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top=40)=>trim(prism(poly,B,top),planes);
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
// Rechthoek (tegen de klok in) d naar buiten verschoven.
const grow=(poly,d)=>poly.map((p,i)=>{const a=poly[(i+poly.length-1)%poly.length],b=poly[(i+1)%poly.length];
  const n1=unit([p[1]-a[1],a[0]-p[0]]),n2=unit([b[1]-p[1],p[0]-b[0]]),m=unit([n1[0]+n2[0],n1[1]+n2[1]]),c=m[0]*n1[0]+m[1]*n1[1];
  return [p[0]+m[0]*d/c,p[1]+m[1]*d/c]});
// Kraag van 45 graden: van de veelhoek op z0 naar de d verder uitgezette veelhoek op z0 + d, en dan recht omhoog tot z1.
const collar=(poly,d,z0,z1)=>hull([...at(poly,z0),...at(grow(poly,d),z0+d),...at(grow(poly,d),z1)]);

// Schip (BAG: zuidoostgevel v = 0, noordwestgevel v = 13,0, achtergevel u = 0, voorgevel u = 24,64): één zadeldak met de nok
// op v = 6,47 en NAP +16,2 (AHN 16,1-16,15 over de hele lengte, 3D BAG-vlakken snijden op 16,24) en helling 0,976 aan beide
// zijden (3D BAG 0,977 en 0,976, AHN 0,97-0,98; 44,3 graden). Goten NAP +9,88 en +9,83 (3D BAG 9,9 en 9,8), zonder overstek
// (AHN: 0,25 m buiten de gevel al maaiveld).
const RV=6.47,RZ=16.2,K=.976,UF=24.64,VN=13.0;
const navePlanes=[[0,K,RZ-K*RV],[0,-K,RZ+K*RV]];
const EAVE=RZ-K*RV;
const nave=roofed(rect(0,0,UF,VN),navePlanes);
// Topgevels voor en achter: een gevelrand van 0,7 m die 0,35 m boven het dak uitsteekt (foto's: vlechtingen met
// tandlijsten, de rand staat net boven de pannen).
const gables=[trim(prism(rect(UF-.7,0,UF,VN),B,30),navePlanes.map(([a,b,c])=>[a,b,c+.35])),
  trim(prism(rect(0,0,.7,VN),B,30),navePlanes.map(([a,b,c])=>[a,b,c+.35]))];
// Hoekpijlers van de achtergevel (foto Reliwiki 2010 van het zuiden): 1,2 m breed, 0,25 m vóór beide gevels, tot 0,8 m boven
// de goot met een afdekking van 45 graden.
const pier=(u0,v0)=>{const P=rect(u0,v0,u0+1.2,v0+1.2),c=[u0+.6,v0+.6];return union([prism(P,B,EAVE+.8),hull([...at(P,EAVE+.79),[...c,EAVE+1.4]])])};
const piers=[pier(-.25,-.25),pier(-.25,VN-.95)];

// Hoektorentjes naast de voorgevel (foto's 1980 en 2010; AHN-piek 14,7 op de oosthoek): vierkant van 1,4 m, 0,1 m vóór de
// gevels, tot NAP +13,0 met een kraag en een achtkant spitsje tot NAP +16,2 (verhouding schacht : spits op de frontale foto van
// omstreeks 1980, geschaald op de goot en de torenfries).
const turret=(u0,v0)=>{const P=rect(u0,v0,u0+1.4,v0+1.4),c=[u0+.7,v0+.7];
  return union([prism(P,B,12.85),collar(P,.12,12.73,13.0),hull([...at(circle(c,.86,8,Math.PI/8),12.99),[...c,16.2]])])};
const turrets=[turret(UF-1.3,-.1),turret(UF-1.3,VN-1.3)];

// Lisenen tussen de zes traveeën (foto 2010 van de noordwestzijde): 0,6 m breed, 0,3 m vóór de gevel, van de voet tot 0,3 m
// onder de goot met een afdekking van 45 graden tegen de muur. Travee 3,73 m, van de achterpijler (u = 0,95) tot het hoektorentje.
const BAY=(UF-1.3-.95)/6,bayMid=k=>.95+BAY*(k+.5);
const lisene=(u,side)=>{const s=side>0?1:-1,v0=side>0?VN:0,p=[];for(const du of [-.3,.3])for(const [e,z] of [[-.2,B],[.3,B],[.3,EAVE-.6],[0,EAVE-.3],[-.2,EAVE-.3]])p.push([u+du,v0+s*e,z]);return hull(p)};
const lisenes=[];for(let k=1;k<6;k++)for(const side of [1,-1])lisenes.push(lisene(.95+BAY*k,side));

// Toren (BAG: uitsprong u = 24,64-26,31, v = 4,58-8,38; AHN: schacht v = 4,5-8,5 tot NAP +20,5, achterzijde in het schip op
// u = 22,5): 3,8 m in het vierkant tot NAP +20,4, een gemetselde fries met een kraag tot NAP +20,7 en daarop de spits: een
// vierkante voet met 0,25 m overstek die steil oploopt tot een vierkant van 2,9 m op NAP +21,9 (AHN: 3,0-3,2 m op 21-22),
// broches naar een zeskant (Wikipedia: van vierzijdig naar zeszijdig) en een zeszijdige naald tot NAP +30,9 (AHN: 2,0 m breed
// op 24, 0,9 op 28, piek 31,0 op het hart; het kruis met de windhaan is weggelaten).
const T=rect(22.5,4.58,26.31,8.38),TC=[24.405,6.48],TE=20.4,SB=21.9,TT=30.9;
const sq=(h,z)=>at(rect(TC[0]-h,TC[1]-h,TC[0]+h,TC[1]+h),z),hex=(r,z)=>at(circle(TC,r,6,0),z);
const tower=union([prism(T,B,TE),collar(T,.25,TE-.25,20.7),hull([...at(grow(T,.25),20.69),...sq(1.45,SB)]),
  hull([...sq(1.45,SB-.01),...hex(1.2,23.6)]),hull([...hex(1.4,SB-.01),[...TC,TT]])]);
// Steunberen op de voorhoeken van de toren (foto omstreeks 1980): 0,6 m breed, 0,35 m vóór de gevel tot NAP +11,4 met een
// afdekking van 45 graden.
const tb=v=>{const p=[];for(const dv of [-.3,.3])for(const [e,z] of [[-.2,B],[.35,B],[.35,11.05],[0,11.4],[-.2,11.4]])p.push([26.31+e,v+dv,z]);return hull(p)};
// Ingangsportaal (foto's 1980 en 2010): 2,8 m breed, 0,5 m vóór de toren tot NAP +8,4 met een afdak van 45 graden.
const portal=hull([...at(rect(26.2,5.08,26.81,7.88),B),...at(rect(26.2,5.08,26.81,7.88),8.4),...at(rect(26.2,5.08,26.3,7.88),8.9)]);

// Consistoriekamer van 1968 (BAG: u = 0,35-6,04, v = 13,02-18,6; 3D BAG plat dak op NAP +6,55, AHN 6,5-6,6).
const annex=box(.35,VN-.05,B,6.04,18.6,6.55);

// Vensters, deuren en nissen als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt. Rondbogen worden
// spitse bogen van 90 graden.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Zijgevels: per travee een rondboogvenster van 1,8 m van NAP +5,45 tot +9,05 (foto 2010 van de noordwestzijde, geschaald op
// goot en maaiveld); in de derde travee vanaf de voorgevel een deur van 1,5 m tot NAP +7,2. Aan de noordwestzijde begint het
// venster boven de consistoriekamer pas op NAP +6,8. De zuidoostzijde gelijk aangenomen.
for(let k=0;k<6;k++){const u=bayMid(k),door=k===3;
  for(const [v,n] of [[0,S],[VN,N]]){
    if(door)cuts.push(niche([u,v],n,pointed(1.5,B+.3,7.2),.4));
    else cuts.push(niche([u,v],n,pointed(1.8,n===N&&u<6.3?6.8:5.45,9.05)))}}
// Voorgevel naast de toren: een groot rondboogvenster van 1,85 m van NAP +8,1 tot +11,9 en daaronder een venster van 1,6 m
// van +5,6 tot +7,2 (foto omstreeks 1980).
for(const v of [2.94,10.06]){cuts.push(niche([UF,v],E,pointed(1.85,8.1,11.9)),niche([UF,v],E,pointed(1.6,5.6,7.2)))}
// Toren: deur in het portaal tot NAP +7,4, een dubbel venster van 1,8 m van +10,2 tot +15,4 in de voorzijde, galmgaten van
// 1,6 m van +16,6 tot +19,2 in de drie vrije zijden (de vierde staat boven het schip achter het dak).
cuts.push(niche([26.81,6.48],E,pointed(1.6,B+.3,7.4),.4),niche([26.31,6.48],E,pointed(1.8,10.2,15.4)));
for(const [p,n] of [[[26.31,6.48],E],[[24.405,8.38],N],[[24.405,4.58],S]])cuts.push(niche(p,n,pointed(1.6,16.6,19.2)));
// Achtergevel (foto 2010 van het zuiden): een rondboogvenster van 1,8 m van NAP +6,1 tot +8,9 rechts, een blinde boog van 2,1 m
// van +5,4 tot +9,0 in het midden en een galmgaatje van 0,9 m van +10,6 tot +12,3 onder de top.
cuts.push(niche([0,3.3],W,pointed(1.8,6.1,8.9)),niche([0,7.3],W,pointed(2.1,5.4,9.0),.3),niche([0,6.47],W,pointed(.9,10.6,12.3)));

const solid=union([nave,...gables,...piers,...turrets,...lisenes,tower,tb(4.88),tb(8.08),portal,annex]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1 m buiten de gevels (modelcoördinaten): voor de achtergevel, langs de zuidoostgevel, voor de voorgevel en
// het portaal, langs de noordwestgevel en voor de consistoriekamer.
const gp=[[-.8,3],[-.8,10],[3,-.8],[10,-.8],[17,-.8],[22,-.8],[25.4,1.5],[27.5,4.2],[25.4,11.5],[22,13.8],[15,13.8],[8,13.8],[3,19.4]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Hervormde Kerk Nijkerkerveen',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0267100000006410'],
  description:'Hervormde Kerk (Grote Kerk, J. Pothoven, 1908) aan de Nieuwe Kerkstraat in Nijkerkerveen: neogotische zaalkerk van zes traveeën onder één zadeldak met lisenen, rondboogvensters en deuren als nissen, topgevels met gevelrand, hoekpijlers achter en twee hoektorentjes met achtkante spitsjes naast de voorgevel, een toren die half uit de voorgevel steekt met portaal, steunberen, dubbel venster, galmgaten, fries en een spits van vierkant via broches naar een zeszijdige naald, en de platte consistoriekamer van 1968; oorsprong in het schip, x-as langs de nok naar de straat.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:RZ,naveEavesNapM:+EAVE.toFixed(2),towerCorniceNapM:20.7,spireTopNapM:TT,turretTopNapM:16.2,naveM:[UF,VN],towerM:[3.81,3.8],consistoryRoofNapM:6.55,built:'1908 (BAG-bouwjaar 1913), consistoriekamer 1968'},
  sources:['https://nl.wikipedia.org/wiki/Hervormde_Kerk_Nijkerkerveen','https://reliwiki.nl/index.php/Nijkerkerveen,_Nieuwe_Kerkstraat_75_-_Grote_Kerk','https://www.wikidata.org/wiki/Q56378184','https://commons.wikimedia.org/wiki/File:Nieuwe_Kerkstraat_Nijkerkerveen_met_hervormde_kerk.jpg','https://commons.wikimedia.org/wiki/File:Hervormde_Kerk_Nijkerkerveen.jpg','https://www.openstreetmap.org/way/54279828','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0267100000006410','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
