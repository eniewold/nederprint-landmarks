import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Romaanse tufstenen zaalkerk (12e eeuw) op een afgegraven terp, met een ingebouwde
// zadeldaktoren als gereduceerd westwerk en een vijfzijdig gesloten koor (15e eeuw).
// Stelsel: u oost langs de nok, v noord, z boven maaiveld (NAP +4,55 m, AHN-DTM).
const slug='nicolaaskerk-hijum',B=-.3,O=[180352.7,589549.87],axis=[1,0];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Maten uit BAG/3D BAG (LoD2.2) en AHN-DSM: muren v=±3,72, nok NAP +15,1 m op v=0,1, helling 1,5 (56°).
const W=3.72,S=1.5,EAVE=4.95;
const choirPts=[[8,-W],[10.2,-3.1],[11.47,-1.2],[11.47,1.2],[10.2,3.1],[8,W]];
// Dakvlak dat vanaf een goot op hoogte EAVE langs de koorzijde p→q met helling S naar binnen stijgt.
const hip=([px,py],[qx,qy])=>{const l=Math.hypot(qx-px,qy-py),nx=(qy-py)/l,ny=-(qx-px)/l;return [-S*nx,-S*ny,EAVE+S*(nx*px+ny*py)]};
const choirPlanes=choirPts.slice(0,-1).map((p,i)=>hip(p,choirPts[i+1]));
const body=roofed([[-11.5,-W],...choirPts,[-11.5,W]],[[0,S,10.4],[0,-S,10.7],...choirPlanes]);
// Toren: 3,1 x 3,1 m op de westgevel, goot NAP +17,8, zadeldak met de nok oost-west tot NAP +21,0.
const tower=roofed(rect(-11.5,-1.55,-8.4,1.55),[[0,2.06,16.45],[0,-2.06,16.45]]);
// Hoekbeer aan de zuidwesthoek met een schuine kop van 45 graden.
const buttress=roofed(rect(-11.5,-4.35,-10.3,-W+.05),[[0,1,7.52]]);
let solid=union([body,tower,buttress]);
// Blinde nissen: s langs de gevel, d de wand in. Vensters met spitse kop, spaarvelden met afgeschuinde kop.
const face={s:s=>[s,-W-.1],n:s=>[s,W+.1],w:s=>[-11.6,s]},inward={s:[0,1],n:[0,-1],w:[1,0]};
const cut=(f,s0,s1,z0,z1,depth,pointed=true,dir,org)=>{const o=org??face[f](0),d=dir??inward[f],t=[d[1],-d[0]],pts=[];const sm=(s0+s1)/2,r=(s1-s0)/2;
  const prof=pointed?[[s0,z0],[s1,z0],[s1,z1-.8*r],[sm,z1],[s0,z1-.8*r]]:null;
  for(const dd of [0,depth+.1]){const p2=pointed?prof:[[s0,z0],[s1,z0],[s1,z1-dd],[s0,z1-dd]];for(const [s,z] of p2){const base=dir?[o[0]+t[0]*s,o[1]+t[1]*s]:face[f](s);pts.push([base[0]+d[0]*dd,base[1]+d[1]*dd,z])}}
  return hull(pts)};
const cuts=[];
// Zuidgevel: deur in het westwerk, vier rondboogvensters, spaarvelden tussen de lisenen in het westelijke deel.
for(const [a,b] of [[-10.2,-8.4],[-7.5,-4.3],[-3.4,-1.2]])cuts.push(cut('s',a,b,.9,4.3,.3,false));
cuts.push(cut('s',-10.1,-8.8,0,2.6,.65));
for(const u of [-5.9,-2.3,1,4.3])cuts.push(cut('s',u-.6,u+.6,1.5,4.4,.65));
// Noordgevel: spaarvelden, kleine romaanse vensters, dichtgezette scheiboog van de voormalige kapel.
for(const [a,b] of [[-11,-8.2],[-7.3,-4.85],[-3.95,-2.05]])cuts.push(cut('n',a,b,.9,4.3,.3,false));
for(const u of [-9.5,-2.9])cuts.push(cut('n',u-.4,u+.4,2.9,4.1,.65));
cuts.push(cut('n',-1.8,.6,.4,4.4,.3),cut('n',-1.05,-.15,1.4,3.9,.65),cut('n',4.05,4.95,1.6,4.2,.4));
// Westgevel: deur en venster in de as, twee galmgaten.
cuts.push(cut('w',-.65,.65,0,2.6,.4),cut('w',-.45,.45,3.2,5,.4));
for(const v of [-.6,.6])cuts.push(cut('w',v-.35,v+.35,11.3,12.6,.35));
// Galmgaten in de noord-, zuid- en oostzijde van de toren.
for(const u of [-10.55,-9.35]){cuts.push(cut(null,u-.35,u+.35,11.3,12.6,.35,true,[0,1],[0,-1.65]),cut(null,-u-.35,-u+.35,11.3,12.6,.35,true,[0,-1],[0,1.65]))}
for(const v of [-.6,.6])cuts.push(cut(null,-v-.35,-v+.35,11.3,12.6,.35,true,[-1,0],[-8.3,0]));
// Koor: spitsboogvensters in de schuine zijden, deur in de oostzijde.
for(let i=0;i<5;i++){const p=choirPts[i],q=choirPts[i+1],l=Math.hypot(q[0]-p[0],q[1]-p[1]),d=[-(q[1]-p[1])/l,(q[0]-p[0])/l],t=[(q[0]-p[0])/l,(q[1]-p[1])/l];
  const o=[p[0]-d[0]*.1,p[1]-d[1]*.1];// cut() rekent s langs [d1,-d0]; zet de richting zo dat s van p naar q loopt
  const dir=d,tt=[d[1],-d[0]],sg=Math.sign(tt[0]*t[0]+tt[1]*t[1]),m=l/2;
  if(i===2)cuts.push(cut(null,sg*m-.7,sg*m+.7,0,2.5,.4,true,dir,o));else cuts.push(cut(null,sg*m-.5,sg*m+.5,1.6,4.3,.45,true,dir,o))}
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Nicolaaskerk Hijum',origin:O,xAxis:axis,groundOffsetMetres:-.3,replacesBuildings:['NL.IMBAG.Pand.0081100000003623'],description:'Romaanse zaalkerk op een terprest met ingebouwde zadeldaktoren (westwerk) en vijfzijdig gesloten koor.',realWorld:{groundNapM:4.55,eaveNapM:9.4,naveRidgeNapM:15.1,towerEaveNapM:17.8,towerRidgeNapM:21.0,lengthM:22.97,widthM:7.44,towerM:[3.1,3.1]},sources:['https://nl.wikipedia.org/wiki/Nicolaaskerk_(Hijum)','https://monumentenregister.cultureelerfgoed.nl/monumenten/24531','https://commons.wikimedia.org/wiki/Category:Nicolaaskerk_(Hijum)','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0081100000003623','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
