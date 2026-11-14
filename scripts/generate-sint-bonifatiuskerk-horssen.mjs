import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Bonifatiuskerk in Horssen (gemeente Druten), Kerkpad 2: voormalige rooms-katholieke parochiekerk, rijksmonument 22635.
// Laatgotisch koor uit het begin van de 16e eeuw met een vijfachtste sluiting en steunberen, een middeleeuws schip dat in de
// 19e eeuw sterk is verbouwd (rondboogvensters), en een bakstenen westtoren van twee geledingen met gekoppelde galmgaten in
// spitsboognissen en een achtkante, ingesnoerde naaldspits (Rijksmonumentenregister; Monumenten in Nederland: Gelderland).
// Sinds de bouw van de nieuwe kerk (1909-1910) niet meer in gebruik als kerk. Het koor is hoger dan het schip: goot NAP +18,3
// tegen +15,05, nok +25,0 tegen +22,94. Tegen de noordkant van de toren een lage aanbouw met een lessenaarsdak.
// Eén BAG-pand (0225100000000501) voor toren, schip, koor en aanbouw; het bouwjaar 1800 in de BAG is een schatting.
// Gebouwstelsel: u langs de nok naar het oosten (3,17 graden rechtsom van RD-oost: BAG-gevels -3,17 tot -3,19 graden, AHN-nokken
// recht op v = -0,5), v 90 graden linksom (noord); (u, v) = (0, 0) op RD 170307,5 / 429939,4, dat is ook de oorsprong van het
// model. Hoogtes in NAP. Maaiveld (AHN dtm_05m): NAP +8,5 tot +8,75 rondom; het model staat op NAP +8,6 en de voet loopt door tot
// NAP +8,2.
const slug='sint-bonifatiuskerk-horssen',deg=-3.17,rad=deg*Math.PI/180,G0=8.6,B=8.2;
const O=[170307.5,429939.4],axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0];

// Schip: BAG u -6,76 tot 6,8, v -5,77 tot 4,82 (13,6 x 10,6 m). Zadeldak van 56 graden (AHN-vlakken: helling 1,498 zuid en 1,483
// noord, rms 0,05-0,07 m) met de nok op v = -0,48 en NAP +22,94; goten op NAP +15,05. Het schip is breder dan de toren: naast de
// toren eindigt het dak aan de westkant in een klein schild met dezelfde helling (foto zuidzijde).
const NU0=-6.76,NU1=6.8,NV0=-5.77,NV1=4.82,NR=-0.48,NZ=22.94,NK=1.49,NE=15.05;
const naveRoof=(d=0)=>[[0,NK,NZ+d-NK*NR],[0,-NK,NZ+d+NK*NR]];
const nave=trim(prism(rect(NU0,NV0,NU1,NV1),B,NZ+1),[...naveRoof(),[NK,0,NE-NK*NU0]]);

// Koor: BAG u 6,8 tot 19,27, v -4,88 tot 3,84 (8,7 m breed), met een vijfachtste sluiting (oostzijde 3,5 m, schuine zijden onder 45
// graden; middelpunt van de achthoek op u = 14,91). Zadeldak van 57 graden (AHN: 1,567 en 1,506) met de nok op v = -0,52 en NAP
// +25,0, goten op NAP +18,33; boven de sluiting een schild met drie vlakken (AHN-profiel langs de nok: 2,7 per m vanaf u = 16,8).
const CU0=6.8,CV0=-4.88,CV1=3.84,CR=(CV0+CV1)/2,CZ=25.0,CE=18.33,AC=14.91,AH=(CV1-CV0)/2;
const AT=AH*Math.tan(Math.PI/8);
const choirPoly=[[CU0,CV0],[AC+AT,CV0],[AC+AH,CR-AT],[AC+AH,CR+AT],[AC+AT,CV1],[CU0,CV1]];
const choirWalls=prism(choirPoly,B,CE);
const choirRoof=hull([...at(choirPoly,CE-.01),[CU0,CR,CZ],[16.8,CR,CZ]]);
// Westgevel van het koor boven het schipdak: 0,5 m dik, met een rand 0,25 m boven het dak, en een schoorsteen op de top (AHN-piek
// NAP +25,45 op u = 7,5; foto's: 0,9 m breed).
const CK=(CZ-CE)/AH;
const gable=trim(prism(rect(CU0,CV0,CU0+.5,CV1),B,CZ+1),[[0,CK,CZ+.25-CK*CR],[0,-CK,CZ+.25+CK*CR]]);
const chimney=prism(rect(7.0,CR-.45,7.9,CR+.45),23.5,25.9);

// Steunberen van het koor (luchtfoto, plattegrond RCE 1979 en foto's): op de westhoeken, tussen de drie traveeën (u 10,4 en 13,55)
// en radiaal op de vier hoeken van de sluiting. 0,9 m breed, 1,0 m diep aan de voet, verjongend tot 0,7 m op NAP +16,8 en dan
// onder 45 graden tegen de muur tot net onder de goot.
const buttress=(u,v,n)=>{const [a,b]=unit(n),t=[-b,a],p=[];
  for(const [d,z] of [[1.0,B],[.7,16.8],[.02,17.9]])for(const s of [-.45,.45])for(const e of [-.02,d])p.push([u+s*t[0]+e*a,v+s*t[1]+e*b,z]);
  return hull(p)};
const apseV=[[AC+AT,CV0],[AC+AH,CR-AT],[AC+AH,CR+AT],[AC+AT,CV1]];
const buttresses=union([
  ...[7.25,10.4,13.55].flatMap(u=>[buttress(u,CV0,S),buttress(u,CV1,N)]),
  ...apseV.map(([u,v])=>buttress(u,v,[u-AC,v-CR]))]);

// Toren: BAG u -13,68 tot -6,76, v -4,34 tot 3,24 (6,9 x 7,6 m; AHN boven NAP +28 geeft dezelfde maat). Twee geledingen met een
// waterlijst op NAP +20,6 (foto's), de bovenste 0,15 m terug; muren tot NAP +28,2 (AHN-hoeken 28,0-29,0). Achtkante leien
// naaldspits met een ingesnoerde voet: van de rechthoek met 0,25 m overstek op NAP +28,2 naar een achthoek met apothema 3,2 m op
// NAP +29,3, dan recht naar de top op NAP +44,3 (AHN-profielen: 4,4-4,9 per m, top door extrapolatie; de dunne naald zelf ziet het
// AHN tot NAP +43,2). Op de luchtfoto acht graten. Het kruis met de windwijzer is weggelaten (dunner dan 0,9 m).
const TU0=-13.68,TU1=-6.76,TV0=-4.34,TV1=3.24,TC=[(TU0+TU1)/2,(TV0+TV1)/2],TL=20.6,TT=28.2,KZ=29.3,TOP=44.3;
const sq=(e)=>rect(TU0-e,TV0-e,TU1+e,TV1+e);
const oct=circle(TC,3.2/Math.cos(Math.PI/8),8,Math.PI/8);
const tower=union([prism(sq(0),B,TL),
  hull([...at(sq(0),TL-.35),...at(sq(.15),TL-.2),...at(sq(.15),TL+.05),...at(sq(-.15),TL+.2)]),
  prism(sq(-.15),TL,TT),
  hull([...at(sq(-.15),TT-.3),...at(sq(.25),TT+.1),...at(oct,KZ)]),
  hull([...at(oct,KZ-.01),[TC[0],TC[1],TOP]])]);
// Aanbouw tegen de noordkant van de toren: BAG u -11,55 tot -6,61, v 3,24 tot 6,13; lessenaarsdak van 42 graden naar het noorden
// (AHN-vlak z = 17,14 - 0,908 v, rms 0,08 m): NAP +14,2 tegen de toren, goot NAP +11,57.
const annex=trim(prism(rect(-11.55,TV1-.1,-6.61,6.13),B,15),[[0,-.908,17.14]]);

// Vensters en deuren als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel verlaagd als
// de nis diep is, zodat het plafond onder 45 graden de muur in loopt.
const lancet=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-1.25*r],[0,z1],[-r,z1-1.25*r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const box=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Schip: vier rondboogvensters per zijgevel (1,0 m, NAP +11,5 tot +14,0) op een steek van 3,1 m; onder het westelijke venster
// aan beide kanten een deur (foto's zuid en noord).
for(const u of [-4.6,-1.5,1.6,4.7])cuts.push(niche([u,NV0],S,round(1.0,11.5,14.0)),niche([u,NV1],N,round(1.0,11.5,14.0)));
cuts.push(niche([-4.6,NV0],S,box(1.0,G0,10.9)),niche([-4.6,NV1],N,box(1.0,G0,10.9)));
// Koor: in elke travee een spitsboogvenster van 1,4 m (NAP +12,0 tot +17,7), aan beide zijgevels; in de westelijke travee aan de
// zuidkant een deur. In de drie vlakken van de sluiting vensters van 1,3 m.
for(const u of [8.83,11.98,15.1])cuts.push(niche([u,CV0],S,lancet(1.4,12.0,17.7)),niche([u,CV1],N,lancet(1.4,12.0,17.7)));
cuts.push(niche([8.83,CV0],S,lancet(1.1,G0,11.2)));
for(let k=0;k<3;k++){const [a,b]=apseV[k],[c,d]=apseV[k+1];cuts.push(niche([(a+c)/2,(b+d)/2],[(a+c)/2-AC,(b+d)/2-CR],lancet(1.3,12.0,17.5)))}
// Toren: westdeur (spitsboog 1,4 m) met een venster erboven; in de bovenste geleding per kant twee galmgaten van 0,7 m in
// spitsboognissen (NAP +24,3 tot +27,0).
cuts.push(niche([TU0,TC[1]],W,lancet(1.4,G0,11.6),.45),niche([TU0,TC[1]],W,lancet(.9,14.0,16.6)));
const tf=[[[TU0+.15,TC[1]],W],[[TU1-.15,TC[1]],E],[[TC[0],TV1-.15],N],[[TC[0],TV0+.15],S]];
for(const [[u,v],n] of tf)for(const d of [-.6,.6])cuts.push(niche(n[0]?[u,v+d]:[u+d,v],n,lancet(.7,24.3,27.0)));

const solid=union([nave,choirWalls,choirRoof,gable,chimney,buttresses,tower,annex]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1,0 m buiten de gevels (modelcoördinaten): langs de zuidgevels van schip en koor, voor de sluiting, langs de
// noordgevels en voor de toren.
const gp=[[-3,-6.5],[3,-6.5],[9.5,-6.0],[13,-6.0],[20.1,-.5],[13,5.0],[9.5,5.0],[3,5.6],[-3,5.6],[-9,6.9],[-14.5,-2],[-14.5,1.5]];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Bonifatiuskerk Horssen',origin:O,xAxis:axis,groundOffsetMetres:-.4,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0225100000000501'],
  description:'Sint-Bonifatiuskerk (voormalige RK-kerk, rijksmonument 22635) aan het Kerkpad in Horssen: laatgotisch, hoger koor met vijfachtste sluiting, spitsboogvensters als nissen en steunberen, lager schip met rondboogvensters onder een zadeldak met een klein schild naast de toren, en een westtoren van twee geledingen met galmgaten en een achtkante, ingesnoerde naaldspits; lage aanbouw met lessenaarsdak tegen de noordkant van de toren; oorsprong midden in het schip, x-as langs de nok naar het oosten.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:NZ,naveEavesNapM:NE,choirRidgeNapM:CZ,choirEavesNapM:CE,towerWallTopNapM:TT,towerLedgeNapM:TL,spireTopNapM:TOP,naveM:[13.6,10.6],choirM:[12.5,8.7],towerM:[6.9,7.6],naveRoofDeg:56,choirRoofDeg:57},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/22635','https://dbnl.org/tekst/sten009monu05_01/sten009monu05_01_0118.php','https://www.openstreetmap.org/way/293766596','https://commons.wikimedia.org/wiki/File:Horssen_(Druten)_Rijksmonument_22635_voorm._RK-kerk_Kerkpad_2.JPG','https://commons.wikimedia.org/wiki/File:Horssen,_de_voormalige_Rooms_Katholieke_kerk_RM22635_IMG_4049_2018-06-06_11.49.jpg','https://commons.wikimedia.org/wiki/File:Horssen,_kerk_RK_foto4_2011-01-16_15.04.jpg','https://commons.wikimedia.org/wiki/File:Voormalige_R.K.Kerk,_tekening_plattegrond,_dec-1979,_A.W._-_Horssen_-_20117316_-_RCE.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0225100000000501','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
