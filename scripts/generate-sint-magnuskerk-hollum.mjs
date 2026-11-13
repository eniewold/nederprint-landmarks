import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Laatgotische eenbeukige kerk (15e eeuw, herstel 1678 en 1879) met steunberen, vijfzijdig gesloten koor
// en een zware zadeldaktoren (15e eeuw) met de topgevels west en oost.
// Stelsel: u oost langs de nok (RD -5,03°), v noord, z boven maaiveld NAP +3,4 m (laagste AHN-DTM rond de kerk).
// Gebouwd rond RD 171870 / 605528 en aan het eind verschoven naar het hart van de kerk (u 3, v 0,37).
const slug='sint-magnuskerk-hollum',B=-.3,NAP=3.4,O=[171873.021,605528.106],axis=[.996149,-.087681];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const deg=Math.PI/180;
// Schip: muren v -5,575 en 6,315 (BAG), goot NAP +12,95 en nok NAP +20,62 (3D BAG LoD2.2 en AHN-DSM), helling 52°.
const NV=.37,HW=5.945,EAVE=12.95-NAP,RIDGE=20.62-NAP,S=(RIDGE-EAVE)/HW,WEST=-12.5;
// Koor: vijf zijden van een regelmatige tienhoek om (UC, NV) met straal HW; oostzijde op u 24,5 (BAG).
const UC=18.85,D=HW*Math.cos(18*deg),K=(RIDGE-EAVE)/D;
const at=(a,r=HW)=>[UC+r*Math.cos(a*deg),NV+r*Math.sin(a*deg)];
const choirPts=[-90,-54,-18,18,54,90].map(a=>at(a));
// Elk koorvlak loopt van zijn goot op naar de nok boven het hart van het koor (schilden met graten naar één punt).
const choirPlanes=[-72,-36,0,36,72].map(t=>{const c=Math.cos(t*deg),s=Math.sin(t*deg);return [-K*c,-K*s,RIDGE+K*(c*UC+s*NV)]});
const body=roofed([[WEST,NV-HW],...choirPts,[WEST,NV+HW]],[[0,S,RIDGE-S*NV],[0,-S,RIDGE+S*NV],...choirPlanes]);
// Toren: 8,8 x 7,8 m; westgevel op de BAG-lijn, oostmuur 1,7 m binnen het schip (breedte van de topgevels op de
// luchtfoto en het AHN). Goot NAP +27,2, nok NAP +35,1 (AHN-DSM, 3D BAG), dakhelling 64°. De topgevels staan
// 0,3 m boven het dak.
const TW=-19.6,TE=-10.8,TS=-3.5,TN=4.3,TC=(TS+TN)/2,TH=(TN-TS)/2,TEAVE=27.2-NAP,TRIDGE=35.1-NAP,TSL=(TRIDGE-TEAVE)/TH;
const towerPlanes=(lift=0)=>[[0,TSL,TRIDGE+lift-TSL*TC],[0,-TSL,TRIDGE+lift+TSL*TC]];
const tower=roofed(rect(TW,TS,TE,TN),towerPlanes());
const gables=[TW,TE-.9].map(u=>roofed(rect(u,TS,u+.9,TN),towerPlanes(.3)));
// Steunberen: 0,9 m breed, 1,05 m diep tot 3,2 m, dan een versnijding naar 0,55 m en een schuine kap onder de goot.
const buttressProfile=(d0=1.05,d1=.55,z0=3.2,z1=EAVE-1.6)=>[
  [[-.3,B],[d0,B],[d0,z0],[-.3,z0+d0+.3]],
  [[-.3,B],[d1,B],[d1,z1],[-.3,z1+d1+.3]]];
// Steunbeer op wandpunt p met de uitwendige normaal n (eenheidsvector) en breedte w.
const buttress=(p,n,w=.9,prof=buttressProfile())=>{const t=[-n[1],n[0]];return union(prof.map(poly=>{const pts=[];for(const [d,z] of poly)for(const s of [-w/2,w/2])pts.push([p[0]+n[0]*d+t[0]*s,p[1]+n[1]*d+t[1]*s,z]);return hull(pts)}))};
const parts=[body,tower,...gables];
for(const u of [-11.21,-3.77,1.89,7.51,13.26,18.83])parts.push(buttress([u,NV+HW],[0,1]));
for(const u of [-11.72,-4.13,1.52,7.18,12.86,18.63])parts.push(buttress([u,NV-HW],[0,-1]));
// Koor: steunberen in de hoeken, diagonaal naar buiten, 1,2 m diep (BAG).
for(const a of [-54,-18,18,54])parts.push(buttress(at(a),[Math.cos(a*deg),Math.sin(a*deg)],.9,buttressProfile(1.2,.65)));
// Dakkapel op het oostelijke koorvlak, 1,2 m breed, met een zadeldakje.
const dz=u=>RIDGE-K*(u-UC),DF=UC+D-.7,DH=dz(DF)+1.1;
parts.push(union([prism(rect(UC+1.5,NV-.6,DF,NV+.6),EAVE-1,DH),hull([[UC+1.5,NV-.6,DH-.01],[DF,NV-.6,DH-.01],[DF,NV+.6,DH-.01],[UC+1.5,NV+.6,DH-.01],[UC+1.5,NV,DH+.55],[DF,NV,DH+.55]])]));
let solid=union(parts);
// Blinde nis met een spitse kop: c is het midden op de gevel, n de uitwendige normaal, w de breedte,
// z0..z1 de hoogte en depth de diepte de muur in.
const niche=(c,n,w,z0,z1,depth=.35,pointed=true)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=pointed?[[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]]:[[-r,z0],[r,z0],[r,z1],[-r,z1]];
  for(const dd of [-.3,depth])for(const [s,z] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const cuts=[];
const N=[0,1],Sd=[0,-1],YN=NV+HW,YS=NV-HW;
// Noordgevel: drie spitsboogvensters in de westelijke traveeen, de westelijke boven de ingang.
for(const u of [-0.94,4.7])cuts.push(niche([u,YN],N,2,2.4,EAVE-1.4));
cuts.push(niche([-7.49,YN],N,2,4,EAVE-1.4),niche([-7.49,YN],N,1.5,0,2.9,.45));
// Zuidgevel: drie vensters in de westelijke traveeen (de oostelijke zijn blind, foto 2019).
for(const u of [-7.93,-1.3,4.35])cuts.push(niche([u,YS],Sd,2,2.4,EAVE-1.4));
// Koor: een spitsboogvenster in elk van de vijf zijden.
for(const t of [-72,-36,0,36,72]){const n=[Math.cos(t*deg),Math.sin(t*deg)];cuts.push(niche([UC+D*n[0],NV+D*n[1]],n,1.7,2.6,EAVE-1.2))}
// Toren, westgevel: venster onderin, twee hoge spaarvelden, twee galmgaten en een venstertje in de topgevel.
const W=[-1,0];
cuts.push(niche([TW,TC],W,1.6,1.6,6,.4),niche([TW,TC],W,.9,TEAVE+2.2,TEAVE+3.6,.4));
for(const s of [-1.6,1.6])cuts.push(niche([TW,TC+s],W,1.5,12,17.4,.3),niche([TW,TC+s],W,1.3,18.6,21.6,.5));
// Toren, noord- en zuidzijde: spaarvelden en galmgaten boven het schip; oostzijde: galmgaten boven de nok.
const TU=(TW+TE)/2;
for(const [y,n] of [[TN,N],[TS,Sd]])for(const s of [-1.6,1.6])cuts.push(niche([TU+s,y],n,1.5,12,17.4,.3),niche([TU+s,y],n,1.3,18.6,21.6,.5));
for(const s of [-1.5,1.5])cuts.push(niche([TE,TC+s],[1,0],1.3,18.6,21.6,.5));
solid=solid.subtract(union(cuts)).translate([-3,-NV,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Magnuskerk Hollum',origin:O,xAxis:axis,groundOffsetMetres:-.3,replacesBuildings:['NL.IMBAG.Pand.0060100000128401'],description:'Laatgotische eenbeukige kerk met steunberen, vijfzijdig gesloten koor en zadeldaktoren; oorsprong midden in het schip, X-as oost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:12.95,naveRidgeNapM:20.62,towerEaveNapM:27.2,towerRidgeNapM:35.1,lengthM:44.1,naveWidthM:11.89,towerM:[8.8,7.8]},sources:['https://nl.wikipedia.org/wiki/Magnuskerk_(Hollum)','https://monumentenregister.cultureelerfgoed.nl/monumenten/7685','https://commons.wikimedia.org/wiki/Category:Magnuskerk,_Hollum','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0060100000128401','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
