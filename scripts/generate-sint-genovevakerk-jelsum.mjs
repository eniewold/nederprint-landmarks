import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Romaanse zaalkerk (12e eeuw, tufsteen, noordgevel met rondboogfriezen) met een jonger bakstenen koor met
// vijfzijdige sluiting onder een gebroken schilddak, en een vroeg-bakstenen zadeldaktoren (13e eeuw) met de nok
// oost-west, topgevels west en oost met een pinakel, en een lage aanbouw met lessenaarsdak ten noorden van de toren.
// Stelsel: u oost langs de nok (RD -0,95°), v noord, u = 0 / v = 0 op de zuidwesthoek van het schip
// (RD 181383,12 / 583211,03); z boven maaiveld NAP +4,95 m (AHN-DTM rond de kerk op de terp: 4,8 oost tot 5,1 west).
// Aan het eind verschoven naar het midden van kerk en toren (u 11,8, v 4,25).
const slug='sint-genovevakerk-jelsum',B=-.3,NAP=4.95,O=[181394.989,583215.084],axis=[.999863,-.01658];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Verschuif elke zijde van een convexe veelhoek (linksom) met d[i] naar buiten en snijd de nieuwe zijden.
const offset=(poly,d)=>{const m=poly.length,L=poly.map((p,i)=>{const q=poly[(i+1)%m],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t:[dx/l,dy/l]}});
  return poly.map((_,i)=>{const a=L[(i+m-1)%m],b=L[i],den=a.t[0]*b.t[1]-a.t[1]*b.t[0],s=((b.p[0]-a.p[0])*b.t[1]-(b.p[1]-a.p[1])*b.t[0])/den;return [a.p[0]+a.t[0]*s,a.p[1]+a.t[1]*s]})};
const ring=(poly,z)=>poly.map(([x,y])=>[x,y,z]);

// Schip en koor: muren v 0 en 8,5 (BAG), koorsluiting vanaf u 23,3 in vijf zijden (BAG-contour). Nok NAP +16,5
// (AHN-DSM 16,4..16,5; 3D BAG 16,5), dakhelling 54° (DSM: 1,4 m per m aan beide zijden), goot aan de muur NAP
// +10,55 (3D BAG 10,6). De sluiting draagt schilden met dezelfde helling vanaf dezelfde goot (DSM langs de as:
// 1,3..1,4 m per m), zodat de nok rond u 23,5 eindigt in de punt van het koordak.
const VS=0,VN=8.5,UD=23.3,S=1.4,E=10.55-NAP,R=E+S*(VN-VS)/2;
const nave=[[0,VS],[UD,VS],[25.94,.73],[27.67,2.89],[27.69,5.64],[26.03,8.09],[23.42,VN],[0,VN]];
const hip=(p,q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l],d0=n[0]*p[0]+n[1]*p[1];return [-S*n[0],-S*n[1],E+S*d0]};
const navePlanes=[[0,S,E-S*VS],[0,-S,E+S*VN],...[1,2,3,4,5].map(i=>hip(nave[i],nave[i+1]))];
const body=roofed(nave,navePlanes);
// Gootlijst: kraag van 45° tot 0,3 m buiten de muur, bovenkant 0,15 m boven de goot (DSM: dakrand 0,3..0,5 m
// buiten de muur); niet langs de westgevel achter de toren.
const OV=.3,lip=offset(nave,[OV,OV,OV,OV,OV,OV,OV,0]);
const cornice=hull([...ring(nave,E-.7),...ring(lip,E-.4),...ring(lip,E+.15),...ring(nave,E+.15)]);

// Toren: 4,1 x 5,0 m (BAG), u -4,1..0 en v 1,95..6,95. Goot NAP +21,3 (3D BAG 21,2..21,4; DSM 21,7 met de
// dakrand), nok oost-west NAP +25,7 (3D BAG 25,69; DSM 25,4), dakhelling 60°. Topgevels west en oost 0,3 m boven
// het dak met op de top een gemetselde pinakel (foto's 1960 en 2022), gootlijsten langs noord en zuid.
const TW=-4.1,TE=0,TS=1.95,TN=6.95,TC=(TS+TN)/2,TH=(TN-TS)/2,TEAVE=21.3-NAP,TR=25.7-NAP,TSL=(TR-TEAVE)/TH;
const towerPlanes=(lift=0)=>[[0,TSL,TR+lift-TSL*TC],[0,-TSL,TR+lift+TSL*TC]];
const tower=roofed(rect(TW,TS,TE,TN),towerPlanes());
const gables=[TW,TE-.9].map(u=>roofed(rect(u,TS,u+.9,TN),towerPlanes(.3)));
const pinnacles=[TW,TE-.9].map(u=>prism(rect(u,TC-.45,u+.9,TC+.45),TR-.6,TR+1.1));
const towerCornice=[[TS,-1],[TN,1]].map(([v,n])=>hull([[TW,v-n*.1,TEAVE-.7],[TE,v-n*.1,TEAVE-.7],[TW,v+n*.3,TEAVE-.4],[TE,v+n*.3,TEAVE-.4],
  [TW,v+n*.3,TEAVE+.1],[TE,v+n*.3,TEAVE+.1],[TW,v-n*.1,TEAVE+.1],[TE,v-n*.1,TEAVE+.1]]));

// Aanbouw in de hoek van toren en schip aan de noordzijde: u -2,55..0, v 6,9..8,3 (BAG), lessenaarsdak van
// NAP +8,3 tegen de toren naar +7,2 aan de noordzijde (3D BAG).
const annex=roofed(rect(-2.55,TN-.05,.05,8.3),[[0,-(8.3-7.2)/1.35,8.3-NAP+(TN)*(1.1/1.35)]]);

let solid=union([body,cornice,tower,...gables,...pinnacles,...towerCornice,annex]);
// Blinde nis: c is het midden op de gevel, n de uitwendige normaal, w de breedte, z0..z1 de hoogte en depth de
// diepte de muur in; spits of (bij rondbogen) met een afgeschuinde kop van 50°.
const niche=(c,n,w,z0,z1,depth=.35,pointed=true)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=pointed?[[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]]:[[-r,z0],[r,z0],[r,z1-.8*r],[r*.3,z1],[-r*.3,z1],[-r,z1-.8*r]];
  for(const dd of [-.3,depth])for(const [s,z] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const cuts=[],N=[0,1],Sd=[0,-1],W=[-1,0],Ea=[1,0];
// Zuidgevel (foto's 1960 en 2022): klein venster en spitsboogdeur in de westelijke travee, vier spitsboogvensters,
// een dichtgezet venster bij het koor.
cuts.push(niche([1.2,VS],Sd,1,2.2,4.6),niche([3.1,VS],Sd,1.5,0,3.1,.4));
for(const u of [6.6,10.4,14.2,18])cuts.push(niche([u,VS],Sd,1.2,1.9,E-.85));
cuts.push(niche([21.2,VS],Sd,1.2,1.9,E-.85,.3));
// Noordgevel: dichtgezette rondboogingang in de westelijke travee en vier vensters.
cuts.push(niche([1.9,VN],N,1.4,0,2.9,.4,false));
for(const u of [6.6,10.4,14.2,18])cuts.push(niche([u,VN],N,1.2,1.9,E-.85));
// Koorsluiting: vensters in de zuidelijke en noordelijke schuine zijde, een rondboogvenster in de zuidoostzijde,
// grote spaarbogen in de oost- en noordoostzijde (foto 2007 vanuit het oosten).
const side=(i,w,z0,z1,depth,pointed)=>{const p=nave[i],q=nave[i+1],l=Math.hypot(q[0]-p[0],q[1]-p[1]);return niche([(p[0]+q[0])/2,(p[1]+q[1])/2],[(q[1]-p[1])/l,-(q[0]-p[0])/l],w,z0,z1,depth,pointed)};
cuts.push(side(1,1.1,1.9,E-.85,.4,true),side(2,1,2.2,E-.9,.4,false),side(3,1.6,.6,E-.9,.3,false),side(4,1.6,.6,E-.9,.3,false),side(5,1.1,1.9,E-.85,.4,true));
// Toren: galmgat in elke zijde, spaarveld van de wijzerplaat in de westelijke topgevel, klein venster laag in de westzijde.
const TU=(TW+TE)/2;
for(const [c,n] of [[[TW,TC],W],[[TE,TC],Ea],[[TU,TS],Sd],[[TU,TN],N]])cuts.push(niche(c,n,1,13.3,15.2,.45));
cuts.push(niche([TW,TC],W,1.1,TEAVE+.2,TEAVE+1.6,.3,false));
cuts.push(niche([TW,TC],W,.9,1.6,3.9,.4));
solid=solid.subtract(union(cuts)).translate([-11.8,-4.25,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
const gp=[];for(const x of [-9.8,-3.8,2.2,8.2])gp.push([x,-5.3],[x,5.3]);gp.push([-16.9,-2.2],[-16.9,.2],[-16.9,2.7],[16.9,0]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint Genovevakerk Jelsum',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0081100000000133'],description:'Romaanse zaalkerk met vijfzijdig gesloten koor onder een gebroken schilddak en 13e-eeuwse zadeldaktoren met topgevels west en oost; oorsprong midden tussen toren en koor, X-as oost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:10.55,naveRidgeNapM:+(R+NAP).toFixed(2),towerEaveNapM:21.3,towerRidgeNapM:25.7,lengthM:31.8,naveWidthM:VN-VS,towerM:[TE-TW,TN-TS]},sources:['https://nl.wikipedia.org/wiki/Sint-Genovevakerk_(Jelsum)','https://monumentenregister.cultureelerfgoed.nl/monumenten/24537','https://commons.wikimedia.org/wiki/Category:Sint_Genovevakerk_(Jelsum)','https://www.openstreetmap.org/way/302239545','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0081100000000133','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
