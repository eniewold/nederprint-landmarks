import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Leenderkapel of Kapel van Onze-Lieve-Vrouw van de Berg Karmel (Leenderkapelweg 129, Schaesberg, gemeente Landgraaf,
// Limburg), rijksmonument 23836: vrijstaande kapel op de Leenderberg, gebouwd in de eerste helft van de 17e eeuw (BAG 1644)
// in opdracht van baron Johan Frederik van Schaesberg, sinds 1938 bedevaartsoord, gerestaureerd in 1998. Register:
// "opgetrokken uit Kunradersteen, mergel en baksteen". Rechthoekige zaal (binnenruimte 4 bij 5 m) met een driezijdige
// sluiting aan de oostkant, steil leien zadeldak met drie schilden boven de sluiting, westelijke topgevel in baksteen met een
// hardstenen afdeklaag en een hardstenen deuromlijsting met kroonlijst; een gedenksteen met wapen boven de deur, een rond
// venster (oculus) in elke langsgevel en een in elk van de schuine wanden van de sluiting (foto van het interieur).
// Stelsel: u langs de nok naar de sluiting (oost-noordoost, 14,6° vanaf oost; BAG-gevels 14,5..14,7°, 3D BAG-nok 14,3°),
// v haaks naar het noord-noordwesten; (0, 0) op RD 198215,95 / 323031,39, midden in de zaal. z boven NAP +139,62 (AHN-DTM
// 0,5..1 m buiten de muren: west 139,55, zuid en noord 139,55..139,75, oost 139,8; 3D BAG-maaiveld 139,44).
const slug='leenderkapel-landgraaf',B=-.3,G=139.62,O=[198215.95,323031.39],ANG=14.6*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z0=B,z=30)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);

// Plattegrond uit het AHN-DSM en de foto's: de dakrand ligt in het DSM op v ±2,9 en loopt aan de oostkant tot u 3,5 op de as
// en u 2,75 op v ±2; met 0,3 m overstek staan de muren op v ±2,6 (5,2 m breed; foto's: de voorgevel is ruim vier
// deurbreedtes) en op u 3,2. De BAG-contour (v -2,6..+3,2, oostwand op u 3,85) is 0,6 m breder en 0,6 m langer en past niet
// bij de dakrand; de 3D BAG legt de noordgevel op v 2,8..2,95. Westgevel op u -3,2 (BAG -3,15, DSM-gevel met afdeklaag tot
// -3,4). De schuine wanden van de sluiting lopen van u 1,95 op de langsgevels naar de 2,1 m brede oostwand.
const W=2.6,UW=-3.2,UD=1.95,UE=3.2,HE=1.05;
const P=[[UW,-W],[UD,-W],[UE,-HE],[UE,HE],[UD,W],[UW,W]];
// Dak: nok NAP +147,85 (AHN 147,85..147,92; 3D BAG 147,84) op v 0, dakvlakken 1,50 m per m (AHN-vlakken 1,44 zuid en 1,56
// noord; 3D BAG 54,0 en 56,9°), dus 56,3° en de goot op de muurlijn op NAP +143,95 (3D BAG-dakrand 143,63..143,99). De drie
// schilden boven de sluiting zijn steiler (AHN 1,9..2,1 m per m langs de as) en komen samen in het oosteinde van de nok op
// u 1,25 (AHN-nok tot u 1,3..1,4, 3D BAG 1,9).
const EV=nap(143.95),R=nap(147.85),K=(R-EV)/W,UA=1.25,KE=(R-EV)/(UE-UA);
const dl=Math.hypot(UE-UD,W-HE),NX=(W-HE)/dl,NY=(UE-UD)/dl,D0=UD*NX+W*NY,KD=(R-EV)/(D0-UA*NX);
const planes=[[0,-K,R],[0,K,R],[-KE,0,EV+KE*UE],[-KD*NX,-KD*NY,EV+KD*D0],[-KD*NX,KD*NY,EV+KD*D0]];
const walls=roofed(P,planes);
// Leien dak met 0,3 m overstek langs de langsgevels en de sluiting (foto's: dakrand met goot op klossen), 0,9 m onder de goot
// afgesloten met een kraag van 45° naar de muur; aan de westkant eindigt het dak tegen de topgevel.
const gu=.3,QX=(D0+gu-(W+gu)*NY)/NX,QY=(D0+gu-(UE+gu)*NX)/NY;
const Q=[[UW,-W-gu],[QX,-W-gu],[UE+gu,-QY],[UE+gu,QY],[QX,W+gu],[UW,W+gu]];
const roof=union([roofed(Q,planes,EV-.9),hull([...at(P,EV-1.2),...at(Q,EV-.9)])]);
// Westelijke topgevel: de hardstenen afdeklaag steekt 0,25 m boven de leien uit, 0,45 m diep, en loopt door tot de dakrand,
// waar hij op de goot eindigt (foto's uit het westen, noordwesten en zuidwesten).
const coping=roofed(rect(UW,-W-gu,UW+.45,W+gu),[[0,-K,R+.25],[0,K,R+.25]],EV-.9);

// Hardstenen deuromlijsting midden in de westgevel (foto's uit het westen: deur ruim een kwart van de gevelbreedte, omlijsting
// met pilasters en een kroonlijst tot ongeveer 2/3 van de goothoogte): 1,9 m breed en 0,15 m vóór de muur tot 2,8 m, met
// een afschuining van 45° naar de muur; de deur zelf als nis van 1,2 m breed tot 2,35 m, 0,4 m diep, met een plafond van 45°.
const PO=.15,portal=hull([...at(rect(UW-PO,-.95,UW+.05,.95),B),...at(rect(UW-PO,-.95,UW+.05,.95),2.8),...at(rect(UW,-.95,UW+.05,.95),2.8+PO)]);
// Gedenksteen met wapen boven de deur (0,6 m breed, van 3,3 tot 4,15 m), 0,1 m vóór de muur met een afgeschuinde onder- en bovenkant.
const tablet=hull([...at(rect(UW,-.3,UW+.05,.3),3.2),...at(rect(UW-.1,-.3,UW+.05,.3),3.3),...at(rect(UW-.1,-.3,UW+.05,.3),4.05),...at(rect(UW,-.3,UW+.05,.3),4.15)]);
let solid=union([walls,roof,coping,portal,tablet]);

// Nissen in een muurvlak: n = uitwendige normaal in (u, v), c = punt op het muurvlak.
// Deur: rechthoekig met een plafond dat onder 45° naar binnen zakt.
const door=(cu,cv,nu,nv,w,z0,z1,depth)=>{const tu=-nv,tv=nu,p=[];for(const s of [-1,1]){const q=(d,z)=>[cu+tu*s*w/2+nu*d,cv+tv*s*w/2+nv*d,z];p.push(q(.7,z0),q(.7,z1),q(0,z1),q(-depth,z0),q(-depth,z1-depth))}return hull(p)};
// Rond venster als nis: cirkel met een punt erboven op 1,45 r, zodat het plafond nergens vlakker dan 45° is.
const oculus=(cu,cv,nu,nv,r,zc,depth=.35)=>{const tu=-nv,tv=nu,p=[];const pts=[...Array.from({length:16},(_,k)=>[r*Math.cos(k*Math.PI/8),r*Math.sin(k*Math.PI/8)]),[0,1.45*r]];
  for(const [a,b] of pts)for(const d of [.7,-depth])p.push([cu+tu*a+nu*d,cv+tv*a+nv*d,zc+b]);return hull(p)};
const cuts=[door(UW-PO,0,-1,0,1.2,.05,2.35,.4)];
// Oculi in de langsgevels (foto's uit het zuidwesten en het noordwesten): stenen omlijsting van ongeveer 0,6 m, middelpunt op
// 2,45 m, iets vóór het midden van de zaal; in de schuine wanden van de sluiting (interieurfoto) een op 2,6 m.
cuts.push(oculus(-.9,-W,0,-1,.3,2.45),oculus(-.9,W,0,1,.3,2.45));
const MU=(UD+UE)/2,MV=(W+HE)/2;
cuts.push(oculus(MU,-MV,NX,-NY,.3,2.6),oculus(MU,MV,NX,NY,.3,2.6));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(downFaces(solid,B));

// Maaiveldpunten 0,7 m buiten de muren (buiten de dakrand): langs beide langsgevels, voor de westgevel naast de deur en rond
// de sluiting.
const groundSamplePoints=[[-2.4,-3.3],[-.8,-3.3],[.9,-3.3],[-2.4,3.3],[-.8,3.3],[.9,3.3],[-3.9,-1.6],[-3.9,1.6],[3.9,0],[3.0,-2.5],[3.0,2.5]];
await writeLandmark({slug,base:B,nodes:[['building:kapel',solid]],catalog:{name:'Leenderkapel Landgraaf',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0882100000010475'],
  description:'Kapel uit de eerste helft van de 17e eeuw (BAG 1644) op de Leenderberg: zaal van Kunradersteen en mergel met een driezijdige sluiting onder drie schilden, steil leien zadeldak, bakstenen westtopgevel met hardstenen afdeklaag, deuromlijsting en gedenksteen, oculi in de gevels; oorsprong midden in de zaal, X-as langs de nok naar de sluiting (oost-noordoost), z boven NAP +139,62.',
  realWorld:{groundNapM:G,eavesNapM:143.95,ridgeNapM:147.85,roofPitchDeg:56.3,hipPitchDeg:63,lengthM:+(UE-UW).toFixed(2),widthM:2*W,built:'eerste helft 17e eeuw (BAG 1644), gerestaureerd 1998'},
  sources:['https://nl.wikipedia.org/wiki/Leenderkapel','https://www.wikidata.org/wiki/Q5436182','https://monumentenregister.cultureelerfgoed.nl/monumenten/23836','https://commons.wikimedia.org/wiki/Category:Leenderkapel_(Schaesberg)','https://www.openstreetmap.org/way/284534441','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0882100000010475','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
