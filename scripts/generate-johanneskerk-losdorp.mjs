import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Johanneskerk van Losdorp (rijksmonument 9480, Stichting Oude Groninger Kerken): zaalkerk van drie traveeën met lisenen en
// rondboogvensters, in 1775-'76 uit oud materiaal herbouwd op een middeleeuwse opzet, met een zadeldak tussen sluitgevels; de
// voorgevel staat iets schuin op de zijmuren. Westelijk staat de toren van 1662 (in 1848 verhoogd, galmgaten met spitsbogen,
// ingezwenkt tentdak met een witte lantaarn: uurwerkstoel, open klokkenstoel en leien naaldspits), via een tussenlid met een
// zadeldak met de kerk verbonden. Zuidelijk van toren en tussenlid een gang met plat dak naar de houten achtkante consistorie
// met leien tentdak. Alles is BAG-pand 0010100000017065 (bouwjaar 1776); de kerk staat op een wierde met een omgracht kerkhof.
// Stelsel: u langs de langsgevels (RD 7,877 graden vanaf oost, uit beide langsgevels van de BAG-contour en de nok in het AHN),
// v haaks naar links (noord); (u, v) = (0, 0) is de oorsprong op RD 251163,15 / 599963,47, midden in het schip.
// z boven NAP +3,4 (AHN-DTM langs de noordgevel 3,5, oost 3,4, zuid 3,2..3,4; bij toren en consistorie 3,0..3,1).
// Dakvlakken als planvergelijkingen z = a u + b v + c (NAP), gefit op het AHN4-DSM (0,5 m) en de 3D BAG (LoD2.2).
const slug='johanneskerk-losdorp',B=-.3,G=3.4,A=Math.atan2(2.635,19.045),axis=[+Math.cos(A).toFixed(6),+Math.sin(A).toFixed(6)],O=[251163.15,599963.47];
const nap=z=>+(z-G).toFixed(3);
const P=(a,b,c)=>[a,b,c-G];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const box=(u0,v0,u1,v1,z1,z0=B)=>prism(rect(u0,v0,u1,v1),z0,z1);
const norm=([x,y])=>{const l=Math.hypot(x,y);return [x/l,y/l]};
const ring=(pts,z)=>pts.map(([u,v])=>[u,v,z]);
const sq=(c,h)=>rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h);
// Convexe veelhoek (tegen de klok in) met afstand d naar buiten verschoven.
const offsetConvex=(poly,d)=>{const n=poly.length,lines=poly.map((p,i)=>{const q=poly[(i+1)%n],t=norm([q[0]-p[0],q[1]-p[1]]),o=[t[1],-t[0]];return [[p[0]+o[0]*d,p[1]+o[1]*d],t]});
  return poly.map((_,i)=>{const [p1,t1]=lines[(i+n-1)%n],[p2,t2]=lines[i];const den=t1[0]*t2[1]-t1[1]*t2[0];const s=((p2[0]-p1[0])*t2[1]-(p2[1]-p1[1])*t2[0])/den;return [p1[0]+t1[0]*s,p1[1]+t1[1]*s]})};

// ---------- Schip ----------
// BAG-contour: langsgevels op v ±4,52 (9,04 m), westgevel schuin van u -9,80 (zuid) naar -9,45 (noord), oostgevel van 9,51 naar 9,69.
const HV=4.52,WS=-9.80,WN=-9.45,ES=9.51,EN=9.69;
const naveRect=[[WS,-HV],[ES,-HV],[EN,HV],[WN,HV]];
// Zadeldak: nok NAP +16,3 op v -0,2 (AHN en 3D BAG: de nok ligt 0,1..0,3 m ten zuiden van het midden), noordvlak 1,33 en zuidvlak
// 1,42 per m (53 en 55 graden, DSM-fit), zodat beide goten op NAP +10,0..10,2 liggen (3D BAG 9,65..10,25).
const ZR=16.3,VR=-.2,SN=1.33,SS=1.42;
const navePlanes=[P(0,-SN,ZR+SN*VR),P(0,SS,ZR+SS*VR)];
const zRoof=v=>v>VR?ZR-SN*(v-VR):ZR+SS*(v-VR);
const nave=roofed(naveRect,navePlanes);
// Sluitgevels: 0,5 m dik, 0,3 m boven de dakvlakken (Commons: oostgevel met opstaande rand, westgevel boven het tussenlid).
const gablePlanes=navePlanes.map(([a,b,c])=>[a,b,c+.3]);
const gables=union([
  roofed([[WS,-HV],[WS+.5,-HV],[WN+.5,HV],[WN,HV]],gablePlanes),
  roofed([[ES-.5,-HV],[ES,-HV],[EN,HV],[EN-.5,HV]],gablePlanes),
]);
// Overstekende goot langs beide langsgevels tussen de sluitgevels: 0,3 m uit de muur, onderkant als kraag van 45 graden.
const CO=.3,CU0=-9.2,CU1=9.2;
const cornice=union([-1,1].map(s=>{const v0=s*HV,v1=s*(HV+CO),ze=zRoof(v1);
  return union([roofed(rect(CU0,Math.min(v0,v1),CU1,Math.max(v0,v1)),navePlanes).trimByPlane([0,0,1],nap(ze)-.25),
    hull([...ring([[CU0,v0],[CU1,v0]],nap(ze)-.25-CO),...ring([[CU0,v1],[CU1,v1]],nap(ze)-.25)])])}));
// Lisenen: op de vier hoeken (0,9 m breed, beide gevels) en tussen de drie traveeën (plattegrond SOGK, foto's van de zuidgevel),
// 0,25 m voor de muur, tot onder de goot; bovenkant als afzaat van 45 graden.
const LP=.25,LZ=nap(9.6);
const lisene=(p,n,w=.9)=>{const t=[-n[1],n[0]],r=w/2,q=[];for(const s of [-r,r])for(const [e,z] of [[-.1,B],[LP,B],[LP,LZ],[-.1,LZ+LP+.1]])q.push([p[0]+t[0]*s+n[0]*e,p[1]+t[1]*s+n[1]*e,z]);return hull(q)};
const BAY=[-2.85,2.35];
const westDir=norm([WN-WS,2*HV]),westN=[-westDir[1],westDir[0]],eastDir=norm([EN-ES,2*HV]),eastN=[eastDir[1],-eastDir[0]];
const lisenen=[
  ...BAY.flatMap(u=>[lisene([u,-HV],[0,-1]),lisene([u,HV],[0,1])]),
  lisene([WS+.45,-HV],[0,-1]),lisene([WN+.45,HV],[0,1]),lisene([ES-.45,-HV],[0,-1]),lisene([EN-.45,HV],[0,1]),
  lisene([ES+eastDir[0]*.45,-HV+eastDir[1]*.45],eastN),lisene([EN-eastDir[0]*.45,HV-eastDir[1]*.45],eastN),
  lisene([WS+westDir[0]*.45,-HV+westDir[1]*.45],westN),lisene([WN-westDir[0]*.45,HV-westDir[1]*.45],westN),
];

// ---------- Toren ----------
// De BAG-contour legt de toren op v -1,8..2,4, maar het AHN-DSM (kroonlijst NAP +16,7) en de ortho zetten de bovenkant op
// v -3,0..2,0 en u -15,5..-11,0; plattegrond SOGK: 4,5 bij 4,3 m. Schacht 4,3 bij 4,3 m rond (-13,15; -0,4) volgens het AHN.
const TC=[-13.15,-.4],TH=2.15,TW=TC[0]-TH,TE=TC[0]+TH,TS=TC[1]-TH,TN=TC[1]+TH;
const shaft=box(TW,TS,TE,TN,nap(16.45));
// Witte kroonlijst NAP +16,45..16,75, 0,25 m overstek met een kraag van 45 graden.
const tCornice=union([box(TW-.25,TS-.25,TE+.25,TN+.25,nap(16.75),nap(16.45)),hull([...ring(sq(TC,TH),nap(16.2)),...ring(sq(TC,TH+.25),nap(16.45))])]);
// Ingezwenkt tentdak van de kroonlijst (NAP +16,75) tot de lantaarn (NAP +18,4): eerst flauw (3,4 m breed op 17,3), dan steil.
// AHN: 17,3 op 0,5 m en 18,0 op 1 m binnen de rand; 3D BAG 18,3..18,6 tegen de lantaarn.
const tent=union([hull([...ring(sq(TC,TH+.25),nap(16.7)),...ring(sq(TC,1.7),nap(17.3))]),hull([...ring(sq(TC,1.7),nap(17.25)),...ring(sq(TC,1.2),nap(18.45))])]);
// Lantaarn (1848, foto's): uurwerkstoel 2,4 m breed tot NAP +19,9 met de wijzerplaten, open klokkenstoel 2,2 m breed tot
// NAP +21,8 met een rondboog per zijde, kroonlijst 2,5 m breed met kraag, en een achtkante leien naaldspits tot NAP +24,6
// (3D BAG 24,55; AHN 26,2 is de windvaan). De verhoudingen komen uit de foto's, de breedte uit het AHN (2,2..2,5 m).
const clock=box(TC[0]-1.2,TC[1]-1.2,TC[0]+1.2,TC[1]+1.2,nap(19.9),nap(18.3));
const belfry=box(TC[0]-1.1,TC[1]-1.1,TC[0]+1.1,TC[1]+1.1,nap(21.8),nap(19.8));
const lCornice=union([box(TC[0]-1.25,TC[1]-1.25,TC[0]+1.25,TC[1]+1.25,nap(22.05),nap(21.8)),hull([...ring(sq(TC,1.1),nap(21.65)),...ring(sq(TC,1.25),nap(21.8))])]);
const oct=(r,z,phase=0)=>Array.from({length:8},(_,k)=>{const a=phase+k*Math.PI/4,R=r/Math.cos(Math.PI/8);return [TC[0]+R*Math.cos(a),TC[1]+R*Math.sin(a),z]});
const spire=hull([...oct(1.05,nap(22.0)),[TC[0],TC[1],nap(24.6)]]);

// ---------- Tussenlid ----------
// Tussen toren (u -11,0) en westgevel (u -9,5): zadeldak met de nok op v -0,3 en NAP +12,6 (3D BAG 12,6; AHN 12,0..13,5),
// vlakken van 1,2 per m naar noord (goot NAP +9,0 op v 2,8, 3D BAG 8,9) en zuid; aan de noordkant een lagere uitbouw (BAG v 2,8).
const LR=12.6,LV=-.3,LS=1.2;
const link=roofed(rect(TE-.2,-2.2,-9.4,2.3),[P(0,-LS,LR+LS*LV),P(0,LS,LR-LS*LV)]);
const linkNorth=box(-10.8,2.2,-9.4,2.85,nap(6.4));
// Gang naar de consistorie met plat dak op NAP +6,1 (AHN 6,1; 3D BAG 6,12), BAG u -12,6..-9,8, v -5,1..-1,8.
const corridor=box(-12.6,-5.3,-9.6,-2.0,nap(6.1));

// ---------- Consistorie ----------
// Houten achthoek (BAG-contour) met wanden tot NAP +5,5 en een leien tentdak met 0,35 m overstek tot NAP +9,5 (3D BAG 9,52).
const CONS=[[-12.38,-5.03],[-14.29,-6.80],[-14.41,-9.37],[-12.67,-11.27],[-10.09,-11.40],[-8.20,-9.67],[-8.07,-7.08],[-9.81,-5.15]];
const CC=CONS.reduce((s,[u,v])=>[s[0]+u/8,s[1]+v/8],[0,0]);
const consWalls=prism(CONS,B,nap(5.3));
const consRoof=hull([...ring(CONS,nap(5.15)),...ring(offsetConvex(CONS,.35),nap(5.5)),[CC[0],CC[1],nap(9.5)]]);

let solid=union([nave,gables,cornice,...lisenen,shaft,tCornice,tent,clock,belfry,lCornice,spire,link,linkNorth,corridor,consWalls,consRoof]);

// ---------- Nissen ----------
// Vensters en deuren als blinde nissen van 0,35 m. 'arch' = rondboog als achtkantige boog (bovenste segmenten 22,5 graden;
// ondiep genoeg voor de export), 'point' = spitsboog van 50 graden; p = punt op de gevel, n = naar buiten; z = NAP.
const niche=(p,n,w,z0,z1,shape='arch',depth=.35)=>{const r=w/2,t=[-n[1],n[0]],k=Math.tan(50*Math.PI/180);
  const prof=shape==='point'?[[-r,z0],[r,z0],[r,z1-r*k],[0,z1],[-r,z1-r*k]]:[[-r,z0],[r,z0],[r,z1-r],[r*.707,z1-r*.293],[0,z1],[-r*.707,z1-r*.293],[-r,z1-r]];
  const q=[];for(const [a,z] of prof)for(const d of [-.3,depth])q.push([p[0]+t[0]*a-n[0]*d,p[1]+t[1]*a-n[1]*d,nap(z)]);return hull(q)};
const cuts=[];
// Schip: drie rondboogvensters per langsgevel (plattegrond en zuidgevel: u -5,4 / -0,3 / 5,0), 1,5 m breed, NAP +5,4..9,0 (onder de kraag van de goot).
for(const u of [-5.4,-.3,5.0])cuts.push(niche([u,-HV],[0,-1],1.5,5.4,9.0),niche([u,HV],[0,1],1.5,5.4,9.0));
// Oostgevel: rondboogvenster met 'De Zaaier' in het midden (foto noordoost), NAP +5,4..9,6.
cuts.push(niche([(ES+EN)/2,0],eastN,1.5,5.4,9.6));
// Toren: galmgaten met spitsboog in alle vier gevels (1848), NAP +13,7..15,4; noord en zuid een rondboogopening halverwege
// (NAP +8,7..10,8); west de rondboogdeur (NAP +3,2..5,7) met de gedenksteen erboven.
for(const [p,n] of [[[TW,TC[1]],[-1,0]],[[TE,TC[1]],[1,0]],[[TC[0],TS],[0,-1]],[[TC[0],TN],[0,1]]])cuts.push(niche(p,n,1.0,13.7,15.4,'point'));
cuts.push(niche([TC[0],TS],[0,-1],1.1,8.7,10.8),niche([TC[0],TN],[0,1],1.1,8.7,10.8),niche([TW,TC[1]],[-1,0],1.2,3.2,5.7));
// Klokkenstoel: een rondboog per zijde (foto's), 1,2 m breed van NAP +20,1 tot 21,5, 0,3 m diep.
for(const [p,n] of [[[TC[0]-1.1,TC[1]],[-1,0]],[[TC[0]+1.1,TC[1]],[1,0]],[[TC[0],TC[1]-1.1],[0,-1]],[[TC[0],TC[1]+1.1],[0,1]]])cuts.push(niche(p,n,1.2,20.1,21.5,'arch',.3));
// Consistorie: een venster in de zuidwest- en de zuidzijde (foto zuid), NAP +4,0..5,0 als rechthoekige nis.
const consFace=(i)=>{const a=CONS[i],b=CONS[(i+1)%8],d=norm([b[0]-a[0],b[1]-a[1]]);return [[(a[0]+b[0])/2,(a[1]+b[1])/2],[d[1],-d[0]]]};
for(const i of [2,3]){const [p,n]=consFace(i);const t=[-n[1],n[0]],q=[];for(const a of [-.6,.6])for(const z of [4.0,5.0])for(const d of [-.3,.3])q.push([p[0]+t[0]*a-n[0]*d,p[1]+t[1]*a-n[1]*d,nap(z)]);cuts.push(hull(q))}
solid=solid.subtract(union(cuts));

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(downFaces(solid,B));
if(process.argv.includes('--faces'))for(let i=0;i<8;i++)console.log(i,consFace(i));
// Maaiveldpunten 0,8 m buiten de gevels: langs beide langsgevels van het schip, voor de oostgevel, en aan de noordkant van het
// tussenlid. Het lagere maaiveld bij toren en consistorie (NAP 3,0..3,1) blijft erbuiten, zodat het schip niet wegzakt; daar
// zou de voet met een offset van -0,3 net boven het PDOK-terrein uitkomen (0,09 m), vandaar -0,45.
const gs=[[-7,-5.6],[-1.5,-5.6],[3.5,-5.6],[8.5,-5.6],[-7,5.6],[-1.5,5.6],[3.5,5.6],[8.5,5.6],[10.6,-3],[10.6,0],[10.6,3],[-10.2,3.7]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Johanneskerk Losdorp',origin:O,xAxis:axis,groundOffsetMetres:-.45,groundSamplePoints:gs,replacesBuildings:['NL.IMBAG.Pand.0010100000017065'],
  description:'Zaalkerk van drie traveeën met lisenen en een zadeldak tussen sluitgevels (herbouwd 1775-1776), westelijk de toren van 1662 (verhoogd 1848) met ingezwenkt tentdak, witte lantaarn en naaldspits, een tussenlid met zadeldak en een houten achtkante consistorie; oorsprong midden in het schip, +X langs de langsgevels naar het oosten, +Y noord.',
  realWorld:{groundNapM:G,naveRidgeNapM:ZR,naveEavesNapM:[+zRoof(HV).toFixed(2),+zRoof(-HV).toFixed(2)],naveSizeM:[19.3,9.04],roofPitchDeg:[53,55],towerCorniceNapM:16.75,lanternTopNapM:22.05,spireTopNapM:24.6,towerSizeM:[4.3,4.3],consistoryApexNapM:9.5,builtYear:1776,towerYear:1662,towerRaisedYear:1848},
  sources:['https://nl.wikipedia.org/wiki/Kerk_van_Losdorp','https://monumentenregister.cultureelerfgoed.nl/monumenten/9480','https://www.groningerkerken.nl/downloads/sogk_folder_kerk_losdorp_v3.pdf','https://www.groningerkerken.nl/downloads/losdorp_kerkbeschrijving_2021_herz_versie.pdf','https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Losdorp','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0010100000017065','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
