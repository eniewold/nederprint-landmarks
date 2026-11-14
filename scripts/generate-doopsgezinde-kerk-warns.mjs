import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Doopsgezinde kerk Warns (Mennistepaed, BAG-bouwjaar 1877; geen monument): bakstenen zaalkerk van vijf traveeën onder
// een zadeldak van 43,6° met opgaande topgevels aan beide kopse kanten. De westgevel aan de straat is later vernieuwd
// (op foto's uit circa 1927 stond er nog een opengewerkte geveltoren met koepeltje): een gevel met hoekpijlers, een
// rondboogdeur, drie hoge lichten en een kruisvormig venstertje, en daarachter op de nok een vierkante bakstenen toren
// met een breed overstekend dekschild en een koperen naaldspits. Langsgevels met lisenen tussen de traveeën en per
// travee twee rondboogvensters (aan de zuidkant in de westelijke travee blind), een bakgoot met muizentandfries. Op de
// oostgevel een sokkel met windvaan op de top en hoekpijlers; twee schoorstenen op het noordelijke dakvlak.
// Stelsel: u oost langs de nok (RD 16,2° vanaf oost, nok in de 3D BAG 16,23°, langsgevels in de BAG 16,1°), v noord;
// u = 0 / v = 0 op het midden van de BAG-contour, RD 156232,557 / 543784,288; z boven maaiveld NAP +3,65 (AHN-DTM
// 3,6..3,8 rondom).
const slug='doopsgezinde-kerk-warns',B=-.3,NAP=3.65,O=[156232.557,543784.288],deg=16.2,axis=[+Math.cos(deg*Math.PI/180).toFixed(5),+Math.sin(deg*Math.PI/180).toFixed(5)];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-NAP;
const sq=(c,r,z)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[c[0]+a*r,c[1]+b*r,z]);

// Schip: BAG-contour u -11,47..11,47, v -5,03..5,03 (22,9 x 10,1 m). Nok NAP +16,15 (3D BAG 16,15, AHN-DSM 15,9..16,2),
// helling 0,953 (43,6°, 3D BAG 43,1 en 43,4°), goot op de muur NAP +11,36 (3D BAG 11,28..11,56, AHN 11,4..12,1 met goot).
const HW=5.03,UW=-11.47,UE=11.47,S=.953,R=nap(16.15),E=R-S*HW;
const roof=(dz=0)=>[[0,S,R+dz],[0,-S,R+dz]];
const nave=roofed(rect(UW,-HW,UE,HW),roof());
// Opgaande topgevels: de westgevel met een stenen afdekking 0,45 m boven de dakvlakken (foto's 2018 en 1990: de top
// staat tegen de toren), de oostgevel 0,35 m (foto 1990 van de oosthoek), beide 0,5 m dik.
const westGable=roofed(rect(UW,-HW,UW+.5,HW),roof(.45)),eastGable=roofed(rect(UE-.5,-HW,UE,HW),roof(.35));
// Hoekpijlers op de vier hoeken, 0,9 m breed en 0,2 m buiten beide gevels, tot 0,75 m boven de goot met een vlakke
// (witte) dekplaat (foto's: schouderstukken naast de topgevels).
const corner=(su,sv)=>{const u0=su<0?UW-.2:UE-.7,u1=su<0?UW+.7:UE+.2,v0=sv<0?-HW-.2:HW-.7,v1=sv<0?-HW+.7:HW+.2;return prism(rect(u0,v0,u1,v1),B,E+.75)};
const corners=[[-1,-1],[-1,1],[1,-1],[1,1]].map(([a,b])=>corner(a,b));
// Bakgoot langs beide langsgevels (foto's: goot met muizentandfries): kraag van 45° tot 0,35 m buiten de muur.
const gut=(sv)=>{const p=[];for(const u of [UW+.5,UE-.5])for(const [d,z] of [[-.3,E-.9],[.35,E-.25],[.35,E+.05],[-.3,E+.05]])p.push([u,sv*(HW+d),z]);return hull(p)};
// Lisenen tussen de vijf traveeën (foto's 1927 en 2018: vijf even brede traveeën tussen de hoekpijlers), 0,56 m breed,
// 0,3 m voor de muur, tot onder de goot.
const BAY=(UE-UW)/5,lis=[];
for(let k=1;k<5;k++){const u=UW+k*BAY;for(const sv of [-1,1])lis.push(prism(rect(u-.28,sv<0?-HW-.3:HW-.1,u+.28,sv<0?-HW+.1:HW+.3),B,E-.9))}

// Toren (AHN-DSM: spits boven u -9,6 / v 0; 3D BAG: dekschild NAP +18,4..18,6 tot u -8,0): vierkante bakstenen romp van
// 3,0 m, dekschild van 3,7 m (de voorkant gelijk met de westgevel) op een kraag van 45°, 0,4 m dik, bovenkant NAP +18,5.
// Spits: vierkante koperen naald met een uitgezwenkte voet, 2,0 m breed, top NAP +23,6 (AHN-DSM 23,9 is de bol met
// windvaan; foto's: spits 1,1 tot 1,2 keer de breedte van het dekschild, van onderen gezien).
const TC=[-9.6,0],TH=1.5,PH=1.85,PT=nap(18.5),PB=PT-.4;
const shaft=prism(rect(TC[0]-TH,TC[1]-TH,TC[0]+TH,TC[1]+TH),R-3,PB-(PH-TH));
const collar=hull([...sq(TC,TH,PB-(PH-TH)),...sq(TC,PH,PB)]);
const plate=prism(rect(TC[0]-PH,TC[1]-PH,TC[0]+PH,TC[1]+PH),PB,PT);
const skirt=hull([...sq(TC,1.0,PT-.05),...sq(TC,.85,PT+.5)]);
const needle=hull([...sq(TC,.85,PT+.45),[TC[0],TC[1],nap(23.6)]]);

// Oostgevel: vierkante sokkel van 0,9 m op de top tot NAP +17,3 (foto 1990; de smeedijzeren windvaan is te dun).
const pedestal=prism(rect(UE-.9,-.45,UE,.45),R-.6,nap(17.3));
// Schoorstenen op het noordelijke dakvlak (AHN-DSM 16,4 op u -8 / v 1,5 en 15,9 op u 11 / v 1,5; foto's 1990).
const chimneys=[prism(rect(-8.45,1.05,-7.55,1.95),R-3,nap(16.5)),prism(rect(10.1,1.05,11,1.95),R-3,nap(16.2))];

let solid=union([nave,westGable,eastGable,...corners,gut(-1),gut(1),...lis,shaft,collar,plate,skirt,needle,pedestal,...chimneys]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven maaiveld, spitse top (50°) in plaats van
// de rondboog, zodat de nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.3)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
// Rechthoekig: bovenkant onder 50° naar binnen.
const win=(c,n,w,z0,z1,depth=.3)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const [dd,zt] of [[-.3,z1+.36],[depth,z1-1.2*depth]])for(const [s,z] of [[-r,z0],[r,z0],[r,zt],[-r,zt]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const W_=[-1,0],cuts=[];
// Langsgevels: per travee twee rondboogvensters van 1,0 m, borstwering 2,6 m, top 6,6 m (foto 2018 en de detailfoto van
// 1990: dubbele vensters onder gemetselde bogen, de penant ertussen 0,4 m).
for(let k=0;k<5;k++){const uc=UW+(k+.5)*BAY;for(const du of [-.7,.7])for(const sv of [-1,1])cuts.push(niche([uc+du,sv*HW],[0,sv],1.0,2.6,6.6))}
// Westgevel (foto's 1990 en 2018): rondboogdeur van 1,9 m, drie hoge lichten erboven, twee kleinere vensters ernaast,
// links en rechts van de deur twee lage venstertjes, en het kruisvenstertje onder de top.
cuts.push(niche([UW,0],W_,1.9,0,3.6,.4));
for(const v of [-.85,0,.85])cuts.push(niche([UW,v],W_,.6,5.4,8.4));
for(const v of [-2.5,2.5])cuts.push(niche([UW,v],W_,.7,5.4,6.7));
for(const v of [-3.4,-2.6,2.6,3.4])cuts.push(niche([UW,v],W_,.5,1.1,2.4));
cuts.push(win([UW,0],W_,.6,10.6,11.1));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,5..0,7 m buiten de gevels rondom (vlak erf, AHN-DTM 3,6..3,8).
const gp=[[-9,-5.75],[-3,-5.75],[3,-5.75],[9,-5.75],[-9,5.75],[-3,5.75],[3,5.75],[9,5.75],[-12.2,-3],[-12.2,3],[12.2,-3],[12.2,3]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Doopsgezinde kerk Warns',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0104100000132420'],description:'Zaalkerk uit 1877 van vijf traveeën onder een zadeldak van 43,6° met opgaande topgevels, hoekpijlers, lisenen en dubbele rondboogvensters, en op de vernieuwde westgevel een vierkante toren met overstekend dekschild en koperen naaldspits; oorsprong op het midden van de BAG-contour, X-as oost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:+(E+NAP).toFixed(2),ridgeNapM:16.15,roofPitchDeg:43.6,towerPlateNapM:18.5,spireTopNapM:23.6,lengthM:22.94,widthM:10.06,bays:5,built:1877},sources:['https://commons.wikimedia.org/wiki/File:Warns,_de_doopsgezinde_kerk_in_straatzicht_IMG_2302_2018-04-18_12.30.jpg','https://commons.wikimedia.org/wiki/File:Doopsgezinde_Kerk_in_Warns_Religieus_Erfgoed,_08-11-1990,_signatuur_74144.jpg','https://commons.wikimedia.org/wiki/File:Doopsgezinde_kerk_in_Warns_-_Religieus_erfgoed,_08-11-1990,_signatuur_74145.jpg','https://commons.wikimedia.org/wiki/File:Doopsgezinde_kerk_in_Warns_-_Religieus_erfgoed,_08-11-1990,_signatuur_74146.jpg','https://commons.wikimedia.org/wiki/File:Zwart-wit_foto_van_de_Doopsgezinde_kerk_in_Warns,_1927,_ca._archiefnr_45.jpg','https://www.openstreetmap.org/way/287503775','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0104100000132420','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
