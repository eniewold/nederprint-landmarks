import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Gerlachuskerk Banholt (Bredeweg 1, gemeente Eijsden-Margraten): rooms-katholieke kerk uit 1874-1878 in vereenvoudigde
// classicistische stijl naar het voorbeeld van de kerk van Berneau (België), gebouwd door bouwkundige G. Jonkergouw;
// rijksmonument 34622. Driebeukige kerk van vier traveeën onder één breed zadeldak, driezijdig gesloten koor dat net zo hoog
// is als het schip (smaller, dus met hogere goten), aan de straatkant (zuidzuidoost) de brede bakstenen zadeldaktoren van
// Nic. Ramakers uit 1922 met een stenen portaal; de kopse kanten van de zijbeuken ernaast onder een schild. Langsgevels met
// lisenen en rondboogvensters; in de tweede travee aan de oostkant de biechtstoeluitbouw (1938). Naast het koor de kleine
// bijsacristie met plat dak (west, 1905) en de sacristie onder een schilddak (oost, 1965).
// Stelsel: u langs de nok naar het koor (noordnoordwest, 113,86° vanaf oost; BAG-langsgevels 113,84° en 113,88°), v haaks
// naar het westzuidwesten; (0, 0) op RD 184798 / 311207 in het schip. z boven NAP +183,2 (AHN-DTM rond de kerk +183,35..+184,05,
// laagste hoek voor de westgevel).
const slug='sint-gerlachuskerk-banholt',B=-.45,G=183.2,O=[184798,311207],ANG=113.86*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
// Convexe veelhoek (linksom) d meter naar buiten verschoven.
const offsetConvex=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return [[p[0]+n[0]*d,p[1]+n[1]*d],[dx,dy]]});
  return L.map((l,i)=>{const [p1,d1]=L[(i+L.length-1)%L.length],[p2,d2]=l,den=d1[0]*d2[1]-d1[1]*d2[0],t=((p2[0]-p1[0])*d2[1]-(p2[1]-p1[1])*d2[0])/den;return [p1[0]+d1[0]*t,p1[1]+d1[1]*t]})};

// Schip met zijbeuken (BAG: u -14,04 .. 8,4, v -5,92 .. 7,15): één zadeldak met de nok op NAP +197,26 (3D BAG 197,25..197,26,
// AHN 197,0..197,3) midden boven de gevels, helling 1,035 per m (46°; 3D BAG 45,8° en 46,2°), goot daardoor op NAP +190,5.
const VC=.615,K=1.035,R=nap(197.26),EAVE=R-K*(VC+5.92);
const sides=[[0,K,R-K*VC],[0,-K,R+K*VC]];
const nave=roofed(rect(-9.7,-5.92,8.4,7.15),sides);
// Kopse kanten van de zijbeuken naast de toren onder een schild van 1,06 per m (3D BAG 45,6° en 47,2°) vanaf de voorgoot.
const KH=1.06;
const aisleEnds=roofed(rect(-14.04,-5.92,-9.5,7.15),[...sides,[KH,0,EAVE+KH*14.04]]);
// Goten langs de langsgevels en de voorkant van de zijbeuken: bovenkant 0,15 m boven de dakrand, 0,3 m uit de muur, onderkant
// onder 45° terug.
const gutterU=(s,u0,u1)=>{const w=s>0?7.15:-5.92,i=w-s*.05;return hull([[u0,i,EAVE-.45],[u1,i,EAVE-.45],[u0,w,EAVE-.45],[u1,w,EAVE-.45],[u0,w+s*.3,EAVE-.15],[u1,w+s*.3,EAVE-.15],[u0,w+s*.3,EAVE+.15],[u1,w+s*.3,EAVE+.15],[u0,i,EAVE+.15],[u1,i,EAVE+.15]])};
const gutterF=(v0,v1)=>hull([[-13.99,v0,EAVE-.45],[-13.99,v1,EAVE-.45],[-14.04,v0,EAVE-.45],[-14.04,v1,EAVE-.45],[-14.34,v0,EAVE-.15],[-14.34,v1,EAVE-.15],[-14.34,v0,EAVE+.15],[-14.34,v1,EAVE+.15],[-13.99,v0,EAVE+.15],[-13.99,v1,EAVE+.15]]);
const gutters=[gutterU(1,-14.34,8.4),gutterU(-1,-14.34,8.4),gutterF(-6.22,-2.9),gutterF(4.17,7.45)];
// Lisenen (BAG 0,5 m breed, 0,35 m uit de muur; hier 0,9 m breed om op 1:1000 te printen) op de traveegrenzen, tot 0,8 m
// onder de goot met een afgeschuinde kop van 45°.
const PT=EAVE-.8,LU=[-9.94,-5.4,-.93,3.56,7.95];
const pil=(u,s)=>{const w=(s>0?7.15:-5.92)-s*.05,o=w+s*.4,u0=Math.max(u-.45,-14),u1=Math.min(u+.45,8.4);return union([prism(rect(u0,Math.min(w,o),u1,Math.max(w,o)),B,PT-.35),hull([...at(rect(u0,Math.min(w,o),u1,Math.max(w,o)),PT-.35),...at(rect(u0,Math.min(w,w+s*.03),u1,Math.max(w,w+s*.03)),PT)])])};
const pilasters=LU.flatMap(u=>[pil(u,1),pil(u,-1)]);
// Biechtstoeluitbouw (1938) in de tweede travee aan de oostkant (BAG: u -5,46 .. -0,88, 0,74 m uit de gevel) onder een
// lessenaardakje tot 2,9 m (foto vanaf het noordoosten: tot de onderdorpel van het venster erboven).
const confess=roofed(rect(-5.46,-6.66,-.88,-5.85),[[0,1,2.9+5.92]],10);

// Toren (1922; BAG-voorgevel u -14,39, v -3,0 .. 4,27; achtergevel uit het AHN op u -9,6): zadeldak dwars op de kerkas, nok op
// NAP +208,45 (3D BAG 208,45, AHN 208,4..208,8) boven het midden, dakvlakken van 61° (3D BAG 61,1° en 61,9°), goot op NAP +204,15;
// topgevels aan de zijkanten. Onder de goot een kraag van 45° die 0,3 m uitsteekt.
const TU=[-14.39,-9.6],TV=[-3.0,4.27],UC=(TU[0]+TU[1])/2,TR=nap(208.45),KT=1.8,TE=TR-KT*(UC-TU[0]);
const shaft=prism(rect(TU[0],TV[0],TU[1],TV[1]),B,TE);
const towerRoof=roofed(rect(TU[0]-.3,TV[0],TU[1]+.3,TV[1]),[[KT,0,TR-KT*UC],[-KT,0,TR+KT*UC]],40,TE-.5);
const towerCor=hull([...at(rect(TU[0],TV[0],TU[1],TV[1]),TE-.8),...at(rect(TU[0]-.3,TV[0],TU[1]+.3,TV[1]),TE-.5)]);
// Stenen portaal (foto recht van voren, 80 px/m op de torenbreedte): 4,6 m breed, 0,25 m uit de toren, kroonlijst op 3,6 m,
// voluten als schuine wangen naar een opzetstuk van 1,9 m breed tot 4,8 m; daarboven de omlijsting van het hoge venster.
const PV=[VC-2.3,VC+2.3],PF=TU[0]-.25;
const portal=union([prism(rect(PF,PV[0],TU[0]+.05,PV[1]),B,3.6),prism(rect(PF,VC-.95,TU[0]+.05,VC+.95),3.5,4.8),
  hull([[PF,PV[0],3.5],[TU[0]+.05,PV[0],3.5],[PF,VC-.95,3.5],[TU[0]+.05,VC-.95,3.5],[PF,VC-.95,4.5],[TU[0]+.05,VC-.95,4.5]]),
  hull([[PF,PV[1],3.5],[TU[0]+.05,PV[1],3.5],[PF,VC+.95,3.5],[TU[0]+.05,VC+.95,3.5],[PF,VC+.95,4.5],[TU[0]+.05,VC+.95,4.5]]),
  prism(rect(TU[0]-.12,VC-.88,TU[0]+.05,VC+.88),4.7,11.0)]);

// Koor (BAG en AHN): 6,4 m breed tussen v -2,6 en 3,8, driezijdig gesloten met een middenzijde van 3,2 m op u 14,1 en schuine
// zijden onder 45°; zelfde dakvlakken als het schip, dus goot op NAP +193,95 (3D BAG 193,3..193,6, AHN 194,0 met de goot);
// de drie sluitingsvlakken als schilden van 1,7 per m (3D BAG 54° en 57°, AHN steiler).
const EC=R-K*(VC+2.6),KA=1.7;
const choirPoly=[[8.3,-2.6],[12.4,-2.6],[14.1,-1.0],[14.1,2.2],[12.4,3.8],[8.3,3.8]];
const hip=(p,q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return [-KA*n[0],-KA*n[1],EC+KA*(p[0]*n[0]+p[1]*n[1])]};
const choir=roofed(choirPoly,[...sides,hip(choirPoly[1],choirPoly[2]),hip(choirPoly[2],choirPoly[3]),hip(choirPoly[3],choirPoly[4])]);
const apsePoly=[[7.5,-2.6],...choirPoly.slice(1,5),[7.5,3.8]];
const choirCor=hull([...at(apsePoly,EC-.45),...at(offsetConvex(apsePoly,.3),EC-.15),...at(offsetConvex(apsePoly,.3),EC+.12)]).intersect(prism(rect(8.4,-4,15,5),0,20));

// Sacristie (1965, oost; BAG u 8,38 .. 13,84, v -10,75 .. -0,9 om de schuine koorzijde heen): schilddak met de nok dwars op de
// kerkas op NAP +189,15 (AHN 189,1..189,2), langsvlakken van 0,83 per m (3D BAG 41,5° en 41,2°), schild aan de oostkant van
// 1,27 per m (3D BAG 51,8°), goten op NAP +186,9.
const SE=nap(186.9),KS=.83,KSE=1.27;
const sacristy=roofed(rect(8.3,-10.75,13.84,-.9),[[KS,0,SE-KS*8.38],[-KS,0,SE+KS*13.84],[0,KSE,SE+KSE*10.75]]);
// Bijsacristie (1905, west; BAG u 8,34 .. 13,7, v 2,2 .. 7,15): plat dak op NAP +186,7 (AHN 186,6..186,8).
const vestry=prism(rect(8.3,2.3,13.7,7.15),B,nap(186.7));

let solid=union([nave,aisleEnds,...gutters,...pilasters,confess,shaft,towerRoof,towerCor,portal,choir,choirCor,sacristy,vestry]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het model-nul; rondboog met een punt onder 45°
// (of recht met arch:false) en een plafond dat onder 45° de muur in loopt, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch=true}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=arch?[[-r,z0,0],[r,z0,0],[r,z1-r,1],[0,z1,1],[-r,z1-r,1]]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const roundWindow=(c,n,r,zc,depth=.3)=>{const t=[-n[1],n[0]],pts=[];for(let k=0;k<16;k++){const a=2*Math.PI*k/16;for(const [dd,rr] of [[-.1,r+.1],[depth,r-depth]])pts.push([c[0]+t[0]*rr*Math.cos(a)-n[0]*dd,c[1]+t[1]*rr*Math.cos(a)-n[1]*dd,zc+rr*Math.sin(a)])}return hull(pts)};
const W=[0,1],E=[0,-1],S=[-1,0],N=[1,0],cuts=[];
// Langsgevels: per travee een rondboogvenster van 1,3 m, 2,3 tot 6,0 m (foto's van west en oost; 43 px/m op de goothoogte);
// boven de biechtstoeluitbouw begint het venster op 3,3 m.
for(const u of [-7.67,-3.17,1.32,5.83]){cuts.push(opening([u,7.15],W,1.3,2.3,6.0),opening([u,-5.92],E,1.3,u===-3.17?3.3:2.3,6.0))}
// Torentravee: zijdeur aan de westkant, klein rondboogvenster laag aan de oostkant; kopse kanten van de zijbeuken elk een
// rondboogvenster van 0,95 m (1,6 tot 2,8 m).
cuts.push(opening([-12.0,7.15],W,1.2,.15,2.6,{arch:false}),opening([-12.0,-5.92],E,.8,1.2,2.6));
for(const v of [-4.46,5.71])cuts.push(opening([-14.04,v],S,.95,1.6,2.8));
// Toren voor: deur van 2,0 m in het portaal (tot 3,0 m), het hoge venster van 1,2 m (5,0 tot 10,6 m) in de omlijsting.
cuts.push(opening([PF,VC],S,2.0,.3,3.0,{arch:false,depth:.4}),opening([TU[0]-.12,VC],S,1.2,5.0,10.6,{depth:.35}));
// Galmgaten: drie van 0,55 m voor en achter, één van 0,6 m op de zijkanten, 18,3 tot 20,0 m; wijzerplaten in de topgevels als
// ronde nis van 1,2 m.
for(const [u,n] of [[TU[0],S],[TU[1],N]])for(const dv of [-.85,0,.85])cuts.push(opening([u,VC+dv],n,.55,18.3,20.0));
for(const [v,n] of [[TV[0],E],[TV[1],W]]){cuts.push(opening([UC,v],n,.6,18.1,19.9),roundWindow([UC,v],n,.6,22.4))}
// Koor: rondboogvenster van 0,9 m in beide schuine zijden boven de aanbouwen (foto vanaf het noordwesten: 4,2 tot 6,0 m).
for(const [p,q] of [[choirPoly[1],choirPoly[2]],[choirPoly[3],choirPoly[4]]]){const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);cuts.push(opening([(p[0]+q[0])/2,(p[1]+q[1])/2],[dy/l,-dx/l],.9,4.2,6.0))}
// Bijsacristie: twee smalle rondboogvensters naast elkaar aan de westkant (1,3 tot 2,5 m).
for(const u of [10.2,10.95])cuts.push(opening([u,7.15],W,.55,1.3,2.5));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,8 m buiten de langsgevels (voorbij de lisenen en de biechtstoeluitbouw), voor de toren en de zijbeuken,
// achter het koor en naast de sacristie (AHN-DTM +183,17..+184,05).
const gp=[[-12,8],[-4,8],[4,8],[11,8],[-12,-6.8],[-8,-6.8],[2,-6.8],[6,-6.8],[-15,-4.5],[-15.1,VC],[-15,5.7],[14.9,VC]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Gerlachuskerk Banholt',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0936100000001718'],description:'Driebeukige neoclassicistische kerk uit 1874-1878 onder één breed zadeldak met lisenen en rondboogvensters, een even hoog driezijdig gesloten koor, de brede zadeldaktoren uit 1922 met stenen portaal aan de straatkant, de zijbeuken ernaast onder een schild, een biechtstoeluitbouw, een platte bijsacristie en een sacristie onder een schilddak; oorsprong in het schip, X-as langs de nok naar het koor (noordnoordwest).',realWorld:{groundNapM:G,ridgeNapM:197.26,eaveNapM:+(G+EAVE).toFixed(2),roofSlopeDeg:46,choirEaveNapM:+(G+EC).toFixed(2),towerEaveNapM:+(G+TE).toFixed(2),towerRidgeNapM:208.45,towerRoofSlopeDeg:61,towerM:[4.79,7.27],naveM:[22.44,13.07],sacristyRidgeNapM:+(G+SE+KS*2.73).toFixed(2),vestryRoofNapM:186.7,built:'1874-1878, toren 1922'},sources:['https://nl.wikipedia.org/wiki/Sint-Gerlachuskerk_(Banholt)','https://monumentenregister.cultureelerfgoed.nl/monumenten/34622','https://reliwiki.nl/index.php/Banholt,_Mheerderweg_5_-_Gerlachus','http://www.kerkgebouwen-in-limburg.nl/view.jsp?content=456','https://commons.wikimedia.org/wiki/Category:Gerlachuskerk_(Banholt)','https://www.openstreetmap.org/way/274540608','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0936100000001718','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
