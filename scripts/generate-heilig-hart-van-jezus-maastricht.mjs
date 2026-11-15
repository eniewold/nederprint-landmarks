import {union,hull,prism,rect,circle,ring3,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Heilig Hart van Jezuskerk Oud-Caberg (Van Akenweg 63, Maastricht): kleine eenbeukige neogotische kerk uit 1876-1877 van
// J. Kayser, waarvan het schip over is; rond 1900 kwam er een toren van W. Sprenger in plaats van de dakruiter, in 1936-1937
// verving A.J.N. Boosten het koor door een groot, breed oostdeel in gele baksteen (archimon.nl).
// Opbouw: voor de noordoostgevel een vierkante toren met een achtzijdige leien spits op een uitlopende voet, aan weerszijden van
// de toren een lage voorbouw onder lessenaarsdaken (samen de brede topgevel van de voorgevel), het oude schip van vier traveeën
// met steunberen onder een zadeldak met een dakkapelletje aan elke kant, en het oostdeel van Boosten: een hoog middendeel onder
// een zadeldak van 48° dat met een knik overgaat in lage zijbeuken onder 34°, met aan de noordwestkant een steil dwarsdak (60°)
// boven drie hoge vensters, aan de zuidoostkant een lage aanbouw met een flauw lessenaarsdak, en twee lage aanbouwen (portaal en
// berging) in de oksels tussen schip en oostdeel.
// Stelsel: u langs de nok van de toren (noordoost) naar de zuidwestgevel (azimut 219° vanaf het noorden, -129° ten opzichte van
// de RD-x-as; nokken in de 3D BAG en het AHN-DSM liggen op één lijn), v haaks naar het zuidoosten; (0, 0) op RD 174748,70 /
// 319483,03, op de nok waar het oude schip tegen het oostdeel stoot. z boven NAP +64,0 (AHN-DTM rond de kerk +63,9 tot +64,3).
const slug='heilig-hart-van-jezus-maastricht',G=64.0,B=-.3,O=[174748.70,319483.03];
const axis=[-0.629386,-0.777093];
const nap=z=>+(z-G).toFixed(3);
// Hoogtes uit de 3D BAG staan als h boven het 3D BAG-maaiveld NAP +63,87.
const h=z=>nap(63.87+z);
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op hoogte E op de muurlijn door p (uitwendige normaal n) begint en met k per meter naar binnen stijgt.
const pl=(p,n,E,k)=>{const l=Math.hypot(...n),m=[n[0]/l,n[1]/l];return [-k*m[0],-k*m[1],E+k*(p[0]*m[0]+p[1]*m[1])]};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);
// Kroonlijst langs de muur p0→p1 met uitwendige normaal n: bovenkant E+0,1, uitkraging o op een kraag van 45°.
const cor=(p0,p1,n,E,o=.25)=>{const pts=[];for(const e of [p0,p1]){const P=(d,z)=>[e[0]+n[0]*d,e[1]+n[1]*d,z];
  pts.push(P(-.05,E-o-.2),P(0,E-o-.15),P(o,E-.1),P(o,E+.1),P(-.05,E+.1))}return hull(pts)};
// Lijstband om een rechthoekige schacht: bovenkant z+0,05, uitkraging o op een kraag van 45°.
const band=(r,z,o=.25)=>hull([...at(grow(r,-.05),z-o-.2),...at(grow(r,o),z-.1),...at(grow(r,o),z+.05),...at(grow(r,-.05),z+.05)]);
// Steunbeer tegen de muur op (u, v) met uitwendige normaal n (±1 in v of u): breedte w, diepte d, bovenkant op een kap van 45°.
const buttress=(c,n,w,d,z1)=>{const t=[-n[1],n[0]],P=(s,dd,z)=>[c[0]+t[0]*s+n[0]*dd,c[1]+t[1]*s+n[1]*dd,z];
  return hull([P(-w/2,-.05,B),P(w/2,-.05,B),P(-w/2,d,B),P(w/2,d,B),P(-w/2,-.05,z1),P(w/2,-.05,z1),P(-w/2,d,z1-d),P(w/2,d,z1-d)])};
const S=[0,-1],N=[0,1],W=[-1,0],E=[1,0];

// ---------- Toren ----------
// BAG: de toren springt 0,62 m voor de voorgevel uit (u -21,92); AHN-DSM en 3D BAG: schacht tot u -16,6 en v -2,45 .. 2,25,
// goot op NAP +83,0 (3D BAG 82,99, AHN-DSM 83,0 tot 83,4). Achtzijdige leien spits op een uitlopende voet tot NAP +91,3
// (AHN-DSM 90,4 op een halve meter van de top). Op de voorhoeken steunberen tot ongeveer 13,6 m (foto's van het noordoosten).
const TW=[-21.92,-2.45,-16.6,2.25],TC=[(TW[0]+TW[2])/2,(TW[1]+TW[3])/2],TT=nap(83.0),TOP=nap(91.3);
const tower=prism(rect(...TW),B,TT);
const towerCornice=band(TW,TT-.05,.35);
const spire=hull([...at(grow(TW,.35),TT),...ring3(circle(TC,2.25,8,Math.PI/8),TT+1.1),[TC[0],TC[1],TOP]]);
const towerButtresses=[buttress([-21.92,-2.05],W,.8,.35,13.6),buttress([-21.92,1.85],W,.8,.35,13.6),
  buttress([-21.62,-2.45],S,.6,.35,13.6),buttress([-21.62,2.25],N,.6,.35,13.6)];

// ---------- Voorbouw ----------
// Lage voorbouw naast de toren over de breedte van het schip (BAG u -21,3 .. -16,5, v -4,9 .. 4,62), lessenaarsdaken van 46-47°
// (3D BAG) van een goot op +7,3/+7,5 m tot ongeveer +10 m tegen de toren; samen de brede topgevel van de voorgevel.
const FV0=-4.9,FV1=4.62;
const front=roofed(rect(-21.3,FV0,-16.4,FV1),[pl([0,FV1],N,h(7.45),1.05),pl([0,FV0],S,h(7.31),1.07)]);
const frontButtresses=[buttress([-21.3,FV0+.35],W,.7,.35,h(6.6)),buttress([-21.3,FV1-.35],W,.7,.35,h(6.6))];

// ---------- Oud schip (1876-1877) ----------
// BAG-gevels v -5,06 en 4,70; zadeldak met de nok op v 0 en 3D BAG-nok +15,03 m (NAP +78,9), hellingen 48,6° (noordwest) en
// 49,5° (zuidoost), goten op +9,29 en +9,53 m. Vier traveeën van ongeveer 4,1 m met steunberen (foto's van het noordwesten).
const NV0=-5.06,NV1=4.70,NR=h(15.03);
const nave=roofed(rect(-16.6,NV0,0,NV1),[pl([0,NV1],N,NR-1.17*NV1,1.17),pl([0,NV0],S,NR+1.135*NV0,1.135)]);
const naveCornices=[cor([-16.4,NV1],[0,NV1],N,NR-1.17*NV1),cor([-16.4,NV0],[0,NV0],S,NR+1.135*NV0)];
const BUT=[-16.25,-12.4,-8.3,-4.2];
const naveButtresses=BUT.flatMap(u=>[buttress([u,NV0],S,.6,.5,h(8.4)),...(u>-4.3?[]:[buttress([u,NV1],N,.6,.5,h(8.6))])]);
// Dakkapelletjes in de eerste travee aan beide kanten (foto's): 1 m breed, zadeldakje haaks op het schip.
const dormer=(v0,v1)=>roofed(rect(-14.8,Math.min(v0,v1),-13.8,Math.max(v0,v1)),[pl([-14.8,0],W,h(11.6),1.4),pl([-13.8,0],E,h(11.6),1.4)],40,h(10));
const dormers=[dormer(-3.6,-1.2),dormer(3.3,1.2)];

// ---------- Oostdeel van Boosten (1936-1937) ----------
// Middendeel met zadeldak van 48° en de nok op +16,7 m (NAP +80,6; 3D BAG 80,55 tot 80,63, AHN-DSM 80,6), tot de zuidwestgevel
// op u 16,88. Aan de noordwestkant loopt het dak door tot v -8,65 (+7,05 m) en knikt daar naar de zijbeuk van 34° met goot +6,15 m
// op v -10,64; aan de zuidoostkant tot v 8,76 (+7,0 m), zijbeuk tot v 11,2 met goot +5,82 m. Voorbij u 10,56 stopt het middendeel
// aan de zuidoostkant op v 5,0 (+11,15 m) boven een lage aanbouw met een lessenaarsdak van 17° (+6,0 tegen de muur, +4,1 aan de
// goot op v 11,29).
const MR=h(16.7),MK=1.11;
const mainPlanes=[[0,MK,MR],[0,-MK,MR]];
const mainA=roofed(rect(-.15,-8.65,10.56,8.76),mainPlanes),mainB=roofed(rect(10.5,-8.65,16.88,5.0),mainPlanes);
const aisleNW=roofed(rect(-.15,-10.64,16.88,-8.6),[pl([0,-10.64],S,h(6.15),.69)]);
const aisleSE=roofed(rect(-.15,8.7,10.56,11.2),[pl([0,11.2],N,h(5.82),.69)]);
const annexSE=roofed(rect(10.56,4.95,16.82,11.29),[pl([0,11.29],N,h(4.1),.305)]);
// Dwarsdak aan de noordwestkant (u 10,92 .. 16,47): 60° (3D BAG 59,9 en 60,7°), goten +6,3 m, nok +11,15 m tot in het hoofddak.
const transept=roofed(rect(10.92,-10.64,16.47,-4.8),[pl([10.92,0],W,h(6.3),1.76),pl([16.47,0],E,h(6.3),1.76)]);
const eastButtress=buttress([10.85,-10.64],S,.8,.5,h(5.6));
const mainCornices=[cor([-.15,-10.64],[10.85,-10.64],S,h(6.15),.2),cor([-.15,11.2],[10.56,11.2],N,h(5.82),.2)];

// ---------- Aanbouwen in de oksels ----------
// Zuidoost: berging (BAG u -4,36 .. -0,22, v 4,74 .. 8,76), lessenaarsdak van 23° van +5,1 tegen het schip naar +3,4 m.
const shedSE=roofed(rect(-4.36,4.6,-.1,8.76),[pl([0,8.76],N,h(3.43),.426)]);
// Noordwest: portaal (BAG u -1,97 .. -0,1, v -8,69 .. -4,9), lessenaarsdak van 22° van +4,3 tegen het oostdeel naar +3,45 m.
const porch=roofed(rect(-1.97,-8.69,-.1,-4.9),[pl([-1.97,0],W,h(3.45),.45)]);

let solid=union([tower,towerCornice,spire,...towerButtresses,front,...frontButtresses,nave,...naveCornices,...naveButtresses,...dormers,
  mainA,mainB,aisleNW,aisleSE,annexSE,transept,eastButtress,...mainCornices,shedSE,porch]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1; spitsboog, rondboog of recht, met een plafond dat
// onder 45° de muur in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch='pointed'}={})=>{const t=[-n[1],n[0]],r=w/2;let prof;
  if(arch==='round')prof=[[-r,z0,0],[r,z0,0],...Array.from({length:9},(_,k)=>{const a=Math.PI*k/8;return [r*Math.cos(a),z1-r+r*Math.sin(a),1]})];
  else if(arch==='pointed'){const zs=z1-w*.866;prof=[[-r,z0,0],[r,z0,0]];for(let k=0;k<=6;k++){const a=Math.PI/3*k/6;
    prof.push([-r+w*Math.cos(a),zs+w*Math.sin(a),1],[r-w*Math.cos(a),zs+w*Math.sin(a),1])}}
  else prof=[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  const pts=[];for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
// Rond venster (roosvenster, oculus) als nis: bovenhelft loopt onder 45° de muur in.
const roundel=(c,n,r,zc,{depth=.3,out=.1}={})=>{const t=[-n[1],n[0]],pts=[];for(let k=0;k<24;k++){const a=2*Math.PI*k/24,s=r*Math.cos(a),z=zc+r*Math.sin(a),up=Math.sin(a)>0;
  for(const [dd,dz] of [[-out,out],[depth,-depth]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz*Math.sin(a):z])}return hull(pts)};
const cuts=[];
// Toren, voorkant: spitsboogportaal, beeldnis, roosvenster, een lancet en twee galmgaten (foto's recht van voren, geschaald op
// de torengoot); zijkanten en achterkant: twee galmgaten.
const TF=TW[0];
cuts.push(opening([TF,TC[1]],W,2.3,0,4.9,{depth:.45}),opening([TF,TC[1]],W,.95,5.5,7.7,{depth:.35}),roundel([TF,TC[1]],W,.85,9.0,{depth:.35}),
  opening([TF,TC[1]],W,.6,12.3,14.4));
const tf=[[[TF,TC[1]],W,[0,1]],[[TW[2],TC[1]],E,[0,1]],[[TC[0],TW[1]],S,[1,0]],[[TC[0],TW[3]],N,[1,0]]];
for(const [c,n,t] of tf)for(const s of [-.65,.65])cuts.push(opening([c[0]+t[0]*s,c[1]+t[1]*s],n,.65,15.4,17.9,{depth:.4}));
for(const [c,n] of tf.slice(2))cuts.push(opening(c,n,.6,12.3,14.4));
// Voorbouw: aan elke kant van de toren een laag en een hoog lancetvenster, en één in elke zijgevel.
for(const v of [-3.75,3.55])cuts.push(opening([-21.3,v],W,.7,2.1,3.7),opening([-21.3,v],W,.7,5.9,7.5));
cuts.push(opening([-18.9,FV0],S,.7,2.0,4.6),opening([-18.9,FV1],N,.7,2.0,4.6));
// Oud schip: per travee een hoog spitsboogvenster tussen de steunberen (zuidoost niet achter de berging).
for(const u of [-14.33,-10.35,-6.25,-2.2]){cuts.push(opening([u,NV0],S,.9,3.0,7.9,{depth:.35}));if(u<-3)cuts.push(opening([u,NV1],N,.9,3.0,7.9,{depth:.35}))}
// Oostdeel: vijf spitsboogvensters in elke zijbeukmuur, drie hoge in de dwarsgevel, drie in de zuidwestgevel, een oculus in de
// kopgevels van de zijbeuken, rechte vensters in de lage aanbouw.
for(const u of [1.2,3.2,5.2,7.2,9.2])cuts.push(opening([u,-10.64],S,.8,1.2,4.6),opening([u,11.2],N,.8,1.2,4.3));
cuts.push(opening([12.0,-10.64],S,.9,1.5,6.6,{depth:.35}),opening([13.7,-10.64],S,1.0,1.5,8.0,{depth:.35}),opening([15.4,-10.64],S,.9,1.5,6.6,{depth:.35}));
for(const [v,z1] of [[-1.6,11.6],[0,12.8],[1.6,11.6]])cuts.push(opening([16.88,v],E,.9,6.5,z1,{depth:.35}));
cuts.push(roundel([-.15,-9.6],W,.5,4.4),roundel([-.15,10.0],W,.5,4.4));
for(const u of [12.5,15.0])cuts.push(opening([u,11.29],N,1.0,1.2,3.0,{arch:'flat'}));
// Portaal: spitsboogdeur naar het noordwesten.
cuts.push(opening([-1.03,-8.69],S,1.1,0,2.6));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de voorgevel, beide langsgevels, het dwarsdak en de zuidwestgevel (AHN-DTM +63,9 tot
// +64,3, vlak).
const gp=[[-22.8,-.1],[-22.1,-4.0],[-22.1,3.8],[-10,-5.9],[-3,-9.5],[5,-11.4],[13.7,-11.4],[17.6,-6],[17.6,5],[13.5,12.0],[5,12.0],[-12,5.5]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Heilig Hart van Jezuskerk Oud-Caberg',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0935100000009660'],description:'Eenbeukige neogotische kerk uit 1876-1877 (J. Kayser) met toren van rond 1900 (W. Sprenger) en een breed oostdeel uit 1936-1937 (A.J.N. Boosten): toren met achtzijdige spits voor de voorgevel, lage voorbouw met lessenaarsdaken, schip met steunberen en dakkapelletjes, oostdeel met geknikt zadeldak, dwarsdak aan de noordwestkant en lage aanbouwen; oorsprong op de nok waar schip en oostdeel elkaar raken, X-as langs de nok van de toren naar de zuidwestgevel.',realWorld:{groundNapM:G,towerM:[5.32,4.7],towerEaveNapM:83.0,spireTopNapM:91.3,frontLeanToEaveNapM:[71.18,71.32],naveWidthM:9.76,naveEaveNapM:[73.16,73.40],naveRidgeNapM:78.9,eastWidthM:21.84,eastRidgeNapM:80.57,eastRoofDeg:[48,34],eastAisleEaveNapM:[70.02,69.69],transeptRidgeNapM:75.02,transeptRoofDeg:60,lengthM:38.8,built:'1876-1877, toren ca. 1900, oostdeel 1936-1937'},sources:['https://archimon.nl/limburg/maastricht2.html','https://commons.wikimedia.org/wiki/Category:Heilig_Hart_van_Jezuskerk_(Maastricht)','https://www.openstreetmap.org/way/275792652','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000009660','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
