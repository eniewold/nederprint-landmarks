import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// St. Jan Apostel Arnhem (Oude Velperweg 56): de voormalige rooms-katholieke Sint-Willibrorduskerk van J.H. Sluijmer
// (ontwerp 1952, eerste steen 1954, gewijd 1955, gemeentelijk monument, Delftse School), sinds 2014 Syrisch-katholiek.
// T-vormige vroegchristelijke basiliek: schip met smalle zijbeuken, brede transeptarmen met elk een absidiool, verhoogde
// vieringtoren met gedrukt tentdak, halfronde koorabsis; aan de straat een portiek met drie rondbogen, de klokkenmuur met
// zadeldakje ernaast en een lange tweelaagse pastorievleugel (1954-1956) met zadeldak, die met een lage vleugel en de
// sacristie om een binnenhof naar het westtransept loopt. Alles is één BAG-pand (0202100000241007).
// Stelsel: u langs de straat naar het noordoosten (RD 34,6 graden, uit de BAG-gevels en de nokken), v naar de straat
// (noordwesten); het schip loopt van de straat (v = 28,5) naar de viering, het koor ligt op -v. u = 0 / v = 0 op RD
// 193054,0 / 444697,0, in de viering; z = 0 op NAP +15,6, het laagste maaiveld aan de oostkant (AHN-DTM 15,5..16,5,
// van oost naar west oplopend).
const slug='st-jan-apostel-arnhem',B=-.3,NAP=15.6,O=[193054.0,444697.0],axis=[.82304,.56794];
const nap=z=>+(z-NAP).toFixed(3);
// Dakvlakken als z <= a u + b v + c (c in modelhoogte).
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Zadeldak met nok evenwijdig aan u (op v = vr) of aan v (op u = ur): z = top - s |afstand|.
const ridgeU=(poly,vr,top,s)=>roofed(poly,[[0,s,nap(top)-s*vr],[0,-s,nap(top)+s*vr]]);
const ridgeV=(poly,ur,top,s)=>roofed(poly,[[s,0,nap(top)-s*ur],[-s,0,nap(top)+s*ur]]);
const block=(poly,top)=>prism(poly,B,nap(top));

// Schip (BAG: westmuur u = -9,8 langs de binnenhof, oostmuur u = 9,6; topgevel aan de straat op v = 28,5, AHN-DSM).
// Hallekerk: het middenschip draagt een zadeldak met de nok op NAP +31,0 (u = -0,1) en een helling van 29 graden tot de
// goot op NAP +26,8 bij u = +-7,5; de smalle zijbeuken liggen daar 0,8 m lager onder een plat dak op NAP +26,0.
const NW=-9.8,NE=9.6,NF=28.5;
const nave=union([block(rect(NW,-6,NE,NF),26.0),ridgeV(rect(-7.6,-6,7.4,NF),-.1,31.0,.56)]);
// Transept (BAG: u -20,84..20,57, v -8,6..7,1): zadeldak met de nok op NAP +28,3 bij v = -0,75 en 31 graden helling; de
// goot ligt op NAP +24,45, de smalle zijbeuken op dezelfde hoogte plat (DSM 24,4).
const TW=-20.84,TE=20.57,TS=-8.6,TN=7.1;
const transept=union([block(rect(TW,TS,TE,TN),24.4),ridgeU(rect(TW,-7.2,TE,5.7),-.75,28.3,.6)]);
// Vieringtoren (DSM: u -7,5..6,8, v -6,25..4,75, plat op NAP +32,45) met een kroonlijst op een schuine kraag en een
// ingesprongen tentdak van 9 x 9 m (helling 45 graden, top NAP +37,1; 3D BAG-nok 37,24), plus de schoorsteen bij de
// zuidwesthoek (DSM-piek, foto vanuit het zuiden).
const tw=[-7.5,-6.25,6.8,4.75],TT=nap(32.45);
const tower=prism(rect(...tw),B,TT);
const towerCornice=hull([...rect(...tw).map(([u,v])=>[u,v,TT-.8]),...rect(tw[0]-.35,tw[1]-.35,tw[2]+.35,tw[3]+.35).flatMap(([u,v])=>[[u,v,TT-.45],[u,v,TT]])]);
const tent=hull([...rect(-4.75,-5.5,4.25,3.5).map(([u,v])=>[u,v,TT-.05]),[-.25,-1,nap(37.1)]]);
const towerChimney=prism(rect(-5.2,-6.25,-4.2,-5.25),nap(30),nap(35.3));
// Koor: een travee (v -9,4..-6,25) met zadeldak langs de as en de halfronde absis (straal 4,15 m, middelpunt u -0,24 /
// v -9,4; BAG), goot NAP +26,0, nok en kegeltop NAP +28,7 (DSM, 33 graden).
const AC=[-.24,-9.4],AR=4.15;
const choir=union([block(rect(-4.39,-9.4,3.91,-6),26.0),ridgeV(rect(-4.39,-9.4,3.91,-6),AC[0],28.7,.65),
  block(circle(AC,AR,32),26.0),hull([...circle(AC,AR,32).map(([u,v])=>[u,v,nap(26.0)-.01]),[AC[0],AC[1],nap(28.7)]])]);
// Absidiolen aan de zuidzijde van beide transeptarmen (BAG: straal 1,97 m op v = -8,6), goot NAP +20,8 en een halve kegel
// tot NAP +22,3 tegen de muur (DSM 21,5..22,2).
const apsidiole=c=>union([block(circle(c,1.97,24),20.8),hull([...circle(c,1.97,24).map(([u,v])=>[u,v,nap(20.8)-.01]),[c[0],c[1],nap(22.3)]])]);
// Portiek en pastorievleugel aan de straat (BAG: voorgevel v = 32,45 van u -30,4 tot 12,57; achtergevel v = 23,3 langs de binnenhof; het
// oostelijke stuk naast het schip loopt van v = 27,4): zadeldak met de nok op NAP +26,15 bij v = 27,95 en 30 graden,
// goten op NAP +23,6. Boven het portiek loopt alleen het voorschild door tegen de topgevel van het schip.
const front=ridgeU([[-30.4,23.3],[NE,23.3],[NE,27.4],[12.57,27.4],[12.57,32.45],[-30.4,32.45]],27.95,26.15,.57);
// Schoorsteen op de westelijke kopgevel van de pastorie (BAG-uitsprong 0,3 m; foto's vanuit het westen: tot ruim boven de
// nok, DSM NAP +27,6 op het 0,5 m-raster), 1,1 x 1,0 m tot NAP +28,0.
const gableChimney=prism(rect(-31.0,27.4,-29.9,28.5),B,nap(28.0));
// Klokkenmuur naast het portiek (BAG u 12,14..15,8 / v 27,2..29,1; DSM NAP +31,3..31,7, nok 32,0): zadeldakje met de nok
// evenwijdig aan de straat, goot NAP +31,3, nok NAP +32,25.
const bellWall=union([block(rect(12.14,27.2,15.8,29.1),31.3),ridgeU(rect(12.14,27.2,15.8,29.1),28.15,32.25,1.0)]);
// Kapel in het verlengde van de westelijke zijbeuk achter de pastorie (BAG u -12,3..-9,8 / v 14,5..23,6), plat op NAP +20,3.
const chapel=block([[-12.3,17.0],[-10.9,17.0],[-10.9,14.5],[NW,14.5],[NW,23.6],[-12.3,23.6]],20.3);
// Lage vleugel langs de westkant van de binnenhof (BAG; buitengevel loopt scheef met de straat), plat op NAP +19,25 (DSM).
const westWing=block([[-35.22,.92],[-28.61,.94],[-28.61,7.1],[-28.02,13.15],[-31.21,13.48],[-30.07,23.32],[-30.46,23.58],[-32.70,23.57],[-33.05,20.38]],19.25);
// Zuidelijke kop van de westvleugel met een topgevel naar het zuiden (foto vanuit het zuiden; nok langs v op u = -32,3) en
// het stuk naar het transept met de nok langs u op v = 4,0; nokken NAP +21,85, goten NAP +20,1 (DSM).
const westHead=union([block([[-35.22,.92],[-29.36,.32],[-29.25,7.1],[-34.53,7.1]],20.1),ridgeV([[-35.22,.92],[-29.36,.32],[-29.25,7.1],[-34.53,7.1]],-32.3,21.85,.6),
  block(rect(-29.4,.91,TW+.05,7.1),20.1),ridgeU(rect(-29.4,.91,TW+.05,7.1),4.0,21.85,.57)]);
// Sacristie tegen de westelijke transeptgevel (BAG u -23,8..-20,84 / v -8,4..0,9), lessenaarsdak van NAP +21,3 aan de gevel
// tot NAP +20,0 (DSM).
const sacristy=roofed(rect(-23.8,-8.4,TW+.05,.95),[[.44,0,nap(21.3)-.44*TW]]);
// Aanbouw tegen de oostelijke transeptgevel (BAG u 20,57..22,72 / v -3,0..1,5), lessenaarsdak NAP +21,4 tot 19,6 (DSM).
const eastPorch=roofed(rect(TE-.05,-3.0,22.72,1.5),[[-.84,0,nap(21.4)+.84*TE]]);

let solid=union([nave,transept,tower,towerCornice,tent,towerChimney,choir,apsidiole([-12.23,TS]),apsidiole([12.06,TS]),
  front,gableChimney,bellWall,chapel,westWing,westHead,sacristy,eastPorch]);

// Vensters en deuren als blinde nissen van 0,35 m. Het profiel (s, z) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print. c = [u, v] op het
// gevelvlak, n = buitenwaartse normaal.
const arch=(w,z0,z1,k=6)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let i=0;i<=k;i++){const a=Math.PI*i/k;p.push([r*Math.cos(a),z1-r+r*Math.sin(a)])}return p};
const rectP=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const roundP=(r,zc,k=12)=>Array.from({length:k},(_,i)=>[r*Math.cos(2*Math.PI*i/k),zc+r*Math.sin(2*Math.PI*i/k)]);
const niche=([u,v],n,prof,depth=.35)=>{const t=[-n[1],n[0]],p=[];for(const [s,z] of prof)for(const [e,dz] of [[.1,.1],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],nap(z)+dz]);return hull(p)};
const cuts=[];
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0];
// Schip: zeven hooggeplaatste rondboogvensters per zijbeuk (beschrijving gemeente), NAP 21,6..24,6.
// Aan de westkant vallen de twee noordelijkste achter de pastorievleugel.
for(const v of [8.8,11.7,14.6,17.5,20.4,23.3,26.2]){cuts.push(niche([NE,v],E,arch(1.1,21.6,24.6)));if(v<23.4)cuts.push(niche([NW,v],W,arch(1.1,21.6,24.6)))}
// Topgevel van het schip boven het portiek: een dichtgezet rondboogvenster als nis (foto's van voren).
cuts.push(niche([-.1,NF],N,arch(1.4,26.6,29.2)));
// Transept: rondboogvensters in de lange gevels (foto vanuit het zuiden), oculus in beide kopgevels.
for(const u of [-18.5,-16.2,-7.4,7.0,16.6,18.9])cuts.push(niche([u,TS],S,arch(1.2,19.2,23.4)));
for(const u of [-18.5,-15.5,-12.5,12.5,15.5,18.5])cuts.push(niche([u,TN],N,arch(1.2,19.6,23.4)));
cuts.push(niche([TW,-.75],W,roundP(1.25,25.7)),niche([TE,-.75],E,roundP(1.25,25.7)));
// Vieringtoren: drie rondboogvensters per zijde (foto vanuit het zuiden), aan de schipzijde twee naast de nok.
for(const v of [-4,-.75,2.5])cuts.push(niche([tw[0],v],W,arch(1.1,29.3,31.7)),niche([tw[2],v],E,arch(1.1,29.3,31.7)));
for(const u of [-3.95,-.35,3.25])cuts.push(niche([u,tw[1]],S,arch(1.1,29.3,31.7)));
for(const u of [-5.3,4.6])cuts.push(niche([u,tw[3]],N,arch(1.1,29.3,31.7)));
// Absis: twee rondboogvensters in de koorsluiting; absidiolen: elk een klein venster.
for(const a of [-35,35]){const r=a*Math.PI/180,n=[Math.sin(r),-Math.cos(r)];cuts.push(niche([AC[0]+AR*n[0],AC[1]+AR*n[1]],n,arch(1.1,21.4,24.6)))}
for(const u of [-12.23,12.06])cuts.push(niche([u,TS-1.97],S,arch(.8,17.6,19.6)));
// Portiek: drie bogen van 2,6 m op twee zuilen (op 1:1000 als pijlers van 0,9 m), als tunnels van 2 m diep met een spitse
// top (veer NAP +20,8, kruin 22,4; 51 graden) zodat het gewelf zonder steun print.
const porchArch=(u)=>{const p=[[-1.3,16.3],[1.3,16.3],[1.3,20.8],[0,22.4],[-1.3,20.8]],q=[];for(const [s,z] of p)for(const e of [.1,-2.0])q.push([u+s,32.45+e,nap(z)]);return hull(q)};
for(const u of [-3.0,.5,4.0])cuts.push(porchArch(u));
// Portiekgevel naast de bogen: rondboogvenstertje aan de oostkant, twee vensters boven elkaar aan de westkant.
cuts.push(niche([10.9,32.45],N,arch(.9,19.4,21.4)),niche([-9.4,32.45],N,rectP(1.3,18.0,19.5)),niche([-9.4,32.45],N,rectP(1.3,20.6,22.1)));
// Pastorie: vijf vensters op de verdieping en vier plus de voordeur beneden (foto vanuit het noordwesten); achtergevel
// naar de binnenhof met vensters op de verdieping (geschat).
for(const u of [-14.6,-17.8,-21.0,-24.3,-27.6]){cuts.push(niche([u,32.45],N,rectP(1.3,19.8,22.3)),niche([u,23.3],S,rectP(1.2,19.8,22.0)))}
for(const u of [-14.6,-17.8,-24.3,-27.6])cuts.push(niche([u,32.45],N,rectP(1.4,17.1,18.8)));
cuts.push(niche([-21.0,32.45],N,rectP(1.1,16.3,18.6)));
// Kopgevel van de pastorie (foto vanuit het westen): twee kleine vensters op de verdieping, een groot venster beneden.
cuts.push(niche([-30.4,31.0],W,rectP(.8,20.8,21.8)),niche([-30.4,25.0],W,rectP(.8,20.8,21.8)),niche([-30.4,31.0],W,rectP(1.4,17.1,18.8)));
// Lage westvleugel (buitengevel scheef, normaal uit de BAG) en de zuidgevels van kop en sacristie: kleine vensters.
{const a=[-35.22,.92],b=[-33.05,20.38],L=Math.hypot(b[0]-a[0],b[1]-a[1]),d=[(b[0]-a[0])/L,(b[1]-a[1])/L],n=[d[1],-d[0]];
 for(const s of [10,13.5,17])cuts.push(niche([a[0]+d[0]*s,a[1]+d[1]*s],n,rectP(1.0,17.3,18.6)))}
for(const u of [-27.6,-25.4])cuts.push(niche([u,.91],S,rectP(.8,17.5,18.6)));
cuts.push(niche([-22.3,-8.4],S,rectP(.8,17.5,18.6)),niche([-23.8,-5.5],W,rectP(.8,17.5,18.6)),niche([-23.8,-2.5],W,rectP(.8,17.5,18.6)));
solid=solid.subtract(union(cuts));
// Klokkenmuur: galmopening met spitse top (kruin 30,4, veer 29,5; 52 graden) dwars door de muur.
solid=solid.subtract(hull([[-.7,26.2],[.7,26.2],[.7,29.5],[0,30.4],[-.7,29.5]].flatMap(([s,z])=>[[13.97+s,26.9,nap(z)],[13.97+s,29.4,nap(z)]])));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());

// Maaiveldpunten 0,6..0,9 m buiten de gevels: straatkant, oostkant (laagste maaiveld, AHN-DTM 15,5), zuidkant en westkant.
// groundOffsetMetres -0,15: het maaiveld loopt onder het complex 1 m op van oost naar west; met -0,3 lag de voet in de
// export mediaan 1,12 m (min 0,38) onder het PDOK-maaiveld binnen de muren.
const groundSamplePoints=[[-25,33.2],[-5,33.2],[5,33.2],[10.4,15],[21.4,5],[21.4,-6],[16.5,-9.4],[-.24,-14.4],[-18,-9.4],[-36,4],[-34.4,15],[-31.3,30.5]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'St. Jan Apostel Arnhem',origin:O,xAxis:axis,groundOffsetMetres:-.15,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0202100000241007'],
  description:'Voormalige Sint-Willibrorduskerk (J.H. Sluijmer, 1954-1955), sinds 2014 Syrisch-katholieke St. Jan Apostel: T-vormige basiliek met vieringtoren en tentdak, halfronde absis en absidiolen, portiek met drie bogen, klokkenmuur en pastorievleugel om een binnenhof; X langs de straat naar het noordoosten, Y naar de straat, oorsprong in de viering op NAP +15,6.',
  realWorld:{groundNapM:NAP,groundRangeNapM:[15.5,16.5],naveRidgeNapM:31.0,naveEavesNapM:26.8,aisleRoofNapM:26.0,transeptRidgeNapM:28.3,transeptEavesNapM:24.4,towerTopNapM:32.45,tentRoofPeakNapM:37.1,apseRidgeNapM:28.7,bellWallRidgeNapM:32.25,frontWingRidgeNapM:26.15,frontWingEavesNapM:23.6,lengthM:46.0,widthM:58.0},
  sources:['https://reliwiki.nl/index.php/Arnhem,_Oude_Velperweg_56_-_Willibrordus','https://www.openstreetmap.org/relation/3586763','https://commons.wikimedia.org/wiki/File:Aanzicht_vanuit_het_zuiden_-_Arnhem_-_20419606_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_entree,_gezien_vanuit_het_noorden_-_Arnhem_-_20419605_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_entree,_gezien_vanuit_het_noordoosten_-_Arnhem_-_20419602_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_entree,_gezien_vanuit_het_noordwesten_-_Arnhem_-_20419604_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Arnhem-oudevelperweg-04080021.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0202100000241007','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
