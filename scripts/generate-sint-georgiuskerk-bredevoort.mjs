import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Georgiuskerk in Bredevoort (gemeente Aalten), rooms-katholieke kerk van A. Tepe (ontwerp 1874, gebouwd 1875-1876,
// gemeentelijk monument) op de voormalige courtine tussen twee bastions. Neogotische kruiskerk van baksteen: een eenbeukig
// schip van drie traveeën en een koor met driezijdige sluiting onder één doorlopend zadeldak, een dwarsschip met even hoge nok
// en topgevels met schouderstukken en een pinakel, een lage sacristie onder een zadeldak met schild tegen de zuidkant van het
// koor, en aan de noordoostkant de voortoren met hoeksteunberen, een klokkenverdieping, een kraag en een achtkante naaldspits
// met een uitgebogen voet (Wikipedia, RCE-foto's, Commons-foto's 2004-2018, AHN, 3D BAG, BAG). De lage aanbouw van 2013 tegen
// de noordwestkant (BAG-pand 0197100000046358) is een eigen pand, maar de PDOK-reconstructie heeft in de hoek van koor en
// dwarsschip punten van de kerkgoot meegenomen (een pijler tot circa NAP +37,9, terwijl het dak in het AHN op +31,3 ligt); hij
// staat daarom in replacesBuildings en is hier als plat blok op de AHN-hoogte meegenomen.
// Gebouwstelsel: u langs de nok van het koor naar de toren (50,6 graden boven oost in RD: BAG-gevels 50,1-50,7 graden, de
// nokrichting van het schip in de 3D BAG 50,3-50,8), v 90 graden linksom (noordwest); (u, v) = (0, 0) op de zuidhoek van de
// sacristie, RD 239483,99 / 439980,38. De oorsprong van het model ligt op (u, v) = (14, 8,06) in het schip. Alle hoogtes in
// NAP; het maaiveld rond de kerk ligt op NAP +27,8 tot 28,2 (AHN dtm_05m), het model staat op NAP +28,0.
const slug='sint-georgiuskerk-bredevoort',deg=50.6,rad=deg*Math.PI/180,G0=28.0,B=G0-1.0,U0=14,V0=8.06;
const C0=[239483.99,439980.38],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top)=>trim(prism(poly,B,top),planes);
// Dakvlak dat op de lijn door p0 de hoogte z0 heeft en met helling k stijgt tegen de buitennormaal n in.
const edgePlane=(p0,n,k,z0)=>{const l=Math.hypot(n[0],n[1]),a=n[0]/l,b=n[1]/l;return [-k*a,-k*b,z0+k*(a*p0[0]+b*p0[1])]};
// Regelmatige achthoek met apothema a rond (cu, cv) op hoogte z, zijden evenwijdig aan de u- en v-as.
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(t),cv+r*Math.sin(t),z]});
const sq=(cu,cv,h,z)=>[[cu-h,cv-h,z],[cu+h,cv-h,z],[cu+h,cv+h,z],[cu-h,cv+h,z]];
// Buitennormaal van een muurstuk p→q; de sluiting loopt van zuidoost naar noordwest om het zuidwesteinde, dus links.
const facetNormal=(p,q)=>[-(q[1]-p[1]),q[0]-p[0]];
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];

// Schip en koor (BAG: muren v = 4,02 en 12,1 voor het schip, 4,08 en 11,97 voor het koor): één zadeldak met helling 1,22
// (50,7 graden; 3D BAG 50,4-50,8) en de nok op v = 8,06 en NAP +41,9 (AHN 41,7-42,0 over de hele lengte; 3D BAG 41,97), goten
// op NAP +37,0 (3D BAG 36,5-36,9). Schip en koor lopen tot de nok van het dwarsschip door (kruising met kilgoten), het schip
// tot de voorgevel op u = 24,85; aan de noordkant naast de toren loopt het dak door tot u = 27,16 (BAG; AHN 37-39 op
// v = 11-12). Koor met driezijdige sluiting (BAG-hoekpunten
// (3,35, 4,08), (0,93, 6,6), (0,93, 9,64), (3,38, 11,97)); de schilden hebben de helling en de goot van het schip, zodat de
// nok bij u = 5 eindigt (3D BAG 4,6; AHN 39,2 op u = 1-2 en 41,6 op u = 4).
const XR0=9.445,RV=8.06,RZ=41.9,K=1.22,NS=4.02,NN=12.1,CS0=4.08,CN0=11.97,FE=24.85,TE=28.04;
const roofZ=v=>RZ-K*Math.abs(v-RV);
const ridgePlanes=[[0,K,RZ-K*RV],[0,-K,RZ+K*RV]];
const nave=roofed(rect(XR0-.5,NS,FE,NN),ridgePlanes,RZ+1);
const northBay=roofed(rect(FE-.3,10.4,27.16,NN),ridgePlanes,RZ+1);
const apse=[[3.35,CS0],[.93,6.6],[.93,9.64],[3.38,CN0]];
const apsePlanes=apse.slice(0,-1).map((p,i)=>edgePlane(p,facetNormal(p,apse[i+1]),K,roofZ(CS0)));
const choir=roofed([[XR0,CS0],...apse,[XR0,CN0]],[...ridgePlanes,...apsePlanes],RZ+1);

// Dwarsschip (BAG u = 6,47 tot 12,42, v = 0,45 tot 15,55): zadeldak met helling 1,70 (59,5 graden; 3D BAG 59,0-60,1) en de
// nok op u = 9,445 en NAP +42,0 (AHN 41,9-42,0; 3D BAG 42,04), goten op NAP +36,94. De kopgevels (foto's vanuit het zuiden
// en noordwesten, RCE 1965) staan 0,45 m boven het dak, met een schouderstuk op beide hoeken en een pinakel op de top.
const XU0=6.47,XU1=12.42,XV0=.45,XV1=15.55,XR=(XU0+XU1)/2,XZ=42.0,XK=1.70;
const xPlanes=[[XK,0,XZ-XK*XR],[-XK,0,XZ+XK*XR]];
const transept=roofed(rect(XU0,XV0,XU1,XV1),xPlanes,XZ+1);
const xEave=+(XZ-XK*(XU1-XU0)/2).toFixed(2);
const gableWall=(u0,u1,v0,v1,planes)=>trim(prism(rect(u0,v0,u1,v1),B,50),planes.map(([a,b,c])=>[a,b,c+.45]));
const transeptGables=union([
  gableWall(XU0,XU1,XV0,XV0+.9,xPlanes),gableWall(XU0,XU1,XV1-.9,XV1,xPlanes),
  ...[XV0,XV1-.9].flatMap(v=>[prism(rect(XU0,v,XU0+1.0,v+.9),B,xEave+1.5),prism(rect(XU1-1.0,v,XU1,v+.9),B,xEave+1.5),
    prism(rect(XR-.45,v,XR+.45,v+.9),XZ-1,XZ+1.5)])]);
// Voorgevel van het schip naast de toren: topgevel 0,45 m boven het dak met schouderstukken op de hoeken.
const frontGable=union([gableWall(FE-.9,FE,NS,NN,ridgePlanes),prism(rect(FE-.9,NS,FE,NS+1.0),B,roofZ(NS)+1.5),
  prism(rect(27.16-.9,NN-1.0,27.16,NN),B,roofZ(NN)+1.5)]);

// Sacristie (BAG u = -0,09 tot 5,46, v = 0 tot 4,23, met een schuine hoek naar het dwarsschip): zadeldak met helling 1,11
// (48 graden; 3D BAG 48,1 en 49,1) en de nok op v = 2,1 en NAP +33,8 (3D BAG 33,77-33,81), goten op +31,5; aan de
// achterkant een schild (AHN 32,1-32,7 op u = 0-1, foto RCE 20041787).
const SZ=33.8,SK=1.11,SV=2.1,SE0=SZ-SK*SV;
const sacristy=roofed([[-.05,0],[5.46,0],[6.6,.45],[6.6,CS0+.25],[-.05,CS0+.25]],[[0,SK,SZ-SK*SV],[0,-SK,SZ+SK*SV],edgePlane([-.05,0],W,SK,SE0)],SZ+1);

// Aanbouw van 2013 (BAG-pand 0197100000046358, om de noordwestkop van het dwarsschip heen): plat dak op NAP +31,35 (AHN-mediaan
// binnen de contour 31,33, kwartielen 31,26-31,45). De randen tegen de kerk liggen 0,1 m in de kerkmuren en de hoek bij de
// noordelijke koorsteunbeer is 0,45 m doorgetrokken, zodat er geen spleet of schacht overblijft.
const annexZ=31.35;
const annex=prism([[-4.93,18.89],[-4.88,12.63],[3.6,12.55],[3.6,11.87],[6.57,11.88],[6.57,15.45],[12.32,15.46],[12.32,11.97],[16.95,11.99],
  [17.01,19.62],[4.11,19.73],[4.11,19.81],[-4.94,19.89]],B,annexZ);

// Toren (BAG: voorgevel u = 28,04 van v = 6,15 tot 10,69; AHN-omhullende boven +42: u 24,2-27,75, v 6,5-10,05, top op
// u = 26,1, v = 8,2): 4,5 m in het vierkant rond (25,8, 8,3). Geledingen uit de foto vanuit het zuidoosten (geschaald op goot
// en nok van het schip): onderbouw met deur en groot venster tot NAP +41,4, klokkenverdieping 0,1 m ingesprongen tot de kraag
// op +46,4, een uitgebogen voet tot +48,0 en een achtkante naald tot NAP +62,0 (AHN-top 61,0; foto 62,1 zonder kruis).
// Naald: apothema 1,45 op +48,0 (AHN 2,6 m breed op +48; foto 3,5 m op +47,5 en 1,9 m op +54).
const TU=25.8,TV=8.3,TH=2.25,TB=2.15,TG=46.4,TK=2.4,TS=48.0,TT=62.0,TA=1.45,TU0=TU-TH;
const tower=union([
  prism(rect(TU0,TV-TH,TE,TV+TH),B,41.4),
  prism(rect(TU-TB,TV-TB,TU+TB,TV+TB),41.0,TG),
  hull([...sq(TU,TV,TB,TG-.01),...sq(TU,TV,TK,TG+.26)]),
  hull([...sq(TU,TV,TK,TG+.25),...oct(TU,TV,TA,TS)]),
  hull([...oct(TU,TV,TA,TS-.01),[TU,TV,TT]])]);

// Dakkapellen op het schip (foto's vanuit het zuiden en zuidoosten): één per dakvlak bij het dwarsschip, 1,2 m breed, voorkant
// 1,0 m boven het dak, zadeldakje van 45 graden haaks op de goot.
const dormer=(cu,cv,n,w,hf,len=2.4)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],zf=roofZ(cv),p=[];
  for(const d of [.0,-len])for(const [s,z] of [[-w/2,zf-2],[w/2,zf-2],[w/2,zf+hf],[0,zf+hf+w/2],[-w/2,zf+hf]])p.push([cu+t[0]*s+a[0]*d,cv+t[1]*s+a[1]*d,z]);return hull(p)};
const dormers=union([dormer(15.2,5.3,S,1.2,1.0),dormer(15.2,10.82,N,1.2,1.0)]);

// Steunberen (foto's: met een afzaat en een schuine kap onder de goot), 0,9 m breed: aan het schip op de traveegrenzen
// u = 16,45 en 20,6 (zuid; noord alleen 20,6, de rest zit achter de aanbouw van 2013), schuin op de hoeken van de voorgevel,
// op de hoeken van het dwarsschip en de sluiting van het koor, en twee haakse beren op elke voorhoek van de toren tot onder
// de klokkenverdieping.
const buttress=(u,v,n,w=.9,d0=.7,d1=.4,zs=33.5,zt=36.2)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [o,z] of [[-.3,B],[d0,B],[d0,zs],[d1,zt-d1],[-.3,zt+.3]])p.push([u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,z]);return hull(p)};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const vertexNormal=i=>{const p=apse[i],nIn=i>0?unit(facetNormal(apse[i-1],p)):[0,-1],nOut=i<apse.length-1?unit(facetNormal(p,apse[i+1])):[0,1];return [nIn[0]+nOut[0],nIn[1]+nOut[1]]};
const buttresses=union([
  ...[16.45,20.6].map(u=>buttress(u,NS,S)),buttress(20.6,NN,N),buttress(FE,NS,[1,-1]),buttress(27.16,NN,[1,1]),
  buttress(XU0,XV0,[-1,-1]),buttress(XU1,XV0,[1,-1]),buttress(XU0,XV1,[-1,1]),buttress(XU1,XV1,[1,1]),
  ...apse.map((p,i)=>buttress(p[0],p[1],vertexNormal(i),.9,.7,.4,33.5,36.4)),
  buttress(TE,TV-TH+.45,E,.9,.7,.35,35.0,39.6),buttress(TE-.45,TV-TH,S,.9,.7,.35,35.0,39.6),
  buttress(TE,TV+TH-.45,E,.9,.7,.35,35.0,39.6),buttress(TE-.45,TV+TH,N,.9,.7,.35,35.0,39.6)]);

// Vensters, galmgaten en deuren als blinde nissen van 0,35 m. Het profiel (s, z) op het gevelvlak wordt aan de achterkant
// evenveel verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
// c = [u, v] op het gevelvlak, n = buitenwaartse normaal.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const niche=([u,v],n,prof,depth=.35)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[.1,.1],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
const cuts=[];
// Schip: per travee een hoog spitsboogvenster (foto's vanuit het zuiden: drie traveeën); aan de noordkant alleen boven en
// naast de aanbouw van 2013.
for(const u of [14.3,18.5,22.7])cuts.push(niche([u,NS],S,pointed(1.3,30.4,35.8)));
cuts.push(niche([22.7,NN],N,pointed(1.3,30.4,35.8)),niche([18.5,NN],N,pointed(1.3,31.8,35.8)));
// Dwarsschip: een groot venster met maaswerk in elke kopgevel en een smal venster in de top (foto's vanuit het zuiden en
// noordwesten); de noordwestgevel boven het dak van de aanbouw.
cuts.push(niche([XR,XV0],S,pointed(2.6,30.4,36.6)),niche([XR,XV0],S,pointed(.9,38.0,40.2)));
cuts.push(niche([XR,XV1],N,pointed(2.6,31.8,36.6)),niche([XR,XV1],N,pointed(.9,38.0,40.2)));
cuts.push(niche([XU0,2.3],W,pointed(1.0,34.1,36.4)),niche([XU1,2.3],E,pointed(1.2,30.4,35.8)));
// Koor: een venster in elk vlak van de sluiting (foto RCE 20041787) en in de noordmuur boven de aanbouw.
apse.slice(0,-1).forEach((p,i)=>{const q=apse[i+1];cuts.push(niche([(p[0]+q[0])/2,(p[1]+q[1])/2],facetNormal(p,q),pointed(1.2,31.2,35.8)))});
cuts.push(niche([5.0,CN0],N,pointed(1.2,31.8,35.8)));
// Sacristie: twee vensters in de zuidoostgevel en een in de achtergevel.
for(const u of [1.4,3.9])cuts.push(niche([u,0],S,pointed(1.0,28.7,30.9)));
cuts.push(niche([-.05,2.1],W,pointed(1.0,28.7,30.9)));
// Toren: deur en groot venster in de voorgevel, een paar smalle spitsboognissen op de tweede geleding en twee galmgaten per
// zijde in de klokkenverdieping (foto's vanuit het noordoosten).
cuts.push(niche([TE,TV],E,pointed(1.8,G0+.2,31.8),.6),niche([TE,TV],E,pointed(2.0,32.6,37.6)));
for(const s of [-.65,.65]){
  cuts.push(niche([TE,TV+s],E,pointed(.9,38.3,40.6)),niche([TU+s,TV-TH],S,pointed(.9,38.3,40.6)),niche([TU+s,TV+TH],N,pointed(.9,38.3,40.6)));
  cuts.push(niche([TU+TB,TV+s],E,pointed(.9,41.8,44.0)),niche([TU+s,TV-TB],S,pointed(.9,41.8,44.0)),niche([TU+s,TV+TB],N,pointed(.9,41.8,44.0)),niche([TU-TB,TV+s],W,pointed(.9,41.8,44.0)));}

const solid=union([nave,northBay,choir,transept,transeptGables,frontGable,sacristy,annex,tower,dormers,buttresses])
  .subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-1,0 m buiten de gevels (modelcoördinaten): voor de toren en de schouders van de voorgevel, langs de
// zuidoostgevel van schip, dwarsschip en sacristie, achter de sacristie en de koorsluiting, en langs de noordwestgevel van
// het schip naast de aanbouw van 2013.
const gp=[[29.2,7.2],[29.2,9.4],[25.6,3.2],[27.9,11.5],[18.5,3.1],[22.7,3.1],[8.2,-.5],[11.0,-.5],[2.5,-.9],[-.9,2.1],[-.4,8.1],[22.7,12.9]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Georgiuskerk Bredevoort',origin:O,xAxis:axis,groundOffsetMetres:-.5,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0197100000018793','NL.IMBAG.Pand.0197100000046358'],
  description:'Rooms-katholieke Sint-Georgiuskerk (A. Tepe, 1875-1876) in Bredevoort: neogotische kruiskerk met eenbeukig schip en koor met driezijdige sluiting onder één zadeldak van 51 graden, dwarsschip met even hoge nok en topgevels met schouderstukken en pinakel, dakkapellen, steunberen en spitsboogvensters als nissen, een lage sacristie met zadeldak en schild tegen het koor, en de voortoren met hoeksteunberen, klokkenverdieping, kraag en achtkante naaldspits, met de aanbouw van 2013 aan de noordwestkant als plat blok (de PDOK-reconstructie ervan nam punten van de kerkgoot mee); X langs de nok van het koor naar de toren (noordoost), Y naar het noordwesten, oorsprong in het schip op het maaiveld (NAP +28,0).',
  realWorld:{groundNapM:G0,ridgeNapM:RZ,eavesNapM:+roofZ(NS).toFixed(2),roofPitchDeg:50.7,transeptRidgeNapM:XZ,transeptEavesNapM:xEave,transeptPitchDeg:59.5,sacristyRidgeNapM:SZ,annexRoofNapM:annexZ,sacristyEavesNapM:+SE0.toFixed(2),towerEavesNapM:TG,spireSetNapM:TS,spireTopNapM:TT,towerM:[TH*2,TH*2],churchM:[+(TE-.93).toFixed(2),+(XV1-XV0).toFixed(2)],built:'1875-1876',architect:'A. Tepe'},
  sources:['https://nl.wikipedia.org/wiki/Sint-Georgiuskerk_(Bredevoort)','https://www.wikidata.org/wiki/Q1997658','https://commons.wikimedia.org/wiki/Category:Sint-Georgiuskerk,_Bredevoort','https://commons.wikimedia.org/wiki/File:Exterieur_-_Bredevoort_-_20041786_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_-_Bredevoort_-_20041787_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Bredevoort_(NL),_Sint-Georgius-Kerk_--_2018_--_1792.jpg','https://commons.wikimedia.org/wiki/File:Bredevoort_Gregrorius_kerk.jpg','https://www.openstreetmap.org/way/44134811','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0197100000018793','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
