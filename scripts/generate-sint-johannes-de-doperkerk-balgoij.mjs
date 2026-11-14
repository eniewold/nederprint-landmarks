import {union,hull,prism,rect,writeLandmark,scale,downFaces,Manifold,CrossSection,ccw} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Johannes de Doperkerk Balgoij (Boomsestraat 2, gemeente Wijchen): rooms-katholieke kruiskerk op een sterk centraliserende
// plattegrond van J. van der Valk (1912-1914), na oorlogsschade in 1940 hersteld door J.G. Deur (1941-1942). Vier armen met
// zadeldaken van 49° rond een vergrote viering in de vorm van een onregelmatige achthoek: vier schuine dakvlakken van 39° tussen
// de armen en een achtkante glazen lantaarn op de top. Koor op het oosten met een lagere halfronde (vijfzijdige) absis, ingang
// in een lager voorhuis met groot venster op het westen, met de voormalige doopkapel met halfronde sluiting op de noordwesthoek.
// Ten noorden van de noordarm een vierkante toren met lisenen, galmgaten, uitkragende kroonlijst en tentdak, met een ronde
// traptoren tegen de oostzijde; ten oosten daarvan het lagere entree/keukenbouwdeel en de sacristie, ten zuiden een gang naar
// de pastorie (Boomsestraat 4, apart BAG-pand, niet vervangen).
// Stelsel: u langs de nokken van west- en oostarm, 10,33° linksom van RD-oost (richting van de BAG-gevels); v 90° linksom
// (noord). Gemeten in een meetstelsel met u = 0 / v = 0 op RD 177525 / 421520; de oorsprong van het model ligt op het hart van
// de viering (meetstelsel u 3,5 / v 1,95 = RD 177528,09 / 421522,55, kruispunt van de vier nokken in de 3D BAG en het AHN-DSM).
// z boven NAP +9,5 (AHN-DTM rondom 9,4..9,9, 3D BAG-maaiveld 9,37).
const slug='sint-johannes-de-doperkerk-balgoij',B=-.3,NAP=9.5,O=[177528.09,421522.55],axis=[0.98379,0.17932],UC=3.5,VC=1.95;
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>+(z-NAP).toFixed(3);
// Zadeldak z = z0 - k|v - v0| (nok langs u) en z = z0 - k|u - u0| (nok langs v).
const ridgeV=(v0,z0,k)=>[[0,-k,z0+k*v0],[0,k,z0-k*v0]];
const ridgeU=(u0,z0,k)=>[[-k,0,z0+k*u0],[k,0,z0-k*u0]];
// Dakvlak dat vanaf de lijn p→q (veelhoek linksom) met helling k naar binnen oploopt vanaf hoogte z0.
const edgePlane=([pu,pv],[qu,qv],k,z0)=>{const l=Math.hypot(qu-pu,qv-pv),mu=-(qv-pv)/l,mv=(qu-pu)/l;return [k*mu,k*mv,z0-k*(mu*pu+mv*pv)]};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
// Veelhoek knippen op het halfvlak n·p ≤ d.
const clip=(poly,[nx,ny],d)=>{const out=[];for(let i=0;i<poly.length;i++){const p=poly[i],q=poly[(i+1)%poly.length],fp=nx*p[0]+ny*p[1]-d,fq=nx*q[0]+ny*q[1]-d;
  if(fp<=0)out.push(p);if((fp<0)!==(fq<0)&&fp!==fq){const t=fp/(fp-fq);out.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])])}}return out};
const ngon=(c,r,n,z,phase=Math.PI/n)=>Array.from({length:n},(_,k)=>{const a=phase+2*Math.PI*k/n,R=r/Math.cos(Math.PI/n);return [c[0]+R*Math.cos(a),c[1]+R*Math.sin(a),z]});

// Armen (3D BAG LoD2.2 en AHN-DSM): vier zadeldaken met nok NAP +23,1 en helling 1,16 (49°), nokken op v 1,95 (west) en u 3,5
// (noord en zuid). Westarm 14,9 m breed tussen de langsgevels v -5,5 en 9,42 (goot NAP +14,5); noord- en zuidarm tussen u -4,1/-4,4
// (goot NAP +14,0..14,3, het westvlak loopt over de aanbouwen door) en u 8,47/9,2 (goot NAP +17,4/16,4). Koor 7,9 m breed (v -2,18
// .. 5,73), nok NAP +23,0 op v 1,8, goot NAP +18,3, oostgevel op u 11,9.
const RZ=nap(23.1),K=1.16;
const westArm=roofed(rect(-12.0,-5.5,UC,9.42),ridgeV(VC,RZ,K));
const southArm=roofed(rect(-4.07,-10.51,8.47,VC),ridgeU(UC,RZ,K));
const northArm=roofed(rect(-4.4,VC,9.2,14.4),ridgeU(UC,RZ,K));
const choir=roofed(rect(UC,-2.18,11.9,5.73),ridgeV(1.8,nap(23.0),1.17));

// Absis (BAG): vijf zijden tegen een recht stuk van 3 m, goot NAP +15,85, nok NAP +20,5 (3D BAG 20,2..20,5), helling 1,17.
const apsePoly=[[11.85,-2.18],[14.87,-2.18],[16.70,-0.95],[17.80,0.83],[17.80,2.97],[16.58,4.78],[14.54,5.73],[11.85,5.73]],AE=nap(15.85);
const apse=roofed(apsePoly,[...ridgeV(1.8,nap(20.5),1.17),...[1,2,3,4,5].map(k=>edgePlane(apsePoly[k],apsePoly[k+1],1.17,AE))]);

// Viering: achthoekige tamboer met vier schuine dakvlakken (3D BAG: 38..40°, alle vier door NAP +24,35 boven het hart, helling
// 0,8). De schuine zijden liggen op 8,6 m (zuidwest, noordwest: goot NAP +17,45 boven de kilgoot tussen de armen), 7,6 m
// (noordoost, boven de sacristie) en 9,3 m (zuidoost, de afgeschuinde gevel uit de BAG) van het hart; de oostzijde op u 11,46.
const ZP=nap(24.35),KP=0.8,D=Math.SQRT1_2;
const diag=[[[D,-D],9.3],[[D,D],7.6],[[-D,-D],8.6],[[-D,D],8.6]];
let drumPoly=rect(-4.07,-5.6,11.46,9.42);
for(const [[nx,ny],d] of diag)drumPoly=clip(drumPoly,[nx,ny],d+nx*UC+ny*VC);
const drum=roofed(drumPoly,diag.map(([[nx,ny]])=>[-KP*nx,-KP*ny,ZP+KP*(nx*UC+ny*VC)]));
// Lantaarn (foto's, 3D BAG top NAP +27,7): achtkant met apothema 1,1 m tot NAP +26,0, kraag van 45°, achtzijdig tentdak.
const LZ=nap(26.0),LC=[UC,VC];
const lantern=union([hull([...ngon(LC,1.1,8,ZP-1.5),...ngon(LC,1.1,8,LZ-.3)]),hull([...ngon(LC,1.1,8,LZ-.31),...ngon(LC,1.4,8,LZ-.01)]),hull([...ngon(LC,1.4,8,LZ-.02),[LC[0],LC[1],nap(27.7)]])]);

// Voorhuis met de hoofdingang (BAG en 3D BAG): u -14,8..-12, v -3..6,67, zadeldak met nok NAP +21,1 op v 1,83, goot NAP +15,4.
const front=roofed(rect(-14.8,-3.0,-11.9,6.67),ridgeV(1.83,nap(21.1),1.18));
// Voormalige doopkapel met halfronde sluiting naar het noorden (BAG): onder het doorlopende noordvlak van de westarm (goot NAP +12,7).
const half=Array.from({length:9},(_,k)=>{const a=Math.PI*k/8;return [-11.38+1.5*Math.cos(a),9.37+1.5*Math.sin(a)]});
const baptistery=roofed([[-12.88,6.5],[-9.88,6.5],...half],[[0,-K,RZ+K*VC]]);
// Doopkapel tussen westarm en toren (BAG): veelhoekig, schilddak met goot NAP +12,3 (3D BAG top NAP +15,2 tegen de noordarm).
const dpPoly=[[-4.0,9.3],[-4.0,14.2],[-5.45,14.2],[-5.45,13.59],[-6.85,12.24],[-6.85,10.82],[-5.46,9.3]];
const doopkapel=roofed(dpPoly,[[0,1],[3,4],[4,5],[5,6],[6,0]].map(([i,j])=>edgePlane(dpPoly[i],dpPoly[j],1.16,nap(12.3))));

// Toren (BAG u -6,0..0,59, v 14,14..20,56; AHN-DSM en 3D BAG): muren tot NAP +35,0, kroonlijst op een kraag van 45° met 0,4 m
// overstek, tentdak met vier vlakken tot NAP +40,6 (bol en kruis weggelaten).
const T0=[-6.0,14.14],T1=[0.59,20.56],TC=[(T0[0]+T1[0])/2,(T0[1]+T1[1])/2],WT=nap(35.0),OV=.4;
const tRing=(e,z)=>[[T0[0]-e,T0[1]-e,z],[T1[0]+e,T0[1]-e,z],[T1[0]+e,T1[1]+e,z],[T0[0]-e,T1[1]+e,z]];
const tower=union([prism(rect(T0[0],T0[1],T1[0],T1[1]),B,WT),hull([...tRing(0,WT-.45),...tRing(OV,WT-.05)]),hull([...tRing(0,WT-.5),...tRing(OV,WT-.06),...tRing(OV,WT-.04)]),
  hull([...tRing(OV,WT-.05),[TC[0],TC[1],nap(40.6)]])]);
// Ronde traptoren tegen de oostgevel van de toren (AHN-DSM: top NAP +29,4 op u 1,0..1,5 / v 17,5..18; foto): achtkant met
// apothema 1,0 m tot NAP +28,3, achtzijdige spits tot NAP +29,9.
const ST=[1.2,17.8];
const stair=union([prism(ngon(ST,1.0,8,0).map(([u,v])=>[u,v]),B,nap(28.3)),hull([...ngon(ST,1.0,8,nap(28.29)),[ST[0],ST[1],nap(29.9)]])]);

// Sacristie (BAG, 3D BAG): plat gedeelte tussen koor en noordarm (NAP +15,3) en een schilddak (goot NAP +14,4, nok NAP +17,0
// langs v op u 11,2).
const sacrA=prism([[9.0,5.73],[12.03,5.73],[12.03,8.65],[13.41,8.65],[13.41,10.7],[9.0,10.7]],B,nap(15.3));
const sbPoly=rect(9.0,10.7,13.43,17.52);
const sacrB=roofed(sbPoly,[0,1,2,3].map(k=>edgePlane(sbPoly[k],sbPoly[(k+1)%4],1.16,nap(14.4))));
// Entree en keuken ten noorden van de noordarm (BAG u 0,59..8,21, v 14,3..19,8): zadeldak met nok NAP +16,7 op v 17,1, goot
// NAP +13,6, wolfeind naar het oosten.
const annex=roofed(rect(0.4,14.3,8.21,19.8),[...ridgeV(17.1,nap(16.7),1.16),edgePlane([8.21,14.3],[8.21,19.8],1.16,nap(13.6))]);
// Gang naar de pastorie (BAG, 3D BAG): zadeldak met nok NAP +14,0, goot NAP +12,7..13,0; het schuine deel loopt tot de pastorie.
const gang1=roofed(rect(-4.25,-15.75,-1.34,-10.4),ridgeU(-2.8,nap(14.0),.9));
const gn=unit([0.655,0.755]),gp0=[-4.25+gn[0]*1.05,-15.74+gn[1]*1.05],gq=gn[0]*gp0[0]+gn[1]*gp0[1];
const gang2=roofed([[-4.25,-15.74],[1.65,-20.86],[3.07,-19.18],[-1.35,-15.62]],[[-.9*gn[0],-.9*gn[1],nap(14.0)+.9*gq],[.9*gn[0],.9*gn[1],nap(14.0)-.9*gq]]);

// Hoofdingang (foto's): twee penanten van 0,9 m naast de deur en hoekpenanten aan het voorhuis, met een afzaat van 45°.
const pier=(u0,v0,w,depth,top)=>hull([[u0,v0-w/2,B],[u0,v0+w/2,B],[u0-depth,v0-w/2,B],[u0-depth,v0+w/2,B],[u0,v0-w/2,top],[u0,v0+w/2,top],[u0-depth,v0-w/2,top-depth],[u0-depth,v0+w/2,top-depth]]);
const piers=[pier(-14.75,1.83-1.75,.9,.7,2.6),pier(-14.75,1.83+1.75,.9,.7,2.6),pier(-14.75,-2.55,.9,.6,5.0),pier(-14.75,6.22,.9,.6,5.0)];

let solid=union([westArm,southArm,northArm,choir,apse,drum,lantern,front,baptistery,doopkapel,tower,stair,sacrA,sacrB,annex,gang1,gang2,...piers]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1. niche: spitse top (≥ 50°); nicheR: rechthoekig met een
// plafond onder 45° naar achteren, zodat beide zonder steun printen.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.4,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const nicheR=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const s of [-r,r])for(const [dd,z] of [[-.4,z0],[-.4,z1],[depth,z0],[depth,z1-depth]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const oculus=(c,n,r,zc,depth=.35)=>{const t=[-n[1],n[0]],pts=[];for(const dd of [-.4,depth])for(let k=0;k<8;k++){const a=Math.PI/8+k*Math.PI/4;pts.push([c[0]+t[0]*r*Math.cos(a)-n[0]*dd,c[1]+t[1]*r*Math.cos(a)-n[1]*dd,zc+r*Math.sin(a)])}return hull(pts)};
const cuts=[],E=[1,0],W_=[-1,0],N=[0,1],S=[0,-1];
// Voorhuis: groot rondboogvenster boven de ingang (als spitse nis) en de deur tussen de penanten (foto's).
cuts.push(niche([-14.8,1.83],W_,4.2,3.8,8.6),niche([-14.8,1.83],W_,1.8,0,2.9,.45));
// Westarm: kleine vensters in de lage langsgevels; voormalige doopkapel: venster in de halfronde sluiting.
for(const u of [-10.4,-7.6])cuts.push(nicheR([u,-5.5],S,1.0,1.1,2.8),nicheR([u,9.38],N,1.0,1.1,2.8));
cuts.push(nicheR([-11.38,10.87],N,.9,1.0,2.4));
// Noordarm: rond venster in de topgevel (foto); zuidarm: rond venster en twee vensters (geschat, geen foto van de zuidzijde).
cuts.push(oculus([3.5,14.4],N,.65,10.0),oculus([3.5,-10.51],S,.65,10.0),niche([1.6,-10.51],S,1.0,3.2,6.6),niche([5.4,-10.51],S,1.0,3.2,6.6));
// Absis: een venster per zijde onder de goot (foto); afgeschuinde zuidoostgevel van de viering: een venster.
for(let k=1;k<6;k++){const p=apsePoly[k],q=apsePoly[k+1],n=unit([q[1]-p[1],-(q[0]-p[0])]);cuts.push(niche([(p[0]+q[0])/2,(p[1]+q[1])/2],n,.9,3.2,5.4))}
{const se=drumPoly.map(([u,v])=>[u,v,D*(u-UC)-D*(v-VC)]).filter(p=>Math.abs(p[2]-9.3)<.01);if(se.length===2){const m=[(se[0][0]+se[1][0])/2,(se[0][1]+se[1][1])/2];cuts.push(niche(m,[D,-D],1.2,2.4,5.6))}}
// Sacristie en entree/keuken: vensters (plattegrond, foto's).
for(const v of [12.6,15.6])cuts.push(nicheR([13.43,v],E,1.0,1.0,2.6));
cuts.push(nicheR([13.41,9.7],E,1.0,1.0,2.6));
for(const u of [3.0,6.0])cuts.push(nicheR([u,19.8],N,1.0,1.0,2.6));
// Toren: per gevel drie velden tussen lisenen (hoeken 0,7 m, tussenlisenen 0,5 m), 0,25 m terug; in de bovenste zone galmgaten
// in de zijvelden en de wijzerplaat met venster in het middenveld (spitse nissen van 1,0 m); twee vensters in het middenveld en
// een deur onderin de noord- en westgevel (foto's). Velden lopen tot onder het fries; aan de zuidzijde boven het dak van de noordarm,
// aan de oostzijde boven het dak van de entree en (middenveld) boven de traptoren.
const PT=nap(34.0),BL0=nap(29.6),BL1=nap(33.4);
const towerFace=(p0,p1,n,starts,windows,door)=>{const L=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]),t=unit([p1[0]-p0[0],p1[1]-p0[1]]),pw=(L-1.4-1.0)/3;
  for(let k=0;k<3;k++){const s=.7+k*(pw+.5)+pw/2,c=[p0[0]+t[0]*s,p0[1]+t[1]*s];
    cuts.push(nicheR(c,n,pw,starts[k],PT,.25),niche([c[0]-n[0]*.25,c[1]-n[1]*.25],n,1.0,BL0,BL1,.25));
    if(k===1){for(const z of windows)cuts.push(niche([c[0]-n[0]*.25,c[1]-n[1]*.25],n,.9,z,z+1.9,.25));if(door)cuts.push(niche(c,n,1.4,0,2.9,.45))}}};
towerFace([T1[0],T0[1]],[T0[0],T0[1]],S,[11.6,11.6,11.6],[13.0],false);
towerFace([T0[0],T0[1]],[T0[0],T1[1]],W_,[5.5,5.5,5.5],[8.6,13.6],true);
towerFace([T0[0],T1[1]],[T1[0],T1[1]],N,[5.5,5.5,5.5],[8.6,13.6],true);
towerFace([T1[0],T1[1]],[T1[0],T0[1]],E,[8.6,20.8,8.6],[],false);
solid=solid.subtract(union(cuts));
solid=solid.translate([-UC,-VC,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,7..1 m buiten de gevels (westgevel, zuidgevel van de westarm, zuidarm, zuidoost, absis, sacristie, entree,
// doopkapel en voormalige doopkapel); niet bij de gang naar de pastorie. AHN-DTM op deze punten 9,4..9,9.
const gp=[[-15.7,1.8],[-12.8,-6.3],[-8,-6.3],[-5,-8],[7,-11.3],[10.5,-5.3],[18.6,1.9],[14.3,12],[11,18.3],[4,20.6],[-7.7,11.5],[-11.4,11.7]].map(([u,v])=>[+(u-UC).toFixed(2),+(v-VC).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Johannes de Doperkerk Balgoij',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0296100000001325'],description:'Rooms-katholieke kruiskerk van J. van der Valk (1912-1914) op een centraliserende plattegrond: vier armen met zadeldaken van 49° rond een achthoekige viering met schuine dakvlakken en een glazen lantaarn, koor met lagere vijfzijdige absis op het oosten, voorhuis met groot venster en penanten op het westen, voormalige doopkapel met halfronde sluiting, doopkapel, sacristie, entree/keuken en gang naar de pastorie, en ten noorden een vierkante toren met lisenen, galmgaten, kroonlijst op een kraag, tentdak en ronde traptoren; oorsprong op het hart van de viering, X-as langs de nok van west- en oostarm naar het oosten (10,33° linksom van RD-oost).',realWorld:{groundNapM:NAP,armRidgeNapM:23.1,westArmEaveNapM:14.45,choirRidgeNapM:23.0,choirEaveNapM:18.3,roofPitchDeg:49.2,crossingApexNapM:24.35,crossingPitchDeg:38.7,lanternTopNapM:27.7,apseRidgeNapM:20.5,apseEaveNapM:15.85,frontRidgeNapM:21.1,towerCorniceNapM:35.0,towerTopNapM:40.6,stairTurretTopNapM:29.9,towerPlanM:[6.59,6.42],planM:[32.6,41.4],built:[1912,1914]},sources:['https://www.dbnl.org/tekst/sten009monu05_01/sten009monu05_01_0024.php','https://detwaalfapostelen.nl/wp-content/uploads/2022/12/Paspoort-Johannes-de-Doper-kerk-Balgoij-221110.pdf','https://commons.wikimedia.org/wiki/Category:Sint-Johannes_de_Doperkerk,_Balgoij','https://www.openstreetmap.org/way/294364902','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0296100000001325','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
