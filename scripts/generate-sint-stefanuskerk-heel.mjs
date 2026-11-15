import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Stephanuskerk Heel (gemeente Maasgouw, rijksmonument 21076): vierkante westtoren (circa 1100 in kolenzandsteen en
// Maaskeien, in de 13e eeuw verhoogd in tufsteen en mergel, romaanse galmgaten) met een achtzijdige spits op
// hoekbroches en een geknikte voet; daarachter de neogotische kerk van Caspar Franssen: priesterkoor met driezijdige
// sluiting en transept van 1901, pseudobasilicaal schip van 1907, met mergel bekleed. Schip, transept en koor hebben
// één nokhoogte; de zijbeuken hebben lessenaarsdaken die met een knik op het steile schipdak aansluiten. Naast de toren
// liggen twee lage westtraveeën met een schilddak, langs het koor twee lessenaarsaanbouwen, ten zuiden een sacristie
// met schilddak en een plat tussenstuk, en op de viering een dakruiter met achtkante lantaarn en naaldspits.
// Gebouwstelsel: u langs de as op -4,4 graden van oost (BAG-langsgevels op v -5,43 en 9,10 over 14 m recht), v 90 graden
// linksom, (0, 0) op RD 190638 / 354318 in het schip vlak voor de viering; z boven NAP +27,7 (AHN-DTM bij de koorsluiting;
// het maaiveld loopt van +29,2 bij de toren af naar +27,3 bij de zuidoosthoek van de sacristie).
const slug='sint-stefanuskerk-heel',B=-1.2,G=27.7,O=[190638,354318],D=-4.4*Math.PI/180;
const axis=[+Math.cos(D).toFixed(5),+Math.sin(D).toFixed(5)];
const nap=z=>z-G;
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);
const oct=(c,ri,z)=>{const R=ri/Math.cos(Math.PI/8);return Array.from({length:8},(_,k)=>[c[0]+R*Math.cos(Math.PI/8+k*Math.PI/4),c[1]+R*Math.sin(Math.PI/8+k*Math.PI/4),z])};
// Dak over een veelhoek: per gekozen rand een vlak dat vanaf de goot E (model-z) met helling K naar binnen oploopt.
const roofed=(poly,edges,zTop=40,z0=B)=>{let s=prism(poly,z0,zTop);const cx=poly.reduce((a,p)=>a+p[0],0)/poly.length,cy=poly.reduce((a,p)=>a+p[1],0)/poly.length;
  for(const [i,E,K] of edges){const p=poly[i],q=poly[(i+1)%poly.length],L=Math.hypot(q[0]-p[0],q[1]-p[1]);let nx=-(q[1]-p[1])/L,ny=(q[0]-p[0])/L;
    if(nx*(cx-p[0])+ny*(cy-p[1])<0){nx=-nx;ny=-ny}const a=K*nx,b=K*ny,c=E-K*(nx*p[0]+ny*p[1]),n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Steunbeer: voet [x0,y0,x1,y1] tot hoogte h, daarop een afzaat die onder 55 graden terug de muur in loopt; n wijst van de
// muur af (eenheidsvector langs een as).
const buttress=([x0,y0,x1,y1],h,n)=>{const d=Math.abs(n[0])?x1-x0:y1-y0,cap=d*1.43,pts=[...at(rect(x0,y0,x1,y1),B),...at(rect(x0,y0,x1,y1),h)];
  for(const [x,y] of rect(x0,y0,x1,y1)){const back=n[0]>0?x===x0:n[0]<0?x===x1:n[1]>0?y===y0:y===y1;if(back)pts.push([x,y,h+cap])}return hull(pts)};
// Schuine steunbeer op een hoek c, richting a (graden), breedte w, uitsprong d.
const diagButtress=(c,a,w,d,h)=>buttress([0,-w/2,d,w/2],h,[1,0]).translate([-.3,0,0]).rotate([0,0,a]).translate([c[0],c[1],0]);
// Dakkapel met zadeldakje: voorgevel op (u, v) in een dakvlak met helling K, n de uitwendige normaal (eenheidsvector langs
// een as), zr de dakhoogte aan de voorgevel; 1,0 m breed, gevel 1,0 m, top 0,5 m hoger, achterkant in het dak.
const dormer=([u,v],n,K,zr,w=1.0)=>{const t=[-n[1],n[0]],r=w/2,dep=1.6/K+.3,pts=[];
  for(const dd of [0,dep])for(const [s,z] of [[-r,zr-.3],[r,zr-.3],[r,zr+1.0],[0,zr+1.5],[-r,zr+1.0]])pts.push([u+t[0]*s-n[0]*dd,v+t[1]*s-n[1]*dd,z]);return hull(pts)};

// ---------- toren ----------
// BAG: u -18,6 .. -11,4, v -1,7 .. 5,5 (7,2 m in het vierkant). Muren tot NAP +45,85 met een kraag van 0,3 m; de spits
// begint met een geknikte voet (AHN: goot op NAP +45,8, 0,3 m overstek, tot +47,25 bij 2,95 m uit het hart; 3D BAG 51..54
// graden), daarboven een achtzijdige spits op hoekbroches: de hoofdvlakken lopen door naar de top op NAP +58,5 (AHN-DSM 58,3
// op 0,5 m; 3D BAG 68..71 graden), de broches gaan op NAP +49,5 over in het achtkant.
const TB=[-18.6,-1.7,-11.4,5.5],TC=[(TB[0]+TB[2])/2,(TB[1]+TB[3])/2],TW=nap(45.85);
const sq=(c,h,z)=>at(rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h),z);
const TK=nap(47.25),TT=nap(58.5),TO=nap(49.5),RO=2.95*(TT-TO)/(TT-TK);
const shaft=prism(rect(...TB),B,TW);
const cornice=hull([...at(rect(...TB),TW-.6),...at(grow(TB,.3),TW-.3),...at(grow(TB,.3),TW-.05)]);
const skirt=hull([...at(grow(TB,.3),TW-.1),...sq(TC,2.95,TK)]);
const spire=hull([...sq(TC,2.95,TK-.05),...oct(TC,RO,TO),[TC[0],TC[1],TT]]);
// Openingen als blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 (model-z); spitsboog met een top
// van 60 graden of rondboog (round), het plafond loopt onder 45 graden de muur in.
const opening=(c,n,w,z0,z1,{depth=.35,out=.1,arch=true,round=false}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=!arch?[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]]:round?[[-r,z0,0],[r,z0,0],[r,z1-r,1],[r*.7,z1-r*.3,1],[0,z1,1],[-r*.7,z1-r*.3,1],[-r,z1-r,1]]:[[-r,z0,0],[r,z0,0],[r,z1-r*1.2,1],[0,z1,1],[-r,z1-r*1.2,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
// Galmgaten (foto's vanuit het zuiden en zuidoosten): per zijde twee rondbogige tweelingopeningen, als nis van 1,3 m
// breed van NAP +41,4 tot +43,9; westportaal met rondboog van 1,8 m (0,6 m diep) en daarboven een rondboogvenster.
const towerCuts=[];
for(const d of [-1.65,1.65]){towerCuts.push(opening([TB[0],TC[1]+d],W,1.3,nap(41.4),nap(43.9),{round:true}),opening([TB[2],TC[1]+d],E,1.3,nap(41.4),nap(43.9),{round:true}),
  opening([TC[0]+d,TB[3]],N,1.3,nap(41.4),nap(43.9),{round:true}),opening([TC[0]+d,TB[1]],S,1.3,nap(41.4),nap(43.9),{round:true}))}
towerCuts.push(opening([TB[0],TC[1]],W,1.8,nap(29.0),nap(32.6),{depth:.6,round:true}),opening([TB[0],TC[1]],W,.9,nap(35.4),nap(37.4),{round:true}));
const tower=union([shaft,cornice]).subtract(union(towerCuts));

// ---------- schip ----------
// Pseudobasiliek (AHN-dwarsprofiel over u -11..0): nok op v 1,835 op NAP +44,62, schipdak 1,42 per m (54,8 graden; 3D BAG
// 54,1..54,5) tot de knik op NAP +38,7 (v -2,35 en 6,02); zijbeuken 0,74 per m (36,5 graden; 3D BAG 35,2..35,5) met de goot op
// NAP +36,3 aan de muren (v -5,43 en 9,10). Het schip loopt van de toren tot in de viering.
const NV=1.835,NE=nap(38.68),NK=1.42;
const nave=roofed(rect(-11.6,-2.35,5.3,6.02),[[0,NE,NK],[2,NE,NK]]);
const AE=nap(36.3),AK=.74;
const aisleS=roofed(rect(-12.4,-5.43,1.75,-1.9),[[0,AE,AK]]),aisleN=roofed(rect(-12.4,5.57,1.75,9.10),[[2,AE,AK]]);
// Westtraveeën naast de toren (BAG: zuid u -15,7, noord u -15,2 tot -11,4): zadeldak in de lengte met schild naar het
// westen, goten op NAP +34,2, nok op +36,8 (3D BAG 36,78 en 37,44; helling 48..54 graden).
const WE=nap(34.2);
const bayS=roofed(rect(-15.7,-5.43,-11.2,-1.7),[[0,WE,1.38],[2,WE,1.38],[3,WE,1.1]]);
const bayN=roofed(rect(-15.2,5.5,-11.2,9.10),[[0,WE,1.38],[2,WE,1.38],[3,WE,1.1]]);
// Steunberen van de zijbeuken (BAG: 0,75 m breed, 0,85 m uit de muur op u -11,87, -6,98 en -2,65) tot NAP +34,6, en schuine
// hoeksteunberen op de westhoeken van de westtraveeën.
const bu=[-11.87,-6.98,-2.65];
const aisleButs=[...bu.map(u=>buttress([u-.37,-6.28,u+.37,-5.4],nap(34.6),S)),...bu.map(u=>buttress([u-.37,9.07,u+.37,9.95],nap(34.6),N)),
  diagButtress([-15.7,-5.43],-135,.75,1.0,nap(33.4)),diagButtress([-15.2,9.10],135,.75,1.0,nap(33.4))];

// ---------- transept en koor ----------
// Transept (BAG: u 1,7 .. 8,85, kopgevels op v -8,35 en 12,0): nok op u 5,275 op NAP +44,6 (AHN 44,5..44,7), 1,43 per m (55
// graden; 3D BAG 54,6..55,0), goten op NAP +39,5. De kopgevels staan 0,45 m boven het dak.
const TE=nap(39.5),TKs=1.43;
const transept=roofed(rect(1.7,-8.35,8.85,12.0),[[1,TE,TKs],[3,TE,TKs]]);
const gables=[rect(1.7,-8.35,8.85,-7.45),rect(1.7,11.1,8.85,12.0)].map(r=>roofed(r,[[1,TE+.45,TKs],[3,TE+.45,TKs]]));
// Koor (BAG: wanden op v -1,8 en 5,3, driezijdige sluiting met de oostzijde op u 17,17): zelfde nok, helling en goot als het
// transept; de schilden boven de sluiting hebben dezelfde helling (AHN: nok tot u 13,7).
const choirPoly=[[8.0,-1.8],[15.2,-1.8],[17.17,.15],[17.17,3.35],[15.2,5.3],[8.0,5.3]];
const choir=roofed(choirPoly,[0,1,2,3,4].map(i=>[i,TE,TKs]));
// Lessenaarsaanbouwen langs het koor: zuid (u 8,6 .. 12,6) van NAP +39,2 aan het koor tot +36,5 op v -5,7 (AHN; 3D BAG 35,3
// graden), noord (BAG: u 8,6 .. 12,56, muur op v 9,02) van +39,15 tot +36,5 (3D BAG 34,7 graden).
const leanS=roofed(rect(8.6,-5.7,12.6,-1.6),[[0,nap(36.5),.69]]);
const leanN=roofed(rect(8.6,5.1,12.56,9.02),[[2,nap(36.5),.71]]);
// Sacristie (BAG: u 8,2 .. 16,27, zuidgevel op v -10,46): schilddak met de nok op v -7,65 op NAP +36,7 (3D BAG 36,73), zuidgoot
// op +33,3, noordgoot op +34,3 in de kil met de zuidaanbouw; plat tussenstuk op NAP +32,7 tussen koor en sacristie (AHN, 3D BAG).
const sacristy=roofed(rect(8.2,-10.46,16.27,-5.7),[[0,nap(33.3),1.2],[1,nap(33.3),1.35],[2,nap(34.32),1.2],[3,nap(34.3),1.35]]);
const flat=prism(rect(12.4,-5.8,15.4,-1.7),B,nap(32.7));
// Schoorsteen op de oosthoek van de zuidaanbouw (AHN 39,9 op 0,5 m).
const chimney=prism(rect(12.25,-5.75,13.25,-4.75),B,nap(40.1));
// Steunberen: schuin op de hoeken van de transeptkopgevels en de koorsluiting (BAG), tot NAP +36,5.
const eastButs=[[[1.7,-8.35],-135],[[1.7,12.0],135],[[8.85,12.0],45],[[15.2,-1.8],-55],[[17.17,.15],-22.5],[[17.17,3.35],22.5],[[15.2,5.3],60]]
  .map(([c,a])=>diagButtress(c,a,.75,1.0,nap(36.5)));

// ---------- dakruiter ----------
// Op de viering (AHN-piek NAP +50,8 op u 5,0, v 1,6): vierkante voet van 1,9 m over de nok, achtkante lantaarn tot NAP +47,3
// en een achtzijdige naaldspits tot circa +53,6 (verhoudingen van de foto vanuit het zuidoosten).
const XC=[5.275,NV];
const ruiter=union([prism(rect(XC[0]-.95,XC[1]-.95,XC[0]+.95,XC[1]+.95),nap(42.5),nap(45.3)),prism(oct(XC,.85,0).map(p=>p.slice(0,2)),nap(45.2),nap(47.3)),
  hull([...oct(XC,.95,nap(47.25)),[XC[0],XC[1],nap(53.6)]])]);

// ---------- dakkapellen ----------
// Foto's vanuit het zuiden en zuidoosten: drie per zijde op het schipdak, één op elke zijbeuk, twee per zijde op het koor
// en één op de zuidkant van de sacristie.
const dorm=[];
for(const u of [-8.6,-4.6,-.6]){dorm.push(dormer([u,-1.0],S,NK,nap(38.68+1.42*1.35)),dormer([u,4.67],N,NK,nap(38.68+1.42*1.35)))}
dorm.push(dormer([-4.8,-4.3],S,AK,nap(36.3+.74*1.13)),dormer([-4.8,7.97],N,AK,nap(36.3+.74*1.13)));
for(const u of [10.4,13.0]){dorm.push(dormer([u,-.55],S,TKs,nap(39.5+1.43*1.25)),dormer([u,4.05],N,TKs,nap(39.5+1.43*1.25)))}
dorm.push(dormer([12.2,-9.4],S,1.2,nap(33.3+1.2*1.06)));

let solid=union([tower,skirt,spire,nave,aisleS,aisleN,bayS,bayN,...aisleButs,transept,...gables,choir,leanS,leanN,sacristy,flat,chimney,...eastButs,ruiter,...dorm]);

// ---------- gevelreliëf ----------
const cuts=[];
// Zijbeuken: drie spitsboogvensters van 1,5 m per zijde tussen de steunberen (NAP +30,6 tot +35,0).
for(const u of [-9.4,-4.8,-.45])cuts.push(opening([u,-5.43],S,1.5,nap(30.6),nap(35.0)),opening([u,9.10],N,1.5,nap(30.6),nap(35.0)));
// Westtraveeën: deur in de zuidgevel van de zuidelijke (foto vanuit het zuiden), venster in de noordgevel van de noordelijke,
// en een spitsboogvenster in beide westgevels.
cuts.push(opening([-13.55,-5.43],S,1.5,nap(28.6),nap(31.4),{depth:.5}),opening([-13.3,9.10],N,1.0,nap(30.8),nap(33.2)));
cuts.push(opening([-15.7,-3.57],W,1.0,nap(30.8),nap(33.3)),opening([-15.2,7.3],W,1.0,nap(30.8),nap(33.3)));
// Transeptkopgevels: groot spitsboogvenster van 3,2 m (NAP +31,2 tot +38,6) en een venster van 1,0 m in de top.
for(const [v,n] of [[-8.35,S],[12.0,N]])cuts.push(opening([5.275,v],n,3.2,nap(31.2),nap(38.6)),opening([5.275,v],n,1.0,nap(40.3),nap(42.8)));
// Koor: spitsboogvensters van 1,6 m in de drie zijden van de sluiting (NAP +31,5 tot +38,4) en in de vrije delen van de
// zuid- en noordwand.
for(const [p,q] of [[choirPoly[1],choirPoly[2]],[choirPoly[2],choirPoly[3]],[choirPoly[3],choirPoly[4]]]){const m=[(p[0]+q[0])/2,(p[1]+q[1])/2],dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy);cuts.push(opening(m,[dy/L,-dx/L],1.6,nap(31.5),nap(38.4)))}
cuts.push(opening([13.9,-1.8],S,1.4,nap(33.4),nap(38.4)),opening([13.9,5.3],N,1.4,nap(31.5),nap(38.4)));
// Sacristie: twee rechthoekige vensters in de zuidgevel (foto vanuit het zuiden), noordaanbouw: een venster.
for(const u of [10.6,14.0])cuts.push(opening([u,-10.46],S,1.2,nap(29.4),nap(31.8),{arch:false}));
cuts.push(opening([10.6,9.02],N,1.2,nap(31.0),nap(34.0)));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de toren, de westtraveeën, beide zijbeuken, de transeptkopgevels, de noordaanbouw, de
// koorsluiting en de sacristie (AHN-DTM +27,5 voor de sacristie en +27,7 bij de koorsluiting tot +29,2 voor de toren). Het
// laagste punt ligt aan de zuidoostkant, waar het terrein afloopt naar de Maas; met groundOffsetMetres +0,4 ligt de voet
// zo dat het PDOK-maaiveld binnen de muren in de mediaan 0,76 m hoger ligt, en de vlakke onderkant op -1,2 m reikt ook bij de
// zuidoosthoek (+27,3) onder het maaiveld.
const gp=[[-19.4,2],[-16.5,-6.4],[-7,-6.3],[4.5,-9.2],[12,-11.2],[18.2,1.8],[16.4,6.4],[10.5,9.8],[5,12.9],[-5,9.9],[-16.2,9.9]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Stephanuskerk Heel',origin:O,xAxis:axis,groundOffsetMetres:.4,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.1641100001084931'],description:'Romaanse westtoren (circa 1100, verhoogd in de 13e eeuw) met achtzijdige spits op hoekbroches en neogotische kerk van Caspar Franssen (koor en transept 1901, pseudobasilicaal schip 1907) met driezijdige koorsluiting, lessenaarsaanbouwen, sacristie en dakruiter; oorsprong op RD 190638/354318 in het schip, X-as op -4,4 graden.',realWorld:{groundNapM:G,groundNapRangeM:[27.3,29.2],naveRidgeNapM:44.62,naveRoofSlopeDeg:54.8,aisleEaveNapM:36.3,aisleRoofSlopeDeg:36.5,transeptRidgeNapM:44.6,transeptEaveNapM:39.5,choirRidgeNapM:44.6,sacristyRidgeNapM:36.7,towerM:[7.2,7.2],towerEaveNapM:45.85,spireTopNapM:58.5,dakruiterTopNapM:53.6,built:'toren circa 1100 en XIII, koor en transept 1901, schip 1907, hersteld 1948-1949'},sources:['https://nl.wikipedia.org/wiki/Sint-Stephanuskerk_(Heel)','https://monumentenregister.cultureelerfgoed.nl/monumenten/21076','https://commons.wikimedia.org/wiki/Category:Sint_Stephanuskerk,_Heel','https://www.openstreetmap.org/way/277007617','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1641100001084931','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
