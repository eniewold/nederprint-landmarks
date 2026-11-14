import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Kerk van Tolbert (gemeente Westerkwartier), rijksmonument 23985, sinds 1977 van de Stichting Oude Groninger Kerken: rechthoekig
// koor uit het begin van de 13e eeuw, iets jongere westtoren (rond 1600 verhoogd en van een zadeldak voorzien) en een breder en
// hoger schip dat later tussen toren en koor is gebouwd. De kerk staat op het hoogste punt van het dorp op een verhoogd kerkhof.
// Stelsel: x langs de nok naar het oosten (RD 11,43° vanaf oost, uit de BAG-gevels; de nokken in het AHN lopen evenwijdig),
// y haaks naar het noorden; (0, 0) op RD 220140,26 / 576622,45, midden op de grens van toren en schip (oorsprong van het model).
// z boven NAP +5,92 (AHN-DTM bij de oostgevel en naast de toren; langs het schip 6,2..6,4, voor de westgevel van de toren 5,3..5,5).
const slug='kerk-van-tolbert',B=-.45,G=5.92,O=[220140.263,576622.447],ANG=11.43*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};

// Schip (BAG x 0 .. 16,1, y -4,68 .. 4,69): zadeldak van 53° (AHN-dwarsprofiel 1,26..1,40 per m, 3D BAG 51,7 en 53,3°),
// nok NAP +19,75 op y 0 (AHN 19,65..19,8), goot NAP +13,57 op de muren.
const K=1.32,NR=nap(19.75),NW=[-4.68,4.69];
const nave=roofed(rect(-.1,NW[0],16.0,NW[1]),[[0,K,NR],[0,-K,NR]]);
// Koor (BAG x 16,1 .. 26,83, y -4,23 .. 4,13): smaller en lager, zelfde helling, nok NAP +17,9 op y -0,05 (AHN 17,8..17,9),
// goot NAP +12,38. Rechte oostgevel.
const CY=-.05,CR=nap(17.9),CW=[-4.23,4.13],CE=26.83;
const choir=roofed(rect(15.8,CW[0],CE,CW[1]),[[0,K,CR-K*CY],[0,-K,CR+K*CY]]);
// Overstek met goot langs beide langsgevels van schip en koor: 0,25 m uit de muur, onderkant onder 45° tegen de muur.
const eave=(x0,x1,yw,s,ze)=>hull([x0,x1].flatMap(x=>[[x,yw-s*.2,ze+.2*K-.03],[x,yw+s*.25,ze-.25*K],[x,yw+s*.25,ze-.25*K-.2],[x,yw,ze-.25*K-.45],[x,yw-s*.2,ze-.25*K-.45]]));
const eaves=[eave(0,16.0,NW[0],-1,NR-K*4.68),eave(0,16.0,NW[1],1,NR-K*4.69),eave(16.0,CE,CW[0],-1,CR-K*(CY-CW[0])),eave(16.0,CE,CW[1],1,CR-K*(CW[1]-CY))];
// Steunbeer midden tegen de oostgevel van het koor (foto recht van voren, 113 px/m: 1,33 m breed), 0,9 m diep (geschat; het
// AHN ziet hem tot 1 m buiten de gevel), voorkant tot NAP +10,5 en een afzaat onder 45° tot NAP +11,4 tegen de gevel.
const buttress=hull([[CE-.1,-.72,B],[CE-.1,.52,B],[CE+.9,-.72,B],[CE+.9,.52,B],[CE+.9,-.72,nap(10.5)],[CE+.9,.52,nap(10.5)],[CE-.1,-.72,nap(11.5)],[CE-.1,.52,nap(11.5)]]);

// Toren (BAG x -5,93 .. -0,04, y -3,03 .. 3,02): muren tot de goot op NAP +30,7, zadeldak met de nok in de lengterichting van de
// kerk (AHN: nok NAP +35,7 over de hele torenlengte, hellingen 1,62..1,85 per m; 3D BAG 57,6 en 60,1°) en topgevels naar west en
// oost. De topgevels steken 0,3 m boven het dak uit en dragen elk drie pinakels (foto's: op de top en op beide voeten).
const TX=[-5.93,-.04],TW=3.03,TK=1.66,TR=nap(35.7),TE=TR-TK*TW;
const towerBody=roofed(rect(TX[0],-TW,TX[1],TW),[[0,TK,TR],[0,-TK,TR]]);
const gable=(x0,x1)=>roofed(rect(x0,-TW,x1,TW),[[0,TK,TR+.3],[0,-TK,TR+.3]]);
const pin=(x,y,z0,z1)=>union([prism(rect(x-.45,y-.45,x+.45,y+.45),z0,z1),hull([[x-.45,y-.45,z1-.01],[x+.45,y-.45,z1-.01],[x+.45,y+.45,z1-.01],[x-.45,y+.45,z1-.01],[x,y,z1+.35]])]);
const pinnacles=[TX[0]+.45,-.49].flatMap(x=>[pin(x,0,TR-1,TR+.6),pin(x,-TW+.45,TE-.4,TE+.7),pin(x,TW-.45,TE-.4,TE+.7)]);
const tower=union([towerBody,gable(TX[0],TX[0]+.5),gable(-.54,-.04),...pinnacles]);

let solid=union([nave,choir,...eaves,buttress,tower]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP; rondboog (punt onder 45°) of spitsboog (schouders
// op 1,5 r onder de top), plafond onder 45° de muur in, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{arch='round',depth=.3,out=.4}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  const sh=arch==='lancet'?1.5*r:r;
  const prof=arch==='flat'?[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]]:[[-r,z0,0],[r,z0,0],[r,z1-sh,1],[0,z1,1],[-r,z1-sh,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const S=[0,-1],N=[0,1],E=[1,0],W=[-1,0],cuts=[];
// Toren: galmgaten van 1,5 m (rondboog, foto van de zuidkant op 22 px/m: NAP +21,3 .. +24,9) aan alle vier de kanten, en de
// rondboogdeur in de westgevel (oude RCE-foto vanuit het zuidwesten), NAP +5,45 .. +8,0.
cuts.push(opening([-2.98,-TW],S,1.5,21.3,24.9,{depth:.4}),opening([-2.98,TW],N,1.5,21.3,24.9,{depth:.4}),
  opening([TX[0],0],W,1.5,21.3,24.9,{depth:.4}),opening([-.04,0],E,1.5,21.3,24.9,{depth:.4}),
  opening([TX[0],0],W,1.1,5.45,8.0,{depth:.4}));
// Schip: twee rondboogvensters per langsgevel (Wikipedia; noordgevel op de RCE-foto, 63 px/m): 1,3 m breed, NAP +8,75 .. +12,15.
for(const x of [3.0,11.3])cuts.push(opening([x,NW[0]],S,1.3,8.75,12.15,{out:.1}),opening([x,NW[1]],N,1.3,8.75,12.15,{out:.1}));
// Koor zuid: twee grote spitsboogvensters van 1,6 m, NAP +8,15 .. +11,45; koor noord: drie smalle rondboogvensters van 0,9 m
// (waarvan het middelste dichtgezet), NAP +8,6 .. +11,2.
for(const x of [19.0,23.6])cuts.push(opening([x,CW[0]],S,1.6,8.15,11.45,{arch:'lancet',out:.1}));
for(const x of [18.0,21.0,24.2])cuts.push(opening([x,CW[1]],N,.9,8.6,11.2,{out:.1}));
// Oostgevel (foto recht van voren, 113 px/m): deur van 1,0 m links van de steunbeer, twee dichtgezette rondboogvensters van
// 0,8 m naast de steunbeer (NAP +8,9 .. +11,2) en drie klimmende rondboognissen van 0,8 m in de geveltop (NAP +12,5 tot +14,5,
// +15,5 en +14,5).
cuts.push(opening([CE,-1.35],E,1.0,5.95,7.95,{arch:'flat',out:.1}));
for(const y of [-1.2,1.1])cuts.push(opening([CE,y],E,.8,8.9,11.2,{out:.1}));
for(const [y,z1] of [[-1.4,14.5],[-.05,15.5],[1.3,14.5]])cuts.push(opening([CE,y],E,.8,12.5,z1,{out:.1}));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,75..0,9 m buiten de torenflanken, de langsgevels van schip en koor en de oostgevel (AHN-DTM 5,92..6,40).
// Voor de westgevel van de toren ligt het pad 0,5 m lager (5,3..5,5); daar staan bewust geen punten, anders zakt de hele kerk weg.
const gp=[[-3,-3.8],[-3,3.8],[4,-5.5],[10,-5.5],[15,-5.5],[21,-5],[4,5.5],[10,5.5],[15,5.5],[21,5],[27.6,-2.5],[27.6,2.5]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Kerk van Tolbert',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0022100000004604'],description:'Middeleeuwse dorpskerk op een verhoogd kerkhof: westtoren met zadeldak in de lengterichting, topgevels met pinakels en galmgaten, een breder en hoger schip met rondboogvensters en een smaller, lager 13e-eeuws koor met spitsboogvensters, rechte oostgevel met steunbeer, dichtgezette vensters en drie klimmende nissen; oorsprong midden op de grens van toren en schip, X-as langs de nok naar het oosten (de toren staat naar -X, west).',realWorld:{groundNapM:G,naveRidgeNapM:19.75,naveEaveNapM:13.57,choirRidgeNapM:17.9,choirEaveNapM:12.38,towerEaveNapM:30.7,towerRidgeNapM:35.7,towerM:[5.9,6.05],naveM:[16.1,9.37],choirM:[10.7,8.36],choirBuilt:'begin 13e eeuw',towerRaised:'circa 1600',rijksmonument:23985},sources:['https://nl.wikipedia.org/wiki/Kerk_van_Tolbert','https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Tolbert)','https://www.openstreetmap.org/way/278638971','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0022100000004604','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
