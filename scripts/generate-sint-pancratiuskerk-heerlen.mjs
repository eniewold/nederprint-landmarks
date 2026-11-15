import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Pancratiuskerk Heerlen (Pancratiusplein, rijksmonument 21228): driebeukige, kruisvormige basiliek. Romaans schip met
// zijbeuken (late 12e eeuw), westtoren grotendeels 14e eeuw (vier geledingen met waterlijsten, traptoren aan de zuidkant,
// ingesnoerde spits: vierkante voet met een geknikte kraag, daarboven achtkant op hoekbroches); neoromaans transept,
// vieringtoren met tentdak en koor met halfronde apsis van Jos Cuypers (1901-1903). Langs het koor lage aanbouwen: een
// lessenaarsaanbouw aan de noordkant, aan de zuidkant een lessenaar, twee platte aanbouwen en de sacristie/doopkapel van 1961.
// Gebouwstelsel: u langs de as op 21,9 graden van oost (BAG-langsgevels van schip en koor, nokken in het AHN), v 90 graden
// linksom, (0, 0) op RD 196726 / 322164 in de viering; z boven NAP +114,4 (AHN-DTM rond de kerk, +114,0 tot +114,6; achter
// de apsis +113,7).
const slug='sint-pancratiuskerk-heerlen',B=-1.8,G=114.4,O=[196726,322164],D=21.9*Math.PI/180;
const axis=[+Math.cos(D).toFixed(5),+Math.sin(D).toFixed(5)];
const nap=z=>z-G;
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);
const oct=(c,ri,z)=>{const R=ri/Math.cos(Math.PI/8);return Array.from({length:8},(_,k)=>[c[0]+R*Math.cos(Math.PI/8+k*Math.PI/4),c[1]+R*Math.sin(Math.PI/8+k*Math.PI/4),z])};
// Dak over een veelhoek: per gekozen rand een vlak dat vanaf de goot E (model-z) met helling K naar binnen oploopt.
const roofed=(poly,edges,zTop=40,z0=B)=>{let s=prism(poly,z0,zTop);const cx=poly.reduce((a,p)=>a+p[0],0)/poly.length,cy=poly.reduce((a,p)=>a+p[1],0)/poly.length;
  for(const [i,E,K] of edges){const p=poly[i],q=poly[(i+1)%poly.length],L=Math.hypot(q[0]-p[0],q[1]-p[1]);let nx=-(q[1]-p[1])/L,ny=(q[0]-p[0])/L;
    if(nx*(cx-p[0])+ny*(cy-p[1])<0){nx=-nx;ny=-ny}const a=K*nx,b=K*ny,c=E-K*(nx*p[0]+ny*p[1]),n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakkapel met zadeldakje: voorgevel op (u, v) in een dakvlak met helling K, n de uitwendige normaal (eenheidsvector langs
// een as), zr de dakhoogte aan de voorgevel; 1,0 m breed, gevel 1,0 m, top 0,5 m hoger, achterkant in het dak.
const dormer=([u,v],n,K,zr,w=1.0)=>{const t=[-n[1],n[0]],r=w/2,dep=1.6/K+.3,pts=[];
  for(const dd of [0,dep])for(const [s,z] of [[-r,zr-.3],[r,zr-.3],[r,zr+1.0],[0,zr+1.5],[-r,zr+1.0]])pts.push([u+t[0]*s-n[0]*dd,v+t[1]*s-n[1]*dd,z]);return hull(pts)};
// Openingen als blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 (model-z); rondboog (round), spitsboog
// of recht; het plafond loopt onder 45 graden de muur in.
const opening=(c,n,w,z0,z1,{depth=.35,out=.1,arch=true,round=true}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=!arch?[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]]:round?[[-r,z0,0],[r,z0,0],[r,z1-r,1],[r*.7,z1-r*.3,1],[0,z1,1],[-r*.7,z1-r*.3,1],[-r,z1-r,1]]:[[-r,z0,0],[r,z0,0],[r,z1-r*1.2,1],[0,z1,1],[-r,z1-r*1.2,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
// Oculus: achthoekige nis met diameter d rond (c, z).
const oculus=(c,n,d,z,depth=.35)=>{const t=[-n[1],n[0]],pts=[];for(let k=0;k<8;k++){const a=Math.PI/8+k*Math.PI/4,s=d/2*Math.cos(a),h=d/2*Math.sin(a);
  for(const dd of [-.1,depth])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z+h])}return hull(pts)};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];

// ---------- westtoren ----------
// BAG: u -32,7 .. -23,3 (oostwand in het AHN), v -5,09 .. 5,52. Waterlijsten met een versnijding van 0,2 m op NAP +119,2 en
// +130,6 (foto vanuit het zuidwesten); muren tot NAP +140,5. Kraag van 0,35 m en een geknikte voet tot NAP +142,3 op 1,3 m uit
// de gevel (AHN: 141,2 op 0,7 m, 142,2 op 1,2 m), dan de ingesnoerde spits: de hoofdvlakken lopen door tot de top op NAP +160,8
// (AHN-DSM 160,2 op 0,5 m, 5,1 per m = 79 graden), de broches gaan op NAP +147,9 over in het achtkant (foto).
const T0=[-32.7,-5.09,-23.3,5.52],T1=[-32.5,-4.89,-23.3,5.32],T2=[-32.3,-4.69,-23.3,5.12],TC=[(T2[0]+T2[2])/2,(T2[1]+T2[3])/2];
const TW=nap(140.5),TK=nap(142.3),TT=nap(160.8),TO=nap(147.9),RO=3.2*(TT-TO)/(TT-TK);
const tower=union([prism(rect(...T0),B,nap(119.0)),hull([...at(rect(...T0),nap(119.0)),...at(rect(...T1),nap(119.2))]),prism(rect(...T1),B,nap(130.4)),
  hull([...at(rect(...T1),nap(130.4)),...at(rect(...T2),nap(130.6))]),prism(rect(...T2),B,TW)]);
const cornice=hull([...at(rect(...T2),TW-.45),...at(grow(T2,.35),TW-.1),...at(grow(T2,.35),TW+.05)]);
const tin=grow(T2,-1.3);
const skirt=hull([...at(grow(T2,.35),TW),...at(tin,TK)]);
const spire=hull([...at(tin,TK-.05),...oct(TC,RO,TO),[TC[0],TC[1],TT]]);
// Traptoren in de hoek van toren en zuidbeuk (BAG: driezijdig, u -26,5 .. -24,6, v tot -7,36): muren tot NAP +129,0, tentdakje
// tot +131,3 (AHN 130,7; foto).
const stairPoly=[[-26.5,-4.6],[-26.48,-6.33],[-25.66,-7.36],[-24.6,-7.36],[-24.6,-4.6]];
const stair=union([prism(stairPoly,B,nap(129.0)),hull([...at(stairPoly,nap(128.95)),[-25.55,-6.1,nap(131.3)]])]);

// ---------- schip en zijbeuken ----------
// Schip (AHN-dwarsprofiel u -22 .. -6): nok op v 0,45 op NAP +133,2, goten op NAP +127,6 aan de lichtbeukwanden (v -4,75 en
// 5,65; 3D BAG 47,6..47,8 graden). Zijbeuken met lessenaarsdaken van 27..29 graden: zuid van +122,9 tegen de lichtbeuk tot de
// goot op +120,4 (v -9,55), noord van +123,1 tot +120,5 (v 10,3).
const NAVE=[-23.6,-4.75,-4.6,5.65],NE=nap(127.6),NK=(133.2-127.6)/5.2;
const nave=roofed(rect(...NAVE),[[0,NE,NK],[2,NE,NK]]);
const aisleS=roofed(rect(-24.62,-9.55,-4.6,-4.6),[[0,nap(120.4),.52]]);
const aisleN=roofed(rect(-24.3,5.5,-4.6,10.3),[[2,nap(120.5),.55]]);

// ---------- transept, viering en koor ----------
// Transept (BAG: u -4,85 .. 5,2, kopgevels op v -13,8 en 14,6 in het AHN): nok op u 0,3 op NAP +133,2, goten op +127,6 (3D BAG
// 48,4..49,4 graden). De kopgevels staan 0,4 m boven het dak.
const TE=nap(127.6),TKW=(133.2-127.6)/5.15,TKE=(133.2-127.6)/4.9;
const transept=roofed(rect(-4.85,-13.8,5.2,14.6),[[1,TE,TKE],[3,TE,TKW]]);
const gables=[rect(-4.85,-13.8,5.2,-13.35),rect(-4.85,14.15,5.2,14.6)].map(r=>roofed(r,[[1,TE+.4,TKE],[3,TE+.4,TKW]]));
// Lisenen op de hoeken van de kopgevels (foto vanuit het noordoosten).
const pilasters=[[-4.85,-13.8,S],[5.2,-13.8,S],[-4.85,14.6,N],[5.2,14.6,N]].map(([u,v,n])=>{const x0=u<0?u:u-1.0;return prism(rect(x0,n[1]<0?v-.3:v-.1,x0+1.0,n[1]<0?v+.1:v+.3),B,nap(127.0))});
// Vieringtoren (AHN: u -4,65 .. 5,05, v -4,5 .. 5,4): muren tot NAP +136,8 met een kraag van 0,3 m, tentdak tot NAP +145,5
// (AHN-DSM 145,4; 3D BAG 59..60 graden).
const XB=[-4.65,-4.5,5.05,5.4],XC=[(XB[0]+XB[2])/2,(XB[1]+XB[3])/2],XW=nap(136.8);
const crossing=union([prism(rect(...XB),B,XW),hull([...at(rect(...XB),XW-.3),...at(grow(XB,.3),XW)]),hull([...at(grow(XB,.3),XW-.01),[XC[0],XC[1],nap(145.5)]])]);
// Koor (BAG: wanden op v -5,15 en 5,85): nok op v 0,35 op NAP +133,2, goten op +127,2 (3D BAG 48,7..49,7 graden); oostgevel
// op u 23,4 met een gevelrand van 0,4 m.
const CE=nap(127.2),CK=6.0/5.5;
const choir=roofed(rect(4.6,-5.15,23.4,5.85),[[0,CE,CK],[2,CE,CK]]);
const choirGable=roofed(rect(23.0,-5.15,23.4,5.85),[[0,CE+.4,CK],[2,CE+.4,CK]]);
// Halfronde apsis (BAG: middelpunt u 22,94, v 0,35, straal 4,84): muren tot NAP +123,4, halve kegel van 49 graden tot +129,4
// (3D BAG 123,5..128,1 en 48,6..51 graden; AHN 127,7 op 2 m uit het middelpunt).
const AC=[22.94,.35],AR=4.84;
const semi=r=>Array.from({length:17},(_,k)=>{const a=-Math.PI/2+k*Math.PI/16;return [AC[0]+r*Math.cos(a),AC[1]+r*Math.sin(a)]});
const apse=union([prism([[AC[0]-.5,AC[1]-AR],...semi(AR),[AC[0]-.5,AC[1]+AR]],B,nap(123.4)),hull([...at(semi(AR),nap(123.1)),...at(semi(AR+.25),nap(123.4)),[AC[0],AC[1],nap(129.4)]])]);

// ---------- aanbouwen ----------
// Noord: lessenaar langs het koor (BAG u 5,4 .. 23,2, muur op v 10,2) van NAP +122,9 tegen het koor tot +120,3 (AHN; 3D BAG
// 30,3 graden). Zuid: lessenaar u 4,7 .. 13 van +123,1 tot +120,65 (v -9,55; 3D BAG 30 graden), daarachter plat op +120,7
// (u 4,7 .. 13, tot v -16,4), een plat dak op +122,3 (u 13 .. 23) met een schoorsteen tot +127,9, en de sacristie en doopkapel
// van 1961 (BAG tot v -23,1) plat op NAP +118,7.
const leanN=roofed(rect(5.0,5.7,23.22,10.2),[[2,nap(120.3),.6]]);
const leanS=roofed(rect(4.6,-9.55,13.0,-5.0),[[0,nap(120.65),.56]]);
const annexA=prism(rect(4.6,-16.4,13.0,-9.5),B,nap(120.7));
const annexB=prism([[13.0,-16.4],[22.24,-16.4],[22.24,-13.91],[22.97,-13.91],[22.97,-5.0],[13.0,-5.0]],B,nap(122.3));
const chimney=prism(rect(22.0,-10.0,22.9,-9.1),B,nap(127.9));
const annexC=prism([[3.37,-22.65],[12.57,-22.68],[12.57,-23.13],[16.77,-23.14],[19.06,-21.16],[19.06,-16.3],[4.72,-16.3],[4.72,-13.6],[3.37,-13.6]],B,nap(118.7));
// Portaal voor de noordelijke transeptgevel (BAG u -2,1 .. 2,86 tot v 15,9): zadeldak met de nok op NAP +119,3, goten op
// +117,5 (foto vanuit het noordoosten); klein lessenaarsportaal in de hoek van zuidbeuk en transept (BAG u -5,9 .. -4,85).
const porchN=roofed(rect(-2.1,14.4,2.86,15.9),[[1,nap(117.5),.73],[3,nap(117.5),.73]]);
const porchS=roofed(rect(-5.9,-12.38,-4.7,-9.5),[[3,nap(117.3),.6]]);

// ---------- dakkapellen ----------
// AHN-pieken en foto's: twee per zijde op het schip (u -18,6 en -8,8) en op het koor (u 8,6 en 18,0), één per zijde op het
// tentdak van de vieringtoren.
const dorm=[];
for(const u of [-18.6,-8.8]){dorm.push(dormer([u,-3.7],S,NK,nap(127.6+NK*1.05)),dormer([u,4.6],N,NK,nap(127.6+NK*1.05)))}
for(const u of [8.6,18.0]){dorm.push(dormer([u,-4.1],S,CK,nap(127.2+CK*1.05)),dormer([u,4.8],N,CK,nap(127.2+CK*1.05)))}
const PK=(145.5-136.8)/5.2,pz=nap(136.8+PK*1.6);
dorm.push(dormer([XC[0],XB[1]+1.3],S,PK,pz),dormer([XC[0],XB[3]-1.3],N,PK,pz),dormer([XB[0]+1.3,XC[1]],W,PK,pz),dormer([XB[2]-1.3,XC[1]],E,PK,pz));

let solid=union([tower,cornice,skirt,spire,stair,nave,aisleS,aisleN,transept,...gables,...pilasters,crossing,choir,choirGable,apse,leanN,leanS,annexA,annexB,chimney,annexC,porchN,porchS,...dorm]);

// ---------- gevelreliëf ----------
const cuts=[];
// Toren: twee rondbogige galmgaten per zijde (NAP +135,6 tot +139,3), in de zuidgevel de ingang (1,8 m, 0,6 m diep) met
// daarboven een venster (foto's vanuit het zuiden en zuidwesten).
for(const d of [-.85,.85]){cuts.push(opening([T2[0],TC[1]+d],W,.95,nap(135.6),nap(139.3)),opening([T2[2],TC[1]+d],E,.95,nap(135.6),nap(139.3)),
  opening([TC[0]+d,T2[1]],S,.95,nap(135.6),nap(139.3)),opening([TC[0]+d,T2[3]],N,.95,nap(135.6),nap(139.3)))}
cuts.push(opening([-27.6,T0[1]],S,1.8,nap(114.4),nap(118.0),{depth:.6}),opening([-27.6,T1[1]],S,1.0,nap(120.6),nap(123.4)));
// Lichtbeuk: vier rondboogvensters per zijde (NAP +123,7 tot +126,4); zijbeuken: vier rondboogvensters per zijde (+116,3 tot
// +119,5).
for(const u of [-20.6,-16.1,-11.6,-7.1])cuts.push(opening([u,NAVE[1]],S,.9,nap(123.7),nap(126.4)),opening([u,NAVE[3]],N,.9,nap(123.9),nap(126.4)));
for(const u of [-21.0,-16.5,-12.0,-7.5])cuts.push(opening([u,-9.55],S,1.1,nap(116.3),nap(119.5)),opening([u,10.3],N,1.1,nap(116.3),nap(119.5)));
// Transeptkopgevels: drie rondboogvensters (het middelste hoger) boven het portaal, en een venster in de top.
for(const [v,n] of [[-13.8,S],[14.6,N]]){for(const d of [-1.6,1.6])cuts.push(opening([.3+d,v],n,1.0,nap(119.8),nap(125.2)));
  cuts.push(opening([.3,v],n,1.1,nap(119.8),nap(126.0)),opening([.3,v],n,.9,nap(127.6),nap(129.8)))}
// Vieringtoren: per zijde twee rondboogvensters en twee oculi (foto's vanuit het noordoosten).
for(const d of [-1.4,1.4]){cuts.push(opening([XB[0],XC[1]+d],W,.9,nap(133.7),nap(136.2)),opening([XB[2],XC[1]+d],E,.9,nap(133.7),nap(136.2)),
  opening([XC[0]+d,XB[1]],S,.9,nap(133.7),nap(136.2)),opening([XC[0]+d,XB[3]],N,.9,nap(133.7),nap(136.2)))}
for(const d of [-3.5,3.5])cuts.push(oculus([XB[0],XC[1]+d],W,1.0,nap(134.3)),oculus([XB[2],XC[1]+d],E,1.0,nap(134.3)),oculus([XC[0]+d,XB[1]],S,1.0,nap(134.3)),oculus([XC[0]+d,XB[3]],N,1.0,nap(134.3)));
// Koor: drie rondboogvensters per zijde boven de aanbouwen; apsis: vijf rondboogvensters (foto vanuit het oosten).
for(const u of [9.0,14.0,19.0])cuts.push(opening([u,-5.15],S,.9,nap(123.6),nap(126.4)),opening([u,5.85],N,.9,nap(123.6),nap(126.4)));
for(const a of [-60,-30,0,30,60]){const r=a*Math.PI/180,n=[Math.cos(r),Math.sin(r)];cuts.push(opening([AC[0]+AR*n[0],AC[1]+AR*n[1]],n,1.0,nap(117.6),nap(121.6)))}
// Noordportaal: rondboogdeur.
cuts.push(opening([.38,15.9],N,1.4,nap(114.4),nap(117.0),{depth:.5}));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de toren, beide zijbeuken, de transeptkopgevels, de aanbouwen en de apsis (AHN-DTM
// +114,1 tot +114,6; achter de apsis +113,7). Het laagste punt ligt achter de apsis; met groundOffsetMetres +0,2 ligt het
// PDOK-maaiveld binnen de muren in de mediaan ongeveer 0,7 m boven de voet, en de vlakke onderkant op -1,8 m reikt ook bij
// het laagste PDOK-maaiveld onder de aanbouwen onder het maaiveld.
const gp=[[-33.5,0],[-29,-5.9],[-15,-10.4],[-6.8,-10.8],[.3,-14.6],[10,-23.9],[23.8,-12],[28.6,.35],[15,11.0],[.3,16.7],[-15,11.1],[-29,6.3]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Pancratiuskerk Heerlen',origin:O,xAxis:axis,groundOffsetMetres:.2,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0917100000050176'],description:'Driebeukige kruisbasiliek: romaans schip met zijbeuken, westtoren (grotendeels 14e eeuw) met traptoren en ingesnoerde spits, neoromaans transept, vieringtoren met tentdak en koor met halfronde apsis van Jos Cuypers (1901-1903), lage aanbouwen langs het koor; oorsprong op RD 196726/322164 in de viering, X-as op 21,9 graden.',realWorld:{groundNapM:G,naveRidgeNapM:133.2,naveEaveNapM:127.6,naveRoofSlopeDeg:47.2,aisleEaveNapM:[120.4,120.5],transeptRidgeNapM:133.2,choirRidgeNapM:133.2,apseTopNapM:129.4,crossingTowerEaveNapM:136.8,crossingTowerTopNapM:145.5,towerM:[9.4,10.6],towerEaveNapM:140.5,spireTopNapM:160.8,built:'schip late 12e eeuw, toren grotendeels 14e eeuw, transept, vieringtoren en koor 1901-1903, aanbouw 1961'},sources:['https://nl.wikipedia.org/wiki/Sint-Pancratiuskerk_(Heerlen)','https://monumentenregister.cultureelerfgoed.nl/monumenten/21228','https://commons.wikimedia.org/wiki/Category:Pancratiuskerk,_Heerlen','https://www.openstreetmap.org/way/280327460','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0917100000050176','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
