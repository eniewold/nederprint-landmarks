import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Eenbeukige 13e-eeuwse kerk op de terp van Húns, gepleisterd, met een vijfzijdig (halfrond)
// gesloten koor onder een veelhoekig schilddak en een houten geveltoren (18e eeuw) met
// ingesnoerde achtkante spits op een uitgemetselde westgevel.
// Stelsel: u oost langs de nok, v noord, z boven het terpmaaiveld rond de muren (NAP +3,0 m, AHN-DTM).
const slug='nicolaestsjerke-huns',B=-.3,O=[173697.5,574846.0],axis=[1,0],GROUND=3.0;
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Voetafdruk uit de BAG (pand 0140100000167070), vereenvoudigd tot de muurlijnen; koor in vijf zijden.
const SW=[-9.26,-4.39],SE=[6.26,-4.39],NE=[6.6,4.41],NW=[-9.55,4.09];
const apse=[SE,[8.3,-3.53],[10.07,-1.21],[10.12,1.17],[8.76,3.53],NE];
const plan=[SW,...apse,NW,[-9.38,1.56],[-9.43,-1.9]];
// Dakvlakken van het schip uit het AHN-DSM (rms 0,04–0,10 m): zuid stijgt 1,267, noord 1,308 per m,
// nok op v=+0,18 op NAP +14,63; goot zuid NAP +8,82, noord NAP +9,2.
const naveS=[0,1.267,14.40-GROUND],naveN=[0,-1.308,14.86-GROUND];
// Koordak: elk vlak stijgt vanaf een goot op NAP +8,9 met dezelfde helling naar binnen.
const S=1.29,EAVE=8.9-GROUND;
const hip=([px,py],[qx,qy])=>{const l=Math.hypot(qx-px,qy-py),nx=(qy-py)/l,ny=-(qx-px)/l;return [-S*nx,-S*ny,EAVE+S*(nx*px+ny*py)]};
const apsePlanes=apse.slice(0,-1).map((p,i)=>hip(p,apse[i+1]));
const body=roofed(plan,[naveS,naveN,...apsePlanes]);
// Geveltoren: uitgemetselde westgevel (0,55 m voor de gevel, 3,45 m breed) die de houten torenkast
// draagt; kast 3,45 x 3,45 m tot NAP +15,8, kroonlijst 0,25 m onder 45 graden, ingesnoerde spits:
// een lage rok tot een achthoek op NAP +17,2 en daarboven de steile achtkante naald tot NAP +22,0.
const TU0=-9.93,TU1=-6.48,TV0=-1.9,TV1=1.54,TC=[(TU0+TU1)/2,(TV0+TV1)/2],TOP=15.8-GROUND;
const front=prism(rect(TU0,TV0,-9.3,TV1),B,9.0);
const box=prism(rect(TU0,TV0,TU1,TV1),8.8,TOP-.25);
const sq=(h,z)=>[[TC[0]-h,TC[1]-h,z],[TC[0]+h,TC[1]-h,z],[TC[0]+h,TC[1]+h,z],[TC[0]-h,TC[1]+h,z]];
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4;return [TC[0]+r*Math.cos(a),TC[1]+r*Math.sin(a),z]});
const H=(TU1-TU0)/2;
const cornice=hull([...sq(H,TOP-.25),...sq(H+.25,TOP),...sq(H+.25,TOP+.2)]);
const skirt=hull([...sq(H+.25,TOP+.2),...oct(1.3,17.2-GROUND)]);
const needle=hull([...oct(1.3,17.2-GROUND),[TC[0],TC[1],22.0-GROUND]]);
let solid=union([body,front,box,cornice,skirt,needle]);
// Blinde nissen met een spitse kop (≥ 50 graden): langs de muurlijn p→q op afstand s, breedte w, z0–z1, diepte d.
const niche=(p,q,s,w,z0,z1,d=.4)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),t=[(q[0]-p[0])/l,(q[1]-p[1])/l],n=[-t[1],t[0]],r=w/2,pts=[];
  for(const [a,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])for(const dd of [-.1,d]){const x=p[0]+t[0]*(s+a)+n[0]*dd,y=p[1]+t[1]*(s+a)+n[1]*dd;pts.push([x,y,z])}
  return hull(pts)};
const cuts=[];
// Zuidgevel (foto's): deur bij de westhoek, klein venster erboven, twee smallere en twee grote spitsboogvensters.
cuts.push(niche(SW,SE,1.7,1.2,0,2.6),niche(SW,SE,1.7,.8,3.4,4.8));
for(const u of [-5.3,-2.7])cuts.push(niche(SW,SE,u-SW[0],1.1,2.0,4.7));
for(const u of [0.7,4.6])cuts.push(niche(SW,SE,u-SW[0],1.4,1.6,5.0));
// Koor: venster in de zuidoostelijke schuine zijde, blinde oostzijde.
cuts.push(niche(apse[1],apse[2],1.45,1.2,1.8,4.9));
// Noordgevel (geschat, geen foto): drie kleinere spitsboogvensters.
const northLen=Math.hypot(NE[0]-NW[0],NE[1]-NW[1]);
for(const u of [-4.5,-0.5,3.5])cuts.push(niche(NE,NW,(NE[0]-u)/(NE[0]-NW[0])*northLen,1.0,2.2,4.7));
// Westgevel: venster in de uitgemetselde gevel; galmgaten in de west-, zuid- en noordzijde van de
// torenkast (de oostzijde staat tot boven de nok in het dak).
const fA=[TU0,TV0],fB=[TU0,TV1];
cuts.push(niche(fB,fA,(TV1-TV0)/2,.9,4.0,6.0));
const kast=[[TU0,TV1],[TU0,TV0],[TU1,TV0],[TU1,TV1]];
for(let i=0;i<3;i++)cuts.push(niche(kast[i],kast[(i+1)%4],H,.8,TOP-2.0,TOP-.6,.3));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Nicolaestsjerke Húns',origin:O,xAxis:axis,groundOffsetMetres:-.3,replacesBuildings:['NL.IMBAG.Pand.0140100000167070'],description:'Gepleisterde eenbeukige terpkerk (13e eeuw) met vijfzijdig gesloten koor onder een veelhoekig schilddak en een houten geveltoren met ingesnoerde achtkante spits; oorsprong midden in het schip, x langs de nok naar het oosten.',realWorld:{groundNapM:GROUND,eaveSouthNapM:8.82,eaveNorthNapM:9.2,naveRidgeNapM:14.63,roofSlope:[1.267,1.308],towerCorniceNapM:15.8,spireWaistNapM:17.2,spireTipNapM:22.0,lengthM:19.4,widthM:8.8,towerM:[3.45,3.45]},sources:['https://nl.wikipedia.org/wiki/Nicolaaskerk_(Huins)','https://commons.wikimedia.org/wiki/Category:Nicolaaskerk_(H%C3%BAns)','https://www.openstreetmap.org/way/522783201','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0140100000167070','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
