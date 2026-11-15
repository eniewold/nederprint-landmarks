import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Johannes Evangelistkerk (Grote Sint-Jan) Hoensbroek, Sint-Jansstraat: neogotische basiliek van Caspar Franssen (1904-1906),
// rode baksteen met leien daken. Driebeukig schip van vier traveeën met zadeldak en lessenaarsdaken op de zijbeuken, vijfzijdig
// gesloten koor, dakruiter op de nok (de geplande toren is nooit gebouwd). Westgevel met twee diepe steunberen en een open
// portaal (later) met lessenaarsdak; langs het koor lage aanbouwen met schilddak (sacristie zuidoost, aanbouw noordwest), een
// achtkant traptorentje met spits in de noordhoek van schip en koor en een achtkant aanbouwtje aan de zuidkant.
// Gebouwstelsel: u langs de as op 50 graden van oost (BAG-langsgevels v -10,07 en 11,40 over 28 m constant, nok in het AHN), v 90
// graden linksom; (0, 0) op RD 192797 / 325957, de as van het schip ligt op v 0,65. z boven NAP +83,0 (AHN-DTM rond de kerk:
// +82,7 aan de noordwestkant, +83,3 voor de gevel, +83,5 tot +83,7 aan de zuidoostkant en achter het koor).
const slug='johannes-evangelistkerk-hoensbroek',B=-1.5,G=83.0,O=[192797,325957],D=50*Math.PI/180;
const axis=[+Math.cos(D).toFixed(5),+Math.sin(D).toFixed(5)];
const nap=z=>z-G;
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const octR=(c,R,z,ph=Math.PI/8)=>Array.from({length:8},(_,k)=>[c[0]+R*Math.cos(ph+k*Math.PI/4),c[1]+R*Math.sin(ph+k*Math.PI/4),z]);
// Dak over een veelhoek: per gekozen rand een vlak dat vanaf de goot E (model-z) met helling K naar binnen oploopt.
const roofed=(poly,edges,zTop=40,z0=B)=>{let s=prism(poly,z0,zTop);const cx=poly.reduce((a,p)=>a+p[0],0)/poly.length,cy=poly.reduce((a,p)=>a+p[1],0)/poly.length;
  for(const [i,E,K] of edges){const p=poly[i],q=poly[(i+1)%poly.length],L=Math.hypot(q[0]-p[0],q[1]-p[1]);let nx=-(q[1]-p[1])/L,ny=(q[0]-p[0])/L;
    if(nx*(cx-p[0])+ny*(cy-p[1])<0){nx=-nx;ny=-ny}const a=K*nx,b=K*ny,c=E-K*(nx*p[0]+ny*p[1]),n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakkapel met zadeldakje: voorgevel op (u, v) in een dakvlak met helling K, n de uitwendige normaal, zr de dakhoogte aan de
// voorgevel; 1,0 m breed, gevel 1,0 m, top 0,5 m hoger, achterkant in het dak.
const dormer=([u,v],n,K,zr,w=1.0)=>{const t=[-n[1],n[0]],r=w/2,dep=1.6/K+.3,pts=[];
  for(const dd of [0,dep])for(const [s,z] of [[-r,zr-.3],[r,zr-.3],[r,zr+1.0],[0,zr+1.5],[-r,zr+1.0]])pts.push([u+t[0]*s-n[0]*dd,v+t[1]*s-n[1]*dd,z]);return hull(pts)};
// Openingen als blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 (model-z); spitsboog of recht; het plafond
// loopt onder 45 graden de muur in.
const opening=(c,n,w,z0,z1,{depth=.35,out=.1,arch=true}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=arch?[[-r,z0,0],[r,z0,0],[r,z1-r*1.2,1],[0,z1,1],[-r,z1-r*1.2,1]]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
// Steunbeer tegen een muur: voet c op de muur, n uitwendige normaal, breedte w; trappen [[diepte, hoogte], ...] van onder naar
// boven, elke trap met een schuine afdekking van 45 graden naar de muur (of de volgende trap).
const buttress=(c,n,w,steps)=>{const t=[-n[1],n[0]],r=w/2,P=(s,d,z)=>[c[0]+t[0]*s+n[0]*d,c[1]+t[1]*s+n[1]*d,z],parts=[];let z0=B;
  steps.forEach(([d,z],i)=>{const dn=i+1<steps.length?steps[i+1][0]:0,zc=z+(d-dn);
    parts.push(hull([P(-r,-.3,z0),P(r,-.3,z0),P(-r,d,z0),P(r,d,z0),P(-r,-.3,zc),P(r,-.3,zc),P(-r,dn,zc),P(r,dn,zc),P(-r,d,z),P(r,d,z)]));z0=z-.01});return union(parts)};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
const VC=.65;

// ---------- schip en koor ----------
// Lichtbeukwanden op v -4,5 en 5,8 (AHN-dwarsprofiel en de hoekpunten van de koorsluiting in de BAG); goten op NAP +99,55, nok
// op v 0,65 op NAP +107,0 (AHN-DSM 106,9 over de hele lengte; 3D BAG 55,1..55,3 graden = 1,45 per m). Vijfzijdige koorsluiting
// (BAG, tussen de steunberen doorgetrokken en om de as gespiegeld): hoeken op u 18,4, 20,55 en 21,9; de dakvlakken boven de
// sluiting lopen met dezelfde helling op tot de nok, die daardoor op u 16,75 eindigt (AHN 16,5..17).
const NE=nap(99.55),NK=1.45;
const body=[[-18.25,-4.5],[18.4,-4.5],[20.55,-3.25],[21.9,-.8],[21.9,2.1],[20.55,4.55],[18.4,5.8],[-18.25,5.8]];
const nave=roofed(body,[0,1,2,3,4,5,6].map(i=>[i,NE,NK]));
// Westgevel steekt 0,3 m boven het dak uit (foto's vanuit het westen).
const gable=roofed(rect(-18.25,-4.5,-17.95,5.8),[[0,NE+.3,NK],[2,NE+.3,NK]]);

// ---------- zijbeuken ----------
// Lessenaarsdaken van 29..30 graden: van NAP +94,6 tegen de lichtbeuk (3D BAG 94,6) tot de goot op +91,45 aan de buitenmuren
// (BAG v -10,07 en 11,40). Aan de koorkant eindigen ze op u 12,0 met een schild van 50 graden (3D BAG 51 graden).
const AE=nap(91.45);
const aisleS=roofed(rect(-18.25,-10.07,12.0,-4.5),[[0,AE,(94.6-91.45)/5.57],[1,AE,1.2]]);
const aisleN=roofed(rect(-18.25,5.8,12.0,11.4),[[2,AE,(94.6-91.45)/5.6],[1,AE,1.2]]);

// ---------- steunberen ----------
// Traveegrenzen op u -17,3, -10,8, -4,0, 2,7 en 9,5 (BAG-uitsprongen en AHN-pieken). Zijbeuken: 0,85 m breed, 1,35 m diep tot
// NAP +87,5, daarboven 0,8 m diep tot +90,4 (AHN 89..90 op 1 m uit de muur). Lichtbeuk: 0,9 m brede beren die 1,2 m op het
// zijbeukdak uitsteken, tot NAP +97,7 (AHN 97,2..98,0).
const BAYS=[-17.3,-10.8,-4.0,2.7,9.5];
const butt=[];
for(const u of BAYS){
  butt.push(buttress([u,-10.07],S,.85,[[1.35,nap(87.5)],[.8,nap(90.4)]]),buttress([u,11.4],N,.85,[[1.35,nap(87.5)],[.8,nap(90.4)]]));
  butt.push(buttress([u,-4.5],S,.9,[[1.2,nap(97.7)]]),buttress([u,5.8],N,.9,[[1.2,nap(97.7)]]));
}
// Westgevel: twee diepe steunberen tegen de lichtbeukwanden (BAG: v -4,76..-3,89 en 5,18..6,14 tot u -21,15), in drie trappen
// tot NAP +88,3, +93,6 en +99,3 (AHN 90,7 op u -20, 98,7 en 99,6 op u -19; foto vanuit het westen).
butt.push(buttress([-18.25,-4.33],W,.9,[[2.9,nap(88.3)],[1.95,nap(93.6)],[.95,nap(99.3)]]),buttress([-18.25,5.66],W,.95,[[2.85,nap(88.3)],[1.95,nap(93.6)],[.95,nap(99.3)]]));
// Koorsluiting: steunberen op de vier hoeken, 0,8 m breed en 1,25 m diep tot NAP +97,0 (3D BAG 97,0..97,6).
const cornerN=(i)=>{const p=body[i-1],c=body[i],q=body[i+1];const n1=[c[1]-p[1],-(c[0]-p[0])],n2=[q[1]-c[1],-(q[0]-c[0])];const l1=Math.hypot(...n1),l2=Math.hypot(...n2);
  const m=[n1[0]/l1+n2[0]/l2,n1[1]/l1+n2[1]/l2],l=Math.hypot(...m);return [m[0]/l,m[1]/l]};
for(const i of [2,3,4,5])butt.push(buttress(body[i],cornerN(i),.8,[[1.25,nap(97.0)]]));

// ---------- westportaal ----------
// Open portaal voor de westgevel (BAG u -20,6 .. -18,25, v -6,71 .. 8,03): lessenaarsdak van 43 graden van NAP +88,6 tegen de gevel
// tot de goot op +86,4, met schilden op de zijkanten (3D BAG 86,0..88,7).
const porch=roofed(rect(-20.6,-6.71,-18.25,8.03),[[0,nap(86.4),.93],[2,nap(86.4),.93],[3,nap(86.4),.93]]);

// ---------- biechtkapellen ----------
// Lage lessenaars tegen de zijbeuken in de middelste traveeën (BAG u -11,25 .. -3,70, 1,3 m uit de muur): van NAP +88,0 tegen de muur
// tot +86,6 (AHN 86..88).
const confS=roofed(rect(-10.6,-11.36,-4.25,-10.0),[[0,nap(86.6),1.08]]);
const confN=roofed(rect(-10.6,11.3,-4.25,12.67),[[2,nap(86.6),1.08]]);

// ---------- aanbouwen bij het koor ----------
// Sacristie zuidoost (BAG u 12 .. 18,6 tot v -11,58, schuine hoek naar de zijbeuk) en aanbouw noordwest (u 12 .. 18,4 tot v 12,6):
// schilddaken met goten op NAP +88,0 en een korte nok op +91,2 (3D BAG 91,2/91,3); tegen het koor een strook op +88,5.
const sac=roofed([[12.0,-5.9],[12.0,-10.07],[13.5,-11.58],[18.6,-11.58],[18.6,-5.9]],[0,1,2,3,4].map(i=>[i,nap(88.0),1.13]));
const sacStrip=prism(rect(12.0,-5.95,18.6,-4.4),B,nap(88.5));
const annN=roofed([[12.0,6.4],[18.4,6.4],[18.4,12.6],[13.3,12.6],[12.0,11.3]],[0,1,2,3,4].map(i=>[i,nap(88.0),1.13]));
const annStrip=prism(rect(12.0,5.7,18.4,6.45),B,nap(88.5));
// Achtkant aanbouwtje tussen zijbeuk en sacristie (luchtfoto): muren tot NAP +88,3, achtzijdig tentdak tot +92,0.
const OC=[13.1,-7.9];
const octAnnex=union([prism(octR(OC,1.75,0).map(p=>p.slice(0,2)),B,nap(88.3)),hull([...octR(OC,1.75,nap(88.25)),[OC[0],OC[1],nap(92.0)]])]);
// Achtkant traptorentje in de noordhoek van schip en koor (AHN: middelpunt u 14,25, v 6,55, straal 1,25, top van de muren NAP +102,4;
// foto's vanuit het noordwesten): spits tot NAP +106,0.
const TC=[14.25,6.55];
const turret=union([prism(octR(TC,1.3,0).map(p=>p.slice(0,2)),B,nap(102.0)),hull([...octR(TC,1.3,nap(101.6)),...octR(TC,1.45,nap(101.75)),...octR(TC,1.45,nap(102.05))]),hull([...octR(TC,1.3,nap(102.0)),[TC[0],TC[1],nap(106.0)]])]);

// ---------- dakruiter ----------
// Op de nok bij u 6,1 (AHN-DSM: ring van 110,5 op 0,7 m uit het hart, spits 119,4): vierkante voet door het dak tot NAP +108,6,
// achtkante lantaarn tot +110,5 met een kraag, achtkante naaldspits tot NAP +119,3.
const RC=[6.1,VC];
const ruiter=union([prism(rect(RC[0]-1.0,RC[1]-1.0,RC[0]+1.0,RC[1]+1.0),nap(104.5),nap(108.6)),
  prism(octR(RC,1.0,0).map(p=>p.slice(0,2)),nap(108.5),nap(110.3)),
  hull([...octR(RC,1.0,nap(110.25)),...octR(RC,1.15,nap(110.45)),...octR(RC,1.15,nap(110.6))]),
  hull([...octR(RC,1.0,nap(110.55)),[RC[0],RC[1],nap(119.3)]])]);

// ---------- dakkapellen ----------
// AHN-pieken op het schip (u -14,0 en -0,7 aan beide kanten, u 12,5 aan de zuidkant) en één op elk zijbeukdak (u -7,45).
const dorm=[];
const zN=NE+NK*.8;
for(const u of [-14.0,-0.7,12.5])dorm.push(dormer([u,-3.7],S,NK,zN));
for(const u of [-14.0,-0.7])dorm.push(dormer([u,5.0],N,NK,zN));
const AK=(94.6-91.45)/5.57;
dorm.push(dormer([-7.45,-8.7],S,AK,AE+AK*1.37,.95),dormer([-7.45,10.0],N,AK,AE+AK*1.4,.95));

let solid=union([nave,gable,aisleS,aisleN,...butt,porch,confS,confN,sac,sacStrip,annN,annStrip,octAnnex,turret,ruiter,...dorm]);

// ---------- gevelreliëf ----------
const cuts=[];
const mids=BAYS.slice(0,-1).map((u,i)=>(u+BAYS[i+1])/2);
// Zijbeuken: twee spitsboogvensters per travee (NAP +86,9 tot +90,5; boven de biechtkapellen vanaf +88,4). Lichtbeuk: drie
// spitsboogvensters per travee (NAP +95,1 tot +98,4, het middelste tot +98,7). Foto's vanuit het noordwesten en zuiden.
mids.forEach((m,i)=>{const z0=i===1||i===2?nap(88.4):nap(86.9);
  for(const d of [-.85,.85])cuts.push(opening([m+d,-10.07],S,1.0,z0,nap(90.5)),opening([m+d,11.4],N,1.0,z0,nap(90.5)));
  for(const d of [-1.25,0,1.25]){const z1=nap(d?98.4:98.7);cuts.push(opening([m+d,-4.5],S,.85,nap(95.1),z1),opening([m+d,5.8],N,.85,nap(95.1),z1))}});
// Westgevel: drie hoge spitsboognissen tussen de steunberen (NAP +91,1 tot +98,5, in de middelste het beeld van Johannes), een
// venster in de top (+101,5 tot +103,6), in het portaal drie deuropeningen en in de gevels van de zijbeuken een venster.
for(const d of [-1.6,0,1.6])cuts.push(opening([-18.25,VC+d],W,.85,nap(91.1),nap(d?98.2:98.5)));
cuts.push(opening([-18.25,VC],W,.9,nap(101.5),nap(103.6)));
cuts.push(opening([-20.6,VC],W,3.4,nap(83.1),nap(85.9),{depth:.6,arch:false}),opening([-20.6,-5.6],W,1.6,nap(83.1),nap(85.9),{depth:.6,arch:false}),opening([-20.6,6.95],W,1.6,nap(83.1),nap(85.9),{depth:.6,arch:false}));
cuts.push(opening([-18.25,-8.4],W,1.0,nap(85.0),nap(89.2)),opening([-18.25,9.7],W,1.0,nap(85.0),nap(89.2)));
// Koorsluiting: een hoog spitsboogvenster per zijde (NAP +89,6 tot +97,6); koorwanden boven de aanbouwen: spitsboogvensters.
for(let i=1;i<6;i++){const p=body[i],q=body[i+1],L=Math.hypot(q[0]-p[0],q[1]-p[1]),n=[(q[1]-p[1])/L,-(q[0]-p[0])/L];cuts.push(opening([(p[0]+q[0])/2,(p[1]+q[1])/2],n,1.0,nap(89.6),nap(97.6)))}
cuts.push(opening([14.0,-4.5],S,.95,nap(92.0),nap(97.6)),opening([16.8,-4.5],S,.95,nap(92.0),nap(97.6)),opening([16.9,5.8],N,.95,nap(92.0),nap(97.6)));
// Sacristie en aanbouw: spitsboogvensters in de lange gevels.
for(const u of [15.0,17.2])cuts.push(opening([u,-11.58],S,.9,nap(84.6),nap(87.4)),opening([u,12.6],N,.9,nap(84.6),nap(87.4)));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1,2 m buiten het portaal, de gevels van de zijbeuken, beide zijbeuken, de biechtkapellen, de aanbouwen
// en de koorsluiting (AHN-DTM +82,7 tot +83,7; het laagste aan de noordwestkant).
const gp=[[-21.4,VC],[-19.0,-8.4],[-19.0,9.7],[-14.0,-10.9],[-7.4,-12.1],[6.0,-10.9],[16.0,-12.4],[23.0,VC],[16.0,13.4],[6.0,12.2],[-7.4,13.4],[-14.0,12.2]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Johannes Evangelistkerk Hoensbroek',origin:O,xAxis:axis,groundOffsetMetres:-.1,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0917100000008154'],description:'Neogotische basiliek van Caspar Franssen (1904-1906): driebeukig schip van vier traveeën met steunberen, vijfzijdig gesloten koor, dakruiter op de nok, westgevel met diepe steunberen en open portaal, lage aanbouwen met schilddak langs het koor en een achtkant traptorentje; oorsprong op RD 192797/325957, X-as op 50 graden.',realWorld:{groundNapM:G,naveRidgeNapM:107.0,naveEaveNapM:99.55,naveRoofSlopeDeg:55.4,aisleEaveNapM:91.45,aisleRoofTopNapM:94.6,ridgeTurretTopNapM:119.3,stairTurretWallNapM:102.0,stairTurretTopNapM:106.0,annexRidgeNapM:91.2,porchNapM:[86.4,88.6],lengthM:43.0,widthM:21.5,built:'1904-1906, restauratie 1991'},sources:['https://nl.wikipedia.org/wiki/Johannes_Evangelistkerk_(Hoensbroek)','https://www.wikidata.org/wiki/Q18986549','https://commons.wikimedia.org/wiki/Category:Johannes_Evangelistkerk_(Hoensbroek)','https://www.openstreetmap.org/way/279295584','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0917100000008154','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
