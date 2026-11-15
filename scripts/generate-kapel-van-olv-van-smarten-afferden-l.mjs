import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Kapel van O.L. Vrouw van Smarten (Langstraat 1, Afferden L, gemeente Bergen (L)), rijksmonument 9023: een kleine
// kruisvormige Mariakapel van 1612 met een vierkant klokkenspitsje op de kruising, waartegen in 1909 een grote zeszijdige
// kapel met lantaarn, uitbouw en portaal is gebouwd (BAG-bouwjaar 1904). Baksteen; de zeshoek heeft lisenen op de hoeken,
// een rondboogfries onder de goot, een rondom lopend lessenaarsdak tegen een zeszijdige lichtbeuk met in elk vlak een
// gekoppeld rondboogvenster, een zeszijdige tentdak en een open lantaarn met een spitsje. Aan de zuidwestkant staat het
// portaal met een topgevel en een rondboogdeur, aan de noordoostkant de uitbouw met schilddak die de oude kapel verbindt.
// Stelsel: u haaks op het portaalvlak naar het noordoosten (24,7° vanaf oost: kleinstekwadratenfit van de zes BAG-hoeken op
// een regelmatige zeshoek, de vlakken van de oude kapel lopen op 23,2..24,7°), v haaks erop; (0, 0) op RD 198285,972 /
// 405255,257, het midden van de zeshoek. z boven NAP +13,5 (AHN-DTM rond de kapel 13,5..13,6, aan de zuidoostkant 13,8..13,9).
const slug='kapel-van-olv-van-smarten-afferden-l',B=-.3,G=13.5,O=[198285.972,405255.257],ANG=24.7*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
// Regelmatige zeshoek met apotheem a, vlaknormalen op 0, ±60, ±120 en 180° (een vlak haaks op +u).
const hexRing=(a,c=[0,0])=>{const R=a/Math.cos(Math.PI/6);return Array.from({length:6},(_,k)=>{const t=(30+60*k)*Math.PI/180;return [c[0]+R*Math.cos(t),c[1]+R*Math.sin(t)]})};
const hex3=(a,z,c)=>at(hexRing(a,c),z);

// Zeshoek (BAG: omgeschreven straal 5,55 m, apotheem 4,81 m, kleinstekwadratenfit binnen 0,1 m): muur en goot op NAP
// +19,35 (3D BAG 19,3..19,45, AHN 19,2..19,4 net binnen de goot). Rondboogfries als kraag onder 45° tot 0,26 m buiten de muur.
const A=4.81,EAVE=5.85,AE=5.07;
const walls=prism(hexRing(A),B,EAVE);
const cornice=hull([...hex3(A,EAVE-.66),...hex3(AE,EAVE-.4),...hex3(AE,EAVE)]);
// Lisenen op de hoeken (foto's: lisenen van circa 0,6 m langs beide vlakken, 0,2 m voor het metselwerk), tot onder het fries.
const lisenen=hexRing(A).map(([x,y],k)=>{const R=Math.hypot(x,y),t1=(30+60*k-60)*Math.PI/180,t2=(30+60*k)*Math.PI/180;
  const n1=[Math.cos(t1+Math.PI/6),Math.sin(t1+Math.PI/6)],n2=[Math.cos(t2+Math.PI/6),Math.sin(t2+Math.PI/6)];
  const e1=[n1[1],-n1[0]],e2=[-n2[1],n2[0]],L=.6,D=.2,m=[(n1[0]+n2[0]),(n1[1]+n2[1])],ml=Math.hypot(...m);
  const p=[[x+e1[0]*L,y+e1[1]*L],[x+e1[0]*L+n1[0]*D,y+e1[1]*L+n1[1]*D],[x+m[0]/ml*D/Math.cos(Math.PI/6),y+m[1]/ml*D/Math.cos(Math.PI/6)],
    [x+e2[0]*L+n2[0]*D,y+e2[1]*L+n2[1]*D],[x+e2[0]*L,y+e2[1]*L],[x*.85,y*.85]];
  return prism(p,B,EAVE-.66)});
// Rondom lopend dak van 45° van de goot tot de lichtbeuk (3D BAG 21,5..21,9 tegen de lichtbeuk, AHN 20,3 op 0,8 m binnen
// de muur): zeshoekige afgeknotte piramide van apotheem 5,07 op 5,85 m naar 2,65 op 8,27 m.
const DA=2.65,lowerRoof=hull([...hex3(AE,EAVE),...hex3(DA,EAVE+(AE-DA))]);
// Lichtbeuk (AHN-omhullende boven 9,5 m: apotheem 2,6..2,75 langs u, omgeschreven 3,0..3,1 langs v): zeshoek van apotheem
// 2,65 tot de kroonlijst op 11,1 m (NAP +24,6; 3D BAG 24,2..25,0 aan de voet van het tentdak), kraag onder 45° tot 2,9.
const DT=11.1;
const drum=prism(hexRing(DA),EAVE,DT);
const drumCornice=hull([...hex3(DA,DT-.3),...hex3(2.9,DT-.05),...hex3(2.9,DT)]);
// Tentdak van 51° (AHN: 12,0..12,2 m op 2 m en 13,1..13,6 m op 1 m van het midden), zes vlakken.
const K=1.25,tent=hull([...hex3(2.9,DT),[0,0,DT+2.9*K]]);
// Lantaarn (foto's 1910 en 1960: zes open bogen tussen stijlen, circa 1,2 m breed en 1,2 m hoog, met een zeszijdig spitsje,
// bol en kruis): dicht zeskantig blok van 1,3 m over de hoeken vanaf het tentdak tot 15,0 m, spitsje tot 15,9 m (AHN 15,8).
const lantern=prism(hexRing(.56),13.6,15.0);
const lanternCap=hull([...hex3(.56,14.95),...hex3(.66,15.05),[0,0,15.9]]);

// Portaal (BAG: u -6,55 .. -4,84, v -1,51 .. 1,46): muren tot 2,6 m, zadeldak van 52° met de nok op 4,5 m langs u (3D BAG
// 17,6..17,95 aan de kopgevel), topgevel 0,2 m boven de dakvlakken.
const PU=-6.55,PW=1.48,PE=2.6,PR=4.5,PK=(PR-PE)/PW;
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const portal=roofed(rect(PU,-PW,-4.4,PW),[[0,PK,PR],[0,-PK,PR]]);
const portalGable=roofed(rect(PU,-PW,PU+.35,PW),[[0,PK,PR+.2],[0,-PK,PR+.2]]);

// Uitbouw tegen het noordoostvlak (BAG: u 4,84 .. 7,63, v -2,61 .. 2,64): muren tot de goot van de zeshoek, schilddak van
// 39° rondom (AHN: nok 8,2..8,3 m van de lichtbeuk tot u 4,5, dan het schild tot de goot bij u 7,9; dwars 6,2 m op v ±2,5
// en 7,5 m midden bij u 6), 0,25 m overstek met een kraag onder 45°. De nok loopt door tot tegen de lichtbeuk.
const XU=7.63,XW=2.62,XO=.25,XK=.8,XR=EAVE+(XW+XO)*XK;
const annex=prism(rect(4.2,-XW,XU,XW),B,EAVE);
const annexRoof=hull([...at(rect(DA,-XW-XO,XU+XO,XW+XO),EAVE),...at(rect(DA,-XW,XU,XW),EAVE-.25),[DA-.25,0,XR],[XU+XO-(XW+XO),0,XR]]);

// Oude kruiskapel (BAG: Grieks kruis met armen van 2,38 m breed, midden u 9,33 / v -0,1, armen tot u 11,42, v 1,95 en
// v -2,16; de westarm zit in de uitbouw): muren tot 2,3 m (foto 1895: muur circa 2,4 m naast de pastoor, 3D BAG 15,3..16,0 op
// de armeinden), schilddaken van 45° met de nokken op 3,5 m (AHN 3,4..4,3 rond de kruising), 0,2 m overstek met een kraag.
const CC=[9.33,-.1],CH=1.19,CL=2.07,CE=2.3,CO=.2,CR=CE+(CH+CO)*1.0-.2*1.0;
const armUV=(u0,u1,v0,v1,z)=>at(rect(u0,v0,u1,v1),z);
const crossWalls=union([prism(rect(7.4,CC[1]-CH,CC[0]+CL,CC[1]+CH),B,CE),prism(rect(CC[0]-CH,-2.17,CC[0]+CH,1.97),B,CE)]);
const uE=CC[0]+CL,vN=1.97,vS=-2.17;
const crossRoofs=union([
  hull([...armUV(7.4,uE,CC[1]-CH,CC[1]+CH,CE-.2),...armUV(7.4,uE+CO,CC[1]-CH-CO,CC[1]+CH+CO,CE),[7.4,CC[1],CR],[uE+CO-(CH+CO),CC[1],CR]]),
  hull([...armUV(CC[0]-CH,CC[0]+CH,vS,vN,CE-.2),...armUV(CC[0]-CH-CO,CC[0]+CH+CO,vS-CO,vN+CO,CE),[CC[0],vS-CO+(CH+CO),CR],[CC[0],vN+CO-(CH+CO),CR]]),
]);
// Klokkenspitsje op de kruising (register: vierkant; foto's 1895 en 1960: open klokkenstoel van circa 0,9 m met een
// spits): dicht blok van 0,95 m tot 4,3 m met een kraag en een vierzijdige spits tot 5,3 m.
const ridgeTurret=prism(rect(CC[0]-.475,CC[1]-.475,CC[0]+.475,CC[1]+.475),CR-.4,4.3);
const turretCap=hull([...at(rect(CC[0]-.475,CC[1]-.475,CC[0]+.475,CC[1]+.475),4.25),...at(rect(CC[0]-.575,CC[1]-.575,CC[0]+.575,CC[1]+.575),4.35),[CC[0],CC[1],5.3]]);

let solid=union([walls,cornice,...lisenen,lowerRoof,drum,drumCornice,tent,lantern,lanternCap,portal,portalGable,annex,annexRoof,crossWalls,crossRoofs,ridgeTurret,turretCap]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het maaiveld; rondboog met een punt onder 45°
// en een plafond dat onder 45° de muur in loopt, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=[[-r,z0,0],[r,z0,0],[r,z1-r,1],[0,z1,1],[-r,z1-r,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const dir=d=>[Math.cos(d*Math.PI/180),Math.sin(d*Math.PI/180)];
const cuts=[];
// Zeshoek: in de vier vrije vlakken twee smalle rondboogvensters van 0,7 m, van 2,9 tot 4,9 m (foto's 1910 en 1960).
for(const d of [60,120,-120,-60]){const n=dir(d),t=[-n[1],n[0]];for(const s of [-.8,.8])cuts.push(opening([n[0]*A+t[0]*s,n[1]*A+t[1]*s],n,.7,2.9,4.9))}
// Lichtbeuk: in elk vlak een gekoppeld rondboogvenster onder één ontlastingsboog, als nis van 1,4 m van 8,6 tot 10,4 m.
for(let d=0;d<360;d+=60){const n=dir(d);cuts.push(opening([n[0]*DA,n[1]*DA],n,1.4,8.6,10.4,{depth:.3}))}
// Portaal: rondboogdeur van 1,5 m tot 3,6 m in de topgevel (foto 1910).
cuts.push(opening([PU,0],[-1,0],1.5,.05,3.6,{depth:.4}));
// Uitbouw: een rondboogvenster van 0,8 m in elke zijgevel (foto 1960: hoge smalle vensters aan de noordwestkant).
for(const s of [-1,1])cuts.push(opening([6.25,s*XW],[0,s],.8,2.6,4.6));
// Oude kapel: een rondboogvenstertje van 0,8 m in de drie vrije armeinden (foto 1960, foto 1895: rond venstertje).
cuts.push(opening([uE,CC[1]],[1,0],.8,.8,1.95),opening([CC[0],vN],[0,1],.8,.8,1.95),opening([CC[0],vS],[0,-1],.8,.8,1.95));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());

// Maaiveld: punten 0,8 m voor de vier vrije zeshoekvlakken, voor en naast het portaal, naast de uitbouw en voor de drie
// armeinden van de oude kapel (AHN-DTM 13,5..13,6, aan de zuidoostkant 13,8..13,9). groundOffset -0,5: met -0,3 lag het
// PDOK-maaiveld binnen de muren maar 0,25..0,61 m (mediaan 0,36) boven de modelvoet.
const gp=[[-7.3,0],[-5.7,-2.3],[-5.7,2.3],[-2.8,-4.85],[-2.8,4.85],[2.8,-4.85],[2.8,4.85],[6.3,-3.4],[6.3,3.4],[12.2,-.1],[9.33,2.75],[9.33,-2.95]];
await writeLandmark({slug,base:B,nodes:[['building:kapel',solid]],catalog:{name:'Kapel van O.L.V. van Smarten Afferden',origin:O,xAxis:axis,groundOffsetMetres:-.5,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0893100000144845'],
  description:'Zeszijdige kapel van 1909 met lisenen, rondboogfries, rondom lopend dak, lichtbeuk met gekoppelde rondboogvensters, tentdak en lantaarn, met een portaal met topgevel aan de zuidwestkant en aan de noordoostkant een uitbouw met schilddak naar de kleine kruisvormige Mariakapel van 1612 met klokkenspitsje; oorsprong in het midden van de zeshoek, X-as haaks op het portaalvlak naar het noordoosten.',
  realWorld:{groundNapM:G,eaveNapM:+(G+EAVE).toFixed(2),drumCorniceNapM:+(G+DT).toFixed(2),lanternTopNapM:+(G+15.9).toFixed(2),hexagonCircumradiusM:5.55,oldChapelEaveNapM:+(G+CE).toFixed(2)},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/9023','https://bedevaart.meertens.knaw.nl/gallery/12/1623','https://commons.wikimedia.org/wiki/File:Exterieur_aanzicht_-_Afferden_-_20005206_-_RCE.jpg','https://commons.wikimedia.org/wiki/Category:O.L._Vrouw,_Moeder_van_Smartenkapel_(Afferden,_Limburg)','https://www.openstreetmap.org/way/274986888','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0893100000144845','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),outDir=path.join(root,slug),input=await readFile(path.join(outDir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(outDir,`${slug}-1-${target}.stl`),result)}const mf=path.join(outDir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
