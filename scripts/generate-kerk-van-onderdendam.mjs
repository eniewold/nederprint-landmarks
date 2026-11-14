import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Kerk van Onderdendam (hervormde kerk), Bedumerweg, gemeente Het Hogeland; rijksmonument 8736. Zaalkerk uit 1840 van
// W.K. Dusseldorp: aan beide einden driezijdig gesloten, onder een rondom schilddak van 45° met pannen en een witte
// bakgoot. De rondboogvensters staan in velden tussen lisenen. Boven de driezijdige liturgische westzijde (in RD het
// noorden, aan de vaart) staat een achtzijdige dakruiter: een vierkante houten voet, een achtkante open lantaarn met
// uurwerk, een kroonlijst en een achtkante spits. Ingangen in de twee schuine zijden aan die kant, een dakkapel op het
// dakschild van de andere kopse kant.
// Stelsel: x langs de langsgevels naar het noorden (naar de dakruiter, RD 8,6° oost van noord, uit de BAG-langsgevels),
// y 90° linksom; (0, 0) midden in de BAG-contour op RD 235118,369 / 595001,583. z boven het maaiveld op NAP +0,35
// (AHN-DTM rondom 0,2..0,4).
const slug='kerk-van-onderdendam',B=-.3,G=.35;
const axis=[0.150167,0.988661],O=[235118.369,595001.583];
const roofed=(poly,planes,z0,z=40)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};

// BAG-contour (gevelvlak tussen de lisenen): 20,6 x 10,67 m, beide einden driezijdig met schuine zijden van 45°
// (3,085 m in x en y, kopse zijde 4,5 m breed).
const L=10.3,H=5.335,E=2.25,C=L-(H-E);
const W=[[L,-E],[L,E],[C,H],[-C,H],[-L,E],[-L,-E],[-C,-H],[C,-H]];
const edges=W.map((p,i)=>{const q=W[(i+1)%W.length],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);return {p,q,t:[dx/l,dy/l],n:[dy/l,-dx/l],m:[(p[0]+q[0])/2,(p[1]+q[1])/2]}});
const offset=d=>edges.map((e,i)=>{const f=edges[(i+edges.length-1)%edges.length];
  // snijpunt van de verschoven lijnen van de vorige en deze zijde (in het hoekpunt e.p)
  const k=d/(1+f.n[0]*e.n[0]+f.n[1]*e.n[1]);return [e.p[0]+k*(f.n[0]+e.n[0]),e.p[1]+k*(f.n[1]+e.n[1])]});

// Dak: elk vlak 45° vanaf zijn gevel, op de gevellijn z 6,25 (AHN-DSM 6,1..6,4 aan de muur, 3D BAG 6,4..6,7 NAP);
// nok z 11,585 = NAP +11,94 (AHN 11,7..12,0, 3D BAG-nok 11,95). Goot 0,45 m buiten de gevel: kraag van 45° vanaf
// z 5,1 en een witte bakgoot tot het dakvlak (z 5,8).
const ZW=6.25,GO=.45;
const planes=edges.map(e=>[-e.n[0],-e.n[1],ZW+e.n[0]*e.p[0]+e.n[1]*e.p[1]]);
const walls=prism(W,B,5.6);
const kraag=hull([...W.map(([x,y])=>[x,y,5.1]),...offset(GO).map(([x,y])=>[x,y,5.1+GO])]);
const roof=roofed(offset(GO),planes,5.1+GO);

// Lisenen 0,3 m vooruit tot in de kraag: om elk hoekpunt 0,6 m op beide zijden, en drie tussen de vier vensters in elke
// langsgevel (0,7 m breed).
const LP=offset(.3),liseneZone=[];
for(const [i,e] of edges.entries()){const f=edges[(i+edges.length-1)%edges.length],V=e.p,pts=[];
  for(const [s,t,n] of [[-1,f.t,f.n],[1,e.t,e.n]])for(const d of [-.6,1.2])pts.push([V[0]+s*.6*t[0]+d*n[0],V[1]+s*.6*t[1]+d*n[1]]);
  pts.push([V[0]+(f.n[0]+e.n[0]),V[1]+(f.n[1]+e.n[1])]);
  liseneZone.push(hull([...pts.map(([x,y])=>[x,y,B]),...pts.map(([x,y])=>[x,y,5.4])]));}
for(const x of [-3.55,0,3.55])for(const s of [-1,1])liseneZone.push(prism([[x-.35,s*(H-.6)],[x+.35,s*(H-.6)],[x+.35,s*(H+.6)],[x-.35,s*(H+.6)]],B,5.4));
const lisenen=prism(LP,B,5.4).intersect(union(liseneZone));

// Dakruiter op de ontmoeting van nok en schilden (AHN-piek x 4,8..5,0): vierkante voet van 2,3 m tot z 11,9, achtkante
// lantaarn van 2,1 m (over de vlakken) tot z 14,35, kroonlijst met kraag van 45° tot 2,6 m en z 14,85 (AHN-DSM-vlak NAP
// +15,2), achtkante spits tot z 21,0 (AHN-DSM-piek NAP +21,5; de makelaar met windvaan steekt daarboven uit).
const DX=4.9,oct=(f,z,cx=DX,cy=0)=>{const R=f/2/Math.cos(Math.PI/8);return Array.from({length:8},(_,k)=>[cx+R*Math.cos(Math.PI/8+k*Math.PI/4),cy+R*Math.sin(Math.PI/8+k*Math.PI/4),z])};
const ruiterVoet=prism([[DX-1.15,-1.15],[DX+1.15,-1.15],[DX+1.15,1.15],[DX-1.15,1.15]],8.5,11.9);
const lantaarn=hull([...oct(2.1,11.9),...oct(2.1,14.35)]);
const kroonlijst=union([hull([...oct(2.1,14.35),...oct(2.6,14.6)]),hull([...oct(2.6,14.6),...oct(2.6,14.85)])]);
const spits=hull([...oct(1.7,14.85),[DX,0,21.0]]);

// Dakkapel op het schild boven de kopse zuidzijde (AHN-verhoging x -8..-7,5; luchtfoto), plat afgedekt tot z 9,5.
const dakkapel=prism([[-8.4,-.65],[-6.4,-.65],[-6.4,.65],[-8.4,.65]],7.5,9.5);

let solid=union([walls,kraag,roof,lisenen,ruiterVoet,lantaarn,kroonlijst,spits,dakkapel]);

// Blinde nissen (0,35 m diep) met een spitse top van 45° voor de rondboogvensters, deuren en de lantaarnopeningen.
const niche=([px,py],[nx,ny],w,z0,z1,depth=.35,out=.1)=>{const r=w/2,tx=-ny,ty=nx,p=[];
  for(const [a,z] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [out,-depth])p.push([px+tx*a+nx*d,py+ty*a+ny*d,z]);return hull(p)};
const face=i=>edges[i];
const cuts=[];
// langsgevels (zijden 2 en 6): vier vensters tussen de lisenen
for(const i of [2,6])for(const x of [-5.3,-1.775,1.775,5.3])cuts.push(niche([x,Math.sign(face(i).n[1])*H],face(i).n,1.4,2.2,4.95));
// noordkop (zijde 0): groot venster; schuine noordzijden (1 en 7): ingang met bovenlicht
cuts.push(niche(face(0).m,face(0).n,1.4,2.2,4.95));
for(const i of [1,7])cuts.push(niche(face(i).m,face(i).n,1.3,.05,2.95),niche(face(i).m,face(i).n,.9,3.5,4.75));
// schuine zuidzijden (3 en 5): groot venster; de zuidkop (zijde 4) is blind (gedenksteen)
for(const i of [3,5])cuts.push(niche(face(i).m,face(i).n,1.4,2.2,4.95));
// lantaarn: open boogstelling met uurwerk op de vier hoofdzijden
for(const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]])cuts.push(niche([DX+nx*1.05,ny*1.05],[nx,ny],.55,12.3,13.75,.3,.1));
solid=solid.subtract(union(cuts));

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8 m buiten de gevels: drie langs elke langsgevel, één voor elke kop en één voor elke schuine zijde.
const gp=[...[-5,0,5].flatMap(x=>[[x,-6.1],[x,6.1]]),[11.1,0],[-11.1,0],...[1,3,5,7].map(i=>[+(face(i).m[0]+.8*face(i).n[0]).toFixed(2),+(face(i).m[1]+.8*face(i).n[1]).toFixed(2)])];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Kerk van Onderdendam',origin:O,xAxis:axis,groundOffsetMetres:-.5,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0005100000002319'],description:'Zaalkerk uit 1840 met driezijdige sluiting aan beide einden, rondom schilddak van 45° en een achtzijdige dakruiter met spits boven de noordkop; oorsprong midden in de zaal, X-as langs de langsgevels naar het noorden (dakruiter aan +X).',realWorld:{groundNapM:G,eaveAtWallNapM:+(ZW+G).toFixed(2),ridgeNapM:+(ZW+H+G).toFixed(2),roofPitchDeg:45,dakruiterCorniceNapM:15.2,spireTopNapM:21.35,hallM:[2*L,2*H],built:1840,architect:'W.K. Dusseldorp',rijksmonument:8736},sources:['https://nl.wikipedia.org/wiki/Hervormde_kerk_(Onderdendam)','https://monumentenregister.cultureelerfgoed.nl/monumenten/8736','https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Onderdendam)','https://www.openstreetmap.org/way/52785558','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0005100000002319','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
