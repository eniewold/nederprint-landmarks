import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// De Brug, Wapenveld (gemeente Heerde, Gelderland), Kanaaldijk 57: gereformeerde kerk uit 1912-1914 (windvaan 1914), sinds 1969
// Nederlands Gereformeerde Kerk, geen monument. Bakstenen zaalkerk zonder toren met de voorgevel naar de Kanaaldijk (west):
// topgevel met hoekpijlers, verhoogde gevelrand en een sokkel met windvaan op de top, rondboogvensters en een ingang onder een
// segmentboog; zijgevels met lisenen, hoge gekoppelde rondboogvensters en een plint. Verbouwd in 1999: aan de noordkant een
// vierkant paviljoen met schilddak (30 graden gedraaid), achter de kerk een plat afgedekte aanbouw en een zaal met zadeldak.
// Eén BAG-pand (0246100000010937, bouwjaar 1912) voor kerk en aanbouwen.
// Gebouwstelsel: u langs de zijgevels van west naar oost (22,17 graden in RD, de BAG-gevels en de nok in de 3D BAG), v 90 graden
// linksom (noord). De zuidwesthoek van de kerkzaal, RD 202080,80 / 493257,30, ligt op u = 0, v = 0. De oorsprong ligt midden in
// de kerkzaal (u = 11,08, v = 5,545); het model staat in x = u - 11,08, y = v - 5,545, de voorgevel kijkt naar -x.
// Hoogtes ten opzichte van NAP +4,30: AHN dtm_05m 4,45-4,65 rond de kerkzaal, 4,15-4,35 langs de aanbouwen, 3,2-3,8 aan de
// oostpunt (3D BAG-grondvlak 3,77). Het maaiveld daalt 1,3 m over de lengte; met groundOffsetMetres -0,3 lag de voet in de export maar
// 0,41 m (mediaan) onder het PDOK-maaiveld en zweefde de oostpunt (min -0,08). Daarom staat het gebouw ZS = 0,3 m boven de modelnul en
// is groundOffsetMetres -0,6: de gevels staan even hoog als met -0,3, de modelnul en de voet (B + ZS = -0,6) liggen 0,3 m dieper.
const slug='de-brug-wapenveld',G0=4.30,ZS=.3,B=-.9,UO=11.08,VO=5.545;
const C0=[202080.80,493257.30],A=22.17*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+UO*ax[0]+VO*nx[0]).toFixed(2),+(C0[1]+UO*ax[1]+VO*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak boven de muurlijn p0-p1 (binnenkant links van p0->p1): goot e op de muur, helling k naar binnen.
const edgePlane=([u0,v0],[u1,v1],e,k)=>{const L=Math.hypot(u1-u0,v1-v0),n=[-(v1-v0)/L,(u1-u0)/L];return [k*n[0],k*n[1],e-k*(n[0]*u0+n[1]*v0)]};
// Gootlijst langs p0-p1: overstek ds, plaat th dik aan de buitenrand, onderkant onder 45 graden terug naar de muur.
const eaveStrip=(p0,p1,e,k,planes,ext=[0,0],ds=.35,th=.25)=>{const L=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]),d=[(p1[0]-p0[0])/L,(p1[1]-p0[1])/L],out=[d[1],-d[0]];
  const at=(p,s,o,z)=>[p[0]+d[0]*s+out[0]*o,p[1]+d[1]*s+out[1]*o,z];const zo=e-k*ds-th,pts=[];
  for(const [p,s] of [[p0,-ext[0]],[p1,ext[1]]])pts.push(at(p,s,-.1,zo-ds-.1),at(p,s,ds,zo),at(p,s,ds,e+3),at(p,s,-.1,e+3));
  return trim(hull(pts),planes)};
const box=(u0,v0,u1,v1,z0,z1)=>prism(rect(u0,v0,u1,v1),z0,z1);

// Kerkzaal (BAG): u = 0 tot 22,17, v = 0 tot 11,09. Zadeldak met helling 0,938 (43 graden; 3D BAG 42,9-43,1, AHN 0,94) tot de
// nok op NAP +15,62 (3D BAG 15,59-15,64, AHN 15,3-15,6) op v = 5,545; goten op NAP +10,42 (3D BAG 10,38-10,56).
const L=22.17,W=11.09,VC=W/2,R=15.62-G0,K=.938,E=R-K*VC;
const hallRoof=[[0,-K,R+K*VC],[0,K,R-K*VC]];
const hall=trim(prism(rect(0,0,L,W),B,20),hallRoof);
const hallEaves=[eaveStrip([0,0],[L,0],E,K,hallRoof),eaveStrip([L,W],[0,W],E,K,hallRoof)];
// Plint (foto's): 0,15 m vooruit tot 1,1 m (0,9 m boven het maaiveld van NAP +4,5), afzaat onder 45 graden.
const plinth=hull([...[[-.15,-.15],[L+.15,-.15],[L+.15,W+.15],[-.15,W+.15]].map(([u,v])=>[u,v,B]),...[[-.15,-.15],[L+.15,-.15],[L+.15,W+.15],[-.15,W+.15]].map(([u,v])=>[u,v,1.1]),
  ...[[0,0],[L,0],[L,W],[0,W]].map(([u,v])=>[u,v,1.25])]);
// Gevelranden van voor- en achtergevel: 0,45 m dik, 0,3 m boven de dakvlakken (foto's: zinken afdekking op de gevel).
const copings=[rect(0,-.0,.45,W),rect(L-.45,0,L,W)].map(r=>trim(prism(r,B,20),hallRoof.map(([a,b,c])=>[a,b,c+.3])));
// Hoekpijlers (foto's van west, zuidoost en zuid): 0,9 m in het vierkant, 0,3 m buiten de zijgevels, tot 1,3 m boven de goot met een
// piramidekapje van 0,5 m.
const PT=E+1.3;
const pier=(u0,v0)=>union([box(u0,v0,u0+.9,v0+.9,B,PT),hull([[u0,v0,PT-.1],[u0+.9,v0,PT-.1],[u0+.9,v0+.9,PT-.1],[u0,v0+.9,PT-.1],[u0,v0,PT],[u0+.9,v0,PT],[u0+.9,v0+.9,PT],[u0,v0+.9,PT],[u0+.45,v0+.45,PT+.5]])]);
const piers=[pier(-.05,-.3),pier(-.05,W-.6),pier(L-.85,-.3),pier(L-.85,W-.6)];
// Lisenen op de zijgevels (foto zuidgevel): vijf traveeën tussen de hoekpijlers, lisenen 0,7 m breed en 0,2 m vooruit tot de goot.
const BAY=(L-1.7)/5,lis=[];
for(let i=1;i<5;i++){const u=.85+BAY*i;lis.push(box(u-.35,-.2,u+.35,.1,B,E-.2),box(u-.35,W-.1,u+.35,W+.2,B,E-.2))}
// Voorgevel: op de top een gemetselde sokkel (1,6 m breed) met daarop een vierkante voet van 1,0 m voor de windvaan, tot 1,1 m boven
// de nok met een kapje (foto's west); de windvaan zelf is te dun.
const crown=union([trim(box(-.1,VC-.8,.6,VC+.8,R-2.2,R+.2),hallRoof.map(([a,b,c])=>[a,b,c+1.0])),box(-.1,VC-.5,.9,VC+.5,R-1,R+1.1),
  hull([[-.1,VC-.5,R+1],[.9,VC-.5,R+1],[.9,VC+.5,R+1],[-.1,VC+.5,R+1],[-.1,VC-.5,R+1.1],[.9,VC-.5,R+1.1],[.9,VC+.5,R+1.1],[-.1,VC+.5,R+1.1],[.4,VC,R+1.5]])]);
// Ingang: omlijsting van 2,8 m breed die 0,15 m vooruitsteekt tot 3,4 m.
const portal=box(-.15,VC-1.4,0,VC+1.4,B,3.4);
// Achtergevel: gemetselde schoorsteenstrook midden op de gevel (0,8 m breed, 0,2 m vooruit) tot een schoorsteen van 0,9 m op de top,
// 1,0 m boven de nok (foto zuidoost).
const flue=union([box(L,VC-.4,L+.2,VC+.4,B,R-.3),box(L-.7,VC-.45,L+.2,VC+.45,R-1.5,R+1.0)]);

// Paviljoen aan de noordkant (BAG en 3D BAG, 1999): vierkant van 8,06 m, 30 graden gedraaid ten opzichte van de kerkzaal, midden op
// u = 12,68, v = 12,13. Schilddak met de nok evenwijdig aan de noordoostzijde: goten NAP +9,5 (3D BAG 9,58-9,87, AHN 9,4-9,6), nok NAP
// +13,15 (AHN 13,1-13,2), lange zijden 42 graden (3D BAG 42,6), schild aan de noordwestkant 54 graden (3D BAG 54,1). Naar het zuidoosten
// loopt de nok door tot hij in het dak van de kerkzaal verdwijnt (AHN: nok op NAP +13,1 tot v = 8,5).
const PC=[12.68,12.13],PA=[-.5,Math.sqrt(3)/2],PB=[Math.sqrt(3)/2,.5],PH=4.03,PE=9.5-G0,PR=13.15-G0,PK=(PR-PE)/PH,PKH=1.4;
const pp=(s,t)=>[PC[0]+PA[0]*s+PB[0]*t,PC[1]+PA[1]*s+PB[1]*t];
const pS=pp(-PH-1.6,-PH),pE=pp(-PH-1.6,PH),pN=pp(PH,PH),pW=pp(PH,-PH);
// Het driehoekje tussen de westhoek en de noordgevel van de kerkzaal hoort bij het BAG-grondvlak (u = 7,17).
const pavPoly=[pS,pE,pN,pW,[7.17,13.62],[7.17,10.5]];
const pavRoof=[edgePlane(pE,pN,PE,PK),edgePlane(pN,pW,PE,PKH),edgePlane(pW,pS,PE,PK)];
const pavilion=trim(prism(pavPoly,B,20),pavRoof);
const pavEaves=[eaveStrip(pp(-2.2,PH),pN,PE,PK,pavRoof,[0,.3],.3,.2),eaveStrip(pN,pW,PE,PKH,pavRoof,[.3,.3],.3,.2),eaveStrip(pW,pp(-1.2,-PH),PE,PK,pavRoof,[.3,0],.3,.2)];
// Lage tussenbouw tussen paviljoen en aanbouw (AHN NAP +6,8, plat): u = 15,5 tot 22,17, v = 11 tot 14,45.
const link=prism([[15.5,14.45],[15.5,11],[22.17,11],[22.17,14.45]],B,6.8-G0);

// Aanbouwen achter de kerk (BAG, AHN, foto zuidoost):
// - plat afgedekt blok tegen de achtergevel, u = 22,17 tot 28,82, v = 0 tot 11, NAP +8,0, met een daklijst;
// - plat afgedekte gang en noordstrook op NAP +7,65: u = 28,82 tot 34,79 (zuidgevel terug op v = 1,04, met luifel boven de ingang op
//   NAP +7,4) en u = 22,17 tot 50,88, v = 9 tot 14,45;
// - zaal met zadeldak (helling 0,54 = 28,4 graden; 3D BAG 28,6-29,8) en nok op v = 4,6: u = 34,79 tot 45,8, v = 0,22 tot 9,0, nok NAP +10,4
//   (3D BAG 10,43, AHN 10,2-10,4), en een lager deel u = 45,8 tot 51,07, v = 0,99 tot 8,2, nok NAP +9,72 (3D BAG 9,68-9,72), beide met
//   een topgevel aan de kopse kanten.
const E1=8.0-G0,E2=7.65-G0,EK=.54,EV=4.6;
const ext1=box(L-.1,0,28.82,11,B,E1),ext1Lijst=hull([[L,-.3,E1-.25],[28.82+.3,-.3,E1-.25],[28.82+.3,-.3,E1],[L,-.3,E1],[L,0,E1-.55],[28.82,0,E1-.55],[28.82,0,E1],[L,0,E1]]);
const ext2=union([box(28.7,1.04,34.9,14.45,B,E2),box(L-.1,9,50.88,14.45,B,E2)]);
const canopy=hull([[28.82,.2,7.4-G0],[34.79,.2,7.4-G0],[28.82,.2,7.4-G0-.25],[34.79,.2,7.4-G0-.25],[28.82,1.04,7.4-G0-1.1],[34.79,1.04,7.4-G0-1.1],[28.82,1.04,7.4-G0],[34.79,1.04,7.4-G0]]);
const saddle=(u0,v0,u1,v1,ridge)=>{const pl=[[0,EK,ridge-EK*EV],[0,-EK,ridge+EK*EV]];const e0=ridge-EK*(EV-v0);
  return union([trim(box(u0,v0,u1,v1,B,20),pl),eaveStrip([u0,v0],[u1,v0],e0,EK,pl,[0,0],.4,.2),eaveStrip([u1,v1],[u0,v1],ridge-EK*(v1-EV),EK,pl,[0,0],.4,.2)])};
const ext3=saddle(34.79,.22,45.8,9.0,10.4-G0),ext4=saddle(45.8,.99,51.07,8.2,9.72-G0);

let solid=union([hall,...hallEaves,plinth,...copings,...piers,...lis,crown,portal,flue,pavilion,...pavEaves,link,ext1,ext1Lijst,ext2,canopy,ext3,ext4]);

// Vensters, deuren en blindnissen met een spitse bovenkant van 45 graden (printbaar; de rondbogen zijn zo benaderd).
// niche(u, v, hoek, breedte, z0, z1, diepte): (u, v) op het geveloppervlak, hoek = richting de muur in.
const niche=(u,v,ang,w,z0,z1,depth=.35)=>{const r=w/2,p=[];
  for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-.6,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,ang-90]).translate([u,v,0])};
const cuts=[];
// Zijgevels: per travee een hoog gekoppeld rondboogvenster (1,5 m breed, 2,2-5,6 m boven NAP +4,3); aan de noordkant alleen in de
// traveeën naast het paviljoen.
for(let i=0;i<5;i++){const u=.85+BAY*(i+.5);cuts.push(niche(u,0,90,1.5,2.2,5.6,.3));if(i===0)cuts.push(niche(u,W,-90,1.5,2.2,5.6,.3));if(i===4)cuts.push(niche(u,W,-90,1.5,2.9,5.6,.3))}
// Voorgevel (foto's west): deur 1,9 m breed tot 3,1 m in de omlijsting, twee gekoppelde rondboogvensters (1,7 m, 1,3-4,6 m) op 3,2 m
// uit het midden, een hoog venster (1,7 m, 4,6-7,6 m) boven de deur en een rond ventilatievenster (als nis van 1,0 m) in de top.
cuts.push(niche(-.15,VC,0,1.9,.1,3.1,.4),niche(0,VC-3.2,0,1.7,1.3,4.6),niche(0,VC+3.2,0,1.7,1.3,4.6),niche(0,VC,0,1.7,4.6,7.6),niche(0,VC,0,1.0,8.5,9.7,.3));
// Achtergevel (foto zuidoost): twee blinde dubbele boognissen (2,2 m, 4,3-7,3 m) boven het dak van de aanbouw.
cuts.push(niche(L,VC-2.8,180,2.2,4.3,7.3,.25),niche(L,VC+2.8,180,2.2,4.3,7.3,.25));
// Aanbouwen (foto zuidoost): drie vensters in het platte blok, drie grote vensters in de zaal met zadeldak, deur onder de luifel.
for(const u of [23.6,25.5,27.4])cuts.push(niche(u,0,90,1.1,.9,2.9,.3));
for(const u of [37.5,41,44.3])cuts.push(niche(u,.22,90,2.2,.9,3.2,.3));
cuts.push(niche(31.8,1.04,90,1.6,0,2.4,.3));
// Paviljoen: ingang op de noordwestzijde en vensters op de noordoostzijde (aangenomen, geen foto).
{const [u,v]=pp(PH,-1.8);cuts.push(niche(u,v,-60,1.8,.1,2.6,.3))}
for(const s of [-.5,2.2]){const [u,v]=pp(s,PH);cuts.push(niche(u,v,-150,1.2,1.4,3.8,.3))}
solid=solid.subtract(union(cuts)).translate([-UO,-VO,ZS]);

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8 m buiten de gevels: langs de zuidgevel van kerkzaal en aanbouw, voor de voorgevel, ten noorden van paviljoen
// en aanbouw. De oostpunt (AHN 3,2-3,8, een lager erf) blijft buiten de bemonstering.
const groundSamplePoints=[[-8.08,-6.35],[-0.08,-6.35],[7.92,-6.35],[-11.88,-2.55],[-11.88,2.45],[0.92,12.96],[7.92,9.66],[13.92,-6.35],[20.92,-6.35],[18.92,9.66],[30.92,9.66]];
await writeLandmark({slug,base:B+ZS,nodes:[['building:kerk',solid]],catalog:{name:'De Brug Wapenveld',origin:O,xAxis:axis,groundOffsetMetres:-.6,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0246100000010937'],
  description:'Bakstenen zaalkerk uit 1914 zonder toren onder een zadeldak van 43 graden, voorgevel (-x) met hoekpijlers, gevelrand en windvaansokkel, zijgevels met lisenen en rondboogvensters; paviljoen met schilddak aan de noordkant en aanbouwen met plat dak en zadeldak achter de kerk; oorsprong midden in de kerkzaal.',
  realWorld:{groundNapM:G0,hallRidgeNapM:15.62,hallEavesNapM:10.42,hallPitchDeg:43.2,hallM:[L,W],pavilionRidgeNapM:13.15,pavilionEavesNapM:9.5,pavilionSideM:8.06,annexRidgeNapM:10.4,annexFlatNapM:[8.0,7.65],lengthM:51.07},
  sources:['https://reliwiki.nl/index.php/Wapenveld,_Kanaaldijk_57_-_De_Brug','https://www.openstreetmap.org/way/265811644','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0246100000010937','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
