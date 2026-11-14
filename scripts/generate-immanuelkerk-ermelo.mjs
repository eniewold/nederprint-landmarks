import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Immanuëlkerk, Stationsstraat 137 in Ermelo: gereformeerde kerk van E. Knevel, eerste steen 19 augustus 1898, in gebruik
// 1899; in 1921-1922 uitgebreid met onder meer de hoge toren (eerste steen 26 juli 1921). Gemeentelijk monument, nu PKN.
// Bakstenen kruiskerk met witte banden: een zuidelijk schip met een wolfseind en een lagere oostbeuk, een dwarsschip met
// topgevels (de oostgevel met het grote maaswerkvenster aan de Stationsstraat), een korte noordarm met topgevel, en de
// toren met naaldspits midden voor de westgevel van het dwarsschip, met twee lage portaaltjes aan de voet. Aan de oostkant
// liggen platte uitbreidingen en de oude pastorie; samen met de kerk is dat één BAG-pand (0233100000009908, bouwjaar 1921).
// Gebouwstelsel: u langs de zuidgevel naar het oosten (-15,2 graden in RD: BAG-gevels -14,7 tot -15,7, nokken in het AHN
// evenwijdig), v 90 graden linksom (noord); (u, v) = (0, 0) op de zuidwesthoek van het schip, RD 170624,91 / 479115,41.
// De oorsprong van het model ligt op de kruising van de nokken, (u, v) = (7,3, 15,245). Hoogtes in NAP; het maaiveld rond
// de kerk ligt op NAP +13,2 tot 13,35 (AHN dtm_05m), bij de pastorie op 13,55 tot 13,65; het model staat op NAP +13,25.
const slug='immanuelkerk-ermelo',deg=-15.2,rad=deg*Math.PI/180,G0=13.25,B=G0-.3,U0=7.3,VC=15.245;
const C0=[170624.91,479115.41],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+VC*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+VC*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,top,planes)=>trim(prism(poly,B,top),planes);
// Zadeldak langs v met de nok op u = uc: twee vlakken z = zr - k |u - uc|; idem langs u met de nok op v = vc.
const ridgeV=(uc,zr,k)=>[[k,0,zr-k*uc],[-k,0,zr+k*uc]];
const ridgeU=(vc,zr,k)=>[[0,k,zr-k*vc],[0,-k,zr+k*vc]];
// Vlak dat vanaf de lijn p0-p1 (goot op hoogte z0) met helling k naar binnen oploopt; 'inner' is een punt binnen.
const edgePlane=([u0,v0],[u1,v1],inner,z0,k)=>{let n=[v1-v0,-(u1-u0)];const l=Math.hypot(...n);n=[n[0]/l,n[1]/l];
  if(n[0]*(inner[0]-u0)+n[1]*(inner[1]-v0)<0)n=[-n[0],-n[1]];return [k*n[0],k*n[1],z0-k*(n[0]*u0+n[1]*v0)]};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0];

// ---------- kerk ----------
// Nokken: schip, dwarsschip en noordarm op NAP +26,55 (AHN 26,5-26,65, 3D BAG 26,6). Goten op NAP +20,4 tot 20,6
// (3D BAG 20,4-20,55). Hellingen uit de 3D BAG-dakvlakken, door het AHN bevestigd.
const ZR=26.55;
// Schip (u = 0 tot 14,56, v = 0 tot de kruising): helling 0,85 (40 graden), nok op u = 7,28, goten op NAP +20,36; de
// zuidgevel heeft een wolfseind: topgevel tot NAP +23,74 en daarboven een schild van 0,886 (41,5 graden) tot de nok
// (3D BAG-vlak 158, AHN: nok zakt van 26,55 op v = 3,2 naar 23,9 bij de gevel).
const nave=roofed(rect(0,0,14.56,VC),ZR+1,[...ridgeV(7.28,ZR,.85),[0,.886,23.74]]);
// Oostbeuk (u = 14,56 tot 21,0, v = 0 tot het dwarsschip): eigen zadeldak met helling 1,16 (49 graden), nok op u = 17,78
// op NAP +24,32 (3D BAG 24,32, AHN 24,2-24,3), topgevel aan de zuidkant.
const aisle=roofed(rect(14.56,0,21,13.3),25,ridgeV(17.78,24.32,1.16));
// Dwarsschip (u = -5,75 tot 20,6, v = 9,25 tot 21,24): helling 1,015 (45 graden), nok op v = 15,245, topgevels west (met de
// toren ervoor) en oost (de straatgevel met het maaswerkvenster).
const transept=roofed(rect(-5.75,9.25,20.6,21.24),ZR+1,ridgeU(VC,ZR,1.015));
// Noordarm (u = 3,1 tot 12,0, tot v = 24,18): steiler dak, helling 1,38 (54 graden), nok op u = 7,55 (AHN en 3D BAG).
const north=roofed(rect(3.1,VC,12,24.18),ZR+1,ridgeV(7.55,ZR,1.38));
// Portaal tegen de westgevel van het schip en de zuidgevel van het dwarsschip, met afgeschuinde hoek (BAG) waarin de deur
// zit; schilddak van 0,6 vanaf goten op NAP +17,4 tot 18,95 in de hoek (3D BAG-vlak 170: 17,5-18,9).
const porchPoly=[[.2,6.45],[-.94,6.46],[-2.6,7.94],[-2.6,9.45],[.2,9.45]],pIn=[-1,8.5];
const porch=roofed(porchPoly,19.2,[edgePlane([-.94,6.46],[.2,6.45],pIn,17.4,.6),edgePlane([-2.6,7.94],[-.94,6.46],pIn,17.4,.6),edgePlane([-2.6,9.45],[-2.6,7.94],pIn,17.4,.6)]);
// Pijlers met pinakels op de hoeken van de topgevels (foto's): 0,8 m vierkant, 0,3 m uitspringend, tot NAP +21,0, met een
// piramidekap tot 22,0. De zuidhoek van de oostgevel zit in de platte uitbreiding.
const pillar=(u,v,su,sv)=>{const cu=u-.1*su,cv=v-.1*sv;return union([prism(rect(cu-.4,cv-.4,cu+.4,cv+.4),B,21),hull([[cu-.4,cv-.4,21],[cu+.4,cv-.4,21],[cu+.4,cv+.4,21],[cu-.4,cv+.4,21],[cu,cv,22]])])};
const pillars=union([pillar(-5.75,9.25,-1,-1),pillar(-5.75,21.24,-1,1),pillar(20.6,21.24,1,1),pillar(3.1,24.18,-1,1),pillar(12,24.18,1,1)]);

// ---------- toren (1921-1922) ----------
// Midden voor de westgevel van het dwarsschip: BAG u = -7,97 tot -3,27, v = 12,89 tot 17,59 (4,7 m). Onderbouw tot NAP +22,3
// met een versnijding van 0,25 m onder 45 graden; daarboven 4,2 m tot de kroonlijst op NAP +33,45, kraag van 0,3 m onder
// 45 graden tot 33,75 en een rechte lijst tot 34,05. Spits: ingesnoerde voet van het vierkant naar een achtkant (apothema
// 1,55 m) op NAP +35,55 en een achtkante naald tot NAP +50,6 (AHN: 35,4-35,75 op 1,4-1,6 m van de as, 49,74 op 0,22 m;
// windvaan en bol weggelaten). Lijst- en spitshoogte ook geschat uit foto's (romp circa 0,58 van de hoogte tot de top).
const TU=-5.62,TV=15.24,sq=(h,z)=>[[TU-h,TV-h,z],[TU+h,TV-h,z],[TU+h,TV+h,z],[TU-h,TV+h,z]];
const oct=(a,z)=>Array.from({length:8},(_,k)=>{const t=Math.PI/8+k*Math.PI/4,r=a/Math.cos(Math.PI/8);return [TU+r*Math.cos(t),TV+r*Math.sin(t),z]});
const ZT1=22.3,ZT2=33.45,ZB=34.05,ZO=35.55,ZTIP=50.6;
const tower=union([prism(rect(-7.97,12.89,-3.27,17.59),B,ZT1),hull([...sq(2.35,ZT1),...sq(2.1,ZT1+.25)]),prism(rect(TU-2.1,TV-2.1,TU+2.1,TV+2.1),ZT1+.2,ZT2),
  hull([...sq(2.1,ZT2),...sq(2.4,ZT2+.3)]),prism(rect(TU-2.4,TV-2.4,TU+2.4,TV+2.4),ZT2+.29,ZB),hull([...sq(2.4,ZB),...oct(1.55,ZO)]),hull([...oct(1.55,ZO),[TU,TV,ZTIP]])]);
// Balkon op de westgevel (foto's): 2,0 m breed, 0,6 m diep, vloer op 13 m boven het maaiveld, borstwering tot 14 m, met een
// kraag onder 45 graden.
const UF=TU-2.1,balcony=hull([[UF+.05,TV-1,G0+12.4],[UF+.05,TV+1,G0+12.4],[UF-.6,TV-1,G0+13.05],[UF-.6,TV+1,G0+13.05],[UF-.6,TV-1,G0+14],[UF-.6,TV+1,G0+14],[UF+.05,TV-1,G0+14],[UF+.05,TV+1,G0+14]]);
// Portaaltjes aan weerszijden van de torenvoet, in de hoek met de westgevel, met afgeschuinde buitenkant (BAG) en een
// schild vanaf goten op NAP +16,7 (foto's: circa 3,5 m hoog).
const annex=(m)=>{const P=[[-5.5,11.3],[-5.72,11.53],[-6.75,12.36],[-7.41,12.89],[-7.41,13.3],[-5.5,13.3]].map(([u,v])=>[u,m?2*TV-v:v]);
  return roofed(P,19,[edgePlane(P[1],P[3],[-5.6,m?2*TV-13.2:13.2],16.7,1)])};
const towerBase=union([annex(false),annex(true)]);

// ---------- uitbreidingen en pastorie (oostkant, hetzelfde BAG-pand) ----------
// Platte daken uit de 3D BAG en het AHN: A NAP +20,85 (zaal achter de oostbeuk), B 19,72, C 16,93 (zuidstrook), D 16,85,
// E 16,48. De vlakken overlappen elkaar en de kerk een paar centimeter.
const flats=union([
  prism([[20.5,-1.3],[35.33,-1.3],[35.33,-.6],[38.7,-.57],[38.7,8.45],[20.5,8.45]],B,20.85),
  prism([[20.5,8.4],[38.7,8.4],[38.7,13.05],[20.5,13.05]],B,19.72),
  prism([[20.57,-6.63],[43.94,-6.42],[43.91,-2.37],[35.34,-2.45],[35.33,-1.2],[20.57,-1.2]],B,16.93),
  prism([[38.6,6.23],[45.21,6.52],[49.35,6.84],[48.98,12.33],[45.27,12.07],[45.25,13.05],[38.6,13.05]],B,16.85),
  prism([[23.21,12.9],[29.49,12.9],[29.36,15.26],[23.39,15.28]],B,16.48)]);
// Pastorie: twee bouwlagen onder een zadeldak langs u met de nok op v = 18,4 op NAP +25,32 (helling 0,69, 35 graden), een
// schild aan de westkant (1,2) en een topgevel aan de oostkant; aan de noordkant een dwarsvleugel (u = 39,4 tot 44,75) met
// een steil zadeldak (1,33) en topgevel naar de straat, een plat portaal ervoor, een erker met lessenaarsdak aan de oostkant
// en een lage erker aan de westkant (3D BAG-vlakken 165-178, AHN).
const pMain=roofed([[33.64,12.95],[45.2,12.95],[45.2,18.6],[39.4,18.6],[39.39,23.5],[38.02,23.43],[33.04,23.17],[33.32,18.34]],26,[...ridgeU(18.4,25.32,.69),[1.2,0,21.5-1.2*33.6]]);
const pWing=roofed(rect(39.4,18.4,44.75,24.45),26,ridgeV(42.08,25.38,1.33));
const pBayE=roofed(rect(44.6,17.02,46.5,20.2),23,[[-.7,0,22.6+.7*44.75]]);
const pBayW=prism(rect(32.1,18.3,33.5,22.7),B,17.4);
const pPorch=prism(rect(40.3,24.3,43.3,25.35),B,17.4);
const pastorie=union([pMain,pWing,pBayE,pBayW,pPorch]);

// ---------- vensters en deuren als blinde nissen ----------
// Het profiel (s, z boven het maaiveld) op het gevelvlak wordt aan de achterkant evenveel verlaagd als de nis diep is, zodat
// het plafond onder 45 graden de muur in loopt en zonder steun print.
const pointed=(w,z0,z1)=>{const r=w/2,zs=z1-.866*w,p=[[-r,z0],[r,z0]];for(let k=0;k<=5;k++){const t=k*Math.PI/15;p.push([-r+w*Math.cos(t),zs+w*Math.sin(t)],[r-w*Math.cos(t),zs+w*Math.sin(t)])}return p};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const sq2=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const disc=(r,zc)=>Array.from({length:12},(_,k)=>[r*Math.cos(k*Math.PI/6),zc+r*Math.sin(k*Math.PI/6)]);
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],G0+z+dz]);return hull(p)};
const cuts=[];
// Oostgevel van het dwarsschip (foto Commons 2008): groot maaswerkvenster van 3,0 m (4,8-10 m), twee spitsboogvensters van
// 1,0 m opzij en twee rechthoekige vensters eronder; de zuidelijke helft zit achter de platte uitbreiding.
cuts.push(niche([20.6,VC],E,pointed(3,4.8,10),.4),niche([20.6,19.35],E,pointed(1,5.6,8.6)),niche([20.6,11.2],E,pointed(1,6.9,9.1)));
cuts.push(niche([20.6,VC],E,sq2(2.4,2.6,4.1)),niche([20.6,19.35],E,sq2(1,2.6,4.1)));
// Noordgevel van het dwarsschip: oostelijk deel drie hoge spitsboogvensters van 1,3 m en een deur bij de noordarm,
// westelijk deel drie vensters (foto's 2008 en 2010).
for(const u of [18.9,17.1,15.3,-3.4,-1,1.4])cuts.push(niche([u,21.24],N,pointed(1.3,2.2,6.4)));
cuts.push(niche([13.4,21.24],N,pointed(1.5,.2,3.3),.45,.3));
// Noordarm: één groot spitsboogvenster van 2,4 m in de topgevel.
cuts.push(niche([7.55,24.18],N,pointed(2.4,2.2,8.4),.4));
// Westgevel van het dwarsschip naast de toren: een hoog venster boven de portaaltjes aan elke kant; zuidgevel van het
// dwarsschip: één venster; westgevel van het schip: twee vensters; deur in de schuine hoek van het portaal.
for(const v of [10.4,2*TV-10.4])cuts.push(niche([-5.75,v],W,pointed(1,4,7)));
cuts.push(niche([-3.9,9.25],S,pointed(1.3,2.2,6.4)));
for(const v of [1.6,4.4])cuts.push(niche([0,v],W,pointed(1.3,2.2,6.4)));
cuts.push(niche([-1.77,7.2],[-1.48,-1.66],round(1.2,.2,2.9),.45,.3));
// Zuidgevels van schip en oostbeuk (niet op foto's, geschat naar de oostgevel).
cuts.push(niche([7.28,0],S,pointed(2.2,2.4,8.4),.4));
for(const u of [2.8,11.8])cuts.push(niche([u,0],S,pointed(1.2,2.2,5.8)));
cuts.push(niche([17.78,0],S,pointed(1.4,2.2,6.4)));
// Toren: rondboogportaal in de westgevel (2,0 m, tot 4,4 m), twee lancetten boven het portaal, galmgaten van 1,0 m op
// 14,6-16,8 m (west: de deur naar het balkon) en wijzerplaten van 1,6 m op 19,1 m op alle vier kanten, kleine vensters in
// de zijgevels.
cuts.push(niche([-7.97,TV],W,round(2,.25,4.4),.5,.3));
for(const v of [TV-.6,TV+.6])cuts.push(niche([UF,v],W,pointed(.6,9.8,12)));
cuts.push(niche([UF,TV],W,round(1,14.6,16.8)),niche([UF,TV],W,disc(.8,19.1),.3));
for(const [p,n] of [[[TU,TV+2.1],N],[[TU,TV-2.1],S],[[TU+2.1,TV],E]])cuts.push(niche(p,n,round(1,14.6,16.8)),niche(p,n,disc(.8,19.1),.3));
cuts.push(niche([-6.9,17.59],N,round(.7,6,7.8)),niche([-6.9,12.89],S,round(.7,6,7.8)));
// Pastorie: twee bouwlagen vensters in de noord-, west- en oostgevel, zoldervenster in de topgevel van de dwarsvleugel.
const pN=u=>23.17+(u-33.04)*(23.43-23.17)/(38.02-33.04);
for(const u of [34.4,36.6])cuts.push(niche([u,pN(u)],N,sq2(1.1,1,2.9)),niche([u,pN(u)],N,sq2(1.1,4.2,6)));
for(const u of [41.1,43])cuts.push(niche([u,24.45],N,sq2(1,4.8,6.5)));
cuts.push(niche([42.08,24.45],N,round(.9,8.4,9.9)));
for(const v of [14.6,16.8])cuts.push(niche([33.64-(v-12.99)*.06,v],W,sq2(1.1,1,2.9)),niche([33.64-(v-12.99)*.06,v],W,sq2(1.1,4.2,6)));
for(const v of [14.3,15.9])cuts.push(niche([45.2,v],E,sq2(1,1,2.9)),niche([45.2,v],E,sq2(1,4.2,6)));

const solid=union([nave,aisle,transept,north,porch,pillars,tower,balcony,towerBase,flats,pastorie]).subtract(union(cuts)).translate([-U0,-VC,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7 m buiten de gevels (modelcoördinaten): voor de toren en de westgevel, langs de noordgevel, voor de
// oostgevel en rond de pastorie, langs de westgevel van het schip en voor de zuidgevel.
const gp=[[-8.7,15.24],[-6.5,10],[-6.5,20.5],[-2,21.95],[7.5,24.9],[16,21.95],[21.3,18],[-.7,2.5],[-3.3,8.6],[7,-.7],[17,-.7],[37,24.2]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-VC).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Immanuëlkerk Ermelo',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0233100000009908'],
  description:'Immanuëlkerk in Ermelo (Stationsstraat 137), gereformeerde kruiskerk van 1898-1899 met de toren van 1921-1922: schip met wolfseind en lagere oostbeuk, dwarsschip met topgevels en het grote maaswerkvenster in de oostgevel, korte noordarm, pinakelpijlers op de gevelhoeken, portaal met schuine deur, spitsboogvensters als nissen, toren met versnijding, balkon, galmgaten, wijzerplaten, kroonlijst en achtkante naaldspits, portaaltjes aan de torenvoet, en in hetzelfde BAG-pand de platte uitbreidingen en de pastorie met dwarsvleugel en erkers; X langs de zuidgevel naar het oosten, Y naar het noorden, oorsprong op de kruising van de nokken op het maaiveld (NAP +13,25).',
  realWorld:{groundNapM:G0,ridgeNapM:ZR,eavesNapM:20.45,naveHalfHipNapM:23.74,aisleRidgeNapM:24.32,towerCorniceNapM:ZB,spireBaseNapM:ZO,spireTipNapM:ZTIP,
    towerM:4.7,roofPitchDeg:{nave:40,aisle:49,transept:45,northArm:54},churchM:[26.35,24.18],parsonageRidgeNapM:25.32,flatRoofsNapM:[20.85,19.72,16.93,16.85,16.48],built:1899,towerBuilt:'1921-1922',architect:'E. Knevel'},
  sources:['https://www.reliwiki.nl/index.php/Ermelo,_Stationsstraat_137_-_Immanu%C3%ABlkerk','https://commons.wikimedia.org/wiki/File:Ermelo-stationsstraat-185770.jpg','https://www.openstreetmap.org/way/285527441','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0233100000009908','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
