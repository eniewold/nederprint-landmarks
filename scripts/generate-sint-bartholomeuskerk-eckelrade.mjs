import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Bartholomeuskerk Eckelrade (gemeente Eijsden-Margraten), rijksmonument 34676: rooms-katholieke kerk op een
// ommuurde kerkheuvel. Ongelede mergelen westtoren (onderbouw 14e eeuw) met een klassiek ingangspoortje en een leien
// ingesnoerde spits (achtkante naald met bezems naar de vierkante voet, uurwerken op de diagonale vlakken); drieschepig
// schip onder één breed zadeldak met twee dakkapelletjes (noordbeuk 1717, neogotische zuidbeuk 1923), een smaller
// driezijdig gesloten koor met een eigen schilddak tot de nok, aan beide kanten van de toren een lage platte aanbouw,
// tegen de noordbeuk een schild naar het oosten en in de zuidoosthoek een platte sacristie.
// Stelsel: u langs de nok van toren (west) naar koor (oost), 3,2° vanaf oost (BAG-langsgevels 3,13° en 3,36°, nok in het
// AHN constant op v 0,16 van u -6 tot 11); v haaks naar het noorden; (0, 0) op RD 181707 / 313065 in de nok van het schip.
// z boven NAP +136,0 (AHN-DTM rond de kerk +135,9 aan de oostkant tot +136,7 voor de toren).
const slug='sint-bartholomeuskerk-eckelrade',B=-.45,G=136.0,O=[181707,313065],ANG=3.2*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const oct=(c,r,ph=Math.PI/8)=>Array.from({length:8},(_,k)=>[c[0]+r*Math.cos(ph+k*Math.PI/4),c[1]+r*Math.sin(ph+k*Math.PI/4)]);
// Convexe veelhoek (linksom) d meter naar buiten verschoven.
const offsetConvex=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return [[p[0]+n[0]*d,p[1]+n[1]*d],[dx,dy]]});
  return L.map((l,i)=>{const [p1,d1]=L[(i+L.length-1)%L.length],[p2,d2]=l,den=d1[0]*d2[1]-d1[1]*d2[0],t=((p2[0]-p1[0])*d2[1]-(p2[1]-p1[1])*d2[0])/den;return [p1[0]+d1[0]*t,p1[1]+d1[1]*t]})};

// Schip en zijbeuken onder één zadeldak (BAG: zuidgevel v -7,83, noordgevel v 8,15, westgevel achter de toren u -7,9,
// zuidbeuk tot u 7,25, noordbeuk tot u 11,8): nok op NAP +147,8 (AHN 147,7..147,9, 3D BAG 147,83) op v 0,16, helling 0,8
// per m (AHN; 3D BAG 39,2° en 41,1°), goten daardoor op NAP +141,4 (AHN 141,2..141,5).
const NR=nap(147.8),K=.8,VR=.16,SV=-7.83,NV=8.15,WU=-7.9,SU=7.25,EU=11.8;
const eave=v=>NR-K*Math.abs(v-VR),sides=[[0,K,NR-K*VR],[0,-K,NR+K*VR]];
const main=roofed(rect(WU,SV,SU,NV),sides);
// Noordbeuk voorbij de zuidbeuk tot u 11,8 met een schild naar het oosten (3D BAG 39,5°, AHN 0,82 per m vanaf de goot).
const KH=.82,EN=eave(NV);
const northEnd=roofed(rect(SU-.3,2.9,EU,NV),[...sides,[-KH,0,EN+KH*EU]]);
// Topgevels met een afdekking die 0,35 m boven het dak uitsteekt: de westgevel naast de toren en de oostgevel van de
// zuidbeuk tegen het koor (foto's vanaf het zuidoosten: schuine afdekking van de beukgoot naar de koorgoot).
const cope=(u0,u1,v0,v1)=>roofed(rect(u0,v0,u1,v1),[[0,K,NR-K*VR+.35],[0,-K,NR+K*VR+.35]],40,eave(SV)-1);
const copings=[cope(WU,WU+.7,SV,-2.4),cope(WU,WU+.7,3.4,NV),cope(SU-.7,SU,SV,-3.0)];
// Goten langs de langsgevels: bovenkant 0,1 m boven de dakrand, 0,3 m uit de muur, onderkant onder 45° terug.
const gutter=(s,u0,u1,w,E)=>{const i=w-s*.05,o=w+s*.3;return hull([[u0,i,E-.45],[u1,i,E-.45],[u0,w,E-.45],[u1,w,E-.45],[u0,o,E-.15],[u1,o,E-.15],[u0,o,E+.1],[u1,o,E+.1],[u0,i,E+.1],[u1,i,E+.1]])};
const gutters=[gutter(-1,WU,SU,SV,eave(SV)),gutter(1,WU,EU-.4,NV,EN)];
// Twee dakkapelletjes op het zuidvlak (AHN 0,25..0,25 m: verhogingen van 0,5 tot 1 m op u -4,0 en 2,8, v -3 tot -4;
// foto's: rood front, loden kapje): 1,1 m breed, front op v -3,9 met 1,0 m hoogte, kap tot 0,55 m boven het front.
const dormer=u=>{const vf=-3.9,zf=eave(vf),p=[];for(const s of [-.55,.55]){p.push([u+s,vf,zf-.3],[u+s,vf,zf+1.0],[u+s,-2.2,zf-.3])}p.push([u,vf,zf+1.55],[u,-2.2,zf+1.55]);return hull(p)};
const dormers=[dormer(-4.0),dormer(2.8)];
// Schoorsteen op het noordvlak bij het koor (AHN u 7,0..7,5, v 4,0..4,5 tot NAP +147,4).
const chimney=prism(rect(6.8,3.8,7.7,4.7),eave(4.7)-.5,nap(147.4));

// Koor (BAG: zijwanden v -3,04 en 3,64, driezijdige sluiting met hoeken op u 11,73/13,66): de zijvlakken van het schipdak
// lopen door tot de sluiting, schilden van 1,3 per m (3D BAG 50° en 53°) vanaf een goot op NAP +144,9 (3D BAG 144,75..144,87,
// AHN 145,0).
const CE=nap(144.9),KC=1.3;
const choirPoly=[[SU-.5,-3.04],[11.73,-3.04],[13.66,-1.17],[13.64,1.55],[11.79,3.64],[SU-.5,3.64]];
const hip=(p,q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return [-KC*n[0],-KC*n[1],CE+KC*(p[0]*n[0]+p[1]*n[1])]};
const choir=roofed(choirPoly,[...sides,hip(choirPoly[1],choirPoly[2]),hip(choirPoly[2],choirPoly[3]),hip(choirPoly[3],choirPoly[4])]);
// Gootlijst rond het koor (foto's: rode goot rondom op dezelfde hoogte), alleen buiten de beuken.
const choirCor=hull([...at(choirPoly,CE-.45),...at(offsetConvex(choirPoly,.3),CE-.15),...at(offsetConvex(choirPoly,.3),CE+.1)]).intersect(prism(rect(SU,-4,15,3.64),0,20));

// Sacristie in de zuidoosthoek (BAG u 7,2..11,69, v -7,2..-3,04): plat dak op NAP +140,25 (AHN 140,2..140,3), dakrand
// van 0,3 m.
const SE=nap(140.25),sacristy=union([prism(rect(SU-.1,-7.2,11.69,-3.0),B,SE),hull([...at(rect(SU,-7.2,11.69,-3.1),SE-.3),...at(rect(SU,-7.4,11.89,-3.1),SE-.1),...at(rect(SU,-7.4,11.89,-3.1),SE+.1)])]);
// Platte aanbouwen naast de toren (BAG zuid u -11,17..-7,73, v -7,25..-2,7; noord u -11,36..-7,9, v 3,7..8,15): daken op
// NAP +140,3 en +140,4 (AHN), met een dakrand.
const flatWing=(u0,v0,u1,v1,z)=>union([prism(rect(u0,v0,u1,v1),B,z),hull([...at(rect(u0,v0,u1,v1),z-.3),...at(rect(u0-.15,v0-.15,u1,v1+.15),z-.15),...at(rect(u0-.15,v0-.15,u1,v1+.15),z+.1)])]);
const wingS=flatWing(-11.17,-7.25,WU+.3,-2.6,nap(140.3)),wingN=flatWing(-11.36,3.6,WU+.3,8.15,nap(140.4));

// Toren (BAG: westgevel u -13,42, zijgevels v -2,7..3,7; oostgevel uit het AHN op u -7,4): ongeleed tot een goot op
// NAP +152,9, met een lijst van 0,3 m; daarop een geknikt schilddakje van 53° (3D BAG 50..54°) tot NAP +154,2 en een
// achtkante leien naald tot NAP +168,4 (AHN-DSM 168,6 met de bol; naald 80°, apothema 2,5 m aan de voet: AHN 155,6 op 2,5 m
// en 161,8 op 1,5 m van de as). Bezems op de diagonalen naar de vierkante voet (foto's).
const TU=[-13.42,-7.4],TV=[-2.7,3.7],TC=[(TU[0]+TU[1])/2,(TV[0]+TV[1])/2],TE=nap(152.9),TB=nap(154.2),TT=nap(168.4);
const shaft=prism(rect(TU[0],TV[0],TU[1],TV[1]),B,TE);
const OV=.3,towerCor=hull([...at(rect(TU[0],TV[0],TU[1],TV[1]),TE-.35),...at(rect(TU[0]-OV,TV[0]-OV,TU[1]+OV,TV[1]+OV),TE-.05),...at(rect(TU[0]-OV,TV[0]-OV,TU[1]+OV,TV[1]+OV),TE+.1)]);
const FH=2.55,flare=hull([...at(rect(TU[0]-OV,TV[0]-OV,TU[1]+OV,TV[1]+OV),TE+.1),...at(rect(TC[0]-FH,TC[1]-FH,TC[0]+FH,TC[1]+FH),TB)]);
const NA=2.5,NRad=NA/Math.cos(Math.PI/8),needle=hull([...at(oct(TC,NRad),TB-.3),[TC[0],TC[1],TT]]);
// Bezem op elke hoek: van de hoek van het vierkant op de voet tot 3,0 m hoog midden op het diagonale naaldvlak.
const broaches=[0,1,2,3].map(k=>{const a=Math.PI/4+k*Math.PI/2,d=[Math.cos(a),Math.sin(a)],ap=NA*(1-3.0/(TT-TB)),o=oct(TC,NRad);
  return hull([[TC[0]+FH*Math.SQRT2*d[0],TC[1]+FH*Math.SQRT2*d[1],TB],[...o[2*k],TB-.3],[...o[(2*k+1)%8],TB-.3],[...o[2*k],TB],[...o[(2*k+1)%8],TB],[TC[0]+ap*d[0],TC[1]+ap*d[1],TB+3.0]])});
// Klassiek ingangspoortje in de westgevel (foto vanaf het westen): 2,6 m breed, 0,3 m voor de gevel, hoofdgestel tot
// 5,1 m en een driehoekig fronton tot 5,9 m.
const PW=1.3,portal=hull([...[[-PW,B],[PW,B],[PW,5.1],[-PW,5.1]].flatMap(([s,z])=>[[TU[0]-.3,TC[1]+s,z],[TU[0],TC[1]+s,z]]),[TU[0]-.3,TC[1],5.9],[TU[0],TC[1],5.9]]);

let solid=union([main,northEnd,...copings,...gutters,...dormers,chimney,choir,choirCor,sacristy,wingS,wingN,shaft,towerCor,flare,needle,...broaches,portal]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het model-nul; spitsboog met een top van
// 60° (of recht met arch:false) en een plafond dat onder 45° de muur in loopt, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch=true}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=arch?[[-r,z0,0],[r,z0,0],[r,z1-r*1.2,1],[0,z1,1],[-r,z1-r*1.2,1]]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const roundWindow=(c,n,r,zc,depth=.3)=>{const t=[-n[1],n[0]],pts=[];for(let k=0;k<16;k++){const a=2*Math.PI*k/16;for(const [dd,rr] of [[-.1,r+.1],[depth,r-depth]])pts.push([c[0]+t[0]*rr*Math.cos(a)-n[0]*dd,c[1]+t[1]*rr*Math.cos(a)-n[1]*dd,zc+rr*Math.sin(a)])}return hull(pts)};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0],cuts=[];
// Toren: deur van 1,4 m in het poortje (tot 3,7 m), spitsboogvenster (11,0 tot 12,7 m) en galmgat (14,4 tot 15,8 m) in de
// westgevel; rondboogvenster en galmgat in de zij- en oostgevels (foto's vanaf het westen en zuidoosten).
cuts.push(opening([TU[0]-.3,TC[1]],W,1.4,.6,3.7,{depth:.6}));
cuts.push(opening([TU[0],TC[1]],W,.9,11.0,12.7),opening([TU[0],TC[1]],W,.9,14.4,15.8,{arch:false}));
for(const [c,n] of [[[TC[0],TV[0]],S],[[TC[0],TV[1]],N]])cuts.push(opening(c,n,.9,11.2,12.6),opening(c,n,.9,14.4,15.8,{arch:false}));
cuts.push(opening([TU[1],TC[1]],E,.9,14.4,15.8,{arch:false}));
// Aanbouwen naast de toren: twee rondboogvensters van 0,9 m in elke westgevel (1,4 tot 3,2 m).
for(const v of [-6.0,-4.0])cuts.push(opening([-11.17,v],W,.9,1.4,3.2));
for(const v of [5.0,7.0])cuts.push(opening([-11.36,v],W,.9,1.4,3.2));
// Westgevel van de beuken naast de toren: een spitsboogvenster boven elke aanbouw (5,0 tot 6,4 m).
cuts.push(opening([WU,-5.4],W,.9,5.0,6.6),opening([WU,6.0],W,.9,5.0,6.4));
// Zuidbeuk: oculus bij de toren en drie rondboogvensters van 0,9 m (1,5 tot 4,3 m); noordbeuk: drie spitsboogvensters
// (geschat, geen foto van de noordkant).
cuts.push(roundWindow([-6.3,SV],S,.45,3.2));
for(const u of [-3.8,-.4,3.0])cuts.push(opening([u,SV],S,.9,1.5,4.3));
for(const u of [-4.0,0,4.0,9.0])cuts.push(opening([u,NV],N,1.0,1.6,4.3));
// Sacristie: tweelichtvenster in de zuidgevel, smal venster in de oostgevel (rechthoekig).
cuts.push(opening([9.0,-7.2],S,1.4,1.3,3.2,{arch:false}),opening([11.69,-5.4],E,.9,1.0,3.2,{arch:false}));
// Koor: spitsboogvenster in de zuidwand boven de sacristie (5,0 tot 7,8 m) en in de drie sluitingsvlakken (3,8 tot 7,6 m),
// in het zuidoostvlak daaronder een deur (foto's vanaf het zuidoosten en oosten).
cuts.push(opening([9.6,-3.04],S,1.1,5.0,7.8));
for(let i=1;i<4;i++){const p=choirPoly[i],q=choirPoly[i+1],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),c=[(p[0]+q[0])/2,(p[1]+q[1])/2],n=[dy/l,-dx/l];
  cuts.push(opening(c,n,1.1,3.8,7.6));if(i===1)cuts.push(opening(c,n,1.0,.1,2.3,{arch:false}))}
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de toren, de aanbouwen, beide langsgevels, de sacristie en het koor, allemaal op de
// kerkheuvel binnen de keermuur (AHN-DTM +136,0 aan de oostkant tot +136,7 voor de toren).
const gp=[[-14.3,TC[1]],[-14.2,-2.2],[-14.2,3.2],[-12,-8.0],[-12.2,9.0],[-4,-8.7],[3,-8.7],[9.5,-8.0],[12.5,-5],[14.5,.2],[12.6,6],[4,9.0],[-4,9.0]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Bartholomeuskerk Eckelrade',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0936100000006800'],description:'Mergelen dorpskerk op een kerkheuvel: ongelede westtoren met klassiek poortje en ingesnoerde achtkante naaldspits met bezems, drieschepig schip onder één zadeldak met twee dakkapelletjes, driezijdig gesloten koor met schilddak, platte aanbouwen naast de toren en een platte sacristie; oorsprong in de nok van het schip, X-as langs de nok naar het koor (oost).',realWorld:{groundNapM:G,naveRidgeNapM:147.8,naveEaveNapM:+(G+eave(SV)).toFixed(2),naveRoofSlopeDeg:38.7,naveM:[15.15,15.98],choirEaveNapM:144.9,choirWidthM:6.68,towerM:[6.02,6.4],towerEaveNapM:152.9,spireBaseNapM:154.2,spireTopNapM:168.4,wingRoofNapM:[140.3,140.4],sacristyRoofNapM:140.25,built:'14e eeuw (toren, koor), 1717 (noordbeuk), 1845, 1923 (zuidbeuk)'},sources:['https://nl.wikipedia.org/wiki/Sint-Bartholomeuskerk_(Eckelrade)','https://monumentenregister.cultureelerfgoed.nl/monumenten/34676','https://commons.wikimedia.org/wiki/Category:Sint-Bartholomeuskerk_(Eckelrade)','https://www.wikidata.org/wiki/Q2317585','https://www.openstreetmap.org/way/274594978','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0936100000006800','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
