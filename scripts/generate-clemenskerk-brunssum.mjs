import {union,hull,prism,rect,circle,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Oude Sint-Clemenskerk Brunssum (Groeneweg 2, Brunssum; rijksmonument 42088): wit gepleisterd zaalkerkje op een heuvel aan de
// rand van het kloostercomplex. Eenbeukig schip met een 11e-eeuwse kern, een vijfzijdig gesloten koor (tussen 1669 en 1722)
// onder een doorlopend pannendak met een schild per koorzijde, een lage sacristie met zadeldak tegen de koorsluiting, en een
// vierkante westtoren van 1746 met een ingesnoerde achtkante leien spits: een lage voet over het hele vierkant met driehoeken
// naar de hoeken, daarboven een steile naald en een dakkapelletje aan de oostzijde. Tot 1879 parochiekerk van Merkelbeek.
// Stelsel: u langs de nok naar het koor (16,6° vanaf oost; BAG-langsgevels 16,7 en 16,5°, 3D BAG-dakvlakken -16 en 164°),
// v haaks naar het noordnoordwesten; (0, 0) op RD 195188,000 / 329814,000, midden tussen de langsgevels van het schip.
// z boven NAP +80,4 (AHN-DTM op het heuvelplateau rond de kerk 80,3 .. 80,5; de heuvel valt pas 6 .. 8 m buiten de muren af).
const slug='clemenskerk-brunssum',B=-.45,G=80.4,O=[195188,329814],ANG=16.6*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
// Convexe veelhoek met alle zijden evenwijdig naar buiten verschoven (verstekhoeken).
const grow=(poly,d)=>{const n=poly.length,L=poly.map((p,i)=>{const q=poly[(i+1)%n],l=Math.hypot(q[0]-p[0],q[1]-p[1]),nx=(q[1]-p[1])/l,ny=-(q[0]-p[0])/l;return [p[0]+nx*d,p[1]+ny*d,q[0]-p[0],q[1]-p[1]]});
  return L.map((a,i)=>{const b=L[(i+n-1)%n],det=b[2]*a[3]-b[3]*a[2],t=((a[0]-b[0])*a[3]-(a[1]-b[1])*a[2])/det;return [b[0]+b[2]*t,b[1]+b[3]*t]})};
// Dakvlak dat met helling k omhoog loopt vanaf de gootlijn p→q (veelhoek tegen de klok in, buitenkant rechts) op hoogte e.
const eavePlane=(p,q,e,k)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),nx=(q[1]-p[1])/l,ny=-(q[0]-p[0])/l;return [-k*nx,-k*ny,e+k*(nx*p[0]+ny*p[1])]};
// Dak met overstek: de muren tot de dakvlakken, plus een dakrand die d buiten de muren uitsteekt en aan de onderkant onder
// 45° naar de muur terugloopt (printbaar zonder steun). `cut` snijdt de rand aan de kant van een aansluitend bouwdeel af.
const withEaves=(poly,planes,e,d,cut)=>{let rim=hull([...at(poly,e-.45-d),...at(grow(poly,d),e-.45),...at(grow(poly,d),40)]);
  for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);rim=rim.trimByPlane([a/n,b/n,-1/n],-c/n)}if(cut)rim=rim.trimByPlane(cut[0],cut[1]);return union([roofed(poly,planes),rim])};

// Schip en koor (BAG 0899100000263131): langsgevels op v ±4,02 (BAG -4,01 / +4,05, noordgevel ten oosten van u 2,4 op +3,89),
// westgevel op u -9,17. Het koor sluit af met vijf zijden van een regelmatige tienhoek met straal 4,02 om (7,33, 0): zijden
// onder 18° en 54° (BAG-hoekpunten (9,59, -3,20) en (9,66, 3,08), 54°-zijde tegen de sacristie op u 10,24 .. 10,36) en een
// oostzijde op u 11,13 achter de sacristie. Zadeldak uit het AHN: nok NAP +89,0 (89,0 .. 89,1 over u -7 .. 7,5), 0,95 m per m
// (43,5°; 3D BAG 43,3 en 44,5°), goot NAP +85,2 op de muur. Koorschilden onder 45° (AHN langs de as: 88,5 op u 8, 86,3 op u 10).
const UW=-9.17,W=4.02,UC=7.33,R=nap(89.0),K=.95,KC=1.0,E=R-K*W,DEC=k=>[UC+W*Math.cos(k*Math.PI/5),W*Math.sin(k*Math.PI/5)];
const choirPts=[DEC(-2.5),DEC(-1.5),DEC(-.5),DEC(.5),DEC(1.5),DEC(2.5)];
const hall=[[UW,-W],...choirPts,[UW,W]];
const hallPlanes=[[0,K,R],[0,-K,R],...choirPts.slice(0,-1).map((p,i)=>eavePlane(p,choirPts[i+1],E,KC))];
const nave=withEaves(hall,hallPlanes,E,.3,[[1,0,0],UW]);

// Sacristie tegen de koorsluiting (BAG u 10,24 .. 14,42, v -2,30 .. 2,04): zadeldak met nok NAP +85,05 (AHN 85,0 .. 85,1 over
// u 11,5 .. 14), 0,8 m per m (3D BAG 40,6 en 40,8°), goot NAP +83,3; topgevel naar het oosten (foto van zuidoost, AHN: nok tot u 14).
const S0=9.9,S1=14.42,SV=-.13,SW=2.17,RS=nap(85.05),KS=.8,ES=RS-KS*SW;
const sacPoly=rect(S0,SV-SW,S1,SV+SW),sacPlanes=[[0,KS,RS-KS*SV],[0,-KS,RS+KS*SV]];
const sacristy=withEaves(sacPoly,sacPlanes,ES,.25,[[-1,0,0],-S1]);

// Westtoren van 1746 (BAG west- en zijgevels u -12,70, v -2,31 / 2,27; oostgevel uit het AHN op u -8,3, dus 0,9 m in het
// schip): muren tot NAP +89,6 (foto's van noord en zuidoost: 9,2 m boven het maaiveld; AHN-rand 90,3 .. 90,7 op de spitsvoet).
// Spits: een lage voet met 0,3 m overstek (goot NAP +89,5, onderkant onder 45°) die bij NAP +90,2 overgaat in een achtkant met
// een inradius van 1,55 m, en een naald tot NAP +97,3 (foto van zuidoost: 7,1 m boven de voet; AHN 97,2 vlak naast de as, het
// AHN-maximum 99,8 is het kruis). De schuine zijden van het achtkant lopen als driehoeken naar de torenhoeken.
const T0=-12.7,T1=-8.3,TV0=-2.31,TV1=2.27,TC=[(T0+T1)/2,(TV0+TV1)/2],TT=nap(89.6),TO=nap(90.2),TP=nap(97.3),RIN=1.55;
const tsq=(d,z)=>at(rect(T0-d,TV0-d,T1+d,TV1+d),z);
const oct=z=>circle(TC,RIN/Math.cos(Math.PI/8),8,Math.PI/8).map(([x,y])=>[x,y,z]);
const tower=prism(rect(T0,TV0,T1,TV1),B,TT);
const skirt=hull([...tsq(0,TT-.4),...tsq(.3,TT-.1),...oct(TO)]);
const spire=hull([...oct(TO),[TC[0],TC[1],TP]]);
// Dakkapel op de oostzijde van de spitsvoet (foto's van noordoost en zuidoost): 0,9 m breed, 0,45 m voor het achtkant, tot
// 1,2 m boven de voet met een zadeldakje; hij staat op de voet, zodat er niets vrij hangt.
const DX=TC[0]+RIN,dormer=union([prism(rect(DX-.6,TC[1]-.45,DX+.45,TC[1]+.45),TT-.2,TO+.9),hull([...at(rect(DX-.6,TC[1]-.45,DX+.45,TC[1]+.45),TO+.9),[DX-.6,TC[1],TO+1.35],[DX+.45,TC[1],TO+1.35]])]);

let solid=union([nave,sacristy,tower,skirt,spire,dormer]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het maaiveld; boog met een punt onder 45° (of
// recht met arch:false) en een plafond dat onder 45° de muur in loopt, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch=true}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=arch?[[-r,z0,0],[r,z0,0],[r,z1-r,1],[0,z1,1],[-r,z1-r,1]]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],nrm=(p,q)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]);return [(q[1]-p[1])/l,-(q[0]-p[0])/l]};
const cuts=[];
// Schip: rondboogvensters van 1,2 m, 1,9 tot 4,0 m boven het maaiveld (foto's, schaal op de goothoogte); zuid drie, noord vier
// (deels dichtgezet, op de foto's als witte nis zichtbaar), en één in elke 18°-zijde van het koor.
for(const u of [-3.15,0,3.0])cuts.push(opening([u,-W],[0,-1],1.2,1.9,4.0));
for(const u of [-6.9,-3.5,0,6.5])cuts.push(opening([u,W],[0,1],1.2,1.9,4.0));
cuts.push(opening(mid(choirPts[0],choirPts[1]),nrm(choirPts[0],choirPts[1]),1.2,1.9,4.0));
cuts.push(opening(mid(choirPts[4],choirPts[5]),nrm(choirPts[4],choirPts[5]),1.2,1.9,4.0));
// Toren: westdeur van 1,3 m tot 2,6 m (foto van noordwest), noorddeur van 1,1 m tot 2,2 m naast het schip met daarboven een
// rondboognis van 0,7 m, en in de noord- en zuidgevel de twee galmgaten (samen 1,7 m) als één nis op NAP +87,6 .. 88,8.
cuts.push(opening([T0,TC[1]],[-1,0],1.3,0,2.6,{arch:false,depth:.4}));
cuts.push(opening([-10.1,TV1],[0,1],1.1,0,2.2,{arch:false,depth:.4}),opening([-10.1,TV1],[0,1],.7,3.6,5.2));
cuts.push(opening([TC[0],TV1],[0,1],1.7,nap(87.6),nap(88.8)),opening([TC[0],TV0],[0,-1],1.7,nap(87.6),nap(88.8)));
// Dakkapel: luik van 0,5 m in de voorkant.
cuts.push(opening([DX+.45,TC[1]],[1,0],.5,TT+.15,TO+.75,{arch:false,depth:.25}));
// Sacristie: een venster van 0,9 m in de zuid- en noordgevel en in de oostgevel (foto's van zuidoost).
for(const s of [1,-1])cuts.push(opening([12.6,SV+s*SW],[0,s],.9,1.2,2.3,{arch:false}));
cuts.push(opening([S1,SV],[1,0],.9,1.2,2.3,{arch:false}));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 .. 0,8 m buiten de gevels op het heuvelplateau (AHN-DTM 80,3 .. 80,5): voor de toren, naast de toren,
// langs beide langsgevels, naast de sacristie en achter de sacristie.
const gp=[[-13.4,0],[-11,3],[-11,-3],[-6,4.8],[-6,-4.8],[1,4.8],[1,-4.8],[7.5,4.8],[7.5,-4.8],[12.5,2.8],[12.5,-3],[15.1,-.1]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Clemenskerk Brunssum',origin:O,xAxis:axis,groundOffsetMetres:-.45,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0899100000263131'],description:'Wit gepleisterde zaalkerk met een vijfzijdig gesloten koor onder een doorlopend pannendak, een lage sacristie met zadeldak en een westtoren van 1746 met een ingesnoerde achtkante leien spits; oorsprong midden tussen de langsgevels, X-as langs de nok naar het koor (oostnoordoost).',realWorld:{groundNapM:G,ridgeNapM:89.0,eaveNapM:+(E+G).toFixed(2),roofSlopeDeg:43.5,choirHipSlopeDeg:45,sacristyRidgeNapM:85.05,sacristyEaveNapM:+(ES+G).toFixed(2),towerWallsNapM:89.6,spireBaseNapM:90.2,spireTopNapM:97.3,naveM:[20.3,8.04],towerM:[4.4,4.58],nave:'XI',choir:'1669–1722',tower:1746},sources:['https://nl.wikipedia.org/wiki/Sint-Clemenskerk_(Brunssum)','https://monumentenregister.cultureelerfgoed.nl/monumenten/42088','https://commons.wikimedia.org/wiki/File:Clemensdomein-30-nov-2025.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_noordgevel_met_kerktoren,_oude_parochiekerk_-_Brunssum_-_20344033_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Westgevel_met_kerktoren_van_de_oude_parochiekerk_-_Brunssum_-_20344036_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Zuidoostgevel_oude_parochiekerk_-_Brunssum_-_20344034_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Noordoostgevel,_oude_parochiekerk_-_Brunssum_-_20344117_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Sint-Clemenskerk_(Brunssum).JPG','https://commons.wikimedia.org/wiki/File:Brunssum-Sint-Clemenskerk_(4).JPG','https://www.openstreetmap.org/way/277292241','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0899100000263131','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
