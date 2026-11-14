import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Petruskerk (hervormde kerk), Kerkweg 2 in Spankeren (gemeente Rheden); rijksmonument 42134. Eenvoudige zaalkerk van
// 1803-1804 onder één zadeldak met een schild aan de oostzijde, met lisenen en drie spitsboogvensters per zijgevel, en tegen
// de westzijde de twaalfde-eeuwse tufstenen toren van de oude dorpskerk, in de negentiende eeuw met een bakstenen geleding
// verhoogd en bekroond met een ingesnoerde achtkante naaldspits op een laag schild, met wijzerplaatkasten. In de hoek van de
// noordgevel van de toren en de westgevel van het schip staat een aanbouw onder een lessenaarsdak. Alles is één BAG-pand
// (0275100000031093). Het register noemt een driezijdige sluiting, maar BAG, 3D BAG, AHN en luchtfoto tonen een rechte
// oostgevel onder een schild; het model volgt de metingen.
// Gebouwstelsel: u langs de zijgevels (13,2 graden in RD: noordgevel 13,2, zuidgevel 12,8, nok in de 3D BAG 13,3), u = 0 op
// de westgevel van het schip; y 90 graden linksom, y = 0 op de nok. De zuidwesthoek van het schip (RD 204871,49 / 452408,67)
// ligt op u = 0, y = -4,97. De oorsprong ligt op de nok bij u = 10.
// Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt rondom op +12,4 tot +12,8; de modelnul ligt op +12,6.
const slug='petruskerk-spankeren',G0=12.6,B=G0-.3,UO=10,VC=4.97;
const C0=[204871.49,452408.67],A=13.2*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+UO*ax[0]+VC*nx[0]).toFixed(2),+(C0[1]+UO*ax[1]+VC*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b y + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
// Veelhoek (tegen de klok in) met per zijde i (P[i] -> P[i+1]) een eigen verschuiving naar buiten.
const offset=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t}});
  return L.map((l,i)=>{const k=L[(i+L.length-1)%L.length],den=k.t[0]*l.t[1]-k.t[1]*l.t[0];
    const s=((l.p[0]-k.p[0])*l.t[1]-(l.p[1]-k.p[1])*l.t[0])/den;return [k.p[0]+k.t[0]*s,k.p[1]+k.t[1]*s]})};

// Schip (BAG): zijgevels op y = -4,98 en 4,98 (9,96 m breed), van de westgevel op u = 0 tot de rechte oostgevel op u = 20,37.
const WN=4.98,UE=20.37,P=rect(0,-WN,UE,WN);
// Dak: twee vlakken met helling 1,38 (54 graden; 3D BAG 53,9 en 54,2, AHN 1,35-1,45) tot de nok op NAP +25,1 (3D BAG
// 25,05-25,10; AHN 24,9-25,0), en een schild met dezelfde helling over de oostgevel (3D BAG 53,2 graden, top op u = 15,0), zodat
// alle goten op één hoogte liggen: de muur houdt op +18,23 op, de goot van de overstek van 0,3 m ligt op +17,8 (3D BAG 17,8-18,1).
const R=25.1,K=1.38,E=R-K*WN,UH=UE-(R-E)/K,roofs=[[0,K,R],[0,-K,R],[-K,0,R+K*UH]];
const body=trim(prism(P,B,40),roofs);
// Overstek van 0,3 m langs de goten en het schild met een onderkant van 45 graden (witte houten gootlijst); niet aan de westgevel.
const eaves=trim(hull([...at(P,E-.9),...at(offset(P,[.3,.3,.3,0]),E-.6),...at(offset(P,[.3,.3,.3,0]),E+8)]),roofs);
// Lisenen (foto's 2011, 2014 en 2022): acht per zijgevel op gelijke afstand, de buitenste op de hoeken, 0,6 m breed en 0,3 m
// voor de muur (dieper dan in het echt, zodat ze op 1:1000 te zien zijn), tot in de gootlijst.
const LS=(UE-.6)/7,lis=[];
for(let k=0;k<8;k++){const u=.3+k*LS;lis.push(prism(rect(u-.3,-WN-.3,u+.3,-WN+.1),B,E-.5),prism(rect(u-.3,WN-.1,u+.3,WN+.3),B,E-.5))}

// Toren (BAG u = -4,85 tot 0, y = -2,82 tot 2,58; AHN gelijk): rechte schacht met de muur tot +27,1 (AHN-rand 27,2-27,5),
// een overstek van 0,3 m met een onderkant van 45 graden, een laag schild (3D BAG 27,0-29,8) dat overgaat in de achtkante naald
// met 1,35 m over de vlakken op +29,6 (AHN: straal 0,9-1,0 op +32,4 tot +33,2) en de top op +41,6 (hoogste AHN-cel +41,33 boven
// het hart; bol, kruis en haan daarboven zijn dunner dan 0,9 m en weggelaten). De knik tussen schild en naald is de insnoering.
const TU0=-4.85,TU1=0,TY0=-2.82,TY1=2.58,TC=[(TU0+TU1)/2,(TY0+TY1)/2],ZT=27.1,ZO=29.6,RO=1.35,ZA=41.6;
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=k*Math.PI/4+Math.PI/8,f=r/Math.cos(Math.PI/8);return [TC[0]+f*Math.cos(a),TC[1]+f*Math.sin(a),z]});
const TR=rect(TU0,TY0,TU1,TY1),TRo=rect(TU0-.3,TY0-.3,TU1+.3,TY1+.3);
const tower=union([prism(rect(TU0,TY0,TU1+.3,TY1),B,ZT),hull([...at(TR,ZT-.32),...at(TRo,ZT),...at(TRo,ZT+.15)]),
  hull([...at(TRo,ZT+.13),...oct(RO,ZO)]),hull([...oct(RO,ZO-.02),[TC[0],TC[1],ZA]])]);
// Wijzerplaatkasten op de zuid-, west- en noordzijde (zuid en west op de foto's; noord aangenomen): 1,9 m breed, 0,3 m voor
// de muur met een onderkant van 45 graden, van +26,0 tot +28,1 en een tentdakje van 45 graden tot +28,75.
const clock=(deg)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]];
  const f=Math.abs(n[0])>.5?(n[0]>0?TU1-TC[0]:TC[0]-TU0):(n[1]>0?TY1-TC[1]:TC[1]-TY0);
  const pt=(e,s,z)=>[TC[0]+(f+e)*n[0]+s*t[0],TC[1]+(f+e)*n[1]+s*t[1],z],w=.95,box=[],cap=[];
  for(const s of [-w,w]){box.push(pt(0,s,25.7),pt(.3,s,26.0),pt(.3,s,28.1),pt(-1.2,s,28.1),pt(-1.2,s,25.7));
    cap.push(pt(.3,s,28.08),pt(-1.2,s,28.08))}
  cap.push(pt(-.45,0,28.75));return union([hull(box),hull(cap)])};
const clocks=[-90,180,90].map(clock);

// Aanbouw in de hoek van toren en schip (BAG u = -4,75 tot 0, y = 2,58 tot 5,0; foto Reliwiki van het noordwesten):
// lessenaarsdak met helling 0,605 (31 graden; 3D BAG 16,85 tegen de toren, 15,24 aan de noordgevel) en een overstek van 0,25 m
// aan de noord- en westzijde met een onderkant van 45 graden.
const AU0=-4.75,AY1=WN,lean=[[0,-.605,16.85+.605*2.34]];
const annex=union([trim(prism(rect(AU0,TY1-.1,.2,AY1),B,40),lean),
  trim(hull([...at(rect(AU0,AY1-.6,.2,AY1),15.24-.95),...at(rect(AU0-.25,AY1-.6,.2,AY1+.25),15.24-.7),...at(rect(AU0-.25,AY1-.6,.2,AY1+.25),20)]),lean),
  trim(hull([...at(rect(AU0,TY1,AU0+.6,AY1),14.5),...at(rect(AU0-.25,TY1,AU0+.6,AY1+.25),14.75),...at(rect(AU0-.25,TY1,AU0+.6,AY1+.25),20)]),lean)]);

// Vensters, deuren en galmgaten als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt. Maten uit de foto's,
// geschaald op de goot, de torenbreedte en het maaiveld.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const niche=([u,v],deg,prof,depth=.35,front=.1)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Schip: drie spitsboogvensters van 1,4 m (+14,2 tot +17,4) per zijgevel, in het tweede, vierde en zesde vak tussen de lisenen;
// twee in de oostgevel naast de preekstoel (foto's van het interieur).
const W=pointed(1.4,14.2,17.4);
for(const k of [1,3,5]){const u=.3+(k+.5)*LS;cuts.push(niche([u,-WN],-90,W),niche([u,WN],90,W))}
for(const y of [-2.3,2.3])cuts.push(niche([UE,y],0,W));
// Toren: rondboogdeur in de westgevel (foto Reliwiki), twee galmgaten van 0,7 m onder elke wijzerplaatkast (+24,1 tot +25,6).
cuts.push(niche([TU0,TC[1]],180,pointed(1.2,B+.3,G0+2.6),.4));
const sides=[[-90,[TC[0],TY0],0],[180,[TU0,TC[1]],1],[90,[TC[0],TY1],0]];
for(const [deg,c,h] of sides)for(const o of [-.55,.55])cuts.push(niche(h?[c[0],c[1]+o]:[c[0]+o,c[1]],deg,pointed(.7,24.1,25.6)));
// Aanbouw: venster en deur in de westgevel (foto Reliwiki).
const sqr=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1-w/2],[0,z1],[-w/2,z1-w/2]];
cuts.push(niche([AU0,4.1],180,sqr(.9,G0+.9,G0+2.3)),niche([AU0,3.05],180,sqr(.9,B+.3,G0+2.1)));

const solid=union([body,eaves,...lis,tower,...clocks,annex]).subtract(union(cuts)).translate([-UO,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8 m buiten de gevels (gebouwstelsel, omgerekend naar het model): langs beide zijgevels van het schip
// (voor de lisenen), voor de oostgevel, voor de westgevel van toren en aanbouw en naast de zuidgevel van de toren.
const gp=[[3,-WN-1.1],[8,-WN-1.1],[13,-WN-1.1],[18,-WN-1.1],[3,WN+1.1],[8,WN+1.1],[13,WN+1.1],[18,WN+1.1],[UE+.8,-2],[UE+.8,2],[TU0-.8,-1.5],[TU0-.8,3.8],[TC[0],TY0-.8]]
  .map(([u,v])=>[+(u-UO).toFixed(2),+v.toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Petruskerk Spankeren',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0275100000031093'],
  description:'Petruskerk (hervormde kerk) aan de Kerkweg in Spankeren: zaalkerk van 1803-1804 onder een zadeldak met schild aan de oostzijde, met lisenen en spitsboogvensters, tegen de westzijde de twaalfde-eeuwse tufstenen toren, in de negentiende eeuw verhoogd en bekroond met een ingesnoerde achtkante naaldspits op een laag schild met wijzerplaatkasten, en een aanbouw onder een lessenaarsdak ten noorden van de toren; vensters, deuren en galmgaten als blinde nissen; oorsprong op de nok bij u = 10, x-as langs de zijgevels (13,2 graden), +y naar het noorden.',
  realWorld:{groundNapM:G0,baseNapM:B,ridgeNapM:R,eavesNapM:+E.toFixed(2),roofSlopeDeg:54,towerWallTopNapM:ZT,spireOctagonBaseNapM:ZO,spireTopNapM:ZA,naveM:[UE,2*WN],towerM:[TU1-TU0,TY1-TY0],annexEavesNapM:15.24,built:'toren 12e eeuw, verhoogd 19e eeuw; zaalkerk 1803-1804'},
  sources:['https://nl.wikipedia.org/wiki/Petruskerk_(Spankeren)','https://monumentenregister.cultureelerfgoed.nl/monumenten/42134','https://reliwiki.nl/index.php/Spankeren,_Kerkweg_2_-_Petrus','https://commons.wikimedia.org/wiki/Category:Petruskerk_(Spankeren)','https://www.openstreetmap.org/way/281432790','https://www.wikidata.org/wiki/Q17452692','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0275100000031093','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
