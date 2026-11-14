import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Onze Lieve Vrouw ten Hemelopneming in Joppe (gemeente Lochem), Joppelaan 73, rijksmonument 16707; eenbeukige neogotische
// kerk van H.J. Wennekers (1866-1868) met een toren voor de zuidzuidoostgevel. Eén BAG-pand (0262100000001210, bouwjaar 1866)
// voor kerk, toren en sacristie. Het schip heeft één steil leien zadeldak (51,8 graden) dat aan de noordnoordwestkant over een
// driezijdige koorsluiting afloopt, steunberen met versnijdingen en hoge spitsboogvensters; aan de westkant staat een lage
// sacristie met een eigen zadeldak en platte aanbouwen. De toren (6,4 m in het vierkant) heeft hoekberen, een portaal met een
// frontaal, een groot spitsboogvenster, blinde velden op de zijkanten, een kroonlijst met een galerij en hoekpinakels, en een
// achthoekige stenen lantaarn met galmgaten en acht frontalen onder een slanke achtzijdige spits (register; foto's RCE 1999,
// Commons 2008-2019).
// Gebouwstelsel: u langs de nok van de toren naar het koor (116,3 graden in RD, evenwijdig aan de BAG-gevels en de AHN-nok),
// v 90 graden linksom (naar het westzuidwesten); (0, 0) op RD 212642,0 / 469257,75 midden in het schip. Hoogtes in NAP; het
// maaiveld ligt rondom op NAP +8,8 tot +8,9 en aan de westkant op +9,0 tot +9,6 (AHN dtm_05m); het model staat op +8,85.
const slug='onze-lieve-vrouwe-tenhemelopneming-joppe',G0=8.85,B=G0-.3,O=[212642.0,469257.75],deg=116.3,rad=deg*Math.PI/180;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
// Dakvlak z = a u + b v + c; trim snijdt alles erboven weg.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top=60)=>trim(prism(poly,B,top),planes);
const lift=(planes,d)=>planes.map(([a,b,c])=>[a,b,c+d]);
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
// Dakvlak dat met helling k oploopt vanaf een goot op hoogte e langs de rand p-q, naar de kant van het punt inside.
const edgePlane=(p,q,e,k,inside)=>{const d=unit([q[0]-p[0],q[1]-p[1]]);let n=[-d[1],d[0]];
  if((inside[0]-p[0])*n[0]+(inside[1]-p[1])*n[1]<0)n=[-n[0],-n[1]];return [k*n[0],k*n[1],e-k*(p[0]*n[0]+p[1]*n[1])]};
// Blinde nissen: het profiel (s, z) op het gevelvlak loopt aan de achterkant evenveel omlaag als de nis diep is, zodat het
// plafond onder 45 graden de muur in loopt. Spitsboog met een top van minstens 60 graden.
const pointed=(w,z0,z1)=>{const r=w/2,h=Math.min(r*1.4,z1-z0-.2);return [[-r,z0],[r,z0],[r,z1-h],[r*.6,z1-h*.3],[0,z1],[-r*.6,z1-h*.3],[-r,z1-h]]};
const disc=(r,zc)=>Array.from({length:12},(_,k)=>[r*Math.cos(k*Math.PI/6),zc+r*Math.sin(k*Math.PI/6)]);
const niche=([u,v],n,prof,depth=.35,front=.15)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
// Steunbeer op de muurlijn (u, v) met buitennormaal n: breedte w, uitsprong d, tot z1 aan de muur en z2 aan de voorkant.
const buttress=([u,v],n,w,d,z1,z2)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [e,z] of [[-.3,z1],[d,z2]])for(const zz of [B,z])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],zz]);return hull(p)};
// Steunbeer met versnijdingen: per trap [uitsprong, hoogte aan de muur]; de bovenkant van elke trap loopt onder 45 graden af.
const stepped=(p,n,w,steps)=>union(steps.map(([d,z])=>buttress(p,n,w,d,z,z-d-.3)));
const box=(u0,v0,u1,v1,z0,z1)=>prism(rect(u0,v0,u1,v1),z0,z1);
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
const outN=(p,q,inside)=>{const [a,b]=edgePlane(p,q,0,1,inside);return [-a,-b]};

// ---------------- Schip met driezijdige koorsluiting ----------------
// BAG: muren op v = -5,28 en 5,22, voorgevel (achter de toren) op u = -9,4, koorsluiting tot u = 23,88 met schuine zijden
// onder 45 graden naar v = -1,9 en 1,85. Zadeldak (AHN-vlakfit over 27 m, rms 0,07 en 0,14 m): nok op v = 0 en NAP +27,97,
// hellingen 1,263 en 1,288 (3D BAG 50-52 graden); goten op NAP +21,3. De koorsluiting heeft drie schilden met dezelfde
// helling vanaf dezelfde goot (AHN: de nok eindigt op u = 18,6).
const NV0=-5.28,NV1=5.22,NF=-9.4,RZ=27.97,RK=1.275,EZ=21.3,IN=[10,0];
const naveRoof=[[0,RK,RZ],[0,-RK,RZ]];
const apse=[[20.45,NV0],[23.88,-1.9],[23.88,1.85],[20.5,NV1]];
const navePoly=[[NF,NV0],...apse,[NF,NV1]];
const apsePlanes=apse.slice(0,-1).map((p,i)=>edgePlane(p,apse[i+1],EZ,RK,IN));
const nave=roofed(navePoly,[...naveRoof,...apsePlanes]);
// Topgevel van het schip achter de toren met een deklijst die 0,35 m boven de dakvlakken uitkomt (foto's).
const naveGable=roofed(rect(NF,NV0,NF+.45,NV1),lift(naveRoof,.35));
// Goot- en kroonlijst: een kraag van 0,25 m onder 45 graden onder de dakrand (foto's: muizentandfries onder de goot).
const eaveBand=(p,q)=>{const n=outN(p,q,IN),pts=[];for(const r of [p,q])for(const [e,z] of [[-.3,EZ-.6],[0,EZ-.6],[.25,EZ-.35],[.25,EZ],[-.3,EZ]])pts.push([r[0]+n[0]*e,r[1]+n[1]*e,z]);return hull(pts)};
const eaves=union([eaveBand([NF,NV0],apse[0]),eaveBand([NF,NV1],apse[3]),...apse.slice(0,-1).map((p,i)=>eaveBand(p,apse[i+1]))]);
// Steunberen (BAG): oostkant (-v) op u = -8,9, -3,6, 1,75, 7,0, 12,5 en 16,5, westkant (+v) op u = -8,95, -3,85, 1,5 en 6,9
// (verder staat daar de sacristie); 0,95 m breed en 0,95 m uitspringend met twee versnijdingen tot onder de goot (foto's).
const naveSteps=[[.95,G0+4.2],[.6,G0+8.4],[.35,G0+11.6]];
const buttE=[-8.9,-3.6,1.75,7.0,12.5,16.5],buttW=[-8.95,-3.85,1.5,6.9];
const naveButt=union([...buttE.map(u=>stepped([u,NV0],S,.95,naveSteps)),...buttW.map(u=>stepped([u,NV1],N,.95,naveSteps))]);
// Steunberen op de hoeken van de koorsluiting, langs de bissectrice (BAG).
const bis=(a,b)=>unit([a[0]+b[0],a[1]+b[1]]);
const d1=unit([1,-1]),d2=unit([1,1]);
const apseButt=union([stepped(apse[0],bis(S,d1),.95,naveSteps),stepped(apse[1],bis(d1,E),.95,naveSteps),
  stepped(apse[2],bis(E,d2),.95,naveSteps),stepped(apse[3],bis(d2,N),.95,naveSteps)]);
// Vensters: hoge spitsboogvensters met maaswerk (1,8 m breed, NAP +13,25 tot +19,85) in elke travee; aan de westkant
// boven de sacristie ook (foto's 2008, 2019). In de schuine zijden van de koorsluiting twee smallere; de middelste zijde
// is dicht (interieurfoto).
const winE=[-6.25,-.9,4.4,9.75,14.5,18.6],winW=[-6.4,-1.2,4.2,9.3,14.5,18.6];
const naveCuts=[...winE.map(u=>niche([u,NV0],S,pointed(1.8,G0+4.4,G0+11.0))),...winW.map(u=>niche([u,NV1],N,pointed(1.8,G0+4.4,G0+11.0))),
  niche(mid(apse[0],apse[1]),outN(apse[0],apse[1],IN),pointed(1.5,G0+4.4,G0+11.0)),niche(mid(apse[2],apse[3]),outN(apse[2],apse[3],IN),pointed(1.5,G0+4.4,G0+11.0))];

// ---------------- Sacristie aan de westkant ----------------
// BAG: u = 11,65 tot 19,25, v tot 12,1 (tot 11,03 voorbij u = 16,95). Zadeldak met de nok langs het schip op v = 8,35 en
// NAP +15,2, helling 1,0 (AHN: goten op NAP +13,2 bij v = 6,3 en 10,4); de topgevel naar het zuiden heeft een rond venster
// (foto 2019). Daarachter een plat dak op NAP +13,0 (AHN) en aan de buitenkant een lage strook onder bomen (geschat NAP +12,3).
const SR=8.35,SZ=15.2;
const sacristy=roofed(rect(11.65,NV1-.2,17.2,10.4),[[0,1,SZ-SR],[0,-1,SZ+SR]]);
const sacFlat=union([box(17.1,NV1-.2,19.25,11.03,B,13.0),box(11.65,10.3,17.2,12.1,B,12.3)]);
const sacCuts=[niche([11.65,SR],W,disc(.5,G0+4.2)),niche([11.65,SR],W,pointed(1.1,G0+.3,G0+3.2)),niche([19.25,8.6],E,pointed(1.0,G0+.6,G0+3.4))];

// ---------------- Toren ----------------
// BAG: u = -15,8 tot -9,4, v = -3,34 tot 3,06; hart op (-12,6, -0,14), waar ook de spitstop in het AHN staat (NAP +52,65).
// Romp tot de kroonlijst op NAP +29,0, galerij tot NAP +30,2 met hoekpinakels tot NAP +32,3 (AHN 28,5-30,4 langs de rand;
// foto RCE 1999 geschaald op de breedte en de spitstop). Achthoekige lantaarn (4,9 m over de vlakken, AHN) tot NAP +38,6 met
// galmgaten en op elke zijde een frontaal tot NAP +40,9, en een achtzijdige naaldspits tot NAP +52,5.
const TC=[-12.6,-.14],TH=3.2,TU0=TC[0]-TH,TU1=TC[0]+TH,TV0=TC[1]-TH,TV1=TC[1]+TH,TTOP=29.0,GAL=30.2;
const tRect=(h)=>rect(TC[0]-h,TC[1]-h,TC[0]+h,TC[1]+h);
const core=prism(rect(TU0,TV0,TU1+.4,TV1),B,TTOP-.2);
const cornice=hull([...at(tRect(TH),TTOP-.3),...at(tRect(TH+.25),TTOP-.05)]);
const gallery=prism(tRect(TH+.15),TTOP-.06,GAL);
const corners=[[-1,-1],[1,-1],[1,1],[-1,1]];
const pinnacles=union(corners.map(([a,b])=>{const u=TC[0]+a*(TH-.35),v=TC[1]+b*(TH-.35),r=rect(u-.5,v-.5,u+.5,v+.5);return union([prism(r,GAL-.01,31.0),hull([...at(r,31.0),[u,v,32.3]])])}));
// Hoekberen (BAG): aan de voorkant per hoek een beer naar voren (1,0 m breed, 0,65 m) en een naar opzij (1,05 m breed,
// 1,0 m); achter aan de westkant een beer van 0,9 m breed en 1,15 m. Met versnijdingen tot onder de kroonlijst (foto's).
const tSteps=(d)=>[[d,G0+6.5],[Math.min(d,.6),G0+13.5],[.35,TTOP-.5]];
const tButt=union([
  stepped([TU0,TV0+.5],W,1.0,tSteps(.65)),stepped([TU0,TV1-.5],W,1.0,tSteps(.65)),
  stepped([-14.97,TV0],S,1.05,tSteps(1.0)),stepped([-14.97,TV1],N,1.05,tSteps(1.0)),
  stepped([-9.75,TV1],N,.9,tSteps(1.15))]);
// In de oksel van toren en schip aan de oostkant een afgeschuind traptorentje (BAG-contour; AHN tot NAP +27,6), met een
// schuine kap tegen de toren (geschat).
const stairPoly=[[-11.6,TV0+.1],[-11.6,-3.6],[-10.42,-4.98],[NF+.2,-4.98],[NF+.2,TV0+.1]];
const stair=union([prism(stairPoly,B,26.0),hull([...at(stairPoly,26.0),[-11.6,TV0+.1,27.4],[NF+.2,TV0+.1,27.4]])]);
// Portaal voor de toren: 3,8 m breed, 0,65 m vóór de gevel, met een frontaal tot NAP +16,45 (foto's).
const PV=1.9,PE=G0+5.3,PA=G0+7.6,PK=(PA-PE)/PV;
const porch=roofed(rect(TU0-.65,TC[1]-PV,TU0+.3,TC[1]+PV),[[0,PK,PA-PK*TC[1]],[0,-PK,PA+PK*TC[1]]]);
const tCuts=[];
const fp=([n,c],s)=>[c[0]+(-n[1])*s,c[1]+n[0]*s];
const front=[W,[TU0-.65,TC[1]]],frontWall=[W,[TU0,TC[1]]],sideS=[S,[TC[0]+.4,TV0]],sideN=[N,[TC[0]+.4,TV1]];
// Voorkant: portaalboog (archivolt), groot venster met maaswerk, drie smalle lancetten onder de kroonlijst.
tCuts.push(niche(fp(front,0),W,pointed(2.4,G0+.5,G0+5.0),.45),niche(fp(frontWall,0),W,pointed(2.8,G0+8.2,G0+17.6),.4));
for(const s of [-.9,0,.9])tCuts.push(niche(fp(frontWall,s),W,pointed(.5,G0+18.3,G0+19.9),.3));
// Zijkanten: een blinde spitsboog onderin en twee hoge blinde velden boven elkaar (foto's 2008, 2019).
for(const f of [sideS,sideN]){const [n]=f;tCuts.push(niche(fp(f,0),n,pointed(1.5,G0+7.6,G0+11.8),.35));
  for(const s of [-1.05,1.05])tCuts.push(niche(fp(f,s),n,rect(-.8,G0+13.6,.8,G0+19.4).map(([a,b])=>[a,b]),.3));}
const towerBody=union([core,tButt,porch]).subtract(union(tCuts));
// Lantaarn en spits.
const LA=2.45,LTOP=38.6,GAPEX=40.9,SA=2.25,SPT=52.5;
const oct=(r,z)=>at(circle(TC,r/Math.cos(Math.PI/8),8,Math.PI/8),z);
const lantern=hull([...oct(LA,GAL-.01),...oct(LA,LTOP)]);
const lCuts=[];const fw=2*LA*Math.tan(Math.PI/8);
for(let k=0;k<8;k++){const a=k*Math.PI/4,n=[Math.cos(a),Math.sin(a)];lCuts.push(niche([TC[0]+n[0]*LA,TC[1]+n[1]*LA],n,pointed(.95,33.6,37.9),.35))}
// Frontalen: driehoekige gevels op elke lantaarnzijde, met de nok tot in de spits.
const gables=union(Array.from({length:8},(_,k)=>{const a=k*Math.PI/4,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const [s,z] of [[-fw/2,LTOP-.01],[fw/2,LTOP-.01],[0,GAPEX]])for(const r of [LA,.9])p.push([TC[0]+n[0]*r+t[0]*s,TC[1]+n[1]*r+t[1]*s,z]);return hull(p)}));
const spire=hull([...oct(SA,LTOP-.01),[TC[0],TC[1],SPT]]);
const tower=union([towerBody,cornice,gallery,pinnacles,lantern.subtract(union(lCuts)),gables,spire,stair]);

const church=union([nave,naveGable,eaves,naveButt,apseButt]).subtract(union(naveCuts));
const annex=union([sacristy,sacFlat]).subtract(union(sacCuts));
const solid=union([church,annex,tower]).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,9 m buiten de gevels (modelcoördinaten): voor het portaal en de toren, langs beide langsgevels tussen
// de steunberen, voor de sacristie en de koorsluiting.
const gp=[[-17.3,-.14],[-15.6,-5.0],[-15.6,4.8],[-6.25,-6.0],[4.4,-6.0],[14.5,-6.0],[-6.4,5.95],[4.2,5.95],[11.0,8.35],[18.2,12.9],[24.6,0],[22.8,-4.6]];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Onze Lieve Vrouw ten Hemelopneming Joppe',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0262100000001210'],
  description:'Onze Lieve Vrouw ten Hemelopneming in Joppe (H.J. Wennekers, 1866-1868): eenbeukige neogotische kerk onder één steil zadeldak met driezijdige koorsluiting, steunberen met versnijdingen en hoge spitsboogvensters als nissen, lage sacristie met zadeldak aan de westkant, en een toren met hoekberen, portaal met frontaal, groot spitsboogvenster, blinde velden, kroonlijst, galerij met hoekpinakels, achthoekige lantaarn met galmgaten en acht frontalen en een achtzijdige naaldspits; oorsprong midden in het schip, x-as langs de nok naar het koor.',
  realWorld:{groundNapM:G0,groundNapRangeM:[8.8,9.6],naveRidgeNapM:RZ,naveEavesNapM:EZ,naveRoofPitchDeg:51.9,sacristyRidgeNapM:SZ,towerCorniceNapM:TTOP,galleryNapM:GAL,lanternTopNapM:LTOP,gableApexNapM:GAPEX,spireTopNapM:SPT,towerM:[6.4,6.4],naveWidthM:+(NV1-NV0).toFixed(2),lengthM:+(23.88-TU0+.65).toFixed(2),built:'1866-1868',architect:'H.J. Wennekers'},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/16707','https://nl.wikipedia.org/wiki/Onze_Lieve_Vrouw_Tenhemelopnemingskerk_(Joppe)','https://reliwiki.nl/index.php/Joppe,_Joppelaan_73_-_Maria_ten_Hemelopneming','https://www.openstreetmap.org/way/54496845','https://commons.wikimedia.org/wiki/Category:O.L._Vrouw_ten_Hemelopneming,_Joppe','https://commons.wikimedia.org/wiki/File:Exterieur_OVERZICHT_GEZIEN_NAAR_HET_NOORDWESTEN_-_Joppe_-_20339748_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Kerk,_exterieur_-_Joppe_-_20120954_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:KerkJoppe.jpg','https://commons.wikimedia.org/wiki/File:Joppe,_kerk.jpg','https://commons.wikimedia.org/wiki/File:Joppelaan_71-73,_Joppe,_Netherlands_-_panoramio_(1).jpg','https://commons.wikimedia.org/wiki/File:7215_Joppe,_Netherlands_-_panoramio.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0262100000001210','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
