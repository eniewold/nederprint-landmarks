import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Gereformeerde Kerk Sellingen, Dorpsstraat 11 (gemeente Westerwolde), Reliwiki 01192: zaalkerk zonder toren uit 1911
// (BAG-bouwjaar 1915), in 2021 buiten gebruik gesteld; BAG-status "sloopvergunning verleend", maar de kerk staat nog op de
// actuele luchtfoto. Bakstenen schip onder een zadeldak van 45° met lisenen en vensters met witte lateien; de voorgevel
// aan de straat (zuidzuidoost) is later wit gepleisterd, met een drielichtvenster in de top en een plat entreeportaal met
// een crèmekleurige boeiboord. Achter het schip een dwarsvleugel onder een steil zadeldak met topgevels, aan de oostkant
// daarvoor een lessenaar en een platte aanbouw met de ingang van zaal De Hoeksteen, aan de westkant een platte aanbouw.
// Alles hoort bij BAG-pand 0048100000003891.
// Stelsel: u langs de nok van het schip naar de voorgevel (RD -76,35° vanaf oost, uit de BAG-zijgevels en de nok in het
// AHN-DSM), v haaks naar het oostnoordoosten; (u, v) = (0, 0) midden in de voorgevel van het schip op RD 273284,175 /
// 552532,315. De oorsprong van het model ligt midden in het schip op (u, v) = (-11, 0); z boven NAP +9,15 (AHN-DTM voor
// en naast de kerk 9,1..9,25, achter de kerk 8,7..8,9).
const slug='gereformeerde-kerk-sellingen',B=-1.2,G=9.15,U0=-11,V0=0,P0=[273284.175,552532.315],ANG=-76.35*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const O=[+(P0[0]+U0*axis[0]-V0*axis[1]).toFixed(3),+(P0[1]+U0*axis[1]+V0*axis[0]).toFixed(3)];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-G;

// Schip (BAG u -22,5 .. 0, v -4,94 .. 5,02): zadeldak van 45° (AHN 1,0 per m aan beide kanten), nok NAP +18,65 op v 0
// (AHN-DSM 18,5..18,9, 3D BAG 18,69), goot NAP +13,65 aan de muur.
const NU0=-22.5,NV0=-4.94,NV1=5.02,NR=nap(18.65),NS=1.0,NE=NR-NS*5;
const nave=roofed(rect(NU0,NV0,0,NV1),[[0,NS,NR],[0,-NS,NR]]);
// Dwarsvleugel achter het schip (BAG u -29,47 .. -22,5; AHN v -0,25 .. 16,44): zadeldak dwars op de as met topgevels,
// nok NAP +17,35 op u -25,71 (AHN 17,2..17,4, 3D BAG 17,35); het zuidvlak helt 1,2 per m (50°), het noordvlak 1,25 (51°)
// tot een goot van NAP +12,65 (3D BAG 48,6° en 51,8°, goot 12,6).
const XU0=-29.47,XU1=NU0,XV0=-.25,XV1=16.44,XC=-25.71,XR=nap(17.35),XSS=1.2,XSN=1.25;
const cross=roofed(rect(XU0,XV0,XU1+.05,XV1),[[-XSS,0,XR+XSS*XC],[XSN,0,XR-XSN*XC]]);
// Oostelijke aanbouw tussen schip en dwarsvleugel (BAG u -22,5 .. -15,65, v 5,02 .. 16,44): plat op NAP +11,95 (AHN
// 11,8..12,0) tot u -19,2 en daarachter een lessenaar van 0,5 per m (27°, AHN 12,0 .. 13,7) tot tegen de dwarsvleugel.
const EU=-15.65,LU=-19.2,LZ=nap(11.95),LS=.5;
const eastAnnex=prism(rect(XU1-.05,NV1-.05,EU,XV1),B,LZ);
const leanTo=roofed(rect(XU1-.05,NV1-.05,LU+.01,XV1),[[-LS,0,LZ+LS*LU]]);
// Westelijke aanbouw achter het schip (BAG u -29,47 .. -22,23, v -4,57 .. -0,25): plat, NAP +11,35 (AHN 11,1..11,6).
const westAnnex=prism(rect(XU0,-4.57,-22.23,XV0+.05),B,nap(11.35));

// Entreeportaal vóór de voorgevel (BAG u 0 .. 2,83, v -3,7 .. 3,8): baksteen tot NAP +11,4, daarop de boeiboord van NAP
// +11,4 tot +12,25 (AHN 12,2..12,3) die 0,3 m uitsteekt, met een kraag van 45° eronder.
const PU=2.83,PV0=-3.7,PV1=3.8,PI=.3;
const porch=union([prism(rect(-.1,PV0+PI,PU-PI,PV1-PI),B,nap(11.45)),
  hull([...rect(-.1,PV0+PI,PU-PI,PV1-PI).map(([x,y])=>[x,y,nap(11.1)]),...rect(-.1,PV0,PU,PV1).flatMap(([x,y])=>[[x,y,nap(11.4)],[x,y,nap(12.25)]])])]);
// Hoeklisenen van de voorgevel: 0,7 m breed, 0,25 m uit beide gevelvlakken, tot NAP +13,95 met een afdekking van 45°
// die als schouderstuk op de goot ligt (foto's).
const corner=side=>{const w=side<0?NV0:NV1,o=w+side*.25,i=w-side*.45,r=rect(-.7,Math.min(o,i),.25,Math.max(o,i)),t=rect(-.7,Math.min(w,i),0,Math.max(w,i));
  return union([prism(r,B,nap(13.95)),hull([...r.map(([x,y])=>[x,y,nap(13.95)]),...t.map(([x,y])=>[x,y,nap(14.2)])])])};
const corners=[corner(-1),corner(1)];
// Lisenen langs de zijgevels: traveeën van 3,13 m, lisenen van 0,7 m, 0,25 m uit de muur, tot NAP +12,9 en daarboven
// met een versnijding van 45° terug in de muur (foto van de oostgevel). Oost vijf traveeën tot de aanbouw, west zeven.
const BAY=3.13,lis=(u,side)=>{const w=side<0?NV0:NV1,o=w+side*.25,i=w-side*.05,lo=Math.min(o,i),hi=Math.max(o,i);
  return union([prism(rect(u-.35,lo,u+.35,hi),B,nap(12.9)),hull([...[[u-.35,o],[u+.35,o],[u-.35,i],[u+.35,i]].map(([x,y])=>[x,y,nap(12.9)]),
    ...[[u-.35,w],[u+.35,w],[u-.35,i],[u+.35,i]].map(([x,y])=>[x,y,nap(13.15)])])])};
const lisenes=[...[1,2,3,4].map(k=>lis(-k*BAY,1)),...[1,2,3,4,5,6].map(k=>lis(-k*BAY,-1))];
// Schoorsteen op het oostdakvlak bij de aanbouw (foto's): 0,9 m in het vierkant, tot NAP +15,6.
const chimney=prism(rect(-15.6,3.1,-14.7,4.0),nap(13.5),nap(15.6));

let solid=union([nave,cross,eastAnnex,leanTo,westAnnex,porch,...corners,...lisenes,chimney]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP; vensters met een rechte latei krijgen een
// bovenkant die onder 45° de muur in loopt, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,depth=.3)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const [dd,zt] of [[-.4,z1+.4],[depth,z1-depth]])for(const [s,z] of [[-r,z0],[r,z0],[r,zt],[-r,zt]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const N_=[0,1],S_=[0,-1],F_=[1,0],R_=[-1,0],cuts=[];
// Zijgevels: één venster per travee (1,2 m breed, NAP 10,85 .. 12,85, onder de witte latei).
for(let k=0;k<5;k++)cuts.push(opening([-(k+.5)*BAY,NV1],N_,1.2,10.85,12.85));
for(let k=0;k<7;k++)cuts.push(opening([-(k+.5)*BAY,NV0],S_,1.2,10.85,12.85));
// Voorgevel: drielichtvenster in de top (2,5 m breed, NAP 13,4 .. 15,5; foto recht van voren, 47 px/m).
cuts.push(opening([0,0],F_,2.5,13.4,15.5));
// Portaal: dubbele deur links van het midden (1,65 m), rechts een venster (foto recht van voren, 54 px/m).
cuts.push(opening([PU-PI,-.65],F_,1.65,9.0,11.25),opening([PU-PI,2.2],F_,1.6,10.3,11.25,.25));
// De Hoeksteen: verdiepte ingang met twee vensters en een deur onder de boeiboord van de platte aanbouw.
cuts.push(opening([EU,10.9],F_,9.6,9.2,11.3,.5));
// Dwarsvleugel: twee vensters in de oostelijke topgevel (aangenomen; geen foto).
cuts.push(opening([-24.6,XV1],N_,1.2,10.4,12.2),opening([-27.4,XV1],N_,1.2,10.4,12.2));
solid=solid.subtract(union(cuts)).translate([-U0,-V0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6..1 m buiten de voorgevel, het portaal en de zijgevels van het schip (AHN-DTM 9,1..9,25). Achter de
// kerk ligt het terrein 0,3..0,5 m lager en naast de oostelijke topgevel van de dwarsvleugel ligt een verdiept erf op NAP
// +7,9..8,0; de voet loopt daarom 1,2 m onder het modelmaaiveld door, zodat de gevel daar tot op het erf reikt.
// groundOffset -0,45: met -0,3 lag het PDOK-maaiveld binnen de muren maar 0,38 m (mediaan) boven de modelvoet, omdat het
// terrein naar achteren afloopt.
const gp=[[3.6,-3],[3.6,0],[3.6,3],[1,-5.9],[1,5.9],[-4,-5.9],[-9,-5.9],[-13,-5.9],[-4,6],[-9,6],[-13,6]].map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Gereformeerde Kerk Sellingen',origin:O,xAxis:axis,groundOffsetMetres:-.45,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0048100000003891'],description:'Zaalkerk zonder toren uit 1911 onder een zadeldak van 45° met lisenen, gepleisterde voorgevel en plat entreeportaal; daarachter een dwarsvleugel onder een steil zadeldak, een lessenaar en platte aanbouwen; oorsprong midden in het schip, X-as langs de nok naar de voorgevel (zuidzuidoost).',realWorld:{groundNapM:G,naveRidgeNapM:18.65,naveEaveNapM:13.65,crossRidgeNapM:17.35,crossEaveNapM:12.65,annexFlatNapM:11.95,westAnnexNapM:11.35,porchNapM:12.25,naveM:[22.5,9.96],crossWingM:[6.97,16.69],built:1911,bagBuilt:1915,reliwiki:'01192'},sources:['https://reliwiki.nl/index.php/Sellingen,_Dorpsstraat_11_-_Gereformeerde_Kerk_(1911_-_2021)','https://commons.wikimedia.org/wiki/File:PKN-G-K_Gereformeerde-Kerk_Sellingen.jpg','https://www.openstreetmap.org/way/286772230','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0048100000003891','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
