import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Werenfriduskerk Workum (It Noard 175, gemeente Súdwest-Fryslân), rijksmonument 39479, 1876-1877 naar ontwerp van
// W.V.A. (Alfred) Tepe; sinds 2022 buiten gebruik. Neogotische pseudobasiliek met uitspringend transept: hoog middenschip met
// een dak dat op de zijbeuken in een flauwere helling overgaat, transeptarmen met topgevels en hoeksteunberen, koor met
// driezijdige sluiting, aan weerszijden van het koor een kapel met veelhoekige sluiting, daarachter een lage sacristie (zuidwest)
// en een plat aanbouwtje (noordoost); voorin de steunbeerloze toren van drie geledingen met traptorentje en achtzijdige
// naaldspits met vier ingesnoerde hoekvlakken (broaches), naast de toren twee lage kapellen, en zuidwestelijk een aanbouw naar
// de pastorie. Alles is één BAG-pand: 0104100000132074 (status 'verbouwing pand': de BAG-contour bevat al de uitbreidingen
// van de geplande zorgwoningen aan beide langszijden; die staan op de luchtfoto van 2026 en in het AHN nog niet en zijn weggelaten).
// Stelsel: u langs de nok van schip en koor van de toren naar het koor (RD-richting 142,0°, uit de BAG-gevels), v 90° linksom
// (naar het zuidwesten), u = 0 / v = 0 op RD 159100,00 / 555225,00; de noklijn ligt op v = -1,5 en de modeloorsprong daarop.
// z boven NAP +0,75, het maaiveld rond de kerk (AHN-DTM 0,6..1,1).
const slug='sint-werenfriduskerk-workum',B=-.3,NAP=.75,AX=-1.5,O=[159100.923,555226.182],axis=[-.78801,.61566];
const nap=z=>z-NAP;
const roofed=(poly,planes,z=60)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-(c-NAP)/n)}return s};
const pin=(u,v,z0,z1,r=.45)=>prism(rect(u-r,v-r,u+r,v+r),nap(z0),nap(z1));
const at3=(pts,z)=>pts.map(([u,v])=>[u,v,nap(z)]);

// Schip (pseudobasiliek): langsmuren v -9,75 en +6,5 (BAG), van u -10,5 (achter de toren) tot in het transept. Nok NAP +18,55
// op v -1,5; bovenste dakvlakken 59° (helling 1,66; 3D BAG 1,59 en 1,72) tot de knik op 3,6 m van de nok (NAP +12,57), daaronder
// de zijbeukdaken van 34,6° (helling 0,69; 3D BAG 0,69 en 0,68) tot de goot op NAP +9,4 (AHN 9,4..9,6).
const RIDGE=18.55,UP=1.66,KNEE=3.6,LOW=.69,KZ=RIDGE-UP*KNEE;
const upper=(d=0)=>[[0,UP,RIDGE+d-UP*AX],[0,-UP,RIDGE+d+UP*AX]];
const aisle=[[0,LOW,KZ+LOW*KNEE-LOW*AX],[0,-LOW,KZ+LOW*KNEE+LOW*AX]];
const NAVE=rect(-10.5,-9.75,14.3,6.5);
const nave=union([roofed(NAVE,upper()),roofed(NAVE,aisle)]);

// Transept (u 10,45..18,25, armen tot v -13,55 en +10,45, 12 m vanaf de as): zadeldak met de nok dwars op u 14,35, NAP +18,6
// (AHN 18,6, 3D BAG 18,6..18,7), vlakken van 59° (3D BAG 60°). Topgevels die 0,35 m boven het dak uitsteken met een pinakel
// in de top, en per kopgevel twee steunberen met pinakels (BAG-uitsprongen, AHN-pieken 11,7..13,3).
const TU0=10.45,TU1=18.25,TC=14.35,TV0=-13.55,TV1=10.45,TR=18.6;
const tPlanes=(d=0)=>[[UP,0,TR+d-UP*TC],[-UP,0,TR+d+UP*TC]];
const transept=roofed(rect(TU0,TV0,TU1,TV1),tPlanes());
const gables=[roofed(rect(TU0,TV0,TU1,TV0+.5),tPlanes(.35)),roofed(rect(TU0,TV1-.5,TU1,TV1),tPlanes(.35))];
const capPin=(u,v,z1,zt,r=.45)=>union([pin(u,v,NAP+B,z1,r),hull([...at3(rect(u-r,v-r,u+r,v+r),z1),[u,v,nap(zt)]])]);
const tButtress=[];for(const [v,o] of [[TV0,-1],[TV1,1]]){tButtress.push(capPin(TC,v-o*.1,TR+.9,TR+2.2));
  for(const u of [11.1,17.6])tButtress.push(capPin(u,v+o*.35,11.4,13.2,.45))}

// Koor: muren v -5,15 en +2,45 (BAG), dak doorlopend uit het middenschip (goot NAP +12,0..12,4, AHN 12,0..13,0), driezijdige
// sluiting met hoeken op u 25,95 / 27,35 (BAG); het nokeind op u 23,7 (3D BAG: koorvlakken van 55..60°).
const CH=[[23.7,-5.15],[25.95,-5.15],[27.35,-2.75],[27.3,-.15],[25.9,2.45],[23.7,2.45]];
const choirRect=roofed(rect(14,-5.15,23.75,2.45),upper());
const ez=v=>RIDGE-UP*Math.abs(v-AX);
const choirApse=hull([...at3(CH,NAP+B),[23.7,-5.15,nap(ez(-5.15))],[23.7,2.45,nap(ez(2.45))],...at3(CH.slice(1,5),12.2),[23.7,AX,nap(RIDGE)]]);
const apseButtress=[[25.95,-5.15,0,-1],[27.35,-2.75,.85,-.5],[27.3,-.15,.85,.5],[25.9,2.45,0,1]].map(([u,v,nu,nv])=>{const L=Math.hypot(nu,nv),n=[nu/L,nv/L],t=[-n[1],n[0]],p=[];
  for(const s of [-.42,.42])for(const [d,z] of [[-.3,nap(B+NAP)],[.75,nap(B+NAP)],[.75,nap(7.5)],[-.3,nap(9.6)]])p.push([u+t[0]*s+n[0]*d,v+t[1]*s+n[1]*d,z]);return hull(p)});

// Kapellen naast het koor (noordoost en gespiegeld zuidwest): zadeldak met de nok langs u op 5,5 m van de as, NAP +13,6
// (AHN 13,1..13,4, 3D BAG 13,6..13,9), goot NAP +9,1, sluiting met een schuine hoek tegen het oosten (BAG u 22,4..22,95).
const chapel=s=>{const m=v=>AX+s*(v-AX),P=[[TU1-.1,m(-9.65)],[22.4,m(-9.65)],[22.95,m(-7.6)],[22.95,m(-5.0)],[TU1-.1,m(-5.0)]];
  return hull([...at3(P,NAP+B),...at3(P,9.1),[TU1-.1,m(-7.0),nap(13.6)],[20.6,m(-7.0),nap(13.6)]])};
// Sacristie zuidwest (BAG u 18,25..25,0, v 6,0..10,45): zadeldak met de nok op v 8,25, NAP +8,6 (AHN 8,2..8,4, 3D BAG 8,7),
// schild naar het oosten (3D BAG 3,5..8,6 m), goot NAP +4,8.
const sacristy=roofed(rect(TU1-.1,6.0,25.0,TV1),[[0,1.75,8.6-1.75*8.25],[0,-1.75,8.6+1.75*8.25],[-1.66,0,8.6+1.66*21.9]]);
// Plat aanbouwtje noordoost (BAG u 18,25..24,8, v -13,5..-9,65): NAP +4,95 (AHN 4,9..5,0, 3D BAG 4,9).
const annexNE=roofed(rect(TU1-.1,-13.5,24.8,-9.55),[[0,0,4.95],[-1.76,0,4.95+1.76*23.8]]);

// Toren (BAG u -17,3..-10,0, v -4,95..2,25; AHN-kroonlijst NAP +28,4): drie geledingen met banden op NAP +12,2 en +20,0
// (foto's) die 0,15 m terugspringen, kroonlijst op een kraag van 45°. Achtzijdige naaldspits met vier hoekvlakken (3D BAG:
// diagonale vlakken van 55° van NAP +28,5 tot 31,6) tot NAP +52,8 (AHN-DSM 53,5 met kruis).
const WU0=-17.3,WU1=-10.0,WV0=-4.95,WV1=2.25,WC=[(WU0+WU1)/2,(WV0+WV1)/2];
const wrect=d=>rect(WU0+d,WV0+d,WU1-d,WV1-d);
const wband=(z,d0,d1)=>hull([...at3(wrect(d0),z),...at3(wrect(d1),z+.15)]);
const tower=union([prism(wrect(0),B,nap(12.2)),wband(12.2,0,.15),prism(wrect(.15),nap(12.3),nap(20.0)),wband(20.0,.15,.3),
  prism(wrect(.3),nap(20.1),nap(27.7)),hull([...at3(wrect(.3),27.6),...at3(wrect(-.1),28.0)]),prism(wrect(-.1),nap(28.0),nap(28.4))]);
const OCT=(c,ap,z,ph=Math.PI/8)=>{const R=ap/Math.cos(Math.PI/8),p=[];for(let k=0;k<8;k++){const a=ph+k*Math.PI/4;p.push([c[0]+R*Math.cos(a),c[1]+R*Math.sin(a),nap(z)])}return p};
const broach=hull([...at3(wrect(-.1),28.35),...OCT(WC,3.0,31.8)]);
const spire=hull([...OCT(WC,3.0,31.7),[WC[0],WC[1],nap(52.8)]]);
// Traptorentje op de noordoostelijke voorhoek (BAG u -16,07..-13,78, v -4,83..-7,12): achtkant tot NAP +21,5 en een
// achtzijdig spitsje tot +27,0 (AHN 26..27, 3D BAG 21,1..27,0).
const TT=[-14.92,-5.95];
const turret=union([prism(rect(-14.6,-6.5,-13.6,-4.8),B,nap(9.4)),hull([...OCT(TT,1.15,NAP+B),...OCT(TT,1.15,21.5)]),hull([...OCT(TT,1.2,21.4),[TT[0],TT[1],nap(27.0)]])]);

// Kapellen naast de toren. Noordoost (BAG u -13,8..-9,4 tot v -12,3): dwars zadeldak met de nok op u -11,6, NAP +13,4
// (3D BAG 13,4..13,5) en een driezijdige sluiting. Zuidwest (BAG u -14,15..-9,4, v 2,33..6,85, tegen de toren aangesloten): veelhoekige kapel naar het
// plein met een tentdak tot NAP +14,2 (3D BAG). Goten NAP +9,4.
const NEC=[[-13.8,-4.6],[-13.8,-10.6],[-12.6,-12.3],[-10.6,-12.3],[-9.4,-10.6],[-9.4,-4.6]];
const chapelNE=hull([...at3(NEC,NAP+B),...at3(NEC,9.4),[-11.6,-4.8,nap(13.4)],[-11.6,-10.5,nap(13.4)]]);
const SWC=[[-9.4,2.2],[-12.98,2.2],[-14.15,3.4],[-14.15,5.8],[-12.8,6.85],[-9.4,6.85]];
const chapelSW=hull([...at3(SWC,NAP+B),...at3(SWC,9.4),[-11.7,4.5,nap(14.2)]]);

// Aanbouw naar de pastorie (BAG u -12,8..-4,5, v 6,5..16,4): zadeldak met de nok langs u op v 13,1, NAP +12,25 (3D BAG
// 12,1..12,3), het zuidwestvlak 61° tot de goot op NAP +6,3, het noordoostvlak flauwer tot NAP +5,4 tegen de zijbeuk,
// schild naar het oosten; de westkant sluit aan op de pastorie (eigen pand, niet vervangen).
const annexSW=roofed(rect(-12.8,6.3,-4.5,16.4),[[0,1.10,12.25-1.10*13.1],[0,-1.81,12.25+1.81*13.1],[-1.5,0,12.25+1.5*-9.0]]);

// Steunberen langs de zijbeuken tussen de traveeën (foto's), 0,9 m breed, tot NAP +7,0 met een afzaat.
const buttress=(u,v,o)=>hull([[u-.45,v,nap(NAP+B)],[u+.45,v,nap(NAP+B)],[u-.45,v+o*.65,nap(NAP+B)],[u+.45,v+o*.65,nap(NAP+B)],
  [u-.45,v+o*.65,nap(6.3)],[u+.45,v+o*.65,nap(6.3)],[u-.45,v,nap(7.0)],[u+.45,v,nap(7.0)]]);
const buttresses=[];for(const u of [-5.4,-1.4,2.6,6.6])buttresses.push(buttress(u,-9.75,-1),buttress(u,6.5,1));
// Dakkapelletjes op de zijbeukdaken (foto's: vier per kant), 1,0 m breed.
const dormer=(u,s)=>{const m=v=>AX+s*v,p=[];for(const [d,z0] of [[6.3,10.4],[4.6,11.5]])for(const du of [-.5,.5])p.push([u+du,m(d),nap(z0)],[u+du,m(d),nap(11.55)]);
  p.push([u,m(6.3),nap(12.15)],[u,m(4.6),nap(12.15)]);return hull(p)};
const dormers=[];for(const u of [-6.4,-2.4,1.6,5.6])dormers.push(dormer(u,-1),dormer(u,1));

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP, spitse top.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const dd of [-.6,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const edge=(P,Q,f=.5)=>{const d=[Q[0]-P[0],Q[1]-P[1]],L=Math.hypot(...d);return {c:[P[0]+d[0]*f,P[1]+d[1]*f],n:[d[1]/L,-d[0]/L]}};
const tcuts=[niche([WU0,WC[1]],[-1,0],1.8,.75,4.9,.6),niche([WU0,WC[1]],[-1,0],2.6,6.4,11.6,.4)];
const faces=[[[WU0,WC[1]],[-1,0],[0,1]],[[WU1,WC[1]],[1,0],[0,1]],[[WC[0],WV0],[0,-1],[1,0]],[[WC[0],WV1],[0,1],[1,0]]];
const tniche=(c,n,w,z0,z1,depth)=>niche([c[0]+n[0]*.5,c[1]+n[1]*.5],n,w,z0,z1,depth+.5);
for(const [[cu,cv],n,t] of faces){const off=(d,s)=>[cu-n[0]*d+t[0]*s,cv-n[1]*d+t[1]*s];
  if(n[0]<=0){for(const s of [-2.3,2.3])tcuts.push(tniche(off(.15,s),n,.9,13.0,19.3,.3));
    for(const s of [-.75,.75])tcuts.push(tniche(off(.15,s),n,.7,14.2,16.8,.3));}
  for(const s of [-1.5,1.5])tcuts.push(tniche(off(.3,s),n,1.6,20.9,27.1,.35));}
let solid=union([nave,transept,...gables,...tButtress,choirRect,choirApse,...apseButtress,chapel(1),chapel(-1),sacristy,annexNE,
  tower.subtract(union(tcuts)),broach,spire,turret,chapelNE,chapelSW,annexSW,...buttresses,...dormers]);

const cuts=[];
// Zijbeuken: vijf spitsboogvensters per kant (foto's uit het noordoosten).
for(const u of [-7.4,-3.4,.6,4.6,8.6])cuts.push(niche([u,-9.75],[0,-1],1.5,2.6,7.6),niche([u,6.5],[0,1],1.5,2.6,7.6));
// Transeptgevels: groot maaswerkvenster, deur eronder, drie spaarnissen in de top.
for(const [v,o] of [[TV0,-1],[TV1,1]]){cuts.push(niche([TC,v],[0,o],3.2,4.6,12.3),niche([TC,v],[0,o],1.6,.75,3.9,.5),
  niche([TC,v],[0,o],1.0,13.3,16.6,.3),niche([TC-1.3,v],[0,o],.9,13.2,15.4,.3),niche([TC+1.3,v],[0,o],.9,13.2,15.4,.3))}
// Koor: vensters in de sluiting en in de zijmuren boven de kapellen.
for(const [P,Q] of [[CH[1],CH[2]],[CH[2],CH[3]],[CH[3],CH[4]]]){const e=edge(P,Q);cuts.push(niche(e.c,e.n,1.3,3.6,10.6))}
// Kapellen bij het koor: venster in de buitenmuur en in de schuine sluiting.
for(const s of [1,-1]){const m=v=>AX+s*(v-AX);cuts.push(niche([20.2,m(-9.65)],[0,-s],1.2,3.0,7.6));const P=[22.4,m(-9.65)],Q=[22.95,m(-7.6)],e=s>0?edge(P,Q):edge(Q,P);cuts.push(niche(e.c,e.n,1.0,3.2,7.2))}
// Sacristie: deur en raam in de buitengevel.
cuts.push(niche([20.0,TV1],[0,1],1.0,.75,3.0,.4),niche([22.6,TV1],[0,1],1.0,1.6,3.6,.3));
// Torenkapellen: vensters.
cuts.push(niche([-11.6,-12.3],[0,-1],1.0,3.0,7.4));for(const e of [edge(SWC[2],SWC[1]),edge(SWC[3],SWC[2]),edge(SWC[4],SWC[3])])cuts.push(niche(e.c,e.n,.95,3.0,7.2));
// Toren: portaal en groot venster in de voorgevel, per gevel twee smalle nissen en twee vensters in de middengeleding, twee
// galmnissen in de bovenste geleding.
solid=solid.subtract(union(cuts));
solid=solid.translate([0,-AX,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());

// Maaiveldpunten 0,6..1,0 m buiten de muren (modelcoördinaten): voor de toren en de torenkapellen, langs beide zijbeuken, voor
// beide transeptgevels, achter het koor, bij de sacristie, het aanbouwtje en de aanbouw naar de pastorie.
const gp=[[-18.2,-1.35],[-15.0,4.6],[-11.6,-13.1],[-5,-10.6],[5,-10.6],[14.35,-14.4],[21,-14.3],[28.2,-1.4],[22,11.3],[14.35,11.3],[-3,7.3],[3,7.3],[-8,17.2]];
const groundSamplePoints=gp.map(([u,v])=>[u,+(v-AX).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Werenfriduskerk Workum',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0104100000132074'],
  description:'Sint-Werenfriduskerk (1876-1877, W.V.A. Tepe) in Workum, It Noard 175: neogotische pseudobasiliek met geknikt dak over schip en zijbeuken, transept met topgevels en steunberen, koor met driezijdige sluiting, kapellen met veelhoekige sluiting naast koor en toren, sacristie, aanbouwen, steunberen en dakkapelletjes, vensters als nissen; steunbeerloze toren van drie geledingen met traptorentje en achtzijdige naaldspits met hoekvlakken; X langs de nok naar het koor (noordwest), Y naar het zuidwesten, oorsprong op RD 159100,92, 555226,18 op de noklijn, z = 0 op NAP +0,75.',
  realWorld:{groundNapM:NAP,naveRidgeNapM:RIDGE,naveKneeNapM:+KZ.toFixed(2),aisleEavesNapM:9.4,transeptRidgeNapM:TR,choirEavesNapM:12.2,chapelRidgeNapM:13.6,
    towerCorniceNapM:28.4,spirePeakNapM:52.8,turretPeakNapM:27.0,sacristyRidgeNapM:8.6,annexRidgeNapM:12.25,
    churchM:[44.65,24.0],towerM:[7.3,7.2],built:'1876-1877',architect:'W.V.A. (Alfred) Tepe',bagBouwjaar:1877,rijksmonument:39479},
  sources:['https://www.reliwiki.nl/index.php/Workum,_It_Noard_175_-_Werenfridus_(1876_-_2022)','https://monumentenregister.cultureelerfgoed.nl/monumenten/39479',
    'https://commons.wikimedia.org/wiki/Category:Sint-Werenfriduskerk,_Workum','https://www.openstreetmap.org/way/293111034',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0104100000132074','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
