import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Franciscus van Assisiëkerk Heerlen (Laanderstraat 33): rooms-katholieke kerk uit 1922-1923 naar een expressionistisch,
// neogotisch ontwerp van P.G. Buskens; sinds 2016 aan de eredienst onttrokken, geen rijksmonument. Driebeukige basiliek van baksteen
// met zeer steile leien daken (60°) en een dakruiter met een vierkante naald; een lager en smaller ingangsportaal met een zuilengang
// van drie spitsbogen en een groot traceervenster, geflankeerd door twee lage puntgevels; aan de koorzijde een iets lagere laatste
// travee, een dwarse sacristievleugel over de volle breedte en een smal, laag koor dat daar doorheen steekt. Steunberen boven de
// zijbeuken met schuine koppen, lichtbeuk met spitsboogvensters, aan de straatkant een dwarsarm met drie lancetten en een portaaltje.
// Stelsel: u langs de nok van het koor (zuidwest) naar de ingang (noordoost), 56,7° vanaf oost (BAG-gevels 56,7 en 146,7°, 3D BAG-
// dakvlakken op azimut -57 en 123); v haaks naar het noordwesten (Laanderstraat); (0, 0) op RD 196118,71 / 322204,53 op de nok van
// het schip. z boven NAP +104,1 (AHN-DTM: 104,0..104,4 aan de straatkant, 105,4..105,6 aan de zuidoostkant en voor de ingang).
const slug='sint-franciscus-van-assisiekerk-heerlen',B=-1.5,G=104.1,O=[196118.71,322204.53],ANG=56.7*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
// Prisma op een veelhoek, afgesneden door dakvlakken z = a u + b v + c.
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Zadeldak langs u (nok op v = vc) of langs v (nok op u = uc) boven een rechthoek, met muren tot de goot E.
const gableU=(u0,u1,v0,v1,vc,R,k,E)=>union([prism(rect(u0,v0,u1,v1),B,E),roofed(rect(u0,v0,u1,v1),[[0,k,R-k*vc],[0,-k,R+k*vc]])]);
const gableV=(u0,u1,v0,v1,uc,R,k,E)=>union([prism(rect(u0,v0,u1,v1),B,E),roofed(rect(u0,v0,u1,v1),[[k,0,R-k*uc],[-k,0,R+k*uc]])]);

// Schip (BAG-lichtbeukmuren op v ±9,15): zadeldak van 60,4° (AHN 1,76 per m, 3D BAG 59,9..60,1°) met de nok op NAP +128,2
// (AHN 128,1..128,3, 3D BAG 128,16); de muren eindigen op +114,26 met een goot van 1,2 m buiten de dakvoet (AHN-vlak 114,26).
const W=9.15,K=1.76,NU=[-12.2,17.3],R=nap(128.2),E=nap(114.26);
const nave=gableU(NU[0],NU[1],-W,W,0,R,K,E);
// Laatste travee aan de koorzijde (u -17,2..-12,2): even breed, nok 2,4 m lager op +125,8, muren tot +111,7.
const choirBay=gableU(-17.2,NU[0]+.1,-W,W,0,nap(125.8),K,nap(111.7));
// Dwarse sacristievleugel over de volle breedte (BAG u -22,8..-16,6, v -17,68..13,45): nok langs v op u -19,7 en NAP +114,2,
// dakvlakken van 60° (3D BAG 59,9..60,6°), goten op +109,2.
const wing=gableV(-22.8,-16.6,-17.68,13.45,-19.7,nap(114.2),1.73,nap(109.2));
// Koor dat door de vleugel steekt (BAG-uitbouw tot u -23,5, v -4,55..4,65): nok langs u op +116,35, dakvlakken van 60°, goten +108,3.
const choir=gableU(-23.5,-17.2,-4.55,4.65,0,nap(116.35),1.75,nap(108.3));
// Platte aanbouwen in de hoeken van het koor (3D BAG +108,9) en aan de zuidoostkant van het schip (+109,4, met de gang naar de pastorie).
const annexes=[prism(rect(-16.6,9,-11.9,13.45),B,nap(108.9)),prism(rect(-16.6,-17.68,-11.6,-9),B,nap(108.9)),
  prism(rect(-11.7,-14.85,3.6,-11.3),B,nap(109.4)),prism(rect(0,-19.77,3.6,-14.7),B,nap(109.4))];
// Zijbeuken (BAG-buitenmuren v 11,43 en -11,45): platte daken op +110,4 (AHN, 3D BAG 110,2..110,6).
const aisles=[prism(rect(-11.9,W-.1,NU[1],11.43),B,nap(110.4)),prism(rect(NU[0],-11.45,NU[1],-W+.1),B,nap(110.4))];
// Aanbouwen aan de zijbeuken: lessenaarsdaken (3D BAG 59..63°) en een plat kapelletje, een portaaltje en een dwarsarm met
// zadeldaken langs v (3D BAG-nokken +109,9 en +110,0, dakvlakken van 60°).
const lean=(u0,u1,v0,v1,zIn,zOut)=>{const s=(zOut-zIn)/(v1-v0);return union([prism(rect(u0,v0,u1,v1),B,Math.min(zIn,zOut)),roofed(rect(u0,v0,u1,v1),[[0,s,zIn-s*v0]])])};
const sideParts=[
  prism(rect(-8.56,11,-3.71,13.1),B,nap(108.3)),                                 // kapellen aan de straatkant
  gableV(.52,3.77,11,14.93,2.15,nap(109.9),1.7,nap(107.2)),                      // portaaltje met puntgevel
  lean(8.17,12.97,11,13.14,nap(110.0),nap(106.6)),                               // lessenaarsdak noordwest
  gableV(12.97,16.3,11,15.25,14.63,nap(110.0),1.82,nap(107.0)),                  // dwarsarm met drie lancetten
  lean(8.05,12.8,-13.1,-11.0,nap(107.0),nap(109.8)),                             // lessenaarsdak zuidoost
];
// Ingangspartij: lager en smaller portaal (BAG tot u 21,6, v ±5,6) met een zadeldak van 58,6° tot +121,4 (AHN 121,5, 3D BAG
// 121,1..122,0) en goten op +112,2; zuilengang van drie spitsbogen ervoor (u tot 22,6) met een plat dak op +110,8; hoekpijlers tot
// de goot; links en rechts een lage puntgevel (BAG tot u 22,5 en 22,7) met de nok langs u op +112,55 en goten op +108,2.
const portal=gableU(NU[1]-.1,21.6,-5.6,5.6,0,nap(121.4),1.64,nap(112.2));
const porch=prism(rect(21,-4.4,22.6,4.4),B,nap(110.8));
const piers=[prism(rect(NU[1],5.5,22.4,6.6),B,nap(112.5)),prism(rect(NU[1],-6.6,22.4,-5.5),B,nap(112.5))];
const sideGables=[gableU(NU[1]-.1,22.7,6.5,13.2,9.7,nap(112.55),1.27,nap(108.2)),gableU(NU[1]-.1,22.5,-13.2,-6.5,-9.7,nap(112.55),1.27,nap(108.2))];
// Steunberen boven de zijbeuken (AHN-pieken op u -12,25..16,5, steek 4,1 m): 1 m dik, kop op +114,6 tot 1 m buiten de lichtbeuk,
// dan steil (70°) omlaag naar de zijbeukmuur.
const PU=[-12.25,-8,-4,0,4,8.25,12.25,16.5];
const buttress=(u,s)=>{const pts=[];for(const du of [-.5,.5])for(const [v,z] of [[W-.2,nap(108.6)],[W-.2,nap(114.6)],[W+1,nap(114.6)],[11.4,nap(111.0)],[11.4,nap(108.6)]])pts.push([u+du,s*v,z]);return hull(pts)};
const buttresses=PU.flatMap(u=>[buttress(u,1),buttress(u,-1)]);
// Dakruiter (AHN-blok u 1..3,5, v -1,2..1,3, top +130,4..130,9): vierkante leien kast van 2,6 m tot +130,6, kroonlijst op een kraag
// van 45°, vierkante naald tot +137,4 (foto's: naald 3,5 keer zo hoog als de kast boven de nok; AHN-maximum 136,6).
const DC=[2.25,.1],DZ=nap(130.6),dr=(c,h)=>rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h),at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const turret=[prism(dr(DC,1.3),R-3,DZ),hull([...at(dr(DC,1.3),DZ-.3),...at(dr(DC,1.6),DZ),...at(dr(DC,1.6),DZ+.15)]),
  hull([...at(dr(DC,1.3),DZ+.1),[DC[0],DC[1],nap(137.4)]])];

let solid=union([nave,choirBay,wing,choir,...annexes,...aisles,...sideParts,portal,porch,...piers,...sideGables,...buttresses,...turret]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1; spitsboog (puntig) of recht, met een plafond dat onder
// 45° de muur in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.35,out=.1,arch='pointed'}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=arch==='pointed'?[[-r,z0,0],[r,z0,0],[r,z1-r*1.2,1],[0,z1,1],[-r,z1-r*1.2,1]]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const NW=[0,1],SE=[0,-1],NE=[1,0],SW=[-1,0],cuts=[];
// Lichtbeuk: een spitsboogvenster (tweelicht) per travee boven de zijbeukdaken, aan beide kanten.
const bays=PU.slice(1).map((u,i)=>(u+PU[i])/2);
for(const u of bays)for(const [v,n] of [[W,NW],[-W,SE]])cuts.push(opening([u,v],n,2.0,nap(110.9),nap(113.8)));
// Zijbeuken: een venster per vrije travee (foto's van het noorden en noordoosten).
for(const u of [-10.1,-2,6.1])cuts.push(opening([u,11.43],NW,1.8,nap(106.4),nap(109.0)));
for(const u of [6.1,14.4])cuts.push(opening([u,-11.45],SE,1.8,nap(107.2),nap(109.6)));
// Dwarsarm aan de straat: drie lancetten als één nis boven een spitsboogdeur; portaaltje: deur in de puntgevel.
cuts.push(opening([14.63,15.25],NW,2.2,nap(106.9),nap(109.0)),opening([14.63,15.25],NW,1.3,nap(104.1),nap(106.4),{depth:.5}));
cuts.push(opening([2.15,14.93],NW,1.4,nap(104.1),nap(106.9),{depth:.5}));
// Ingang: drie spitsbogen van de zuilengang (0,9 m diep), het traceervenster in de portaalgevel, het galmgat in de top van de
// schipgevel en de lancetgroepen en vensters in de lage puntgevels.
for(const v of [-2.9,0,2.9])cuts.push(opening([22.6,v],NE,2.2,nap(105.9),nap(109.9),{depth:.9}));
cuts.push(opening([21.6,0],NE,5.4,nap(112.0),nap(117.6),{depth:.4}));
cuts.push(opening([NU[1],0],NE,1.4,nap(122.4),nap(124.3)));
for(const [u,s] of [[22.7,1],[22.5,-1]])cuts.push(opening([u,s*9.7],NE,2.6,nap(106.4),nap(109.0)),opening([u,s*7.5],NE,.9,nap(106.6),nap(108.0)));
// Sacristievleugel: een venster in beide kopgevels.
cuts.push(opening([-19.7,13.45],NW,1.6,nap(106.0),nap(108.8)),opening([-19.7,-17.68],SE,1.6,nap(106.6),nap(108.8)));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de straatgevel van de zijbeuk, de dwarsarm, de ingang, de lage puntgevels, de zuidoostgevels
// en de kopgevels van de sacristievleugel (AHN-DTM 104,0 aan de straatkant tot 105,6 voor de ingang). Niet voor de keldertrap
// aan de straat (u 6, NAP +102,9) en niet voor het koor (verdiepte koer op NAP +103,2). De onderkant ligt 1,5 m onder het
// modelmaaiveld, zodat de voet ook in die koer en boven de keldertrap niet zweeft (PDOK-maaiveld daar tot 1,1 m onder +104,1).
const gp=[[-10,12.3],[-2,12.3],[14.6,16.1],[23.4,0],[23.5,9.7],[23.4,-9.7],[-19.7,14.3],[-19.7,-18.5],[6.1,-12.3],[14.4,-12.3],[-5,-15.7]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Franciscus van Assisiëkerk Heerlen',origin:O,xAxis:axis,groundOffsetMetres:0,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0917100000036650'],description:'Expressionistisch-neogotische basiliek van P.G. Buskens (1922-1923) met steile leien daken en een dakruiter met vierkante naald, een lager ingangsportaal met zuilengang en traceervenster tussen twee lage puntgevels, steunberen boven de zijbeuken, een lagere koortravee, een dwarse sacristievleugel en een smal koor; oorsprong op de nok van het schip, X-as langs de nok van het koor (zuidwest) naar de ingang (noordoost).',realWorld:{groundNapM:G,naveRidgeNapM:128.2,naveEaveNapM:114.26,roofSlopeDeg:60.4,naveM:[29.5,18.3],aisleRoofNapM:110.4,choirBayRidgeNapM:125.8,wingRidgeNapM:114.2,choirRidgeNapM:116.35,portalRidgeNapM:121.4,porchTopNapM:110.8,sideGableRidgeNapM:112.55,turretTopNapM:130.6,spireTopNapM:137.4,spireTopAhnNapM:136.6,lengthM:46.1,built:'1922-1923, P.G. Buskens'},sources:['https://archimon.nl/limburg/heerlen.html','https://www.dbnl.org/tekst/sten009monu08_01/sten009monu08_01_0060.php','https://clavis.bisdom-roermond.org/pdf/2330','https://commons.wikimedia.org/wiki/Category:Sint-Franciscus_van_Assisi%C3%ABkerk,_Heerlen','https://www.openstreetmap.org/way/280310665','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0917100000036650','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
