import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Herenwegkerk Hollum (doopsgezinde vermaning, 1867; BAG noemt 1880): bakstenen zaalkerk met zadeldak, een
// schild aan de achterkant en daartegen een lage dienstruimte met afgewolfd lessenaarsdak en een platte
// uitbouw. De voorgevel aan de Herenweg heeft hoekpijlers boven de goot en een middenrisaliet dat boven de
// nok eindigt in een klokvormige bekroning met een vierkant blok (het smeedijzeren ornament is weggelaten).
// Gebouwstelsel: u langs de nok van voor (zuid) naar achter (noord, -1,85 graden in RD), v naar het westen.
const slug='herenwegkerk-hollum',B=-.3,O=[171856.3,605839.6],deg=91.85,axis=[+Math.cos(deg*Math.PI/180).toFixed(5),+Math.sin(deg*Math.PI/180).toFixed(5)];
const roofed=(poly,planes,z=30,base=B)=>{let s=prism(poly,base,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Maten in m boven maaiveld NAP +3,4 uit BAG-contour, 3D BAG LoD2.2 en AHN dsm_05m.
const N={u0:-10.34,u1:10.7,w:5.51,eave:7.95,ridge:12.15,slope:.764,hip:.97};   // schip 21,0 x 11,0 m, 37 graden, schild 44 graden
const OV=.35;                                                                  // goot steekt 0,35 m uit op een kraag van 45 graden
// Schip met kraag onder de goot aan zijkanten en achterkant (voorgevel vlak).
const K=hull([...[[N.u0,-N.w],[N.u1,-N.w],[N.u1,N.w],[N.u0,N.w]].flatMap(([u,v])=>[[u,v,B],[u,v,N.eave-.62]]),
  ...[[N.u0,-N.w-OV],[N.u1+OV,-N.w-OV],[N.u1+OV,N.w+OV],[N.u0,N.w+OV]].flatMap(([u,v])=>[[u,v,N.eave-.27],[u,v,20]])]);
const hipC=N.eave-.27+N.hip*(N.u1+OV);
const nave=trim(K,[[0,-N.slope,N.ridge],[0,N.slope,N.ridge],[-N.hip,0,hipC]]);
// Voorgevel: topgevel 0,3 m boven het dak, 0,9 m diep.
const gable=roofed(rect(N.u0,-N.w,N.u0+.9,N.w),[[0,-N.slope,N.ridge+.3],[0,N.slope,N.ridge+.3]]);
// Hoekpijlers aan de voorgevel tot +9,1 (AHN 12,5 NAP).
const piers=[-1,1].map(s=>prism(rect(N.u0-.15,s>0?N.w-.8:-N.w-.1,N.u0+.75,s>0?N.w+.1:-N.w+.8),B,9.1));
// Middenrisaliet 3,5 m breed, 0,3 m voor de gevel, tot +11,45; daarop klokvormige schouders en het blok.
const R={u0:N.u0-.3,u1:N.u0+.9,w:1.75,top:11.45,bw:.8,shoulder:12.5,block:12.95,cap:13.25};
const risalit=prism(rect(R.u0,-R.w,R.u1,R.w),B,R.top);
const arc=[];for(let i=0;i<=8;i++){const t=i/8*Math.PI/2;arc.push([R.w-(R.w-R.bw)*Math.sin(t),R.shoulder-(R.shoulder-R.top+.05)*Math.cos(t)])}
const prof=[...arc,[R.bw,R.block],[-R.bw,R.block],...arc.slice().reverse().map(([v,z])=>[-v,z])];   // (v,z), tegen de klok
// prism in (v,z) langs de derde as, dan (v,z,u) -> (u,v,z).
const crown=prism(prof,R.u0,R.u1).rotate([90,0,0]).rotate([0,0,90]);
const cap=hull([...[[R.u0,-R.bw],[R.u1,-R.bw],[R.u1,R.bw],[R.u0,R.bw]].map(([u,v])=>[u,v,R.block-.01]),
  ...[[R.u0-.15,-R.bw-.15],[R.u1+.15,-R.bw-.15],[R.u1+.15,R.bw+.15],[R.u0-.15,R.bw+.15]].flatMap(([u,v])=>[[u,v,R.block+.14],[u,v,R.cap]])]);
// Lisenen langs de zijgevels: zes per zijde, 0,3 m reliëf, tot onder de kraag.
const lis=[-9.9,-5.87,-1.84,2.19,6.22,10.25];
const lisenes=lis.flatMap(c=>[prism(rect(c-.45,N.w-.05,c+.45,N.w+.3),B,N.eave-.35),prism(rect(c-.45,-N.w-.3,c+.45,-N.w+.05),B,N.eave-.35)]);
// Dienstruimte achter de kerk: afgewolfd lessenaarsdak, top +5,6 (AHN 9,0 NAP), goten +3,4 (35 graden).
const A={u0:N.u1-.05,u1:15.45,v0:-N.w,v1:5.4,top:5.6,s:.7};
const annex=roofed(rect(A.u0,A.v0,A.u1,A.v1),[[0,0,A.top],[-A.s,0,A.top+A.s*12.3],[0,-A.s,A.top+A.s*2.4],[0,A.s,A.top+A.s*2.5]]);
// Platte uitbouw achter de dienstruimte, +3,4 (AHN 6,8 NAP).
const flat=prism(rect(A.u1-.05,-5.54,18.38,1.51),B,3.4);
let solid=union([nave,gable,...piers,risalit,crown,cap,...lisenes,annex,flat]);
// Vensters en deur als blinde nissen; rondboog benaderd met een top van 45 graden.
const niche=(x,y,w,z0,z1,angle=0,depth=.5)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);return hull(p).rotate([0,0,angle]).translate([x,y,0])};
const rniche=(x,y,w,z0,z1,angle=0,depth=.5)=>{const r=w/2,p=[];for(const a of [-r,r])p.push([a,0,z0],[a,0,z1],[a,depth,z0],[a,depth,z1-depth+.1]);return hull(p).rotate([0,0,angle]).translate([x,y,0])};
const cuts=[];
for(let k=0;k<5;k++){const u=(lis[k]+lis[k+1])/2;cuts.push(niche(u,N.w-.4,1.6,1.8,5.9),niche(u,-N.w-.1,1.6,1.8,5.9))}
for(const v of [-3.3,3.3])cuts.push(niche(N.u0-.1,v,1.55,1.3,5.2,-90));
cuts.push(niche(R.u0-.1,0,1.4,.05,3.4,-90),niche(R.u0-.1,0,1.6,4.3,8.0,-90));
cuts.push(rniche(13.1,A.v1+.1,1.2,.9,2.3,180));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Herenwegkerk Hollum',origin:O,xAxis:axis,groundOffsetMetres:-.3,replacesBuildings:['NL.IMBAG.Pand.0060100000128402'],
  description:'Doopsgezinde vermaning (1867) met zadeldak en achterschild, voorgevel met hoekpijlers en klokvormig bekroond middenrisaliet, en de dienstruimte met platte uitbouw erachter; X langs de nok van de voorgevel (zuid) naar achteren (noord).',
  realWorld:{groundNapM:3.4,eavesNapM:11.35,ridgeNapM:15.55,crownTopNapM:16.65,cornerPierNapM:12.5,annexTopNapM:9.0,annexEavesNapM:6.8,navePlanM:[21.0,11.0]},
  sources:['https://www.reliwiki.nl/index.php/Hollum,_Herenweg_6_-_Doopsgezinde_Kerk','https://commons.wikimedia.org/wiki/File:Herenwegkerk_in_Hollum_Doopsgezinde_erfgoed_dia,_07-05-1990,_signatuur_61443.jpg','https://commons.wikimedia.org/wiki/File:Doopsgezinde_kerk_in_Hollum_een_religieus_erfgoed,_07-05-1990,_signatuur_61444.jpg','https://www.openstreetmap.org/way/267925953','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0060100000128402','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
