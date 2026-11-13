import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Zaalkerk uit 1774 met driezijdig gesloten oosteinde en lisenen, gebouwd op de fundamenten van de middeleeuwse
// Sint-Gertrudiskerk, met de 15e-eeuwse ongelede zadeldaktoren (hersteld 1541, jongere topgevels west en oost)
// en een lage aanbouw met lessenaarsdak ten zuiden van de toren.
// Stelsel: u oost langs de nok (RD 10,5°), v noord, u = 0 / v = 0 op de zuidwesthoek van het schip
// (RD 183540,64 / 570265,09); z boven maaiveld NAP +1,8 m (AHN-DTM rond de kerk: 1,5 oost tot 2,0 west).
// Aan het eind verschoven naar het hart van het schip (u 6,3, v 3,8).
const slug='gertrudiskerk-idaerd',B=-.3,NAP=1.8,O=[183546.142,570269.974],axis=[.983255,.182236];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Verschuif elke zijde van een convexe veelhoek (linksom) met d[i] naar buiten en snijd de nieuwe zijden.
const offset=(poly,d)=>{const m=poly.length,L=poly.map((p,i)=>{const q=poly[(i+1)%m],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t:[dx/l,dy/l]}});
  return poly.map((_,i)=>{const a=L[(i+m-1)%m],b=L[i],den=a.t[0]*b.t[1]-a.t[1]*b.t[0],s=((b.p[0]-a.p[0])*b.t[1]-(b.p[1]-a.p[1])*b.t[0])/den;return [a.p[0]+a.t[0]*s,a.p[1]+a.t[1]*s]})};
const ring=(poly,z)=>poly.map(([x,y])=>[x,y,z]);

// Schip met driezijdige sluiting: muren v 0,15 en 7,4 (BAG, gemiddeld over de licht scheve gevels), sluiting vanaf
// u 14,75 met de oostzijde op u 16,6 tussen v 2,5 en 5,1. Nok NAP +10,55 (AHN-DSM en 3D BAG), dakhelling 50° (DSM:
// 1,2 m per m), goot aan de muur NAP +6,24. De sluiting heeft steilere schilden (56°): de nok eindigt op u 13,75.
const VS=.15,VN=7.4,VC=(VS+VN)/2,UW=0,UD=14.75,UE=16.6,R=10.55-NAP,S=1.19,E=R-S*(VN-VC),K=(R-E)/(UE-13.75);
const nave=[[UW,VS],[UD,VS],[UE,2.5],[UE,5.1],[UD,VN],[UW,VN]];
const plane=(p,q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l],d0=n[0]*p[0]+n[1]*p[1];return [-K*n[0],-K*n[1],E+K*d0]};
const navePlanes=[[0,S,R-S*VC],[0,-S,R+S*VC],plane(nave[1],nave[2]),plane(nave[2],nave[3]),plane(nave[3],nave[4])];
const body=roofed(nave,navePlanes);
// Gootlijst: kraag van 45° tot 0,3 m buiten de muur, bovenkant 0,15 m boven de goot (DSM: NAP +6,5 op de dakrand);
// niet langs de westgevel, die achter de toren ligt.
const OV=.3,lip=offset(nave,[OV,OV,OV,OV,OV,0]);
const cornice=hull([...ring(nave,E-.7),...ring(lip,E-.4),...ring(lip,E+.15),...ring(nave,E+.15)]);

// Toren: 4,3 x 5,0 m (BAG en DSM), u -4,0..0,3 en v 1,3..6,3. Goot NAP +16,0, nok NAP +20,0 (DSM 19,9; 3D BAG 20,0),
// zadeldak met de nok oost-west (dakhelling 58°), topgevels west en oost 0,3 m boven het dak met een pinakel op de top.
const TW=-4,TE=.3,TS=1.3,TN=6.3,TC=(TS+TN)/2,TH=(TN-TS)/2,TEAVE=16-NAP,TR=20-NAP,TSL=(TR-TEAVE)/TH;
const towerPlanes=(lift=0)=>[[0,TSL,TR+lift-TSL*TC],[0,-TSL,TR+lift+TSL*TC]];
const tower=roofed(rect(TW,TS,TE,TN),towerPlanes());
const gables=[TW,TE-.9].map(u=>roofed(rect(u,TS,u+.9,TN),towerPlanes(.3)));
const pinnacles=[TW,TE-.9].map(u=>prism(rect(u,TC-.45,u+.9,TC+.45),TR-.6,TR+1.1));

// Aanbouw ten zuiden van de toren: u -3,1..0,3, v -0,05..1,3 (BAG), lessenaarsdak van 3,05 m tegen de toren
// naar 2,5 m aan de zuidzijde (3D BAG NAP +4,9 en +4,35).
const annex=roofed(rect(-3.1,-.05,.3,TS+.1),[[0,.55/1.35,2.5+.05*.55/1.35]]);

// Lisenen: 0,7 m breed en 0,3 m diep op de travee-grenzen van beide langsgevels, met een schuine kop van 45°
// onder de gootlijst.
const bay=UD/4,lisene=(u,y,n)=>{const z0=E-1,z1=E-.7,pts=[];for(const s of [-.35,.35])pts.push([u+s,y-n*.1,B],[u+s,y+n*.3,B],[u+s,y+n*.3,z0],[u+s,y,z1],[u+s,y-n*.1,z1]);return hull(pts)};
const lisenes=[];for(const k of [1,2,3])lisenes.push(lisene(k*bay,VS,-1),lisene(k*bay,VN,1));

// Schoorsteen op het zuidelijke dakvlak bij de toren (foto's 1977 en 2022), 0,9 x 0,9 m.
const chimney=prism(rect(3.05,2.45,3.95,3.35),E,R-S*(VC-3.35)+1.4);

let solid=union([body,cornice,tower,...gables,...pinnacles,annex,...lisenes,chimney]);
// Blinde nis met een spitse kop: c is het midden op de gevel, n de uitwendige normaal, w de breedte,
// z0..z1 de hoogte en depth de diepte de muur in.
const niche=(c,n,w,z0,z1,depth=.35,pointed=true)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=pointed?[[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]]:[[-r,z0],[r,z0],[r,z1],[-r,z1]];
  for(const dd of [-.3,depth])for(const [s,z] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const cuts=[],N=[0,1],Sd=[0,-1],W=[-1,0],Ea=[1,0];
// Zuidgevel: vier rondboogvensters (als spitse nis), een per travee.
for(let k=0;k<4;k++)cuts.push(niche([(k+.5)*bay,VS],Sd,1.2,1.3,E-.85));
// Noordgevel: ingang met gevelsteen in de westelijke travee, drie vensters in de andere.
cuts.push(niche([.5*bay,VN],N,1.2,0,2.5,.4));
for(let k=1;k<4;k++)cuts.push(niche([(k+.5)*bay,VN],N,1.2,1.3,E-.85));
// Toren: twee galmgaten op elke zijde (spitse nis), drie spaarvelden in elke topgevel.
for(const [u,n] of [[TW,W],[TE,Ea]]){for(const s of [-.95,.95])cuts.push(niche([u,TC+s],n,1,10,12.1,.45));
  cuts.push(niche([u,TC],n,.8,TEAVE+.4,TEAVE+2.9,.3));for(const s of [-1.1,1.1])cuts.push(niche([u,TC+s],n,.7,TEAVE+.3,TEAVE+1.2,.3))}
const TU=(TW+TE)/2;
for(const [v,n] of [[TN,N],[TS,Sd]])for(const s of [-.85,.85])cuts.push(niche([TU+s,v],n,.9,10,12.1,.45));
solid=solid.subtract(union(cuts)).translate([-6.3,-3.8,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Gertrudiskerk Idaerd',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:[[-12.3,-3],[-12.3,0],[-12.3,3],[-6.3,5.7],[0,5.7],[-6.3,-5.8],[0,-5.8],[5.7,5.7],[5.7,-5.8]],replacesBuildings:['NL.IMBAG.Pand.0055100000254943'],description:'Zaalkerk uit 1774 met driezijdig gesloten oosteinde, lisenen en 15e-eeuwse zadeldaktoren met topgevels west en oost; oorsprong midden in het schip, X-as oost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:+(E+NAP).toFixed(2),naveRidgeNapM:10.55,towerEaveNapM:16,towerRidgeNapM:20,lengthM:20.6,naveWidthM:+(VN-VS).toFixed(2),towerM:[TE-TW,TN-TS]},sources:['https://www.dbnl.org/tekst/sten009monu06_01/sten009monu06_01_0150.php','https://www.dbnl.org/tekst/_voo016voor08_01/_voo016voor08_01_0022.php','https://commons.wikimedia.org/w/index.php?search=Idaerd+kerk&title=Special:MediaSearch&type=image','https://www.openstreetmap.org/way/291952702','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0055100000254943','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
