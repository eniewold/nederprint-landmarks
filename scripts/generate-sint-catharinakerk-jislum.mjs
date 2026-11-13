import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint Catharinakerk Jislum: zaalkerk uit 1886 op oudere fundamenten, met een driezijdige oostsluiting over de
// volle breedte en een westtoren van drie geledingen met een ingesnoerde achtkante naaldspits.
// Stelsel: u oost langs de nok (RD -0,07°), v noord, u = 0 / v = 0 op de westgevel van het schip
// (RD 187683,10 / 591931,00, BAG); z boven maaiveld NAP +3,65 (AHN-DTM rond de kerk 3,55..3,85).
// Aan het eind verschoven naar het midden van het schip (u 7, v 0).
const slug='sint-catharinakerk-jislum',B=-.3,NAP=3.65,ANG=-.07*Math.PI/180,U0=7;
const O=[+(187683.1+U0*Math.cos(ANG)).toFixed(3),+(591931+U0*Math.sin(ANG)).toFixed(3)],axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op de goot E langs de muur p→q ligt (veelhoek linksom) en door het punt top gaat: z = a u + b v + c.
const hipPlane=(p,q,E,top)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l],d=(top[0]-p[0])*-n[0]+(top[1]-p[1])*-n[1],K=(top[2]-E)/d;
  return [-K*n[0],-K*n[1],E+K*(n[0]*p[0]+n[1]*p[1])]};
// Verschuif elke zijde van een convexe veelhoek (linksom) met d[i] naar buiten en snijd de nieuwe zijden.
const offset=(poly,d)=>{const m=poly.length,L=poly.map((p,i)=>{const q=poly[(i+1)%m],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t:[dx/l,dy/l]}});
  return poly.map((_,i)=>{const a=L[(i+m-1)%m],b=L[i],den=a.t[0]*b.t[1]-a.t[1]*b.t[0],s=((b.p[0]-a.p[0])*b.t[1]-(b.p[1]-a.p[1])*b.t[0])/den;return [a.p[0]+a.t[0]*s,a.p[1]+a.t[1]*s]})};
const ring=(poly,z)=>poly.map(([x,y])=>[x,y,z]);
// Gootlijst: kraag van 45° tot 0,3 m buiten de muren met d = 1, bovenkant 0,15 m boven de goot.
const cornice=(poly,d,E)=>{const lip=offset(poly,d.map(k=>.3*k));return hull([...ring(poly,E-.7),...ring(lip,E-.4),...ring(lip,E+.15),...ring(poly,E+.15)])};

// Schip: muren v -3,52 en 3,47 (BAG, zonder de hoeklisenen van 0,1 m), westgevel u 0, driezijdige oostsluiting over
// de volle breedte: schuine zijden van u 14,55 naar het oostvlak op u 16,8 tussen v -1,25 en 1,2 (BAG).
// Nok NAP +11,8 (3D BAG 11,81, AHN-DSM 11,6..11,7), helling 1,0 (45°, 3D BAG 0,98..1,01 en DSM), goot daarmee
// NAP +8,3 op de muren. De drie schilden van de sluiting gaan door het oosteinde van de nok op u 14,45 (DSM:
// oostschild 1,4..1,5 per m, 3D BAG schuine schilden 1,3).
const VS=-3.52,VN=3.47,VC=(VS+VN)/2,UE=16.8,UD=14.55,E=8.3-NAP,R=11.8-NAP,S=1.0;
const nave=[[0,VS],[UD,VS],[UE,-1.25],[UE,1.2],[UD,VN],[0,VN]];
const naveTop=[14.45,VC,R];
const body=roofed(nave,[[0,S,R-S*VC],[0,-S,R+S*VC],hipPlane(nave[1],nave[2],E,naveTop),hipPlane(nave[2],nave[3],E,naveTop),hipPlane(nave[3],nave[4],E,naveTop)]);
// Gootlijst (witte bakgoot op de foto's) langs de zijmuren en de sluiting, niet langs de westgevel.
const naveCornice=cornice(nave,[1,1,1,1,1,0],E);

// Toren: vierkant van 3,92 m (BAG noord- en zuidzijde v -1,9 en 2,02, westzijde u -3,48); de spits staat in het
// DSM op u -1,5, dus de toren steekt 0,45 m in het schip. Drie geledingen die elk iets terugspringen (frontale foto:
// 3,92 / 3,56 / 3,24 m), met kraaglijsten op NAP +10,0 en +13,0 (foto's: eerste lijst 1,7 m boven de goot) en de
// hoofdlijst op +16,2..16,45 (AHN-DSM rond de spitsvoet 16,0..16,9, 3D BAG 15,9).
// Daarboven de ingesnoerde spits: een vierkante voet die in 0,95 m insnoert tot een achtkant van 2,1 m over de
// vlakken, en een achtkante naald tot NAP +23,7 (AHN-DSM 22,7 op 0,25 m van de as, foto: spits 7,2 m boven de
// hoofdlijst; het kruis en de windwijzer zijn weggelaten).
const XU=-1.52,XV=.06,sq=(h)=>rect(XU-h,XV-h,XU+h,XV+h);
const H1=1.96,H2=1.78,H3=1.62,Z1=10-NAP,Z2=13-NAP,Z3=16.2-NAP;
const stage1=prism(sq(H1),B,Z1),stage2=prism(sq(H2),B,Z2),stage3=prism(sq(H3),B,Z3);
// Kraaglijst op een geleding: 45° uitkragend tot 0,15 m buiten de muur, bovenkant op z.
const band=(h,z,lip=.15,t=.12)=>hull([...ring(sq(h),z-lip-t),...ring(sq(h+lip),z-t),...ring(sq(h+lip),z),...ring(sq(h),z)]);
const bands=[band(H1,Z1),band(H2,Z2),band(H3,Z3+.25,.25)];
const SB=Z3+.25,ST=SB+.95,SA=1.05,TIP=23.7-NAP,oct=circle([XU,XV],SA/Math.cos(Math.PI/8),8,Math.PI/8);
const skirt=hull([...ring(sq(H3+.25),SB),...ring(oct,ST)]);
const needle=hull([...ring(oct,ST),[XU,XV,TIP]]);
// Hardstenen bordes voor de westdeur: 2,2 x 0,9 m, 0,3 m hoog (foto westzijde, twee treden).
const stoop=prism(rect(XU-H1-.9,XV-1.1,XU-H1+.1,XV+1.1),B,.3);

let solid=union([body,naveCornice,stage1,stage2,stage3,...bands,skirt,needle,stoop]);

// Blinde nis met een spitse kop (51°): c is het midden op de gevel, n de uitwendige normaal, w de breedte,
// z0..z1 de hoogte en depth de diepte de muur in.
const niche=(c,n,w,z0,z1,depth=.35,pointed=true)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=pointed?[[-r,z0],[r,z0],[r,z1-1.25*r],[0,z1],[-r,z1-1.25*r]]:[[-r,z0],[r,z0],[r,z1],[-r,z1]];
  for(const dd of [-.3,depth])for(const [s,z] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const N=[0,1],Sd=[0,-1],W=[-1,0],cuts=[];
// Schip: vier rondboogvensters (1,2 m breed, als spitse nis) in elke zijgevel op gelijke afstand (foto's zuidzijde).
for(const u of [2.2,5.6,9,12.4])cuts.push(niche([u,VS],Sd,1.2,1.1,E-.75),niche([u,VN],N,1.2,1.1,E-.75));
// Toren westzijde: rondboogdeur (1,3 m) achter het bordes, oculus (1,3 m) erboven, gekoppeld venster onder één
// boog in de tweede geleding en de galmgaten onder één boog in de derde.
const wc=(h)=>[XU-h,XV];
cuts.push(niche(wc(H1),W,1.3,.3,3.1,.4),niche(wc(H1),W,1.3,3.7,5.3),niche(wc(H2),W,1.5,7.1,8.9),niche(wc(H3),W,1.4,10.1,12.1,.4));
// Noord- en zuidzijde: galmgaten in de derde geleding (op de zuidzijde zit in de tweede geleding de wijzerplaat,
// die vlak op de muur ligt en is weggelaten).
for(const [n,s] of [[N,1],[Sd,-1]])cuts.push(niche([XU,XV+s*H3],n,1.4,10.1,12.1,.4));
solid=solid.subtract(union(cuts)).translate([-U0,0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint Catharinakerk Jislum',origin:O,xAxis:axis,groundOffsetMetres:-.3,replacesBuildings:['NL.IMBAG.Pand.1722100000002755'],description:'Zaalkerk uit 1886 met driezijdige oostsluiting en westtoren van drie geledingen met ingesnoerde achtkante naaldspits; oorsprong midden in het schip, X-as oost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:8.3,naveRidgeNapM:11.8,towerCorniceNapM:16.45,spireTipNapM:23.7,lengthM:+(UE+3.48).toFixed(2),naveWidthM:+(VN-VS).toFixed(2),towerM:[2*H1,2*H1]},sources:['https://nl.wikipedia.org/wiki/Catharinakerk_(Jislum)','https://www.reliwiki.nl/index.php/Jislum,_Hikkaarderdijk_16_-_Catharinakerk_(1886_-_1983)','https://monumentenregister.cultureelerfgoed.nl/monumenten/15631','https://commons.wikimedia.org/wiki/File:Katarinatsjerke,_Jislum.jpg','https://commons.wikimedia.org/w/index.php?search=Catharinakerk+Jislum&title=Special:MediaSearch&type=image','https://www.openstreetmap.org/way/302062153','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1722100000002755','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
