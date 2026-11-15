// Waalse kerk (Franse kerk), Sint Pietersstraat, Maastricht.
// Sobere barokke kerk van Nicolas Comhaire (1732-1733), deels boven de Jeker gebouwd. Plattegrond van
// een twaalfhoekige centraalbouw: een rechthoekig middendeel met aan noord- en zuidzijde een
// vijfzijdige uitbouw, alles onder één leien schilddak van circa 47 graden met dakkapellen. Aan de
// straat (oost) een bakstenen toren van 10 x 10 m met schilddak, waarvan de nok als dwarskap
// doorloopt tot de nok van de kerk, en een dakruiter met open lantaarn, uivormige helm en spits.
// Aan de westzijde een lessenaarsaanbouw tegen de kerk en lage delen aan de Tafelstraat.
// Bouwstelsel (u, v): u langs de kerkas naar de toren (oost, 18,25 graden linksom van RD-oost,
// gemeten aan de zijden van de uitbouwen en de torengevel in de BAG), v naar het noorden;
// oorsprong in het midden van de twaalfhoek op maaiveld NAP +47,4 m (Sint Pietersstraat).
// Maten uit BAG (contour), AHN dsm_05m (goten, nok, dakvlakken, toren, dakruiter), 3D BAG
// (dakhellingen) en foto's (vensters, deur, dakkapellen, dakruiter).
import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='waalse-kerk-maastricht',B=-.3;
const TH=18.25*Math.PI/180,EX=[Math.cos(TH),Math.sin(TH)];
const O=[176473.94,317389.67];
// z <= a u + b v + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z0,z1=40)=>{let s=prism(poly,z0,z1);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// convexe veelhoek (linksom) evenwijdig naar buiten verschuiven
const offset=(poly,d)=>{const L=poly.map((p,i)=>{const q=poly[(i+1)%poly.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=[(q[1]-p[1])/l,-(q[0]-p[0])/l];return {n,c:n[0]*p[0]+n[1]*p[1]+d}});
  return L.map((e,i)=>{const f=L[(i+L.length-1)%L.length],det=f.n[0]*e.n[1]-f.n[1]*e.n[0];return [(f.c*e.n[1]-e.c*f.n[1])/det,(f.n[0]*e.c-e.n[0]*f.c)/det]})};
// dakvlakken met gelijke helling k vanaf goothoogte e langs elke zijde van een convexe veelhoek
const eavesPlanes=(poly,e,k)=>poly.map((p,i)=>{const q=poly[(i+1)%poly.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),n=[-(q[1]-p[1])/l,(q[0]-p[0])/l];return [k*n[0],k*n[1],e-k*(n[0]*p[0]+n[1]*p[1])]});
const zAt=(planes,u,v)=>Math.min(...planes.map(([a,b,c])=>a*u+b*v+c));
// blinde nis in een gevel: c op het geveloppervlak, n buitennormaal; boogtop onder 50 graden
const niche=([cu,cv],[nu,nv],w,z0,z1,depth=.35)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const r=w/2,t=[-nv,nu],p=[];for(const [a,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[-r,z1-1.2*r],[0,z1]])for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// achthoek met platte zijden langs u en v, apothema a
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,k)=>{const ang=(22.5+45*k)*Math.PI/180,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(ang),cv+r*Math.sin(ang),z]});
const sq=(cu,cv,h,z)=>[[cu-h,cv-h,z],[cu+h,cv-h,z],[cu+h,cv+h,z],[cu-h,cv+h,z]];

// Kerk: twaalfhoek uit een middendeel van 17,2 x 9,7 m en twee vijfzijdige uitbouwen (zijden circa
// 5,3 m, middelpunten v ±4,85, apothema circa 8,15 m). Muren tot 14,05 m, kroonlijst onder 45 graden
// tot 0,45 m buiten de muur op 14,5 m, dakvlakken 46,7 graden (AHN: 46,5-49,7); nok 24,1 m.
const Q=[[2.67,12.95],[7.0,9.9],[8.6,4.85]];
const nave=[[-8.6,4.85],[-8.6,-4.85],[-7.0,-9.9],[-2.67,-12.95],[2.67,-12.95],[7.0,-9.9],[8.6,-4.85],[8.6,4.85],[7.0,9.9],[2.67,12.95],[-2.67,12.95],[-7.0,9.9]];
const WALL=14.05,EAVE=14.5,K=1.06,OV=.45;
const naveOff=offset(nave,OV),navePlanes=eavesPlanes(naveOff,EAVE,K);
const walls=prism(nave,B,EAVE);
const cornice=hull([...nave.map(([u,v])=>[u,v,WALL]),...naveOff.map(([u,v])=>[u,v,EAVE])]);
const roof=roofed(naveOff,navePlanes,EAVE-.05);
// westmuur: het middendeel steekt aan de westzijde 1,05 m verder uit, plat tot goothoogte
const westWall=union([prism(rect(-9.65,-5.0,-8.5,5.0),B,EAVE),hull([...rect(-9.65,-5.0,-8.5,5.0).map(([u,v])=>[u,v,WALL]),...rect(-10.1,-5.0,-8.5,5.0).map(([u,v])=>[u,v,EAVE])])]);

// Dakkapellen: één op de buitenste en de middelste zijde van elke uitbouw (luchtfoto, foto's).
const facets=[];for(let i=0;i<nave.length;i++){const p=nave[i],q=nave[(i+1)%nave.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]);facets.push({m:[(p[0]+q[0])/2,(p[1]+q[1])/2],n:[(q[1]-p[1])/l,-(q[0]-p[0])/l],l})}
const bayFacets=facets.filter(f=>Math.abs(f.n[1])>.2);
const dormer=([mu,mv],[nu,nv],inset,w,h,planes,back=2.2,ridge=.45)=>{
  const t=[-nv,nu],P=(a,d,z)=>[mu+a*t[0]-d*nu,mv+a*t[1]-d*nv,z],zr=zAt(planes,mu-inset*nu,mv-inset*nv),p=[];
  for(const a of [-w/2,w/2])for(const d of [inset,inset+back])p.push(P(a,d,zr-.4),P(a,d,zr+h));
  for(const d of [inset,inset+back])p.push(P(0,d,zr+h+ridge));
  return hull(p);
};
const dormers=bayFacets.filter(f=>Math.abs(f.n[0])>.9||Math.abs(f.n[0])<.1).map(f=>dormer(f.m,f.n,1.6,1.0,1.1,navePlanes));

// Toren: 10,25 x 10 m (gevel u 14,25), muren tot 18,1 m met kroonlijst tot 18,5 m; schilddak
// 46,7 graden met de nok (24,2 m) als dwarskap tot de kerknok en een steiler oostschild (50 graden).
const TU0=4.0,TU1=14.25,TW=5.0,TEAVE=18.5;
const tower=prism(rect(TU0,-TW,TU1,TW),B,TEAVE);
const tCornice=hull([...rect(TU0,-TW,TU1,TW).map(([u,v])=>[u,v,TEAVE-.4]),...rect(TU0-.4,-TW-.4,TU1+.4,TW+.4).map(([u,v])=>[u,v,TEAVE])]);
const towerPlanes=[[0,-K,TEAVE+K*(TW+.4)],[0,K,TEAVE+K*(TW+.4)],[-1.2,0,TEAVE+1.2*(TU1+.4)]];
const tRoof=roofed(rect(0,-TW-.4,TU1+.4,TW+.4),towerPlanes,TEAVE-.05);
// dakkapel in het oostschild van de toren
const tDormer=dormer([TU1+.4,0],[1,0],1.8,.95,1.0,towerPlanes,1.8,.4);
// Dakruiter (AHN: midden u 9,2, helm 2,9 m breed, hoogste cel 31,4 m; verhoudingen van foto's):
// vierkante leien voet 2,3 m tot 25,6 m, achtkante lantaarn tot 27,2 m, uivormige helm (uitkraging
// onder 39 graden) tot 28,5 m breed en dan ingesnoerd, achtkante naaldspits tot 32,2 m.
const LC=[9.2,0];
const lantern=union([
  prism(rect(LC[0]-1.15,-1.15,LC[0]+1.15,1.15),21.5,25.6),
  hull([...sq(LC[0],0,1.15,25.59),...oct(LC[0],0,1.0,25.95)]),
  hull([...oct(LC[0],0,1.0,25.6),...oct(LC[0],0,1.0,27.2)]),
  hull([...oct(LC[0],0,1.0,27.19),...oct(LC[0],0,1.45,27.75),...oct(LC[0],0,1.45,28.5),...oct(LC[0],0,.45,29.7)]),
  hull([...oct(LC[0],0,.45,29.69),[LC[0],0,32.2]]),
]);

// Westelijke aanbouw: lessenaarsdak 42 graden tegen de kerk (9,9 m aan de westmuur, 4,75 m aan
// de goot) met een schild naar de Tafelstraat en een dakkapel; lage delen aan de straat.
const annexPlanes=[[.909,0,18.66],[0,-.9,15.4]];
const annex=roofed([[-15.3,-.4],[-9.6,-2.4],[-9.6,5.0],[-8.4,5.0],[-6.9,10.4],[-15.3,10.4]],annexPlanes,B);
const annexDormer=dormer([-15.3,5.2],[-1,0],.3,1.2,1.25,annexPlanes,2.6,.45);
const annexN=roofed(rect(-15.35,10.35,-9.6,11.95),[[0,-.5,11.0]],B);
const annexNE=prism([[-9.65,4.85],[-9.65,12.0],[-7.9,12.25],[-2.67,12.95],[-7.0,9.9],[-8.6,4.85]],B,3.5);

let solid=union([walls,cornice,roof,westWall,...dormers,tower,tCornice,tRoof,tDormer,lantern,annex,annexDormer,annexN,annexNE]);

const cuts=[];
// kerk: hoge rondboogvensters (2,0 m breed, borstwering 3,5 m, top 9,6 m) in elke zijde van de
// uitbouwen; in de westmuur een venster boven de aanbouw (bestektekening Comhaire)
for(const f of bayFacets)cuts.push(niche(f.m,f.n,2.0,3.5,9.6));
cuts.push(niche([-9.65,0],[-1,0],1.9,10.4,13.6));
// toren: deur met stenen omlijsting, hoge blinde nis met venster, gekoppeld galmvenster bovenin
cuts.push(niche([TU1+.3,0],[1,0],1.9,B,4.1,.6),niche([TU1,0],[1,0],2.3,5.4,12.9,.3));
// (het gekoppelde venster onder één ontlastingsboog als één nis: de middenstijl is dunner dan 0,9 m)
for(const [p,n] of [[[TU1,0],[1,0]],[[9.2,TW],[0,1]],[[9.2,-TW],[0,-1]]])cuts.push(niche(p,n,2.2,15.2,18.0));
// westelijke aanbouw: deur aan de Tafelstraat
cuts.push(niche([-12.6,11.95],[0,1],1.2,B,2.8,.4));
const surround=prism(rect(TU1-.05,-1.6,TU1+.3,1.6),B,4.9);
solid=union([solid,surround]).subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Buurpanden: de PDOK-reconstructie van de twee panden tegen de zuidelijke uitbouw nam punten van de
// kerkgoot mee en zette een wand tot 15 m (AHN-mediaan 7,8 en 10,3 m) tegen de kerk. Ze staan
// daarom in replacesBuildings en zijn hier eenvoudige blokken op de AHN-hoogte binnen hun BAG-contour,
// zonder het deel dat de kerk zelf inneemt.
const pand20383=[[-10.95,-25.97],[-13.91,-25.03],[-8.04,-13.83],[-6.88,-9.61],[-8.14,-4.84],[-9.59,-5.12],[-11.62,-12.12],[-12.35,-13.27],[-15.59,-11.55],[-16.62,-12.05],[-17.04,-11.81],[-20.02,-16.67],[-25.07,-13.56],[-25.73,-14.66],[-27.57,-13.68],[-28.68,-15.44],[-23.72,-18.67],[-26.13,-24.56],[-26.93,-26.52],[-21.59,-28.31],[-20.75,-26.66],[-18.72,-27.49],[-19.39,-29.05],[-9.87,-32.15],[-8.39,-26.81]];
const pand20632=[[12.25,-22.49],[13.78,-9.99],[8.29,-8.82],[7.32,-8.62],[7.22,-10.29],[2.62,-13.01],[-2.74,-12.87],[-6.88,-9.61],[-8.04,-13.83],[-0.22,-17.06],[-0.64,-18.41]];
// 20383: lage delen 4,5 m, plat dak tegen de kerk 7,0 m, huis 8,7 m
const n20383=union([prism(pand20383,B,4.5),prism(pand20383,B,12).intersect(union([prism([[-9.6,-5.1],[-8.1,-4.8],[-6.9,-9.6],[-7.6,-12.5],[-11.9,-12.5],[-11.6,-12.1]],B,7.0),prism([[-21.8,-13.1],[-19.6,-31.1],[-8.2,-29.7],[-10.4,-11.7]],B,8.7)]))]);
// 20632: lage delen 4,2 m, huis met zadeldak (goot 10,0 m, nok 12,4 m) langs zijn lange as
const n20632=union([prism(pand20632,B,4.2),prism(pand20632,B,13).intersect(roofed([[11.6,-22.0],[13.5,-13.8],[1.7,-11.1],[-0.2,-19.3]],[[-.127,-.557,4.03],[.127,.557,20.77]],B))]);
const neighbours=union([n20383,n20632]).subtract(solid);
if(process.argv.includes('--components'))for(const c of neighbours.decompose())console.log('buurpand',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid],['building:buurpanden',neighbours]],catalog:{name:'Waalse kerk Maastricht',origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.3,
  groundSamplePoints:[[15.1,-3],[15.1,3],[11.5,5.8],[5.3,12.1],[0,13.75],[-6,13.4],[-12.5,12.8],[-16.1,5],[-5.3,-12.1],[0,-13.75],[5.3,-12.1],[11.5,-5.8]],
  replacesBuildings:['NL.IMBAG.Pand.0935100000020578','NL.IMBAG.Pand.0935100000020383','NL.IMBAG.Pand.0935100000020632'],
  description:'Barokke twaalfhoekige centraalbouw van Comhaire (1732-1733) onder één schilddak, met toren, dakruiter en uivormige helm aan de Sint Pietersstraat en een aanbouw aan de Tafelstraat, plus de twee buurpanden tegen de zuidelijke uitbouw als eenvoudige blokken; oorsprong in het midden van de twaalfhoek op maaiveld, +X langs de as naar de toren (oost).',
  realWorld:{groundNapM:47.4,naveEavesNapM:61.9,naveRidgeNapM:71.5,towerEavesNapM:65.9,towerRidgeNapM:71.6,lanternTopNapM:79.6,lengthM:23.9,widthM:25.9},
  sources:['https://nl.wikipedia.org/wiki/Waalse_kerk_(Maastricht)','https://www.wikidata.org/wiki/Q7477910','https://www.openstreetmap.org/way/275825526','https://monumentenregister.cultureelerfgoed.nl/monumenten/27478','https://commons.wikimedia.org/wiki/Category:Waalse_Kerk_(Maastricht)','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000020578','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
