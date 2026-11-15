// Basiliek van het H. Sacrament (Sint-Bartholomeusbasiliek), Meerssen.
// Maasgotiek van mergel: schip van drie gotische (ca. 1318) en drie neogotische traveeën (Jos Cuypers,
// 1936-1938), transept en koor met vijfzijdige sluiting (1334 tot eind 14e eeuw), luchtbogen na de brand
// van 1465, laatgotisch noordportaal, neogotische sacristie met traptorentje (1878) ten zuiden van het koor
// en een dakruiter op de viering (1936-1938). De westtoren is in 1649 ingestort en nooit herbouwd.
// Bouwstelsel (u, v): u langs de kerkas naar het oosten (15,6 graden linksom van RD-oost, gemeten aan
// nok en gevels), v naar het noorden; ontworpen rond RD 180886 / 321612 en aan het eind verschoven naar
// de viering. z = 0 op NAP +59,28 m (maaiveld langs de zijbeuken en het westportaal); het terrein
// loopt 1,4 m op naar het oosten, de voet steekt tot 1 m in het maaiveld.
// Maten uit BAG en 3D BAG (contouren, dakhellingen), AHN dsm_05m (nokken, goten, pinakels, dakruiter)
// en foto's (vensters, portalen, hoogte van de naald, sacristie).
import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='basiliek-van-het-h-sacrament-meerssen';
const Z0=59.28,h=nap=>+(nap-Z0).toFixed(3),B=-1.0;
const TH=15.6*Math.PI/180,EX=[Math.cos(TH),Math.sin(TH)],EY=[-EX[1],EX[0]];
const CU=5.9,CV=1.5; // viering = oorsprong van het model
const O=[+(180886+CU*EX[0]+CV*EY[0]).toFixed(2),+(321612+CU*EX[1]+CV*EY[1]).toFixed(2)];
// z <= a u + b v + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z=60,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// zadeldak met de nok langs u (op v = vc) of langs v (op u = uc)
const ridgeU=(vc,z,s)=>[[0,s,z-s*vc],[0,-s,z+s*vc]];
const ridgeV=(uc,z,s)=>[[s,0,z-s*uc],[-s,0,z+s*uc]];
// blinde spitsboognis: c op het geveloppervlak, n buitennormaal
const niche=([cu,cv],[nu,nv],w,z0,z1,depth=.4)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const r=w/2,t=[-nv,nu],p=[];for(const [a,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[-r,z1-1.2*r],[0,z1]])for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
const sq=(cu,cv,r,z)=>[[cu-r,cv-r,z],[cu+r,cv-r,z],[cu+r,cv+r,z],[cu-r,cv+r,z]];
// pinakel: vierkante schacht met piramide
const pin=(cu,cv,s,z0,z1,z2)=>union([prism(rect(cu-s/2,cv-s/2,cu+s/2,cv+s/2),z0,z1),hull([...sq(cu,cv,s/2,z1-.01),[cu,cv,z2]])]);
// steunbeer: c op de muur, n buitennormaal, lengte buiten de muur, breedte, top aan de muur; afzaat onder 45 graden
const butt=([cu,cv],[nu,nv],len,w,top)=>{const a=Math.atan2(nv,nu)*180/Math.PI;return roofed(rect(-.5,-w/2,len,w/2),[[-1,0,top]],top+1).rotate([0,0,a]).translate([cu,cv,0])};
const oct=(cu,cv,r,z,ph=Math.PI/8)=>Array.from({length:8},(_,k)=>[cu+r*Math.cos(ph+k*Math.PI/4),cv+r*Math.sin(ph+k*Math.PI/4),z]);

// Hoofdbeuk: nok NAP +85,9 m op v = 1,5, dakhelling 1,52 (56,7 graden, 3D BAG 58-60).
const RID=h(85.9),SL=1.52,VC=1.5;
// Schip met lichtbeuk: muren v -3,5 / 6,5 (goot NAP +78,3), westgevel u -28,8.
const nave=roofed(rect(-28.8,-3.5,CU,6.5),ridgeU(VC,RID,SL));
// Koor: muren v -3,7 / 6,7 (goot NAP +78,0) tot u 25,9, daarna een vijfzijdige sluiting (5/10, straal 5,2 m).
const AC=[25.9,VC],AR=5.2,ZE=RID-AR*SL;
const choir=roofed(rect(CU,-3.7,AC[0],6.7),ridgeU(VC,RID,SL));
const apsePts=[90,54,18,-18,-54,-90].map(d=>[AC[0]+AR*Math.cos(d*Math.PI/180),AC[1]+AR*Math.sin(d*Math.PI/180)]);
const apse=union([prism(apsePts,B,ZE),hull([...apsePts.map(([u,v])=>[u,v,ZE-.01]),[AC[0],AC[1],RID]])]);
// Transept: u 0,4..11,4, kopgevels v -8,85 (zuid) en 11,5 (noord), zelfde nok en helling.
const transept=roofed(rect(.4,-8.85,11.4,11.5),ridgeV(CU,RID,SL));
// Zijbeuken: lessenaarsdak van NAP +72,1 aan de lichtbeuk naar +69,9 aan de buitenmuur (25 graden).
const aisleS=roofed(rect(-25.8,-8.25,.6,-3.4),[[0,.463,h(72.1)+.463*3.5]]);
const aisleN=roofed(rect(-25.8,6.4,.6,11.1),[[0,-.478,h(72.1)+.478*6.5]]);
// Westelijke travee van de zuidbeuk met een eigen tentdak (top NAP +73,5).
const porchS=hull([...rect(-25.8,-8.25,-20.75,-3.6).map(([u,v])=>[u,v,h(69.9)]),[-23.3,-5.9,h(73.5)]]);
// Noordportaal (laatgotisch, ca. 1465): portaalbouw tussen twee zware steunberen, zadeldak dwars op de gevel.
const portal=roofed(rect(-1.9,10.9,1.35,13.3),ridgeV(-.275,h(71.2),.86),h(72));
// Sacristie (1878): u 16,3..26,2, v -15,1..-8,0, goot NAP +67,1, schilddak met nok +70,8.
const sacristy=roofed(rect(16.3,-15.1,26.2,-8.0),[[0,1.04,h(67.1)+1.04*15.1],[0,-1.04,h(67.1)-1.04*8.0],[2,0,h(67.1)-2*16.3],[-2,0,h(67.1)+2*26.2]]);
// Gang tussen koor en sacristie met plat dak (NAP +63,7, oostelijk deel +64,4).
const corridor=union([prism(rect(11.2,-8.0,26.2,-3.5),B,h(63.7)),prism(rect(11.2,-8.85,12.7,-7.9),B,h(63.7)),prism(rect(24.5,-8.0,26.2,-3.5),B,h(64.4))]);
// Achtkant traptorentje op de hoek van sacristie en koor met naaldspits (NAP +73,6).
const stair=union([prism(oct(27.2,-8.4,1.6,0).map(([u,v])=>[u,v]),B,h(69.6)),hull([...oct(27.2,-8.4,1.6,h(69.6)-.01),[27.2,-8.4,h(73.6)]])]);
// Dakkapellen op schip, koor en sacristie (AHN: pieken van 1,5 m op het dakvlak).
const dormer=(u,s,front,top,ridge,w=1.3,back=2.6)=>roofed(rect(u-w/2,s<0?front:front-back,u+w/2,s<0?front+back:front),ridgeV(u,ridge,(ridge-top)/(w/2)),ridge+.1,top-3);
const dormers=[];
for(const u of [-23,-14,-4.6,17,21.1])dormers.push(dormer(u,-1,VC-3.8,h(81.4),h(82.1)),dormer(u,1,VC+3.8,h(81.4),h(82.1)));
for(const u of [19.3,23.2])dormers.push(dormer(u,-1,-14.6,h(69.0),h(69.7),1.2,2.4));

// Steunberen, pinakels en luchtbogen langs het schip.
const parts=[];
const BS=[-20.75,-16.3,-11.7,-7.15,-2.55],BN=[-20.65,-16.2,-11.95,-7.2];
for(const u of BS){
  parts.push(butt([u,-8.25],[0,-1],1.25,1.05,h(73.0)),pin(u,-8.9,.9,h(71),h(76.6),h(78.2)));
  parts.push(hull([[u-.45,-8.6,h(69.5)],[u+.45,-8.6,h(69.5)],[u-.45,-8.6,h(72.8)],[u+.45,-8.6,h(72.8)],[u-.45,-3.3,h(71.5)],[u+.45,-3.3,h(71.5)],[u-.45,-3.3,h(75.8)],[u+.45,-3.3,h(75.8)]]));
  parts.push(pin(u,-3.05,.9,h(76),h(80.4),h(81.6)));
}
for(const u of BN){
  parts.push(butt([u,11.1],[0,1],.97,1.05,h(73.0)),pin(u,11.6,.9,h(71),h(76.8),h(78.4)));
  parts.push(hull([[u-.45,11.4,h(69.5)],[u+.45,11.4,h(69.5)],[u-.45,11.4,h(72.8)],[u+.45,11.4,h(72.8)],[u-.45,6.3,h(71.5)],[u+.45,6.3,h(71.5)],[u-.45,6.3,h(75.8)],[u+.45,6.3,h(75.8)]]));
  parts.push(pin(u,6.05,.9,h(76),h(80.4),h(81.6)));
}
parts.push(pin(-2.75,6.05,.9,h(76),h(80.4),h(81.6)));
// Westgevel: hoekpijlers met pinakeltorens (NAP +82,6) en een kruisbloem op de top (+87,5).
for(const [v0,v1,pc] of [[-4.33,-2.25,-3.3],[5.25,7.34,6.3]])parts.push(prism(rect(-29.65,v0,-27.3,v1),B,h(79.4)),pin(-28.5,pc,1.4,h(79),h(81.0),h(82.6)));
parts.push(pin(-28.35,VC,.9,h(84.5),h(86.6),h(87.5)));
// Hoeksteunberen van de zijbeuken aan de westkant.
parts.push(butt([-25.8,-7.7],[-1,0],.8,1.05,h(69.5)),butt([-25.25,-8.25],[0,-1],.75,1.1,h(69.5)));
parts.push(butt([-25.8,10.6],[-1,0],.7,1.05,h(69.5)),butt([-25.15,11.1],[0,1],.9,1.1,h(69.5)));
// Noordportaal: flankerende steunberen met pinakels.
parts.push(butt([-2.75,11.1],[0,1],2.5,1.7,h(72.5)),pin(-2.75,12.6,1.0,h(71),h(75.0),h(76.5)));
parts.push(butt([2.0,11.5],[0,1],2.1,1.3,h(74.0)),pin(2.0,12.4,1.0,h(73),h(79.2),h(81.0)));
// Transept: steunberen met pinakels aan de kopgevels, kruisbloemen op de toppen (NAP +88,3).
for(const u of [2.2,10.8])parts.push(butt([u,-8.85],[0,-1],1.25,1.2,h(75.0)),pin(u,-9.45,1.0,h(73.5),h(78.4),h(80.0)));
parts.push(butt([10.6,11.5],[0,1],1.35,1.25,h(75.0)),pin(10.6,12.15,1.0,h(73.5),h(78.4),h(80.0)),butt([11.4,10.95],[1,0],1.14,1.2,h(75.0)));
for(const v of [-8.4,11.05])parts.push(pin(CU,v,.9,h(84.5),h(86.8),h(88.3)));
// Koor: steunberen (1,35 m) met pinakels tot NAP +82,4, ook op de hoeken van de sluiting.
for(const u of [14.8,19.2,22.9])for(const s of [1,-1]){const wv=s>0?6.7:-3.7;parts.push(butt([u,wv],[0,s],1.15,1.25,h(76.5)),pin(u,wv+s*.5,1.0,h(75),h(80.8),h(82.4)))}
for(const d of [90,54,18,-18,-54,-90]){const a=d*Math.PI/180,c=[Math.cos(a),Math.sin(a)];const r=d===90||d===-90?AR:AR*.99;
  parts.push(butt([AC[0]+r*c[0],AC[1]+r*c[1]],c,1.15,1.1,h(76.5)),pin(AC[0]+(AR+.5)*c[0],AC[1]+(AR+.5)*c[1],1.0,h(75),h(80.8),h(82.4)))}
// Sacristie: hoeksteunberen.
parts.push(butt([16.3,-14.6],[-1,0],.6,1.0,h(65.5)),butt([16.8,-15.1],[0,-1],.6,1.0,h(65.5)));

// Dakruiter op de viering (1936-1938): achtkante voet, open lantaarn (hier dicht met blinde nissen),
// ingesnoerde spits, omloop en naald. Lantaarn tot NAP +92,2, omloop tot +99,1 (AHN), top +113,3 (foto).
const DR=[CU,VC];
const ruiter=union([
  prism(oct(...DR,2.4,0).map(([u,v])=>[u,v]),h(80),h(92.2)),
  hull([...oct(...DR,1.95,h(92.19)),...oct(...DR,1.4,h(94.4))]),
  hull([...oct(...DR,1.4,h(94.39)),...oct(...DR,1.15,h(96.9))]),
  hull([...oct(...DR,1.15,h(96.89)),...oct(...DR,1.55,h(97.3))]),
  prism(oct(...DR,1.55,0).map(([u,v])=>[u,v]),h(97.29),h(99.1)),
  hull([...oct(...DR,1.05,h(99.09)),[...DR,h(113.3)]]),
]);

let solid=union([nave,choir,apse,transept,aisleS,aisleN,porchS,portal,sacristy,corridor,stair,ruiter,...dormers,...parts]);

// Blinde vensters en deuren.
const cuts=[];
// zijbeuken (zuid en noord) en lichtbeuk
for(const u of [-23.3,-18.5,-14.0,-9.4,-4.85,-1.05])cuts.push(niche([u,-8.25],[0,-1],u===-1.05?1.6:2.0,h(62.5),h(68.6)));
for(const u of [-23.2,-18.4,-14.1,-9.6,-5.2])cuts.push(niche([u,11.1],[0,1],2.0,h(62.5),h(68.6)));
for(const u of [-23.3,-18.5,-14.0,-9.4,-4.85])cuts.push(niche([u,-3.5],[0,-1],2.4,h(72.8),h(77.8)),niche([u,6.5],[0,1],2.4,h(72.8),h(77.8)));
// westgevel: portaal en groot venster
cuts.push(niche([-28.8,VC],[-1,0],4.2,h(59.0),h(67.0),.6),niche([-28.8,VC],[-1,0],5.0,h(69.5),h(78.0)));
// transept: grote vensters, topvensters, zuiddeur, oostvenster noordarm
cuts.push(niche([CU,-8.85],[0,-1],5.2,h(68.5),h(77.6)),niche([CU,-8.85],[0,-1],1.8,h(79.0),h(83.3)),niche([CU,-8.85],[0,-1],1.6,h(59.6),h(62.8)));
cuts.push(niche([CU,11.5],[0,1],5.2,h(70.0),h(77.8)),niche([CU,11.5],[0,1],1.6,h(79.5),h(83.3)));
cuts.push(niche([11.4,9.1],[1,0],2.2,h(67.0),h(76.8)));
// noordportaal: deur
cuts.push(niche([-.275,13.3],[0,1],2.2,h(59.6),h(66.2),.5));
// koor en sluiting
for(const u of [13.1,17.0,21.05,24.4])cuts.push(niche([u,6.7],[0,1],2.2,h(64.5),h(77.0)),niche([u,-3.7],[0,-1],2.2,h(65.0),h(77.0)));
for(const d of [72,36,0,-36,-72]){const a=d*Math.PI/180,ap=AR*Math.cos(Math.PI/10);cuts.push(niche([AC[0]+ap*Math.cos(a),AC[1]+ap*Math.sin(a)],[Math.cos(a),Math.sin(a)],1.8,h(64.5),h(77.0)))}
// sacristie
for(const u of [18.6,22.6])cuts.push(niche([u,-15.1],[0,-1],1.6,h(61.3),h(65.4),.35));
// lantaarn van de dakruiter: één nis per zijde
for(let k=0;k<8;k++){const a=k*Math.PI/4,ap=2.4*Math.cos(Math.PI/8);cuts.push(niche([DR[0]+ap*Math.cos(a),DR[1]+ap*Math.sin(a)],[Math.cos(a),Math.sin(a)],.95,h(87.6),h(91.4),.35))}
solid=solid.subtract(union(cuts)).translate([-CU,-CV,0]);

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
const gsp=[[-18.5,-9.1],[-14,-9.1],[-9.4,-9.1],[-4.85,-9.1],[-18.4,12],[-14.1,12],[-9.6,12],[-5.4,12],[5.9,-10.6],[5.9,14],[32,1.5],[21,7.9]].map(([u,v])=>[+(u-CU).toFixed(2),+(v-CV).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Basiliek van het H. Sacrament Meerssen',origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.3,
  groundSamplePoints:gsp,
  replacesBuildings:['NL.IMBAG.Pand.0938100000007184'],
  description:'Maasgotische basiliek van mergel met schip en zijbeuken, luchtbogen en pinakels, transept, koor met vijfzijdige sluiting, laatgotisch noordportaal, sacristie met traptorentje en dakruiter met naald op de viering; oorsprong op de viering, z = 0 op NAP +59,28 m, +X langs de kerkas naar het oosten.',
  realWorld:{groundNapM:Z0,groundEastNapM:60.6,ridgeNapM:85.9,naveEavesNapM:78.3,aisleEavesNapM:69.9,lanternTopNapM:92.2,galleryTopNapM:99.1,spireTopNapM:113.3,lengthM:61.6,widthTranseptM:20.4},
  sources:['https://nl.wikipedia.org/wiki/Basiliek_van_het_H._Sacrament','https://www.wikidata.org/wiki/Q3036384','https://www.openstreetmap.org/way/280044331','https://monumentenregister.cultureelerfgoed.nl/monumenten/28446','https://commons.wikimedia.org/wiki/Category:Sint-Bartholomeuskerk_(Meerssen)','https://service.pdok.nl/lv/bag/wfs/v2_0','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0938100000007184','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
