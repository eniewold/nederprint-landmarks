import {union,hull,prism,rect,writeLandmark,scale,downFaces,Manifold} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Ontmoetingskerk in Sappemeer, Noorderstraat 27: neogotische kruiskerk uit 1910, gebouwd als Gereformeerde Kerk (aannemer C. Linzel),
// nu PKN; gemeentelijk monument. Schip (noord-zuid) en dwarsschip met gelijke zadeldaken van 48 graden en gelijke nokhoogte, de
// nokken kruisen elkaar. Midden voor de zuidgevel een toren met een bredere voet (ingang), een schacht met oculus en uurwerk, een
// smallere klokkenverdieping met vier wimpergen en een achtzijdige leien naaldspits. Rechts van de toren een lage aanbouw met
// lessenaarsdak. Op de topgevels van het dwarsschip een pinakel, op de noordgevel van het schip een schoorsteen. Tegen de
// noordzijde ligt een plat afgedekt kerkelijk centrum (twee hoogtes) en naar het westen een grote zaalvleugel met platte daken;
// dat hoort bij hetzelfde BAG-pand 0018100000032578 en staat daarom als platte blokken in het model.
// Stelsel: u langs het dwarsschip (RD 4,3 graden vanaf oost, uit de BAG-contour en de nokken in het AHN), v haaks naar links
// (noord, het koor-einde); de toren staat op -v. (u, v) = (0, 0) ligt bij de kruising, op RD 248023,0 / 576211,0.
// z boven NAP +1,65, het laagste maaiveld op de maaiveldpunten (AHN-DTM: oostzijde 1,6..1,8, zuid en west 1,9..2,1, west van de
// zaalvleugel en noordzijde 1,0..1,4; de onderkant loopt daarom tot 1 m onder de modelnul).
// Dakvlakken als planvergelijkingen, gefit op het AHN4-DSM (0,5 m) en gecontroleerd tegen de 3D BAG (LoD2.2: 47,7..48,5 graden).
const slug='ontmoetingskerk-sappemeer',B=-1.0,G=1.65,A=4.3*Math.PI/180,axis=[+Math.cos(A).toFixed(6),+Math.sin(A).toFixed(6)],O=[248023.0,576211.0];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const box=(u0,v0,u1,v1,z1,z0=B)=>prism(rect(u0,v0,u1,v1),z0,z1);
// Vierkant blok rond (cu, cv) met halve breedte h.
const sq=(cu,cv,h)=>rect(cu-h,cv-h,cu+h,cv+h);
const ring=(poly,z)=>poly.map(([u,v])=>[u,v,z]);

// Schip: muren u -5,12..5,23 (BAG), van de zuidgevel v -11,76 tot de noordgevel v 6,9 (einde van de nok in het AHN).
// Nok NAP +14,85 op u 0,05, dakvlakken 1,1 (47,7 graden), goot NAP +9,1.
const R=nap(14.85),K=1.1,NU=0.05,NV=-0.41;
const nave=roofed(rect(-5.12,-11.76,5.23,6.9),[[K,0,R-K*NU],[-K,0,R+K*NU]]);
// Dwarsschip: muren v -5,57..4,75, topgevels u -8,0 en 8,26; nok NAP +14,85 op v -0,41, dakvlakken 1,1.
const transept=roofed(rect(-8.0,-5.57,8.26,4.75),[[0,K,R-K*NV],[0,-K,R+K*NV]]);
// Pinakels op de topgevels van het dwarsschip (AHN oost NAP +15,9) en de schoorsteen op de noordgevel van het schip (NAP +16,0).
const pinnacles=[box(7.36,NV-.45,8.26,NV+.45,nap(15.95),nap(12.5)),box(-8.0,NV-.45,-7.1,NV+.45,nap(15.95),nap(12.5))];
const chimney=box(NU-.5,5.9,NU+.5,6.9,nap(16.1),nap(12.5));
// Lisenen (0,5 m breed, 0,3 m voor de gevel) met een afzaat van 45 graden: twee per topgevel van het dwarsschip en één per
// zijgevel van het schip tussen de twee vensters (foto oostzijde).
const lisene=(face,c,s,z1)=>{const w=.25,d=.3,sg=face[1]==='-'?-1:1,p=[];for(const a of [-w,w])for(const [dd,zz] of [[-.1,B],[d,B],[d,z1],[-.1,z1+d+.1]]){const dv=c+sg*dd;p.push(face[0]==='u'?[dv,s+a,zz]:[s+a,dv,zz])}return hull(p)};
const lisenes=[];
for(const [f,c] of [['u+',8.26],['u-',-8.0]])for(const s of [NV-1.85,NV+1.85])lisenes.push(lisene(f,c,s,nap(7.6)));
for(const [f,c] of [['u+',5.23],['u-',-5.12]])lisenes.push(lisene(f,c,-8.6,nap(7.6)));
// Toren, midden voor de zuidgevel, as op (0,16, -12,3).
// Voet 3,86 m (BAG u -1,77..2,09, voorgevel v -14,19) tot NAP +8,9, met een leien afzaat van 45 graden naar de schacht.
// Schacht 3,4 m tot NAP +17,25, afzaat naar de klokkenverdieping van 3,0 m tot NAP +22,8 (AHN: 22..23,3 over 3 m breed).
// Vier wimpergen tot NAP +24,0 en een achtzijdige naaldspits tot NAP +31,5 (AHN-DSM 29,3 op 0,6 m van de as; zonder windvaan).
const TU=.16,TV=-12.3,base=rect(-1.77,-14.19,2.09,-10.41),shaft=sq(TU,TV,1.7),belfry=sq(TU,TV,1.5);
const zPorch=nap(8.9),zShaft=nap(17.25),zBelfry=nap(22.8),zGable=nap(24.0),zTip=nap(31.5);
const tower=union([
  prism(base,B,zPorch),hull([...ring(base,zPorch),...ring(shaft,zPorch+.25)]),
  prism(shaft,B,zShaft),hull([...ring(shaft,zShaft),...ring(belfry,zShaft+.2)]),
  prism(belfry,zShaft,zBelfry),
  hull([...ring(belfry,zBelfry),[TU-1.5,TV,zGable],[TU+1.5,TV,zGable]]),
  hull([...ring(belfry,zBelfry),[TU,TV-1.5,zGable],[TU,TV+1.5,zGable]]),
  Manifold.hull([...Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4,r=1.5/Math.cos(Math.PI/8);return [TU+r*Math.cos(a),TV+r*Math.sin(a),zBelfry]}),[TU,TV,zTip]]),
]);
// Aanbouw rechts (oost) van de toren: u 2,09..3,65, v -14,18..-11,76, lessenaarsdak van NAP +7,0 tegen de toren naar 45 graden.
const leanto=roofed(rect(2.0,-14.18,3.65,-11.7),[[-1,0,nap(7.0)+2.09]]);
// Kerkelijk centrum tegen de noordzijde (platte daken): u -7,0..8,24 op NAP +7,5, u -12,93..-7,0 op NAP +7,9.
const centreE=prism([[-7.47,4.6],[8.25,4.6],[8.23,14.3],[-7.0,14.27],[-7.0,5.65],[-7.47,5.65]],B,nap(7.5));
const centreW=box(-12.93,5.6,-6.9,14.27,nap(7.9));
// Zaalvleugel naar het westen (BAG/3D BAG): middendeel met afgeronde zuidoosthoek op NAP +5,45, westdeel zuid NAP +5,3 en noord NAP +6,6.
const hallMid=prism([[-30.12,0.57],[-22.13,0.58],[-22.13,1.45],[-21.27,1.51],[-20.45,1.73],[-19.69,2.10],[-18.36,3.37],[-17.94,4.11],[-17.68,4.92],[-17.59,5.63],[-12.9,5.64],[-12.9,19.63],[-30.12,19.6]],B,nap(5.45));
const hallWS=prism([[-30.05,-6.66],[-39.61,-6.68],[-39.61,-6.89],[-40.15,-6.89],[-41.08,5.43],[-41.09,5.6],[-30.05,5.6]],B,nap(5.3));
const hallWN=prism([[-41.09,5.55],[-30.05,5.55],[-30.05,19.6],[-41.11,19.58]],B,nap(6.6));
let solid=union([nave,transept,...pinnacles,chimney,...lisenes,tower,leanto,centreE,centreW,hallMid,hallWS,hallWN]);

// Vensters en deuren als blinde nissen van 0,35 m met een spitse bovenkant (45 graden).
// face: 'u-' / 'u+' / 'v-' / 'v+' = buitenkant van een gevel op u = c of v = c; s = midden langs de gevel; z boven de modelnul.
const niche=(face,c,s,w,z0,z1,depth=.35)=>{const r=w/2,o=.1,p=[];const prof=[[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]];
  const sg=face[1]==='-'?1:-1,d0=c-sg*o,d1=c+sg*depth;
  for(const [a,b] of prof)for(const d of [d0,d1])p.push(face[0]==='u'?[d,s+a,b]:[s+a,d,b]);return hull(p)};
// Ruitvormig oculus (diagonale kanten van 45 graden).
const oculus=(face,c,s,zc,r,depth=.35)=>{const o=.1,sg=face[1]==='-'?1:-1,p=[];for(const [a,b] of [[-r,0],[r,0],[0,-r],[0,r]])for(const d of [c-sg*o,c+sg*depth])p.push(face[0]==='u'?[d,s+a,zc+b]:[s+a,d,zc+b]);return hull(p)};
const g=z=>nap(z+G+.2); // hoogte boven het maaiveld van de kerk (NAP +1,85..2,0) naar modelhoogte
const cuts=[];
// Zijgevels van het schip tussen toren en dwarsschip: twee tweelichtvensters per kant (foto oostzijde).
for(const [f,c] of [['u+',5.23],['u-',-5.12]])for(const s of [-10.0,-7.2])cuts.push(niche(f,c,s,1.5,g(2.0),g(5.8)));
// Topgevels van het dwarsschip: groot drielichtvenster tot in de gevelspits en twee lancetvensters.
for(const [f,c] of [['u+',8.26],['u-',-8.0]]){cuts.push(niche(f,c,NV,2.4,g(2.2),g(8.6)));for(const s of [NV-3.4,NV+3.4])cuts.push(niche(f,c,s,1.4,g(2.2),g(6.0)))}
// Zuidgevel van het schip: tweelichtvenster links (west) van de toren, venster rechts boven de aanbouw.
cuts.push(niche('v-',-11.76,-3.5,1.4,g(2.1),g(5.6)),niche('v-',-11.76,4.35,1.1,g(2.4),g(5.6)));
// Toren: ingang met spitsboog in de voet, blinde boognis daarboven, oculus in de schacht, galmgaten op vier kanten.
cuts.push(niche('v-',-14.19,TU,1.6,g(-0.1),g(4.0)),niche('v-',-14.19,TU,1.4,g(4.8),g(6.8)));
cuts.push(oculus('v-',TV-1.7,TU,g(11.6),.75));
for(const [f,c,s] of [['v-',TV-1.5,TU],['v+',TV+1.5,TU],['u-',TU-1.5,TV],['u+',TU+1.5,TV]])cuts.push(niche(f,c,s,.9,g(16.9),g(19.9)));
solid=solid.subtract(union(cuts));

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(downFaces(solid,B));
// Maaiveldpunten 0,8..1,2 m buiten de muren: voor de toren en de zuidgevel, langs beide zijgevels van het schip en voor beide
// topgevels van het dwarsschip.
const gs=[[TU,-15.1],[-3.5,-12.7],[4.4,-12.7],[-6.1,-8.5],[-6.1,-10.5],[6.2,-8.0],[6.2,-10.5],[-8.9,-3.5],[-8.9,2.5],[9.1,-3.5],[9.1,2.5]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Ontmoetingskerk Sappemeer',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gs,replacesBuildings:['NL.IMBAG.Pand.0018100000032578'],
  description:'Neogotische kruiskerk uit 1910 met gelijke zadeldaken op schip en dwarsschip, een toren met wimpergen en achtzijdige naaldspits voor de zuidgevel, en het platte kerkelijk centrum en de zaalvleugel van hetzelfde BAG-pand; oorsprong bij de kruising, +X langs het dwarsschip (oost), toren naar -Y (zuid).',
  realWorld:{groundNapM:G,ridgeNapM:14.85,eavesNapM:9.1,roofPitchDeg:47.7,naveSizeM:[10.35,18.66],transeptSizeM:[16.26,10.32],towerBaseM:3.86,towerBelfryTopNapM:22.8,towerTipNapM:31.5,centreRoofNapM:[7.5,7.9],hallRoofNapM:[5.3,5.45,6.6],builtYear:1910},
  sources:['https://reliwiki.nl/index.php/Sappemeer,_Noorderstraat_27_-_Ontmoetingskerk','https://commons.wikimedia.org/wiki/File:Sappemeer_-_Ontmoetingskerk.jpg','https://commons.wikimedia.org/wiki/File:Sappemeer_Ontmoetingskerk_2.jpg','https://www.openstreetmap.org/way/295910884','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0018100000032578','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
