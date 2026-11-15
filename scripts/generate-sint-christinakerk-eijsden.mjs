import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Christinakerk Eijsden (Vroenhof 13, gemeente Eijsden-Margraten): rooms-katholieke kerk, rijksmonument 15482. De
// mergelstenen toren zonder geledingen is 14e-eeuws, met een 17e-eeuwse leien spits; het driebeukige schip en het koor
// kregen in 1851 bakstenen buitenmuren met rondboogvensters. Basilicaal: middenschip met lichtbeuk onder een zadeldak dat
// zonder knik doorloopt over het koor, driezijdig gesloten met schilden; lage zijbeuken onder lessenaarsdaken; aan de
// westkant de rechthoekige toren met een geknikte, vierkante voet en een achtkante naald met een wijzergeveltje op de
// oostkant; zuidwestelijk van de toren een platte aanbouw, zuidoostelijk een platte sacristie.
// Stelsel: u langs de nok van west (toren) naar oost (koor), -2,0° vanaf oost (BAG-langsgevels -2,07° en -1,87°); v haaks
// naar het noorden; (0, 0) op RD 177190,012 / 309758,830 in de nok van het schip. z boven NAP +51,6: het maaiveld langs de
// noordgevel (AHN-DTM +51,9) min de groundOffset van 0,3 m. Het terrein loopt op van +51,1 in de Spauwenstraat voor de
// toren naar +53,0 achter het koor; de vlakke onderkant ligt daarom 0,8 m onder het model-nul (NAP +50,8).
const slug='sint-christinakerk-eijsden',B=-.8,G=51.6,O=[177190.012,309758.830],ANG=-2.0*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const oct=(c,r,ph=Math.PI/8)=>Array.from({length:8},(_,k)=>[c[0]+r*Math.cos(ph+k*Math.PI/4),c[1]+r*Math.sin(ph+k*Math.PI/4)]);
// Convexe veelhoek (linksom) d meter naar buiten verschoven.
const offsetConvex=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return [[p[0]+n[0]*d,p[1]+n[1]*d],[dx,dy]]});
  return L.map((l,i)=>{const [p1,d1]=L[(i+L.length-1)%L.length],[p2,d2]=l,den=d1[0]*d2[1]-d1[1]*d2[0],t=((p2[0]-p1[0])*d2[1]-(p2[1]-p1[1])*d2[0])/den;return [p1[0]+d1[0]*t,p1[1]+d1[1]*t]})};
// Dakvlak dat vanaf de lijn p→q (linksom, op hoogte E) met helling k naar binnen oploopt.
const hip=(p,q,k,E)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return [-k*n[0],-k*n[1],E+k*(p[0]*n[0]+p[1]*n[1])]};

// Middenschip en koor (BAG: lichtbeukmuren en koormuren op v -3,78 en 3,77; sluiting met schuine zijden onder 45° en de
// sluitwand op u 15,85): zadeldak met de nok op NAP +65,75 (AHN-DSM 65,6..65,7, 3D BAG 65,80), helling 0,81 per m (3D BAG
// 39,2° en 38,9°), goot daardoor op NAP +62,69 (AHN 62,7). Schild boven de sluitwand 1,6 per m (AHN: nok tot u 14,0, dan
// 65,1 / 64,3 / 63,7), schilden boven de schuine zijden 1,3 per m (AHN).
const NR=nap(65.75),K=.81,NW=3.775,NE=NR-K*NW,CU=15.85,CF=1.725,KE=1.6,KD=1.3,WU=-9.0;
const navePoly=[[WU,-NW],[CU-(NW-CF),-NW],[CU,-CF],[CU,CF],[CU-(NW-CF),NW],[WU,NW]];
const nave=roofed(navePoly,[[0,K,NR],[0,-K,NR],hip(navePoly[1],navePoly[2],KD,NE),hip(navePoly[2],navePoly[3],KE,NE),hip(navePoly[3],navePoly[4],KD,NE)]);
// Goot rondom middenschip en koor: 0,3 m uit de muur op een kraag van 45°, bovenkant 0,1 m boven de dakrand.
const naveCor=hull([...at(navePoly,NE-.45),...at(offsetConvex(navePoly,.3),NE-.15),...at(offsetConvex(navePoly,.3),NE+.1)]).intersect(prism(rect(-8.6,-6,18,6),0,40));

// Zijbeuken (BAG): noord van u -12,33 (langs de toren) tot 11,07, buitenmuur op v 6,82; zuid van u -8,53 tot 13,32,
// buitenmuur op v -7,28. Lessenaarsdaken uit het AHN en de 3D BAG: noord van NAP +59,5 tegen de lichtbeuk naar +57,2
// (0,75 per m, 3D BAG 36,9°), zuid van +59,45 naar +57,45 (0,57 per m, 3D BAG 29,6°).
const AN=6.82,AS=-7.28,KN=.75,KS=.57,AE_N=nap(59.5),AE_S=nap(59.45);
const aisleN=roofed(rect(-12.33,NW-.2,11.07,AN),[[0,-KN,AE_N+KN*NW]],20);
const aisleS=roofed(rect(-8.53,AS,13.32,-NW+.2),[[0,KS,AE_S+KS*NW]],20);
const gutter=(s,u0,u1,w,E)=>{const i=w-s*.05,o=w+s*.3;return hull([[u0,i,E-.45],[u1,i,E-.45],[u0,w,E-.45],[u1,w,E-.45],[u0,o,E-.15],[u1,o,E-.15],[u0,o,E+.1],[u1,o,E+.1],[u0,i,E+.1],[u1,i,E+.1]])};
const aisleGutters=[gutter(1,-12.33,11.07,AN,AE_N-KN*(AN-NW)),gutter(-1,-8.53,13.32,AS,AE_S-KS*(-AS-NW))];

// Toren (BAG: u -15,1 .. -8,6, v -3,63 .. 4,24; mergel, zonder geledingen): muren tot NAP +68,3 met een kroonlijst op een
// kraag van 45° tot +68,6 (AHN-DSM: dakvoet 68,6..68,7 rondom), een plint van 0,3 m tot NAP +55,8 (foto's van het westen).
const TU=[-15.1,-8.6],TV=[-3.63,4.24],TE=nap(68.3);
const towerRect=rect(TU[0],TV[0],TU[1],TV[1]),towerOut=rect(TU[0]-.3,TV[0]-.3,TU[1]+.3,TV[1]+.3);
const shaft=prism(towerRect,B,TE);
const plinth=hull([...at(towerOut,B),...at(towerOut,nap(55.8)-.3),...at(towerRect,nap(55.8))]);
// Geknikte spitsvoet: vierkant schild van de dakvoet (+68,6) naar een achthoek op NAP +70,5 (AHN 70,4..70,5); achtkante
// leien naald tot NAP +85,4 (kegelfit op het AHN-DSM rond de top: midden u -11,8, v 0,05, top 85,4, 5,3 m per m; zonder bol
// en haan), apothema 2,6 m op de voet (foto's: 5,0 m breed).
const SC=[-11.85,.15],SB=nap(70.5),ST=nap(85.4),SA=2.6/Math.cos(Math.PI/8);
const skirt=hull([...at(towerRect,TE),...at(towerOut,TE+.3),...at(towerOut,TE+.4),...at(oct(SC,SA),SB)]);
const needle=hull([...at(oct(SC,SA),SB-.05),[SC[0],SC[1],ST]]);
// Wijzergeveltje op de oostkant van de spitsvoet (foto's vanaf het noordoosten): 1,4 m breed, gevel tot 1,3 m boven de
// dakvoet en een punt tot 2,0 m, de nok de naald in.
const clock=hull([TU[1]+.2,SC[0]+1].flatMap(u=>[[-.7,TE+.3],[.7,TE+.3],[.7,TE+1.6],[0,TE+2.3],[-.7,TE+1.6]].map(([v,z])=>[u,SC[1]+v,z])));

// Platte aanbouw zuidwestelijk van de toren (BAG; dak NAP +54,7, 3D BAG 54,69..54,73).
const annex=prism([[-15.1,-3.5],[-8.4,-3.5],[-8.4,-7.33],[-8.76,-8.49],[-9.2,-10.6],[-12.85,-9.78],[-15.15,-9.17]],B,nap(54.7));
// Platte sacristie zuidoostelijk (BAG u 8,03 .. 13,32 tot v -10,33; dak NAP +55,4, 3D BAG 55,39..55,45).
const sacristy=prism(rect(8.03,-10.33,13.32,AS+.1),B,nap(55.4));
// Schoorsteen tegen de noordelijke lichtbeuk tussen de twee oostelijke vensters (foto's, AHN-DSM 64,6 op u 8..9): 0,9 bij
// 0,9 m tot NAP +64,8.
const chimney=prism(rect(7.85,NW-.1,8.75,NW+.9),nap(57),nap(64.8));

let solid=union([nave,naveCor,aisleN,aisleS,...aisleGutters,shaft,plinth,skirt,needle,clock,annex,sacristy,chimney]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het model-nul; boog met een spitse top van
// 60° (of recht met arch:false) en een plafond dat onder 45° de muur in loopt, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch=true}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=arch?[[-r,z0,0],[r,z0,0],[r,z1-r*1.2,1],[0,z1,1],[-r,z1-r*1.2,1]]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0],cuts=[];
// Lichtbeuk: vier rondboogvensters per kant van 1,1 m (foto's: NAP +59,85 tot +61,85, boven de lessenaarsdaken).
const BAY=[-4.4,.4,5.2,10.0];
for(const s of [1,-1])for(const u of BAY)cuts.push(opening([u,s*NW],[0,s],1.1,nap(59.85),nap(61.85)));
// Zijbeuken: rondboogvensters van 1,1 m onder die van de lichtbeuk (noord ook in de travee naast de toren, zuid niet voor
// de sacristie), een rondboogdeur van 1,6 m in de noordbeuk naast de toren (foto's vanaf het noordoosten).
for(const u of [-8.9,...BAY])cuts.push(opening([u,AN],N,1.1,nap(54.3),nap(56.4)));
for(const u of BAY.slice(0,3))cuts.push(opening([u,AS],S,1.1,nap(54.5),nap(56.6)));
cuts.push(opening([-10.9,AN],N,1.6,.05,nap(55.0),{depth:.5}));
// Koor: spitsboogvensters van 1,4 m in de schuine zijden (foto vanaf het noordoosten: NAP +53,3 tot +58,4) en een nis van
// 1,6 m met een beeld in de sluitwand (NAP +54,7 tot +59,0).
for(const i of [1,3]){const p=navePoly[i],q=navePoly[i+1],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);cuts.push(opening([(p[0]+q[0])/2,(p[1]+q[1])/2],[dy/l,-dx/l],1.4,nap(53.4),nap(58.4)))}
cuts.push(opening([CU,0],E,1.6,nap(54.7),nap(59.0)));
// Toren: rondboog-galmgaten van 1,1 m in de noord-, west- en zuidgevel (NAP +64,3 tot +67,4; de oostgevel heeft alleen een
// klein venster boven het dak), een smal venster in de westgevel.
cuts.push(opening([TU[0]+3.25,TV[1]],N,1.1,nap(64.3),nap(67.4)),opening([TU[0]+3.25,TV[0]],S,1.1,nap(64.3),nap(67.4)),opening([TU[0],.3],W,1.1,nap(64.3),nap(67.4)));
cuts.push(opening([TU[0],.3],W,.6,nap(58.5),nap(60.0),{arch:false}));
// Sacristie: twee rechte vensters in de zuidgevel (aangenomen).
for(const u of [9.6,11.8])cuts.push(opening([u,-10.33],S,1.0,nap(53.6),nap(54.9),{arch:false}));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,7 tot 1 m buiten de noordbeuk, het koor, de zuidbeuk en de sacristie (AHN-DTM +51,9 langs de
// noordgevel tot +53,0 achter het koor). Niet in de Spauwenstraat voor de toren (+51,1): daar reikt de vlakke onderkant.
const gp=[[-10,7.7],[-4,7.7],[2,7.7],[8,7.7],[12,5],[16.8,0],[15.5,-3.2],[14.2,-8],[11,-11.2],[5,-8.2],[0,-8.2],[-6,-8.2]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Christinakerk Eijsden',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0905100000011500'],description:'Driebeukige kerk met 14e-eeuwse mergelstenen toren en 17e-eeuwse spits, schip en koor in 1851 ommetseld: lichtbeuk met rondboogvensters onder een zadeldak dat over het driezijdig gesloten koor doorloopt, zijbeuken onder lessenaarsdaken, toren met plint, galmgaten en een geknikte spitsvoet met wijzergeveltje onder een achtkante naald, platte aanbouw en sacristie; oorsprong in de nok van het schip, X-as langs de nok van west naar oost.',realWorld:{groundNapM:[51.1,53.0],modelZeroNapM:G,naveRidgeNapM:65.75,naveEaveNapM:+(G+NE).toFixed(2),naveRoofSlopeDeg:39,naveWidthM:2*NW,aisleEavesNapM:[57.2,57.45],towerM:[6.5,7.87],towerCorniceNapM:68.3,spireBaseNapM:70.5,spireTopNapM:85.4,annexRoofNapM:54.7,sacristyRoofNapM:55.4,built:'toren 14e eeuw, spits 17e eeuw, schip en koor 1851'},sources:['https://nl.wikipedia.org/wiki/Sint-Christinakerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/15482','https://commons.wikimedia.org/wiki/Category:Sint-Christinakerk_(Eijsden)','https://www.wikidata.org/wiki/Q4946414','https://www.openstreetmap.org/way/274775406','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0905100000011500','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
