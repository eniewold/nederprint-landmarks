import {union,hull,prism,rect,ring3,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Kerk van Sandfirden (Sânfurd), Sandfirden 2, rijksmonument 39812 ("eenvoudige, in 1755 herbouwde kerk met sier- en
// jaartalankers 1732 in westelijke gevel"). Wikipedia: gebouwd 1732 als vervanging van een middeleeuwse voorganger, in 1813
// verhoogd en voorzien van een houten geveltoren met ingesnoerde spits, rond 1869 aan de oostzijde verlengd met een
// driezijdige sluiting en de zuidgevel beklampt. Een bakstenen zaalkerk van vijf traveeën met lisenen aan de zuidkant, een
// ingang en vier rondboogvensters in de zuidgevel, een pannen zadeldak met een witte goot, een driezijdige oostsluiting met
// schilden, een stenen topgevel aan de westkant en daarop een vierkante houten toren met galmgaten, een kroonlijst en een
// ingesnoerde achtkante naaldspits.
// Gebouwstelsel: u langs de as naar het oosten (0,48 graden in RD, de langsgevels van BAG-pand 0683100000288484: zuid 0,47-0,53,
// noord 0,46-0,6; de nok in de 3D BAG en het AHN loopt evenwijdig), v naar het noorden, (u, v) = (0, 0) op RD 164063,30,
// 555696,30 (westgevel op u = 0, zuidgevel op v = 0,15). De oorsprong ligt halverwege de kerk op het midden tussen de
// langsgevels, op NAP +1,55: het maaiveld van het ommuurde kerkhof (AHN dtm_05m 1,5-1,7 langs de gevels, 1,4 voor de sluiting).
const slug='kerk-van-sandfirden',B=-.3,deg=0.48,rad=deg*Math.PI/180;
const P0=[164063.30,555696.30],UM=10.2,VM=3.1;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const O=[+(P0[0]+UM*Math.cos(rad)-VM*Math.sin(rad)).toFixed(2),+(P0[1]+UM*Math.sin(rad)+VM*Math.cos(rad)).toFixed(2)];
const G0=1.55,nap=z=>z-G0;
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak door de dakvoet op een gevellijn (eave, in het gevelvlak) naar een punt re op hoogte top.
const planeFromWall=([u0,v0],[u1,v1],eave,re,top,lift=0)=>{const l=Math.hypot(u1-u0,v1-v0),n=[(v1-v0)/l,-(u1-u0)/l];
  const d=n[0]*(u0-re[0])+n[1]*(v0-re[1]),s=(top-eave)/d;return [-s*n[0],-s*n[1],eave+lift+s*(n[0]*u0+n[1]*v0)]};
// Offset per wand (wand k loopt van poly[k] naar poly[k+1]).
const offsetPlan=(poly,ds)=>{const n=poly.length,lines=[];
  for(let k=0;k<n;k++){const a=poly[k],b=poly[(k+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nn=[(b[1]-a[1])/l,-(b[0]-a[0])/l];
    lines.push({p:[a[0]+nn[0]*ds[k],a[1]+nn[1]*ds[k]],d:[(b[0]-a[0])/l,(b[1]-a[1])/l]})}
  return poly.map((_,k)=>{const L1=lines[(k+n-1)%n],L2=lines[k],den=L1.d[0]*L2.d[1]-L1.d[1]*L2.d[0];
    const t=((L2.p[0]-L1.p[0])*L2.d[1]-(L2.p[1]-L1.p[1])*L2.d[0])/den;return [L1.p[0]+t*L1.d[0],L1.p[1]+t*L1.d[1]]})};

// Plattegrond uit de BAG: zuidgevel op v = 0,15 (BAG 0,15-0,16 tussen de lisenen), noordgevel op v = 6,04, westgevel op u = 0
// (BAG -0,06 tot 0,11). Oostsluiting met schuine zijden van 2,9 m onder 33,7 graden (BAG 2,3-2,4 m tussen de hoekblokjes) en
// een oostwand van 2,7 m op u = 20,4 (BAG 20,40-20,52).
const plan=[[0,.15],[18,.15],[20.4,1.75],[20.4,4.45],[18,6.04],[0,6.04]];
// Dak uit de 3D BAG (LoD2.2), bevestigd in AHN dsm_05m: nok op NAP +9,76 (3D BAG 9,68-9,76, DSM 9,6-9,8) op v = 3,55, dus
// 0,45 m ten noorden van het midden tussen de gevels (3D BAG v = 3,52-3,61, DSM-snijpunt van beide dakvlakken 3,49); de
// zuidgevel is rond 1869 beklampt. Dakvoet in het gevelvlak op NAP +5,75 (3D BAG zuid 5,50-5,68, noord 5,77-5,97): zuidvlak
// 49,7 graden (3D BAG 50,3, DSM 1,2 per m), noordvlak 58,2 graden (3D BAG 57,1, DSM 1,55 per m). De drie schilden van de
// sluiting komen samen in het eind van de nok op u = 17,9 (DSM: nok tot RD x 164081,4; 3D BAG 17,2-17,8).
const EAVE=nap(5.75),RIDGE=nap(9.76),RIDGE_C=[17.9,3.55];
const planes=[0,1,2,3,4].map(k=>planeFromWall(plan[k],plan[k+1],EAVE,RIDGE_C,RIDGE));
// Witte goot rond schip en sluiting (foto's van de zuidkant): een kraag van 45 graden van NAP +4,9 aan de muur naar 0,35 m
// overstek op 5,25, een goot tot 5,55 en het dak op de goot. Aan de westgevel geen goot.
const GB=nap(5.25),GT=nap(5.55),out=offsetPlan(plan,[.35,.35,.35,.35,.35,0]);
const body=trim(prism(plan,B,30),planes);
const cornice=union([hull([...ring3(plan,GB-.35),...ring3(out,GB)]),prism(out,GB,GT),trim(prism(out,GB,30),planes)]);
// Westgevel: stenen topgevel met een afdekking 0,25 m boven de dakvlakken (foto's van het zuidwesten), aan beide kanten van de toren.
const gable=trim(prism(rect(0,.15,.35,6.04),B,30),[planes[0],planes[4]].map(([a,b,c])=>[a,b,c+.25]));
// Lisenen uit de BAG (zuidgevel; in de noordgevel alleen die op de naad van de verlenging van 1869): 0,48-0,57 m breed, in de BAG
// 0,1 m voor de gevel, hier 0,2 m zodat ze op 1:1000 te zien zijn; tot in de kraag van de goot.
const PB=GB-.4,lis=[];
const lisene=(u0,u1,side)=>prism(rect(u0,side<0?-.05:6.04,u1,side<0?.15:6.24),B,PB);
for(const [u0,u1] of [[0,.48],[3.66,4.14],[6.94,7.43],[10.23,10.71],[13.98,14.55]])lis.push(lisene(u0,u1,-1));
lis.push(lisene(14.02,14.51,1));

// Houten geveltoren (1813) uit het AHN: vierkant van 2,6 m (DSM: RD x 164063,3-164065,85, y 555697,9-555701,1 inclusief de
// kroonlijst), voorvlak in het vlak van de westgevel, hart op v = 3,25. Ongeleed beschoten tot een kroonlijst: wand tot
// NAP +11,6, kraag van 45 graden van 11,3 naar 0,3 m overstek, lijst tot NAP +11,9 (DSM 11,7 aan de randen; ortho: 3,0 m in het vierkant).
const TC=[1.3,3.25],TH=1.3;
const sq=(h,z)=>ring3(rect(TC[0]-h,TC[1]-h,TC[0]+h,TC[1]+h),z);
const TW=nap(11.6),TCB=nap(11.3),TCT=nap(11.9);
// Ingesnoerde spits (foto's van het zuidwesten en zuiden, DSM): een vierkante voet van 2,9 m op de kroonlijst die via
// driehoekige vlakken overgaat in een achtkant met omgeschreven straal 1,35 m op NAP +12,6, en een leien naald tot NAP +18,3
// (DSM 16,4 en 16,2 op 0,4-0,5 m van het hart, 14,7 op 0,9 m; foto's: naald 1,4-1,7 keer de zichtbare toren; kruis en haan niet).
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const t=(k+.5)*Math.PI/4;return [TC[0]+r*Math.cos(t),TC[1]+r*Math.sin(t),z]});
const tower=union([
  prism(rect(TC[0]-TH,TC[1]-TH,TC[0]+TH,TC[1]+TH),nap(6),TW),
  hull([...sq(TH,TCB),...sq(TH+.3,TCB+.3)]),prism(rect(TC[0]-TH-.3,TC[1]-TH-.3,TC[0]+TH+.3,TC[1]+TH+.3),TCB+.3,TCT),
  hull([...sq(1.45,TCT-.05),...oct(1.35,nap(12.6))]),hull([...oct(1.35,nap(12.55)),[TC[0],TC[1],nap(18.3)]]),
]);

// Vensters en deuren als blinde nissen met een top van 45 graden (rondbogen benaderd). niche: breedte langs de gevel,
// diepte naar binnen vanaf 0,1 m buiten de gevel.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
const S_=[0,-1],N_=[0,1],W_=[-1,0],E_=[1,0],cuts=[],tcuts=[];
// Zuidgevel (foto's RCE 20194174, 20194177 en 20194178): vijf traveeën tussen de lisenen; in de westelijke travee de
// rondboogingang van 1,1 m tot NAP +3,7, in de andere vier een rondboogvenster van 1,1 m van NAP +2,7 tot 4,7 (verhoudingen
// tegen de goothoogte op de frontale foto). Noordgevel: vensters in dezelfde vier traveeën aangenomen (interieurfoto's tonen
// vensters aan beide kanten, de westelijke travee zit achter de orgelgalerij).
const BAYS=[2.07,5.54,8.83,12.35,16.27];
BAYS.forEach((u,k)=>{
  if(k===0)cuts.push(niche(u,.15,1.1,0,nap(3.7),S_));
  else cuts.push(niche(u,.15,1.1,nap(2.7),nap(4.7),S_),niche(u,6.04,1.1,nap(2.7),nap(4.7),N_))});
// Sluiting (foto RCE 20194174, interieur naar het oosten): een rondboogvenster in beide schuine zijden, de oostwand achter de
// preekstoel dicht.
for(const k of [1,3]){const a=plan[k],b=plan[k+1],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],l=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[(b[1]-a[1])/l,-(b[0]-a[0])/l];
  cuts.push(niche(m[0],m[1],1.1,nap(2.7),nap(4.7),n))}
// Toren (foto's RCE 20194177, 20194178, uit het noorden 2019 en vanaf de Aldegaesterbrekken 2018): per zijde één rondboogvormig
// galmgat van 0,7 m, NAP +9,9 tot 11,25.
const fx=TC[0]-TH,ex=TC[0]+TH,sy=TC[1]-TH,ny=TC[1]+TH;
tcuts.push(niche(fx,TC[1],.7,nap(9.9),nap(11.25),W_,.35),niche(ex,TC[1],.7,nap(9.9),nap(11.25),E_,.35),niche(TC[0],sy,.7,nap(9.9),nap(11.25),S_,.35),niche(TC[0],ny,.7,nap(9.9),nap(11.25),N_,.35));
const church=union([body,cornice,gable,...lis]).subtract(union(cuts));
const solid=union([church,tower.subtract(union(tcuts))]).translate([-UM,-VM,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,8 m buiten de gevels: langs beide langsgevels, voor de westgevel en voor de sluiting.
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Kerk van Sandfirden',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-8,-3.75],[-3,-3.75],[2,-3.75],[7,-3.75],[-8,3.75],[-3,3.75],[2,3.75],[7,3.75],[-11,-1.5],[-11,1.5],[11,0]],
  replacesBuildings:['NL.IMBAG.Pand.0683100000288484'],
  description:'Kerk van Sandfirden (1732, verhoogd 1813, oostwaarts verlengd circa 1869): bakstenen zaalkerk met lisenen en rondboogvensters onder een pannen zadeldak met witte goot, een driezijdige oostsluiting met schilden, een stenen topgevel aan de westkant en daarop een houten geveltoren met galmgaten, kroonlijst en ingesnoerde achtkante naaldspits; X langs de as naar het oosten, Y naar het noorden, oorsprong halverwege de kerk tussen de langsgevels op het maaiveld.',
  realWorld:{groundNapM:G0,eavesNapM:5.75,ridgeNapM:9.76,roofPitchDeg:[49.7,58.2],churchLengthM:20.4,naveWidthM:5.89,towerM:[2.6,2.6],towerCorniceNapM:11.9,spireTopNapM:18.3,rijksmonument:39812},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/39812','https://nl.wikipedia.org/wiki/Kerk_van_Sandfirden','https://reliwiki.nl/index.php/Sandfirden,_Nr_2_-_Hervormde_Kerk','https://commons.wikimedia.org/wiki/Category:Kerk,_Sandfirden','https://commons.wikimedia.org/wiki/File:Exterieur_naar_het_noord-westen_-_Sandfirden_-_20194174_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Zuid-west_zijde_-_Sandfirden_-_20194177_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Zuid-zijde_-_Sandfirden_-_20194178_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:20180817_Kerkje_Sandfirden_aan_de_Aldegaesterbrekken.jpg','https://commons.wikimedia.org/wiki/File:SANDFIRDEN_HERVORMDE_KERK.jpg','https://www.openstreetmap.org/way/293329566','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0683100000288484','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
