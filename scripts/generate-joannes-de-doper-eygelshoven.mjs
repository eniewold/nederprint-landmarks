import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Kleine Kerkje of Oude Kerkje Eygelshoven (Kerkberg, gemeente Kerkrade), de oude rooms-katholieke Sint-Johannes de
// Doperkerk, rijksmonument 23579; in OSM en de BAG "Joannes de Doper" met bouwjaar 1901, wat niet klopt. Laatgotisch
// hallenkerkje op een ommuurde kerkheuvel: lage westtoren (rond de 11e eeuw, onderste 13 m van Nievelsteiner zandsteen,
// spits na 1820), schip van drie traveeën in baksteen (1513) als één hal van drie beuken onder één leien zadeldak, smaller
// koor van twee traveeën (1507) met een driezijdige sluiting onder een eigen, steiler zadeldak met schilden; steunberen
// tussen de traveeën en op de hoeken, spitsboogvensters, een dakkapel op het noordelijke schipdak en een sacristie onder
// een lessenaarsdak tegen de noordkant van het koor. Buiten gebruik sinds 1922, gerestaureerd in 1939-1940.
// Stelsel: u langs de nok van west (toren) naar oost (koor), 8,0° linksom vanaf oost (BAG-langsgevels 7,4° en 8,8°, nok in
// het AHN en de 3D BAG 8°); v haaks naar het noorden; (0, 0) op RD 202240 / 322976 in de nok van het schip. De toren staat
// niet in die as: zijn gevels lopen noord-zuid (BAG-westgevel 6,7° scheef op het schip, het AHN-DSM toont een torendak
// recht in RD), hij is daarom 8° rechtsom gedraaid. z boven NAP +104,45: het maaiveld van de kerkheuvel (AHN-DTM +104,75
// tot +105,3 binnen een meter van de muren) min de groundOffset van 0,3 m.
const slug='joannes-de-doper-eygelshoven',B=-.3,G=104.45,O=[202240,322976],ANG=8.0*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=30,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const oct=(c,r,ph=Math.PI/8)=>Array.from({length:8},(_,k)=>[c[0]+r*Math.cos(ph+k*Math.PI/4),c[1]+r*Math.sin(ph+k*Math.PI/4)]);
// Convexe veelhoek (linksom) d meter naar buiten verschoven.
const offsetConvex=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return [[p[0]+n[0]*d,p[1]+n[1]*d],[dx,dy]]});
  return L.map((l,i)=>{const [p1,d1]=L[(i+L.length-1)%L.length],[p2,d2]=l,den=d1[0]*d2[1]-d1[1]*d2[0],t=((p2[0]-p1[0])*d2[1]-(p2[1]-p1[1])*d2[0])/den;return [p1[0]+d1[0]*t,p1[1]+d1[1]*t]})};
// Dakvlak dat vanaf de lijn p→q (linksom, op hoogte E) naar binnen oploopt tot het punt a = [u, v, z].
const hipTo=(p,q,E,a)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l],d=-((a[0]-p[0])*n[0]+(a[1]-p[1])*n[1]),k=(a[2]-E)/d;return [-k*n[0],-k*n[1],E+k*(p[0]*n[0]+p[1]*n[1])]};

// Schip (BAG: zuidgevel op v -8,42 van u -7,88 tot 3,78, noordgevel op v 8,45 van u -6,63 tot 3,78; de westgevel springt
// bij de toren 1,25 m terug): één zadeldak over de drie beuken, nok op NAP +118,7 (AHN-DSM 118,6..118,7, 3D BAG
// 118,6..118,9), helling 0,82 per m (AHN 0,79..0,85, 3D BAG 38°), goot daardoor op NAP +111,8 (3D BAG 112,0); topgevels
// in het westen en in het oosten boven het koordak (AHN en 3D BAG: geen schild).
const NR=nap(118.7),K=.82,WS=-8.42,WN=8.45,UE=3.78;
const navePoly=[[-7.88,WS],[UE,WS],[UE,WN],[-6.63,WN],[-6.63,4.2],[-7.06,2.58],[-7.88,2.58]];
const nave=roofed(navePoly,[[0,K,NR],[0,-K,NR]]);
const EN=NR-K*WN,ES=NR+K*WS;
// Goot langs beide langsgevels: 0,3 m uit de muur op een kraag van 45°, bovenkant 0,1 m boven de dakrand.
const gutter=(s,u0,u1,w,E)=>{const i=w-s*.05,o=w+s*.3;return hull([[u0,i,E-.45],[u1,i,E-.45],[u0,w,E-.45],[u1,w,E-.45],[u0,o,E-.15],[u1,o,E-.15],[u0,o,E+.1],[u1,o,E+.1],[u0,i,E+.1],[u1,i,E+.1]])};
const naveGutters=[gutter(1,-6.63,UE,WN,EN),gutter(-1,-7.88,UE,WS,ES)];
// Dakkapel op het noordelijke schipdak boven het middelste venster (Wikipedia, foto's vanaf het noorden en noordwesten;
// AHN-DSM 116,9 op u -2..-1, v 3..3,5): 1,2 m breed, voorgevel op v 4,3 tot NAP +116,3, zadeldakje tot +116,95.
const DU=-1.6,DV=4.3;
const dormer=roofed(rect(DU-.6,1.5,DU+.6,DV),[[1.08,0,nap(116.95)-1.08*DU],[-1.08,0,nap(116.95)+1.08*DU]],30,nap(113.5));

// Koor (BAG: zuidmuur v -3,85, noordmuur v 4,33, sluitwand op u 12,72, schuine zijden vanaf u 10,5): zadeldak met de nok op
// NAP +118,5 (AHN-DSM 118,3..118,5, 3D BAG 118,5..118,7) boven v 0,24, helling 1,42 per m (AHN 1,39..1,43, 3D BAG 55°),
// goot NAP +112,7 (3D BAG 112,6..112,9). De nok houdt op bij u 10,7 (3D BAG 10,5..10,7, AHN 10,9); drie schilden van
// daaruit naar de goten van de sluiting (sluitwand 71°, de schuine zijden steiler dan 60°, 3D BAG 64°).
const VC=.24,H=4.09,CU=12.72,CA=10.5,CH=1.55,CR=nap(118.5),KC=1.42,CE=CR-KC*H,RU=10.7;
const choirPoly=[[3.3,VC-H],[CA,VC-H],[CU,VC-CH],[CU,VC+CH],[CA,VC+H],[3.3,VC+H]];
const apex=[RU,VC,CR];
const choir=roofed(choirPoly,[[0,KC,CR-KC*VC],[0,-KC,CR+KC*VC],...[1,2,3].map(i=>hipTo(choirPoly[i],choirPoly[i+1],CE,apex))]);
const choirCor=hull([...at(choirPoly,CE-.45),...at(offsetConvex(choirPoly,.3),CE-.15),...at(offsetConvex(choirPoly,.3),CE+.1)]).intersect(prism(rect(UE,-8,20,8),0,30));

// Sacristie tegen de noordkant van het koor (BAG u 3,78 .. 8,81, v tot 8,49): lessenaarsdak van NAP +111,85 tegen het koor
// naar +109,5 aan de noordgevel (3D BAG 111,84 .. 109,47; AHN 111,7 .. 110,4).
const SK=(111.85-109.5)/(8.49-4.65);
const sacristy=roofed(rect(UE-.1,VC+H-.2,8.81,8.49),[[0,-SK,nap(111.85)+SK*4.65]]);

// Steunberen: c op de muur, n uitwendige normaal; 0,9 m breed, onderste deel 1,0 m diep tot z1 met een afzaat van 45°
// naar 0,7 m, daarboven tot zt en dan onder 45° de muur in (foto's; AHN-DSM-pieken langs de gevels tot NAP +111,3 bij het
// schip en +112,5 bij het koor).
const buttress=(c,n,zt,{w=.9,p1=1.0,p2=.7,z1=nap(107.3)}={})=>{const t=[-n[1],n[0]],P=(s,d,z)=>[c[0]+t[0]*s+n[0]*d,c[1]+t[1]*s+n[1]*d,z],r=w/2,low=[],up=[];
  for(const s of [-r,r]){low.push(P(s,-.2,B),P(s,p1,B),P(s,p1,z1),P(s,p2,z1+p1-p2),P(s,-.2,z1+p1-p2));up.push(P(s,-.2,z1),P(s,p2,z1),P(s,p2,zt),P(s,-.2,zt+p2+.2))}
  return union([hull(low),hull(up)])};
const N=[0,1],S=[0,-1],E=[1,0];
const unit=(x,y)=>{const l=Math.hypot(x,y);return [x/l,y/l]};
// Schip, zuid (AHN: u -7,6 / -4,0 / -0,2 / 3,5), noord (u -6,5 / -3,0 / 0,5 / 3,5); top 0,4 m onder de goot.
const BN=[-6.3,-3.0,.5,3.33],BS=[-7.43,-4.0,-.2,3.33];
const buttresses=[...BN.map(u=>buttress([u,WN],N,nap(110.9))),...BS.map(u=>buttress([u,WS],S,nap(110.9)))];
// Koor: zuid tegen de hoek met het schip en tussen de traveeën (AHN u 4,4 en 7,2), en op de vier hoeken van de sluiting in
// de richting van de bissectrice (AHN: tot NAP +112,5).
const ZC=nap(112.0);
buttresses.push(buttress([4.45,VC-H],S,ZC),buttress([7.3,VC-H],S,ZC));
const cn=i=>{const p=choirPoly[i],a=choirPoly[i-1],b=choirPoly[i+1],n1=unit(p[1]-a[1],a[0]-p[0]),n2=unit(b[1]-p[1],p[0]-b[0]);return unit(n1[0]+n2[0],n1[1]+n2[1])};
for(const i of [1,2,3,4])buttresses.push(buttress(choirPoly[i],cn(i),ZC,{w:.85}));

// Toren (BAG, in RD-richting: 5,0 m oost-west bij 6,15 m noord-zuid, midden op u -9,74, v -0,34; de oostgevel valt in het
// schip). Muren tot NAP +118,0, kroonlijst op een kraag van 45° 0,5 m uit de muur met de dakvoet op +118,6 (AHN-DSM 118,5..
// 118,7 rondom), plint van 0,25 m tot NAP +106,0. Ingesnoerde spits: een flauw schild van de dakvoet naar een achthoek met
// apothema 1,75 m op NAP +119,9 (AHN-DSM-plateau 119,2..119,8, de naald begint op 1,5..2 m van het midden), dan een
// achtkante leien naald tot NAP +124,8 (3D BAG 124,77; DSM-maximum 124,0 op 0,5 m), zonder kruis en haan.
const TX=2.5,TY=3.075,TE=nap(118.0),TC=[-9.742,-.338];
const tRect=rect(-TX,-TY,TX,TY),tOut=rect(-TX-.5,-TY-.5,TX+.5,TY+.5),tPl=rect(-TX-.25,-TY-.25,TX+.25,TY+.25);
let tower=union([prism(tRect,B,TE),hull([...at(tPl,B),...at(tPl,nap(106.0)-.25),...at(tRect,nap(106.0))]),
  hull([...at(tRect,TE-.1),...at(tOut,TE+.45),...at(tOut,nap(118.6)),...at(oct([0,0],1.75/Math.cos(Math.PI/8)),nap(119.9))]),
  hull([...at(oct([0,0],1.75/Math.cos(Math.PI/8)),nap(119.85)),[0,0,nap(124.8)]])]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het model-nul; spitsboog (of rondboog met
// round:true, recht met arch:false) en een plafond dat onder 45° de muur in loopt, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch=true,round=false}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=!arch?[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]]:round?[[-r,z0,0],[r,z0,0],[r,z1-r,1],[r*.7,z1-r*.3,1],[0,z1,1],[-r*.7,z1-r*.3,1],[-r,z1-r,1]]:[[-r,z0,0],[r,z0,0],[r,z1-r*1.2,1],[0,z1,1],[-r,z1-r*1.2,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
// Toren (foto's vanuit het noordwesten en zuidwesten): rondbogige galmgaten van 1,0 m in de noord-, west- en zuidgevel
// (NAP +115,0 tot +117,0), een klein rechthoekig venster in de westgevel (+111,2 tot +112,0) en de rondboogdeur in de
// westgevel (1,4 m breed tot +107,9).
const tCuts=[opening([0,TY],N,1.0,nap(115.0),nap(117.0),{round:true}),opening([0,-TY],S,1.0,nap(115.0),nap(117.0),{round:true}),
  opening([-TX,0],[-1,0],1.0,nap(115.0),nap(117.0),{round:true}),opening([-TX,0],[-1,0],.6,nap(111.2),nap(112.0),{arch:false}),
  opening([-TX-.25,0],[-1,0],1.4,nap(104.9),nap(107.9),{round:true,depth:.55})];
tower=tower.subtract(union(tCuts)).rotate([0,0,-8]).translate([TC[0],TC[1],0]);

let solid=union([nave,...naveGutters,dormer,choir,choirCor,sacristy,...buttresses,tower]);

// Vensters: schip drie spitsboogvensters van 1,5 m per kant tussen de steunberen (foto's: NAP +107,6 tot +111,0); koor twee
// van 1,4 m in de zuidmuur en één in elke schuine zijde (NAP +107,2 tot +111,6), één van 1,0 m in de noordmuur oostelijk van
// de sacristie; sacristie een rechthoekig venster in de noordgevel en een deur in de oostgevel (foto's vanaf het noorden en
// noordoosten).
const cuts=[];
for(const u of [-4.65,-1.25,1.9])cuts.push(opening([u,WN],N,1.5,nap(107.6),nap(111.0)));
for(const u of [-5.7,-2.1,1.55])cuts.push(opening([u,WS],S,1.5,nap(107.6),nap(111.0)));
for(const u of [5.85,8.95])cuts.push(opening([u,VC-H],S,1.4,nap(107.2),nap(111.6)));
cuts.push(opening([9.55,VC+H],N,1.0,nap(107.6),nap(111.6)));
for(const i of [1,3]){const p=choirPoly[i],q=choirPoly[i+1],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);cuts.push(opening([(p[0]+q[0])/2,(p[1]+q[1])/2],[dy/l,-dx/l],1.3,nap(107.2),nap(111.4)))}
cuts.push(opening([6.3,8.49],N,1.0,nap(106.0),nap(107.5),{arch:false}),opening([8.81,6.4],E,1.0,nap(105.1),nap(107.1),{arch:false}));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,7 tot 1 m buiten de muren op de kerkheuvel (AHN-DTM +104,75 aan de zuid- en oostkant tot +105,3 aan de
// noordkant); de heuvelrand zelf (naar +101 aan de straat) ligt 3 tot 5 m verder.
const gp=[[-5,9.3],[0,9.3],[6,9.3],[9.8,5.2],[12.2,3.6],[13.6,.2],[11.6,-4.8],[7.5,-4.9],[2,-9.3],[-3,-9.3],[-8.8,-6],[-13.4,-.6]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Kleine Kerkje Eygelshoven',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0928100000124997'],description:'Laatgotisch hallenkerkje (oude Sint-Johannes de Doperkerk) op de kerkheuvel: schip van drie traveeën onder één zadeldak met topgevels, steunberen, spitsboogvensters en een dakkapel, smaller koor met driezijdige sluiting onder een steil zadeldak met schilden, sacristie onder een lessenaarsdak, lage westtoren in RD-richting met kroonlijst, galmgaten en een ingesnoerde achtkante spits; oorsprong in de nok van het schip, X-as langs de nok van west naar oost.',realWorld:{groundNapM:[104.75,105.3],modelZeroNapM:G,naveRidgeNapM:118.7,naveEaveNapM:+(G+ES).toFixed(2),naveRoofSlopeDeg:39,naveWidthM:+(WN-WS).toFixed(2),choirRidgeNapM:118.5,choirEaveNapM:+(G+CE).toFixed(2),choirWidthM:2*H,sacristyRoofNapM:[109.5,111.85],towerM:[5.0,6.15],towerEaveNapM:118.6,spireBaseNapM:119.9,spireTopNapM:124.8,built:'toren circa 11e eeuw, koor 1507, schip 1513, spits 1820-1823, restauratie 1939-1940'},sources:['https://nl.wikipedia.org/wiki/Kleine_Kerkje_(Eygelshoven)','https://monumentenregister.cultureelerfgoed.nl/monumenten/23579','https://commons.wikimedia.org/wiki/Category:Oude_kerkje_(Eygelshoven)','https://www.wikidata.org/wiki/Q7478118','https://www.openstreetmap.org/way/283153281','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0928100000124997','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
