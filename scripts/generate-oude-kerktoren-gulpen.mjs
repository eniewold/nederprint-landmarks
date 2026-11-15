import {union,hull,prism,rect,writeLandmark,downFaces,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Oude Kerktoren Gulpen: romaanse toren (11e-13e eeuw) van de in 1924 gesloopte Sint-Petruskerk, met de
// pastorie van 1732 tegen twee zijden, een lessenaarsaanbouw en een schuine steunbeer. Eén BAG-pand.
// Gebouwstelsel (u, v): u langs 31,7 graden (RD), v 90 graden linksom; oorsprong RD [190480, 314238],
// z = 0 op NAP +105,3 m (3D BAG-maaiveld, laagste kant bij de tuin). Dakvlakken z = a u + b v + c uit de
// 3D BAG (LoD2.2, AHN5 2024) en gecontroleerd tegen het AHN-DSM 0,5 m.
const slug='oude-kerktoren-gulpen',B=-.3,NAP=105.3,TC=[3.2,5.1];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Toren: 8,0 x 8,4 m, goot NAP +122,0, top tentdak NAP +126,7 (kruis weggelaten).
const T={u0:-.8,u1:7.2,v0:.9,v1:9.3,eave:122.0-NAP,apex:126.7-NAP};
const ring=(u0,v0,u1,v1,z)=>[[u0,v0,z],[u1,v0,z],[u1,v1,z],[u0,v1,z]];
const towerShaft=prism(rect(T.u0,T.v0,T.u1,T.v1),B,T.eave);
const lip=.4,towerEave=hull([...ring(T.u0,T.v0,T.u1,T.v1,T.eave-lip),...ring(T.u0-lip,T.v0-lip,T.u1+lip,T.v1+lip,T.eave),...ring(T.u0-lip,T.v0-lip,T.u1+lip,T.v1+lip,T.eave+.15)]);
const towerRoof=hull([...ring(T.u0-lip,T.v0-lip,T.u1+lip,T.v1+lip,T.eave+.15),[TC[0],TC[1],T.apex]]);
// Schuine steunbeer op de westhoek, in het verlengde van de westmuur naar het kerkhof (noordnoordwest).
const buttress=roofed(rect(-.8,T.v1-.2,.6,14.0),[[0,-1.234,10.5+1.234*T.v1]]);
// Lessenaarsaanbouw tegen de westmuur van de toren, pannendak van NAP +115,5 naar +110,8.
const leanTo=roofed(rect(-6.2,3.0,-.8,10.4),[[.871,0,116.19-NAP]]);
// Pastorie (1732): westvleugel met schilddak en nok langs v op u = -2,9 (NAP +117,5),
const PW=[.827,0,119.90-NAP],PE=[-.669,0,115.60-NAP],PN=[0,-.638,117.08-NAP],PS=[0,.639,122.11-NAP];
const westWing=roofed(rect(-6.2,-11.6,2.6,3.1),[PW,PE,PN,PS]);
// dwarsvleugel met nok tegen de zuidmuur van de toren (NAP +117,85) en een topgevel aan de oostkant,
const PC=[0,.586,117.38-NAP];
const crossWing=union([roofed(rect(-.8,-4.6,6.8,T.v0+.05),[PC]),roofed(rect(-1.9,-4.6,-.8,3.1),[PC,PN])]);
// lager zuidoostdeel met schilddak (nok NAP +114,9) en een plat dakterras op NAP +110,3 ertussen.
const southEast=roofed(rect(.5,-11.6,6.8,-7.7),[[0,-.49,110.35-NAP],[0,.558,120.08-NAP],[-.536,.094,118.15-NAP]]);
const terrace=prism(rect(2.5,-7.8,6.8,-4.5),B,110.3-NAP);
let solid=union([towerShaft,towerEave,towerRoof,buttress,leanTo,westWing,crossWing,southEast,terrace]);
// Blinde nissen (0,35 m diep, spitse bovenkant): galmgaten, torenvensters, deur, vensters van de pastorie.
const niche=(x,y,w,z0,z1,angle=0,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);return hull(p).rotate([0,0,angle]).translate([x,y,0])};
const cuts=[],e=.05;
for (const du of [-2.2,2.2]) cuts.push(niche(TC[0]+du,T.v0-e,1,13.3,15.2),niche(TC[0]+du,T.v1+e,1,13.3,15.2,180));
for (const dv of [-2.2,2.2]) cuts.push(niche(T.u1+e,TC[1]+dv,1,13.3,15.2,90),niche(T.u0-e,TC[1]+dv,1,13.3,15.2,-90));
cuts.push(niche(T.u1+e,TC[1],.9,9.2,10.6,90),niche(T.u1+e,TC[1],1.4,1.0,3.6,90),niche(T.u0-e,TC[1],.9,11.0,12.4,-90),niche(TC[0],T.v1+e,.9,9.2,10.6,180),niche(TC[0],T.v1+e,.9,5.4,6.8,180));
for (const v of [-9.6,-7.3,-5.0,-2.7]) for (const z of [2.2,5.4]) cuts.push(niche(-6.2-e,v,1,z,z+1.6,-90));
for (const u of [-4.6,-2.2,-.1]) for (const z of [1.4,4.6]) cuts.push(niche(u,-11.6-e,1,z,z+1.6));
for (const u of [2.4,4.8]) for (const z of [1.4,4.6]) cuts.push(niche(u,-11.6-e,1,z,z+1.6));
for (const v of [-10.4,-8.8,-3.4,-1.2]) for (const z of [1.4,4.6]) cuts.push(niche(6.8+e,v,1,z,z+1.6,90));
cuts.push(niche(-6.2-e,6.6,1.1,1.8,4.1,-90));
solid=solid.subtract(union(cuts)).translate([-TC[0],-TC[1],0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(downFaces(solid,B));
// Maaiveldpunten 0,7 m buiten de muren (model-xy); het laagste ligt aan de tuinkant in het zuidoosten.
const gp=[[-4,-12.3],[0,-12.3],[4,-12.3],[7.5,-9],[7.5,-3],[7.9,3],[7.9,7],[-6.9,-9],[-6.9,-3],[-6.9,6],[3.5,10.1],[1.3,12]].map(([u,v])=>[+(u-TC[0]).toFixed(2),+(v-TC[1]).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerktoren',solid]],catalog:{name:'Oude Kerktoren Gulpen',origin:[190480.04,314244.02],xAxis:[.8508,.5255],groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.1729100001039932'],description:'Romaanse toren met tentdak, pastorie van 1732 tegen twee zijden, lessenaarsaanbouw en schuine steunbeer; oorsprong in het hart van de toren, X-as langs de oostgevel naar het noordoosten.',realWorld:{groundNapM:NAP,towerEaveNapM:122.0,towerApexNapM:126.7,towerPlanM:[8.0,8.4],pastorieRidgeNapM:117.85,cemeteryNorthNapM:108.5},sources:['https://nl.wikipedia.org/wiki/Kerktoren_van_Gulpen','https://monumentenregister.cultureelerfgoed.nl/monumenten/18826','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1729100001039932','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://commons.wikimedia.org/wiki/Category:Kerktoren_van_Gulpen']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
