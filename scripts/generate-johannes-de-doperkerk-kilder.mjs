import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Johannes de Doperkerk in Kilder (gemeente Montferland), rooms-katholieke parochiekerk uit 1886 (BAG-bouwjaar). Neogotische
// pseudobasiliek in baksteen: schip en zijbeuken onder één gebroken zadeldak (steil boven het schip, flauw boven de zijbeuken),
// een driezijdig gesloten koor, zijbeuken met afgeschuinde oosteinden, een sacristie met tentdak tegen de zuidbeuk, een lage
// portaalaanbouw aan de noordkant en een westtoren met hoeksteunberen, een achtkante traptoren aan de zuidkant en een
// ingesnoerde naaldspits (laag tentdak waar een achtkante naald uit oprijst; foto's Commons). De kerk is één BAG-pand
// (1955100000022561, status 'Verbouwing pand': in verbouwing tot woningen); de pastorie ten zuiden is een eigen pand en blijft PDOK.
// Gebouwstelsel: u langs de nok naar het noordoosten (40,5 graden linksom van RD-oost: BAG-langsgevels 40,1 tot 41,5 graden,
// AHN-dakvlakken hebben geen u-component), v 90 graden linksom (noordwest); (u, v) = (0, 0) op RD 213124,4 / 439097,8, dat is ook
// de oorsprong van het model. Hoogtes in NAP. Maaiveld (AHN dtm_05m): NAP +15,8 tot +16,2 rondom; het model staat op NAP +16,0
// en de voet loopt door tot NAP +15,6.
const slug='johannes-de-doperkerk-kilder',deg=40.5,rad=deg*Math.PI/180,G0=16.0,B=15.6;
const O=[213124.4,439097.8],axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
// Vlak door de gootlijn p→q op hoogte z dat met helling k naar links (binnen, bij een linksom doorlopen veelhoek) oploopt.
const eave=([pu,pv],[qu,qv],z,k)=>{const [du,dv]=unit([qu-pu,qv-pv]),n=[-dv,du];return [k*n[0],k*n[1],z-k*(n[0]*pu+n[1]*pv)]};
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0];

// Dak van schip en zijbeuken (AHN-vlakken over u -12 tot 11, rms 0,05-0,12 m): schip 58,6 graden (helling 1,636 aan beide kanten)
// met de nok op v = 1,2 en NAP +32,13; zijbeuken 32 graden (0,627) met hun snijlijn op NAP +28,0 boven de as. De knik ligt op
// v = -2,89 en 5,29 (NAP +25,43). Aan de noordkant ligt het schipdak op een goot van 0,8 m breed op NAP +26,3 die 1 m boven het
// zijbeukdak uitsteekt (AHN-profiel); aan de zuidkant gaat het dak zonder trede over.
const RV=1.2,RZ=32.13,NK=1.636,AZ=28.0,AK=.627;
const naveS=[0,NK,RZ-NK*RV],naveN=[0,-NK,RZ+NK*RV],aisleS=[0,AK,AZ-AK*RV],aisleN=[0,-AK,AZ+AK*RV];
const W0=-14.5,SV=-6.2,NV=9.0,SE=AZ-AK*(RV-SV),NE=AZ-AK*(NV-RV);
// Zijbeuken (BAG): zuid v -6,2, noord v 9,0, westgevels op u -14,5 met een lessenaarsgevel naast de toren. Oosteinden afgeschuind:
// zuid (13,28 -6,2) → (14,79 -4,67) → (14,79 -2,6), noord (14,5 5,5) → (14,5 7,6) → (12,9 9,0); daarboven een schild met de helling
// van het zijbeukdak (3D BAG: 0,665 en 0,722).
const SA=[[W0,SV],[13.28,SV],[14.79,-4.67],[14.79,-2.6],[13.39,-1.94],[W0,-1.94]];
const NA=[[W0,4.6],[13.11,4.6],[13.11,5.01],[14.5,5.5],[14.5,7.6],[12.9,NV],[W0,NV]];
const southAisle=trim(prism(SA,B,34),[aisleS,eave(SA[1],SA[2],SE,AK),eave(SA[2],SA[3],SE,AK)]);
const northAisle=trim(prism(NA,B,34),[aisleN,eave(NA[3],NA[4],NE,AK),eave(NA[4],NA[5],NE,AK)]);
// Schip en koor: het koor is smaller dan het schip (BAG: 6,95 m tegen 8,2 m) en driezijdig gesloten met een oostwand van 3,6 m
// op u = 15,97 (BAG). Koormuren tot NAP +26,0, koordak 58 graden (AHN-oostvlak: 1,572), dat in de nok van het schip doorloopt.
const AP=[[13.39,-1.94],[15.97,-0.36],[15.97,3.25],[13.11,5.01]],CE=26.0,CK=1.6;
const naveP=[[W0,-2.89],[12.3,-2.89],...AP,[12.3,5.35],[W0,5.35]];
const nave=trim(prism(naveP,B,40),[naveS,naveN,eave(AP[0],AP[1],CE,CK),eave(AP[1],AP[2],CE,CK),eave(AP[2],AP[3],CE,CK)]);
const ledge=prism(rect(W0,4.6,12.3,5.35),B,26.3);
// Dakkapellen: twee per kant op het schipdak (AHN-pieken tot NAP +28,7 op u -5,9 en 4,6; luchtfoto), 1,1 m breed met een
// zadeldakje van 55 graden haaks op de nok.
const dormer=(u,vf,dir)=>trim(prism(rect(u-.55,Math.min(vf,vf+2*dir),u+.55,Math.max(vf,vf+2*dir)),25.4,30),[[1.45,0,28.7-1.45*u],[-1.45,0,28.7+1.45*u]]);
const dormers=union([-5.9,4.6].flatMap(u=>[dormer(u,-2.35,1),dormer(u,4.75,-1)]));

// Steunberen (BAG-voetafdruk 0,8 m breed, 0,85-0,95 m diep): langs de zijbeuken op de travéegrenzen, diagonaal op de hoeken van
// zijbeuken en sacristie en op de hoeken van het koor. Ze verjongen tot 0,5 m op z1 en lopen dan onder 45 graden tegen de muur.
const buttress=(u,v,n,z1,d0=.9,w=.8)=>{const [a,b]=unit(n),t=[-b,a],p=[];
  for(const [d,z] of [[d0,B],[.5,z1],[.02,z1+.48]])for(const s of [-w/2,w/2])for(const e of [-.3,d])p.push([u+s*t[0]+e*a,v+s*t[1]+e*b,z]);
  return hull(p)};
const buttresses=union([
  ...[-8.44,-3.14,2.08].map(u=>buttress(u,SV,S,21.6)),
  ...[-8.35,-3.2,2.03,7.37,12.58].map(u=>buttress(u,NV,N,21.4)),
  buttress(W0,SV,[-1,-1],21.4,.85),buttress(W0,NV,[-1,1],21.2,.85),
  buttress(14.79,-4.67,[1,-.8],21.6),buttress(14.79,-2.75,[1,.5],21.6),buttress(14.5,7.6,[1,.8],21.4),buttress(14.5,5.55,[1,-.5],21.4),
  buttress(15.97,-0.36,[1,-.6],23.6),buttress(15.97,3.25,[1,.6],23.6),
  buttress(7.25,-12.45,[-1,-1],19.4,.8),buttress(12.97,-12.45,[1,-1],19.4,.8)]);

// Sacristie tegen de zuidbeuk (BAG u 7,25 tot 12,97, v -12,45 tot -7,2) met een tentdak: goten NAP +20,9 (3D BAG), top NAP +25,4
// boven het midden (AHN-vlakken). Een tussenlid van 1 m tot NAP +20,6 sluit aan op de zijbeuk; ten oosten een platte aanbouw
// (u 12,97 tot 14,84) tot NAP +18,45.
const SR=rect(7.25,-12.45,12.97,-7.2);
const sacristy=union([prism(SR,B,20.9),hull([...at(SR,20.89),[10.11,-9.83,25.4]]),prism(rect(6.9,-7.3,13.28,-6.1),B,20.6),prism(rect(12.9,-11.21,14.84,-7.95),B,18.45)]);
// Platte aanbouwen: portaal aan de noordbeuk (u 7,97 tot 12,02) tot NAP +18,65 en een bijgebouwtje tussen toren en pastorie
// (u -14,5 tot -12,1, v -8,36 tot -6,1) tot NAP +19,2 (3D BAG).
const annexes=union([prism(rect(7.97,8.9,12.02,10.89),B,18.65),prism(rect(-14.5,-8.36,-12.1,-6.1),B,19.2)]);

// Toren (BAG u -20,28 tot -14,5, v -1,94 tot 4,23): muren tot NAP +36,2 (AHN-goot rondom 36,0-36,5), een tentdak van 63 graden
// (helling 2,0; AHN 36,0 → 38,3 over 1 m) met 0,2 m overstek op een schuine kraag, en daaruit een achtkante naald (helling 7,5;
// AHN 47,6 op 0,75 m en 51,3 op 0,25 m van de as) tot NAP +53,0. De naald snijdt het tentdak in de V-vormige kepers die op de foto's
// te zien zijn (midden van elk vlak NAP +38,5, op de graten +39,7). Het kruis met de windhaan is weggelaten (dunner dan 0,9 m).
const TU0=-20.28,TU1=W0,TV0=-1.94,TV1=4.23,TC=[(TU0+TU1)/2,(TV0+TV1)/2],TE=36.2,TOP=53.0,SK=7.5;
const tr=(e)=>rect(TU0-e,TV0-e,TU1+e,TV1+e),TX=tr(.2);
const towerRoof=trim(prism(TX,TE-.1,48),[0,1,2,3].map(i=>eave(TX[i],TX[(i+1)%4],TE,2.0)));
const spire=hull([...at(circle(TC,(TOP-TE-.1)/SK/Math.cos(Math.PI/8),8,Math.PI/8),TE+.1),[TC[0],TC[1],TOP]]);
const tower=union([prism(tr(0),B,TE-.1),hull([...at(tr(0),TE-.35),...at(TX,TE-.1)]),towerRoof,spire]);
// Hoeksteunberen aan de westkant: per hoek twee, een naar voren (0,86 m) en een opzij (0,96 m), 0,8 m breed (BAG). Tot NAP +26,6
// (eerste waterlijst op de foto's) op volle diepte, daarboven als lisenen van 0,4 m tot onder de goot.
const towerButtress=(u,v,n,d0)=>{const [a,b]=unit(n),t=[-b,a],p=[],q=[];
  for(const s of [-.4,.4]){for(const [d,z] of [[d0,B],[d0,26.6],[.4,27.0+(d0-.4)]])for(const e of [-.3,d])p.push([u+s*t[0]+e*a,v+s*t[1]+e*b,z]);
    for(const [d,z] of [[.4,26.6],[.4,35.6],[.02,36.0]])for(const e of [-.3,d])q.push([u+s*t[0]+e*a,v+s*t[1]+e*b,z])}
  return union([hull(p),hull(q)])};
const towerButtresses=union([towerButtress(TU0,4.03,W,.86),towerButtress(-19.95,TV1,N,.96),towerButtress(TU0,-1.56,W,.86),towerButtress(-19.9,TV0,S,.69)]);
// Achtkante traptoren tegen de zuidkant van de toren (BAG: halve achthoek, apothema 1,35 m, middelpunt u -16,0, v -2,53), muren
// tot NAP +28,3 en een achtkant spitsje tot NAP +31,6 (3D BAG en AHN).
const ST=[-16.0,-2.53],SO=circle(ST,1.35/Math.cos(Math.PI/8),8,Math.PI/8),SO2=circle(ST,1.5/Math.cos(Math.PI/8),8,Math.PI/8);
const stair=union([prism(SO,B,28.15),hull([...at(SO,28.0),...at(SO2,28.15)]),hull([...at(SO2,28.15),[ST[0],ST[1],31.6]])]);

// Vensters en deuren als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel verlaagd als
// de nis diep is, zodat het plafond onder 45 graden de muur in loopt.
const lancet=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-1.25*r],[0,z1],[-r,z1-1.25*r]]};
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
const mid=([a,b],[c,d])=>[(a+c)/2,(b+d)/2],out=([a,b],[c,d])=>[d-b,a-c];
const cuts=[];
// Zijbeuken: per travee een spitsboogvenster van 1,4 m (NAP +18,3 tot +22,2); de oostelijke zuidtravee zit achter de sacristie,
// het noordvenster boven het portaal begint op NAP +19,0. In de westgevels van de zijbeuken en de oostwanden een venster van 1,1 m.
for(const u of [-11.35,-5.8,-0.56,4.7])cuts.push(niche([u,SV],S,lancet(1.4,18.3,22.2)),niche([u,NV],N,lancet(1.4,18.3,22.2)));
cuts.push(niche([10.0,NV],N,lancet(1.4,19.0,22.2)));
cuts.push(niche([W0,-4.4],W,lancet(1.1,18.0,21.6)),niche([W0,7.0],W,lancet(1.1,18.0,21.6)));
cuts.push(niche([14.79,-3.64],E,lancet(1.0,18.3,21.6)),niche([14.5,6.55],E,lancet(1.0,18.3,21.6)));
// Koor: in elk van de drie vlakken een spitsboogvenster van 1,2 m (NAP +18,5 tot +23,8).
for(let k=0;k<3;k++)cuts.push(niche(mid(AP[k],AP[k+1]),out(AP[k],AP[k+1]),lancet(1.2,18.5,23.8)));
// Sacristie: twee vensters in de zuidgevel.
for(const u of [8.9,11.3])cuts.push(niche([u,-12.45],S,lancet(1.0,17.3,19.9)));
// Toren, westgevel: spitsboogdeur (1,5 m), het grote maaswerkvenster (2,1 m, NAP +21,0 tot +25,2), twee lancetten in de tweede
// geleding en twee galmgaten van 1,0 m in de klokkenverdieping (NAP +31,3 tot +34,8). Op de noord- en zuidgevel ook de galmgaten,
// op de noordgevel ook de lancetten; de oostgevel staat achter het schipdak.
const tw=(v)=>[TU0,v],tn=(u)=>[u,TV1],ts=(u)=>[u,TV0];
cuts.push(niche(tw(TC[1]),W,lancet(1.5,G0,19.4),.45),niche(tw(TC[1]),W,lancet(2.1,21.0,25.2),.4));
for(const d of [-.95,.95])cuts.push(niche(tw(TC[1]+d),W,lancet(.7,27.4,29.6),.3),niche(tn(TC[0]+d),N,lancet(.7,27.4,29.6),.3));
for(const d of [-1.0,1.0])cuts.push(niche(tw(TC[1]+d),W,lancet(1.0,31.3,34.8),.35),niche(tn(TC[0]+d),N,lancet(1.0,31.3,34.8),.35),niche(ts(TC[0]+d),S,lancet(1.0,31.3,34.8),.35));
// Traptoren: twee smalle vensters zijn kleiner dan 0,9 m en weggelaten; wel een deur in het zuidvlak.
cuts.push(niche([ST[0],ST[1]-1.35],S,lancet(.9,G0,18.6),.3));

const solid=union([southAisle,northAisle,nave,ledge,dormers,buttresses,sacristy,annexes,tower,towerButtresses,stair]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-1,0 m buiten de gevels (modelcoördinaten): langs beide zijbeuken tussen de steunberen, voor de toren, voor het
// koor en de oosteinden van de zijbeuken, en voor de sacristie.
const gp=[[-11.3,-7.0],[-5.8,-7.0],[-0.5,-7.0],[4.7,-7.0],[-11.3,9.8],[-5.8,9.8],[-0.5,9.8],[4.7,9.8],[-21.2,1.15],[16.9,1.45],[15.6,-4.0],[10.1,-13.3]];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Johannes de Doperkerk Kilder',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1955100000022561'],
  description:'Johannes de Doperkerk (RK, 1886) in Kilder: neogotische pseudobasiliek met schip en zijbeuken onder een gebroken zadeldak met vier dakkapellen, driezijdig gesloten koor, afgeschuinde oosteinden van de zijbeuken, steunberen en spitsboogvensters als nissen, sacristie met tentdak en twee platte aanbouwen; westtoren met hoeksteunberen, achtkante traptoren en een ingesnoerde naaldspits (laag tentdak met achtkante naald); oorsprong midden in het schip, x-as langs de nok naar het noordoosten.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:RZ,roofBreakNapM:25.43,aisleEavesNapM:[+SE.toFixed(2),+NE.toFixed(2)],choirEavesNapM:CE,towerEavesNapM:TE,spireTopNapM:TOP,stairTurretTopNapM:31.6,sacristyTopNapM:25.4,hallM:[29.3,15.2],towerM:[5.8,6.2],naveRoofDeg:58.6,aisleRoofDeg:32},
  sources:['https://www.openstreetmap.org/way/277161743','https://commons.wikimedia.org/wiki/Category:Johannes_de_Doperkerk_(Kilder)','https://commons.wikimedia.org/wiki/File:Kilder,_de_Sint-Johannes_de_Doperkerk_IMG_4868_2020-04-19_16.27.jpg','https://commons.wikimedia.org/wiki/File:Kilder,_kerk_foto14_2011-03-02_15.25.jpg','https://commons.wikimedia.org/wiki/File:Hagelkruis_Kilder_150614_(12).JPG','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1955100000022561','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
