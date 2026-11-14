import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Baptistenkerk De Ontmoeting (Beth-El) Workum, Súd 52 (gemeente Súdwest-Fryslân): witte zaalkerk uit 1890 met een
// topgevel aan de straat (opstaande gevelrand met schouderstukken, pinakel met naald, drie rondboogvensters en een deur),
// erachter een lange zaal onder een zadeldak van 49° met een schild naar achteren, een plat tussenlid en een achterzaal met
// een eigen zadeldak van 51° tussen twee topgevels. Alles is BAG-pand 0104100000127980.
// Stelsel: u langs de nok naar de straat (zuidoost, RD -37,32° vanaf oost, uit de nokken in de 3D BAG), v haaks naar het
// noordoosten; (u, v) = (0, 0) op RD 158568,42 / 554551,35 (nok van de achtergevel). De oorsprong van het model ligt in de
// zaal op (u, v) = (13, -0,3). z boven NAP +1,0 (AHN-DTM: 0,95..1,1 achter, 1,1..1,5 langs de zijkanten, 1,35 voor de gevel).
const slug='de-ontmoeting-workum',B=-.3,G=1.0,U0=13,V0=-.3;
const ax=[Math.cos(-37.324*Math.PI/180),Math.sin(-37.324*Math.PI/180)],RD0=[158568.42,554551.35];
const O=[+(RD0[0]+U0*ax[0]-V0*ax[1]).toFixed(3),+(RD0[1]+U0*ax[1]+V0*ax[0]).toFixed(3)],axis=ax.map(c=>+c.toFixed(6));
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-G;

// Zaal (BAG/3D BAG): u 10,1 .. 25,99, v -3,4 .. 2,85. Nok op v 0, NAP +8,4 (AHN-DSM 8,0..8,5, 3D BAG 8,21..8,48), helling
// 1,16 per m (49°; 3D BAG 49,7° zuidwest, 48,8° noordoost), goten NAP +4,46 (zuidwest) en +5,09 (noordoost), zoals de 3D BAG
// (4,14..4,57 en 4,91..5,27). Schild naar achteren van 55,7° (3D BAG) van NAP +4,9 op u 10,1 tot de nok.
const S=1.16,R=nap(8.4),UH=10.1,UF=25.99,VS=-3.4,VN=2.85,HS=1.47,HZ=nap(4.9);
const hall=roofed(rect(UH,VS,UF,VN),[[0,S,R],[0,-S,R],[HS,0,HZ-HS*UH]]);
// Achterzaal: u 0,1 .. 8,07, v -3,43 .. 2,77, zadeldak van 51° (3D BAG 51,2° en 51,5°) met nok NAP +8,6 (3D BAG 8,65, AHN 8,4..8,6)
// tussen twee topgevels; goten NAP +4,33 en +5,14 (3D BAG 4,31..4,38 en 5,16..5,18).
const S2=1.25,R2=nap(8.6);
const back=roofed(rect(.1,-3.43,8.07,2.77),[[0,S2,R2],[0,-S2,R2]]);
// Plat tussenlid: u 8,07 .. 10,1, dak NAP +4,95 (AHN 4,9..5,0, 3D BAG 4,81..5,0), met een dakrand van 0,25 m op een kraag van 45°.
const LZ=nap(4.95),link=prism(rect(8.0,-3.43,10.15,2.82),B,LZ);
const linkEdge=hull([...rect(8.07,-3.43,10.1,2.82).map(([u,v])=>[u,v,LZ-.6]),...rect(8.07,-3.68,10.1,3.07).flatMap(([u,v])=>[[u,v,LZ-.35],[u,v,LZ+.1]])]);

// Topgevel aan de straat (foto 2014): opstaande gevelrand 0,45 m boven de pannen, schouders op NAP +5,0, top NAP +8,85, gevel
// 0,45 m dik; gevelbreedte BAG v -3,32 .. 2,81 (6,1 m; foto 6,0 m), symmetrisch om v -0,25.
const VL=-3.32,VR=2.81,VC=(VL+VR)/2,SZ=nap(5.0),PZ=nap(8.85),UG=UF-.45;
const gable=hull([[UG,VL,B],[UF,VL,B],[UG,VR,B],[UF,VR,B],[UG,VL,SZ],[UF,VL,SZ],[UG,VR,SZ],[UF,VR,SZ],[UG,VC,PZ],[UF,VC,PZ]]);
// Schouderstukken: korte horizontale gevelrand aan beide goten, 0,6 m hoog, 0,15 m buiten de muur op een kraag.
const shoulder=(v0,side)=>{const o=v0+side*.15,i=v0-side*.55,pts=[];for(const u of [UG,UF])pts.push([u,v0,SZ-.6],[u,i,SZ-.6],[u,o,SZ-.45],[u,o,SZ+.15],[u,i,SZ+.15]);return hull(pts)};
// Pinakel op de top: voet van 0,9 x 0,9 m tot NAP +9,1 en een vierzijdige naald tot NAP +10,1 (foto: naald met knop ca. 1 m).
const pinBase=hull([[UG-.45,VC-.45,nap(7.5)],[UG-.45,VC+.45,nap(7.5)],[UF,VC-.45,nap(7.5)],[UF,VC+.45,nap(7.5)],
  [UG-.45,VC-.45,nap(9.1)],[UG-.45,VC+.45,nap(9.1)],[UF+.0,VC-.45,nap(9.1)],[UF+.0,VC+.45,nap(9.1)]]);
const UPC=(UG-.45+UF)/2,needle=hull([[UPC-.45,VC-.45,nap(9.1)],[UPC+.45,VC-.45,nap(9.1)],[UPC+.45,VC+.45,nap(9.1)],[UPC-.45,VC+.45,nap(9.1)],[UPC,VC,nap(10.1)]]);
// Lisenen rond het middenveld (foto: grijze omlijsting van 1,6 m breed om deur en hoog venster): reliëf van 0,12 m tot NAP +7,1.
const MW=.85,lis=hull([[UF-.05,VC-MW,B],[UF-.05,VC+MW,B],[UF+.12,VC-MW,B],[UF+.12,VC+MW,B],[UF-.05,VC-MW,nap(6.6)],[UF-.05,VC+MW,nap(6.6)],[UF+.12,VC-MW,nap(6.6)],[UF+.12,VC+MW,nap(6.6)],[UF-.05,VC,nap(7.45)],[UF+.12,VC,nap(7.3)]]);

let solid=union([hall,back,link,linkEdge,gable,shoulder(VL,-1),shoulder(VR,1),pinBase,needle,lis]);

// Blinde nissen: c op de gevel (u, v), n uitwendige normaal, w breedte, z0..z1 NAP; rondboog als spitse top (50°), rechthoekig
// venster met een bovenkant onder 50° naar binnen, zodat de nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const win=(c,n,w,z0,z1,depth=.3)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const [dd,zt] of [[-.3,z1+.36],[depth,z1-1.2*depth]])for(const [s,z] of [[-r,z0],[r,z0],[r,zt],[-r,zt]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const F=[1,0],BK=[-1,0],NE=[0,1],SW=[0,-1],cuts=[];
// Straatgevel (foto 2014, schaal uit de gevelbreedte, maaiveld NAP +1,35): twee rondboogvensters van 1,2 m breed op 1,1..3,1 m,
// hoog rondboogvenster van 1,0 m op 3,25..5,3 m, deur met bovenlicht 1,0 m breed tot 2,55 m.
const FX=UF+.12;
cuts.push(niche([UF,VC-1.95],F,1.2,2.45,4.45),niche([UF,VC+1.95],F,1.2,2.45,4.45),niche([FX,VC],F,1.0,4.6,6.65,.45),win([FX,VC],F,1.0,1.1,3.9,.45));
// Zijgevels van de zaal (geschat: geen foto van de zijkanten; vensters als aan de straat, alleen waar geen buurpand tegenaan staat).
for(const u of [13.6,16.9,20.2,23.4])cuts.push(niche([u,VN],NE,1.2,2.2,4.3));
for(const u of [13.6,16.9])cuts.push(niche([u,VS],SW,1.2,1.9,3.8));
// Achtergevel van de achterzaal (geschat): twee vensters en een venster in de top.
cuts.push(win([.1,-1.6],BK,1.2,2.0,3.6),win([.1,1.2],BK,1.2,2.0,3.6),win([.1,-.2],BK,.9,5.0,6.2));
solid=solid.subtract(union(cuts)).translate([-U0,-V0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels (tuin achter, stroken langs de zijkanten, voortuintje aan de straat).
const gp=[[-.8,-1.6],[-.8,1.4],[2,-4.2],[6,-4.2],[12,-4.1],[17,-4.1],[3,3.6],[9,3.6],[15,3.6],[22,3.6],[26.8,-1.5],[26.8,1.2]].map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'De Ontmoeting Workum',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0104100000127980'],description:'Baptistenkerk (Beth-El) uit 1890: witte topgevel aan de Súd met opstaande gevelrand, schouderstukken, pinakel en drie rondboogvensters, zaal onder een zadeldak van 49° met een schild naar achteren, plat tussenlid en achterzaal met eigen zadeldak; oorsprong in de zaal, X-as zuidoost langs de nok naar de straat.',realWorld:{groundNapM:G,hallRidgeNapM:8.4,hallEavesNapM:[4.46,5.09],hallPitchDeg:49.2,rearRidgeNapM:8.6,linkRoofNapM:4.95,gablePeakNapM:8.85,finialTopNapM:10.1,hallM:[15.9,6.25],rearHallM:[7.97,6.2],built:1890},sources:['https://commons.wikimedia.org/wiki/File:20140529_S%C3%BAd_52_(Baptistenkerk_Beth_El)_Workum_Fr_NL.jpg','https://workum.nl/en/activity/baptist-church-the-little-white-church-on-it-sud','https://www.openstreetmap.org/way/293113725','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0104100000127980','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
