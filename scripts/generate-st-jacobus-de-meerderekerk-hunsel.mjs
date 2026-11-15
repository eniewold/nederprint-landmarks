import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// St. Jacobus de Meerderekerk Hunsel (gemeente Leudal; rijksmonument 22870): bakstenen zaalkerk uit 1839, in 1925-1926
// door J.Th.J. Cuypers met zijkapellen bij het koor uitgebreid; de toren werd in 1944 opgeblazen en in 1951-1955 door Joseph
// Franssen opnieuw opgetrokken in mergel. De huidige vorm: een breed schip onder een zadeldak van 45 graden met twee
// dakkapellen per zijde en lage, platte gangen langs beide langsgevels; in het westen een lager westtravee met een eigen
// zadeldak en topgevel, met daarnaast in de noordwesthoek de vierkante toren met een gekoppeld galmgat per zijde, een lage
// tentvormige voet en een achtzijdige spits. In het oosten een smaller koor met afgewolfd zadeldak en een dwarsschip met twee
// armen onder een schilddak dat lager ligt dan het koor; daarachter een middenbouw met een laag schilddak en een
// uitbouw met een puntkap over de nis met het kruisbeeld, twee zijvleugels met een dwars zadeldak, twee platte aanbouwen en
// een hoge schoorsteen tegen de noordoosthoek van het koor.
// Gebouwstelsel: u langs de kerkas op -17 graden (van west naar oost, naar het koor; BAG-langsgevels en de nokken in het AHN
// en de 3D BAG liggen over 18 m recht op deze as), v 90 graden linksom (naar het noorden), (0, 0) op RD 184668 / 355493 in het
// schip; z boven NAP +28,65 (AHN-DTM rondom de kerk 28,6..28,8).
const slug='st-jacobus-de-meerderekerk-hunsel',B=-.3,G=28.65,O=[184668,355493],D=-17*Math.PI/180;
const axis=[+Math.cos(D).toFixed(5),+Math.sin(D).toFixed(5)];
const nap=z=>z-G;
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const oct=(c,ri,z)=>{const R=ri/Math.cos(Math.PI/8);return Array.from({length:8},(_,k)=>[c[0]+R*Math.cos(Math.PI/8+k*Math.PI/4),c[1]+R*Math.sin(Math.PI/8+k*Math.PI/4),z])};
// Dak over een veelhoek: per gekozen rand een vlak dat vanaf de goot E (model-z) met helling K naar binnen oploopt.
const roofed=(poly,edges,zTop=40,z0=B)=>{let s=prism(poly,z0,zTop);const cx=poly.reduce((a,p)=>a+p[0],0)/poly.length,cy=poly.reduce((a,p)=>a+p[1],0)/poly.length;
  for(const [i,E,K] of edges){const p=poly[i],q=poly[(i+1)%poly.length],L=Math.hypot(q[0]-p[0],q[1]-p[1]);let nx=-(q[1]-p[1])/L,ny=(q[0]-p[0])/L;
    if(nx*(cx-p[0])+ny*(cy-p[1])<0){nx=-nx;ny=-ny}const a=K*nx,b=K*ny,c=E-K*(nx*p[0]+ny*p[1]),n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakkapel met zadeldakje: voorgevel op (u, v) in een dakvlak met helling K, n de uitwendige normaal, zr de dakhoogte aan
// de voorgevel; 1,0 m breed, gevel 1,0 m, top 0,5 m hoger, achterkant in het dak.
const dormer=([u,v],n,K,zr,w=1.0)=>{const t=[-n[1],n[0]],r=w/2,dep=1.6/K+.3,pts=[];
  for(const dd of [0,dep])for(const [s,z] of [[-r,zr-.3],[r,zr-.3],[r,zr+1.0],[0,zr+1.5],[-r,zr+1.0]])pts.push([u+t[0]*s-n[0]*dd,v+t[1]*s-n[1]*dd,z]);return hull(pts)};
// Openingen als blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 (model-z); rondboog (standaard),
// spitsboog (arch:'pointed') of recht (arch:false); het plafond loopt onder 45 graden de muur in.
const opening=(c,n,w,z0,z1,{depth=.35,out=.1,arch='round'}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=!arch?[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]]:arch==='round'?[[-r,z0,0],[r,z0,0],[r,z1-r,1],[r*.7,z1-r*.3,1],[0,z1,1],[-r*.7,z1-r*.3,1],[-r,z1-r,1]]:[[-r,z0,0],[r,z0,0],[r,z1-r*1.2,1],[0,z1,1],[-r,z1-r*1.2,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];

// ---------- schip ----------
// 3D BAG en AHN: goten op NAP +37,8 op v -6,8 (zuid) en +37,85 op v 6,1 (noord), nok op v -0,35 op +44,43, 1,02 per m (45,6
// graden). Het schip loopt van de westgevel boven het westtravee (u -12,2) tot de oostgevel boven het koor (u 6,3).
const NK=1.02;
const nave=roofed(rect(-12.2,-6.8,6.3,6.1),[[0,nap(37.8),NK],[2,nap(37.85),NK]],nap(45));
// Twee dakkapellen per zijde met een zadeldakje (AHN: bulten tot NAP +41,6 op u -5,8 en -0,2, v -4,3 en 3,6; foto's).
const dorms=[-5.8,-.2].flatMap(u=>[dormer([u,-4.3],S,NK,nap(37.8+NK*2.5)),dormer([u,3.6],N,NK,nap(37.85+NK*2.5))]);
// Platte gangen langs beide langsgevels (BAG, 3D BAG): zuid tot NAP +31,4 van de toren tot het dwarsschip, noord tot +31,45.
const aisleS=prism(rect(-15.8,-9.4,5.9,-6.7),B,nap(31.4));
const aisleN=prism(rect(-12.1,6.0,5.9,8.75),B,nap(31.45));

// ---------- westtravee en toren ----------
// Westtravee (BAG u -16,8 .. -12,1): zadeldak met dezelfde helling, nok op NAP +41,72 (3D BAG), goten op +35,0 (zuid); de
// topgevel in het westen heeft een licht vooruitspringend middendeel rond de ingang (BAG v -3,1 .. 2,3).
const west=roofed(rect(-16.8,-6.7,-12.1,5.8),[[0,nap(41.72)-NK*6.35,NK],[2,nap(41.72)-NK*6.15,NK]],nap(43));
const portal=prism(rect(-17.1,-3.1,-16.7,2.3),B,nap(33.4));
// Toren (BAG u -18,4 .. -12,1, v 5,8 .. 12,06; mergel, 1951-1955): muren tot NAP +54,3 (3D BAG 54,1..54,4, AHN 54,0..55,1),
// daarop een lage tentvormige voet van 44 graden tot de achtzijdige spits op +55,6 (straal 1,9 m), met de top op +68,0 (AHN-
// piek 67,0 op 0,5 m zonder de dunne punt, haan en kruis; foto's van alle kanten).
const TB=[-18.4,5.8,-12.1,12.06],TC=[(TB[0]+TB[2])/2,(TB[1]+TB[3])/2],TT=nap(54.3);
const shaft=prism(rect(...TB),B,TT);
const skirt=hull([...at(rect(...TB),TT-.05),...oct(TC,1.9,nap(55.6))]);
const spire=hull([...oct(TC,1.9,nap(55.55)),[TC[0],TC[1],nap(68.0)]]);

// ---------- koor en dwarsschip ----------
// Koor (3D BAG): wanden op v -4,8 en 4,1, goten op NAP +37,72/+37,75, nok op v -0,33 op +42,18 (0,987 per m), afgewolfd naar
// de oostwand op u 14,6 (1,0 per m, goot +37,8).
const choir=roofed(rect(6.2,-4.8,14.6,4.1),[[0,nap(37.72),.987],[1,nap(37.8),1.0],[2,nap(37.75),.987]],nap(43));
// Dwarsschip (BAG u 5,8 .. 14,6, v -12,3 .. 11,7): dwarse nok op u 10,2 op NAP +37,04, goten op +33,1 (0,89 per m), aan
// beide uiteinden afgewolfd (1,03 per m, goot +33,15).
const transept=roofed(rect(5.8,-12.3,14.6,11.7),[[0,nap(33.15),1.03],[1,nap(33.1),.89],[2,nap(33.15),1.03],[3,nap(33.1),.89]],nap(38));
// Schoorsteen tegen de noordoosthoek van het koor (AHN 41,6 op 0,5 m; foto's vanuit het oosten en noordoosten).
const chimney=prism(rect(14.3,3.2,15.3,4.2),B,nap(42.0));

// ---------- oostpartij ----------
// Middenbouw achter het koor (BAG u 14,5 .. 18,7, v -2,7 .. 2,0): laag schilddak, nok op NAP +36,9 (3D BAG 36,82..36,86),
// goten op +35,0/+35,2, 0,77 per m; oostschild tot +35,45.
const mid=roofed(rect(14.5,-2.7,18.7,2.0),[[0,nap(35.0),.77],[1,nap(35.45),.76],[2,nap(35.2),.77]],nap(37.5));
// Uitbouw met de nis van het kruisbeeld (BAG u 18,7 .. 20,1, v -2,55 .. 1,98): puntkap met de nok langs de as op NAP +34,57,
// goten op +32,3 (AHN 32,3..34,6, foto vanuit het oosten).
const hood=roofed(rect(18.6,-2.55,20.1,1.98),[[0,nap(32.3),1.0],[2,nap(32.3),1.0]],nap(35));
// Zijvleugels (BAG, 3D BAG): dwars zadeldak met de nok langs v; zuid: nok op u 16,05 op NAP +34,7, goten +33,1 (west) en
// +31,95 (oost), topgevel naar het zuiden; noord: nok op u 16,0 op +34,47, goten +33,12 en +31,9, topgevel naar het noorden.
const wingS=roofed(rect(14.5,-9.75,18.7,-2.7),[[1,nap(31.95),1.05],[3,nap(33.1),1.05]],nap(35.5));
const wingN=roofed(rect(14.5,2.0,18.4,9.3),[[1,nap(31.9),1.07],[3,nap(33.12),.9]],nap(35.5));
// Platte aanbouwen tegen de topgevels van de zijvleugels (3D BAG: NAP +31,6); de noordelijke heeft de zijdeur.
const annexS=prism([[14.5,-12.2],[16.9,-12.2],[16.9,-9.7],[18.7,-9.7],[18.7,-9.2],[14.5,-9.2]],B,nap(31.6));
const annexN=prism(rect(14.5,9.2,16.9,11.6),B,nap(31.6));

let solid=union([nave,...dorms,aisleS,aisleN,west,portal,shaft,skirt,spire,choir,transept,chimney,mid,hood,wingS,wingN,annexS,annexN]);

// ---------- gevelreliëf ----------
const cuts=[];
// Schip: vier rondboogvensters per zijde boven de platte gangen (foto's van het noorden en zuiden; 1,5 m breed, NAP +31,8 tot
// +34,8), op u 3,0 / -0,9 / -4,8 / -8,7.
for(const u of [3.0,-.9,-4.8,-8.7])cuts.push(opening([u,-6.8],S,1.5,nap(31.8),nap(34.8)),opening([u,6.1],N,1.5,nap(31.8),nap(34.8)));
// Westtravee: twee rondboogvensters in de zuidgevel boven de gang (foto van het zuidwesten).
for(const u of [-15.0,-13.3])cuts.push(opening([u,-6.7],S,1.0,nap(32.0),nap(34.3)));
// Westgevel: ingang in het vooruitspringende middendeel en een hoog rondboogvenster in de topgevel (geschat).
cuts.push(opening([-17.1,-.4],W,2.0,nap(28.65),nap(31.6),{depth:.6}),opening([-16.8,-.4],W,1.6,nap(34.0),nap(38.6)));
// Gangen: rechte vensters in de zuidgang (foto van het zuiden), lage vensters in de noordgang.
for(const u of [-10.7,-6.8,-2.9,1.0,4.6])cuts.push(opening([u,-9.4],S,1.0,nap(29.3),nap(30.9),{arch:false}),opening([u,8.75],N,1.0,nap(29.5),nap(30.6),{arch:false}));
// Toren: per zijde twee rondboogvormige galmgaten van 1,0 m (NAP +50,2 tot +53,0, centra 0,75 m uit het midden) en in de
// noordgevel de rondboogdeur (foto's).
for(const d of [-.75,.75]){cuts.push(opening([TB[0],TC[1]+d],W,1.0,nap(50.2),nap(53.0)),opening([TB[2],TC[1]+d],E,1.0,nap(50.2),nap(53.0)),
  opening([TC[0]+d,TB[1]],S,1.0,nap(50.2),nap(53.0)),opening([TC[0]+d,TB[3]],N,1.0,nap(50.2),nap(53.0)))}
cuts.push(opening([TC[0],TB[3]],N,1.6,nap(28.65),nap(31.6),{depth:.5}));
// Dwarsschip: in beide kopgevels drie rondboogvensters (foto's van het noordoosten en zuidoosten).
for(const u of [8.6,10.2,11.8])cuts.push(opening([u,-12.3],S,.9,nap(30.0),nap(32.3)),opening([u,11.7],N,.9,nap(30.0),nap(32.3)));
// Oostpartij: de rondboognis met het kruisbeeld (3,0 m breed, 0,8 m diep), rechte vensters in de oostgevels van de
// zijvleugels, de deur in de noordelijke aanbouw.
cuts.push(opening([20.1,-.28],E,3.0,nap(28.9),nap(33.4),{depth:.8}));
for(const v of [-8.2,-4.3])cuts.push(opening([18.7,v],E,1.6,nap(30.0),nap(31.4),{arch:false}));
for(const v of [4.0,7.6])cuts.push(opening([18.4,v],E,1.6,nap(30.0),nap(31.4),{arch:false}));
cuts.push(opening([15.7,11.6],N,1.2,nap(28.65),nap(30.9),{arch:false,depth:.4}));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de westgevel, de toren, de gangen, het dwarsschip, de aanbouwen en de oostpartij
// (AHN-DTM 28,6..28,8 rondom).
const gp=[[-17.9,-3.5],[-17.9,3.0],[-19.2,9.0],[-15.2,12.9],[-6,9.6],[2,9.6],[10.2,12.5],[15.7,12.4],[21.0,-.3],[19.5,-6.0],[15.7,-13.0],[10.2,-13.1],[-3,-10.2],[-12,-10.2]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'St. Jacobus de Meerderekerk Hunsel',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.1640100000051547'],description:'Bakstenen zaalkerk (1839, uitgebreid 1925-1926) met breed schip onder zadeldak met dakkapellen, platte gangen, lager westtravee, mergelen toren in de noordwesthoek (herbouwd 1951-1955) met tentvoet en achtzijdige spits, koor met afgewolfd zadeldak, dwarsschip met schilddak, middenbouw met kruisbeeldnis, zijvleugels, aanbouwen en schoorsteen; oorsprong op RD 184668/355493 in het schip, X-as op -17 graden naar het koor.',realWorld:{groundNapM:G,naveRidgeNapM:44.43,naveEaveNapM:37.8,naveRoofSlopeDeg:45.6,westBayRidgeNapM:41.72,aisleTopNapM:31.4,choirRidgeNapM:42.18,choirEaveNapM:37.75,transeptRidgeNapM:37.04,transeptEaveNapM:33.1,eastBlockRidgeNapM:36.9,wingRidgeNapM:34.7,towerM:[6.3,6.26],towerTopNapM:54.3,spireTopNapM:68.0,built:'schip 1839, uitbreiding 1925-1926 (J.Th.J. Cuypers), toren 1951-1955 (J. Franssen)'},sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/22870','https://reliwiki.nl/index.php/Hunsel,_Jacobusstraat_14_-_Jacobus_de_Meerdere','https://commons.wikimedia.org/wiki/Category:Sint_Jacobuskerk_(Hunsel)','https://www.openstreetmap.org/way/54205317','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1640100000051547','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
