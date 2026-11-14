import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Immanuelkerk (gereformeerde kerk, nu PKN) Baflo, Heerestraat 34 (gemeente Het Hogeland): kerk in gebruik genomen in 1877
// (H. Wind), uitgebreid in 1926 en in 1951 met een nieuwe voorgevel en toren. Een kruiskerk onder zadeldaken van 37°: het schip met
// een tuitgevel en een vierkante toren midden voor de gevel, met witte kroonlijst en een vierzijdige naaldspits op een flauw
// uitgezwaaide voet; een brede westarm met een wolfseind, en aan de oostkant een smallere, steilere arm (47°) die als poortgebouw
// boven een doorgang langs de kerk staat (met het orgel in de kamer boven de poort). Achter het schip een schild, daarachter een
// lager zadeldak met een schild naar de kerk en een gevel achter, en platte aanbouwen. Alles is BAG-pand 0053100000006907
// (de poortarm staat buiten de BAG-contour, maar wel in het AHN, op de luchtfoto en op de foto's).
// Stelsel: u langs de nok van het schip van de voorgevel (zuid) naar achteren (RD 84,7° vanaf oost: BAG-gevels en de dakvlakken
// in de 3D BAG), v haaks naar het westen; (u, v) = (0, 0) op RD 229905 / 598050. De oorsprong van het model ligt op de kruising
// van de nokken (u, v) = (4,115, -1,75); z boven NAP +3,6 (AHN-DTM voor de kerk 3,6..3,9, aan de achterkant 2,5..2,9).
const slug='immanuelkerk-baflo',B=-1.1,G=3.6,U0=4.115,V0=-1.75,A=84.7*Math.PI/180;
const ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]],O=[229905+U0*ax[0]+V0*nx[0],598050+U0*ax[1]+V0*nx[1]].map(c=>+c.toFixed(3));
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-G;
// Zadeldak met nok evenwijdig aan u op v = vc (hoogte r NAP, helling s) en evenwijdig aan v op u = uc.
const ridgeV=(vc,r,s,d=0)=>[[0,-s,nap(r)+d+s*vc],[0,s,nap(r)+d-s*vc]];
const ridgeU=(uc,r,s,d=0)=>[[-s,0,nap(r)+d+s*uc],[s,0,nap(r)+d-s*uc]];

// Schip (BAG, 3D BAG-vlakken 86 en 89): u -6,85 (voorgevel) .. 14,9, v -7,14 .. 3,65. Nok op v -1,75, NAP +14,37 (AHN-DSM 14,1..14,4),
// helling 0,75 (37°), goten NAP +10,33. Achter een schild van 0,8 (vlak 82) tot de goot op u 14,9.
const UF=-6.85,UR=14.9,VE=-7.14,VW=3.65,VC=-1.75,RN=14.37,SN=.75;
const nave=roofed(rect(UF,VE,UR,VW),[...ridgeV(VC,RN,SN),[-.798,0,nap(22.26)]]);
// Tuitgevel: 0,45 m dik en 0,4 m boven het dakvlak, met schouderstukken op de hoeken (foto's 2005, 2012).
const gable=roofed(rect(UF,VE,UF+.45,VW),ridgeV(VC,RN,SN,.4));
const kneeler=(u0,u1,v0,v1,z)=>prism(rect(u0,v0,u1,v1),nap(9),nap(z));
// Westarm (vlakken 81, 88, 87): u -1,5 .. 9,73 tot v 13,42, nok op u 4,115 NAP +14,48, helling 0,74, wolfseind (schild 0,81 vanaf
// v 10,79) boven een gevel die tot NAP +12,37 reikt.
const RC=14.48,UC=4.115;
const west=roofed(rect(-1.5,VC,9.73,13.42),[...ridgeU(UC,RC,.74),[0,-.81,nap(RC)+.81*10.79]]);
// Oostarm met de poort (AHN-DSM: u 0,5 .. 8,0 tot v -11,6, buiten de BAG-contour; 3D BAG-vlakken 84 en 90 binnen het schip):
// nok op u 4,25 NAP +14,48, helling 1,08 (47°), goten NAP +10,43; oostgevel als tuitgevel 0,35 m boven het dak.
const UP0=.5,UP1=8.0,VP=-11.6,UPC=4.25,SP=1.08;
const east=roofed(rect(UP0,VP,UP1,VC),ridgeU(UPC,RC,SP));
const eastGable=roofed(rect(UP0,VP,UP1,VP+.45),ridgeU(UPC,RC,SP,.35));

// Toren midden voor de voorgevel (BAG u -7,96 .. , v -3,5 .. 0,27; 3D BAG-bovenkant -7,96 .. -3,8): 3,9 m in het vierkant, romp tot
// NAP +17,6, witte kroonlijst 0,3 m uit op een kraag van 45° tot NAP +17,95 (3D BAG 17,4..18,0). Vierzijdige naaldspits op een
// flauw uitgezwaaide voet (foto's), top NAP +24,5 (AHN-DSM 23,3 een halve meter naast de as; de naald zelf valt tussen de punten).
const TU0=-7.9,TU1=-4.0,TV0=-3.6,TV1=.3,TC=[(TU0+TU1)/2,(TV0+TV1)/2],TH=(TU1-TU0)/2,TS=nap(17.6),TK=nap(17.95),CO=.3;
const sq=(h,z)=>[[TC[0]-h,TC[1]-h,z],[TC[0]+h,TC[1]-h,z],[TC[0]+h,TC[1]+h,z],[TC[0]-h,TC[1]+h,z]];
const tower=prism(rect(TU0,TV0,TU1,TV1),B,TS);
const cornice=hull([...sq(TH,TS-.05),...sq(TH+CO,TS+CO-.05),...sq(TH+CO,TK)]);
const flare=hull([...sq(TH+CO-.05,TK-.05),...sq(1.0,nap(18.95))]);
const needle=hull([...sq(1.0,nap(18.9)),[TC[0],TC[1],nap(24.5)]]);

// Achter het schip (vlakken 79, 80, 83): zadeldak u 14,6 .. 25,1, v -4,16 .. 2,36, nok op v -0,9 NAP +10,05, helling 0,94, met een
// schild van 1,19 naar de kerk en een gevel achter. Platte aanbouwen (vlakken 77, 78, 76; AHN-DSM 6,8 / 7,2 / 5,6) en een klein
// portaal tussen schip en westarm (BAG v 3,65 .. 4,84; hoogte geschat).
const rear=roofed(rect(14.6,-4.16,25.1,2.36),[...ridgeV(-.9,10.05,.94),[1.192,0,nap(-12.53)]]);
const flats=[prism(rect(17.9,2.3,25.05,7.8),B,nap(6.9)),prism(rect(22.85,7.4,25.1,15.85),B,nap(7.2)),prism(rect(22.8,15.8,25.13,18.7),B,nap(5.6)),
  prism(rect(-3.45,VW-.1,-1.45,4.82),B,nap(6.3))];

let solid=union([nave,gable,west,east,eastGable,tower,cornice,flare,needle,rear,...flats,
  kneeler(UF,UF+.9,VE,VE+.9,11.05),kneeler(UF,UF+.9,VW-.9,VW,11.05),kneeler(UP0,UP0+.9,VP,VP+.9,11.15),kneeler(UP1-.9,UP1,VP,VP+.9,11.15)]);

// Blinde nissen (c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP): rondboogvensters met een spitse top (50°), zodat de
// nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const S_=[-1,0],N_=[1,0],E_=[0,-1],W_=[0,1],cuts=[];
// Toren: diep rondboogportaal (foto's 2005 en 2012), twee kleine vensters boven elkaar, galmgaten (twee voor en achter, een opzij).
cuts.push(niche([TU0,TC[1]],S_,1.9,3.6,7.6,.45),niche([TU0,TC[1]],S_,.55,10.7,11.7,.3),niche([TU0,TC[1]],S_,.55,13.4,14.4,.3));
for(const [c,n] of [[[TU0,TC[1]],S_],[[TU1,TC[1]],N_]])for(const d of [-.65,.65])cuts.push(niche([c[0],c[1]+d],n,.55,16.0,17.3,.3));
for(const [c,n] of [[[TC[0],TV0],E_],[[TC[0],TV1],W_]])cuts.push(niche(c,n,.55,16.0,17.3,.3));
// Voorgevel: een hoog rondboogvenster aan elke kant van de toren.
for(const vc of [-5.37,1.98])cuts.push(niche([UF,vc],S_,1.6,5.6,9.3));
// Oostgevel van het schip: twee vensters voor en twee achter de poortarm (foto's; achter geschat).
for(const u of [-4.7,-1.9,10.4,13.1])cuts.push(niche([u,VE],E_,1.5,5.7,9.3));
// Westgevel van het schip naast de voorgevel en achter de westarm, westarm: kopgevel, voor- en achtergevel (geschat).
cuts.push(niche([-5.1,VW],W_,1.5,5.7,9.3),niche([12.3,VW],W_,1.5,5.7,9.3));
for(const u of [1.4,6.8])cuts.push(niche([u,13.42],W_,1.6,5.4,9.1));
for(const v of [6.6,10.8])cuts.push(niche([-1.5,v],S_,1.5,5.6,9.2),niche([9.73,v],N_,1.5,5.6,9.2));
// Poort: doorgang langs de oostgevel van het schip (foto's 2005, 2012, 2013), 3,45 m breed en tot NAP +8,0 hoog, met een spitse
// top van 50° zodat het plafond zonder steun print; aan de schipkant blijft een penant van 0,3 m.
{const r=(10.9-7.45)/2,vm=-(10.9+7.45)/2,z0=nap(G)-.1,z1=nap(8.0),p=[];for(const u of [UP0-.3,UP1+.3])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])p.push([u,vm+s,z]);cuts.push(hull(p))}
solid=solid.subtract(union(cuts)).translate([-U0,-V0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels op het hoge deel van de kerkterp (straat voor de kerk, de doorgang langs de oostkant,
// het pad naast de westarm). Achter de kerk ligt het maaiveld tot 1,1 m lager; daar reikt de voet (1,1 m onder het modelmaaiveld)
// tot onder het terrein.
const gp=[[-8.8,-5.5],[-8.9,-1.65],[-8.8,2.5],[-4.0,-8.0],[4.2,-12.4],[10.5,-8.0],[-4.5,4.5],[-2.4,6.0],[-2.4,11.5]].map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Immanuelkerk Baflo',origin:O,xAxis:ax.map(c=>+c.toFixed(6)),groundOffsetMetres:-.4,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0053100000006907'],description:'Gereformeerde kruiskerk uit 1877 (H. Wind), uitgebreid in 1926 en 1951: schip met tuitgevel en vierkante toren midden voor de gevel met witte kroonlijst en vierzijdige naaldspits op een uitgezwaaide voet, westarm met wolfseind, steilere oostarm als poortgebouw boven een doorgang, schild achter het schip, lager zadeldak en platte aanbouwen achter; oorsprong op de kruising van de nokken, X-as langs de nok van het schip van de voorgevel (zuid) naar achteren; de voet reikt 1,1 m onder het modelmaaiveld omdat het terrein naar achteren 1 m afloopt.',realWorld:{groundNapM:G,groundRearNapM:2.6,naveRidgeNapM:RN,naveEaveNapM:10.33,roofPitchDeg:36.9,crossRidgeNapM:RC,gatewayRoofPitchDeg:47.2,westArmHipEndNapM:12.37,towerCorniceNapM:17.95,spireTopNapM:24.5,rearRidgeNapM:10.05,flatRoofsNapM:[6.9,7.2,5.6],gatewayArchTopNapM:8.0,inUse:1877,extended:[1926,1951],architect:'H. Wind'},sources:['https://reliwiki.nl/index.php/Baflo,_Heerestraat_34_-_Protestantse_Kerk','https://commons.wikimedia.org/wiki/File:Gereformeerde_kerk_Baflo.jpg','https://www.openstreetmap.org/way/271249136','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0053100000006907','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
