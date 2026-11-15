import {union,hull,prism,rect,circle,ring3,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Martinuskerk Holtum (Sittard-Geleen, Martinusstraat 3), rijksmonument 9915. Mergelstenen westtoren met romaanse
// onderbouw (XIII/1418), in 1887-1888 met twee mergelstenen geledingen verhoogd en bekroond met vier wimpergen en een
// achtkante naaldspits; daarachter de neoromaanse bakstenen kerk van J. Kayser (1887-1888), eenbeukig met een halfronde apsis,
// in 1936 door J.E. Schoenmaekers met zijbeuken en een travee uitgebreid tot een basiliek: lichtbeuk met dakkapellen,
// zijbeuken met lessenaarsdaken en steunberen die als schuine schijven boven het zijbeukdak tegen de lichtbeuk staan, een
// lager koor met halfronde apsis, een zuidvleugel met zadeldak, topgevel en schoorsteen naar het zuiden en een wolfseinde
// tegen het koor, en een lage noordaanbouw onder het doorgetrokken zijbeukdak. Naast de toren twee lage ruimtes met
// lessenaarsdaken.
// Stelsel: u langs de nok van het schip van de toren naar de apsis (azimut 84,45°; BAG-langsmuren en AHN-nok), v haaks naar
// het noorden; (0, 0) op RD 185579,94 / 339994,60 op de as van het schip. z boven NAP +32,75 (AHN-DTM 32,6 .. 32,8 rondom).
const slug='sint-martinuskerk-holtum',B=-.4,G=32.75,O=[185579.94,339994.60],ANG=5.55*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);
// Kroonlijst langs de muur p0→p1 met uitwendige normaal n: bovenkant E+0,1, uitkraging o op een kraag van 45°.
const cor=(p0,p1,n,E,o=.3)=>{const pts=[];for(const e of [p0,p1]){const P=(d,z)=>[e[0]+n[0]*d,e[1]+n[1]*d,z];
  pts.push(P(-.05,E-o-.1),P(0,E-o-.1),P(o,E-.1),P(o,E+.1),P(-.05,E+.1))}return hull(pts)};
// Lijstband om een rechthoekige schacht: bovenkant z, uitkraging o op een kraag van 45°.
const band=(r,z,o=.2)=>hull([...at(grow(r,-.05),z-o-.1),...at(grow(r,o),z-.1),...at(grow(r,o),z+.05),...at(grow(r,-.05),z+.05)]);
const S=[0,-1],N=[0,1],W=[-1,0],E=[1,0];  // uitwendige normalen: zuid (-v), noord (+v), west (-u), oost (+u)

// ---------- Schip, zijbeuken en steunberen (1887 en 1936) ----------
// Lichtbeuk (AHN-DSM: nok op v 0 op NAP +48,1, 3D BAG 48,09; helling 0,965 per m (44°, 3D BAG 43,5°); muren op v ±5,2 met de goot
// op +43,1): van de westgevel achter de toren (u -9,5) tot de oostgevel boven het koor (u 11,25).
const NW=-9.5,NEu=11.25,NH=5.2,NR=nap(48.1),NK=.965,NE_=NR-NK*NH;
const nave=roofed(rect(NW,-NH,NEu,NH),[[0,NK,NR],[0,-NK,NR]]);
// Zijbeuken (AHN-DSM 0,5 per m (27°, 3D BAG 27°) van NAP +39,75 tegen de lichtbeuk tot +37,55 op de muren v ±9,6).
const AH=9.6,AT=nap(39.75),AK=.5,AE=AT-AK*(AH-NH);
const aisles=[1,-1].map(s=>roofed(rect(NW,s>0?NH-.1:-AH,NEu,s>0?AH:-NH+.1),[[0,-s*AK,AT+AK*NH]]));
// Vijf traveeën met steunberen op u -9,5 (hoek), -5,1, -1,05, 3,0, 7,05 en 11,25 (hoek, noordkant): de beer staat 0,9 m voor de
// zijbeukmuur en loopt als schuine schijf over het zijbeukdak tot +42,5 tegen de lichtbeuk (AHN-DSM-pieken, foto's).
const BU=[-5.1,-1.05,3.0,7.05],bayC=[-7.3,-3.1,.95,5.0,9.15];
const fin=(u,s)=>hull([[u-.45,s*(NH-.05),B],[u+.45,s*(NH-.05),B],[u-.45,s*(AH+.9),B],[u+.45,s*(AH+.9),B],
  [u-.45,s*(NH-.05),nap(42.5)],[u+.45,s*(NH-.05),nap(42.5)],[u-.45,s*(AH+.9),nap(37.9)],[u+.45,s*(AH+.9),nap(37.9)]]);
const fins=BU.flatMap(u=>[fin(u,1),fin(u,-1)]);
// Hoekberen met een piramidekapje.
const pier=(u0,u1,v0,v1)=>union([prism(rect(u0,v0,u1,v1),B,nap(37.9)),hull([...at(rect(u0-.05,v0-.05,u1+.05,v1+.05),nap(37.85)),[(u0+u1)/2,(v0+v1)/2,nap(38.7)]])]);
const piers=[pier(NW-.9,NW,-AH-.9,-AH+.4),pier(NW-.9,NW,AH-.4,AH+.9),pier(NEu-.45,NEu+.45,AH-.2,AH+.9)];
// Dakkapellen: één per travee op beide dakvlakken van de drie middelste traveeën (AHN-DSM-pieken op v ±3,5 tot NAP +45,6).
const dormer=(uc,s)=>{const pts=[],vf=s*3.4,zf=NR-NK*3.4;for(const dd of [0,2.0]){const v=vf-s*dd;
  for(const w of [-.6,.6])pts.push([uc+w,v,zf-.15],[uc+w,v,zf+1.1]);pts.push([uc,v,zf+1.65])}return hull(pts)};
const dormers=bayC.slice(1,4).flatMap(u=>[dormer(u,1),dormer(u,-1)]);
const cornices=[cor([NW,NH],[NEu,NH],N,NE_),cor([NW,-NH],[NEu,-NH],S,NE_),cor([NW,AH],[NEu,AH],N,AE-.05,.25),cor([NW,-AH],[10.95,-AH],S,AE-.05,.25)];

// ---------- Toren ----------
// Mergelstenen toren (BAG u -14,0 .. -9,2, v -2,4 .. 2,4): schacht tot de kroonlijst op NAP +54,3, vier wimpergen van 61° tot +58,6
// (AHN-DSM), achtkante naaldspits tot +67,8 (AHN-DSM-top 67,4 op een pixel van 0,5 m; het kruis niet). Geledingen op +41,3, +45,3
// en +49,5 (foto's, geschaald op de AHN-kroonlijst).
const T=[-14.0,-2.4,-9.2,2.4],TC=[(T[0]+T[2])/2,0],TH=(T[2]-T[0])/2,TE=nap(54.3),TG=nap(58.6),TTOP=nap(67.8),TK=(TG-TE)/TH;
const shaft=prism(rect(...T),B,TE+.02);
const gables=[hull([...at(rect(...T),TE),[T[0],TC[1],TG],[T[2],TC[1],TG]]),hull([...at(rect(...T),TE),[TC[0],T[1],TG],[TC[0],T[3],TG]])];
const spire=hull([...ring3(circle(TC,2.35/Math.cos(Math.PI/8),8,Math.PI/8),TE),[TC[0],TC[1],TTOP]]);
const towerBands=[band(T,nap(41.3)),band(T,nap(45.3)),band(T,nap(49.5)),band(T,TE,.25)];
// Lage ruimtes naast de toren (BAG u -12,93 .. -9,5, v ±2,4 .. ±5,05; 3D BAG: lessenaarsdak van 38° van NAP +39,6 tegen de toren
// tot +37,6).
const SRt=nap(39.6),SRk=.755;
const sideRooms=[1,-1].map(s=>roofed(rect(-12.93,s>0?2.3:-5.05,NW+.1,s>0?5.05:-2.3),[[0,-s*SRk,SRt+SRk*2.4]]));

// ---------- Koor, apsis, zuidvleugel en noordaanbouw ----------
// Koor (AHN-DSM en 3D BAG: nok langs u op NAP +45,25, goten +42,3 op v ±3,26, 42°) van de oostgevel van het schip tot de apsis.
const CH=3.26,CR=nap(45.25),CE=nap(42.3),CK=(CR-CE)/CH,CU=15.5;
const choir=roofed(rect(NEu-.1,-CH,CU,CH),[[0,CK,CR],[0,-CK,CR]]);
// Halfronde apsis (BAG: straal 3,26 om u 15,5): muur tot NAP +40,6, halve kegel van 45° (3D BAG 45°) tot +43,86.
const AC=[CU,0],AR=3.26,APE=nap(40.6),APT=nap(43.86);
const half=(r,z)=>Array.from({length:17},(_,k)=>{const a=-Math.PI/2+Math.PI*k/16;return [AC[0]+r*Math.cos(a),AC[1]+r*Math.sin(a),z]});
const apse=union([hull([...half(AR,B),...half(AR,APE)]),hull([...half(AR,APE-.01),[AC[0],AC[1],APT]]),
  hull([...half(AR-.05,APE-.35),...half(AR+.25,APE-.1),...half(AR+.25,APE+.05),...half(AR-.05,APE+.05)])]);
// Zuidvleugel (BAG u 10,95 .. 16,9, v -16,0 .. -3,9; AHN-DSM en 3D BAG: nok langs v op u 13,92, NAP +42,1, goten +37,3, 58°),
// topgevel naar het zuiden met een schoorsteen op de top (AHN-DSM +42,9) en een wolfseinde naar het koor (3D BAG 59,5°).
const SW=[10.95,-16.0,16.9,-3.9],SU=(SW[0]+SW[2])/2,SR=nap(42.1),SE=nap(37.3),SK=(SR-SE)/((SW[2]-SW[0])/2);
const southWing=roofed(rect(...SW),[[SK,0,SR-SK*SU],[-SK,0,SR+SK*SU],[0,-SK,SR-SK*6.1]]);
const chimney=prism(rect(SU-.45,-15.95,SU+.45,-15.05),SE,nap(43.4));
const southCor=[cor([SW[0],SW[1]],[SW[0],-AH-.9],W,SE,.25),cor([SW[2],SW[1]],[SW[2],SW[3]],E,SE,.25)];
// Noordaanbouw (BAG u 11,25 .. 15,45, v 3,18 .. 9,13): laag zadeldak met de nok langs u op v 6,4 en NAP +39,2, 27° (AHN-DSM),
// in het verlengde van de noordbeuk.
const NA=[NEu-.1,CH-.1,15.45,9.13];
const northAnnex=roofed(rect(...NA),[[0,AK,nap(39.2)-AK*6.4],[0,-AK,nap(39.2)+AK*6.4]]);

let solid=union([nave,...aisles,...fins,...piers,...dormers,...cornices,shaft,...gables,spire,...towerBands,...sideRooms,
  choir,apse,southWing,chimney,...southCor,northAnnex]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1; rondboog, ovaal of recht, met een plafond dat onder 45°
// de muur in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch='round'}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const zc=(z0+z1)/2,hh=(z1-z0)/2;
  const prof=arch==='oval'?Array.from({length:16},(_,k)=>{const a=2*Math.PI*k/16;return [r*Math.cos(a),zc+hh*Math.sin(a),Math.sin(a)>0?1:0]}):arch==='round'?[[-r,z0,0],[r,z0,0],...Array.from({length:9},(_,k)=>{const a=Math.PI*k/8;return [r*Math.cos(a),z1-r+r*Math.sin(a),1]})]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const cuts=[];
// Lichtbeuk: één rondboogvenster per travee aan beide kanten; zijbeuken: twee per travee (foto's van het zuiden).
for(const uc of bayC)for(const s of [1,-1]){cuts.push(opening([uc,s*NH],s>0?N:S,1.0,nap(40.3),nap(42.5)));
  for(const d of [-.65,.65])cuts.push(opening([uc+d,s*AH],s>0?N:S,.8,nap(34.0),nap(36.4)))}
// Toren: portaal in de westgevel; twee vensters in de tweede geleding, drie blinde bogen in de derde en twee galmgaten in de
// klokkenverdieping op elke vrije zijde; een wijzerplaat in elke wimperg.
cuts.push(opening([T[0],0],W,1.8,0,nap(36.3),{depth:.45,out:.2,arch:'flat'}));
const faces=[[[T[0],0],W,[0,1]],[[TC[0],T[1]],S,[1,0]],[[TC[0],T[3]],N,[1,0]],[[T[2],0],E,[0,1]]];
for(const [c,n,t] of faces){const q=s=>[c[0]+t[0]*s,c[1]+t[1]*s];
  for(const s of [-1.05,1.05])cuts.push(opening(q(s),n,1.2,nap(50.4),nap(53.3),{depth:.4}));
  cuts.push(opening(c,n,1.2,TE+.7,TE+1.9,{arch:'oval'}));
  if(n===E)continue;
  for(const s of [-1.4,0,1.4])cuts.push(opening(q(s),n,.8,nap(46.0),nap(48.8)));
  for(const s of [-.6,.6])cuts.push(opening(q(s),n,.7,nap(42.3),nap(44.1)))}
// Ruimtes naast de toren: twee vensters in de buitengevel.
for(const s of [1,-1])for(const d of [-.6,.6])cuts.push(opening([-11.2+d,s*5.05],s>0?N:S,.7,nap(33.9),nap(36.0)));
// Apsis: drie rondboogvensters; koor: een oculus boven de noordaanbouw.
for(const deg of [-50,0,50]){const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)];cuts.push(opening([AC[0]+AR*n[0],AC[1]+AR*n[1]],n,.9,nap(35.4),nap(38.8)))}
cuts.push(opening([13.4,CH],N,1.1,nap(39.6),nap(41.2),{arch:'oval'}));
// Zuidvleugel: twee vensters en een gevelvenster in de zuidgevel, vensters in de west- en oostgevel.
for(const d of [-1.0,1.0])cuts.push(opening([SU+d,SW[1]],S,.9,nap(34.0),nap(36.5)));
cuts.push(opening([SU,SW[1]],S,.8,nap(38.0),nap(40.0)),opening([SW[0],-13.4],W,.9,nap(34.0),nap(36.5)));
for(const v of [-13.0,-9.0,-6.0])cuts.push(opening([SW[2],v],E,.9,nap(34.0),nap(36.5)));
// Noordaanbouw: een venster in de oostgevel.
cuts.push(opening([NA[2],6.4],E,.8,nap(34.0),nap(36.2)));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de toren, de ruimtes ernaast, beide zijbeuken, de zuidvleugel, de apsis en de
// noordaanbouw (AHN-DTM 32,6 .. 32,8: vlak kerkhof). groundOffsetMetres -0,5: met -0,15 lag het PDOK-maaiveld binnen de muren
// in de mediaan maar 0,30 m boven de voet (min 0,13).
const gp=[[-14.8,0],[-13.7,-4.2],[-13.7,4.2],[-3.1,-10.4],[5.0,-10.4],[-3.1,10.4],[5.0,10.4],[13.9,-16.8],[17.7,-10.0],[10.2,-13.0],[19.5,0],[13.3,9.9]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Martinuskerk Holtum',origin:O,xAxis:axis,groundOffsetMetres:-.5,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.1883100000032927'],description:'Rooms-katholieke parochiekerk van Holtum (rijksmonument 9915): mergelstenen westtoren met romaanse onderbouw, in 1887-1888 verhoogd met twee geledingen, vier wimpergen en een achtkante naaldspits, en de neoromaanse bakstenen kerk van J. Kayser (1887-1888), in 1936 door J.E. Schoenmaekers uitgebreid tot een basiliek met lichtbeuk, dakkapellen, zijbeuken met schuine steunberen, lager koor met halfronde apsis, zuidvleugel met topgevel en noordaanbouw; oorsprong op de as van het schip, X-as langs de nok van de toren naar de apsis.',realWorld:{groundNapM:G,naveRidgeNapM:48.1,naveEaveNapM:+(G+NE_).toFixed(2),naveRoofSlopeDeg:44,naveM:[20.75,10.4],aisleEaveNapM:+(G+AE).toFixed(2),towerM:[4.8,4.8],towerCorniceNapM:54.3,towerGableNapM:58.6,towerSpireNapM:67.8,choirRidgeNapM:45.25,apseTopNapM:43.86,southWingRidgeNapM:42.1,built:'toren XIII-1418 (romaanse onderbouw), kerk en torenverhoging 1887-1888 (J. Kayser), zijbeuken en travee 1936 (J.E. Schoenmaekers), restauratie 1985-1986'},sources:['https://nl.wikipedia.org/wiki/Sint-Martinuskerk_(Holtum)','https://www.reliwiki.nl/index.php/Holtum,_Martinusstraat_3_-_Martinus','https://monumentenregister.cultureelerfgoed.nl/monumenten/9915','https://commons.wikimedia.org/wiki/Category:Sint-Martinuskerk_(Holtum)','https://www.openstreetmap.org/way/285110062','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1883100000032927','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
