import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Wierdekerk in Sauwerd, Kerkstraat 11: neogotische kerk zonder toren uit 1898 (Kuiler en Drewes), gebouwd als Gereformeerde
// Kerk, nu PKN (Adorp-Wetsinge-Sauwerd). Kruisvormig: een schip noord-zuid en een westvleugel met de ingangsgevel aan de straat,
// alle met zadeldaken van 44 graden en nok NAP +11,45, en een kortere, lagere oostvleugel (nok NAP +10,45). Op elke topgevel een
// schoorsteen. Voor de westgevel een portaal met zadeldak, langs de gevels steunberen met een schuine afzaat.
// Tegen de oost- en zuidzijde liggen een lage vleugel met zadeldak, een plat afgedekte tussenbouw en zaal 't Olden-huis (1988)
// met twee zadeldaken; die horen bij hetzelfde BAG-pand 0053100000001339 en staan daarom in het model.
// Stelsel: u langs de westvleugel (RD 0,87 graden vanaf oost, uit de BAG-contour), v haaks naar links (noord).
// (u, v) = (0, 0) ligt midden in het schip, op RD 231347,2 / 590387,2.
// z boven NAP +1,45, het laagste maaiveld rond de kerk (AHN-DTM: noord en oost 1,45..1,55, west 1,5..1,8; ten zuidoosten van de
// zaal 1,0..1,15, de onderkant loopt daarom tot 0,8 m onder de modelnul).
// Dakvlakken als planvergelijkingen, gefit op de 3D BAG (LoD2.2) en gecontroleerd tegen het AHN4-DSM (0,5 m).
const slug='wierdekerk-pkn-sauwerd',B=-0.8,G=1.45,A=0.87*Math.PI/180,axis=[+Math.cos(A).toFixed(6),+Math.sin(A).toFixed(6)],O=[231347.2,590387.2];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const box=(u0,v0,u1,v1,z1,z0=B)=>prism(rect(u0,v0,u1,v1),z0,z1);
// Zadeldak met de nok langs u (op v = r) of langs v (op u = r), helling k, nokhoogte h (NAP).
const ridgeU=(r,h,k)=>[[0,-k,nap(h)+k*r],[0,k,nap(h)-k*r]];
const ridgeV=(r,h,k)=>[[-k,0,nap(h)+k*r],[k,0,nap(h)-k*r]];
const K=0.96,R=11.45;

// Schip: muren u -3,95..3,95 (BAG), van de zuidgevel v -8,22 tot de noordgevel v 8,29. Nok NAP +11,45 op u -0,1 (3D BAG
// 11,43..11,45, AHN 11,3..11,4), dakvlakken 0,96 (44 graden), goten NAP +7,6..7,75.
const UR=-0.1;
const nave=roofed(rect(-3.95,-8.22,3.95,8.29),ridgeV(UR,R,K));
// Westvleugel met de ingangsgevel: muren v -3,95..4,07, westgevel u -10,55; nok NAP +11,45 op v 0,1.
const VR=0.1;
const west=roofed(rect(-10.55,-3.95,-3.9,4.07),ridgeU(VR,R,K));
// Portaal midden voor de westgevel: 2,85 x 1,2 m (BAG), zadeldak van 45 graden met nok NAP +5,78 (3D BAG 5,72..5,83).
const porch=roofed(rect(-11.75,-1.42,-10.5,1.42),ridgeU(0,5.78,1.0));
// Oostvleugel achter de preekstoel: u 3,8..6,3, muren v -2,05..2,05 (BAG noordmuur 2,0), nok NAP +10,45 op v 0 (3D BAG en AHN).
const east=roofed(rect(3.8,-2.05,6.3,2.05),ridgeU(0,10.45,K));
// Schoorstenen op de vier topgevels (AHN west NAP +12,4, noord 12,3, zuid 12,5; oost door een boom niet meetbaar, geschat).
const chim=[box(-10.55,VR-.5,-9.65,VR+.5,nap(12.5),nap(9.0)),box(UR-.5,7.39,UR+.5,8.29,nap(12.4),nap(9.0)),
  box(UR-.5,-8.22,UR+.5,-7.32,nap(12.5),nap(9.0)),box(5.45,-.45,6.3,.45,nap(11.5),nap(8.5))];
// Lage vleugel ten zuiden van de oostvleugel (3D BAG): u 3,9..10,15, v -6,8..-1,8, nok NAP +6,7 op v -3,72; zuidvlak 36 graden
// tot NAP +4,47, noordvlak 38 graden tot NAP +5,15.
const lowWing=roofed([[3.9,-6.8],[9.2,-6.8],[9.2,-6.23],[10.1,-6.23],[10.15,-1.8],[3.9,-1.8]],[[0,0.73,nap(6.7)+0.73*3.72],[0,-0.79,nap(6.7)-0.79*3.72]]);
// Plat afgedekte tussenbouw (NAP +4,5) tussen kerk en zaal, met de schuine entreepartij aan de westkant.
const link=prism([[-1.44,-8.0],[-1.40,-9.80],[-4.11,-11.73],[-3.23,-12.96],[-1.16,-12.96],[-1.13,-14.3],[5.6,-14.3],[5.6,-10.4],[9.2,-10.4],[9.2,-6.6],[3.9,-6.6],[3.9,-8.0]],B,nap(4.5));
// Zaal 't Olden-huis (1988): oost-westvleugel u -1,1..8,0, v -19,04..-14,25 met nok NAP +6,84 op v -16,83 (42 graden), en een
// noord-zuidvleugel u 5,5..10,0, v -20,05..-10,6 met nok NAP +6,72 op u 8,1 (40 graden).
const hallEW=roofed(rect(-1.1,-19.04,8.0,-14.25),ridgeU(-16.83,6.84,0.89));
const hallNS=roofed(rect(5.5,-20.05,10.0,-10.6),ridgeV(8.1,6.72,0.85));

// Steunberen 0,6 m breed en 0,4 m voor de gevel tot 4,0 m boven het maaiveld, met een afzaat van 45 graden (foto's west- en
// zuidzijde; de noordzijde is aangenomen gelijk aan de zuidzijde).
const buttress=(face,c,s,z1=4.05)=>{const w=.3,d=.4,sg=face[1]==='-'?-1:1,p=[];for(const a of [-w,w])for(const [dd,zz] of [[-.1,B],[d,B],[d,z1],[-.1,z1+d+.1]]){const dv=c+sg*dd;p.push(face[0]==='u'?[dv,s+a,zz]:[s+a,dv,zz])}return hull(p)};
const buttresses=[
  buttress('u-',-10.55,-3.6),buttress('u-',-10.55,3.72),
  buttress('v-',-3.95,-10.2),buttress('v-',-3.95,-8.3),buttress('v+',4.07,-10.2),buttress('v+',4.07,-8.3),
  buttress('u-',-3.95,-7.87),buttress('u-',-3.95,7.94),buttress('v-',-8.22,-3.6),buttress('v+',8.29,-3.6),buttress('v+',8.29,3.6),
  buttress('u+',3.95,7.94),buttress('v+',2.05,5.95),
];
let solid=union([nave,west,porch,east,...chim,lowWing,link,hallEW,hallNS,...buttresses]);

// Vensters en deuren als blinde nissen van 0,35 m met een spitse bovenkant (45 graden).
// face: 'u-' / 'u+' / 'v-' / 'v+' = buitenkant van een gevel op u = c of v = c; s = midden langs de gevel; z boven de modelnul.
const niche=(face,c,s,w,z0,z1,depth=.35)=>{const r=w/2,o=.1,p=[];const prof=[[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]];
  const sg=face[1]==='-'?1:-1,d0=c-sg*o,d1=c+sg*depth;
  for(const [a,b] of prof)for(const d of [d0,d1])p.push(face[0]==='u'?[d,s+a,b]:[s+a,d,b]);return hull(p)};
const oculus=(face,c,s,zc,r,depth=.35)=>{const o=.1,sg=face[1]==='-'?1:-1,p=[];for(const [a,b] of [[-r,0],[r,0],[0,-r],[0,r]])for(const d of [c-sg*o,c+sg*depth])p.push(face[0]==='u'?[d,s+a,zc+b]:[s+a,d,zc+b]);return hull(p)};
const g=h=>+(h+1.5-G).toFixed(3); // hoogte boven het maaiveld van de kerk (NAP +1,5) naar modelhoogte
const tall=(f,c,s)=>niche(f,c,s,1.15,g(1.8),g(5.0)),upper=(f,c,s)=>niche(f,c,s,0.8,g(5.9),g(7.9));
const cuts=[];
// Westgevel: twee spitsboogvensters naast het portaal, twee vensters in de gevelspits met blinde spitsboognissen ernaast,
// de deur met boog in het portaal.
cuts.push(tall('u-',-10.55,-2.6),tall('u-',-10.55,2.72),upper('u-',-10.55,VR-.9),upper('u-',-10.55,VR+.9));
cuts.push(niche('u-',-10.55,VR-2.15,.7,g(5.0),g(7.2)),niche('u-',-10.55,VR+2.15,.7,g(5.0),g(7.2)));
cuts.push(niche('u-',-11.75,0,1.3,g(0),g(3.0)));
// Zij- en langsgevels: één spitsboogvenster per travee (zuid- en westzijde van foto's, noordzijde gespiegeld).
cuts.push(tall('v-',-3.95,-6.1),tall('v+',4.07,-6.1),tall('u-',-3.95,-6.1),tall('u-',-3.95,6.2),tall('u+',3.95,5.2));
// Topgevels van het schip: spitsboogvensters onder en twee vensters in de gevelspits; zuid rechts achter de tussenbouw.
cuts.push(tall('v-',-8.22,-2.25),upper('v-',-8.22,UR-.9),upper('v-',-8.22,UR+.9));
cuts.push(tall('v+',8.29,-2.25),tall('v+',8.29,2.1),upper('v+',8.29,UR-.9),upper('v+',8.29,UR+.9));
// Oostgevel van de oostvleugel (geen foto): één spitsboognis, geschat.
cuts.push(tall('u+',6.3,0));
// Zaal: ruitvormig venster in de westgevel (op de foto zeshoekig).
cuts.push(oculus('u-',-1.1,-16.83,nap(5.6),.6));
solid=solid.subtract(union(cuts));

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(downFaces(solid,B));
// Maaiveldpunten 0,5..1 m buiten de muren rond de kerk (niet bij de zaal, die op een 0,4 m lager maaiveld staat): voor de
// westgevel, langs de zij- en langsgevels en voor beide topgevels van het schip.
const gs=[[-12.4,-2.6],[-12.4,2.7],[-8,-4.8],[-6,-4.8],[-8,4.9],[-6,4.9],[-4.8,-6.5],[-4.8,6.5],[-2,9.1],[2,9.1],[4.8,5.5],[-2.5,-9.0]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Wierdekerk Sauwerd',origin:O,xAxis:axis,groundOffsetMetres:-.45,groundSamplePoints:gs,replacesBuildings:['NL.IMBAG.Pand.0053100000001339'],
  description:'Neogotische kruisvormige kerk zonder toren uit 1898 met zadeldaken van 44 graden, schoorstenen op de topgevels, ingangsportaal en steunberen, plus de lage vleugel, tussenbouw en zaal van hetzelfde BAG-pand; oorsprong midden in het schip, +X naar het oosten, ingangsgevel naar -X (west).',
  realWorld:{groundNapM:G,ridgeNapM:R,eavesNapM:7.6,roofPitchDeg:44,naveSizeM:[7.9,16.51],westWingSizeM:[6.65,8.02],eastWingRidgeNapM:10.45,chimneyTopNapM:12.5,porchRidgeNapM:5.78,lowWingRidgeNapM:6.7,linkRoofNapM:4.5,hallRidgeNapM:[6.84,6.72],builtYear:1898,hallBuiltYear:1988},
  sources:['https://reliwiki.nl/index.php/Sauwerd,_Kerkstraat_11_-_Protestantse_Kerk','https://commons.wikimedia.org/wiki/File:Sauwerd_-_gereformeerde_kerk.jpg','https://www.openstreetmap.org/way/206355335','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0053100000001339','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
