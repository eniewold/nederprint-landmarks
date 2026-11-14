import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde kerk van Slochteren, Hoofdweg 108 (rijksmonument 33805, "kerk en toren op verhoogd kerkhof"). De kerk is het
// overgebleven dwarspand van een 13e-eeuwse romanogotische kruiskerk; kap en afwerking zijn van na de brand van 1880. Een
// rechthoekige zaal (9,8 x 22,2 m) onder een steil schilddak, met hoekpilasters, spaarvelden en rondboogvensters, een
// trap voor de ingang in de noordgevel en een aanbouw met zadeldak tegen de oostgevel. 35 m ten westen staat de vrijstaande
// 13e-eeuwse toren (9,5 x 9,4 m) met een zadeldak tussen topgevels, nok NAP +37,2.
// Stelsel: x naar het oosten, y naar het noorden (de nok van de kerk loopt binnen 0,2 graden noord-zuid, AHN en 3D BAG).
// (0, 0) ligt midden in de kerk op RD 249273,85 / 581099,05. z boven NAP +0,85, het laagste maaiveld rond de kerk
// (AHN-DTM: west 0,8..1,0, oost 0,7..1,1, zuid 1,05..1,15). Rond de toren loopt het maaiveld af naar het westen
// (NAP 0,0..1,2); de onderkant ligt daarom 1,4 m onder de modelnul.
// Dakvlakken als planvergelijkingen uit de 3D BAG (LoD2.2), gecontroleerd tegen het AHN4-DSM (0,5 m).
const slug='kerk-slochteren',B=-1.4,G=0.85,O=[249273.85,581099.05],axis=[1,0];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const box=(u0,v0,u1,v1,z1,z0=B)=>prism(rect(u0,v0,u1,v1),z0,z1);

// ---------- kerk ----------
// Muren u -4,9..4,9 (BAG west 268,95, oost 278,5..278,86), v -11,1..11,13 (zuid 87,78..88,15, noord 110,08..110,28).
// Schilddak: nok NAP +15,8 op u 0,15 van v -6,8 tot 6,83 (3D BAG 15,83..15,88, AHN 15,5..15,7); langsvlakken 1,31 (52,5
// graden, AHN 1,3 per m), schilden 1,48 (56 graden). Goten oost NAP +9,6..9,85, west 9,15..9,45, noord en zuid 9,4..9,5.
const UW=-4.9,UE=4.9,VS=-11.1,VN=11.13,RU=0.15,RZ=nap(15.8),KS=1.31,KH=1.48,RS=-6.8,RN=6.83;
const churchRoof=[[-KS,0,RZ+KS*RU],[KS,0,RZ-KS*RU],[0,-KH,RZ+KH*RN],[0,KH,RZ-KH*RS]];
const nave=roofed(rect(UW,VS,UE,VN),churchRoof);
// Hoekpilasters (foto's van alle kanten): 0,35 m voor beide gevels, 1,1 m breed, tot net onder de goot.
const pil=(u,v,su,sv,z)=>box(Math.min(u-su*.75,u+su*.35),Math.min(v-sv*.75,v+sv*.35),Math.max(u-su*.75,u+su*.35),Math.max(v-sv*.75,v+sv*.35),z);
const pilasters=[pil(UW,VS,-1,-1,nap(9.05)),pil(UE,VS,1,-1,nap(9.35)),pil(UW,VN,-1,1,nap(9.05)),pil(UE,VN,1,1,nap(9.35))];
// Aanbouw tegen de oostgevel: u 4,85..8,4, v -2,75..2,55 (BAG); zadeldak oost-west met nok NAP +8,0 op v -0,05 en
// vlakken van 33 graden tot goten NAP +6,3 (3D BAG).
const annex=roofed(rect(4.6,-2.75,8.4,2.55),[[0,-.65,nap(8.0)-.65*.05],[0,.65,nap(8.0)+.65*.05]]);
// Bordes en trap voor de deur in de noordgevel tussen gemetselde wangen (foto's): drempel ca. NAP +2,05, trap tot v 14,6.
const stair=hull([[-1.5,VN-.2,B],[1.5,VN-.2,B],[-1.5,14.6,B],[1.5,14.6,B],[-1.5,VN-.2,1.2],[1.5,VN-.2,1.2],[-1.5,11.9,1.2],[1.5,11.9,1.2],[-1.5,14.6,0],[1.5,14.6,0]]);
let church=union([nave,...pilasters,annex,stair]);

// Vensters, spaarvelden en deuren als blinde nissen van 0,35 m met een spitse bovenkant (45 graden).
// face: 'u-' / 'u+' / 'v-' / 'v+' = buitenkant van een gevel op u = c of v = c; s = midden langs de gevel.
const niche=(face,c,s,w,z0,z1,depth=.35)=>{const r=w/2,o=.1,p=[];const prof=[[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]];
  const sg=face[1]==='-'?1:-1,d0=c-sg*o,d1=c+sg*depth;
  for(const [a,b] of prof)for(const d of [d0,d1])p.push(face[0]==='u'?[d,s+a,b]:[s+a,d,b]);return hull(p)};
const oculus=(face,c,s,zc,r,depth=.35)=>{const o=.1,sg=face[1]==='-'?1:-1,p=[];for(const [a,b] of [[-r,0],[r,0],[0,-r],[0,r]])for(const d of [c-sg*o,c+sg*depth])p.push(face[0]==='u'?[d,s+a,zc+b]:[s+a,d,zc+b]);return hull(p)};
const cuts=[];
// Noordgevel (ingang): rondboogdeur boven de trap, rondboogvenster erboven, twee hoge spaarvelden ernaast.
cuts.push(niche('v+',VN,0,1.6,1.2,4.1),niche('v+',VN,0,1.6,4.9,7.7),niche('v+',VN,-2.65,1.5,1.4,7.7),niche('v+',VN,2.65,1.5,1.4,7.7));
// Zuidgevel: groot rondboogvenster in het midden, twee spaarvelden ernaast.
cuts.push(niche('v-',VS,0,1.9,3.2,7.7),niche('v-',VS,-2.65,1.5,1.4,7.7),niche('v-',VS,2.65,1.5,1.4,7.7));
// Oostgevel: rondboogvenster ten zuiden van de aanbouw, groot venster met een oculus eronder ten noorden ervan, twee
// spaarvelden bij de noordhoek (foto's uit noordoost en oost).
cuts.push(niche('u+',UE,-7.4,1.5,3.4,7.4),niche('u+',UE,5.0,1.9,3.3,7.7),oculus('u+',UE,6.55,2.6,.5),niche('u+',UE,8.75,1.2,2.2,7.4));
// Westgevel (alleen een oude foto uit het noordwesten): oculus bij de noordhoek, drie rondboogvensters, geschat.
cuts.push(oculus('u-',UW,7.7,4.6,.5),niche('u-',UW,5.0,1.7,3.3,7.7),niche('u-',UW,-1.2,1.7,3.3,7.7),niche('u-',UW,-7.4,1.5,3.4,7.4));
// Aanbouw: rondboogvenster en deur in de noordgevel, deur naast de kerk.
cuts.push(niche('v+',2.55,7.2,.9,2.3,3.8),niche('v+',2.55,5.75,1.0,.2,2.6));
church=church.subtract(union(cuts));

// ---------- toren ----------
// BAG-contour 9,51 x 9,40 m, gedraaid 58,77 graden (zijde langs (4,93; 8,13)); hart RD 249239,05 / 581107,035.
// In het torenstelsel: p langs die zijde (naar het noordnoordoosten), q haaks links (west-noordwest). De nok loopt langs q
// op p 0 (AHN: beide dakvlakken snijden op NAP +37,21), dakvlakken 1,67 (59 graden, 3D BAG 58,7), goten NAP +29,3;
// topgevels naar het west-noordwesten en oost-zuidoosten. Geen meetbare versmalling naar boven in het AHN.
const TA=Math.atan2(8.13,4.93)*180/Math.PI,TC=[249239.05-O[0],581107.035-O[1]],PW=4.755,QW=4.7,TR=nap(37.2),TK=1.67;
let tower=roofed(rect(-PW,-QW,PW,QW),[[-TK,0,TR],[TK,0,TR]]);
const tcuts=[];
// Galmgaten: per zijde twee spitsboognissen naast elkaar boven in de toren (foto's uit zuid, oost en west).
for(const [f,c] of [['u-',-PW],['u+',PW],['v-',-QW],['v+',QW]])tcuts.push(niche(f,c,-.85,.9,nap(23.2),nap(25.6)),niche(f,c,.85,.9,nap(23.2),nap(25.6)));
// Daaronder op elke zijde een enkele lichtspleet als nis.
for(const [f,c] of [['u-',-PW],['u+',PW],['v-',-QW],['v+',QW]])tcuts.push(niche(f,c,0,.9,nap(17.6),nap(20.0)));
// Spaarvelden in de topgevels.
for(const [f,c] of [['v-',-QW],['v+',QW]])tcuts.push(niche(f,c,-1.5,1.0,nap(29.6),nap(32.4)),niche(f,c,1.5,1.0,nap(29.6),nap(32.4)),niche(f,c,0,1.0,nap(30.2),nap(34.4)));
// Deur in de zuidzijde (p-): rondboog, foto uit het zuiden.
tcuts.push(niche('u-',-PW,0,1.2,nap(.9),nap(3.4)));
tower=tower.subtract(union(tcuts)).rotate([0,0,TA]).translate([TC[0],TC[1],0]);

for(const [n,s] of [['kerk',church],['toren',tower]]){if(process.argv.includes('--components'))for(const c of s.decompose())console.log(n,'component',c.volume(),c.boundingBox());if(process.argv.includes('--down'))console.log(n,downFaces(s,B));}
// Maaiveldpunten 0,6..0,8 m buiten de muren van de kerk: langs beide langsgevels, voor de zuidgevel en naast de trap.
const gs=[[-5.7,-8],[-5.7,-3],[-5.7,3],[-5.7,8],[5.7,-8],[5.7,-5],[5.7,5],[5.7,9],[-3,-11.9],[3,-11.9],[-3.6,11.9],[3.6,11.9]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',church],['building:toren',tower]],catalog:{name:'Kerk Slochteren',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gs,
  replacesBuildings:['NL.IMBAG.Pand.0040100000008621','NL.IMBAG.Pand.0040100000009018'],
  description:'Hervormde kerk van Slochteren: het dwarspand van een 13e-eeuwse kruiskerk onder een steil schilddak met hoekpilasters, spaarvelden, ingangstrap en oostelijke aanbouw, en de vrijstaande 13e-eeuwse toren met zadeldak tussen topgevels 35 m westelijker; oorsprong midden in de kerk, +X naar het oosten.',
  realWorld:{groundNapM:G,churchSizeM:[9.8,22.23],churchRidgeNapM:15.8,churchEavesNapM:[9.15,9.85],churchRoofPitchDeg:[52.5,56],annexRidgeNapM:8.0,annexEavesNapM:6.3,towerSizeM:[9.51,9.4],towerRidgeNapM:37.2,towerEavesNapM:29.3,towerRoofPitchDeg:59,towerGroundNapM:[0,1.2],churchBuiltYear:1200,towerBuiltYear:1300,rebuiltAfterFire:1880,rijksmonument:33805},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/33805','https://reliwiki.nl/index.php/Slochteren,_Hoofdweg_108_-_Protestantse_Kerk','https://nl.wikipedia.org/wiki/Kerk_van_Slochteren','https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Slochteren)','https://www.openstreetmap.org/way/280191047','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0040100000008621','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0040100000009018','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
