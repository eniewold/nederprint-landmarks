import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Lukaskerk (Lucaskerk) op het terrein van Veldwijk in Ermelo, rijksmonument 523888. Gereformeerde zaalkerk, ontworpen in 1889
// (E.G. Wentink, uitvoering firma Aberson, Steenwijk), in gebruik genomen op 20 april 1890 en kort daarna (Reliwiki: 1901) met
// een breed transept tot een Latijns kruis uitgebreid. Zadeldaken van schip en transept even hoog; aan de noordkant een
// ingangsrisaliet dat boven de nok achtzijdig wordt met een houten klokkenstoel en een achtzijdige naaldspits, aan de zuidkant
// een ondiep uitgebouwd schip met een dakschild, de lagere consistoriekamer onder een schilddak en lage uitbouwtjes met
// lessenaarsdaken in de oksels; in de noordoksels platte, schuin geplaatste bouwdeeltjes. BAG-pand 0233100000008160 (bouwjaar
// 1899 in de BAG).
// Gebouwstelsel: u langs de gevels van het transept naar het oosten (-3,4 graden in RD: BAG-gevels -3,07 tot -3,92, nok van het
// transept in de 3D BAG -3,36), v 90 graden linksom (noord); (u, v) = (0, 0) op de zuidwesthoek van het transept, RD
// 170262,371 / 479472,288. De oorsprong van het model ligt op de kruising van de nokken, (u, v) = (14,43, 5,37). Alle hoogtes
// in NAP; het maaiveld rond de kerk ligt op NAP +11,56 tot 11,91 (AHN dtm_05m), het model staat op NAP +11,7.
const slug='lukaskerk-ermelo',deg=-3.4,rad=deg*Math.PI/180,G0=11.7,B=G0-.3,U0=14.43,V0=5.37;
const C0=[170262.371,479472.288],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0];

// Transept (BAG u = 0 tot 29,05, v = 0 tot 10,75): zadeldak met de nok op NAP +24,1 midden boven het transept (AHN 24,0-24,1,
// 3D BAG 24,14-24,18) en hellingen van 1,17 (49,5 graden; AHN 1,16-1,17, 3D BAG 49,3), goten op NAP +17,8. Tuitgevels op beide
// kopse kanten (west en oost).
const TL=29.05,TW=10.75,TV=TW/2,ZR=24.1,KT=1.17;
const tPlanes=(dz=0)=>[[0,KT,ZR+dz-KT*TV],[0,-KT,ZR+dz+KT*TV]];
const transept=trim(prism(rect(0,0,TL,TW),B,ZR+1),tPlanes());
// Schip (BAG u = 7,96 tot 20,86 ten noorden van het transept, 8,07 tot 20,93 ten zuiden): zadeldak met de nok even hoog als het
// transept op u = 14,43 en hellingen van 0,96 (44 graden; AHN 0,95-0,97, 3D BAG 43,1). Het loopt door het transept heen tot het
// ondiep uitgebouwde zuideinde (v = -1,93); daar een dakschild van 1,30 (52,5 graden, 3D BAG) vanaf de gootlijst op NAP +21,1
// (AHN 21,1-21,3) tot de nok bij v = 0,45. Noordgevel op v = 19,4.
const SU0=7.96,SU1=20.86,SV1=19.4,SV0=-1.93,SC=14.43,KS=.96,ZH=21.1,KH=1.3;
const sPlanes=(dz=0)=>[[KS,0,ZR+dz-KS*SC],[-KS,0,ZR+dz+KS*SC]];
const nave=trim(prism([[SU0,0],[SU0,SV1],[SU1,SV1],[SU1,0],[20.93,0],[20.93,SV0],[8.07,SV0],[8.07,0]],B,ZR+1),
  [...sPlanes(),[0,KH,ZH-KH*SV0]]);
// Zuidgevel van het uitgebouwde schip (foto zuidzijde 2016): vlakke gevel tot NAP +18,8 op de hoeken, schouders onder 45 graden
// met een gepleisterde deklijst tot de horizontale lijst op NAP +21,1 van u = 10,4 tot 18,6; de hoeken staan als borstwering
// boven het schipdak uit.
const southWall=(()=>{const p=[],v0=SV0,v1=SV0+.5;
  for(const [u,z] of [[8.07,B],[20.93,B],[20.93,18.8],[18.6,ZH],[10.4,ZH],[8.07,18.8]])for(const v of [v0,v1])p.push([u,v,z]);return hull(p)})();
// Consistoriekamer (BAG u = 11,42 tot 17,52, v = -6,27 tot -1,93): schilddak van 1,2 (50 graden; 3D BAG 49-49,5) vanaf de goot op
// NAP +16,75 met een plat vlak op NAP +19,45 (3D BAG 19,3-19,53, op de luchtfoto een licht vlak van ongeveer 1,6 m breed).
const CU0=11.42,CU1=17.52,CV0=-6.27,ZCE=16.75,KC=1.2,ZCT=19.45;
const consistory=trim(prism(rect(CU0,CV0,CU1,SV0+.3),B,ZCT),[[KC,0,ZCE-KC*CU0],[-KC,0,ZCE+KC*CU1],[0,KC,ZCE-KC*CV0]]);
// Lage uitbouwtjes in de zuidoksels met een zinken lessenaarsdak (3D BAG 27-29 graden: NAP +16,0 tegen het transept, +15,2 aan
// de voorkant), elk met een dubbele toegangsdeur.
const leanTo=(u0,u1,v0)=>trim(prism(rect(u0,v0,u1,.3),B,16.3),[[0,-.55,16.0]]);
const leanTos=union([leanTo(5.21,8.1,-1.49),leanTo(20.9,23.71,-1.40)]);
// Platte, schuin geplaatste bouwdeeltjes in de noordoksels (BAG-contour, 3D BAG plat op NAP +15,1).
const nAnnex=union([prism([[5.43,10.4],[5.43,11.64],[7.22,13.37],[8.2,13.42],[8.2,10.4]],B,15.1),
  prism([[20.6,10.4],[20.6,13.44],[21.67,13.47],[23.58,11.57],[23.53,10.4]],B,15.1)]);

// Gevelafwerking: tuitgevels van transept en schip met een gepleisterde deklijst die 0,35 m boven het dak uitsteekt, en op de
// top van de transeptgevels een opzetstuk (foto's: ongeveer 1 m breed, 1,2 m boven de nok).
const coping=union([trim(prism(rect(0,0,.6,TW),B,ZR+2),tPlanes(.35)),trim(prism(rect(TL-.6,0,TL,TW),B,ZR+2),tPlanes(.35)),
  trim(prism(rect(SU0,SV1-.6,SU1,SV1),B,ZR+2),sPlanes(.35))]);
const finials=union([prism(rect(0,TV-.5,.9,TV+.5),B,25.3),prism(rect(TL-.9,TV-.5,TL,TV+.5),B,25.3)]);
// Pilasterachtige hoekverdikkingen (register) op de buitenhoeken van transept en schip: 0,9 m breed, 0,25 m vooruit, tot onder de
// goot.
// Per hoek een blok van 0,9 m langs beide gevels en 0,25 m naar buiten (du, dv = richting naar buiten).
const corner=(u,v,du,dv,z)=>prism(rect(Math.min(u-du*.9,u+du*.25),Math.min(v-dv*.9,v+dv*.25),Math.max(u-du*.9,u+du*.25),Math.max(v-dv*.9,v+dv*.25)),B,z);
const pilasters=union([[0,0,-1,-1],[TL,0,1,-1],[0,TW,-1,1],[TL,TW,1,1],[SU0,SV1,-1,1],[SU1,SV1,1,1]].map(([u,v,du,dv])=>corner(u,v,du,dv,17.5))
  .concat([[8.07,SV0,-1,-1],[20.93,SV0,1,-1]].map(([u,v,du,dv])=>corner(u,v,du,dv,18.5))));
// Gootlijst op consoles langs de langsgevels van transept en schip: kraag van 0,3 m onder 45 graden onder de goot.
const corniceAlong=(p0,p1,o,z)=>{const p=[];for(const [u,v] of [p0,p1])for(const [du,dv,dz] of [[0,0,-.6],[o[0]*.3,o[1]*.3,-.3],[o[0]*.3,o[1]*.3,0],[0,0,0]])p.push([u+du-o[0]*.1,v+dv-o[1]*.1,z+dz]);return hull(p)};
const ZE=ZR-KT*TV,ZES=ZR-KS*(SC-SU0);
const cornices=union([corniceAlong([0,0],[TL,0],S,ZE),corniceAlong([0,TW],[TL,TW],N,ZE),
  corniceAlong([SU0,TW],[SU0,SV1],W,ZES),corniceAlong([SU1,TW],[SU1,SV1],E,ZES)]);

// Toren: het ingangsrisaliet is aan de voorkant een halve achthoek (BAG: schuine hoeken van 0,8 m, voorvlak op v = 20,2) en
// achter vierkant tot op het schipdak (AHN: toren van v = 17,0 tot 20,2, u = 12,8 tot 16,0); boven de nok achtzijdig in baksteen
// tot de kroonlijst op NAP +27,2 (3D BAG 27,1), daarop een dichte balustrade, de houten klokkenstoel (open, met acht zuilen; hier
// een dichte achthoek met nissen tussen de zuilen), een overstekende kroonlijst tot NAP +30,6 (AHN-plateau 30,7) en een
// achtzijdige naaldspits met een uitzwenkende voet tot NAP +37,6 (AHN-maximum 37,4).
const TC=[SC,18.62],F=3.17,oct=(f,z0,z1)=>prism(circle(TC,f/2/Math.cos(Math.PI/8),8,Math.PI/8),z0,z1);
const ring=(f,z)=>circle(TC,f/2/Math.cos(Math.PI/8),8,Math.PI/8).map(([x,y])=>[x,y,z]);
const h=F/2,s=F/2*Math.tan(Math.PI/8);
const shaft=prism([[TC[0]-h,TC[1]-h],[TC[0]+h,TC[1]-h],[TC[0]+h,TC[1]+s],[TC[0]+s,TC[1]+h],[TC[0]-s,TC[1]+h],[TC[0]-h,TC[1]+s]],B,24.9);
const tower=union([shaft,oct(F,24.5,27.0),hull([...ring(F,26.85),...ring(F+.3,27.0)]),oct(F+.3,27.0,27.2),oct(F+.1,27.2,28.0),
  oct(2.8,28.0,30.0),hull([...ring(2.8,29.9),...ring(3.4,30.2)]),oct(3.4,30.2,30.6),
  hull([...ring(3.2,30.6),...ring(2.5,31.2)]),hull([...ring(2.5,31.2),[TC[0],TC[1],37.6]])]);

// Vensters en deuren als blinde nissen; het profiel (s, z boven het maaiveld) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],G0+z+dz]);return hull(p)};
const cuts=[];
// Kopgevels van het transept (foto's 2010, 2016): groot rondboogvenster van 3,5 m (1,8-6,8 m) met traceerwerk, daarboven een
// klein rondboograam (galmgat) van 0,9 m in de geveltop.
for(const [u,n] of [[0,W],[TL,E]])cuts.push(niche([u,TV],n,round(3.5,1.8,6.8),.4),niche([u,TV],n,round(.9,7.9,9.3)));
// Langsgevels van het transept: aan elke kant van het schip één rondboogvenster (noord en zuid).
for(const u of [2.7,TL-2.7])cuts.push(niche([u,TW],N,round(1.3,1.8,4.9)),niche([u,0],S,round(1.3,1.7,4.7)));
// Zuidgevel van het uitgebouwde schip: twee rondboogvensters naast de consistoriekamer; consistorie met één venster in de
// voorgevel; deuren in de uitbouwtjes.
for(const u of [9.75,19.2])cuts.push(niche([u,SV0],S,round(1.4,1.5,4.6)));
cuts.push(niche([(CU0+CU1)/2,CV0],S,round(1.15,.6,3.0)));
cuts.push(niche([6.65,-1.49],S,round(1.2,.15,2.4),.45,.3),niche([22.3,-1.40],S,round(1.2,.15,2.4),.45,.3));
// Schip ten noorden van het transept: twee rondboogvensters in elke zijgevel en één aan weerszijden van het risaliet.
for(const v of [14.9,17.5])cuts.push(niche([SU0,v],W,round(1.2,1.8,4.9)),niche([SU1,v],E,round(1.2,1.8,4.9)));
for(const u of [10.4,18.45])cuts.push(niche([u,SV1],N,round(1.3,1.8,4.9)));
// Risaliet: dubbele deur met halfrond bovenlicht en daarboven een rondboogvenster.
cuts.push(niche([TC[0],TC[1]+h],N,round(1.2,.15,3.2),.45,.3),niche([TC[0],TC[1]+h],N,round(1.0,4.6,7.4)));
// Klokkenstoel: tussen de acht zuilen een nis van 0,6 m.
for(let k=0;k<8;k++){const t=k*Math.PI/4,d=[Math.cos(t),Math.sin(t)];
  cuts.push(niche([TC[0]+d[0]*1.4,TC[1]+d[1]*1.4],d,[[-.3,28.1-G0],[.3,28.1-G0],[.3,29.75-G0],[-.3,29.75-G0]],.35,.3));}

const solid=union([transept,nave,southWall,consistory,leanTos,nAnnex,coping,finials,pilasters,cornices,tower]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7 m buiten de gevels (modelcoördinaten): voor beide kopgevels van het transept, langs de noord- en zuidgevel,
// voor de consistoriekamer, langs de zijgevels van het schip en voor de noordgevel.
const gp=[[-.7,2],[-.7,8.5],[TL+.7,2],[TL+.7,8.5],[2.5,-.7],[TL-2.5,-.7],[14.5,-7.0],[2.5,TW+.7],[TL-2.5,TW+.7],
  [SU0-.7,17],[SU1+.7,17],[10.4,SV1+.7],[18.45,SV1+.7]].map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Lukaskerk Ermelo',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0233100000008160'],
  description:'Lukaskerk op Veldwijk in Ermelo (rijksmonument, 1889-1890, kort daarna met een breed transept tot kruiskerk uitgebreid): even hoge zadeldaken van schip en transept met tuitgevels, opzetstukken en hoekpilasters, het ondiep uitgebouwde zuideinde met dakschild en gemetselde schouders, de consistoriekamer onder een schilddak, lage uitbouwtjes in de oksels, en aan de noordkant het ingangsrisaliet dat boven de nok achtzijdig wordt met balustrade, klokkenstoel en achtzijdige naaldspits; rondboogvensters en deuren als nissen. X langs het transept naar het oosten, Y naar het noorden (voorgevel), oorsprong op de kruising van de nokken op het maaiveld (NAP +11,7).',
  realWorld:{groundNapM:G0,ridgeNapM:ZR,eavesNapM:+ZE.toFixed(2),roofPitchDeg:{transept:49.5,nave:44,southHip:52.5,consistory:50},southCorniceNapM:ZH,consistoryEavesNapM:ZCE,consistoryTopNapM:ZCT,
    towerCorniceNapM:27.2,belfryCorniceNapM:30.6,spireTopNapM:37.6,transeptM:[TL,TW],naveWidthM:+(SU1-SU0).toFixed(2),lengthM:+(SV1+.8-CV0).toFixed(2),designed:1889,consecrated:1890,transeptAdded:'ca. 1901',rijksmonument:523888},
  sources:['https://www.reliwiki.nl/index.php/Ermelo,_Veldwijk_75_-_Lucaskerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/523888','https://commons.wikimedia.org/wiki/Category:Lucaskerk_(Ermelo)','https://www.openstreetmap.org/way/285485409','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0233100000008160','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
