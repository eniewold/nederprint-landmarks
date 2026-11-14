import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Dorpskerk (hervormd, PKN) aan de Stationsweg 2 in Wezep (gemeente Oldebroek, Gelderland), gemeentelijk monument. In
// oorsprong een zaalkerkje in eclectische vormen (eerste steen 30 september 1862): een topgevel met witte hoekpilasters met
// bekroning, een getrapt boogfries langs de dakranden, een witte ingangsomlijsting en een houten dakruiter met uurwerk en
// naaldspits op de top van de voorgevel. In 1911 kwam er achter het schip een dwars bouwvolume (T-plattegrond): een brede,
// steile zadeldakkap (53 graden) met de topgevels naar de straat en de tuin, een groot spitsboogvenster in de straatgevel en
// een schoorsteen op de nok. In 1938 volgde een lagere aanbouw aan de achterzijde onder een afgeknot schilddak met drie
// dakkapellen en een kleine uitbouw, in 2008 een platte uitbreiding (consistorie, oppasruimte) met zonnepanelen. Lage platte
// aanbouwen langs de noordoostzijde van het schip en een lessenaar tegen de zuidwestzijde. Alles is één BAG-pand
// (0269100000009573); de pastorie (0269100000009648) en de schuur (0269100000009700) blijven eigen PDOK-panden.
// Gebouwstelsel: u langs de as van het schip (-55,6 graden in RD, de richting van de BAG-langsgevels en de nok in AHN en
// 3D BAG), van de voorgevel (noordwest, u = 0) naar achteren (zuidoost); v 90 graden linksom (noordoost). RD 196173,755 /
// 497469,015 (het midden van de voorgevel in de BAG) ligt op u = 0, v = 0. De oorsprong ligt op u = 20 op de as; het model
// staat in x = u - 20, y = v.
// Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt aan de straatkant (zuidwest) op +3,8 tot +4,0 en rondom verder op +4,1 tot
// +4,4 (3D BAG +3,87); de modelnul ligt op +4,1.
const slug='dorpskerk-wezep',G0=4.1,B=G0-.35,U0=20;
const C0=[196173.755,497469.015],A=-55.6*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]).toFixed(2),+(C0[1]+U0*ax[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
const sq=(c,h,z)=>at(rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h),z);
const box=(u0,v0,u1,v1,z0,z1)=>prism(rect(u0,v0,u1,v1),z0,z1);
// Veelhoek (tegen de klok in) met per zijde i (P[i] -> P[i+1]) een eigen verschuiving naar buiten.
const offset=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t}});
  return L.map((l,i)=>{const k=L[(i+L.length-1)%L.length],den=k.t[0]*l.t[1]-k.t[1]*l.t[0];
    const s=((l.p[0]-k.p[0])*l.t[1]-(l.p[1]-k.p[1])*l.t[0])/den;return [k.p[0]+k.t[0]*s,k.p[1]+k.t[1]*s]})};
// Overstek langs de goot E met een onderkant van 45 graden, afgesneden door de dakvlakken.
const eaves=(P,d,E,roofs)=>{const o=offset(P,d);return trim(hull([...at(P,E-.9),...at(o,E-.6),...at(o,E+12)]),roofs)};
const ridgeV=(K,R,vc)=>[[0,K,R-K*vc],[0,-K,R+K*vc]];   // nok langs u op v = vc
const ridgeU=(K,R,uc)=>[[K,0,R-K*uc],[-K,0,R+K*uc]];   // nok langs v op u = uc
const roofed=(poly,planes)=>trim(prism(poly,B,40),planes);
const up=(planes,dz)=>planes.map(([a,b,c])=>[a,b,c+dz]);

// Schip van 1862 (BAG): u = 0 tot het dwarsvolume, v = -5,35 tot 5,35. Zadeldak met helling 1,0 (45 graden; AHN 0,97-1,00,
// 3D BAG 44,5 graden) en de nok op NAP +15,45 (AHN 15,34-15,56); goot +10,1, met 0,3 m overstek +9,8 (AHN 10,5 op 0,35 m).
// De voorgevel staat 0,3 m terug tussen de hoekpilasters en steekt 0,3 m boven het dak uit.
const W=5.35,K=1.0,R=15.45,E=R-K*W,FU=.3,NU1=18.6;
const naveRoofs=ridgeV(K,R,0);
const nave=roofed(rect(FU,-W,NU1,W),naveRoofs);
const naveEaves=eaves(rect(FU,-W,NU1,W),[.3,0,.3,0],E,naveRoofs);
const frontGable=trim(box(FU,-W+.9,FU+.45,W-.9,B,40),up(naveRoofs,.3));
// Hoekpilasters (wit, foto's 1950-2007): 1,25 m breed, 0,3 m voor de gevel, tot +11,9 met een bekroning tot +12,9 (AHN 12,4).
const pil=(v0,v1)=>{const c=[.6,(v0+v1)/2];return union([box(0,v0,1.2,v1,B,11.9),
  hull([...sq(c,.6,11.85),...sq(c,.7,11.95),...sq(c,.7,12.1),...sq(c,.3,12.5),[c[0],c[1],12.9]])])};
const pilasters=[pil(-W,-W+1.25),pil(W-1.25,W)];
// Ingangsomlijsting (wit): 2,8 m breed en 0,3 m voor de gevel tot +8,4, met een schuin kapje van 45 graden.
const portal=hull([...at(rect(0,-1.4,FU+.1,1.4),B),...at(rect(0,-1.4,FU+.1,1.4),8.1),...at(rect(FU,-1.4,FU+.1,1.4),8.4)]);

// Dakruiter op de top van de voorgevel (AHN: 2,2 m in het vierkant, u = 0,45 tot 2,65, bovenkant +18,2 tot +18,5): witte
// kast met uurwerk en galmgaten, een kroonlijst met een onderkant van 45 graden en een achtzijdige naaldspits tot +22,4
// (foto's; het haantje en het kruis zijn dunner dan 0,9 m).
const TC=[1.55,0],TH=1.1,ZT=18.15,ZS=22.4;
const oct=(c,r,z)=>Array.from({length:8},(_,k)=>{const a=(k+.5)*Math.PI/4;return [c[0]+r*Math.cos(a),c[1]+r*Math.sin(a),z]});
const turret=union([prism(rect(TC[0]-TH,TC[1]-TH,TC[0]+TH,TC[1]+TH),12.5,ZT),
  hull([...sq(TC,TH,ZT-.05),...sq(TC,TH+.2,ZT+.15),...sq(TC,TH+.2,ZT+.3)]),hull([...oct(TC,.95,ZT+.28),[TC[0],TC[1],ZS]])]);

// Lessenaar tegen de zuidwestzijde (BAG u = 15,4 tot 18,6, v tot -7,92): het dakvlak van het schip loopt door tot de goot op
// +7,5 (3D BAG 7,86 tot 10,37; AHN 9,2 op v = -6).
const lean=union([roofed(rect(15.4,-7.92,NU1,-W+.5),[naveRoofs[0]]),eaves(rect(15.4,-7.92,NU1,-W+.5),[.3,0,0,0],R-K*7.92,[naveRoofs[0]])]);
// Platte aanbouwen langs de noordoostzijde (BAG en 3D BAG): u = 4,96 tot 11,05 tot v = 8,84 op +6,8; u = 11,05 tot 18,6 tot
// v = 7,7 en 8,7 op +5,8.
const annexes=[box(4.96,W-.4,11.05,8.84,B,6.8),box(11.05,W-.4,15.35,7.7,B,5.8),box(15.35,W-.4,NU1,8.7,B,5.8)];

// Dwarsvolume van 1911 (BAG): u = 18,23 tot 34,51, v = -9,02 tot 8,68. Zadeldak met de nok langs v op u = 26,37 op +21,35
// (AHN 21,1-21,3, 3D BAG 21,39) en helling 1,335 (53 graden; AHN 1,31 en 1,36, 3D BAG 53,2-53,5); goot +10,5. Topgevels
// 0,3 m boven het dak; schoorsteen op de nok bij de noordoostgevel (AHN 22,07; ansichtkaarten 1950-1994).
const TU0=18.23,TU1=34.51,TUC=(TU0+TU1)/2,TV0=-9.02,TV1=8.68,KT=1.335,RT=21.35,ET=RT-KT*(TU1-TUC);
const tRoofs=ridgeU(KT,RT,TUC);
const transept=union([roofed(rect(TU0,TV0,TU1,TV1),tRoofs),eaves(rect(TU0,TV0,TU1,TV1),[0,.3,0,.3],ET,tRoofs),
  trim(box(TU0,TV1-.45,TU1,TV1,B,40),up(tRoofs,.3)),trim(box(TU0,TV0,TU1,TV0+.45,B,40),up(tRoofs,.3)),
  box(TUC-.5,6.9,TUC+.5,7.9,18,22.4)]);
// Lisenen op de hoeken en in het midden van de straatgevel (foto 1985): 0,9 m breed en 0,3 m uit de gevel, tot vlak onder de
// goot, met een schuin kapje.
const lis=(u,vw,s,z0,z1)=>{const p=[];for(const du of [-.45,.45])p.push([u+du,vw-s*.05,z0],[u+du,vw+s*.3,z0],[u+du,vw-s*.05,z1],[u+du,vw+s*.3,z1-.35]);return hull(p)};
const lisenes=[lis(TU0+.45,TV0,-1,B,ET-.3),lis(TU1-.45,TV0,-1,B,ET-.3),lis(TUC,TV0,-1,B,7.6),lis(TU0+.45,TV1,1,B,ET-.3)];
// Schip: lisenen tussen de traveeën aan de straatkant (foto's 1950-2007).
for(const u of [5.3,9.5,13.4])lisenes.push(lis(u,-W,-1,B,E-.6));

// Aanbouw van 1938 (BAG): u = 34,51 tot 40,24, v = -9,02 tot 8,68. Afgeknot schilddak: plat op +12,25 (3D BAG 12,21-12,30;
// AHN 12,2) tussen u = 33,1 en 37,8 en v = -6,5 en 6,1, met dakvlakken van 50-53 graden naar de goten op +9,0 (3D BAG
// 8,93-9,07). Kleine uitbouw van 0,7 m (u tot 40,93, v = -3,07 tot 2,64) onder het doorlopende achterdakvlak, goot +8,1.
const BU0=34.3,BU1=40.24,KS=1.33,KB=1.28,KN=1.23,ZF=12.25;
const backRoofs=[[0,0,ZF],[-KS,0,ZF+KS*37.8],[0,KB,ZF+KB*6.5],[0,-KN,ZF+KN*6.1]];
const back=union([roofed(rect(BU0,TV0,BU1,TV1),backRoofs),eaves(rect(BU0,TV0,BU1,TV1),[.3,.3,.3,0],9.0,backRoofs)]);
const BAY=[[BU1-.3,-3.07],[40.24,-3.07],[40.93,-2.2],[40.93,1.73],[40.25,2.64],[BU1-.3,2.64]];
const bay=union([roofed(BAY,[backRoofs[1]]),eaves([[40.24,-3.07],[40.93,-2.2],[40.93,1.73],[40.25,2.64]],[.3,.3,.3,0],8.1,[backRoofs[1]])]);
// Dakkapellen op het achterdakvlak (luchtfoto, ansichtkaart 1994; 3D BAG: de middelste v = -2,6 tot 2,3 tot +12,9): voorkant
// op u = 39,9 tot +11,0, met een schilddakje van 45 graden.
const dormer=(vc,w)=>trim(box(36.8,vc-w/2,39.9,vc+w/2,9.0,40),[[-1,0,11.0+39.9],[0,-1,11.0+w/2+vc],[0,1,11.0+w/2-vc],[0,0,ZF]]);
const dormers=[dormer(-4.5,1.8),dormer(-.15,4.2),dormer(4.6,2.4)];

// Platte uitbreiding van 2008 (BAG, 3D BAG): een lage verbinding op +7,1 (u = 34,1 tot 42,5, v = 8,5 tot 15,9) en de
// zaal met zonnepanelen op +7,64 (u = 38,2 tot 49,5, v = 7,4 tot 22,6).
const link=prism([[34.12,8.4],[40.25,8.4],[42.5,7.55],[41.9,14.9],[38.2,15.9],[38.17,14.26],[34.25,14.41]],B,7.1);
const hall=prism([[42.5,7.55],[49.11,7.4],[49.46,22.5],[38.26,22.6],[38.2,15.9],[41.9,14.9]],B,7.64);

// Vensters, deuren en galmgaten als blinde nissen van 0,35 m; het profiel (s, z in NAP) op het gevelvlak wordt aan de
// achterkant evenveel verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt.
// Rondbogen zijn als spitsboog benaderd zodat ze printbaar blijven.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const square=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1],[-r,z1]]};
const octo=(d,zc)=>Array.from({length:8},(_,k)=>{const a=(k+.5)*Math.PI/4;return [d/2*Math.cos(a),zc+d/2*Math.sin(a)]});
const niche=([u,v],deg,prof,depth=.35,front=.1)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Voorgevel: deur met bovenlicht (1,6 m, tot 3,7 m boven het maaiveld), twee rondboogvensters van 1,8 m, een blinde
// boognis van 1 m in de top; dakruiter: uurwerk aan de voorkant, galmgaten van 0,9 m op de zijkanten.
cuts.push(niche([0,0],180,pointed(1.6,G0+.15,G0+3.7),.5));
for(const v of [-2.75,2.75])cuts.push(niche([FU,v],180,pointed(1.8,G0+1.9,G0+5.6)));
cuts.push(niche([FU,0],180,pointed(1.0,G0+7.4,G0+9.9)));
cuts.push(niche([TC[0]-TH,0],180,octo(1.0,16.9),.3));
for(const [deg,c] of [[90,[TC[0],TH]],[-90,[TC[0],-TH]]])cuts.push(niche(c,deg,pointed(.9,15.6,17.6),.3));
// Schip: rondboogvensters van 1,2 m; aan de noordoostkant alleen voor de aanbouwen.
for(const u of [3.2,7.4,11.5])cuts.push(niche([u,-W],-90,pointed(1.2,G0+1.6,G0+5.3)));
cuts.push(niche([3.0,W],90,pointed(1.2,G0+1.6,G0+5.3)));
cuts.push(niche([16.9,-7.92],-90,square(1.1,G0+.15,G0+2.3)));
// Dwarsvolume, straatgevel (foto 1985): groot spitsboogvenster van 3 m in de top en vier rondboogvensters van 1,3 m.
cuts.push(niche([TUC,TV0],-90,pointed(3.0,G0+7.6,G0+11.6)));
for(const u of [20.7,23.5,29.2,32.0])cuts.push(niche([u,TV0],-90,pointed(1.3,G0+1.8,G0+5.8)));
// Aanbouw van 1938, achtergevel (ansichtkaart 1994): deur bij de zuidhoek, rond venster op de uitbouw, twee boogvensters;
// vensters in de dakkapellen.
cuts.push(niche([BU1,-7.3],0,pointed(1.1,G0+.15,G0+3.0)));
cuts.push(niche([40.93,-.24],0,octo(1.4,G0+2.6)));
for(const v of [4.2,6.2])cuts.push(niche([BU1,v],0,pointed(.9,G0+1.6,G0+3.6)));
for(const [vc,w] of [[-4.5,1.8],[-.15,4.2],[4.6,2.4]])cuts.push(niche([39.9,vc],0,square(w-.7,9.6,10.6),.3));

const solid=union([nave,naveEaves,frontGable,...pilasters,portal,turret,lean,...annexes,transept,...lisenes,back,bay,...dormers,link,hall])
  .subtract(union(cuts)).translate([-U0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,9 m buiten de gevels (gebouwstelsel, omgerekend naar het model): voor de voorgevel, langs beide zijden
// van het schip, voor de straatgevel van het dwarsvolume, de aanbouw van 1938, de achtergevel en de uitbreiding van 2008.
const gp=[[-.8,-3.5],[-.8,3.5],[6,-6.1],[13,-6.1],[22,-9.8],[30,-9.8],[37.5,-9.8],[41.7,-6],[41.7,4],[50.2,15],[44,23.3],[24,9.5],[2.5,6.1]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+v.toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Dorpskerk Wezep',origin:O,xAxis:axis,groundOffsetMetres:-.25,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0269100000009573'],
  description:'Hervormde Dorpskerk aan de Stationsweg in Wezep: zaalkerk van 1862 met topgevel tussen witte hoekpilasters, ingangsomlijsting en houten dakruiter met naaldspits, het steile dwarsvolume van 1911 met spitsboogvenster en schoorsteen, de aanbouw van 1938 onder een afgeknot schilddak met drie dakkapellen en uitbouw, lage aanbouwen langs het schip en de platte uitbreiding van 2008; vensters als blinde nissen; oorsprong op de as van het schip 20 m achter de voorgevel, x-as langs de as naar achteren (-55,6 graden in RD, zuidoost), +y naar het noordoosten.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:R,naveEavesNapM:+E.toFixed(2),naveRoofSlopeDeg:45,turretTopNapM:ZT,spireTopNapM:ZS,transeptRidgeNapM:RT,transeptEavesNapM:+ET.toFixed(2),transeptRoofSlopeDeg:53,extension1938FlatNapM:ZF,extension1938EavesNapM:9.0,extension2008RoofNapM:7.64,lengthM:49.46,transeptSpanM:+(TV1-TV0).toFixed(2),built:'1862 (schip), 1911 (dwarsvolume), 1938 (aanbouw), 2008 (uitbreiding)'},
  sources:['https://reliwiki.nl/index.php/Wezep,_Stationsweg_2_-_Dorpskerk','https://www.openstreetmap.org/way/271568491','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0269100000009573','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
