import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Gerardus Majellakerk in Spijk (gemeente Zevenaar), Kerkstraat 32: neoromaanse kruisbasiliek van H. Kroes, in gebruik 1914,
// gemeentelijk monument, op 19 maart 2023 aan de eredienst onttrokken. Eén BAG-pand (0196100000338790, bouwjaar 1913) voor de kerk
// met de lage vleugel naast de westgevel. De pastorie is in de BAG sinds kort een eigen pand (0299100000472819), maar de PDOK-
// reconstructie van 0196100000338790 bevat haar nog (oude voetafdruk, ook in de 3D BAG); ze staat daarom als blok in het model.
// Westfront met twee vierkante torens met tentdak, rondboogarcaden in de klokkenverdieping en een wijzerplaat op de zuidtoren,
// daartussen een topgevel met rondboogportaal en drie vensters. Schip met zadeldak (38 graden) en een dakkapel per zijde; de
// zijbeuken hebben dwarse zadeldaken met topgevels: twee kleine traveeën en een brede dwarsarm per zijde. Oostelijk een ronde
// apsis met kegeldak, aan de noordkant een kapel met tentdak, aan de zuidkant een sacristie met L-vormig schilddak, en naast de
// westgevel een lage vleugel met een steil voorschild en een flauw achterdakvlak (foto's Commons en Reliwiki 2009-2024).
// Gebouwstelsel: u langs de nok naar de apsis (-38,0 graden in RD, evenwijdig aan de 3D BAG-dakvlakken en de BAG-gevels),
// v 90 graden linksom (naar het noordoosten); hulpoorsprong (0, 0) op RD 207625 / 429318. Hoogtes in NAP; het maaiveld ligt
// rondom op NAP +14,7 tot +14,9 (AHN dtm_05m); het model staat op +14,8.
const slug='gerardus-majellakerk-spijk',G0=14.8,B=G0-.3,OT=[207625,429318],O=[207629.2,429320.2],deg=-38.0,rad=deg*Math.PI/180;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const [UO,VO]=[(O[0]-OT[0])*Math.cos(rad)+(O[1]-OT[1])*Math.sin(rad),-(O[0]-OT[0])*Math.sin(rad)+(O[1]-OT[1])*Math.cos(rad)];
// Dakvlak z = a u + b v + c; trim snijdt alles erboven weg.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top=40)=>trim(prism(poly,B,top),planes);
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
// Blinde nissen (zie generate-sint-martinus-kerk-pannerden.mjs): het profiel (s, z) op het gevelvlak loopt aan de achterkant
// evenveel omlaag als de nis diep is, zodat het plafond onder 45 graden de muur in loopt. Rondboog met acht stappen.
const arched=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=8;k++){const a=k*Math.PI/8;p.push([r*Math.cos(a),z1-r+r*Math.sin(a)])}return p};
const disc=(r,zc)=>Array.from({length:12},(_,k)=>[r*Math.cos(k*Math.PI/6),zc+r*Math.sin(k*Math.PI/6)]);
const niche=([u,v],n,prof,depth=.35,front=.15)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
// Zadeldak met de nok langs v op u = uc: twee vlakken met helling k vanaf de nokhoogte z.
const gableU=(uc,z,k)=>[[k,0,z-k*uc],[-k,0,z+k*uc]];

// ---------------- Schip ----------------
// 3D BAG (LoD2.2) en AHN: zadeldak met helling 0,79 aan beide kanten, nok op v = 4,3 en NAP +27,47 (AHN 27,2-27,5 over 28 m).
// Muren op v = -0,7 en 9,3 (BAG bij de apsis -0,81 en 9,22), goten op NAP +23,5. Van de westgevel (u = -12,51) tot de apsis (u = 16,5).
const RV=4.3,RZ=27.47,K=.79,NV0=-.7,NV1=9.3,NU0=-12.51,NU1=16.5;
const naveRoof=[[0,K,RZ-K*RV],[0,-K,RZ+K*RV]];
const nave=roofed(rect(NU0,NV0,NU1,NV1),naveRoof);
// Dakkapel op elk dakvlak boven de dwarsarm (luchtfoto, foto's 1990 en 2009): 1,4 m breed, zadeldakje tot NAP +25,3 (geschat).
const dormer=(side)=>{const [v0,v1]=side<0?[NV0+.4,RV]:[RV,NV1-.4];return roofed(rect(5.7,v0,7.1,v1),gableU(6.4,25.3,1.4))};
const dormers=union([dormer(-1),dormer(1)]);
const dormerCuts=[niche([6.4,NV0+.4],S,arched(.6,24.0,24.8),.3),niche([6.4,NV1-.4],N,arched(.6,24.0,24.8),.3)];
// Lichtbeukvensters boven de kleine traveeën en boven de noordkapel (foto's 1990 en 2009).
const clerCuts=[];
for(const u of [-8.0,-4.2,-.4]){clerCuts.push(niche([u,NV0],S,arched(.8,21.0,22.9)),niche([u,NV1],N,arched(.8,21.0,22.9)))}
for(const u of [12.6,14.3])clerCuts.push(niche([u,NV1],N,arched(.8,21.0,22.9)));

// ---------------- Zijbeuken met dwarse zadeldaken ----------------
// 3D BAG: per zijde twee kleine traveeën (nokken op u = -6,9 en -1,5, NAP +21,3) en een dwarsarm (nok op u = 6,5, NAP +23,3),
// alle met helling 0,75 en goten op NAP +19,3. Zuid: gevel op v = -3,7 (BAG); noord: gevel op v = 11,08 bij de kleine traveeën
// en 12,53 bij de dwarsarm (BAG).
const AK=.75,SVA=-3.7,NVA=11.08,NVT=12.53;
const bay=(u0,u1,uc,z,v0,v1)=>roofed(rect(u0,v0,u1,v1),gableU(uc,z,AK));
const aisles=union([
  bay(-9.0,-4.2,-6.9,21.3,SVA,NV0+.3),bay(-4.2,1.05,-1.5,21.3,SVA,NV0+.3),bay(1.05,11.8,6.5,23.3,SVA,NV0+.3),
  bay(-9.0,-4.2,-6.9,21.3,NV1-.3,NVA),bay(-4.2,1.05,-1.5,21.3,NV1-.3,NVA),bay(1.05,11.75,6.5,23.3,NV1-.3,NVT)]);
// Vensters: vijf rondboogvensters in de topgevel van de dwarsarm (midden het hoogst) en drie in elke kleine travee.
const aisleCuts=[];
for(const [v,n] of [[SVA,S],[NVT,N]])[[3.9,5.6],[5.2,6.1],[6.5,6.5],[7.8,6.1],[9.1,5.6]].forEach(([u,h])=>aisleCuts.push(niche([u,v],n,arched(.75,G0+1.5,G0+h))));
for(const [v,n] of [[SVA,S],[NVA,N]])for(const uc of [-6.9,-1.5])for(const [s,h] of [[-1.0,4.0],[0,4.6],[1.0,4.0]]){if(n===S&&uc+s<-1.7)continue;aisleCuts.push(niche([uc+s,v],n,arched(.65,G0+1.6,G0+h)))}

// ---------------- Apsis ----------------
// BAG: recht stuk van u = 16,5 tot 17,4 en een halve cirkel om (17,4, 4,3) met straal 3,72 (v = 0,57 tot 8,01). Muur tot NAP +22,0,
// kegeldak met helling 0,94 tot NAP +25,5 (AHN 25,3-25,5 bij het hart; 3D BAG-vlakken helling 0,97). De oostgevel van het schip
// steekt erboven uit. Zeven rondboogvensters hoog in de muur (foto 2024).
const AC=[17.4,4.3],AR=3.72,AE=22.0,ATOP=25.5;
const apsePoly=[[16.4,AC[1]-AR],...Array.from({length:13},(_,k)=>{const a=-Math.PI/2+k*Math.PI/12;return [AC[0]+AR*Math.cos(a),AC[1]+AR*Math.sin(a)]}),[16.4,AC[1]+AR]];
const apse=union([prism(apsePoly,B,AE),hull([...at(apsePoly,AE-.01),[16.4,AC[1],ATOP],[AC[0],AC[1],ATOP]])]);
const apseCuts=[-72,-48,-24,0,24,48,72].map(d=>{const a=d*Math.PI/180,n=[Math.cos(a),Math.sin(a)];
  return niche([AC[0]+AR*n[0],AC[1]+AR*n[1]],n,arched(.75,G0+3.3,G0+5.9))});

// ---------------- Noordkapel ----------------
// BAG: u = 11,75 tot 15,0, v tot 12,53, in de hoek tussen de dwarsarm en de apsis. Tentdak (3D BAG-vlakken helling 0,9-0,96)
// tot NAP +20,7 vanaf goten op NAP +19,0; een venster in de noordgevel (foto 1990).
const chapPoly=rect(11.75,NV1-.3,15.0,NVT);
const chapel=union([prism(chapPoly,B,19.0),hull([...at(chapPoly,19.0-.01),[13.35,10.9,20.7]]),prism(rect(14.9,8.0,16.45,NV1),B,19.0)]);
const chapelCuts=[niche([13.35,NVT],N,arched(.8,G0+1.3,G0+3.4)),niche([15.0,11.0],E,arched(.8,G0+1.3,G0+3.4))];

// ---------------- Sacristie aan de zuidkant ----------------
// 3D BAG: L-vormig schilddak. Deel A (u = 11,6 tot 16,5, tot de beukmuur) met de nok langs v op u = 14,0 en NAP +22,05
// (vlakken 4,66 + 1,24 u en 39,58 - 1,25 u); deel B (u = 14,0 tot 18,35, v = -7,49 tot -1,71) met de nok langs u op v = -4,5
// (vlakken 26,9 + 1,05 v en 17,55 - 1,03 v) en een schild naar het oosten (42,14 - 1,26 u). Goten op NAP +19,0 (AHN 19,0-19,5).
const SV0=-7.49,south=[0,1.05,26.9];
const sacA=roofed(rect(11.6,SV0,16.5,NV0+.3),[[1.24,0,4.66],[-1.25,0,39.58],south]);
const sacB=roofed(rect(14.0,SV0,18.35,-1.71),[south,[0,-1.03,17.55],[-1.26,0,42.14]]);
const sacristy=union([sacA,sacB,prism(rect(11.6,SV0,18.35,-1.71),B,19.0)]);
const sacCuts=[...[12.8,14.4,16.0,17.4].map(u=>niche([u,SV0],S,arched(.8,G0+1.2,G0+3.4))),
  niche([11.6,-6.4],W,arched(.8,G0+1.2,G0+3.4)),niche([11.6,-4.6],W,arched(1.1,G0+.2,G0+2.6)),niche([18.35,-4.6],E,arched(.8,G0+1.2,G0+3.4))];

// ---------------- Vleugel naast de westgevel ----------------
// BAG: u = -12,73 tot -2,0, v = -11,65 tot de zuidtoren en de zijbeuk. 3D BAG: nok langs v op u = -10,75 en NAP +21,5, steil
// voorschild (helling 1,3) naar een goot op NAP +18,9 aan de straat, flauw achterdakvlak (0,43) naar NAP +17,7 aan de binnenplaats
// (AHN 21,2-21,4 op de nok, 17,5-17,7 achter). Vier rondboogvensters en een deur in de voorgevel (foto's 2009 en 2024).
const wing=roofed(rect(-12.73,-11.65,-2.0,-2.4),[[1.3,0,35.44],[-.43,0,16.82]]);
const wingCuts=[...[-10.6,-8.8,-7.0,-5.2].map(v=>niche([-12.73,v],W,arched(1.1,G0+1.0,G0+3.1))),niche([-12.73,-3.6],W,arched(1.0,G0+.1,G0+2.7)),
  ...[-9.5,-6.5].map(v=>niche([-2.0,v],E,arched(1.0,G0+1.0,G0+2.4)))];

// ---------------- Pastorie ----------------
// BAG 0299100000472819: u = -17,2 tot -2,83, v = -23,26 tot -11,65, met een inham bij de binnenplaats. 3D BAG en AHN: afgeknot
// schilddak met goten op NAP +22,2 (vlakken 38,43 + 0,94 u, 11,35 - 0,94 v en 44,25 + 0,95 v), plat op NAP +25,6 (AHN 25,5-25,7),
// het oostelijke deel plat op NAP +24,6 met een schild naar het oosten (16,31 - 0,93 u); aan de oostkant lage platte aanbouwen
// op NAP +18,8 en +17,7. Schoorstenen op AHN-pieken (NAP +26,0-26,4 en +24,0), 0,9 m in het vierkant. Twee bouwlagen met vensters
// in de straatgevel en de zuidgevel (foto's 2009, 2024).
const PV0=-23.26,PV1=-11.65,pN=[0,-.94,11.35],pS=[0,.95,44.25];
const pastorie=union([trim(prism(rect(-17.2,PV0,-9.8,PV1),B,25.6),[[.94,0,38.43],pN,pS]),trim(prism(rect(-9.8,PV0,-6.36,PV1),B,24.6),[pN,pS,[-.93,0,16.31]]),
  prism(rect(-6.36,PV0,-2.83,-18.3),B,18.8),prism(rect(-6.36,-18.4,-2.86,-16.02),B,17.7),
  prism(rect(-14.45,-15.45,-13.55,-14.55),B,26.8),prism(rect(-13.95,-20.45,-13.05,-19.55),B,26.8),prism(rect(-9.25,-12.65,-8.35,-11.75),B,24.4)]);
const pastCuts=[];
for(const z of [G0+1.0,G0+4.2]){for(const v of [-21.0,-17.45,-13.9])pastCuts.push(niche([-17.2,v],W,arched(1.0,z,z+2.0)));
  for(const u of [-15.0,-12.0,-9.0])pastCuts.push(niche([u,PV0],S,arched(1.0,z,z+2.0)));pastCuts.push(niche([-15.0,PV1],N,arched(1.0,z,z+2.0)))}

// ---------------- Westgevel ----------------
// BAG: het middendeel staat op u = -12,51 tussen de torens (v = 1,12 tot 7,67). Rondboogportaal in een iets uitspringende
// omlijsting, drie vensters erboven (midden het hoogst) en een klein venster in de top (foto's 2009, Reliwiki).
const portal=prism(rect(-12.85,RV-1.75,-12.4,RV+1.75),B,G0+5.0);
const portalCap=hull([...at(rect(-12.85,RV-1.75,-12.4,RV+1.75),G0+5.0-.01),[-12.4,RV-1.75,G0+5.45],[-12.4,RV+1.75,G0+5.45]]);
const frontCuts=[niche([-12.85,RV],W,arched(2.2,G0+.4,G0+4.4),.6),
  niche([NU0,RV],W,arched(.9,G0+6.4,G0+10.4)),niche([NU0,RV-1.3],W,arched(.8,G0+6.6,G0+9.6)),niche([NU0,RV+1.3],W,arched(.8,G0+6.6,G0+9.6)),
  niche([NU0,RV],W,arched(.6,G0+10.9,G0+12.0),.3)];

// ---------------- Torens ----------------
// BAG: zuidtoren u = -12,76 tot -8,9, v = -2,53 tot 1,12; noordtoren u = -12,92 tot -9,0, v = 7,67 tot 11,08; ze staan op de
// hoeken van het schip. AHN: top van het tentdak NAP +32,7 en +32,5 (zonder kruis), dakvoet rond NAP +29,9 (randpixels 29,9-30,8).
// Foto's: kraag met rondboogfries onder het dak (NAP +29,3 tot +29,9), klokkenverdieping met twee rondbogen per zijde
// (NAP +26,7 tot +28,7), daaronder smalle vensters, onderin een rondboogvenster; wijzerplaten op de zuidtoren.
const TE=29.9,TAPEX=32.6;
const tower=(u0,v0,u1,v1,clock,free)=>{const r=rect(u0,v0,u1,v1),c=[(u0+u1)/2,(v0+v1)/2],o=.25,ro=rect(u0-o,v0-o,u1+o,v1+o);
  const core=prism(r,B,TE-.6),kraag=hull([...at(r,TE-.6),...at(ro,TE-.35)]),band=prism(ro,TE-.35,TE),roof=hull([...at(ro,TE-.01),[c[0],c[1],TAPEX]]);
  const faces=[[W,[u0,c[1]],v1-v0],[E,[u1,c[1]],v1-v0],[S,[c[0],v0],u1-u0],[N,[c[0],v1],u1-u0]];
  const cuts=[];
  for(const [n,p,w] of faces){const t=[-n[1],n[0]],q=(s)=>[p[0]+t[0]*s,p[1]+t[1]*s];
    for(const s of [-.72,.72])cuts.push(niche(q(s),n,arched(1.05,26.7,28.7),.5));
    if(!free.includes(n))continue;
    cuts.push(niche(p,n,arched(.5,G0+7.6,G0+8.8),.3));
    if(clock)cuts.push(niche(p,n,disc(.6,24.7),.2));else cuts.push(niche(p,n,arched(.5,24.2,25.4),.3));
    if(n===W)cuts.push(niche(p,n,arched(.9,G0+2.4,G0+4.6),.35));}
  return union([core.subtract(union(cuts)),kraag,band,roof])};
const towers=union([tower(-12.76,-2.53,-8.9,1.12,true,[W,S]),tower(-12.92,7.67,-9.0,11.08,false,[W,N])]);

const church=union([nave,dormers,aisles,apse,chapel,sacristy,wing,pastorie,portal,portalCap])
  .subtract(union([...dormerCuts,...clerCuts,...aisleCuts,...apseCuts,...chapelCuts,...sacCuts,...wingCuts,...pastCuts,...frontCuts]));
const solid=union([church,towers]).translate([-UO,-VO,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,9 m buiten de gevels (hulpstelsel, daarna naar het modelstelsel): voor de torens, de westgevel en de
// vleugel en de pastorie, langs de noordbeuk, de noordkapel, de apsis, de sacristie en op de binnenplaats. AHN-maaiveld NAP +14,7 tot +14,9.
const gp=[[-13.7,-.7],[-13.8,9.4],[-13.5,-7.5],[-5,11.9],[6.5,13.3],[21.9,4.3],[15,-8.3],[19.1,-4.5],[4,-4.5],[-1.2,-8],[-18,-17.5],[-10,-24.1]]
  .map(([u,v])=>[+(u-UO).toFixed(2),+(v-VO).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Gerardus Majellakerk Spijk',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0196100000338790'],
  description:'Gerardus Majellakerk in Spijk (H. Kroes, 1913-1914): neoromaanse kerk met twee westtorens met tentdak, klokkenverdieping met rondbogen en wijzerplaten, topgevel met rondboogportaal, schip met zadeldak en dakkapellen, zijbeuken met dwarse zadeldaken en topgevels (twee kleine traveeën en een dwarsarm per zijde), ronde apsis met kegeldak, noordkapel met tentdak, sacristie met L-vormig schilddak, een lage vleugel naast de westgevel en de pastorie met afgeknot schilddak en schoorstenen (in de PDOK-reconstructie van hetzelfde pand); vensters als rondboognissen; oorsprong midden in het schip, x-as langs de nok naar de apsis.',
  realWorld:{groundNapM:G0,groundNapRangeM:[14.7,14.9],naveRidgeNapM:RZ,naveEavesNapM:23.5,naveRoofPitchDeg:38,aisleEavesNapM:19.3,aisleBayRidgeNapM:21.3,transeptRidgeNapM:23.3,apseEavesNapM:AE,apseTopNapM:ATOP,chapelTopNapM:20.7,sacristyRidgeNapM:22.05,wingRidgeNapM:21.5,pastorieEavesNapM:22.2,pastorieTopNapM:25.6,towerEavesNapM:TE,towerTopNapM:TAPEX,towersM:[[3.86,3.65],[3.92,3.41]],naveWidthM:+(NV1-NV0).toFixed(2),widthM:24.2,lengthM:34.0,built:'1913-1914',architect:'H. Kroes'},
  sources:['https://www.openstreetmap.org/way/1567145705','https://reliwiki.nl/index.php/Spijk,_Kerkstraat_32_-_Gerardus_Majella_(1914_-_2023)','https://commons.wikimedia.org/wiki/Category:Gerardus_Majellakerk,_Spijk','https://commons.wikimedia.org/wiki/File:Gerardus_Majella_Spijk.JPG','https://commons.wikimedia.org/wiki/File:Crkva,_Spijk_-_1.jpg','https://commons.wikimedia.org/wiki/File:Crkva,_Spijk_-_2.jpg','https://commons.wikimedia.org/wiki/File:Spijk_(Rijnwaarden).jpg','https://commons.wikimedia.org/wiki/File:Catholic_church_of_Spijk_along_the_Rhine_river_-_panoramio.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0196100000338790','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
