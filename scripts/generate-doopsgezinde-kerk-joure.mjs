import {CrossSection,union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Doopsgezinde kerk Joure (Midstraat 70, 1824; rijksmonument 20836; BAG-bouwjaar 1830): zaalkerk achter een voorplein
// aan de Midstraat, ingeklemd tussen woonhuizen. Aan de straat (noordoost) een bakstenen puntgevel tussen hoekpilasters
// met een middenrisaliet (twee pilasters, twee hoofdgestellen en een fronton), twee hoge rondboogvensters en een
// oculus; op de top een klokkekoepel (vierkante voet, achtkante lantaarn, koepeldak, makelaar). Gepleisterde zijmuren
// met rondboogvensters, achterkant driezijdig gesloten onder schilden.
// Gebouwstelsel: u langs de nok van de achterkant (zuidwest) naar de puntgevel (noordoost), 57,2 graden in RD;
// v naar het noordwesten.
const slug="doopsgezinde-kerk-joure",B=-1.1,O=[182416.333,553453.243],deg=57.2,axis=[+Math.cos(deg*Math.PI/180).toFixed(5),+Math.sin(deg*Math.PI/180).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Hoogtes in m boven het voorplein en de kerkvloer, NAP +2,0 (AHN dtm_05m: voorplein 2,05-2,10, erf ten zuidoosten
// 1,95). Achter de kerk ligt de tuin op NAP +1,0: de voet loopt daarom door tot 1,1 m onder het voorplein, en de
// lader zet die voet (niet z = 0) op het voorplein (groundSamplePoints) min 1,4 m, zodat z = 0 op voorplein - 0,3 valt.
// Schip uit AHN dsm_05m en 3D BAG LoD2.2: goot NAP +8,1 op beide zijmuren, nok NAP +14,75 (dakvlakken 1,48, 56 graden);
// de drie schilden van de achterkant lopen naar een nokpunt op u = -9,14 (3D BAG 14,70).
// BAG-contour 0051100001237228 in het gebouwstelsel, gelijk getrokken op zijmuren v = +-4,5 en de puntgevel u = 10,4.
const W=4.5,GABLE=10.4,E=6.1,RIDGE=12.75,S=(RIDGE-E)/W,APEX=[-9.14,0],OV=.25;
const FP=[[-12.95,-2.35],[-9.33,-W],[GABLE,-W],[GABLE,W],[-9.33,W],[-12.95,2.35]];
const edges=FP.map((p,i)=>{const q=FP[(i+1)%FP.length],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);return {p,q,l,d:[dx/l,dy/l],n:[dy/l,-dx/l]}});
// Dakvlak per muur behalve de puntgevel (rand 2): z = E + s * afstand naar binnen; de schilden gaan door het nokpunt.
const slope=e=>Math.abs(e.n[1])>.999?S:(RIDGE-E)/((e.n[0]*e.p[0]+e.n[1]*e.p[1])-(e.n[0]*APEX[0]+e.n[1]*APEX[1]));
const roofEdges=edges.filter((e,k)=>k!==2);
const planes=roofEdges.map(e=>{const s=slope(e);return [-s*e.n[0],-s*e.n[1],E+s*(e.n[0]*e.p[0]+e.n[1]*e.p[1])]});
const SMAX=Math.max(...roofEdges.map(slope));
// Gootlijst van 0,25 m rondom (foto achterkant) op een kraag van 45 graden; aan de puntgevel geen overstek.
const off=new CrossSection([FP]).offset(OV,'Miter',4).intersect(CrossSection.square([60,40]).translate([GABLE-60,-20])).toPolygons()[0];
const zFas=E-SMAX*OV-.1,zK=zFas-OV;
const nave=trim(hull([...FP.flatMap(([u,v])=>[[u,v,B],[u,v,zK]]),...off.flatMap(([u,v])=>[[u,v,zFas],[u,v,30]])]),planes);
// Puntgevel (frontale RCE-foto 20121028, schaal uit de gevelbreedte 9,0 m; hoogtes boven het voorplein):
// hoekpilasters 0,9 m breed en 0,2 m voor de gevel tot 5,9 m, met een kapiteelblok (hoofdgestel) van 1,2 m breed
// en 0,4 m diep tot 7,0 m op de schouders van de gevel, op een kraag van 45 graden.
const ledge=(v0,v1,z0,z1,d0,d1)=>hull([[GABLE-.1,v0,z0-(d1-d0)],[GABLE-.1,v1,z0-(d1-d0)],[GABLE+d0,v0,z0-(d1-d0)],[GABLE+d0,v1,z0-(d1-d0)],...[z0,z1].flatMap(z=>[[GABLE-.1,v0,z],[GABLE-.1,v1,z],[GABLE+d1,v0,z],[GABLE+d1,v1,z]])]);
const front=[];
for(const s of [-1,1]){
  const [a,b]=s>0?[3.6,W]:[-W,-3.6];
  front.push(prism(rect(GABLE-.1,a,GABLE+.2,b),B,5.9));
  front.push(ledge(s>0?3.45:-4.65,s>0?4.65:-3.45,5.9,7.0,.2,.4));
}
// Middenrisaliet: pilasters 0,55 m breed op v = +-1,2..1,75, 0,25 m voor de gevel; hoofdgestel boven de deur
// 3,3-3,9 m en onder het fronton 6,05-6,7 m (0,35 en 0,4 m diep); fronton tot 7,75 m over 3,9 m breedte.
for(const s of [-1,1])front.push(prism(rect(GABLE-.1,s>0?1.2:-1.75,GABLE+.25,s>0?1.75:-1.2),B,6.05));
front.push(ledge(-1.85,1.85,3.3,3.9,.25,.35),ledge(-1.95,1.95,6.05,6.7,.25,.4));
front.push(hull([GABLE-.1,GABLE+.4].flatMap(u=>[[u,-1.95,6.65],[u,1.95,6.65],[u,0,7.75]])));
// Klokkekoepel op de geveltop (AHN-piek NAP +17,3 op u = 9-10, 3D BAG 17,6): vierkante voet van 1,9 m tot 13,2 m,
// achtkante lantaarn van 1,8 m over de vlakken tot 14,75 m, kroonlijst van 2,1 m op een kraag van 45 graden,
// koepeldak tot 15,65 m (NAP +17,65) en een makelaar als achtkante naald tot 17,0 m.
const CU=9.45,oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=(k+.5)*Math.PI/4;return [CU+r*Math.cos(a),r*Math.sin(a),z]});
const R=(flat)=>flat/2/Math.cos(Math.PI/8);
const cupola=[
  prism(rect(CU-.95,-.95,CU+.95,.95),RIDGE-2,13.2),
  hull([...oct(R(1.8),13.1),...oct(R(1.8),14.75)]),
  hull([...oct(R(1.8),14.6),...oct(R(2.1),14.75),...oct(R(2.1),15.0)]),
  hull([...oct(R(2.0),14.95),...oct(R(1.75),15.3),...oct(R(1.2),15.55),...oct(R(.6),15.65)]),
  hull([...oct(R(.9),15.5),[CU,0,17.0]]),
];
let solid=union([nave,...front,...cupola]);
// Vensters en deuren als blinde nissen met een top van 45 graden (rondbogen benaderd).
const niche=(u,v,n,w,z0,z1,depth=.35)=>{const r=w/2,t=[-n[1],n[0]],p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-.6,depth])p.push([u-n[0]*d+t[0]*a,v-n[1]*d+t[1]*a,b]);return hull(p)};
const cuts=[];
// Puntgevel: twee rondboogvensters 1,6 m breed van 1,25 tot 4,55 m, rondboogvenster in de risaliet 1,25 m breed
// van 3,95 tot 5,6 m, deur 1,4 m breed tot 2,65 m, oculus van 1,5 m op 9,0 m (met spitse bovenkant).
for(const s of [-1,1])cuts.push(niche(GABLE,s*2.75,[1,0],1.6,1.25,4.55));
cuts.push(niche(GABLE+.25,0,[1,0],1.25,3.95,5.6,.6),niche(GABLE+.25,0,[1,0],1.4,0,2.65,.6));
{const r=.75,zc=9.0,p=[];for(let k=0;k<8;k++){const a=k*Math.PI/4;for(const d of [-.3,.3])p.push([GABLE-d,r*Math.cos(a),zc+r*Math.sin(a)])}for(const d of [-.3,.3])p.push([GABLE-d,0,zc+r*Math.SQRT2]);cuts.push(hull(p))}
// Zijmuren: rondboogvensters 1,5 m breed van 1,4 tot 4,9 m (foto achterkant), alleen waar de muur vrij staat:
// zuidoost langs het erf, noordwest boven de lage aanbouw van de buren.
for(const u of [-6.3,-2.5])cuts.push(niche(u,-W,[0,-1],1.5,1.4,4.9));
for(const u of [2.0,6.0])cuts.push(niche(u,W,[0,1],1.5,1.4,4.9));
// Schuine zijden van de achterkant: één rondboogvenster; de achterwand een laag venster met luiken.
for(const k of [0,4]){const e=edges[k];cuts.push(niche((e.p[0]+e.q[0])/2,(e.p[1]+e.q[1])/2,e.n,1.4,1.5,4.7))}
{const e=edges[5];cuts.push(niche((e.p[0]+e.q[0])/2,(e.p[1]+e.q[1])/2,e.n,1.0,.6,2.4))}
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:"Doopsgezinde Kerk Joure",origin:O,xAxis:axis,groundOffsetMetres:-1.4,
  groundSamplePoints:[[12.2,-3],[12.2,0],[12.2,3],[13.5,-2],[13.5,2]],
  replacesBuildings:['NL.IMBAG.Pand.0051100001237228'],
  description:'Zaalkerk uit 1824 achter een voorplein aan de Midstraat: puntgevel met hoekpilasters, middenrisaliet met fronton en klokkekoepel, driezijdig gesloten achterkant onder schilden; X langs de nok van de achterkant naar de puntgevel, hoogtes boven het voorplein.',
  realWorld:{groundNapM:2.05,rearGardenNapM:1.0,eavesNapM:8.1,ridgeNapM:14.75,roofPitchDeg:56,cupolaTopNapM:17.65,planM:[23.35,9.0]},
  sources:['https://reliwiki.nl/index.php/Joure,_Midstraat_70-72_-_Doopsgezinde_Kerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/20836','https://commons.wikimedia.org/wiki/Category:Doopsgezinde_kerk,_Joure','https://commons.wikimedia.org/wiki/File:Midstraat_70,_voorgevel_-_Joure_-_20121028_-_RCE.jpg','https://www.openstreetmap.org/way/287068262','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0051100001237228','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
