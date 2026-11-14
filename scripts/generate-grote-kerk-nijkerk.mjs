import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Grote Kerk (Grote of Sint-Catharinakerk) in Nijkerk (Gelderland), rijksmonument 30982. Gotische pseudobasiliek, gebouwd vanaf
// 1461 en na de stadsbrand van 1540 herbouwd: schip met twee zijbeuken onder één kap die boven de zijbeuken flauwer uitloopt, een
// lager koor met driezijdige sluiting, steunberen en grote rondboogvensters in de zijbeuken. De toren staat midden in de westgevel,
// tussen de zijbeuken; de gotische spits is in 1774 afgebroken en vervangen door de huidige barokke bovenbouw (1776): de vierkante
// bakstenen romp gaat met loodgedekte afschuiningen over in een achtkant, daarop een witte achtkante klokkenverdieping met
// wijzerplaten, een kroonlijst met gebogen frontons en een balustrade, een achtkante lantaarn met klokvormige kap, een tweede, kleine
// lantaarn met koepeltje en een windvaan. Tegen het koor staan de consistoriekamer (noordoost, schilddak), een aanbouw met
// lessenaarsdak (noord) en een lage aanbouw met schilddak (zuidoost). Eén BAG-pand: 0267100000005289 (Wikipedia; foto's Commons).
// Gebouwstelsel: u langs de nok naar het oosten, 1,3 graden rechtsom van RD-oost (3D BAG-dakvlakken -1,2 tot -1,5 graden, BAG-
// gevels -0,9 tot -1,3 graden); v 90 graden linksom (noord). (u, v) = (0, 0) op RD 161560,0 / 470539,5, midden in het schip; dat is
// ook de oorsprong van het model. Hoogtes in NAP. Maaiveld (AHN dtm_05m): NAP +2,7 (noordwest) tot +3,3 (zuidoost); het model staat
// op NAP +2,9 en de voet loopt door tot NAP +2,5.
const slug='grote-kerk-nijkerk',deg=-1.3,rad=deg*Math.PI/180,G0=2.9,B=2.5;
const O=[161560.0,470539.5],axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top=60)=>trim(prism(poly,B,top),planes);
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0];
// Regelmatige achthoek met vlakken naar u en v (halve breedte over de vlakken h), en een vierkant met afgeschuinde hoeken.
const oct=([cu,cv],h)=>{const R=h/Math.cos(Math.PI/8);return Array.from({length:8},(_,k)=>{const t=Math.PI/8+k*Math.PI/4;return [cu+R*Math.cos(t),cv+R*Math.sin(t)]})};
const cham=([cu,cv],s,c)=>[[s,s-c],[s-c,s],[c-s,s],[-s,s-c],[-s,c-s],[c-s,-s],[s-c,-s],[s,c-s]].map(([a,b])=>[cu+a,cv+b]);
const octPrism=(c,h,z0,z1)=>prism(oct(c,h),z0,z1);
const frustum=(p0,z0,p1,z1)=>hull([...at(p0,z0),...at(p1,z1)]);

// Muren (BAG): westgevel u = -18,39, zuidgevel v = -11,82, noordgevel v = 11,75; het schip loopt tot u = 11,8, waar het koor begint.
const UW=-18.39,VS=-11.82,VN=11.75,UE=11.8;
// Schip (3D BAG, AHN): nok op v = 0,04 en NAP +26,89; zuidvlak helling 1,557 (57,3 graden), noordvlak 1,534 (56,9 graden).
const NAVE_S=[0,1.557,26.82],NAVE_N=[0,-1.534,26.95];
const nave=roofed(rect(UW,VS,UE,VN),[NAVE_S,NAVE_N]);
// Zijbeuken: het dak loopt onder het schipdak door en is flauwer (zuid 0,949 = 43,5 graden, noord 0,853 = 40,5 graden), met de knik
// op v = -5,05 (NAP +18,96) en v = 6,40 (NAP +17,13) en de goten op NAP +12,53 en +12,57. De zuidbeuk loopt langs het koor door tot
// u = 18,5 en eindigt daar met een schild naar het oosten (helling 1,084); de noordbeuk eindigt op u = 12,2 met een topgevel.
const AISLE_S=[0,.949,23.75],AISLE_N=[0,-.853,22.59],HIP_SE=[-1.084,0,32.35];
const aisleS=roofed(rect(UW,VS,18.5,-3),[AISLE_S,HIP_SE]);
const aisleN=roofed(rect(UW,3,12.2,VN),[AISLE_N]);

// Koor (BAG v -5,36 tot 5,10, sluiting op u = 26,1 tot 29,26): nok op de as van het koor (v = -0,13) en NAP +25,6 (3D BAG 25,45;
// AHN 25), dakvlakken met helling 1,53 (56,8 graden) tot de goten op NAP +17,4. De driezijdige sluiting heeft drie schilden met
// helling 2,0 (63 graden; 3D BAG 59,6 tot 64,6) vanaf de goot op NAP +17,2.
const KS=-5.36,KN=5.1,KC=(KS+KN)/2,KZ=25.6,KK=1.53,AE=17.2,APK=2.0;
const choirP=[[11.5,KS],[26.1,KS],[29.26,-2.3],[29.26,2.1],[26.1,KN],[11.5,KN]];
const apsePlane=([u0,v0],[u1,v1])=>{const [a,b]=unit([v1-v0,-(u1-u0)]);return [-APK*a,-APK*b,AE+APK*(a*u0+b*v0)]};
const choir=roofed(choirP,[[0,KK,KZ-KK*KC],[0,-KK,KZ+KK*KC],apsePlane(choirP[1],choirP[2]),apsePlane(choirP[2],choirP[3]),apsePlane(choirP[3],choirP[4])]);

// Zuidoostelijke aanbouw (BAG, schuine zuidgevel): schilddak met een vlak naar het zuidoosten en een naar het oosten (3D BAG),
// goten op NAP +6,8 tot +7,4, top NAP +11,6.
const annexSE=roofed([[17.9,VS],[18.57,-12.51],[22.57,-8.8],[22.5,KS],[17.9,KS]],[[-.897,.829,34.38],[-1.034,0,30.25]],11.6);
// Noordelijke aanbouw tussen noordbeuk en consistoriekamer (BAG u 12,0 tot 18,4): lessenaarsdak van het koor (NAP +16,0) naar de
// noordgevel (NAP +9,5), helling 1,016 (3D BAG).
const leanN=roofed(rect(12.0,KN-.1,18.41,11.85),[[0,-1.016,21.5]]);
// Consistoriekamer (BAG u 18,4 tot 25,7, v 5,1 tot 12,3): één bouwlaag onder een afgeknot schilddak, goten op NAP +7,0 tot +7,8,
// plat bovenvlak op NAP +10,6 (3D BAG); het westschild is gespiegeld aan het oostschild. Schoorsteen op het dak (foto).
const consP=[[18.41,KN-.1],[25.6,KN-.1],[25.73,12.04],[19.28,12.31],[18.41,11.72]];
const consistory=roofed(consP,[[-1.128,.07,35.42],[-.045,-1.175,23.19],[1.128,0,7.6-1.128*18.41]],10.6);
const chimney=prism(rect(21.0,8.6,21.9,9.5),9,12.2);
// Traptorentje tegen de noordmuur van het koor (3D BAG u 17,3 tot 20,0, v 5,0 tot 7,6): blok tot NAP +17,3 met een tentdakje
// tot NAP +19,2.
const stairP=rect(17.3,KN-.1,20.0,7.6);
const stair=union([prism(stairP,B,17.3),hull([...at(stairP,17.29),[18.65,6.3,19.2]])]);

// Dakkapellen (foto's: op het zuidschild van schip, zuidbeuk en koor, op het noordschild van schip en noordbeuk): 1,1 m breed,
// voorgevel 1,1 m hoog met een zadeldakje, het lichaam loopt het dakvlak in.
const dormer=(u,v0,[a,b,c],dir)=>{const zr=b*v0+c+a*u,zt=zr+1.1,v1=v0-dir*2.2,p=[];
  for(const v of [v0,v1])for(const [s,z] of [[-.55,zr-.15],[.55,zr-.15],[.55,zt],[0,zt+.55],[-.55,zt]])p.push([u+s,v,z]);return hull(p)};
const dormers=union([dormer(3.0,-2.9,NAVE_S,-1),dormer(7.6,-8.7,AISLE_S,-1),dormer(-6.2,-8.7,AISLE_S,-1),dormer(17.0,-3.0,[0,KK,KZ-KK*KC],-1),
  dormer(3.0,2.9,NAVE_N,1),dormer(.85,8.2,AISLE_N,1)]);

// Toren (AHN, 3D BAG, foto's): bakstenen romp van 8,65 m in het vierkant (u -18,39 tot -9,74, v -4,27 tot 4,37), vanaf NAP +27,3
// met afgeschuinde hoeken (loodgedekte driehoeken) tot een achtkant op NAP +30,5; een grijze, naar binnen lopende lijst tot NAP
// +32,4; de witte achtkante klokkenverdieping (7,0 m over de vlakken) tot NAP +38,4; de kroonlijst (7,6 m) tot NAP +40,0 met
// gebogen frontons boven de wijzerplaten tot NAP +41,0; de attiek tot het platform op NAP +41,95 (3D BAG 41,94) met een
// borstwering tot NAP +43,0 (AHN 43,2); de lantaarn (voet 4,0 m, schacht 3,6 m) tot de kroonlijst op NAP +49,9, de klokvormige
// kap tot NAP +52,2 (3D BAG 52,2-52,4), de kleine lantaarn (1,6 m) tot NAP +54,35, het koepeltje tot NAP +55,3 (AHN 55,7) en een
// naald tot NAP +57,0. Windvaan en kruis zijn weggelaten.
const TC=[-14.065,.05],TS=4.325,CUT=1.9;
const towerShaft=union([prism(cham(TC,TS,.001),B,27.3),frustum(cham(TC,TS,.001),27.29,cham(TC,TS,CUT),30.5)]);
const cornice1=union([prism(cham(TC,TS,CUT),30.49,31.0),frustum(cham(TC,TS,CUT),30.99,oct(TC,3.5),32.4)]);
const belfry=octPrism(TC,3.5,32.39,38.4);
const entab=union([frustum(oct(TC,3.5),38.39,oct(TC,3.8),38.7),octPrism(TC,3.8,38.69,40.0)]);
const pediment=(n)=>{const [a,b]=n,t=[-b,a],p=[],R=(1.55**2+1)/2;
  for(let k=0;k<=8;k++){const s=-1.55+3.1*k/8,z=40.0+Math.sqrt(R*R-s*s)-(R-1);for(const e of [3.8,2.6])p.push([TC[0]+a*e+t[0]*s,TC[1]+b*e+t[1]*s,z])}
  for(const s of [-1.55,1.55])for(const e of [3.8,2.6])p.push([TC[0]+a*e+t[0]*s,TC[1]+b*e+t[1]*s,39.99]);return hull(p)};
const attic=octPrism(TC,3.3,39.99,41.95);
const parapet=octPrism(TC,3.25,41.94,43.0).subtract(octPrism(TC,2.3,41.95,43.5));
const lantern=union([octPrism(TC,2.0,41.9,44.1),octPrism(TC,1.8,44.09,49.4),frustum(oct(TC,1.8),49.39,oct(TC,2.0),49.6),octPrism(TC,2.0,49.59,49.9)]);
// Klokvormige kap: achtkante afgeknotte piramides langs een S-profiel (halve breedte over de vlakken, hoogte).
const bellProfile=[[1.95,49.89],[1.85,50.3],[1.6,50.7],[1.25,51.1],[.95,51.5],[.8,51.9],[.78,52.21]];
const bell=union(bellProfile.slice(1).map(([h,z],i)=>frustum(oct(TC,bellProfile[i][0]),bellProfile[i][1],oct(TC,h),z)));
const lantern2=union([octPrism(TC,.8,52.2,54.1),frustum(oct(TC,.8),54.09,oct(TC,.9),54.2),octPrism(TC,.9,54.19,54.35)]);
const domeProfile=[[.9,54.34],[.82,54.7],[.65,55.0],[.45,55.3]];
const dome=union([...domeProfile.slice(1).map(([h,z],i)=>frustum(oct(TC,domeProfile[i][0]),domeProfile[i][1],oct(TC,h),z)),hull([...at(oct(TC,.45),55.29),[TC[0],TC[1],57.0]])]);
const tower=union([towerShaft,cornice1,belfry,entab,...[E,W,N,S].map(pediment),attic,parapet,lantern,bell,lantern2,dome]);
// Westportaal (foto's): witte omlijsting van 3,4 m breed en 0,3 m diep tot NAP +8,6 met een driehoekig fronton tot NAP +9,3.
const portalP=[[UW-.3,TC[1]-1.7],[UW+.05,TC[1]-1.7],[UW+.05,TC[1]+1.7],[UW-.3,TC[1]+1.7]];
const portal=union([prism(portalP,B,8.6),hull([...at(portalP,8.59),[UW-.3,TC[1],9.3],[UW+.05,TC[1],9.3]])]);

// Steunberen (BAG-knikpunten in de zijgevels, foto's): 0,9 m breed en 0,8 m diep tot NAP +11,0, daarna onder 45 graden tegen de
// muur. Aan het koor 1,0 m breed en 1,1 m diep tot NAP +15,0, op de hoeken van de sluiting in de richting van de bissectrice.
const buttress=(u,v,n,z1,d0=.8,w=.9)=>{const [a,b]=unit(n),t=[-b,a],p=[];
  for(const [d,z] of [[d0,B],[d0,z1],[.02,z1+d0-.02]])for(const s of [-w/2,w/2])for(const e of [-.3,d])p.push([u+s*t[0]+e*a,v+s*t[1]+e*b,z]);
  return hull(p)};
const BS=[-16.6,-9.7,-2.75,4.2,11.05],BN=[-9.56,-2.5,4.18,11.65];
const apseCorners=[[26.1,KS,[.39,-.92]],[29.26,-2.3,[.92,-.39]],[29.26,2.1,[.92,.39]],[26.1,KN,[.39,.92]]];
const buttresses=union([...BS.map(u=>buttress(u,VS,S,11.0)),...BN.map(u=>buttress(u,VN,N,11.0)),
  ...apseCorners.map(([u,v,n])=>buttress(u,v,n,15.0,1.1,1.0)),buttress(22.6,KS,S,15.0,1.0,1.0),buttress(22.6,KN,N,15.0,1.0,1.0)]);

// Vensters en deuren als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel verlaagd als
// de nis diep is, zodat het plafond onder 45 graden de muur in loopt.
const lancet=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-1.25*r],[0,z1],[-r,z1-1.25*r]]};
const arch=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=8;k++){const t=k/8*Math.PI;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const disc=(d,zc)=>Array.from({length:8},(_,k)=>{const t=Math.PI/8+k*Math.PI/4;return [d/2*Math.cos(t),zc+d/2*Math.sin(t)]});
const niche=([u,v],n,prof,depth=.35,front=.15)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Zijbeuken: rondboogvensters van 2,4 m tussen de steunberen (NAP +6,4 tot +11,4), vijf in het zuiden en vier in het noorden.
for(const u of [-13.15,-6.2,.7,7.6,14.5])cuts.push(niche([u,VS],S,arch(2.4,6.4,11.4)));
for(const u of [-13.1,-6.0,.85,7.9])cuts.push(niche([u,VN],N,arch(2.4,6.4,11.4)));
// Westgevels van de zijbeuken: een hoog spitsboogvenster (1,8 m, NAP +4,0 tot +12,0).
for(const v of [-8.05,8.1])cuts.push(niche([UW,v],W,lancet(1.8,4.0,12.0)));
// Koor: spitsboogvensters in de sluiting (oost 2,4 m, schuine zijden 2,0 m, NAP +6,0/+6,5 tot +15,6) en boven de aanbouwen in de
// zijmuren (1,8 m, tot NAP +15,4).
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2],nrm=(p,q)=>unit([q[1]-p[1],-(q[0]-p[0])]);
cuts.push(niche(mid(choirP[2],choirP[3]),E,lancet(2.4,6.0,15.6),.4));
for(const [p,q] of [[choirP[1],choirP[2]],[choirP[3],choirP[4]]])cuts.push(niche(mid(p,q),nrm(p,q),lancet(2.0,6.5,15.4),.4));
cuts.push(niche([24.3,KS],S,lancet(1.8,7.2,15.4)),niche([20.4,KS],S,lancet(1.8,11.6,15.4)),niche([24.3,KN],N,lancet(1.8,11.2,15.4)),niche([21.0,KN],N,lancet(1.8,11.2,15.4)));
// Toren: deur in het portaal (1,8 m, rondboog tot NAP +7,3), een oculus van 1,0 m midden in elke zijde van de romp (NAP +28,7),
// wijzerplaatopeningen van 1,5 m in de vier hoofdzijden en galmgaten van 0,9 m in de schuine zijden van de klokkenverdieping
// (NAP +33,3 tot +37,6), en rondboognissen van 0,9 m in de acht zijden van de lantaarn (NAP +44,7 tot +48,7).
cuts.push(niche([UW-.3,TC[1]],W,arch(1.8,G0,7.3),.6));
for(const n of [E,W,N,S])cuts.push(niche([TC[0]+n[0]*TS,TC[1]+n[1]*TS],n,disc(1.0,28.7),.3));
for(let k=0;k<8;k++){const t=k*Math.PI/4,n=[Math.cos(t),Math.sin(t)],w=k%2?.9:1.5;
  cuts.push(niche([TC[0]+n[0]*3.5,TC[1]+n[1]*3.5],n,arch(w,33.3,37.6),.3));
  cuts.push(niche([TC[0]+n[0]*1.8,TC[1]+n[1]*1.8],n,arch(.9,44.7,48.7),.3))}

const solid=union([nave,aisleS,aisleN,choir,annexSE,leanN,consistory,chimney,stair,dormers,tower,portal,buttresses]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1,0 m buiten de gevels (modelcoördinaten), tussen de steunberen: voor de westgevel, langs beide zijbeuken, rond
// het koor, de zuidoostelijke aanbouw en de consistoriekamer.
const gp=[[-19.2,-8.0],[-19.2,.05],[-19.2,8.1],[-13.15,-12.6],[.7,-12.6],[14.5,-12.6],[-13.1,12.5],[.85,12.5],[15.2,12.6],[21.3,-11.4],[30.0,0],[26.4,12.9]];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Grote Kerk Nijkerk',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0267100000005289'],
  description:'Grote of Sint-Catharinakerk in Nijkerk (rijksmonument 30982): gotische pseudobasiliek met schip en zijbeuken onder één kap die boven de zijbeuken flauwer uitloopt, lager koor met driezijdige sluiting, steunberen en rondboogvensters, dakkapellen, consistoriekamer, aanbouw met lessenaarsdak en traptorentje aan de noordzijde, lage aanbouw met schilddak in het zuidoosten; westtoren in de gevel met bakstenen romp die met afschuiningen in een achtkant overgaat en een barokke bovenbouw uit 1776: witte klokkenverdieping met frontons en borstwering, lantaarn met klokvormige kap, kleine lantaarn met koepeltje en naald, wit portaal; oorsprong midden in het schip, x-as langs de nok naar het oosten.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:26.89,aisleEavesNapM:12.55,choirRidgeNapM:KZ,choirEavesNapM:17.4,towerShaftChamferNapM:27.3,towerOctagonNapM:30.5,belfryTopNapM:38.4,platformNapM:41.95,lanternRoofTopNapM:52.2,domeTopNapM:55.3,needleTopNapM:57.0,naveRoofDeg:57.1,aisleRoofDeg:[43.5,40.5],choirRoofDeg:56.8,lengthM:47.65,widthM:23.57,towerM:8.65,wikipediaTowerM:57.2},
  sources:['https://nl.wikipedia.org/wiki/Grote_Kerk_(Nijkerk)','https://www.openstreetmap.org/way/54289506','https://www.wikidata.org/wiki/Q2186678','https://monumentenregister.cultureelerfgoed.nl/monumenten/30982','https://commons.wikimedia.org/wiki/File:Grote_Kerk_Nijkerk-2021.jpg','https://commons.wikimedia.org/wiki/File:Aerial_Nijkerk_Grote_Kerk_1.jpg','https://commons.wikimedia.org/wiki/File:Aerial_Nijkerk_Grote_Kerk_3.jpg','https://commons.wikimedia.org/wiki/File:Oostgevel_-_Nijkerk_-_20166461_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Westgevel_-_Nijkerk_-_20166457_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Noordgevel_-_Nijkerk_-_20166459_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Nijkerk,_de_Grote_Kerk_RM30982_foto8_2015-08-23_16.34.jpg','https://commons.wikimedia.org/wiki/File:Nijkerk_GroteKerk(Z-Ozijde).jpg','https://commons.wikimedia.org/wiki/File:Nijkerk_Grotekerk.consistoriekamer.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0267100000005289','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
