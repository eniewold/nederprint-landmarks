import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Damkerk in Hoogezand, Hoofdstraat (aan het Winschoterdiep): eenvoudige zaalkerk uit 1669 (in 1734 verbouwd en uitgebreid) onder
// een hoog schilddak met een korte nok (dak van 1926), steunberen, rondboogvensters en twee omlijste rondboogingangen in de noordgevel;
// geen toren (de klokkenstoel staat bij de begraafplaats). Voor het midden van de westgevel een hoger, smal bouwdeel met een eigen
// zadeldak en een topgevel naar het plein. Tegen de noordoosthoek de pastorie (rijksmonument 22264): een bouwlaag onder een schilddak
// met in de westgevel een Vlaamse topgevel met een dwarskap en twee schoorstenen op de nok. Langs de oostzijde een lange lage vleugel
// met een rood pannen dak (nok noord-zuid, schilden aan beide einden, westdakvlak doorgetrokken tot 1,75 m boven het maaiveld) en een
// schoorsteen op het zuidschild. Alles is BAG-pand 0018100000010787 (rijksmonumenten 22263 en 22264).
// Stelsel: u langs de lange gevels van de kerkzaal (RD 2,9 graden vanaf oost, uit de BAG-contour), v haaks naar links (noord);
// (u, v) = (0, 0) is de oorsprong op RD 246582,4 / 576049,2, het midden van de zaal onder de nok. z boven NAP +2,35, het laagste
// maaiveld rond het pand (AHN-DTM oostzijde 2,2..2,4, waar ook twee maaiveldpunten liggen; plein en binnenplaats 2,6..2,7).
// Dakvlakken als planvergelijkingen z = a u + b v + c (NAP), gefit op het AHN4-DSM (0,5 m) en gecontroleerd tegen de 3D BAG (LoD2.2).
const slug='damkerk-hoogezand',B=-.3,G=2.35,A=2.9*Math.PI/180,axis=[+Math.cos(A).toFixed(6),+Math.sin(A).toFixed(6)],O=[246582.4,576049.2];
const nap=z=>+(z-G).toFixed(3);
// Vlak in NAP-hoogtes omzetten naar modelhoogtes.
const P=(a,b,c)=>[a,b,c-G];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const box=(u0,v0,u1,v1,z1,z0=B)=>prism(rect(u0,v0,u1,v1),z0,z1);

// Kerkzaal: muren u -11,03..11,1 en v -7,63..8,06; oostmuur onder de oostvleugel. Schilddak met nok NAP +16,55 van u -3,98 tot 2,52
// op v 0,16: zuid 1,031 (45,9 graden), noord 1,018, west 1,175 (49,6 graden), oost 1,06; goten NAP +8,3..8,5.
const HW=-11.03,HE=11.1,HS=-7.63,HN=8.06;
const hallPlanes=[P(0,1.031,16.39),P(0,-1.018,16.71),P(1.175,0,21.23),P(-1.06,0,19.22)];
const hall=roofed(rect(HW,HS,HE,HN),hallPlanes);
// Kroonlijst langs west-, zuid- en noordgevel: 0,35 m uitstek onder de dakvoet, onderkant als kraag van 45 graden.
const CO=.35,cz=nap(7.6);
const corniceOuter=rect(HW-CO,HS-CO,HE,HN+CO),corniceInner=rect(HW,HS,HE,HN);
const cornice=union([
  roofed(corniceOuter,hallPlanes).trimByPlane([0,0,1],cz),
  hull([...corniceInner.map(([u,v])=>[u,v,cz-CO]),...corniceOuter.map(([u,v])=>[u,v,cz])]),
]);
// Steunberen (BAG: 0,57 x 0,8 m) tot 5,5 m boven het maaiveld met een afzaat van 45 graden.
const buttress=(uc,v0,dir)=>{const w=.3,d=.8,z1=5.0,p=[];for(const u of [uc-w,uc+w]){p.push([u,v0,B],[u,v0+dir*d,B],[u,v0+dir*d,z1],[u,v0,z1+d])}return hull(p)};
const buttresses=[buttress(-3.95,HS,-1),buttress(2.35,HS,-1),buttress(-3.99,HN,1),buttress(2.53,HN,1)];
// Westbouw voor het midden van de westgevel: u -13,92..-11,03, v -2,11..2,41; zadeldak met nok NAP +12,43 op v 0,29
// (34 graden), goten NAP +10,8..11,0; de kap loopt door tot in het westschild van de zaal (u -7,4).
const westwing=roofed(rect(-13.92,-2.11,-7.3,2.41),[P(0,.685,12.23),P(0,-.678,12.62)]);
// Pastorie: u 4,45..15,2, v 8,06..22,36; schilddak met nok NAP +12,6 op u 9,91 van v 12,4 tot 17,8; west- en oostvlak 1,05,
// noordschild 1,249, zuidschild 1,3; goten NAP +6,9..7,2.
const pastPoly=[[4.57,8.06],[15.2,8.06],[15.2,9.85],[15.06,22.36],[4.38,22.29],[4.45,17.51],[4.52,13.07]];
const pastorie=roofed(pastPoly,[P(1.053,0,2.17),P(-1.049,0,23.04),P(0,-1.249,34.86),P(0,1.3,-3.52)]);
// Dwarskap achter de topgevel: nok NAP +12,75 op v 14,45 tot de hoofdnok, helling 1,45 (55 graden).
const XV=14.45;
const cross=roofed(rect(4.48,11.4,9.95,17.5),[P(0,1.45,12.75-1.45*XV),P(0,-1.45,12.75+1.45*XV)]);
// Vlaamse topgevel in de westgevel: 4,3 m breed, 0,3 m voor de gevel, met klauwstukken en een bekroning tot NAP +13,5.
const gableProfile=[[12.35,B+G],[16.55,B+G],[16.55,9.9],[15.9,10.6],[15.75,11.9],[15.25,12.5],[14.95,13.5],[13.95,13.5],[13.65,12.5],[13.15,11.9],[13.0,10.6],[12.35,9.9]];
const topgevel=hull(gableProfile.flatMap(([v,z])=>[[4.15,v,z-G],[4.85,v,z-G]]));
// Schoorstenen op de nok van de pastorie (AHN: NAP +13,9).
const chimneys=[box(9.5,12.45,10.4,13.35,nap(14.0),nap(11.5)),box(9.45,17.45,10.35,18.35,nap(14.0),nap(11.5))];
// Oostvleugel: u 7,0..18,25, v -15,79..8,63; nok NAP +10,04 op u 14,09; westvlak 0,816 (39 graden, goot NAP +4,25 op u 7),
// oostvlak 0,828, zuidschild 1,6 en noordschild 1,506.
const eastPoly=[[7.0,-14.40],[8.54,-14.43],[8.54,-14.94],[14.05,-15.02],[14.04,-15.73],[17.88,-15.79],[18.25,8.63],[7.0,8.63]];
const eastwing=roofed(eastPoly,[P(.816,0,-1.46),P(-.828,0,21.70),P(0,1.6,30.2),P(0,-1.506,19.93)]);
// Plat tussenlid tussen oostvleugel en pastorie (NAP +6,0) en de schoorsteen op het zuidschild (AHN: NAP +10,6).
const link=box(15.0,8.0,18.25,9.9,nap(6.0));
const eastChimney=box(13.45,-14.35,14.55,-12.3,nap(10.9),nap(7.0));
let solid=union([hall,cornice,...buttresses,westwing,pastorie,cross,topgevel,...chimneys,eastwing,link,eastChimney]);

// Vensters en deuren als blinde nissen van 0,35 m (rondboog: spitse 45-gradenbovenkant; recht: bovenkant 45 graden naar binnen).
// face: 'u-' / 'u+' / 'v-' / 'v+' = buitenkant van een gevel op u = c of v = c; s = midden langs de gevel; z in m boven het maaiveld.
const niche=(face,c,s,w,z0,z1,depth=.35,top='arch')=>{const r=w/2,o=.1,p=[];const prof=top==='arch'?[[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]:[[-r,z0],[r,z0],[r,z1],[-r,z1]];
  const sg=face[1]==='-'?1:-1,d0=c-sg*o,d1=c+sg*depth;
  for(const [a,b] of prof)for(const d of [d0,d1]){const bz=top==='flat'&&b===z1&&d===d1?z1-depth-o:b;p.push(face[0]==='u'?[d,s+a,bz]:[s+a,d,bz])}return hull(p)};
// Omlijsting van een ingang: 2,4 m breed, 0,2 m voor de gevel, bovenkant 45 graden schuin terug.
const surround=(face,c,s)=>{const w=1.2,d=.2,z1=3.6,sg=face[1]==='-'?-1:1,p=[];for(const a of [-w,w])for(const [dd,zz] of [[0,B],[d,B],[d,z1],[0,z1+d]]){const dv=c+sg*dd;p.push(face[0]==='u'?[dv,s+a,zz]:[s+a,dv,zz])}return hull(p)};
solid=union([solid,surround('v+',HN,1.0),surround('v+',HN,-5.5)]);
const cuts=[];
// Kerkzaal noord: vensters op u 3,6 / -1,6 / -8,4 en twee rondboogdeuren op u 1,0 en -5,5 (RCE-foto's 20114838 en 20413022).
for(const uc of [3.6,-1.6,-8.4])cuts.push(niche('v+',HN,uc,1.5,2.1,5.0));
for(const uc of [1.0,-5.5])cuts.push(niche('v+',HN+.2,uc,1.5,0,2.9));
// Kerkzaal zuid: vier vensters (RCE 20413025).
for(const uc of [-8.4,-5.4,-0.8,5.6])cuts.push(niche('v-',HS,uc,1.5,2.1,5.0));
// Westgevel: een venster aan weerszijden van de westbouw; in de zijkanten van de westbouw een klein rondboogvenster.
for(const vc of [-4.9,5.2])cuts.push(niche('u-',HW,vc,1.5,2.1,5.0));
cuts.push(niche('v-',-2.11,-12.4,.8,3.0,4.9),niche('v+',2.41,-12.4,.8,3.0,4.9));
// Pastorie west: vier zesruitsvensters, de deur onder de topgevel en twee vensters in de topgevel (RCE 20114947).
for(const vc of [20.2,17.7,11.5,9.3])cuts.push(niche('u-',4.45,vc,1.2,1.2,3.7,.35,'flat'));
cuts.push(niche('u-',4.15,14.45,1.3,0,3.2,.35,'flat'));
for(const vc of [13.75,15.15])cuts.push(niche('u-',4.15,vc,.9,5.0,6.6,.35,'flat'));
// Pastorie noord: vier vensters; oost: vier vensters (geschat).
for(const uc of [13.9,11.6,9.7,6.2])cuts.push(niche('v+',22.33,uc,1.2,1.2,3.7,.35,'flat'));
for(const vc of [11.5,14.5,17.5,20.3])cuts.push(niche('u+',15.15,vc,1.2,1.2,3.7,.35,'flat'));
// Oostvleugel zuid: deur en twee vensters (RCE 20413033).
cuts.push(niche('v-',-14.98,9.6,1.1,0,2.4,.35,'flat'));
for(const uc of [11.6,13.0])cuts.push(niche('v-',-15.0,uc,1.0,1.2,2.6,.35,'flat'));
solid=solid.subtract(union(cuts));

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(downFaces(solid,B));
const gs=[[-8,-8.9],[0,-8.9],[5,-8.6],[-14.7,0],[-11.8,-5.5],[-11.8,5.5],[-8,9.0],[-1,9.0],[3.7,11],[3.7,19.5],[10,23.1],[11,-15.9],[19,0],[19,4]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Damkerk Hoogezand',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gs,replacesBuildings:['NL.IMBAG.Pand.0018100000010787'],
  description:'Zaalkerk uit 1669 onder een hoog schilddak met steunberen, een hogere westbouw met zadeldak, de aangebouwde pastorie met Vlaamse topgevel en een lage oostvleugel; oorsprong in het midden van de zaal onder de nok, +X langs de lange gevels (oost), noordgevel met de ingangen naar +Y.',
  realWorld:{groundNapM:G,hallRidgeNapM:16.55,hallEavesNapM:[8.3,8.5],hallSizeM:[22.1,15.7],roofPitchDeg:[46,50],westWingRidgeNapM:12.43,pastorieRidgeNapM:12.6,topgevelNapM:13.5,eastWingRidgeNapM:10.04,builtYear:1669,enlarged:1734,roofRenewed:1926},
  sources:['https://nl.wikipedia.org/wiki/Damkerk_(Hoogezand)','https://monumentenregister.cultureelerfgoed.nl/monumenten/22263','https://monumentenregister.cultureelerfgoed.nl/monumenten/22264','https://commons.wikimedia.org/wiki/Category:Damkerk_(Hoogezand)','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0018100000010787','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
