import {union,hull,prism,rect,circle,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Kerk van Breede (Warffum, gemeente Het Hogeland), rijksmonument 38271, sinds 1992 van de Stichting Oude Groninger Kerken:
// eenbeukige romanogotische zaalkerk (1150..1400) met een rechtgesloten koor onder één doorlopend zadeldak, in 1849..1850
// gepleisterd en gewit. Geen toren (de vrijstaande toren is na 1600 afgebroken) maar een dakruiter op de westgevel: een vierkante
// voet met uurwerk (1803), een open achtkante klokkenkamer, een uitkragende kroonlijst en een achtkante ingesnoerde koepel
// (vernieuwd 1723) met makelaar en windvaan. Westgevel als topgevel die boven het dak uitsteekt, met ingang, een rondboognis en
// drie spitsboognissen; oostgevel met zeven klimmende spitsboognissen in de top. Drie spitsboogvensters per langsgevel, aan de
// zuidkant twee zware steunberen met een schuin voorvlak, in de noordgevel de dichtgezette vrouweningang.
// Stelsel: x (u) langs de nok naar het oosten, 15,53° vanaf oost (BAG-langsgevels; de nok in de 3D BAG loopt op 15,65°),
// y (v) haaks naar het noorden; (0, 0) op RD 231505,742 / 600507,152, het midden van de BAG-rechthoek (16,26 x 8,52 m).
// z boven NAP +2,45 (AHN-DTM: zuid- en westkant 2,4..2,5, noordkant 2,6..2,7, oostkant 2,3..2,5).
const slug='kerk-van-breede-warffum',B=-.45,G=2.45,O=[231505.742,600507.152],ANG=15.53*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const oct=(c,rin,z)=>circle(c,rin/Math.cos(Math.PI/8),8,Math.PI/8).map(([x,y])=>[x,y,z]);

// Schip en koor (BAG u -8,13 .. 8,13, v -4,26 .. 4,26): één zadeldak, nok NAP +14,3 (AHN 14,2..14,3, 3D BAG 14,37) midden
// boven de gevels (oostgevel recht van voren: symmetrisch), helling 1,54 per m (57°; AHN zuid 1,66, noord 1,47, 3D BAG 1,61 en
// 1,42, oostgevel op foto 1,57), muur tot NAP +7,74 (3D BAG 7,8..7,97).
const L=8.13,W=4.26,K=1.54,R=nap(14.3),EAVE=R-K*W;
const body=roofed(rect(-L,-W,L,W),[[0,K,R],[0,-K,R]]);
// Bakgoot langs beide langsgevels: bovenkant NAP +8,3 (AHN noordkant 8,33..8,41 van v 3,75 tot 4,5), 0,35 m buiten de muur,
// onderkant onder 45° terug tegen de muur.
const GT=nap(8.3);
const gutter=s=>{const vin=(R-GT)/K,pts=[];for(const u of [-L,L])for(const [v,z] of [[vin-.05,GT],[W+.35,GT],[W+.35,GT-.3],[W,GT-.65],[vin-.05,GT-.65]])pts.push([u,s*v,z]);return hull(pts)};
// Topgevels: 0,3 (west) en 0,25 m (oost) boven het dakvlak. De westgevel is boven NAP +14,35 vlak afgeknot; daar staat de
// dakruiter direct achter.
const westGable=roofed(rect(-L,-W,-7.35,W),[[0,K,R+.3],[0,-K,R+.3]]).trimByPlane([0,0,-1],-nap(14.35));
const eastGable=roofed(rect(7.53,-W,L,W),[[0,K,R+.25],[0,-K,R+.25]]);
// Twee steunberen tegen de zuidgevel (AHN: uitsteeksels tot v -5,5 bij u -2,5..-3 en 2,5..3; foto zuidgevel tussen de vensters),
// 1,0 m breed, aan de voet 1,3 m diep, voorvlak schuin omhoog tot 0,2 m voor de muur onder de goot (AHN op 0,75 m voor de muur
// NAP +4,2..5,5, op 1,25 m 2,9..3,8).
const buttress=u=>hull([u-.5,u+.5].flatMap(x=>[[x,-W+.1,B],[x,-W-1.3,B],[x,-W-1.3,.6],[x,-W-.2,4.9],[x,-W+.1,5.2]]));

// Dakruiter (AHN: hart op u -6,3, v 0; koepel NAP +17,3..17,6, makelaar 18,8; foto's van west en noordwest voor de verhoudingen):
// vierkante voet van 2,1 m met uurwerk tot NAP +15,15 en een afdekking tot 15,4, achtkante klokkenkamer van 1,8 m tot 16,95,
// kroonlijst van 2,24 m (onderkant onder 41°) tot 17,2, ingesnoerde achtkante koepel tot 18,7, knop en makelaar als naald tot 20,3.
const DC=[-6.3,0];
const ruiterBase=prism(rect(DC[0]-1.05,-1.05,DC[0]+1.05,1.05),nap(12),nap(15.15));
const ruiterCap=hull([...rect(DC[0]-1.05,-1.05,DC[0]+1.05,1.05).map(([x,y])=>[x,y,nap(15.1)]),...rect(DC[0]-1.15,-1.15,DC[0]+1.15,1.15).map(([x,y])=>[x,y,nap(15.25)]),...rect(DC[0]-1.15,-1.15,DC[0]+1.15,1.15).map(([x,y])=>[x,y,nap(15.3)]),...rect(DC[0]-.95,-.95,DC[0]+.95,.95).map(([x,y])=>[x,y,nap(15.45)])]);
const belfry=hull([...oct(DC,.9,nap(15.3)),...oct(DC,.9,nap(16.8))]);
const cornice=hull([...oct(DC,.9,nap(16.75)),...oct(DC,1.12,nap(17.0)),...oct(DC,1.12,nap(17.2))]);
const DOME=[[1.1,17.2],[1.08,17.5],[.97,17.85],[.72,18.15],[.42,18.4],[.2,18.6],[.12,18.75]];
const dome=union(DOME.slice(1).map(([r,z],k)=>hull([...oct(DC,DOME[k][0],nap(DOME[k][1])),...oct(DC,r,nap(z))])));
const finial=hull([...oct(DC,.12,nap(18.7)),...oct(DC,.45,nap(19.05)),[DC[0],DC[1],nap(20.3)]]);

let solid=union([body,gutter(1),gutter(-1),westGable,eastGable,buttress(-2.3),buttress(2.8),ruiterBase,ruiterCap,belfry,cornice,dome,finial]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het modelmaaiveld; rondboog (punt onder 45°) of
// spitsboog (schouders op 1,5 r onder de top), plafond onder 45° de muur in, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{arch='round',depth=.3,out=.1}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const sh=arch==='lancet'?1.5*r:r;
  const prof=[[-r,z0,0],[r,z0,0],[r,z1-sh,1],[0,z1,1],[-r,z1-sh,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const S=[0,-1],N=[0,1],E=[1,0],Wd=[-1,0],cuts=[];
// Langsgevels: drie spitsboogvensters van 1,5 m per kant (foto zuidgevel recht van voren, 70 px/m: u -4,8, 0,45 en 4,9; sponning
// 1,85 .. 4,7 m boven het maaiveld). Noordgevel: dichtgezette rondboogdeur van 0,9 m bij u -2,8.
for(const u of [-4.8,.45,4.9])cuts.push(opening([u,-W],S,1.5,1.85,4.7,{arch:'lancet'}),opening([u,W],N,1.5,1.85,4.7,{arch:'lancet'}));
cuts.push(opening([-2.8,W],N,.9,0,2.0));
// Westgevel (foto recht van voren, 42 px/m): rondboogdeur van 1,4 m tot 2,4 m, rondboognis van 1,6 m van 2,9 tot 5,1 m, en drie
// spitsboognissen van 0,8 m van 5,7 tot 8,6 / 9,2 / 8,6 m.
cuts.push(opening([-L,0],Wd,1.4,0,2.4,{depth:.4}),opening([-L,0],Wd,1.6,2.9,5.1));
for(const [v,z1] of [[1.1,8.6],[0,9.2],[-1.1,8.6]])cuts.push(opening([-L,v],Wd,.8,5.7,z1,{arch:'lancet'}));
// Oostgevel (foto recht van voren, 80 px/m): zeven klimmende spitsboognissen vanaf de lijst op 5,3 m; de dubbele smalle nissen
// naast de middelste zijn hier één nis van 0,8 m.
for(const [v,w,z0,z1] of [[-2.9,.5,5.45,6.6],[-2.0,.8,5.3,7.6],[-.95,.8,5.3,9.0],[0,.75,5.3,10.0],[1.15,.8,5.3,8.9],[2.3,.75,5.3,7.3],[3.1,.5,5.45,6.3]])
  cuts.push(opening([L,v],E,w,z0,z1,{arch:'lancet'}));
// Klokkenkamer: rondboognis van 0,5 m in elk van de acht vlakken (de galmgaten zijn open, hier blind).
for(let k=0;k<8;k++){const a=k*Math.PI/4,n=[Math.cos(a),Math.sin(a)];cuts.push(opening([DC[0]+.9*n[0],DC[1]+.9*n[1]],n,.5,nap(15.55),nap(16.6),{depth:.25}))}
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,75 m buiten de langsgevels (aan de zuidkant naast de steunberen) en 0,75 m voor beide topgevels.
const gp=[[-6,-5],[-4,-5],[.3,-5],[5.5,-5],[7.2,-5],[-6,5],[-2,5],[2,5],[6,5],[-8.9,-2],[-8.9,2],[8.9,-2],[8.9,2]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Kerk van Breede',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.1651100000003784'],description:'Gepleisterde middeleeuwse zaalkerk met rechtgesloten koor onder één zadeldak, verhoogde topgevels met spitsboognissen, drie spitsboogvensters per langsgevel, twee schuine steunberen aan de zuidkant en een dakruiter met uurwerkvoet, achtkante klokkenkamer en ingesnoerde koepel op de westgevel; oorsprong in het midden van het pand, X-as langs de nok naar het oosten (de dakruiter staat naar -X, west).',realWorld:{groundNapM:G,ridgeNapM:14.3,eaveNapM:7.74,gutterNapM:8.3,roofSlopeDeg:57,naveM:[16.26,8.52],dakruiterDomeNapM:18.7,dakruiterTopNapM:20.3,built:'1150..1400',rijksmonument:38271},sources:['https://nl.wikipedia.org/wiki/Kerk_van_Breede','https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Breede','https://www.openstreetmap.org/way/278037343','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1651100000003784','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
