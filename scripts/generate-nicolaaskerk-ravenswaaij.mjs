import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Nicolaaskerk (hervormde kerk), Lekbandijk 37 in Ravenswaaij (gemeente Buren); rijksmonumenten 28314 (kerk) en 28315 (toren).
// De middeleeuwse kerk (vermeld 1326, gewijd aan Nicolaas 1471) werd in 1573 verwoest en in 1644-1645 in laatgotische trant
// herbouwd door Paulus Peelen: een eenbeukig schip van vier traveeën met steunberen en een driezijdige sluiting onder één leien
// zadeldak met een schild over de sluiting, en een rijzige bakstenen westtoren in drie geledingen met spitsboognissen, een
// galmgeleding en een slanke achtkante naaldspits op een vierkante voet. Aan de noordkant van de toren staat de
// consistoriekamer van 1853 onder een lessenaarsdak. Kerk, toren en consistorie zijn samen één BAG-pand (0214100000012240).
// Gebouwstelsel: u langs de zijgevels (19,7 graden in RD, de richting van de BAG-langsgevels en de nok in de 3D BAG), van de
// westgevel van de toren (u = 0) naar het koor; y 90 graden linksom, y = 0 op de nok. De zuidwesthoek van de toren
// (RD 151028,1 / 440519,4) ligt op u = 0, y = -3,3. De oorsprong ligt op de as bij u = 12.
// Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt rondom op +5,9 tot +6,1; de modelnul ligt op +6,0.
const slug='nicolaaskerk-ravenswaaij',G0=6.0,B=G0-.3,UO=12,VC=3.3;
const C0=[151028.1,440519.4],A=19.7*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+UO*ax[0]+VC*nx[0]).toFixed(2),+(C0[1]+UO*ax[1]+VC*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b y + c voor elk vlak [a, b, c]; trimUp houdt juist wat erboven ligt (onderkant van een overstek).
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const trimUp=(s,[a,b,c])=>{const n=Math.hypot(a,b,1);return s.trimByPlane([-a/n,-b/n,1/n],c/n)};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
const sq=(c,h,z)=>at(rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h),z);
// Veelhoek (tegen de klok in) met per zijde i (P[i] -> P[i+1]) een eigen verschuiving naar buiten.
const offset=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t}});
  return L.map((l,i)=>{const k=L[(i+L.length-1)%L.length],den=k.t[0]*l.t[1]-k.t[1]*l.t[0];
    const s=((l.p[0]-k.p[0])*l.t[1]-(l.p[1]-k.p[1])*l.t[0])/den;return [k.p[0]+k.t[0]*s,k.p[1]+k.t[1]*s]})};

// Schip en sluiting (BAG): zijgevels op y = -5,02 en 5,02 (10,05 m breed), westgevel van het schip op u = 5,6 (achter de
// toren), rechte zijgevels tot u = 20,8 en dan een driezijdige sluiting met zijden van 45 graden tot de oostzijde op
// u = 23,73 (BAG 23,66-23,80), 4,14 m breed (een halve achthoek).
const WN=5.02,NU0=5.6,CS=20.8,CE=23.73,CW2=2.07;
const P=[[NU0,-WN],[CS,-WN],[CE,-CW2],[CE,CW2],[CS,WN],[NU0,WN]];
// Dak: twee vlakken met helling 1,57 (57,5 graden; 3D BAG 1,547 noord en 1,596 zuid, AHN 1,44-1,58) tot de nok op NAP +21,8
// (3D BAG 21,81; AHN 21,6-21,9). De goot ligt daarmee op +13,92 (3D BAG 13,8-14,1). De drie schilden van de sluiting komen in
// één top op de nok bij u = 20,55 (3D BAG 20,55); de oostzijde wordt zo 68 graden (3D BAG 67), de schuine zijden 64.
const R=21.8,K=1.57,E=R-K*WN,UA=20.55,mains=[[0,K,R],[0,-K,R]];
const apse=[];
for(const i of [1,2,3]){const p=P[i],q=P[i+1],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  const d=(p[0]-UA)*n[0]+p[1]*n[1],s=(R-E)/d;apse.push([-s*n[0],-s*n[1],R+s*UA*n[0]])}
const roofs=[...mains,...apse];
const body=trim(prism(P,B,40),roofs);
// Overstek van 0,3 m langs de goten met een onderkant van 45 graden; aan de westgevel geen overstek.
const eaves=trim(hull([...at(P,E-.9),...at(offset(P,[.3,.3,.3,.3,.3,0]),E-.6),...at(offset(P,[.3,.3,.3,.3,.3,0]),E+8)]),roofs);
// Topgevelstukken van de westgevel naast de toren: 0,35 m boven het dak, 0,6 m dik (foto RCE 1965).
const copings=[-1,1].map(s=>trim(prism(rect(NU0-.05,s<0?-WN:3.0,NU0+.6,s<0?-3.0:WN),B,40),mains.map(([a,b,c])=>[a,b,c+.35])));

// Toren (BAG u = 0 tot 6,4, y = -3,3 tot 3,2; 3D BAG-goot 27,4-27,7): drie geledingen met versnijdingen van 45 graden. Onderste
// 6,45 m breed tot +12,8, middelste 6,0 m tot +21,2, galmgeleding 5,8 m tot +27,0 (banden van de foto's RCE 1965 en 2012,
// geschaald op de torenhoogte; de band onder de galmgeleding ligt net boven de nok van het schip). Kroonlijst als kraag van
// 45 graden naar een overstek van 0,6 m op +27,6. Daarop een vierkant schild (3D BAG 48 graden) dat overgaat in een achtkant
// van 3,7 m over de vlakken op +29,5 (AHN: straal 1,8-2,2 boven +29) en de achtkante naald tot +42,5 (AHN: straal 1,3 op +34,
// 0,8 op +37, hoogste cel +44,0 met kruis en bol). Kruis en haan zijn dunner dan 0,9 m en weggelaten.
const TC=[3.2,-.05],T1=3.22,T2=3.0,T3=2.9,Z1=12.8,Z2=21.2,Z3=27.0,ZE=27.6,TO=3.5,ZO=29.5,RO=1.85,ZA=42.5;
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=k*Math.PI/4+Math.PI/8,f=r/Math.cos(Math.PI/8);return [TC[0]+f*Math.cos(a),TC[1]+f*Math.sin(a),z]});
const tower=union([hull([...sq(TC,T1,B),...sq(TC,T1,Z1-(T1-T2)),...sq(TC,T2,Z1)]),hull([...sq(TC,T2,Z1-.05),...sq(TC,T2,Z2-(T2-T3)),...sq(TC,T3,Z2)]),
  prism(rect(TC[0]-T3,TC[1]-T3,TC[0]+T3,TC[1]+T3),Z2-.05,Z3),hull([...sq(TC,T3,Z3-.05),...sq(TC,TO,ZE-.05),...sq(TC,TO,ZE)]),
  hull([...sq(TC,TO,ZE-.02),...oct(RO,ZO)]),hull([...oct(RO,ZO-.02),[TC[0],TC[1],ZA]])]);

// Consistoriekamer (1853) tegen de noordgevel van de toren en de westgevel van het schip (BAG u = -0,15 tot 6,35,
// y = 3,2 tot 6,65): lessenaarsdak met helling 1,04 (46 graden; 3D BAG 1,042, AHN 1,0-1,1) van +12,8 tegen de toren naar een
// goot op +9,2 aan de noordkant (3D BAG 9,22-9,57), met een overstek van 0,25 m en een onderkant van 45 graden.
const KU0=-.15,KU1=6.35,KY0=3.2,KY1=6.65,KS=1.042,KC=19.58-KS*VC,lean=[[0,-KS,KC]];
const consistory=union([trim(prism(rect(KU0,KY0-.1,KU1,KY1),B,40),lean),
  trimUp(trim(prism(rect(KU0-.25,KY1-.6,KU1,KY1+.25),B,40),lean),[0,1,KC-KS*KY1-.6-KY1]),
  trimUp(trim(prism(rect(KU0-.25,KY0,KU0+.5,KY1+.25),B,40),lean),[-1,-KS,KC-.6+KU0])]);

// Steunberen (BAG en foto's): 0,9 m breed, 1,25 m diep aan de voet, een versnijding van 45 graden op 3 m boven het maaiveld
// naar 1,0 m, tot +11,9 en daarop een kapje met een zadeldakje van 45 graden met de nok haaks op de muur tot +12,35 (AHN +12,3
// tot +12,4 op de buitenkant; foto's RCE 1965 en 2012). Op de zuidgevel bij u = 6,0 (hoek), 9,53, 13,2 en 16,83; op de
// noordgevel bij u = 9,65, 13,34 en 17,12; schuin (op de bissectrice) op de vier hoeken van de sluiting.
const buttress=([u,v],deg,w=.9)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]];
  const pt=(e,s,z)=>[u+e*n[0]+s*t[0],v+e*n[1]+s*t[1],z],Z0=G0+3,ZT=11.9,D1=1.25,D2=1.0,p1=[],p2=[],p3=[];
  for(const s of [-w/2,w/2]){p1.push(pt(-.6,s,B),pt(D1,s,B),pt(D1,s,Z0),pt(D2,s,Z0+D1-D2),pt(-.6,s,Z0+D1-D2));
    p2.push(pt(-.6,s,Z0),pt(D2,s,Z0),pt(D2,s,ZT),pt(-.6,s,ZT))}
  for(const e of [-.6,D2])p3.push(pt(e,-w/2,ZT-.02),pt(e,w/2,ZT-.02),pt(e,0,ZT+w/2));
  return union([hull(p1),hull(p2),hull(p3)])};
const buttresses=[...[6.0,9.53,13.2,16.83].map(u=>buttress([u,-WN],-90)),...[9.65,13.34,17.12].map(u=>buttress([u,WN],90))];
const normalDeg=i=>{const p=P[i],q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]);return Math.atan2(-t[0],t[1])*180/Math.PI};
for(const i of [1,2,3,4]){let a=normalDeg(i-1),b=normalDeg(i);if(b-a>180)b-=360;if(a-b>180)a-=360;buttresses.push(buttress(P[i],(a+b)/2))}

// Vensters, deuren en spaarvelden als blinde nissen van 0,35 m; het profiel (s, z in NAP) op het gevelvlak wordt aan de
// achterkant evenveel verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt.
// Maten uit de RCE-foto's van 1965 en de foto's van 2009-2012, geschaald op de goot, de torenbreedte en het maaiveld.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const niche=([u,v],deg,prof,depth=.35,front=.1)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Schip: een spitsboogvenster van 1,6 m in elke travee, in beide zijgevels, en in elke zijde van de sluiting.
const W=pointed(1.6,G0+1.9,12.6);
for(const u of [7.8,11.45,15.1,18.75])cuts.push(niche([u,-WN],-90,W),niche([u,WN],90,W));
for(const i of [1,2,3]){const p=P[i],q=P[i+1];cuts.push(niche([(p[0]+q[0])/2,(p[1]+q[1])/2],normalDeg(i),W))}
// Toren, onderste geleding: in de westgevel een spitsboognis van 1,8 m met de ingang en het oculus (foto's 2009 en 2012).
const TW=TC[0]-T1;
cuts.push(niche([TW,TC[1]],180,pointed(1.8,B+.3,G0+5.6),.4));
// Middelste geleding: twee spitsboognissen (spaarvelden met vorktracering) van 1,1 m op de west-, zuid- en noordzijde.
for(const [deg,c,h] of [[180,[TC[0]-T2,TC[1]],1],[-90,[TC[0],TC[1]-T2],0],[90,[TC[0],TC[1]+T2],0]])for(const o of [-1.3,1.3])
  cuts.push(niche(h?[c[0],c[1]+o]:[c[0]+o,c[1]],deg,pointed(1.1,Z1+.6,Z2-.5)));
// Galmgeleding: twee spitsboognissen van 1,2 m met de galmgaten op elke zijde.
for(const [deg,c,h] of [[180,[TC[0]-T3,TC[1]],1],[0,[TC[0]+T3,TC[1]],1],[-90,[TC[0],TC[1]-T3],0],[90,[TC[0],TC[1]+T3],0]])for(const o of [-1.25,1.25])
  cuts.push(niche(h?[c[0],c[1]+o]:[c[0]+o,c[1]],deg,pointed(1.2,Z2+.5,Z3-.5),.3));
// Consistoriekamer: twee vensters en een deur in de noordgevel (foto 2012), een venster in de westgevel.
const sqr=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1-w/2],[0,z1],[-w/2,z1-w/2]];
cuts.push(niche([1.2,KY1],90,sqr(.9,G0+.9,G0+2.6)),niche([2.9,KY1],90,sqr(1.0,B+.3,G0+2.3)),niche([4.6,KY1],90,sqr(.9,G0+.9,G0+2.6)),
  niche([KU0,4.9],180,sqr(.9,G0+.9,G0+2.6)));

const solid=union([body,eaves,...copings,tower,consistory,...buttresses]).subtract(union(cuts)).translate([-UO,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8 m buiten de gevels (gebouwstelsel, omgerekend naar het model): langs beide zijgevels van het schip, voor
// de westgevel van de toren, voor de consistoriekamer, langs de zuidgevel naast de toren en voor de oostzijde.
const gp=[[8,-WN-.8],[12,-WN-.8],[16,-WN-.8],[19.5,-WN-.8],[8,WN+.8],[12,WN+.8],[16,WN+.8],[19.5,WN+.8],[-.8,-2],[-.95,1.5],[3,KY1+.8],[3,-3.3-.8],[CE+.8,0]]
  .map(([u,v])=>[+(u-UO).toFixed(2),+v.toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Nicolaaskerk Ravenswaaij',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0214100000012240'],
  description:'Nicolaaskerk (hervormde kerk) aan de Lekbandijk in Ravenswaaij, herbouwd in 1644-1645 in laatgotische trant: eenbeukig schip van vier traveeën met steunberen en een driezijdige sluiting onder één leien zadeldak met schild, een westtoren in drie geledingen met spitsboognissen en een slanke achtkante naaldspits op een vierkante voet, en de consistoriekamer van 1853 onder een lessenaarsdak; vensters, deur en nissen als blinde nissen; oorsprong op de nok bij u = 12, x-as langs de zijgevels (19,7 graden), +y naar het noorden.',
  realWorld:{groundNapM:G0,baseNapM:B,ridgeNapM:R,eavesNapM:+E.toFixed(2),roofSlopeDeg:57.5,towerBandsNapM:[Z1,Z2],towerCorniceNapM:ZE,spireOctagonBaseNapM:ZO,spireTopNapM:ZA,naveAndChoirM:[CE-NU0,2*WN],towerSideM:2*T1,consistoryEavesNapM:9.2,built:'1644-1645 (herbouw), consistoriekamer 1853'},
  sources:['https://reliwiki.nl/index.php/Ravenswaaij,_Lekbandijk_37_-_Nicolaas','https://nl.wikipedia.org/wiki/Hervormde_kerk_(Ravenswaaij)','https://monumentenregister.cultureelerfgoed.nl/monumenten/28314','https://monumentenregister.cultureelerfgoed.nl/monumenten/28315','https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk,_Ravenswaaij','https://www.openstreetmap.org/way/58031923','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0214100000012240','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
