import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Rehoboth, de hersteld hervormde kerk aan het Kerkplein 1 in Nederhemert-Noord (gemeente Zaltbommel); rijksmonument 23629.
// Zaalkerkje uit 1776, aan de noord- en zuidzijde driezijdig gesloten, met een leien dak met schilden over beide sluitingen, een
// open klokkentorentje met naaldspits op de nok en in het middenvak van de zuidelijke sluiting een poortje met pilasters en
// fronton. Tegen de oostzijde staat sinds 2014 een uitbreiding met een licht hellend dak en een gebogen kap met een glazen
// lunet; daarachter een langgerekte zaal onder een pannen zadeldak, aan de noordkant een lage vleugel (zaal Rehoboth) met
// schild, drie driehoekige dakkapellen en een glazen entree, en een tweede pannen zadeldak met een plat (groen) dak ernaast.
// Het hele complex is één BAG-pand (0297100000002625, bouwjaar 1776).
// Gebouwstelsel: u langs de noordgevel van de vleugel en de zuidgevel van de oude kerk naar het oosten (-1,7 graden in RD: de
// BAG-zijden van kerk, vleugel en oostzaal liggen op -1,68 tot -1,76 graden, de 3D BAG-nokken idem), v 90 graden linksom
// (noord); (u, v) = (0, 0) op RD 139906,8 / 419402,7, net ten westen van de zuidpunt van de kerk. De oorsprong van het model
// ligt op (u, v) = (17, 17,5) in de uitbreiding. Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt rondom op NAP +2,9 tot +3,2.
const slug='rehoboth-nederhemert',deg=-1.7,rad=deg*Math.PI/180,G0=3.05,B=G0-.3,U0=17,V0=17.5;
const C0=[139906.8,419402.7],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,z0=B,top=40)=>trim(prism(poly,z0,top),planes);
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
const outward=(p,q)=>[q[1]-p[1],p[0]-q[0]];
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
// Dakvlak dat op de lijn door p0 met buitennormaal n op hoogte e begint en met helling k naar binnen oploopt.
const edgePlane=(p0,n,e,k)=>{const [nu,nv]=unit(n);return [-k*nu,-k*nv,e+k*(nu*p0[0]+nv*p0[1])]};
// Convexe veelhoek (tegen de klok in) d naar buiten verschoven.
const grow=(poly,d)=>poly.map((p,i)=>{const a=poly[(i+poly.length-1)%poly.length],b=poly[(i+1)%poly.length];
  const n1=unit([p[1]-a[1],a[0]-p[0]]),n2=unit([b[1]-p[1],p[0]-b[0]]),m=unit([n1[0]+n2[0],n1[1]+n2[1]]),c=m[0]*n1[0]+m[1]*n1[1];
  return [p[0]+m[0]*d/c,p[1]+m[1]*d/c]});
// Gootkraag van 45 graden langs de muur p→q: van de muur op z - d naar de d verder liggende dakrand op z.
const eaveCollar=(p,q,n,d,z)=>{const [nu,nv]=unit(n);return hull([[...p,z-d],[...q,z-d],[p[0]+nu*d,p[1]+nv*d,z],[q[0]+nu*d,q[1]+nv*d,z],[...p,z+.02],[...q,z+.02]])};

// Oude kerk (BAG: westgevel u = -0,11, zuidelijk middenvak v = 0,08 van u = 2,39 tot 7,28, schuine zijden van 4,8-4,9 m naar
// v = 4,17-4,33; noordelijke sluiting van v = 18,30 tot het middenvak op v = 22,61-22,65). Symmetrisch om de nok op u = 4,85
// (3D BAG 4,85-4,95, AHN 4,9-5,0): oostgevel op u = 9,81, achter de uitbreiding. Zijden van de sluitingen als halve zeshoek.
const CH=[[2.39,.08],[7.31,.08],[9.81,4.17],[9.81,18.3],[7.3,22.65],[2.4,22.65],[-.11,18.3],[-.11,4.17]];
// Leien dak met de nok op NAP +15,9 van v = 4,0 tot 18,1 (AHN 15,8-16,1; 3D BAG 15,8-15,99, nokeinden 3,9-4,0 en 17,9-18,2).
// Dakrand 0,3 m buiten de muren op NAP +8,7 met een gootkraag van 45 graden; de lange vlakken krijgen daarmee helling 1,37
// (3D BAG 1,36 en 1,39, AHN-goot 8,9-9,0 op de muur). De schilden lopen van de dakrand naar het nokeinde (3D BAG 1,55-1,64).
const RZ=15.9,RU=4.85,RS=[RU,4.0],RN=[RU,18.1],EZ=8.7,EO=.3,WT=EZ-.15-EO;
const GCH=grow(CH,EO),churchPlanes=[];
for(let i=0;i<GCH.length;i++){const p=GCH[i],q=GCH[(i+1)%GCH.length],n=unit(outward(p,q)),m=mid(p,q),R=m[1]<11.3?RS:RN;
  const dist=-(n[0]*(R[0]-p[0])+n[1]*(R[1]-p[1]));churchPlanes.push(edgePlane(p,n,EZ,(RZ-EZ)/dist))}
const church=union([prism(CH,B,WT+.01),hull([...at(CH,WT),...at(GCH,EZ-.15)]),roofed(GCH,churchPlanes,EZ-.16)]);
// Poortje in het zuidelijke middenvak (foto's 2015 en 2023, geschaald op de muurhoogte): geblokte pilasters 3,1 m breed,
// 0,35 m voor de gevel, met een fronton van 3,5 m breed tot 4,45 m boven het maaiveld; de rondboogdeur van 1,4 m tot 2,75 m.
const SF=.08,portalProfile=[[-1.55,B],[1.55,B],[1.55,G0+3.4],[1.75,G0+3.6],[0,G0+4.45],[-1.75,G0+3.6],[-1.55,G0+3.4]];
const portal=hull([...portalProfile.map(([s,z])=>[RU+s,SF-.35,z]),...portalProfile.map(([s,z])=>[RU+s,SF+.15,z])]);

// Open klokkentorentje op de nok (AHN: top NAP +18,3-18,4 over u = 3,8-5,8 en v = 9,8-12,2; 3D BAG 18,2-18,8): een vierkante,
// met lei beklede voet van 2,0 m tot NAP +16,6, de lantaarn van 1,8 m met rondboogopeningen (als nissen) tot +17,85, een
// kroonlijst van 2,2 m tot +18,3 en een achtkante naaldspits tot NAP +23,4 (foto's 2015 en 2023: spits ongeveer 5 m, de
// lantaarn 1,3 m; de bol en de windvaan zijn weggelaten).
const TC=[RU,11.0],sq=(r)=>rect(TC[0]-r,TC[1]-r,TC[0]+r,TC[1]+r),TT=23.4;
const turret=union([prism(sq(1.0),14.2,16.6),prism(sq(.9),16.55,17.85),hull([...at(sq(.9),17.8),...at(sq(1.1),18.0),...at(sq(1.1),18.3)]),
  hull([...at(circle(TC,.7/Math.cos(Math.PI/8),8,Math.PI/8),18.29),[...TC,TT]])]);

// Uitbreiding van 2014 (BAG: gebogen zuidgevel van de zuidoosthoek van de kerk naar u = 20, dan recht naar u = 34,36 op
// v = 1,90). Lage zaal met een licht hellend dak: z = 8,94 - 0,061 u (3D BAG R159: NAP +8,33 bij de kerk, +7,33 op u = 26,6;
// AHN 8,3 tot 7,4), tot v = 19,9.
const curve=[[9.76,4.33],[10.12,4.06],[10.48,3.79],[10.86,3.54],[11.24,3.29],[11.64,3.05],[12.04,2.83],[12.45,2.62],[12.86,2.42],[13.29,2.23],[13.72,2.05],[14.15,1.89],[14.59,1.74],[15.04,1.6],[15.49,1.48],[15.94,1.37],[16.39,1.27],[16.85,1.19],[17.31,1.13],[17.76,1.07],[18.22,1.03],[18.68,1.01],[19.14,.99],[19.59,1],[20.04,1.01]];
const hallPoly=[[9.5,19.9],[9.5,4.45],...curve,[26.6,1.42],[26.6,19.9]];
const hall=roofed(hallPoly,[[-.061,0,8.94]]);
// Gebogen kap boven het midden van de zaal (AHN: steile westkant op u = 13,3, top NAP +11,5 op u = 18, oostvoet +9,2 op u = 23,6,
// van v = 6,8 tot 15,8; 3D BAG 11,65): een cirkelboog met middelpunt u = 17,9, NAP +3,4 en straal 8,1 langs v. In de zuidkant
// een glazen lunet als nis van 0,3 m (foto 2023).
const VC=17.9,VZ=3.4,VR=8.1,arc=(u)=>VZ+Math.sqrt(VR*VR-(u-VC)**2),V0s=6.8,V1s=15.8;
const vaultProf=[[13.3,7.4],[23.6,7.4]];for(let i=16;i>=0;i--){const u=13.3+10.3*i/16;vaultProf.push([u,arc(u)])}
const vault=hull([...vaultProf.map(([u,z])=>[u,V0s,z]),...vaultProf.map(([u,z])=>[u,V1s,z])]);
// Platte daken ten oosten en noorden van de kap (3D BAG R155: NAP +9,0 tot +9,27; AHN 9,0 en 9,2) met een installatie van
// 1,4 bij 2 m tot NAP +10,25 (3D BAG R154, AHN 10,2-10,3).
const flatS=prism([[23.5,6.4],[29.0,6.4],[29.0,19.9],[26.6,19.9],[26.6,15.8],[23.5,15.8]],B,9.05);
const flatN=prism(rect(21.5,19.9,29.2,25.45),B,9.25);
const plant=prism(rect(27.6,16.3,29.0,18.3),8.9,10.25);
// Oostzaal onder een pannen zadeldak van de zuidgevel (v = 1,4-1,9) tot de noordgevel op v = 35,0 (BAG), met topgevels aan
// beide einden; nok op u = 30,75 en NAP +10,3 (AHN 10,1-10,3 op u = 30,5-31, 3D BAG 30,65 en 10,3), hellingen 0,75 (3D BAG
// 0,727 en 0,766, AHN 0,7-0,8). Aan de oostkant een overstek van 0,3 m met gootkraag.
const EGp=[[26.6,1.42],[34.25,1.89],[34.25,35.0],[26.6,35.0]],EGx=[[26.6,1.42],[34.55,1.91],[34.55,35.0],[26.6,35.0]];
const egPlanes=[[.75,0,10.3-.75*30.75],[-.75,0,10.3+.75*30.75]],egEave=10.3-.75*(34.55-30.75);
const eastHall=union([prism(EGp,B,egEave-.14),roofed(EGx,egPlanes,egEave-.16),eaveCollar([34.25,1.89],[34.25,35.0],E,.3,egEave-.15)]);
// Middenzaal onder een tweede pannen zadeldak van v = 19,9 (topgevel boven het zaaldak) tot 35,0; nok op u = 19,85 en
// NAP +10,3 (3D BAG 19,75 en 10,33, AHN 10,1-10,3), hellingen 0,75 (3D BAG 0,763 en 0,707). Het oostvlak loopt uit op een plat,
// begroeid dak op NAP +8,1 (3D BAG R136, AHN 8,1) tot het westvlak van de oostzaal.
const MGp=[[14.5,19.9],[22.9,19.9],[22.9,35.0],[15.73,35.0],[15.73,33.68],[14.5,33.68]];
const midHall=roofed(MGp,[[.75,0,10.3-.75*19.85],[-.75,0,10.3+.75*19.85]]);
const green=prism(rect(22.6,25.4,26.8,35.0),B,8.1);
// Noordvleugel (BAG: westgevel u = -0,32, noordgevel v = 33,68, tot de middenzaal): zadeldak met de nok op v = 29,9 en
// NAP +8,55 (3D BAG 8,52-8,56, AHN 8,4-8,6), hellingen 0,70 (3D BAG 0,703 en 0,701) en een schild boven de westgevel (3D BAG
// 1,09). Overstek van 0,3 m aan de noord- en westkant met gootkraag; de nok loopt tegen het westvlak van de middenzaal.
const NWp=rect(-.32,26.2,17.5,33.68),NWx=rect(-.62,26.2,17.5,33.98),NR=8.55,NK=.70,nwEave=NR-NK*(33.98-29.9);
const nwPlanes=[[0,NK,NR-NK*29.9],[0,-NK,NR+NK*29.9],edgePlane([-.62,26.2],W,nwEave,(NR-nwEave)/(2.1+.62))];
const northWing=union([prism(NWp,B,nwEave-.45),hull([...at(NWp,nwEave-.46),...at(NWx,nwEave-.16)]),roofed(NWx,nwPlanes,nwEave-.17)]);
// Drie driehoekige dakkapellen op het noordvlak, midden boven de entree (foto 2015): 1,1 m breed en hoog, front op v = 33,0.
const roofN=(v)=>NR+NK*29.9-NK*v,DF=33.0,dz=roofN(DF);
const dormers=[6.1,7.4,8.7].map(u=>hull([[u-.55,DF,dz-.1],[u+.55,DF,dz-.1],[u,DF,dz+1.1],[u-.55,DF-1.9,dz-.1],[u+.55,DF-1.9,dz-.1],[u,DF-1.9,dz+1.1]]));
// Lage verbinding tussen de noordsluiting van de kerk, de vleugel en de zaal (3D BAG R160: plat dak NAP +5,7 tot +5,95).
const link=prism([[-.01,25.17],[1.17,24.03],[2.65,24.03],[2.65,21.5],[9.0,18.6],[14.6,18.6],[14.6,26.3],[-.01,26.3]],B,5.85);

// Vensters, deuren en nissen als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt.
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
const roundArch=(w,z0,z1,n=8)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let i=0;i<=n;i++){const t=Math.PI*i/n;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const box2=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
// Kerk: rondboogvensters van 1,5 m van 2,6 tot 5,0 m boven het maaiveld (foto's 2015, 2023): drie in de westgevel (foto 2015
// van het noordwesten) en één in elke schuine zijde van de sluitingen; de oostgevel staat achter de uitbreiding. Rondboogdeur
// in het poortje. Lantaarn: per zijde een rondboogopening van 0,8 m.
const win=roundArch(1.5,G0+2.6,G0+5.0),churchCuts=[];
for(const v of [7.0,11.15,15.3])churchCuts.push(niche([-.11,v],W,win));
for(const [i,j] of [[0,7],[1,2],[3,4],[5,6]])churchCuts.push(niche(mid(CH[i],CH[j]),outward(CH[i],CH[j]),win));
churchCuts.push(niche([RU,SF-.35],S,roundArch(1.4,B,G0+2.75),.5));
for(const n of [N,S,E,W])churchCuts.push(niche([TC[0]+.9*n[0],TC[1]+.9*n[1]],n,roundArch(.8,16.75,17.7),.3));
const oldChurch=union([church,portal,turret]).subtract(union(churchCuts));
// Uitbreiding: de glazen entreepartij in de gebogen gevel naast de kerk (foto 2023), de glazen lunet in de kap en de glazen
// entree van de noordvleugel (foto 2015, 5,1 m breed en 2,3 m hoog) als nissen van 0,3 m.
const extCuts=[niche(mid(curve[1],curve[7]),outward(curve[1],curve[7]),box2(2.4,B,7.6),.3,.25),
  niche([VC,V0s],S,[[-3.9,8.45],[3.9,8.45],...[3.9,2.6,0,-2.6,-3.9].map(s=>[s,arc(VC+s)-.45])],.3),
  niche([7.45,33.68],N,box2(5.1,B,G0+2.3),.3)];
const extension=union([hall,vault,flatS,flatN,plant,eastHall,midHall,green,northWing,...dormers,link]).subtract(union(extCuts));

const solid=union([oldChurch,extension]).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1,1 m buiten de gevels (modelcoördinaten): voor het poortje, langs de westgevel van kerk en vleugel, voor
// de noordgevels, langs de oostgevel van de oostzaal en voor de gebogen en rechte zuidgevel van de uitbreiding.
const gp=[[4.85,-.9],[-.9,7],[-.9,15],[-1.2,30],[7,34.5],[20,35.8],[31,35.8],[35.3,8],[35.3,26],[31,.9],[20,.3],[12,1.8]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Rehoboth Nederhemert',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0297100000002625'],
  description:'Rehoboth (hersteld hervormde kerk, rijksmonument 23629) aan het Kerkplein in Nederhemert-Noord: zaalkerkje uit 1776 met driezijdige sluitingen aan noord- en zuidkant onder een leien dak met schilden, een open klokkentorentje met achtkante naaldspits op de nok, rondboogvensters als nissen en een poortje met pilasters en fronton in de zuidelijke sluiting; daartegen de uitbreiding van 2014 met een gebogen kap en glazen lunet, platte daken, twee pannen zadeldaken en de noordvleugel met schild, drie driehoekige dakkapellen en glazen entree; oorsprong in de uitbreiding, x-as langs de gevels naar het oosten.',
  realWorld:{groundNapM:G0,baseNapM:B,churchRidgeNapM:RZ,churchEavesNapM:EZ,spireTopNapM:TT,turretCorniceNapM:18.3,vaultTopNapM:+(VZ+VR).toFixed(2),hallRidgesNapM:10.3,northWingRidgeNapM:NR,churchM:[9.92,22.57],complexM:[34.67,35.0],built:'kerk 1776; uitbreiding met gebogen kap 2014 (eerste steen 17 september 2014)'},
  sources:['https://reliwiki.nl/index.php/Nederhemert_,_Kerkplein_1_-_Hervormde_Kerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/23629','https://commons.wikimedia.org/wiki/Category:Hersteld_Hervormde_kerk_(Nederhemert)','https://www.openstreetmap.org/way/270684948','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0297100000002625','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
