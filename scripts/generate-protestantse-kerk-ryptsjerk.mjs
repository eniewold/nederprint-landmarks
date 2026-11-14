import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Protestantse Kerk Ryptsjerk (Slachtedijk 1, rijksmonument 35677): zaalkerk uit 1757 met een driezijdige oostsluiting en een
// ingebouwde westtoren met een ingesnoerde spits, op een kerkhof. Bakstenen schip onder een leien zadeldak van 55°, de sluiting
// onder drie steilere schilden, witte bakgoten rondom; de westgevel is een topgevel waar de toren 0,6 m uit springt. De toren
// heeft rondboog-galmgaten in alle zijden, een witte kroonlijst en een vierzijdige spits die vanuit een uitgezwaaide voet
// (38°) overgaat in een slanke naald. Alles is één BAG-pand: 0737100000024537.
// Stelsel: u oost langs de nok (RD-oost: de BAG-langsgevels liggen exact oost-west), v noord; u = 0 / v = 0 op RD 190485,00 /
// 581847,97: de nok in het AHN-DSM (en het midden van de toren) ligt 0,3 m zuidelijker dan het midden van de BAG-contour,
// dus het model volgt het AHN. z boven maaiveld NAP +1,5 m (AHN-DTM 1,3..1,9 rond de kerk).
const slug='protestantse-kerk-ryptsjerk',B=-.3,NAP=1.5,O=[190485,581847.97],axis=[1,0];
const roofed=(poly,planes,z=40,s=null)=>{s=s??prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-NAP;

// Schip (BAG): langsgevels v ±4,55 (9,1 m), westgevel u -11,08, de langsgevels lopen tot u 10,1. Dak (AHN-DSM, vlakfit over
// u -6..9): helling 1,40 en 1,43 per m (55°; 3D BAG 54,5..55°), nok NAP +14,2. Bakgoot 0,3 m buiten de gevel met de dakrand op
// NAP +7,35 (3D BAG 7,34 noord; foto's: goot op ongeveer 6,2 m boven maaiveld).
const W=4.55,UW=-11.08,UK=10.1,OV=.3,RN=nap(14.2),EG=nap(7.35),S=(RN-EG)/(W+OV);
// Oostsluiting (BAG): oostgevel u 12,86, v ±2,1; schuine zijden van (10,1, ±4,55) naar (12,86, ±2,1). De nok loopt tot u 9,8
// (AHN: 14,0 bij u 9,5, 13,5 bij u 10, 12,6 bij u 10,5); de drie schilden lopen van dat punt naar de goten, zodat ze steiler
// zijn dan het schip (oost 64°, schuin 60°; 3D BAG 59..61°), zoals op de foto's.
const UE=12.86,WE=2.1,AU=9.8;
const wall=[[UW,-W],[UK,-W],[UE,-WE],[UE,WE],[UK,W],[UW,W]];
// Uitwendige normalen van de zes gevels in volgorde (zuid, zuidoost, oost, noordoost, noord, west) en de dakrand op OV erbuiten.
const edges=wall.map((p,k)=>{const q=wall[(k+1)%wall.length],d=[q[0]-p[0],q[1]-p[1]],L=Math.hypot(...d);return {p,q,n:[d[1]/L,-d[0]/L]}});
const meet=(a,b,oa,ob)=>{const pa=[a.p[0]+a.n[0]*oa,a.p[1]+a.n[1]*oa],pb=[b.p[0]+b.n[0]*ob,b.p[1]+b.n[1]*ob],da=[a.q[0]-a.p[0],a.q[1]-a.p[1]],db=[b.q[0]-b.p[0],b.q[1]-b.p[1]],den=da[0]*db[1]-da[1]*db[0],t=((pb[0]-pa[0])*db[1]-(pb[1]-pa[1])*db[0])/den;return [pa[0]+da[0]*t,pa[1]+da[1]*t]};
const offs=edges.map((e,k)=>k===5?0:OV); // geen overstek aan de westelijke topgevel
const eave=edges.map((e,k)=>meet(edges[(k+edges.length-1)%edges.length],e,offs[(k+edges.length-1)%edges.length],offs[k]));
// Dakvlakken z = a u + b v + c: langsvlakken door de nok, schilden door het nokeinde (AU, 0, RN) en hun goot.
const planes=[[0,S,RN],[0,-S,RN]];
for(const k of [1,2,3]){const e=edges[k],dist=e.n[0]*(e.p[0]-AU)+e.n[1]*e.p[1]+OV,s=(RN-EG)/dist;planes.push([-s*e.n[0],-s*e.n[1],RN+s*e.n[0]*AU])}
// Romp: gevels tot de kraag onder de goot (45°, 0,3 m), bakgoot 0,35 m hoog, daarboven de dakvlakken.
const ring=(pts,z)=>pts.map(([u,v])=>[u,v,z]);
const nave=roofed(null,planes,40,hull([...ring(wall,B),...ring(wall,EG-.65),...ring(eave,EG-.35),...ring(eave,40)]));
// Opstaande rand langs de westelijke topgevel (foto's: gemetselde rand iets boven de leien).
const verge=hull([...[[UW,-W-.05],[UW,W+.05],[UW+.45,-W-.05],[UW+.45,W+.05]].map(([u,v])=>[u,v,RN-S*Math.abs(v)+.25]),...[[UW,-W],[UW+.45,-W],[UW,W],[UW+.45,W]].map(([u,v])=>[u,v,EG-.3]),[UW,0,RN+.25],[UW+.45,0,RN+.25]]);

// Toren (BAG, 3D BAG en AHN): springt 0,62 m uit de westgevel (BAG u -11,70), oostzijde in het DSM op u -7,6 met de kroonlijst;
// muren 3,7 × 3,7 m, kroonlijst 0,2 m erbuiten met de bovenkant op NAP +17,3 (3D BAG 17,2..17,7; foto's 3,1 m boven de nok).
// Spits (foto's): vierzijdige voet van 38° vanaf de kroonlijst tot 1,15 m hoger, daarboven een naald van 1,2 m breed tot NAP
// +24,4 (foto's; het DSM ziet 23..25,8 rond de top, met de windwijzer).
const TW=-11.7,TE=-8.0,TV=1.85,TC=(TW+TE)/2,TK=nap(17.3),CO=.22,SK=TK+1.15,NB=.6,TT=nap(24.4);
const tower=prism(rect(TW,-TV,TE,TV),B,TK-.6);
const cornice=hull([...ring(rect(TW,-TV,TE,TV),TK-.6),...ring(rect(TW-CO,-TV-CO,TE+CO,TV+CO),TK-.38),...ring(rect(TW-CO,-TV-CO,TE+CO,TV+CO),TK)]);
const skirt=hull([...ring(rect(TW-CO,-TV-CO,TE+CO,TV+CO),TK-.01),...ring(rect(TC-NB,-NB,TC+NB,NB),SK)]);
const needle=hull([...ring(rect(TC-NB,-NB,TC+NB,NB),SK-.01),[TC,0,TT]]);

let solid=union([nave,verge,tower,cornice,skirt,needle]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1. Spitse top (50°) of rechte bovenkant met een
// plafond van 45° naar binnen, zodat elke nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35,pointed=true)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.3,0,depth]){const prof=pointed?[[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]]:[[-r,z0],[r,z0],[r,z1-Math.max(0,dd)],[-r,z1-Math.max(0,dd)]];
    for(const [s,z] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z])}return hull(pts)};
// Oculus als achthoekige nis (foto's: ronde vensters van circa 0,9 m tussen de rondboogvensters).
const oculus=(c,n,d,zc,depth=.35)=>{const t=[-n[1],n[0]],pts=[];for(const dd of [-.3,depth])for(let k=0;k<8;k++){const a=(k+.5)*Math.PI/4,s=Math.cos(a)*d/2,z=zc+Math.sin(a)*d/2;pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z])}return hull(pts)};
const E_=[1,0],W_=[-1,0],N_=[0,1],S_=[0,-1],cuts=[];
// Langsgevels (foto's van noord en zuid): van west naar oost twee rondboogvensters, een oculus, een rondboogvenster en een
// oculus (vensters circa 1,2 × 3,4 m vanaf 2,1 m, oculi 0,9 m); in de zuidgevel naast de toren de deur met een oculus erboven.
for(const [v,n] of [[-W,S_],[W,N_]]){for(const u of [-6.6,-2.8,3.9])cuts.push(niche([u,v],n,1.2,2.1,5.5));for(const u of [.55,7.3])cuts.push(oculus([u,v],n,.9,4.1))}
cuts.push(niche([-9.6,-W],S_,1.1,0,2.6),oculus([-9.6,-W],S_,.7,4.1));
// Sluiting: in de twee schuine zijden een hoog rondboogvenster met de deur eronder (circa 1,5 m breed, tot vlak onder de goot),
// in de oostzijde een rondboogvenster.
for(const k of [1,3]){const e=edges[k];cuts.push(niche([(e.p[0]+e.q[0])/2,(e.p[1]+e.q[1])/2],e.n,1.5,.3,5.45))}
cuts.push(niche([UE,0],E_,1.2,2.1,5.5));
// Westgevel: deur in de toren met een oculus erboven, deur in het noordelijke deel van de topgevel; galmgaten (rondbogen van
// circa 0,8 × 1,7 m, 1..2,6 m onder de kroonlijst) in alle vier torenzijden.
cuts.push(niche([TW,0],W_,1.1,0,2.7),oculus([TW,0],W_,.7,6.2),niche([UW,3.2],W_,1,0,2.4));
for(const [c,n] of [[[TW,0],W_],[[TE,0],E_],[[TC,-TV],S_],[[TC,TV],N_]])cuts.push(niche(c,n,.8,TK-2.6,TK-.95));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,7..1 m buiten de gevels langs beide langsgevels, de sluiting en de westgevel.
const gp=[[-8,-5.4],[-1,-5.4],[6,-5.4],[-8,5.4],[-1,5.4],[6,5.4],[12,-4],[13.7,0],[12,4],[-12.5,0],[-12,3.2],[-12,-3.2]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Protestantse Kerk Ryptsjerk',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0737100000024537'],description:'Zaalkerk uit 1757 onder een leien zadeldak van 55° met een driezijdige oostsluiting onder steile schilden, bakgoten, rondboogvensters, oculi en deuren als nissen, en een ingebouwde westtoren met galmgaten, kroonlijst en een ingesnoerde vierzijdige spits; oorsprong op de nok boven het midden van het schip, X-as oost langs de nok.',realWorld:{groundNapM:NAP,naveRidgeNapM:14.2,naveEaveNapM:7.35,naveRoofPitchDeg:55,apseRoofPitchDeg:[60,64],naveM:[+(UE-UW).toFixed(2),2*W],towerM:[+(TE-TW).toFixed(2),2*TV],towerCorniceNapM:17.3,towerTopNapM:24.4,built:1757},sources:['https://reliwiki.nl/index.php/Ryptsjerk,_Slachtedijk_1_-_Protestantse_Kerk','https://nl.wikipedia.org/wiki/Kerk_van_Rijperkerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/35677','https://commons.wikimedia.org/wiki/Category:Kerk,_Ryptsjerk','https://www.openstreetmap.org/way/277419726','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0737100000024537','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
