import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Willibrorduskerk (rooms-katholiek) in Steenderen (gemeente Bronckhorst, Gelderland); gemeentelijk
// monument. Gebouwd 1862-1864 naar ontwerp van H.J. Wennekers, met neoromaanse en neogotische invloeden: een zaalkerk onder één
// zadeldak met steunberen en hoge vensters, een smaller en lager koor met een ronde apsis, aan weerszijden van het koor een lage
// sacristie met een dwars zadeldak, aan de zuidkant een plat afgedekte aanbouw, en een slanke westtoren van vier geledingen met
// een ingesnoerde naaldspits. Kerk, toren en aanbouwen zijn samen één BAG-pand (1876100000016303, bouwjaar in de BAG 1900).
// Gebouwstelsel: u langs de zijgevels (31,0 graden in RD, de richting van de BAG-langsgevels en van de nok in AHN en 3D BAG),
// van west naar oost; v 90 graden linksom (naar het noordwesten). De noordwesthoek van het schip, RD 209853,13 / 453249,15,
// ligt op u = 0, v = 0,54. De oorsprong ligt op de nok van het schip bij u = 13,2.
// Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt op +10,05 voor de toren, +9,85 tot +10,0 langs de zijgevels en +9,75 tot
// +9,8 achter de apsis; de modelnul ligt op +9,85.
const slug='willibrorduskerk-steenderen',G0=9.85,B=G0-.3,UO=13.2,VO=-6.545;
const C0=[209853.13,453249.15],A=31.0*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+UO*ax[0]+VO*nx[0]).toFixed(2),+(C0[1]+UO*ax[1]+VO*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
// Veelhoek (tegen de klok in) met per zijde i (P[i] -> P[i+1]) een eigen verschuiving naar buiten.
const offset=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t}});
  return L.map((l,i)=>{const k=L[(i+L.length-1)%L.length],den=k.t[0]*l.t[1]-k.t[1]*l.t[0];
    const s=((l.p[0]-k.p[0])*l.t[1]-(l.p[1]-k.p[1])*l.t[0])/den;return [k.p[0]+k.t[0]*s,k.p[1]+k.t[1]*s]})};
// Overstek van d m langs de zijden met d > 0, onderkant onder 45 graden van E - 0,9 aan de muur naar E - 0,9 + d.
const eavesOf=(P,d,E,roofs)=>trim(hull([...at(P,E-.9),...at(offset(P,d),E-.9+Math.max(...d)),...at(offset(P,d),E+8)]),roofs);

// Schip (BAG): westgevel op u = 1,08, oostgevel op u = 25,3 (nok in het AHN), noordgevel op v = 0,54 en zuidgevel op v = -13,63
// (14,2 m breed). Zadeldak met helling 1,06 (46,7 graden; 3D BAG 45,9 en 46,0, AHN 1,03-1,06) tot de nok op NAP +26,62
// (3D BAG 26,60, AHN 26,6) midden op v = -6,545; de goot ligt daarmee op +19,1 (3D BAG 19,25-19,9). Overstek 0,3 m langs beide
// zijgevels (de kroonlijst met rondboogfries op de foto's).
const NU0=1.08,NU1=25.3,NN=.54,NS=-13.63,VR=(NN+NS)/2,RN=26.62,KN=1.06,EN=RN-KN*(NN-VR);
const naveRoofs=[[0,KN,RN-KN*VR],[0,-KN,RN+KN*VR]];
const nP=rect(NU0,NS,NU1,NN);
const nave=trim(prism(nP,B,40),naveRoofs);
const naveEaves=eavesOf(nP,[.3,0,.3,0],EN,naveRoofs);
// Topgevels van het schip in het westen (achter de toren) en het oosten (boven het koordak): rollaag 0,3 m boven het dak, 0,45 m dik.
const gables=[trim(prism(rect(NU0-.05,NS,NU0+.45,NN),B,40),naveRoofs.map(([a,b,c])=>[a,b,c+.3])),
  trim(prism(rect(NU1-.45,NS,NU1+.05,NN),B,40),naveRoofs.map(([a,b,c])=>[a,b,c+.3]))];
// Hoekpijlers van de westgevel (BAG): 1,08 m voor de gevel, 1,83 en 2,05 m breed, tot NAP +18,0 en dan een afdekking van
// 45 graden tegen de gevel (foto's 2010 en 2014; AHN 7,0-7,8 m boven het maaiveld op de pijler).
const pier=(v0,v1)=>hull([...at(rect(0,v0,NU0+.1,v1),B),...at(rect(0,v0,NU0+.1,v1),18.0),[NU0+.1,v0,18.0+NU0+.1],[NU0+.1,v1,18.0+NU0+.1]]);
const piers=[pier(-1.29,NN),pier(NS,-11.58)];
// Dakkapelletjes (ortho: twee op elk dakvlak, op u = 8,35 en 18,0, 1,0 m breed): een kastje met een zadeldakje van 45 graden,
// de voorkant 1,3 m binnen de gevel.
const dormer=(u,side)=>{const vf=side>0?NN-1.3:NS+1.3,zf=EN+KN*1.3,vb=vf-side*2.2,p=[];
  for(const s of [-.5,.5])for(const v of [vf,vb])p.push([u+s,v,zf-.2],[u+s,v,zf+1.0]);
  for(const v of [vf,vb])p.push([u,v,zf+1.5]);return hull(p)};
const dormers=[8.35,18.0].flatMap(u=>[dormer(u,1),dormer(u,-1)]);

// Koor (BAG): rechte muren van de oostgevel van het schip tot u = 29,78 op v = -3,2 en -9,96 (6,76 m breed, as op v = -6,58),
// dan een ronde apsis met straal 3,38 tot u = 33,16 (BAG 33,14-33,16). Zadeldak met de nok op NAP +23,7 (3D BAG 23,65-23,82,
// AHN 23,6-23,7), helling 1,0 (3D BAG 44,8 en 45,5 graden), goot op +20,3 (AHN 20,15 op de overstek); de apsis heeft een
// kegeldak met dezelfde helling en de top op het eind van de nok (ortho: zinken kegel met naden). Overstek 0,3 m.
const CU0=NU1-.1,UA=29.78,CN=-3.2,CS=-9.96,CV=(CN+CS)/2,CH=(CN-CS)/2,RC=23.7,KC=1.0,EC=RC-KC*CH;
const halfRing=(r,z)=>Array.from({length:17},(_,k)=>{const a=-Math.PI/2+k*Math.PI/16;return [UA+r*Math.cos(a),CV+r*Math.sin(a),z]});
const choirRoofs=[[0,KC,RC-KC*CV],[0,-KC,RC+KC*CV]];
const cP=rect(CU0,CS,UA,CN);
const choir=trim(prism(cP,B,40),choirRoofs);
const choirEaves=eavesOf(cP,[.3,0,.3,0],EC,choirRoofs);
const apse=union([hull([...halfRing(CH,B),...halfRing(CH,EC-.9)]),
  hull([...halfRing(CH,EC-.9),...halfRing(CH+.3,EC-.6),...halfRing(CH+.3,EC-.3),[UA,CV,RC]])]);

// Sacristieën aan weerszijden van het koor (BAG): noord u = 25,3 tot 29,75, v = 0,12 tot het koor; zuid u = 25,3 tot 29,6,
// v = -13,08 tot het koor. Zadeldak haaks op de as met de nok op u = 27,45 en NAP +17,7 (3D BAG 17,58-17,81, AHN 17,4-17,7),
// helling 1,0 (3D BAG 43,6-47,4 graden), goot op +15,5 (3D BAG 15,23-15,77); de topgevels kijken naar het noorden en zuiden.
const SU0=25.3,SUR=27.45,RS=17.7,KS=1.0;
const sRoofs=[[KS,0,RS-KS*SUR],[-KS,0,RS+KS*SUR]];
const sacN=trim(prism(rect(SU0,CN-.1,29.75,.12),B,40),sRoofs),sacS=trim(prism(rect(SU0,-13.08,29.6,CS+.1),B,40),sRoofs);
// Platte aanbouw aan de zuidkant (BAG u = 15,5 tot 26,3, v = -17,0 tot de zuidgevel), dak op NAP +13,25 (3D BAG 13,13-13,30).
const annex=prism(rect(15.5,-17.0,26.3,NS+.1),B,13.25);

// Toren (BAG u = -3,13 tot 1,08, v = -8,71 tot -4,23). Vier geledingen (foto's 2010 en 2014, geschaald op het maaiveld en de
// kroonlijst): de onderste met de ingang en hoeklisenen 0,15 m dikker tot NAP +16,85 en een versnijding van 45 graden, de
// tweede tot +24,9 met een dubbel venster en een oculus, de derde tot +30,1 met twee smalle vensters per zijde, de vierde tot
// +34,6 met twee galmgaten per zijde. Kroonlijst als kraag van 45 graden naar 0,25 m overstek tot +34,8 (AHN: vlak op 34,7).
// Daarop de ingesnoerde naaldspits: een vierkante voet die in 2,2 m overgaat in een achtkant van 2,4 m over de vlakken op
// +37,0, en de achtkante naald tot +47,3 (3D BAG 47,25; AHN-breedte 3,2 op +35,7, 2,1 op +37,7 en 1,5 op +40,7; hoogste cel
// +50,65 met kruis en haan).
const TU0=-3.13,TU1=1.08,TV0=-8.71,TV1=-4.23,TCu=(TU0+TU1)/2,TCv=(TV0+TV1)/2,hu=(TU1-TU0)/2,hv=(TV1-TV0)/2;
const Z1=16.85,ZK=34.6,ZK2=34.8,ZO=37.0,RO=1.2,ZA=47.3;
const tsq=(du,dv,z,east=0)=>at(rect(TCu-hu-du,TCv-hv-dv,TCu+hu+du+east,TCv+hv+dv),z);
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=k*Math.PI/4+Math.PI/8,f=r/Math.cos(Math.PI/8);return [TCu+f*Math.cos(a),TCv+f*Math.sin(a),z]});
const tower=union([hull([...tsq(.15,.15,B,.1),...tsq(.15,.15,Z1,.1),...tsq(0,0,Z1+.15,.1)]),hull([...tsq(0,0,Z1,.1),...tsq(0,0,ZK-.25,.1)]),
  hull([...tsq(0,0,ZK-.27),...tsq(.25,.25,ZK),...tsq(.25,.25,ZK2)]),hull([...tsq(.1,.1,ZK2-.02),...oct(RO,ZO)]),hull([...oct(RO,ZO-.02),[TCu,TCv,ZA]])]);

// Steunberen (ortho en foto's): tussen de vijf traveeën van het schip op u = 5,92, 10,77, 15,61 en 20,46 aan beide zijgevels;
// 0,9 m breed, 0,8 m diep tot een versnijding van 45 graden op 3,5 m boven het maaiveld, daarboven 0,55 m diep tot NAP +18,0
// en een schuine afdekking van 45 graden tegen de muur.
const buttress=([u,v],deg,ZTop,w=.9)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]];
  const pt=(e,s,z)=>[u+e*n[0]+s*t[0],v+e*n[1]+s*t[1],z],Z0=G0+3.5,D1=.8,D2=.55,p1=[],p2=[];
  for(const s of [-w/2,w/2]){p1.push(pt(-.6,s,B),pt(D1,s,B),pt(D1,s,Z0),pt(D2,s,Z0+D1-D2),pt(-.6,s,Z0+D1-D2));
    p2.push(pt(-.6,s,Z0),pt(D2,s,Z0),pt(D2,s,ZTop),pt(-.6,s,ZTop+D2+.6))}
  return union([hull(p1),hull(p2)])};
const BU=[5.92,10.77,15.61,20.46];
const buttresses=[...BU.map(u=>buttress([u,NN],90,18.0)),...BU.map(u=>buttress([u,NS],-90,18.0))];

// Vensters en deuren als blinde nissen van 0,35 m; het profiel (s, z in NAP) op het gevelvlak loopt aan de achterkant evenveel
// lager door als de nis diep is, zodat het plafond onder 45 graden de muur in loopt.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const niche=([u,v],deg,prof,depth=.35,front=.1)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Schip: in elke travee een hoog venster van 1,1 m, van NAP +13,6 tot +18,2 (boven het dak van de platte aanbouw).
for(const u of [3.5,8.35,13.19,18.03,22.88]){cuts.push(niche([u,NN],90,pointed(1.1,13.6,18.2)));if(u<15)cuts.push(niche([u,NS],-90,pointed(1.1,13.6,18.2)))}
// Apsis: drie vensters van 1,0 m (geschat) van +14,0 tot +18,0.
for(const d of [-50,0,50]){const a=d*Math.PI/180;cuts.push(niche([UA+CH*Math.cos(a),CV+CH*Math.sin(a)],d,pointed(1.0,14.0,18.0)))}
// Toren, westzijde: de ingang van 1,8 m tot +14,6, het dubbele venster (2 x 0,9 m, +17,6 tot +21,5) en de oculus (1,0 m op +23,0).
const W=[TU0-.15,TCv];
cuts.push(niche(W,180,pointed(1.8,B+.3,14.6),.5),niche([W[0]+.15,TCv-.6],180,pointed(.9,17.6,21.5)),niche([W[0]+.15,TCv+.6],180,pointed(.9,17.6,21.5)),
  niche([W[0]+.15,TCv],180,Array.from({length:8},(_,k)=>{const a=k*Math.PI/4+Math.PI/8;return [.55*Math.cos(a),23.0+.55*Math.sin(a)]}),.3));
// Toren, derde en vierde geleding: twee smalle vensters (0,7 m, +25,6 tot +29,3) en twee galmgaten (0,8 m, +30,8 tot +33,8) per zijde;
// aan de oostkant alleen boven het schipdak.
for(const [deg,c] of [[180,[TU0,TCv]],[-90,[TCu,TV0]],[90,[TCu,TV1]],[0,[TU1,TCv]]]){const t=[-Math.sin(deg*Math.PI/180),Math.cos(deg*Math.PI/180)];
  for(const s of [-.6,.6]){const p=[c[0]+t[0]*s,c[1]+t[1]*s];if(deg!==0)cuts.push(niche(p,deg,pointed(.7,25.6,29.3),.3));cuts.push(niche(p,deg,pointed(.8,30.8,33.8),.3))}}

const solid=union([nave,naveEaves,...gables,...piers,...dormers,choir,choirEaves,apse,sacN,sacS,annex,tower,...buttresses])
  .subtract(union(cuts)).translate([-UO,-VO,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8 m buiten de gevels (gebouwstelsel, omgerekend naar het model): vijf langs de noordgevel tussen de
// steunberen, drie langs de zuidgevel, twee voor de platte aanbouw, één voor elke sacristie en één achter de apsis.
// Het iets hogere plein voor de toren (+10,05 tot +10,45) ligt er bewust buiten.
const gp=[[3.5,NN+.8],[8.35,NN+.8],[13.19,NN+.8],[18.03,NN+.8],[22.88,NN+.8],[3.5,NS-.8],[8.35,NS-.8],[13.19,NS-.8],
  [18.0,-17.8],[24.0,-17.8],[27.45,.92],[27.45,-13.88],[UA+CH+.8,CV]].map(([u,v])=>[+(u-UO).toFixed(2),+(v-VO).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Willibrorduskerk Steenderen',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1876100000016303'],
  description:'Rooms-katholieke Willibrorduskerk in Steenderen (Bronckhorst, 1862-1864, H.J. Wennekers): zaalkerk onder één zadeldak met steunberen, hoge vensters als nissen en dakkapelletjes, hoekpijlers aan de westgevel, een lager koor met ronde apsis onder een kegeldak, lage sacristieën met dwarse zadeldaken aan weerszijden van het koor, een platte aanbouw aan de zuidkant en een westtoren van vier geledingen met kroonlijst en ingesnoerde achtkante naaldspits; oorsprong op de nok van het schip bij u = 13,2, x-as langs de zijgevels (31,0 graden), +y naar het noordwesten.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:RN,naveEavesNapM:+EN.toFixed(2),naveRoofSlopeDeg:46.7,choirRidgeNapM:RC,choirEavesNapM:+EC.toFixed(2),sacristyRidgeNapM:RS,annexRoofNapM:13.25,towerCorniceNapM:ZK2,spireOctagonBaseNapM:ZO,spireTopNapM:ZA,naveM:[NU1-NU0,NN-NS],choirM:[UA+CH-NU1,CN-CS],towerM:[TU1-TU0,TV1-TV0],built:'1862-1864'},
  sources:['https://nl.wikipedia.org/wiki/Willibrorduskerk_(Steenderen)','https://commons.wikimedia.org/wiki/Category:Willibrorduskerk_(Steenderen)','https://www.openstreetmap.org/way/268717168','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1876100000016303','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
