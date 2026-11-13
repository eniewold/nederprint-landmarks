import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hobbe van Baerdt Tsjerke Joure: tweebeukige hervormde kerk uit 1644 (na de brand van 1939 tot 1947 binnen de oude
// muren herbouwd) met een driezijdige sluiting aan de noordoostzijde, en de toren van 1628 in Hollandse renaissance
// aan de Midstraat: drie geledingen, kroonlijst met balustrade, achtkante bovenbouw met klokken, klokvormige kap,
// open lantaarn, koepeltje en naald. Achter de zijbeuk een lage aanbouw met plat dak en een huisje met zadeldak
// (zelfde BAG-pand).
// Stelsel: u noordoost langs de nokken (RD 51,4°, 3D BAG-dakvlakken), v noordwest, u = 0 / v = 0 op RD 182380,5 /
// 553526,0 (midden van de toren); z boven NAP +1,4 m (AHN-DTM 1,2 aan de noordoostzijde tot 1,9 bij de toren).
// Aan het eind verschoven naar het midden van de kerk (u 15, v -3,5).
// groundSamplePoints liggen 1,2 m buiten de noordwestgevel (DTM 1,4..1,6), voor de toren en op het binnenplein (1,9),
// zodat het model niet naar de lage noordoosthoek (NAP +1,2) zakt en de voet niet te diep in het maaiveld steekt.
const slug='hobbe-van-baerdt-tsjerke-joure',B=-.3,NAP=1.4,ANG=51.4*Math.PI/180,U0=15,V0=-3.5;
const ex=[Math.cos(ANG),Math.sin(ANG)],ey=[-ex[1],ex[0]];
const O=[+(182380.5+U0*ex[0]+V0*ey[0]).toFixed(3),+(553526+U0*ex[1]+V0*ey[1]).toFixed(3)],axis=[+ex[0].toFixed(6),+ex[1].toFixed(6)];
const z=(nap)=>nap-NAP;
// Dakvlak z = a u + b v + c (c in NAP); trimByPlane houdt wat eronder ligt.
const roofed=(poly,planes,top=45)=>{let s=prism(poly,B,top);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-(c-NAP)/n)}return s};
// Dakvlak dat op de virtuele goot E (NAP) langs de muur p→q ligt (veelhoek linksom) en door het punt top gaat.
const hipPlane=(p,q,E,top)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l],d=(top[0]-p[0])*-n[0]+(top[1]-p[1])*-n[1],K=(top[2]-E)/d;
  return [-K*n[0],-K*n[1],E+K*(n[0]*p[0]+n[1]*p[1])]};
// Verschuif elke zijde van een convexe veelhoek (linksom) met d[i] naar buiten en snijd de nieuwe zijden.
const offset=(poly,d)=>{const m=poly.length,L=poly.map((p,i)=>{const q=poly[(i+1)%m],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t:[dx/l,dy/l]}});
  return poly.map((_,i)=>{const a=L[(i+m-1)%m],b=L[i],den=a.t[0]*b.t[1]-a.t[1]*b.t[0],s=((b.p[0]-a.p[0])*b.t[1]-(b.p[1]-a.p[1])*b.t[0])/den;return [a.p[0]+a.t[0]*s,a.p[1]+a.t[1]*s]})};
const ring=(poly,h)=>poly.map(([x,y])=>[x,y,h]);
const oct=(c,a)=>circle(c,a/Math.cos(Math.PI/8),8,Math.PI/8);

// ---------- kerk ----------
// Muren (BAG): noordwestgevel v 4,8, zuidoostgevel van de zijbeuk v -11,9, zuidwestgevel van de zijbeuk u 3,45 (de
// middenbeuk stuit op de toren), driezijdige sluiting met de voorgevel op u 33,85 tussen v 0,1 en -7,0 en twee schuine
// zijden van ~7 m naar u 28,3 (noordwest) en 28,95 (zuidoost). Muren met kroonlijst tot NAP +10,35 (AHN-DSM en 3D BAG
// 10,3..10,4); de dakvoet ligt 0,9 m binnen de gevel (muren van 0,8 m, Reliwiki).
const WALL=10.35,EV=8.9;
const body=[[3.45,-11.9],[28.95,-11.9],[33.85,-7],[33.85,.1],[28.3,4.8],[3.45,4.8]];
const walls=prism(body,B,z(WALL));
// Middenbeuk: dakvlakken uit de 3D BAG, z = 17,28 - 1,77 v (noordwest, 60,5°) en 18,89 + 1,45 v (zuidoost, 55,4°),
// nok NAP +18,16 op v -0,5 (AHN-DSM 17,9..18,0), schild aan de sluiting vanaf het nokeinde op u 28,7 (DSM).
const nave=[[3.4,-5],[33.85,-5],[33.85,.1],[28.3,4.8],[3.4,4.8]],naveTop=[28.7,-.5,18.16];
const naveRoof=roofed(nave,[[0,-1.77,17.28],[0,1.45,18.89],hipPlane(nave[1],nave[2],EV,naveTop),hipPlane(nave[2],nave[3],EV,naveTop)]);
// Zijbeuk: z = 3,77 - 1,63 v (noordwest) en 28,00 + 1,60 v (zuidoost, 58°), nok NAP +15,99 op v -7,5 (DSM 15,7..15,8),
// topgevel aan de zuidwestzijde, schilden aan de sluiting vanaf het nokeinde op u 28,8.
const aisle=[[3.45,-11.9],[28.95,-11.9],[33.85,-7],[33.85,-5],[3.45,-5]],aisleTop=[28.8,-7.5,15.99];
const aisleRoof=roofed(aisle,[[0,-1.63,3.77],[0,1.6,28],hipPlane(aisle[1],aisle[2],EV,aisleTop),hipPlane(aisle[2],aisle[3],EV,aisleTop)]);
// Bakgoot tussen de beuken: v -5,3..-4,6 op NAP +12,35 (3D BAG 12,3..12,4, DSM 12,1..12,3), tot waar de schilden
// eronder duiken.
const gutter=prism(rect(3.45,-5.3,31.4,-4.6),B,z(12.35));
// Kroonlijst rondom (niet langs de zuidwestgevel van de zijbeuk): kraag van 45° tot 0,3 m buiten de muren.
const lip=offset(body,[1,1,1,1,1,0].map(k=>.3*k));
const cornice=hull([...ring(body,z(WALL)-.7),...ring(lip,z(WALL)-.4),...ring(lip,z(WALL)+.1),...ring(body,z(WALL)+.1)]);
// Lisenen (1,0 m breed, 0,3 m voor de gevel) op de noordwestgevel, om de 4,5 m (foto's), tot onder de kroonlijst.
const pilasterU=[3.95,8.9,13.4,17.9,22.4,26.9];
const pilasters=pilasterU.map(u=>prism(rect(u-.5,4.75,u+.5,5.1),B,z(WALL)-.4));
// Dakkapel op het voorschild boven de ingang (foto): 1,5 m breed, voorvlak op u 31,6, met een eigen zadeldakje.
const dormer=union([prism(rect(29.6,-2.75,31.6,-1.25),z(11.9),z(14.45)),hull([...ring(rect(29.6,-2.75,31.6,-1.25),z(14.45)),[29.6,-2,z(15.15)],[31.6,-2,z(15.15)]])]);
// Witte bekroning op de top van de zuidwestgevel van de zijbeuk (DSM NAP +17,0).
const finial=prism(rect(3.45,-7.95,4.35,-7.05),z(14.6),z(17));
// Ingangsportaal van 1644 tegen de voorgevel: pilasters met hoofdgestel en fronton, 3,5 m breed en 0,35 m diep,
// en een stoep van drie treden.
const VC=-3.45,FU=33.85;
const portal=union([prism(rect(FU-.1,VC-1.75,FU+.35,VC+1.75),B,3.6),hull([[FU-.1,VC-1.75,3.5],[FU+.35,VC-1.75,3.5],[FU-.1,VC+1.75,3.5],[FU+.35,VC+1.75,3.5],[FU-.1,VC,4.6],[FU+.35,VC,4.6]])]);
const steps=prism(rect(FU+.3,VC-1.6,FU+1.1,VC+1.6),B,.55);

// ---------- toren ----------
// Schacht (BAG): u -3,2..3,4, v -4,3..3,2, tot NAP +21,9; kroonlijst met consoles (kraag 0,35 m) tot +22,5 en een
// balustrade, hier als dichte borstwering, tot +24,4 (AHN-DSM en 3D BAG 24,4 rondom).
const T=rect(-3.2,-4.3,3.4,3.2),TC=[.1,-.55],T2=offset(T,[.35,.35,.35,.35]);
const shaft=prism(T,B,z(21.9));
const towerCornice=union([hull([...ring(T,z(21.6)),...ring(T2,z(22.0)),...ring(T2,z(22.5)),...ring(T,z(22.5))]),prism(T2,z(22.4),z(24.4))]);
// Achtkante bovenbouw met leien en klokken: 5,4 m over de vlakken (foto's: 0,74 van de balustrade), muren tot NAP
// +28,7, kroonlijst tot +29,0, klokvormige kap tot de lantaarn op +30,6 (3D BAG-kapvlakken 29,3..32,0).
const octagon=prism(oct(TC,2.7),z(24),z(28.7));
const octCornice=hull([...ring(oct(TC,2.7),z(28.45)),...ring(oct(TC,2.95),z(28.7)),...ring(oct(TC,2.95),z(29))]);
const cap=hull([...ring(oct(TC,2.95),z(29)),...ring(oct(TC,2.6),z(29.55)),...ring(oct(TC,2.05),z(30.15)),...ring(oct(TC,1.6),z(30.6))]);
// Open achtkante lantaarn met de klok van 1603, hier dicht met blinde nissen: 3,0 m over de vlakken, tot NAP +33,0,
// kroonlijst tot +33,25, koepeltje tot +34,1 en een achtkante naald tot +37,3 (foto's; AHN-DSM 35,7 op 0,5 m van de as).
const lantern=prism(oct(TC,1.5),z(30.5),z(33));
const lanternCornice=hull([...ring(oct(TC,1.5),z(32.8)),...ring(oct(TC,1.7),z(33.05)),...ring(oct(TC,1.7),z(33.25))]);
const dome=hull([...ring(oct(TC,1.7),z(33.25)),...ring(oct(TC,1.15),z(33.7)),...ring(oct(TC,.5),z(34.1))]);
const needle=hull([...ring(oct(TC,.48),z(34.05)),[TC[0],TC[1],z(37.3)]]);

// ---------- aanbouwen ----------
// Aanbouw met plat dak achter de zijbeuk: u 4,0..30,7, v -11,9..-20,35 (BAG), dak NAP +8,35 (3D BAG en DSM 8,3..8,4),
// met vijf lichtkappen van 1,9 x 1,7 m tot NAP +9,7 langs de zijbeuk (DSM, luchtfoto).
const annex=prism([[4,-11.8],[26.6,-11.8],[26.6,-13.8],[29.75,-13.8],[29.85,-19.7],[30.7,-19.7],[30.7,-20.35],[4,-20.35]],B,z(8.35));
const skylights=[6.1,10.9,15.6,20.1,25].map(u=>hull([...ring(rect(u-.95,-13.75,u+.95,-12.05),z(8.25)),...ring(rect(u-.4,-13.05,u+.4,-12.75),z(9.7))]));
// Huisje met zadeldak in de zuidhoek: u -1,2..4,1, v -20,45..-13,8 (BAG), nok langs u op v -16,5 op NAP +12,3, vlakken
// z = -10,41 - 1,38 v en 35,25 + 1,39 v (3D BAG), topgevels aan beide einden.
const house=roofed(rect(-1.2,-20.45,4.1,-13.8),[[0,-1.38,-10.41],[0,1.39,35.25]]);

let solid=union([walls,naveRoof,aisleRoof,gutter,cornice,...pilasters,dormer,finial,portal,steps,shaft,towerCornice,octagon,octCornice,cap,lantern,lanternCornice,dome,needle,annex,...skylights,house]);

// ---------- gevelreliëf ----------
// Blinde nis met een spitse kop (51°) of rechte kop: c is het midden op de gevel, n de uitwendige normaal, w de breedte,
// z0..z1 de hoogte (boven NAP +1,4) en depth de diepte de muur in.
const niche=(c,n,w,z0,z1,depth=.35,pointed=true)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=pointed?[[-r,z0],[r,z0],[r,z1-1.25*r],[0,z1],[-r,z1-1.25*r]]:[[-r,z0],[r,z0],[r,z1],[-r,z1]];
  for(const dd of [-.3,depth])for(const [s,h] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,h]);return hull(pts)};
// Ronde nis (achtkant) met straal r rond c op hoogte h.
const roundNiche=(c,n,r,h,depth=.4)=>{const t=[-n[1],n[0]],pts=[];for(let k=0;k<8;k++){const a=Math.PI/8+k*Math.PI/4,s=r*Math.cos(a),q=r*Math.sin(a);
  for(const dd of [-.3,depth])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,h+q])}return hull(pts)};
const wallNormal=(p,q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);return [dy/l,-dx/l]};
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0],WZ0=3.1,WZ1=8.0,cuts=[];
// Hoge rondboogvensters (2,0 m breed, als spitse nis) tussen de lisenen van de noordwestgevel, één in elk schuin vlak
// van de sluiting, het grote venster boven het portaal en de deur in het portaal.
for(const u of [6.43,11.15,15.65,20.15,24.65])cuts.push(niche([u,4.8],N,2,WZ0,WZ1));
for(const k of [1,3])cuts.push(niche(mid(body[k],body[k+1]),wallNormal(body[k],body[k+1]),2,WZ0,WZ1));
cuts.push(niche([FU,VC],E,2.2,4.8,8.0),niche([FU+.35,VC],E,1.6,.55,3.2,.75));
// Zuidwestgevel van de zijbeuk: één venster naar het binnenplein.
cuts.push(niche([3.45,-8.45],W,1.8,3.4,8.0));
// Toren: aan de straatzijde (zuidwest) de deur van 1628 met een rond venster in een grote boognis, op drie zijden een
// boognis met een rond venster in de middelste geleding en een boognis met twee galmgaten in de bovenste; aan de
// noordoostzijde alleen het deel boven de nok van de middenbeuk.
cuts.push(niche([-3.2,TC[1]],W,3,B,6,.2),niche([-3.2,TC[1]],W,1.6,B,3.1,.5),roundNiche([-3.2,TC[1]],W,.45,4.4,.5));
for(const [c,n] of [[[-3.2,TC[1]],W],[[TC[0],3.2],N],[[TC[0],-4.3],S]]){
  cuts.push(niche(c,n,2.6,8.6,12,.25),roundNiche(c,n,.6,10.1,.55),niche(c,n,3,14,19.9,.25));
  const t=[-n[1],n[0]];for(const s of [-.6,.6])cuts.push(niche([c[0]+t[0]*s,c[1]+t[1]*s],n,.85,14.6,18.7,.6))}
cuts.push(niche([3.4,TC[1]],E,3,17.2,19.9,.25));for(const s of [-.6,.6])cuts.push(niche([3.4,TC[1]+s],E,.85,17.4,18.7,.6));
// Lantaarn: een boognis van 0,8 m in elk van de acht vlakken.
for(let k=0;k<8;k++){const a=k*Math.PI/4,n=[Math.cos(a),Math.sin(a)];cuts.push(niche([TC[0]+n[0]*1.5,TC[1]+n[1]*1.5],n,.8,z(30.9),z(32.6),.3))}
solid=solid.subtract(union(cuts)).translate([-U0,-V0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Hobbe van Baerdt Tsjerke Joure',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:[[-7,9.5],[0,9.5],[7,9.5],[-19.5,3],[-15,-5.5]],replacesBuildings:['NL.IMBAG.Pand.0051100001230827'],description:'Tweebeukige kerk uit 1644 met driezijdige noordoostsluiting, toren van 1628 met balustrade, achtkante bovenbouw, lantaarn en naald, en een aanbouw met plat dak; oorsprong midden in de kerk, X-as noordoost langs de nokken.',realWorld:{groundNapM:NAP,eaveNapM:WALL,naveRidgeNapM:18.16,aisleRidgeNapM:15.99,towerBalustradeNapM:24.4,lanternNapM:33.25,spireTipNapM:37.3,lengthM:37.05,widthM:16.7,towerM:[6.6,7.5]},sources:['https://nl.wikipedia.org/wiki/Hobbe_van_Baerdt_Tsjerke','https://www.reliwiki.nl/index.php/Joure,_Midstraat_69_-_Hobbe_van_Baerdt_Tsjerke','https://monumentenregister.cultureelerfgoed.nl/monumenten/20833','https://commons.wikimedia.org/wiki/Category:Hobbe_van_Baerdt_Tsjerke','https://www.openstreetmap.org/way/287061313','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0051100001230827','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
