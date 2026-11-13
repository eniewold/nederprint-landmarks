import {union,hull,prism,rect,ring3,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Lambertuskerk (Lambertustsjerke) Menaam, Skilpaed 2 (hervormde kerk, nu PKN): grote zaalkerk met een vijfzijdig
// gesloten koor (1855) en een schip (1874) van M. en J.P. Boonstra onder één steil zadeldak dat op het koor in vijf
// schilden overgaat, een vierkante toren van drie geledingen (1866, J.I. Douma) die 3 m voor de westgevel uitspringt
// en voor de rest in het schip staat, met een omloop en een achtzijdige ingesnoerde spits, en een lagere noordvleugel
// (transeptarm en consistorie in twee lagen) onder een afgeknot schilddak. Gebouwstelsel: x langs de as naar het koor
// (4,9 graden in RD, gemeten aan de dakvlakken in het AHN; de BAG-gevels geven 5,2), y naar het noorden, oorsprong
// op de nokas halverwege het schip op maaiveld NAP +4,3 (kerkhof op de terp, AHN dtm_05m rondom 4,1-4,5).
const slug='lambertuskerk-menaam',B=-.3,deg=4.9,rad=deg*Math.PI/180;
const O=[+(173332.5-1.4*Math.sin(rad)).toFixed(2),+(581093.0+1.4*Math.cos(rad)).toFixed(2)],axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const G0=4.3,nap=z=>z-G0;
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const grow=(poly,c,f)=>poly.map(([x,y])=>[c[0]+(x-c[0])*f,c[1]+(y-c[1])*f]);
// Schip uit de BAG-contour 0083100000003936: westgevel x = -19,5, koor vanaf x = 19,35, gevels op y = +-5,2.
// Dakvlakken uit AHN dsm_05m (vlakfits over 30 m, rms 0,07-0,17 m): hellingen 1,631 en 1,665, samen 1,648
// (58,7 graden), nok op NAP +21,65 boven y = 0; goot op de gevel dus NAP +13,08, met een bakgoot van 0,3 m
// (DSM 13,0 buiten de noordgevel).
const RIDGE=nap(21.65),S=1.648,HW=5.2,EAVE=RIDGE-S*HW,XW=-19.5,XC=19.35;
const naveWalls=prism(rect(XW,-HW,XC+.4,HW),B,EAVE);
const naveRoof=trim(prism(rect(XW,-HW,XC,HW),B,30),[[0,S,RIDGE],[0,-S,RIDGE]]);
const naveCornice=hull([...ring3(rect(XW,-HW,XC,HW),EAVE-.35),...ring3(rect(XW,-HW-.3,XC,HW+.3),EAVE)]);
// Vijfzijdig koor: halve tienhoek om (19,35, 0) met straal 5,2 (BAG-hoekpunten binnen 0,15 m); het dak gaat in vijf
// schilden naar het eind van de nok (AHN: helling langs de as 1,66 per m, 3D BAG-punt op x = 18,9-19,8).
const choirPoly=[[XC-.5,-HW],...Array.from({length:6},(_,k)=>{const a=(-90+36*k)*Math.PI/180;return [XC+HW*Math.cos(a),HW*Math.sin(a)]}),[XC-.5,HW]];
const choirWalls=prism(choirPoly,B,EAVE);
const choirRoof=hull([...ring3(choirPoly,EAVE-.05),[XC-.5,0,RIDGE],[XC,0,RIDGE]]);
const choirCornice=hull([...ring3(choirPoly,EAVE-.35),...ring3(grow(choirPoly,[XC,0],(HW+.3)/HW),EAVE)]);
// Hoekpenanten van de westgevel (foto 1960 uit het noorden): 1,0 m in het vierkant, 0,4 m boven het dakvlak uit.
const corner=s=>trim(prism(rect(XW-.2,s>0?HW-.8:-HW-.2,XW+.8,s>0?HW+.2:-HW+.8),B,30),[[0,S,RIDGE+.4],[0,-S,RIDGE+.4]]);
// Toren (BAG-uitsprong x -22,4..-19,4, y -3,2..3,0; oostgevel op x = -16,2 volgens het DSM): onderste geleding met
// hoekblokken tot NAP +10,7, tweede geleding met uurwerk tot een lijst op NAP +23,5, derde geleding met galmgaten tot
// de kroonlijst; omloop op NAP +31,1 (DSM 31,2 over 6,6 m: de omloop steekt 0,5 m uit). Hoogtes van de lijsten uit de
// foto van 1960 (verhouding tot de omloop).
const TX=[-22.4,-16.2],TCx=(TX[0]+TX[1])/2,TH=3.1;
const sq=(h,z)=>ring3(rect(TCx-h,-h,TCx+h,h),z);
const band=(h0,z0,h1,z1,z2)=>union([hull([...sq(h0,z0),...sq(h1,z1)]),prism(rect(TCx-h1,-h1,TCx+h1,h1),z1,z2)]);
let tower=union([prism(rect(TCx-TH-.12,-TH-.12,TCx+TH+.12,TH+.12),B,nap(10.7)),prism(rect(TCx-TH,-TH,TCx+TH,TH),B,nap(23.6)),
  prism(rect(TCx-TH+.08,-TH+.08,TCx+TH-.08,TH-.08),B,nap(30.2)),
  band(TH,nap(10.3),TH+.35,nap(10.65),nap(10.85)),band(TH,nap(23.1),TH+.4,nap(23.5),nap(23.75)),band(TH-.08,nap(29.6),TH+.5,nap(30.2),nap(31.1))]);
// Achtzijdige ingesnoerde spits: een uitlopende voet van 5,6 m over de vlakken tot 4,6 m op NAP +32,6, dan de naald tot
// NAP +47,6 (AHN: 46,0-48,6 binnen 0,5 m van de as, 43 op 1 m, 37 op 2 m; de top met bol en haan is 48,6).
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=(k+.5)*Math.PI/4;return [TCx+r*Math.cos(a),r*Math.sin(a),z]});
const af=Math.cos(Math.PI/8);
const spire=union([hull([...oct(2.8/af,nap(31.05)),...oct(2.3/af,nap(32.6))]),hull([...oct(2.3/af,nap(32.55)),[TCx,0,nap(47.6)]])]);
// Noordvleugel (BAG x 1,0..19,2, y tot 16,05): goot op NAP +11,0 met een kroonlijst van 0,4 m (DSM 10,9-11,0 buiten
// de gevel), schilden van 45 graden (DSM: 2,2 m stijging over 2,1-2,4 m) tot een plat dak op NAP +13,25.
const WX=[1.0,19.2],WY=[4.9,16.05],WE=nap(11.0);
const wingWalls=prism(rect(WX[0],WY[0],WX[1],WY[1]),B,WE);
const wingRoof=trim(prism(rect(WX[0],WY[0],WX[1],WY[1]),B,nap(13.25)),[[0,-1,WE+WY[1]],[-1,0,WE+WX[1]],[1,0,WE-WX[0]]]);
const wingCornice=hull([...ring3(rect(WX[0],WY[0],WX[1],WY[1]),WE-.45),...ring3(rect(WX[0]-.4,WY[0],WX[1]+.4,WY[1]+.4),WE)]);
// Schoorstenen (DSM-pieken, foto's 1960 en 2015): een hoge op de noordgevel tot NAP +15,0 en een kleine bij het schip
// tot NAP +14,4.
const chimneys=[prism(rect(14.0,15.3,15.0,16.3),B,nap(15.0)),prism(rect(13.15,4.95,14.1,5.9),B,nap(14.4))];
// Vensters en deuren als blinde nissen. niche: spitse top van 45 graden; panel: rechte nis met een plafond dat onder
// 45 graden de muur in loopt (verdiepte velden van de toren). Breedte langs de lokale x, diepte langs +y, dan gedraaid.
const niche=(x,y,w,z0,z1,angle,depth=.45)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);return hull(p).rotate([0,0,angle]).translate([x,y,0])};
const panel=(x,y,w,z0,z1,angle,depth=.55)=>{const r=w/2,p=[];for(const [a,d,b] of [[-r,0,z0],[r,0,z0],[-r,0,z1],[r,0,z1],[-r,depth,z0],[r,depth,z0],[-r,depth,z1-depth],[r,depth,z1-depth]])p.push([a,d,b]);return hull(p).rotate([0,0,angle]).translate([x,y,0])};
const disc=(x,y,d,zc,angle,depth=.45)=>{const p=[];for(let k=0;k<8;k++){const t=(k+.5)*Math.PI/4;for(const e of [0,depth])p.push([d/2*Math.cos(t),e,zc+d/2*Math.sin(t)])}return hull(p).rotate([0,0,angle]).translate([x,y,0])};
// Schip: negen traveeën van 4,32 m; zuidgevel negen rondboogvensters van 2,0 m van 2,0 tot 7,2 m boven het maaiveld
// (foto 2023 uit het zuidoosten), in de westelijke travee een deur onder een korter venster. Noordgevel tot de vleugel
// (foto 1960): venster bij de toren, deur met een blinde boog erboven, drie blinde bogen.
const bay=i=>XW+4.32*(i+.5),naveCuts=[];
for(let i=0;i<9;i++)naveCuts.push(i===0?niche(bay(i),-HW-.1,2.0,nap(8.0),nap(11.5),0):niche(bay(i),-HW-.1,2.0,nap(6.3),nap(11.5),0));
naveCuts.push(niche(bay(0),-HW-.1,1.4,nap(4.3),nap(7.1),0));
for(let i=0;i<5;i++)naveCuts.push(niche(bay(i)-(i===4?.35:0),HW+.1,i===4?1.6:2.0,nap(i===1?8.0:6.3),nap(11.5),180));
naveCuts.push(niche(bay(1),HW+.1,1.5,nap(4.3),nap(7.1),180));
// Koor: in elk van de vijf vlakken een blinde rondboog van 2,0 m van 1,6 tot 7,6 m boven het maaiveld (foto's).
const choirCuts=[];for(let k=0;k<5;k++){const a=-72+36*k,t=a*Math.PI/180,ap=HW*Math.cos(Math.PI/10)+.1;choirCuts.push(niche(XC+ap*Math.cos(t),ap*Math.sin(t),2.0,nap(5.9),nap(11.9),a+90))}
// Toren: verdiepte velden in de tweede en derde geleding op de drie vrije zijden (de oostzijde ligt tot boven de nok
// achter het schip), rond uurwerk op NAP +20,0, gekoppelde galmgaten als één nis van 2,2 m op alle vier zijden, in
// de westzijde een deur en een hoog venster.
const towerCuts=[];
const faces=[[TX[0]-.25,0,-90,'w'],[TCx,-TH-.25,0,'s'],[TCx,TH+.25,180,'n'],[TX[1]+.25,0,90,'e']];
for(const [x,y,a,f] of faces){
  if(f!=='e'){towerCuts.push(panel(x,y,4.2,nap(11.4),nap(22.6),a),disc(x,y,1.4,nap(20.0),a,.85))}
  towerCuts.push(panel(x,y,4.2,nap(24.2),nap(29.3),a),niche(x,y,2.2,nap(24.7),nap(28.7),a,.85));
}
towerCuts.push(niche(TX[0]-.25,0,1.6,nap(4.3),nap(7.3),-90,.65),niche(TX[0]-.25,0,1.0,nap(12.6),nap(17.2),-90,.85));
// Noordvleugel: oostgevel boven drie rondboogvensters, onder een deur en twee vensters (foto RCE); noordgevel vier
// hoge rondboogvensters (foto 2015 uit het noordoosten); westgevel gelijk aan de noordgevel aangenomen.
const wingCuts=[];
for(const y of [7.6,10.6,13.6])wingCuts.push(niche(WX[1]+.1,y,1.5,nap(7.9),nap(10.4),90));
wingCuts.push(niche(WX[1]+.1,7.6,1.4,nap(4.3),nap(6.9),90),niche(WX[1]+.1,10.6,1.3,nap(5.0),nap(7.0),90),niche(WX[1]+.1,13.6,1.3,nap(5.0),nap(7.0),90));
for(const x of [3.3,7.8,12.3,16.8])wingCuts.push(niche(x,WY[1]+.1,1.5,nap(5.8),nap(10.3),180));
for(const y of [7.9,10.9,13.9])wingCuts.push(niche(WX[0]-.1,y,1.5,nap(5.8),nap(10.3),-90));
const nave=union([naveWalls,naveRoof,naveCornice]).subtract(union(naveCuts));
const choir=union([choirWalls,choirRoof,choirCornice]).subtract(union(choirCuts));
tower=tower.subtract(union(towerCuts));
const wing=union([wingWalls,wingRoof,wingCornice]).subtract(union(wingCuts));
const solid=union([nave,choir,corner(-HW),corner(HW),tower,spire,wing,...chimneys]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,5-1 m buiten de gevels (AHN dtm_05m 4,1-4,5): zuid, noord, vleugel, koor en toren.
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Lambertuskerk Menaam',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-15,-6],[0,-6],[15,-6],[-15,6],[-6,6],[5,16.8],[16,16.8],[20,10],[25.2,0],[-23.2,0],[0.2,12]],
  replacesBuildings:['NL.IMBAG.Pand.0083100000003936'],
  description:'Zaalkerk met vijfzijdig gesloten koor onder één steil zadeldak met schilden, toren van drie geledingen met omloop en achtzijdige ingesnoerde spits, en noordvleugel onder een afgeknot schilddak; vensters en velden als nissen; X langs de as naar het koor, Y naar het noorden, oorsprong op de nokas halverwege het schip op maaiveld.',
  realWorld:{groundNapM:G0,ridgeNapM:21.65,eavesNapM:13.08,roofPitchDeg:58.7,towerGalleryNapM:31.1,spireTopNapM:47.6,ahnTopNapM:48.6,towerM:6.2,naveM:[38.85,10.4],wingEavesNapM:11.0,wingTopNapM:13.25,builtYear:{choir:1855,tower:1866,nave:1874}},
  sources:['https://dbnl.org/tekst/sten009monu06_01/sten009monu06_01_0109.php','https://commons.wikimedia.org/wiki/Category:Hervormde_kerk,_Menaam','https://commons.wikimedia.org/wiki/File:2023_Lambertustsjerke_(Menaam).jpg','https://commons.wikimedia.org/wiki/File:Exterieur_-_Menaldum_-_20152991_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Lambertustsjerke,_Menaam.jpg','https://commons.wikimedia.org/wiki/File:Menaam,_de_Menamer_toer.jpg','https://commons.wikimedia.org/wiki/File:Toren,_aanzicht_-_Menaldum_-_20152992_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Consistoriekamer_-_Menaldum_-_20152993_-_RCE.jpg','https://www.openstreetmap.org/way/302104239','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0083100000003936','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
