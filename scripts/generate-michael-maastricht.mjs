// Sint-Michaëlkerk, Heugem (Maastricht).
// Zaalkerk met een 18de-eeuwse fronttoren, een neoromaans koor met drie absiden van Jos Hollman (1905)
// en een schip met geknikt zadeldak van Frits Peutz (1960-1961), dat het schip van 1851 verving.
// Bouwstelsel (u, v): u langs de as naar het koor (oost, 7,5 graden rechtsom van RD-oost),
// v naar het noorden; hoogtes t.o.v. maaiveld NAP +48,15 m. Maten uit BAG, 3D BAG (LoD2.2,
// dakvlakken als planvergelijkingen) en AHN dsm_05m; vensters, deuren en torendak uit foto's.
import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='michael-maastricht',B=-.3;
const TH=-7.5*Math.PI/180,EX=[Math.cos(TH),Math.sin(TH)],EY=[-Math.sin(TH),Math.cos(TH)];
const U0=13,V0=0,P0=[177290,315548];
const O=[+(P0[0]+U0*EX[0]+V0*EY[0]).toFixed(2),+(P0[1]+U0*EX[1]+V0*EY[1]).toFixed(2)];
// z <= a u + b v + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// blinde rondboognis met spitse top in een gevel: c op het geveloppervlak, n buitennormaal
const niche=([cu,cv],[nu,nv],w,z0,z1,depth=.4)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const r=w/2,t=[-nv,nu],p=[];for(const [a,z] of [[-r,z0],[r,z0],[r,z1-1.1*r],[-r,z1-1.1*r],[0,z1]])for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
const ring=(c,r,n,z,ph=0)=>circle(c,r,n,ph).map(([x,y])=>[x,y,z]);

// Schip (Peutz 1960): muren v -11,3 en 11,4, goot circa 6,7 m, geknikt zadeldak met nok 15,35 m.
// Bovenste dakvlakken 41 en 42 graden, onderste 31 (noord) en 33 graden (zuid); de knik ligt
// asymmetrisch op v 6,6 (noord) en v -5,35 (zuid), zoals in de 3D BAG en het AHN-dwarsprofiel.
const RIDGE=15.35,KN=6.6,KS=-5.35;
const upper=[[0,-.87,RIDGE],[0,.9,RIDGE]];
const lowerN=[0,-.59,RIDGE-.87*KN+.59*KN],lowerS=[0,.66,RIDGE+.9*KS-.66*KS];
const nave=union([roofed(rect(-.1,KS-.2,26.6,KN+.2),upper),roofed(rect(-.1,KN,26.6,11.4),[lowerN]),roofed(rect(-.1,-11.3,26.6,KS),[lowerS])]);
// Koor (Hollman 1905) onder hetzelfde bovendak, muren v -3,7 en 3,7, oostgevel u 33,0.
const choir=roofed(rect(26.4,-3.7,33,3.7),upper);
// Halfronde hoofdabsis met kegeldak en overstekende goot (kraag onder 45 graden).
const AC=[33,0],AR=3.2;
const apse=prism(circle(AC,AR,32),B,9.2);
const apseRoof=union([hull([...ring(AC,AR,32,9.15),...ring(AC,AR+.3,32,9.45),...ring(AC,AR+.3,32,9.6)]),hull([...ring(AC,AR+.3,32,9.6),[AC[0],AC[1],12.35]])]);
// Zijkapellen naast het koor met lessenaarsdak tegen de koormuur, en de twee kleine absiden.
const chapelN=roofed(rect(26.4,3.6,32.4,7.7),[[0,-.368,9.47]]);
const chapelS=roofed(rect(26.4,-7.3,32.4,-3.6),[[0,.394,9.44]]);
const sideApse=(c)=>union([prism(circle(c,1.95,24),B,5.75),hull([...ring(c,1.95,24,5.7),...ring(c,2.2,24,5.95),...ring(c,2.2,24,6.05)]),hull([...ring(c,2.2,24,6.05),[c[0],c[1],6.8]])]);
const apseN=sideApse([32.4,5.45]),apseS=sideApse([32.4,-5.5]);
// Sacristie en opslag: dwarse vleugels met zadeldak (nok langs v, 5,75 m; goot 4,05 m).
const wingN=roofed(rect(26.4,7.5,32.1,16),[[.58,0,5.75-.58*29.25],[-.58,0,5.75+.58*29.25]]);
const wingS=roofed(rect(26.2,-14.5,32,-7.1),[[.58,0,5.75-.58*29.1],[-.58,0,5.75+.58*29.1]]);
// Schoorsteen in de zuidoosthoek van het schip.
const chimney=prism(rect(26.2,-8.4,27.2,-7.4),B,11.75);
// Lage aanbouwen naast de toren met lessenaarsdak tegen de toren.
const annexN=roofed(rect(-3.3,2.9,0,7.4),[[0,-.596,9.4]]);
const annexS=roofed(rect(-3.63,-7.3,0,-2.9),[[0,.594,9.26]]);

// Fronttoren (18de eeuw): 6,2 x 6,2 m, hart (-2,78; 0,05), muren tot 15,5 m, overstekende bakgoot
// (kraag onder 45 graden tot 0,5 m buiten de muur), vierzijdig klokvormig dak: onderste deel 46 graden
// tot 18,25 m, daarboven een steile naald tot 22,85 m.
const TC=[-2.78,.05],TH2=3.1;
const sq=(h,z)=>[[TC[0]-h,TC[1]-h,z],[TC[0]+h,TC[1]-h,z],[TC[0]+h,TC[1]+h,z],[TC[0]-h,TC[1]+h,z]];
let tower=prism(rect(TC[0]-TH2,TC[1]-TH2,TC[0]+TH2,TC[1]+TH2),B,15.6);
const tcuts=[];
// galmgaten aan drie zijden (noord, west, zuid), ingang en rondboogvenster in de westgevel
for(const [c,n] of [[[TC[0],TC[1]+TH2],[0,1]],[[TC[0]-TH2,TC[1]],[-1,0]],[[TC[0],TC[1]-TH2],[0,-1]]])tcuts.push(niche(c,n,1.1,12.4,14.6,.4));
tcuts.push(niche([TC[0]-TH2,TC[1]],[-1,0],2,B,3.4,.5),niche([TC[0]-TH2,TC[1]],[-1,0],1.3,4.6,7.2,.4));
tower=tower.subtract(union(tcuts));
const towerRoof=union([hull([...sq(TH2,15.5),...sq(3.6,16),...sq(3.6,16.15)]),hull([...sq(3.6,16.15),...sq(1.6,18.25)]),hull([...sq(1.6,18.25),[TC[0],TC[1],22.85]])]);

let solid=union([nave,choir,apse,apseRoof,chapelN,chapelS,apseN,apseS,wingN,wingS,chimney,annexN,annexS,tower,towerRoof]);
const cuts=[];
// vijf hoge rondboogvensters in elke langsgevel van het schip
for(const u of [3.6,8.6,13.6,18.6,23.6])cuts.push(niche([u,11.4],[0,1],1.9,2.4,6.2),niche([u,-11.3],[0,-1],1.9,2.4,6.2));
// zij-ingangen in de westgevel en vensters in de aanbouwen
for(const v of [9.4,-9.3])cuts.push(niche([-.1,v],[-1,0],1.6,B,2.9,.5));
cuts.push(niche([-3.3,5.2],[-1,0],1.2,1.4,3.6),niche([-3.63,-5.1],[-1,0],1.2,1.4,3.6));
// koor: venster boven de zijkapellen, drie vensters in de hoofdabsis, één per zijabsis
for(const v of [3.7,-3.7])cuts.push(niche([29.5,v],[0,Math.sign(v)],1.1,8.9,11.3,.35));
for(const a of [0,50,-50]){const r=a*Math.PI/180,n=[Math.cos(r),Math.sin(r)];cuts.push(niche([AC[0]+AR*n[0],AC[1]+AR*n[1]],n,1.1,4.3,8,.35))}
for(const c of [[32.4,5.45],[32.4,-5.5]])cuts.push(niche([c[0]+1.95,c[1]],[1,0],.9,2.3,4.7,.35));
// noordgevel van de sacristievleugel met beeldnis, deuren in de westgevels van de vleugels
cuts.push(niche([29.25,16],[0,1],1.5,.6,3.7,.6),niche([26.4,13.8],[-1,0],1.4,B,2.5,.4),niche([26.2,-12.9],[-1,0],1.4,B,2.5,.4));
solid=solid.subtract(union(cuts)).translate([-U0,-V0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
const S=(u,v)=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Michaëlkerk Maastricht',origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.3,
  groundSamplePoints:[S(-6.6,0),S(-4.3,5.5),S(-4.6,-5.5),S(-.9,9.5),S(-.9,-9.5),S(6,12.2),S(24,12.2),S(37,0),S(6,-12.1),S(16,-12.1),S(24,-12.1),S(29,16.8)],
  replacesBuildings:['NL.IMBAG.Pand.0935100000024320'],
  description:'Sint-Michaëlkerk in Heugem: 18de-eeuwse fronttoren met klokvormig dak, schip van Peutz (1961) met geknikt zadeldak en neoromaans koor met drie absiden (1905); oorsprong midden schip op maaiveld, +X langs de as naar het koor (oost).',
  realWorld:{groundNapM:48.15,naveRidgeNapM:63.5,naveEavesNapM:54.9,choirRidgeNapM:63.5,apseRidgeNapM:60.5,towerEavesNapM:64.3,towerTopNapM:71.0,lengthM:42.1,widthM:30.5},
  sources:['https://www.kerkgebouwen-in-limburg.nl/view.jsp?content=620','https://www.openstreetmap.org/way/274949617','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000024320','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
