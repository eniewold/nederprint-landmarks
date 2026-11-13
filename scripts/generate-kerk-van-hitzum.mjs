import {union,hull,prism,rect,writeLandmark,scale,Manifold,CrossSection,ccw} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Kerk van Hitzum: zaalkerk van M. Hofstra (1883) met driezijdige sluiting onder schilddak, vlakopgaande
// toren (1819, beklampt 1951) met ingesnoerde achtkante spits en een consistorie in lessenaarsvorm ten
// zuiden van de toren. Gebouwstelsel: u langs de nok naar het oosten, v naar het noorden, z boven maaiveld
// (NAP +2,75 m). Contour uit de BAG, dakvlakken uit de 3D BAG (LoD2.2) en het AHN-DSM, spits uit AHN en foto's.
const slug='kerk-van-hitzum',B=-.3,G=2.75,O=[163831,575488.5],axis=[0.98111,-0.19343];
const RIDGE=13.38-G,EAVE=8.89-G,SLOPE=.955,EAST=1.06,DIAG=1;
const TOWER=[-10.25,-2.19,-5.6,2.36],TOP=15.7-G,APEX=25-G,TC=[(TOWER[0]+TOWER[2])/2,(TOWER[1]+TOWER[3])/2];
const roofed=(solid,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);solid=solid.trimByPlane([a/n,b/n,-1/n],-c/n)}return solid};
const offsetPrism=(pts,d,z0,z1)=>Manifold.extrude(new CrossSection([ccw(pts)]).offset(d,'Miter'),z1-z0).translate([0,0,z0]);
// Muurvlak van de sluiting: z = EAVE + s * (afstand binnenwaarts van de muurlijn p0-p1).
const wallPlane=([x0,y0],[x1,y1],s)=>{const L=Math.hypot(x1-x0,y1-y0),nx=(y1-y0)/L,ny=-(x1-x0)/L;return [-s*nx,-s*ny,EAVE+s*(nx*x0+ny*y0)]};
// Schip met noordelijke uitbouw naast de toren en driezijdige oostsluiting (BAG-contour, symmetrisch gemaakt).
const NE=[8.36,4.7],NE2=[11.05,2.0],SE=[8.36,-4.69],SE2=[11.05,-2.0];
const nave=[[-5.7,-4.69],SE,SE2,NE2,NE,[-8.1,4.7],[-8.1,2.2],[-5.7,2.2]];
const roofPlanes=[[0,-SLOPE,RIDGE],[0,SLOPE,RIDGE],[-EAST,0,EAVE+EAST*11.05],wallPlane(NE2,NE,DIAG),wallPlane(SE,SE2,DIAG)];
// Witte kroonlijst rond goten en sluiting: schuine kraag van 45° (0,4 m) met boeiboord tot het dakvlak.
const convex=[[-8.1,-4.69],SE,SE2,NE2,NE,[-8.1,4.7]];
const kraag=hull([...convex.map(([x,y])=>[x,y,EAVE-1.1]),...offsetVerts(convex,.4,EAVE-.7)]);
function offsetVerts(pts,d,z){return new CrossSection([ccw(pts)]).offset(d,'Miter').toPolygons()[0].map(([x,y])=>[x,y,z])}
const clip=union([prism(rect(-5.7,-6,12,6),B,30),prism(rect(-8.1,2.2,-5.7,6),B,30)]);
let body=union([prism(nave,B,30),union([kraag,offsetPrism(convex,.4,EAVE-.7,30)]).intersect(clip)]);
body=roofed(body,roofPlanes);
// Lisenen tussen de vensters van de lange muren (0,9 m breed, 0,3 m voor de gevel, tot onder de kraag).
const lisenen=[];for(const u of [-5.25,-.9,3.45,7.8])lisenen.push(prism(rect(u-.45,-4.99,u+.45,-4.69),B,EAVE-.8));
for(const u of [-7.65,-3.83,0,3.83,7.8])lisenen.push(prism(rect(u-.45,4.7,u+.45,5),B,EAVE-.8));
// Blinde nis met spitse top (≥ 50°): w breed, van z0 tot z1, depth diep, buitennormaal onder hoek deg.
const niche=(u,v,deg,w,z0,z1,depth=.35)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])for(const d of [-depth,.4])p.push([a,d,b]);return hull(p).rotate([0,0,deg-90]).translate([u,v,0])};
const cuts=[];
for(const u of [-3.07,1.27,5.62])cuts.push(niche(u,-4.69,-90,1.4,1.2,4.7));
for(const u of [-5.74,-1.92,1.92,5.74])cuts.push(niche(u,4.7,90,1.4,1.2,4.7));
const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
cuts.push(niche(...mid(NE,NE2),45,1.9,1.2,4.9),niche(...mid(SE2,SE),-45,1.9,1.2,4.9));
body=union([body,...lisenen]).subtract(union(cuts));
// Consistorie: lessenaarsdak van NAP +9,24 tegen de toren naar +6,33 aan de zuidkant, met venster west en oost.
let annex=roofed(prism(rect(-10.25,-6,-5.7,-2.19),B,30),[[0,.762,9.24-G+.762*2.19]]);
annex=annex.subtract(union([niche(-10.25,-4.6,180,1,1,3.3),niche(-5.7,-5.2,0,.9,1,2.8)]));
// Toren: vierkante romp met witte kraag, galmgaten (2 per zijde), ingang en oculus in de westgevel.
let tower=union([prism(rect(...TOWER),B,TOP-.6),hull([...ring(TOWER,0,TOP-.9),...ring(TOWER,.3,TOP-.6)]),prism(rect(TOWER[0]-.3,TOWER[1]-.3,TOWER[2]+.3,TOWER[3]+.3),TOP-.6,TOP)]);
function ring([x0,y0,x1,y1],d,z){return [[x0-d,y0-d,z],[x1+d,y0-d,z],[x1+d,y1+d,z],[x0-d,y1+d,z]]}
const tcuts=[];for(const s of [-.85,.85]){tcuts.push(niche(TOWER[0],TC[1]+s,180,.9,TOP-3.3,TOP-1.4),niche(TOWER[2],TC[1]+s,0,.9,TOP-3.3,TOP-1.4),niche(TC[0]+s,TOWER[1],-90,.9,TOP-3.3,TOP-1.4),niche(TC[0]+s,TOWER[3],90,.9,TOP-3.3,TOP-1.4))}
tcuts.push(niche(TOWER[0],TC[1],180,1.4,0,2.9,.45));
tcuts.push(Manifold.cylinder(.8,.5,.5,8).rotate([0,90,0]).translate([TOWER[0]-.4,TC[1],4.4]));
tower=tower.subtract(union(tcuts));
// Ingesnoerde spits: vierkante voet die in 1,1 m overgaat in een achtkante naald tot NAP +25 m.
const oct=(R,z)=>Array.from({length:8},(_,k)=>[TC[0]+R*Math.cos(Math.PI/8+k*Math.PI/4),TC[1]+R*Math.sin(Math.PI/8+k*Math.PI/4),z]);
const skirt=hull([...ring([TC[0]-1.75,TC[1]-1.75,TC[0]+1.75,TC[1]+1.75],0,TOP-.05),...oct(1.4,TOP+1.1)]);
const needle=hull([...oct(1.4,TOP+1.1),[TC[0],TC[1],APEX]]);
let solid=union([body,annex,tower,skirt,needle]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Kerk van Hitzum',origin:O,xAxis:axis,groundOffsetMetres:-.3,replacesBuildings:['NL.IMBAG.Pand.0070100000325008'],description:'Zaalkerk (1883) met driezijdige sluiting onder schilddak, vlakopgaande toren met ingesnoerde achtkante spits en consistorie met lessenaarsdak; oorsprong midden in het schip op maaiveld, X langs de nok naar het oosten.',realWorld:{groundNapM:G,eaveNapM:8.89,naveRidgeNapM:13.38,annexEaveNapM:6.33,towerTopNapM:15.7,spireApexNapM:25,naveWidthM:9.4,lengthM:21.3,towerWidthM:4.55},sources:['https://nl.wikipedia.org/wiki/Kerk_van_Hitzum','https://commons.wikimedia.org/wiki/Category:Kerk_van_Hitzum','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0070100000325008','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
