import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Edesche Concertzaal, de voormalige Gereformeerde Kerk (sinds 1939 Noorderkerk) aan de Amsterdamseweg 9 in Ede, gemeentelijk
// monument. Ontworpen in 1902 door de Edese architect A. Kool in eclectische stijl met neorenaissance- en rationalistische
// elementen; in gebruik genomen op 17 december 1903. Kool ontwierp "een kruiskerk met een bij de viering geplaatste toren met
// portalen en twee vergaderlokalen" (SKKN-beschrijving op Reliwiki): een noordarm met de voorgevel en het grote rondboogvenster
// aan de straat, twee dwarsarmen met schilden en een korte zuidarm, alle onder daken van circa 48 graden tot dezelfde nok; de
// toren staat in de oksel van de noordarm en de oostelijke dwarsarm, met een vierkante onderbouw, een achtkante klokkenverdieping
// met galmgaten en een witte kroonlijst en een achtkante leien spits met een geknikte voet en vier dakkapelletjes. Voor de toren
// het ingangsportaal ("GEREFORMEERDE KERK / GEBOUWD ANNO 1903") onder een eigen zadeldak. Aan de westkant de vergaderzalen uit de
// bouwtijd (een hoge zaal met zadeldak en een lagere vleugel met schild en dwarse topgevel), aan de zuidkant de platte aanbouw van
// de renovatie van 1977 met een lagere zuidelijke uitbouw onder een schilddak. Eén BAG-pand (0228100000006233) voor het geheel.
// Gebouwstelsel: u langs de nokken van de dwarsarm naar het oosten (-3,5 graden in RD: BAG-gevels -3,3 tot -3,8), v 90 graden
// linksom (noord, naar de Amsterdamseweg); (u, v) = (0, 0) op RD 174290 / 451190. De oorsprong van het model ligt op de viering
// (u, v) = (7,8, 4,5). Hoogtes in NAP; het maaiveld rond de kerk ligt op NAP +20,2 tot 20,45 (AHN dtm_05m; 3D BAG 20,15), het
// model staat op NAP +20,25. Dakvlakken en goten uit de 3D BAG (LoD2.2), gecontroleerd tegen het AHN-DSM.
const slug='edesche-concertzaal',deg=-3.5,rad=deg*Math.PI/180,G0=20.25,B=G0-.3,U0=7.8,V0=4.5;
const C0=[174290,451190],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top)=>trim(prism(poly,B,top),planes);
const facetNormal=(p,q)=>[q[1]-p[1],-(q[0]-p[0])];
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
// Convexe veelhoek (tegen de klok in) d meter naar buiten verschoven.
const offsetPoly=(poly,d)=>poly.map((p,i)=>{const a=poly[(i+poly.length-1)%poly.length],b=poly[(i+1)%poly.length];
  const n1=unit(facetNormal(a,p)),n2=unit(facetNormal(p,b)),m=[n1[0]+n2[0],n1[1]+n2[1]],k=d/(1+n1[0]*n2[0]+n1[1]*n2[1]);return [p[0]+m[0]*k,p[1]+m[1]*k]});
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
// Bouwdeel met dak en gootlijst: de muren tot onder de goot, daarboven een kraag die onder 50 graden 0,25 m uitkraagt; het
// dak loopt over de kraag door. Alleen voor convexe veelhoeken.
const roofedBody=(poly,planes,zE,top)=>{const off=offsetPoly(poly,.25);
  return trim(union([prism(poly,B,top),hull([...at(poly,zE-.7),...at(off,zE-.4),...at(off,top)])]),planes)};
// Zadeldak met de nok evenwijdig aan u (op v = r) of aan v (op u = r), helling k, nokhoogte Z.
const ridgeU=(r,Z,k1,k2=k1)=>[[0,k1,Z-k1*r],[0,-k2,Z+k2*r]];
const ridgeV=(r,Z,k1,k2=k1)=>[[k1,0,Z-k1*r],[-k2,0,Z+k2*r]];
// Schild: vlak dat op de muurlijn de goothoogte zE heeft en met helling k naar binnen stijgt.
const hipW=(u,zE,k)=>[k,0,zE-k*u],hipE=(u,zE,k)=>[-k,0,zE+k*u],hipS=(v,zE,k)=>[0,k,zE-k*v],hipN=(v,zE,k)=>[0,-k,zE+k*v];
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(t),cv+r*Math.sin(t),z]});
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0];

// Dwarsarm (BAG u = -1,9 tot 17,4, v = -0,35 tot 9,4): nok op v = 4,52 en NAP +33,7 (3D BAG 33,7-33,75, AHN 33,4-33,7), helling
// 1,14 (48,7 graden; 3D BAG 1,13-1,17), goten op NAP +28,17 (3D BAG 28,0-28,4). Schilden aan beide einden met helling 1,08
// (3D BAG 1,08), zodat de nok van u = 3,2 tot 12,3 loopt (3D BAG 3,0 tot 12,6).
const RZ=33.7,TS=-.35,TN=9.4,TV=(TS+TN)/2,TK=1.14,TW=-1.9,TE=17.4,TH=1.08;
const tEave=+(RZ-TK*(TN-TV)).toFixed(2);
const transept=roofedBody(rect(TW,TS,TE,TN),[...ridgeU(TV,RZ,TK),hipW(TW,tEave,TH),hipE(TE,tEave,TH)],tEave,RZ+1);
// Noordarm en korte zuidarm (BAG u = 2,9 tot 12,7, van de voorgevel op v = 14,5 tot v = -2,85): nok op u = 7,8 (AHN 7,6) en
// NAP +33,7, helling 1,12 (3D BAG 1,11-1,12), goten op NAP +28,2. Aan de straat een topgevel, aan de zuidkant een schild met
// helling 1,14 (3D BAG 1,14) dat tot v = 2,0 doorloopt.
const NWu=2.9,NEu=12.7,NU=(NWu+NEu)/2,NK=1.12,NS=-2.85,NF=14.5;
const nEave=+(RZ-NK*(NEu-NU)).toFixed(2);
const navePlanes=ridgeV(NU,RZ,NK);
const nave=roofedBody(rect(NWu,NS,NEu,NF),[...navePlanes,hipS(NS,nEave,1.14)],nEave,RZ+1);
// Voorgevel: de topgevel staat 0,8 m dik voor het dak en steekt met een afdekking 0,35 m boven de dakvlakken uit (foto's vanuit
// het noorden en noordoosten); de hoekpijler aan de westkant loopt tot 0,6 m boven de goot.
const frontGable=trim(prism(rect(NWu-.25,NF-.5,NEu+.25,NF+.3),B,RZ+1),navePlanes.map(([a,b,c])=>[a,b,c+.35]));
const frontPier=prism(rect(NWu-.3,NF-.2,NWu+.6,NF+.4),B,nEave+.6);

// Toren (vierkante onderbouw 3,7 m, BAG-oostgevel u = 15,7; hart uit de AHN-spits op u = 13,9, v = 11,2): onderbouw tot NAP
// +30,5 (2,3 m boven de goot, foto vanuit het noordoosten), versneden hoeken onder 50 graden naar een achtkant met apothema 1,85,
// achtkante klokkenverdieping tot NAP +35,85 met een kroonlijst die onder 45 graden 0,35 m uitkraagt, daarop een geknikte
// spitsvoet tot apothema 1,55 op NAP +37,05 en de achtkante naald tot NAP +45,4 (AHN-DSM 45,3 in het hart, 40-42 op 1 m en 36-38
// op 1,5 m uit het hart). Vier dakkapelletjes op de windrichtingen aan de voet van de naald.
const TU=13.9,TVc=11.2,TA=1.85,T1=30.5,TC=35.85,TT=45.4,CA=2.2,SA=2.15,NA=1.55,NZ=TC+1.2;
const tBase=rect(TU-TA,TVc-TA,TU+TA,TVc+TA);
const tower=union([
  prism(tBase,B,T1),
  hull([...at(tBase,T1-.01),...oct(TU,TVc,TA,T1+.9)]),
  hull([...oct(TU,TVc,TA,T1+.85),...oct(TU,TVc,TA,TC-.4)]),
  hull([...oct(TU,TVc,TA,TC-.4),...oct(TU,TVc,CA,TC-.05),...oct(TU,TVc,CA,TC+.15)]),
  hull([...oct(TU,TVc,SA,TC+.14),...oct(TU,TVc,NA,NZ)]),
  hull([...oct(TU,TVc,NA,NZ-.01),[TU,TVc,TT]]),
  ...[0,1,2,3].map(i=>{const t=i*Math.PI/2,c=Math.cos(t),s=Math.sin(t),p=(d,w,z)=>[TU+c*d-s*w,TVc+s*d+c*w,z],q=[];
    for(const d of [1.0,1.95]){for(const w of [-.45,.45])q.push(p(d,w,TC+.3),p(d,w,TC+1.6));q.push(p(d,0,TC+2.05))}return hull(q)})]);

// Ingangsportaal voor de toren (foto 'Noorderkerk Ede portaal'): 3,4 m breed, goten op 4,4 m en de top op 5,85 m boven het
// maaiveld, zadeldak met de nok haaks op de straat, de natuurstenen topgevel 0,25 m boven het dak.
const PW=12.2,PE=15.6,PU=(PW+PE)/2,PS=TVc+TA,PF=14.6,PZ=G0+5.85,PK=1.45/1.7;
const portalPlanes=ridgeV(PU,PZ,PK);
const portal=union([roofed(rect(PW,PS-.2,PE,PF),portalPlanes,PZ+1),
  trim(prism(rect(PW-.1,PF-.4,PE+.1,PF+.15),B,PZ+1),portalPlanes.map(([a,b,c])=>[a,b,c+.25]))]);

// Hal ten westen van de noordarm (BAG u = -0,4 tot 2,9, v = 9,4 tot 12,7): lessenaarsdak van de goot van de dwarsarm naar de
// straat, NAP +27,3 op v = 10,2 met helling 0,54 (3D BAG), met de zijdeur aan de straat.
const lobby=roofed(rect(-.4,TN-.3,NWu+.2,12.7),[[0,-.544,27.3+.544*10.2]],RZ);

// Westvleugel (BAG u = -9,9 tot -3,9/-4,6, v = 0,4 tot 12,7): zadeldak met de nok op u = -7,1 en NAP +26,9 (3D BAG 26,9; AHN
// 26,7-26,9), hellingen 0,98 en 0,96, een schild naar het zuiden met helling 1,03 en een topgevel aan de straat. Aan de westkant
// een dwarse topgevel (BAG u = -10,2, v = 4,3 tot 9,1) met de nok op v = 6,7 en helling 1,15 (3D BAG 1,11-1,18).
const WZ=26.9,WR=-7.1,WP=[...ridgeV(WR,WZ,.977,.955),hipS(.4,23.8,1.03)];
const wing=union([roofedBody(rect(-9.9,.4,-3.9,7.5),WP,24.0,WZ+1),roofedBody(rect(-9.9,7.4,-4.6,12.7),WP,24.0,WZ+1),
  roofed(rect(-10.2,4.3,-7.6,9.1),ridgeU(6.7,WZ,1.15),WZ+1)]);
// Platte tussenleden: tussen westvleugel en dwarsarm NAP +23,8 (3D BAG 23,8) en tussen westvleugel en zaal NAP +22,8.
const links=union([prism(rect(-3.95,-1.1,TW+.1,9.5),B,23.8),prism(rect(-9.85,-1.15,-3.9,.45),B,22.8)]);

// Zaal in het zuidwesten (BAG u = -15,2 tot -3,95, v = -13,5 tot -0,9): zadeldak met de nok op u = -9,8 en NAP +30,2 (3D BAG
// 30,2, AHN 29,9-30,1), hellingen 0,89 (3D BAG 0,886-0,896), topgevels naar noord en zuid. Aan de zuidkant een lager deel
// (BAG u = -13,2 tot -6,7, v = -15,2 tot -13,4) met de nok op u = -10,8 en NAP +26,5 en een plat deel op NAP +22,9.
const HZ=30.2,HR=-9.8;
const hall=roofedBody(rect(-15.2,-13.5,-3.95,-.9),ridgeV(HR,HZ,.89,.886),25.0,HZ+1);
const hallSouth=union([roofed(rect(-13.2,-15.2,-6.7,-13.3),ridgeV(-10.8,26.5,.9,.87),27),prism(rect(-6.75,-15.2,-4.0,-12.0),B,22.9)]);
// Platte aanbouw van 1977 (BAG u = -4,0 tot 13,6, v = -12,1 tot de dwarsarm) op NAP +23,8 (3D BAG en AHN 23,7-23,9), met daarop
// de zuidelijke uitbouw (BAG u = 2,35 tot 13,15, v = -7,9 tot de zuidarm): nok op u = 7,75 en NAP +27,7 (AHN 27,0-27,5 bij het
// schild), helling 0,72 (36 graden) en een schild naar het zuiden met helling 0,99.
const annex=union([prism(rect(-4.0,-12.1,13.6,TS+.1),B,23.8),
  roofed(rect(2.35,-7.9,13.15,NS+.3),[...ridgeV(7.75,27.7,.72),hipS(-7.9,23.81,.99)],28)]);

// Dakkapelletjes (luchtfoto): op het westelijke dakvlak van de noordarm en op beide schilden van de dwarsarm, 1,2 m breed,
// 1,0 m wand boven het dakvlak en een zadeldakje onder 45 graden.
const dormer=(u,v,n,zr)=>{const a=unit(n),t=[-a[1],a[0]],q=[];
  for(const s of [-.6,.6])for(const d of [0,-2.5])q.push([u+t[0]*s+a[0]*d,v+t[1]*s+a[1]*d,zr-1.4],[u+t[0]*s+a[0]*d,v+t[1]*s+a[1]*d,zr+1.0]);
  for(const d of [0,-2.5])q.push([u+a[0]*d,v+a[1]*d,zr+1.6]);return hull(q)};
const dormers=union([dormer(4.1,11.5,W,NK*(4.1-NU)+RZ),dormer(.3,TV,W,tEave+TH*(.3-TW)),dormer(15.0,TV,E,tEave+TH*(TE-15.0))]);

// Vensters, deuren en galmgaten als blinde nissen; het plafond loopt onder 45 graden de muur in, zodat de nis zonder steun print.
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=8;k++){const t=k*Math.PI/8;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const rectProf=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
const g=h=>G0+h,cuts=[];
// Voorgevel: het grote rondboogvenster met maaswerk (4,0 m breed, 4,8-10,4 m boven het maaiveld; foto vanuit het noorden).
cuts.push(niche([NU,NF+.3],N,round(4.0,g(4.8),g(10.4)),.4));
// Portaal: de rondboogdeur met het driedelige bovenlicht; toren: hoge rondboogvensters boven het portaal en aan de oostkant.
cuts.push(niche([PU,PF+.15],N,round(1.8,g(.35),g(4.1)),.4));
cuts.push(niche([TU,TVc+TA],N,round(1.1,g(6.3),g(9.2))),niche([TU+TA,TVc],E,round(1.2,g(5.8),g(9.2))));
// Galmgaten in elk vlak van de klokkenverdieping.
for(let k=0;k<8;k++){const t=k*Math.PI/4;cuts.push(niche([TU+TA*Math.cos(t),TVc+TA*Math.sin(t)],[Math.cos(t),Math.sin(t)],round(.75,TC-2.5,TC-1.0),.3))}
// Dwarsarm: gekoppelde hoge rondboogvensters in de oostgevel en de zuidgevel naast de aanbouw, en boven het platte tussenlid in
// de westgevel.
for(const v of [2.6,6.4])cuts.push(niche([TE,v],E,round(1.2,g(1.8),g(7.0))),niche([TW,v],W,round(1.2,g(4.1),g(7.0))));
cuts.push(niche([15.5,TS],S,round(1.2,g(1.8),g(7.0))));
// Hal: zijdeur aan de straat; westvleugel: vensters in de west- en noordgevel en in de dwarse topgevel.
cuts.push(niche([1.25,12.7],N,round(1.3,g(.35),g(3.0))));
for(const v of [2.4,10.8])cuts.push(niche([-9.9,v],W,round(1.0,g(.9),g(3.0))));
cuts.push(niche([-10.2,6.7],W,round(1.2,g(1.0),g(3.2))));
for(const u of [-8.5,-6.0])cuts.push(niche([u,12.7],N,round(1.0,g(.9),g(3.0))));
cuts.push(niche([-7.25,12.95],N,round(.9,g(4.0),g(5.3))));
// Zaal: rondboogvensters in de westgevel en de noordgevel, en een venster in de top van de noordelijke topgevel (boven de
// gootlijst ligt de gevel 0,25 m verder naar voren).
for(const v of [-11.5,-8.5,-5.5,-2.5])cuts.push(niche([-15.2,v],W,round(1.2,g(1.0),g(4.0))));
for(const u of [-13.3,-11.3])cuts.push(niche([u,-.9],N,round(1.2,g(1.0),g(3.8))));
cuts.push(niche([HR,-.65],N,round(1.2,g(5.0),g(7.2))));

const solid=union([transept,nave,frontGable,frontPier,tower,portal,lobby,wing,links,hall,hallSouth,annex,dormers])
  .subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,9 m buiten de gevels (modelcoördinaten): voor de voorgevel, langs de oostgevel van de dwarsarm, voor de
// platte aanbouw en de zaal, langs de westgevel van zaal en westvleugel en voor de noordgevel van de westvleugel.
const gp=[[5,15.5],[10,15.5],[18.1,2],[18.1,7],[8,-12.8],[0,-12.8],[-10,-15.9],[-15.9,-4],[-15.9,-8],[-10.7,2],[-10.7,11],[-7,13.4]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Edesche Concertzaal',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0228100000006233'],
  description:'Edesche Concertzaal, de voormalige Gereformeerde Kerk of Noorderkerk (A. Kool, 1903) aan de Amsterdamseweg 9 in Ede: kruiskerk met een noordarm met topgevel en groot rondboogvenster aan de straat, dwarsarmen met schilden en een korte zuidarm onder daken van 48 graden, de toren in de oksel met vierkante onderbouw, achtkante klokkenverdieping met galmgaten en kroonlijst en een achtkante spits met vier dakkapelletjes, het ingangsportaal ervoor, de vergaderzalen aan de westkant (zaal met zadeldak, vleugel met schild en dwarse topgevel) en de platte aanbouw van 1977 met de zuidelijke uitbouw; X langs de nok van de dwarsarm naar het oosten, Y naar het noorden, oorsprong op de viering op het maaiveld (NAP +20,25).',
  realWorld:{groundNapM:G0,ridgeNapM:RZ,transeptEavesNapM:tEave,naveEavesNapM:nEave,roofPitchDeg:48,towerBaseTopNapM:T1,belfryCorniceNapM:TC,spireTopNapM:TT,towerBaseM:2*TA,hallRidgeNapM:HZ,wingRidgeNapM:WZ,annexRoofNapM:23.8,crossLengthM:[+(TE-TW).toFixed(2),+(NF-NS).toFixed(2)],built:1903,architect:'A. Kool',renovated:'1977 (aanbouw), 2012-2013'},
  sources:['https://nl.wikipedia.org/wiki/Noorderkerk_(Ede)','https://reliwiki.nl/index.php/Ede,_Amsterdamseweg_9_-_Noorderkerk','https://www.wikidata.org/wiki/Q2202579','https://commons.wikimedia.org/wiki/Category:Noorderkerk_(Ede)','https://commons.wikimedia.org/wiki/File:Noorderkerk_Ede01.JPG','https://commons.wikimedia.org/wiki/File:Noorderkerk_Ede3.JPG','https://commons.wikimedia.org/wiki/File:Noorderkerk_Ede_portaal.JPG','https://www.openstreetmap.org/way/271603299','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0228100000006233','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
