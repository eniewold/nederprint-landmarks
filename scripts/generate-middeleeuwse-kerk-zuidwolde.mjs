import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Kerk van Zuidwolde (gemeente Het Hogeland, Groningen), rijksmonument 18224, aan het Boterdiep: romaanse tufstenen kerk
// (11e/12e eeuw), in de 13e eeuw in baksteen vergroot, in 1854 aan de oostkant ingekort voor de weg langs het Boterdiep en
// toen geheel bepleisterd, met een driezijdige oostsluiting onder een schilddak. Ingang in de zuidgevel (1651). Westtoren uit
// de 12e eeuw van tufsteen met een later bakstenen bovendeel: drie rijen blinde nissen (vier grote met in het midden een
// rondboogvenster, daarboven zeven en negen kleinere), twee rondboog-galmgaten per zijde, oculi en een steile vierzijdige
// leien spits met uitgezwenkte voet en twee dakkapelletjes op de oostzijde.
// Stelsel: x (u) langs de nok naar het oosten, 2,2° vanaf oost (BAG-langsgevels 2,2° en -178,1°, 3D BAG-dakvlakken evenwijdig),
// y (v) haaks naar het noorden; (0, 0) op RD 235460,4 / 586751,9, het midden van het BAG-pand (34,7 x 10,8 m) op de nokas.
// z boven NAP +0,75 (AHN-DTM rond de kerk: west, noord en zuid 0,7..0,85, oostkant naar het Boterdiep 0,5..0,7).
const slug='middeleeuwse-kerk-zuidwolde',B=-.45,G=.75,O=[235460.4,586751.9],ANG=2.2*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const sq=(c,h,z)=>rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h).map(([x,y])=>[x,y,z]);
// Convexe veelhoek (linksom) met per zijde een eigen verschuiving naar buiten.
const offsetPoly=(pts,ds)=>{const L=pts.map((p,i)=>{const q=pts[(i+1)%pts.length],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return {p:[p[0]+n[0]*ds[i],p[1]+n[1]*ds[i]],d:[dx/l,dy/l]}});
  return L.map((b,i)=>{const a=L[(i+L.length-1)%L.length],den=a.d[0]*b.d[1]-a.d[1]*b.d[0],t=((b.p[0]-a.p[0])*b.d[1]-(b.p[1]-a.p[1])*b.d[0])/den;return [a.p[0]+a.d[0]*t,a.p[1]+a.d[1]*t]})};

// Schip met driezijdige oostsluiting (BAG: langsgevels v ±5,4 van u -11,57 tot 14,15, schuine zijden naar de oostgevel van
// 4,2 m op u 17,27). Schilddak uit de 3D BAG (LoD2.2) en het AHN-DSM: nok NAP +15,4 op de as (3D BAG 15,36..15,44, AHN 15,2..15,4),
// langsdakvlakken 1,5 per m (3D BAG 1,47 en 1,55), goten NAP +7,35 aan de muur (AHN-gootrand 7,2 met overstek); oostschild en
// beide schuine schilden 1,7 per m (3D BAG 1,66 en 1,71, AHN langs de as 1,69), zodat de drie schilden bij u 12,5 op de nok
// samenkomen. Aan de westkant een topgevel tegen de toren.
const NP=[[-11.57,-5.4],[14.15,-5.4],[17.27,-2.1],[17.27,2.1],[14.15,5.4],[-11.57,5.4]];
const E=nap(7.35),R=nap(15.4),K=(R-E)/5.4,KE=1.7;
const chamfer=(p,q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return [-KE*n[0],-KE*n[1],E+KE*(n[0]*p[0]+n[1]*p[1])]};
const planes=[[0,K,R],[0,-K,R],[-KE,0,E+KE*17.27],chamfer(NP[1],NP[2]),chamfer(NP[3],NP[4])];
const nave=roofed(NP,planes);
// Overstek met witte gootlijst rondom (foto's van noordoost, oost en zuidoost): dakvlakken 0,3 m buiten de muur doorgezet met
// een boeidelrand van 0,3 m, daaronder de lijst onder 45° terug tegen de muur; niet langs de westgevel.
const OP=offsetPoly(NP,[.3,.3,.3,.3,.3,0]);
const eaves=roofed(OP,planes).trimByPlane([0,0,1],E-.75);
const cornice=hull([...NP.map(([x,y])=>[x,y,E-1.05]),...OP.map(([x,y])=>[x,y,E-.75])]);

// Ingangsportaal van 1651 in de zuidgevel (foto's van zuid en zuidoost): omlijsting van 1,7 m breed, 0,25 m voor de muur, tot
// 3,1 m, bovenkant onder 45° terug de muur in.
const DU=-4.2;
const portal=hull([DU-.85,DU+.85].flatMap(u=>[[u,-5.3,B],[u,-5.65,B],[u,-5.65,2.85],[u,-5.3,3.2]]));

// Toren (BAG-contour u -17,27..-11,57 met de oostgevel in het schip; AHN-DSM: 6,5 x 6,5 m, u -17,27..-10,77, v -3,6..2,9):
// muren tot NAP +21,9 (AHN-rand 22,2..23,0 is de uitgezwenkte spitsvoet), lijst met onderkant onder 45°, uitgezwenkte voet tot
// NAP +25,0 (AHN 1,25 m binnen de rand 24,9..26,1), daarboven de vierzijdige naald tot NAP +34,0 (AHN-piek 34,6..35,1 met kruis).
const TC=[-14.02,-.35],TH=3.25,T=nap(21.9);
const tower=prism(rect(TC[0]-TH,TC[1]-TH,TC[0]+TH,TC[1]+TH),B,T);
const flare=hull([...sq(TC,TH,T-.3),...sq(TC,TH+.25,T-.05),...sq(TC,TH+.25,T+.15),...sq(TC,2.05,nap(25.0))]);
const needle=hull([...sq(TC,2.05,nap(24.95)),[TC[0],TC[1],nap(34.0)]]);
// Twee dakkapelletjes boven elkaar op de oostzijde van de spits (foto's van zuidoost en noordoost): 0,9 m breed, 0,4 m voor
// het dakvlak, met zadeldakje onder 45° en een onderkant onder 45° terug in de spits.
const hw=z=>2.05*(nap(34.0)-z)/(nap(34.0)-nap(25.0));
const dormer=z0=>{const f=hw(z0)+.4,pts=[];for(const s of [-.45,.45])pts.push([f,s,z0],[f,s,z0+.9],[f-1,s,z0-1],[f-1,s,z0+.9]);pts.push([f,0,z0+1.35],[f-1,0,z0+1.35]);return hull(pts.map(([d,s,z])=>[TC[0]+d,TC[1]+s,z]))};
const towerParts=[tower,flare,needle,dormer(nap(25.6)),dormer(nap(28.6))];

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het modelmaaiveld; rondboog met de top onder
// 45°, plafond onder 45° de muur in, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=[[-r,z0,0],[r,z0,0],[r,z1-r,1],[0,z1,1],[-r,z1-r,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const oculus=(c,n,zc,d=.9,depth=.3)=>{const t=[-n[1],n[0]],pts=[];for(let k=0;k<8;k++){const a=(k+.5)*Math.PI/4,s=Math.cos(a)*d/2,z=zc+Math.sin(a)*d/2;for(const dd of [-.1,depth])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z])}return hull(pts)};

// Torengevels (Wikipedia; foto's van west, noord, zuid en zuidoost): onderste rij vier grote nissen (1,0 m, 4,6..7,4 m) met in
// het midden een rondboogvenster (0,6 m), daarboven zeven nissen (0,6 m, 8,6..10,4 m), een venster (0,7 m, 11,0..12,8 m; aan de
// westkant zit daar de klok), negen kleine nissen (0,45 m, 13,2..14,2 m), twee rondboog-galmgaten (1,0 m, 14,9..18,0 m) en een
// oculus (0,9 m) op 19,5 m. Aan de oostkant staan alleen galmgaten en oculus boven het schipdak.
const towerCuts=[];
const faces=[[[TC[0],TC[1]-TH],[0,-1],'S'],[[TC[0],TC[1]+TH],[0,1],'N'],[[TC[0]-TH,TC[1]],[-1,0],'W'],[[TC[0]+TH,TC[1]],[1,0],'E']];
for(const [c,n,f] of faces){const t=[-n[1],n[0]],at=s=>[c[0]+t[0]*s,c[1]+t[1]*s];
  for(const s of [-.95,.95])towerCuts.push(opening(at(s),n,1.0,14.9,18.0,{depth:.5}));
  towerCuts.push(oculus(at(0),n,19.5));
  if(f==='E')continue;
  for(const s of [-2.35,-.85,.85,2.35])towerCuts.push(opening(at(s),n,1.0,4.6,7.4));
  towerCuts.push(opening(at(0),n,.6,5.0,7.0,{depth:.6}));
  for(let k=-3;k<=3;k++)towerCuts.push(opening(at(k*.82),n,.6,8.6,10.4));
  if(f!=='W')towerCuts.push(opening(at(0),n,.7,11.0,12.8,{depth:.5}));
  for(let k=-4;k<=4;k++)towerCuts.push(opening(at(k*.64),n,.45,13.2,14.2));
  if(f==='W')towerCuts.push(opening(at(0),n,1.2,0,2.4,{depth:.5}));
}
const towerSolid=union(towerParts).subtract(union(towerCuts));

// Schipgevels: rondboogvensters van 1,5 m, 1,7..4,9 m boven het maaiveld (zuidgevel recht van voren). Zuid: venster, deur,
// venster, venster (u -8,0, -4,2, 3,5, 10,5; foto's van zuid en zuidoost); noord drie vensters (u -9,0, 0, 8,0; foto's van
// noord en noordoost); één venster in elke schuine zijde van de oostsluiting, de oostgevel zelf is blind.
const S=[0,-1],N=[0,1],naveCuts=[];
for(const u of [-8.0,3.5,10.5])naveCuts.push(opening([u,-5.4],S,1.5,1.7,4.9));
for(const u of [-9.0,0,8.0])naveCuts.push(opening([u,5.4],N,1.5,1.7,4.9));
for(const [p,q] of [[NP[1],NP[2]],[NP[3],NP[4]]]){const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);naveCuts.push(opening([(p[0]+q[0])/2,(p[1]+q[1])/2],[dy/l,-dx/l],1.5,1.7,4.9))}
naveCuts.push(opening([DU,-5.65],S,1.0,0,2.4,{depth:.55}));
const naveSolid=union([nave,eaves,cornice,portal]).subtract(union(naveCuts));

const solid=union([towerSolid,naveSolid]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,75 m buiten de langsgevels, voor de oostsluiting en rond de toren.
const gp=[[-10,-6.15],[-3,-6.15],[4,-6.15],[11,-6.15],[-10,6.15],[-3,6.15],[4,6.15],[11,6.15],[16.3,-3.9],[16.3,3.9],[18.0,0],[-18.0,-2],[-18.0,2],[-14,3.65],[-16.5,-4.35]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Kerk van Zuidwolde',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0005100000003685'],description:'Bepleisterde romaanse zaalkerk aan het Boterdiep met driezijdige oostsluiting onder een schilddak, gootlijst rondom, rondboogvensters en het portaal van 1651 in de zuidgevel, en een tufstenen westtoren met drie rijen blinde nissen, galmgaten, oculi en een steile vierzijdige spits met uitgezwenkte voet en twee dakkapelletjes; oorsprong in het midden van het pand op de nokas, X-as langs de nok naar het oosten (de toren staat naar -X, west).',realWorld:{groundNapM:G,ridgeNapM:15.4,eaveNapM:7.35,roofSlope:[1.5,1.7],naveM:[25.7,10.8],apseEndM:4.2,towerM:[6.5,6.5],towerEaveNapM:21.9,spireFootNapM:25.0,spireNapM:34.0,built:'11e/12e eeuw (toren 12e eeuw), 13e eeuw vergroot, 1651 ingang, 1854 ingekort en bepleisterd',rijksmonument:18224},sources:['https://nl.wikipedia.org/wiki/Kerk_van_Zuidwolde','https://monumentenregister.cultureelerfgoed.nl/monumenten/18224','https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Zuidwolde,_Groningen)','https://www.openstreetmap.org/way/52784624','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0005100000003685','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
