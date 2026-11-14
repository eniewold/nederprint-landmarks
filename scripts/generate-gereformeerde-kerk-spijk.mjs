import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Voormalige Gereformeerde Kerk Spijk (Groningen), Hoofdweg Zuid 5 (gemeente Eemsdelta), Reliwiki 01203: zaalkerk uit 1905
// van Ytzen van der Veen op een T-vormige plattegrond, sinds 2021 dorpshuis; geen monumentstatus. Niet te verwarren met
// Spijk in Gelderland (gerardus-majellakerk-spijk). Een smalle voorbouw met de ingang en een asymmetrisch front (toren
// links, getrapte topgevel met een topstuk) staat haaks op de eigenlijke zaal, die met twee topgevels naar het noorden en
// zuiden staat. Op de oostkant sluit het latere verenigingsgebouw aan (BAG-pand 0010100000018588, apart, niet in het model).
// Stelsel: u langs de nok van de voorbouw naar het oosten (RD -8,5° vanaf oost, uit de BAG-gevels en de dakvlakken van de
// 3D BAG), v haaks naar het noordnoordoosten; (u, v) = (0, 0) op RD 251443 / 601276, op de lijn van de westgevel van de zaal
// en tevens de oorsprong van het model. z boven NAP +1,2 (AHN-DTM rond de kerk 1,13..1,31; oostkant 1,0).
const slug='gereformeerde-kerk-spijk',B=-.5,G=1.2,O=[251443,601276],ANG=-8.5*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-G;

// Voorbouw (BAG u -11,65 .. -0,8, v -4,87 .. 6,1): zadeldak in de lengte, 51° (AHN 1,24 per m aan beide kanten, 3D BAG 50,6
// en 51,2°), nok NAP +14,8 op v 0,62 (AHN-DSM 14,6..14,8), goot NAP +8,0. Loopt door tot de nok van de zaal (kilgoten).
const FU=-11.65,WV0=-4.87,WV1=6.1,WR=nap(14.8),WRV=.62,WS=1.24;
const front=roofed(rect(FU,WV0,5.2,WV1),[[0,WS,WR-WS*WRV],[0,-WS,WR+WS*WRV]]);
// Zaal (BAG u -0,8 .. 11,2, v -9,07 .. 10,3): zadeldak van 48,7° (AHN 1,13 en 1,15 per m, 3D BAG 48..49°), nok NAP +14,85
// op u 5,2 (AHN 14,7..14,9), goot NAP +8,0; topgevels naar noord en zuid.
const HU0=-.8,HU1=11.2,HV0=-9.07,HV1=10.3,HR=nap(14.85),HRU=5.2,HS=1.14;
const hall=roofed(rect(HU0,HV0,HU1,HV1),[[HS,0,HR-HS*HRU],[-HS,0,HR+HS*HRU]]);
// Platte uitbouw op het oostdakvlak (orgel- of preekstoelnis; AHN 10,8..10,9 over u 8,6 .. 11,2, v -2,6 .. 3,5) en een lage
// strook ernaast tot de BAG-grens (AHN 7,3..7,5).
const eastBox=prism(rect(8.6,-2.6,HU1,3.5),B,nap(10.85)),eastLow=prism(rect(HU1-.05,-2.09,11.85,4.18),B,nap(7.3));

// Toren in de noordwesthoek van de voorbouw (AHN u -11,8 .. -9,1, v 3,2 .. 5,9; schacht NAP +20,0..20,5), met een kroonlijst
// van 0,2 m op een kraag van 45° en een vierzijdige leien spits met een uitzwenkende voet (AHN max 22,3; foto's).
const T=[-11.8,3.2,-9.1,5.9],TC=[(T[0]+T[2])/2,(T[1]+T[3])/2],TZ=nap(20.2);
const grow=(r,d)=>rect(r[0]-d,r[1]-d,r[2]+d,r[3]+d);
const tower=union([prism(rect(...T),B,TZ),hull([...rect(...T).map(([x,y])=>[x,y,TZ-.65]),...grow(T,.2).flatMap(([x,y])=>[[x,y,TZ-.45],[x,y,TZ]])])]);
const sq=(c,h)=>rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h);
const spire=union([hull([...sq(TC,.8).map(([x,y])=>[x,y,TZ-.01]),...sq(TC,.55).map(([x,y])=>[x,y,TZ+.35])]),
  hull([...sq(TC,.55).map(([x,y])=>[x,y,TZ+.3]),[TC[0],TC[1],nap(22.6)]])]);

// Voorgevel: topstuk van 1,85 m breed op de top (foto recht van voren, 46 px/m; AHN 15,0..15,3) en twee trapblokken op de
// zuidelijke helling: op v -2,5 .. -3,4 tot NAP +12,4 (AHN 12,3) en op de hoek tot NAP +10,3 (AHN 10,2).
const crown=prism(rect(FU,WRV-.92,FU+1,WRV+.93),B,nap(15.4));
const steps=[prism(rect(FU,-3.4,FU+.9,-2.5),B,nap(12.4)),prism(rect(FU,WV0,FU+.9,WV0+.9),B,nap(10.3))];
// Zaal: topstuk op beide topgevels (zuid AHN 15,4..15,5, foto met twee pinakels; noord AHN 15,0, geen foto) en hoekpijlers
// van 0,9 m tot NAP +9,5 op de vier hoeken (foto's van voren en van het zuiden).
const crowns=[prism(rect(HRU-.8,HV0,HRU+.8,HV0+.9),B,nap(15.6)),prism(rect(HRU-.8,HV1-.9,HRU+.8,HV1),B,nap(15.1))];
const piers=[[HU0,HV0],[HU0,HV1-.9],[HU1-.9,HV0],[HU1-.9,HV1-.9]].map(([u,v])=>prism(rect(u,v,u+.9,v+.9),B,nap(9.5)));
// Steunberen (BAG: 0,47 m breed, 0,7 m uit de muur), tot NAP +5,0 (AHN 4,4..5,4) met een afzat van 45° terug in de muur.
const pier=(u0,u1,v0,v1,dir,top=nap(5))=>{const d=Math.max(Math.abs(u1-u0),Math.abs(v1-v0))>0?(dir[0]?u1-u0:v1-v0):0,D=Math.abs(d),r=rect(u0,v0,u1,v1);
  const inner=dir[0]>0?rect(u0,v0,u0+.05,v1):dir[0]<0?rect(u1-.05,v0,u1,v1):dir[1]>0?rect(u0,v0,u1,v0+.05):rect(u0,v1-.05,u1,v1);
  return union([prism(r,B,top),hull([...r.map(([x,y])=>[x,y,top]),...inner.map(([x,y])=>[x,y,top+D])])])};
const piersWall=[
  ...[[-11.45,-10.99],[-7.98,-7.51],[-4.46,-3.98]].map(([a,b])=>pier(a,b,-5.57,WV0+.05,[0,-1])),
  ...[[-11.65,-11.18],[-8.16,-7.7],[-4.64,-4.18]].map(([a,b])=>pier(a,b,WV1-.05,6.8,[0,1])),
  pier(-1.49,HU0+.05,-8.64,-8.17,[-1,0]),pier(-1.73,HU0+.05,9.41,9.87,[-1,0]),
  pier(HU1-.05,11.91,-8.39,-7.92,[1,0]),pier(HU1-.05,12.1,-4.68,-4.2,[1,0])];

let solid=union([front,hall,eastBox,eastLow,tower,spire,crown,...steps,...crowns,...piers,...piersWall]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP; bovenkant als boog (punt onder 45°) of recht,
// en het plafond loopt onder 45° de muur in, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{arch=true,depth=.3}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  const prof=arch?[[-r,z0,0],[r,z0,0],[r,z1-r,1],[0,z1,1],[-r,z1-r,1]]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-.4,.4],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const W_=[-1,0],E_=[1,0],S_=[0,-1],N_=[0,1],cuts=[];
// Voorgevel (foto's recht van voren, 46 px/m; hoogtes uit de foto, met de toren en de goot als ijkpunten): rondboogdeur
// van 1,8 m in het midden, vier rechte vensters onder, drie lancetten in het midden, gekoppelde vensters links (toren) en
// rechts, een venstertje in het topstuk.
cuts.push(opening([FU,WRV],W_,1.8,1.25,4.4,{depth:.4}));
for(const v of [4.6,2.75,-1.54,-3.1])cuts.push(opening([FU,v],W_,.8,2.2,3.9,{arch:false}));
for(const [dv,z1] of [[-.8,8.3],[0,8.8],[.8,8.3]])cuts.push(opening([FU,WRV+dv],W_,.65,5.3,z1));
cuts.push(opening([FU,TC[1]],W_,1.2,5.6,7.6),opening([FU,-2.4],W_,1.2,5.6,7.6),opening([FU,WRV],W_,.6,11.8,13.0,{arch:false}));
// Toren: rondboognis boven het gekoppelde venster, galmgaten (twee gekoppeld, als één nis) aan alle vier de kanten.
cuts.push(opening([T[0],TC[1]],W_,.7,8.6,10.4));
for(const [c,n] of [[[T[0],TC[1]],W_],[[T[2],TC[1]],E_],[[TC[0],T[1]],S_],[[TC[0],T[3]],N_]])cuts.push(opening(c,n,1.2,12.6,16.6));
// Zijgevels van de voorbouw: per travee tussen de steunberen twee rondboogvensters (foto's van het zuiden; noord gelijk
// aangenomen).
for(const u of [-9.49,-5.99,-2.39])for(const du of [-.55,.55])cuts.push(opening([u+du,WV0],S_,.7,3.4,6.6),opening([u+du,WV1],N_,.7,3.4,6.6));
// Zaal, zuidgevel (foto van het zuiden, 49 px/m): vijf lancetten van 0,65 m, het middelste het hoogst; onder twee paren
// rondboogvensters, een deur en een los venster.
for(const k of [-2,-1,0,1,2])cuts.push(opening([HRU+k*.95,HV0],S_,.65,4.8,9.4-.3*Math.abs(k)-.1*k*k));
for(const u of [.9,1.7,4.9,5.7,8.95])cuts.push(opening([u,HV0],S_,.7,2.4,3.9));
cuts.push(opening([7.4,HV0],S_,1.0,1.25,3.5,{arch:false}));
// Zaal, noordgevel (geen foto; drie lancetten aangenomen) en de westgevels naast de voorbouw (één hoog rondboogvenster, foto).
for(const k of [-1,0,1])cuts.push(opening([HRU+k*.95,HV1],N_,.65,5.0,9.0+.3*(1-Math.abs(k))));
cuts.push(opening([HU0,-6.9],W_,.9,3.4,6.6),opening([HU0,8.0],W_,.9,3.4,6.6));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6..1 m buiten de voorgevel, de zijgevels van de voorbouw en de topgevels van de zaal (AHN-DTM 1,13..1,43;
// de oostkant grenst aan het verenigingsgebouw).
const gp=[[-12.4,-3],[-12.4,.6],[-12.4,4.6],[-9.5,-6.3],[-6,-6.3],[-2.5,-6.3],[-9.5,7.5],[-6,7.5],[-2.6,7.5],[2,-10.2],[9,-10.1],[1.5,11]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Gereformeerde Kerk Spijk',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0010100000018587'],description:'Zaalkerk uit 1905 van Ytzen van der Veen op een T-vormige plattegrond: voorbouw met asymmetrisch front, toren met leien spits en getrapte topgevel met topstuk, haaks daarachter de zaal onder een zadeldak met twee topgevels; oorsprong op de westgevel van de zaal in de as van de voorbouw, X-as langs de nok van de voorbouw naar het oosten (de voorgevel staat naar -X, west).',realWorld:{groundNapM:G,frontRidgeNapM:14.8,hallRidgeNapM:14.85,eaveNapM:8.0,towerTopNapM:20.2,spireTopNapM:22.6,frontWingM:[10.85,10.97],hallM:[12,19.37],built:1905,architect:'Ytzen van der Veen',reliwiki:'01203'},sources:['https://reliwiki.nl/index.php/Spijk,_Hoofdweg_Zuid_5_-_Gereformeerde_Kerk_(1905_-_2016)','https://www.openstreetmap.org/way/48351251','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0010100000018587','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
