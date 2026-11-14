import {union,hull,prism,rect,dome,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Maartenkerk (Hervormde kerk) in Gendringen, Kerkplein, rijksmonument 16063. Na de brand van 1830 in 1835 herbouwd als
// lichte, gepleisterde zaalkerk in de trant van Schinkel: een rechthoekig schip onder een zadeldak met een kroonlijst rondom,
// een fronton op de oostgevel en lisenen langs de lange gevels, met groepen van drie rechthoekige vensters tussen pilasters
// (smal-breed-smal) boven een gesloten onderzone. De vierkante toren (15e-eeuwse kern, in 1879 verhoogd) staat in de westgevel,
// met hoeklisenen, een rondboogdeur en een oculus, boven het dak twee hoge rondboognissen en drie galmgaten per zijde, een
// kroonlijst met een fronton op elke zijde (wijzerplaten), vazen met bollen op de hoeken en een hoge achtkante naaldspits.
// Tegen de oostgevel een lage aanbouw met plat dak. Eén BAG-pand (1509100000184621, bouwjaar 1900 als administratieve waarde)
// voor toren, schip en aanbouw (Rijksmonumentenregister; Wikipedia; foto's Commons 2010-2024 en RCE 20077154, 20359556).
// Gebouwstelsel: u langs de as naar het oosten (5,37 graden in RD: BAG-langsgevels 5,37 en 5,40 graden, de AHN-nok evenwijdig),
// v 90 graden linksom (naar het noorden); (u, v) = (0, 0) op de zuidwesthoek van het BAG-pand, RD 223175,18 / 431974,37. De
// oorsprong van het model ligt op (u, v) = (12,95, 8,75), midden in het schip op de nok. Alle hoogtes in NAP; het maaiveld ligt
// op NAP +17,6 tot +17,8 langs de west-, zuid- en noordgevel en zakt naar +17,3 bij de oostgevel en +17,2 achter de aanbouw
// (AHN dtm_05m; 3D BAG +17,2); het model staat op NAP +17,6.
const slug='st-maartenkerk-gendringen',deg=5.37,rad=deg*Math.PI/180,G0=17.6,B=G0-.3,U0=12.95,V0=8.75;
const C0=[223175.18,431974.37],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden. keep: houdt n·p >= d (voor 45-gradenkraagjes).
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const keep=(s,list)=>{for(const [n,d] of list){const l=Math.hypot(...n);s=s.trimByPlane(n.map(c=>c/l),d/l)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];

// Schip (BAG: u = 0 tot 25,89; v = 0,1 tot 17,4: de BAG geeft 0 tot 17,28, de AHN-goten met 0,35 m overstek liggen op -0,25
// en 17,75 en de nok op v = 8,75): zadeldak met de goten op NAP +27,25 en helling 0,66 (33 graden; AHN-vlakken 0,63-0,70),
// nok op NAP +32,96 (AHN 32,9-33,0). Rondom een kroonlijst van 0,35 m met een onderkant van 45 graden vanaf 0,7 m onder de
// goot; op de oostgevel loopt hij door als horizontale lijst en springt het geveldriehoek 0,35 m vooruit als fronton.
const NU=25.89,NV0=.1,NV1=17.4,NC=(NV0+NV1)/2,NE=27.25,NK=.66,NR=+(NE+NK*(NV1-NV0)/2).toFixed(2),CO=.35,CD=.7;
const roof=[[0,NK,NE-NK*NV0],[0,-NK,NE+NK*NV1]];
const chS=[[0,1,1],NE-CD+NV0],chN=[[0,-1,1],NE-CD-NV1],chE=[[-1,0,1],NE-CD-NU],chW=[[1,0,1],NE-CD];
const nave=trim(prism(rect(0,NV0,NU,NV1),B,NR+1),roof);
const eaves=keep(trim(prism(rect(.5,NV0-CO,NU+CO,NV1+CO),NE-CD,NR+1),roof),[chS,chN,chE]);

// Toren (AHN: kroonlijst van u = -0,5 tot 7,9 en v = 4,75 tot 13,25; de spits staat op u = 3,4, v = 8,9): schacht 7,7 bij
// 7,5 m, de westzijde 0,2 m voor de gevel van de vleugels. Hoeklisenen van 1,0 m; daartussen een paneel dat 0,3 m terugligt.
// Kroonlijst op NAP +41,2 (AHN 41,2-41,4) met 0,4 m uitsprong onder 45 graden; daarboven op elke zijde een fronton (een
// kruisdak met helling 0,39, top NAP +42,85; AHN 42,6-42,8). Op de vier hoeken een sokkel met een bol tot NAP +43,3 (foto).
// Achtkante naaldspits: voet 4,8 m over de vlakken, op NAP +43,8 ingesnoerd tot 4,0 m (foto PM18-01), top NAP +60,7 (AHN).
const TU0=-.2,TU1=7.5,TV0=5.0,TV1=12.5,TUC=(TU0+TU1)/2,TVC=(TV0+TV1)/2,TC=41.2,TO=.4,TS=.39,LIS=1.0,REC=.3;
const tRect=rect(TU0,TV0,TU1,TV1),tTop=rect(TU0-TO,TV0-TO,TU1+TO,TV1+TO);
const crossRoof=union([
  trim(prism(tTop,TC-.1,TC+3),[[0,TS,TC-TS*(TV0-TO)],[0,-TS,TC+TS*(TV1+TO)]]),
  trim(prism(tTop,TC-.1,TC+3),[[TS,0,TC-TS*(TU0-TO)],[-TS,0,TC+TS*(TU1+TO)]])]);
const TR=+(TC+TS*(TU1-TU0+2*TO)/2).toFixed(2);
const oct=(r,z)=>at(circle([TUC,TVC],r/Math.cos(Math.PI/8),8,Math.PI/8),z);
const SP0=TC+.2,SPK=43.8,SPT=60.7;
const spire=union([hull([...oct(2.4,SP0),...oct(2.0,SPK)]),hull([...oct(2.0,SPK-.01),[TUC,TVC,SPT]])]);
const corners=[[TU0-TO+.45,TV0-TO+.45],[TU1+TO-.45,TV0-TO+.45],[TU1+TO-.45,TV1+TO-.45],[TU0-TO+.45,TV1+TO-.45]];
const balls=union(corners.flatMap(([u,v])=>[prism(rect(u-.45,v-.45,u+.45,v+.45),TC-.2,42.5),
  dome([u,v],[[.4,42.45],[.5,42.55],[.5,42.8],[.38,43.05],[.2,43.22],[0,43.3]],16)]));

// Blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel verlaagd als de nis diep is,
// zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const square=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1],[-r,z1]]};
const disc=(r,zc)=>Array.from({length:12},(_,k)=>[r*Math.cos(k*Math.PI/6),zc+r*Math.sin(k*Math.PI/6)]);
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
// Lisene of pilaster op de muurlijn (u, v) met normaal n: breedte w, diepte d, van z0 tot z1; met bevel=true begint de
// voorkant d hoger (onderkant onder 45 graden), voor pilasters die boven het maaiveld beginnen.
const pilaster=([u,v],n,w,z0,z1,{d=.3,bevel=true}={})=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [e,za] of [[-.1,z0],[d,bevel?z0+d:z0]])for(const z of [za,z1])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z]);return hull(p)};

// Torenschacht met de teruggelegde panelen en de nissen. Westzijde: rondboogdeur van 1,6 m (q45), oculus van 1,5 m op 6 m
// boven het maaiveld (q44), boven de kroonlijst van het schip twee hoge rondboognissen; noord-, zuid- en oostzijde: twee
// rondboognissen van 1,3 m boven het dak tot NAP +37,7; op alle zijden drie galmgaten van 0,8 m (NAP +38,3 tot +39,9).
const tFace={W:[[TU0,TVC],W],E:[[TU1,TVC],E],S:[[TUC,TV0],S],N:[[TUC,TV1],N]};
const tCuts=[];
for(const [f,[[u,v],n]] of Object.entries(tFace)){
  const z0=f==='W'?G0+.6:30.0,len=f==='W'||f==='E'?TV1-TV0:TU1-TU0;
  tCuts.push(niche([u,v],n,square(len-2*LIS,z0,TC-.95),REC));
  const a=unit(n),t=[-a[1],a[0]],[pu,pv]=[u-a[0]*REC,v-a[1]*REC];
  for(const s of [-1.25,1.25])tCuts.push(niche([pu+t[0]*s,pv+t[1]*s],n,round(1.3,f==='W'?NE+.75:30.0,37.7)));
  for(const s of [-1.2,0,1.2])tCuts.push(niche([pu+t[0]*s,pv+t[1]*s],n,square(.8,38.3,39.9)));
}
const wCuts=[niche([TU0,TVC],W,square(TV1-TV0-2*LIS,G0+.6,TC-.95),REC),niche([TU0+REC,TVC],W,round(1.6,G0+.15,G0+3.6)),niche([TU0+REC,TVC],W,disc(.75,G0+6.0))];
tCuts.push(...wCuts.slice(1));
const tower=union([
  prism(tRect,B,TC-.5).subtract(union(tCuts)),
  hull([...at(tRect,TC-1.0),...at(tTop,TC-.6),...at(tTop,TC)]),
  crossRoof,spire,balls]);

// Westgevel: de vleugels naast de toren dragen de kroonlijst en het halve fronton (0,35 m vooruit), en de horizontale lijst
// loopt over de torenvoorkant door (foto's q25, q44, RCE 20359556).
const westEaves=union([
  keep(trim(prism(rect(-CO,NV0-CO,.6,TV0+.01),NE-CD,NR+1),roof),[chS,chW]),
  keep(trim(prism(rect(-CO,TV1-.01,.6,NV1+CO),NE-CD,NR+1),roof),[chN,chW]),
  hull([...[TV0,TV1].flatMap(v=>[[TU0+.6,v,NE-1.3],[TU0+.6,v,NE],[TU0-CO,v,NE-CO],[TU0-CO,v,NE]])])]);

// Aanbouw tegen de oostgevel (BAG u tot 27,84, v = 3,86 tot 7,82; AHN v = 4,4 tot 8,3, plat dak op NAP +21,0).
const annex=prism(rect(NU-.1,4.4,27.9,8.3),B,21.0);

// Lisenen en pilasters. Hoeklisenen van 1,2 m van de voet tot onder de kroonlijst op alle hoeken van het schip; langs de
// lange gevels per venstergroep pilasters van 0,85 m vanaf de lijst op 3,7 m boven het maaiveld (foto PM18-01, q20, q34).
// Groepen (van west naar oost): blinde travee op u = 2,7, twee groepen van drie vensters (0,7 / 1,4 / 0,7 m tussen pilasters van 0,8 m) op u = 8,6
// en 15,8, en een enkel venster van 1,8 m op u = 21,5. Onder de westelijke groep op beide zijden een deur tussen twee
// pilasters met een hoofdgestel (q34, q35, q47).
const ZB=G0+3.7,ZT=NE-CO,ZW0=G0+3.95,ZW1=G0+8.4;
const pil=[],cuts=[];
const sideAt=(u,side)=>side<0?[[u,NV0],S]:[[u,NV1],N];
for(const side of [-1,1]){
  for(const [u0,n] of [[.6,null],[NU-.6,null]])pil.push(pilaster(...sideAt(u0,side),1.2,B,ZT,{bevel:false}));
  for(const c of [8.6,15.8]){for(const o of [-2.6,-1.1,1.1,2.6])pil.push(pilaster(...sideAt(c+o,side),.8,ZB,ZT));
    cuts.push(niche(...sideAt(c,side),square(1.4,ZW0,ZW1),.3));for(const o of [-1.85,1.85])cuts.push(niche(...sideAt(c+o,side),square(.7,ZW0,ZW1),.3))}
  for(const o of [-1.35,1.35])pil.push(pilaster(...sideAt(21.5+o,side),.85,ZB,ZT),pilaster(...sideAt(2.7+o,side),.85,ZB,ZT));
  cuts.push(niche(...sideAt(21.5,side),square(1.8,ZW0,ZW1),.3),niche(...sideAt(2.7,side),square(1.6,ZW0,ZW1),.3));
  // Deurportaal: pilasters van de voet tot de lijst, hoofdgestel van 0,5 m, deur van 1,8 m.
  for(const o of [-1.5,1.5])pil.push(pilaster(...sideAt(8.6+o,side),.9,B,ZB,{bevel:false}));
  pil.push(pilaster(...sideAt(8.6,side),3.9,ZB-.6,ZB,{d:.35}));
  cuts.push(niche(...sideAt(8.6,side),square(1.8,G0+.15,G0+3.0),.35));
}
// Westgevel: hoeklisenen op de buitenhoeken, per vleugel een venster onder en boven (q25, RCE 20359556).
for(const v of [NV0+.6,NV1-.6])pil.push(pilaster([0,v],W,1.2,B,ZT,{bevel:false}));
for(const v of [3.15,14.35])cuts.push(niche([0,v],W,square(1.2,G0+1.2,G0+3.2),.3),niche([0,v],W,square(1.2,G0+4.6,G0+7.4),.3));
// Oostgevel: hoeklisenen, twee vensters tussen pilasters naast de aanbouw en een venster in het timpaan van het fronton.
for(const v of [NV0+.6,NV1-.6])pil.push(pilaster([NU,v],E,1.2,B,ZT,{bevel:false}));
for(const s of [-4.4,4.4]){for(const o of [-1.15,1.15])pil.push(pilaster([NU,NC+s+o],E,.85,ZB,ZT));cuts.push(niche([NU,NC+s],E,square(1.4,ZW0,ZW1),.3))}
cuts.push(niche([NU+CO,NC],E,square(.9,NE+.9,NE+2.4),.3),niche([27.9,6.35],E,square(1.0,B+.35,G0+2.2),.3));

const solid=union([nave.subtract(union(wCuts)),eaves,westEaves,annex,union(pil)]).subtract(union(cuts)).add(tower).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,9 m buiten de gevels (modelcoördinaten): langs de zuid- en noordgevel en voor de westgevel. De oostkant
// ligt 0,3-0,5 m lager (AHN 17,2-17,3); daar staan geen punten, zodat het model niet naar de achterkant zakt.
const gp=[[2,-.7],[8,-.7],[14,-.7],[20,-.7],[2,18.2],[8,18.2],[14,18.2],[20,18.2],[-1.1,2.5],[-1.1,15]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'St. Maartenkerk Gendringen',origin:O,xAxis:axis,groundOffsetMetres:-.4,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1509100000184621'],
  description:'Sint-Maartenkerk (Hervormde kerk) in Gendringen: gepleisterde zaalkerk van 1835 onder een zadeldak met kroonlijst, fronton op de oostgevel, hoeklisenen en groepen van drie vensters tussen pilasters als nissen, twee deurportalen en een lage aanbouw, met de vierkante toren in de westgevel (hoeklisenen, rondboogdeur, oculus, rondboognissen, galmgaten, frontons, hoekbollen) en een achtkante naaldspits; oorsprong midden in het schip, x-as langs de nok naar het oosten.',
  realWorld:{groundNapM:G0,naveEavesNapM:NE,naveRidgeNapM:NR,naveRoofPitchDeg:33,naveM:[NU,+(NV1-NV0).toFixed(2)],towerM:[+(TU1-TU0).toFixed(2),+(TV1-TV0).toFixed(2)],towerCorniceNapM:TC,towerPedimentTopNapM:TR,spireTopNapM:SPT,spireFlatsM:[4.8,4.0],churchBuilt:1835,towerRaised:1879},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/16063','https://nl.wikipedia.org/wiki/Sint-Maartenkerk_(Gendringen)','https://www.wikidata.org/wiki/Q16964528','https://www.openstreetmap.org/way/270932539','https://commons.wikimedia.org/wiki/Category:St._Maartenskerk,_Gendringen','https://commons.wikimedia.org/wiki/File:St._Maartenskerk_Gendringen_PM18-01.jpg','https://commons.wikimedia.org/wiki/File:2024-07-25_Sint_Maartenskerk_Gendringen_02.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_zuidwestgevel_met_kerktoren_-_Gendringen_-_20359556_-_RCE.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1509100000184621','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
