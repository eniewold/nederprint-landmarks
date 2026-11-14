import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// De Oude Mattheüs (Oude Mattheüskerk) in Eibergen (gemeente Berkelland), Grotestraat 50; rijksmonumenten 14606 (kerk) en
// 14607 (toren). Driebeukige pseudobasiliek van drie traveeën (circa 1500) onder één brede kap, eenbeukig koor van een rechte
// travee met driezijdige sluiting (midden 15e eeuw), slanke toren (onderbouw 14e eeuw, circa 1500 verhoogd) met in de
// bovengeleding rijk getraceerde nissen en een hoge achtkante naaldspits; restauratie 1952-1953. Langs het koor loopt de
// noordbeuk één travee door, met daarachter een lagere sacristie onder het doorgetrokken noordelijke koordak (AHN, foto's).
// Eén BAG-pand (1859100000790678, bouwjaar 1200) voor toren, schip, beuken, koor en sacristie.
// Gebouwstelsel: u langs de as naar het oosten (4,56 graden in RD: BAG-gevels 4,56 en 4,57, nokken in het AHN evenwijdig),
// v 90 graden linksom (noord); (u, v) = (0, 0) op de noordwesthoek van de toren, RD 241353,035 / 457940,672. De oorsprong
// van het model ligt op (u, v) = (17, -3,8). Alle hoogtes in NAP; het maaiveld rond de kerk ligt op NAP +23,8 tot 24,2
// (AHN dtm_05m), het model staat op NAP +23,95.
const slug='oude-mattheus-eibergen',deg=4.5649,rad=deg*Math.PI/180,G0=23.95,B=G0-.3,U0=17,V0=-3.8;
const C0=[241353.035,457940.672],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op de lijn door p0 de hoogte z0 heeft en met helling k stijgt tegen de buitennormaal n in.
const edgePlane=(p0,n,k,z0)=>{const l=Math.hypot(n[0],n[1]),a=n[0]/l,b=n[1]/l;return [-k*a,-k*b,z0+k*(a*p0[0]+b*p0[1])]};
// Buitennormaal van een muurstuk p→q bij een tegen de klok in doorlopen veelhoek.
const facetNormal=(p,q)=>[q[1]-p[1],-(q[0]-p[0])];
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(t),cv+r*Math.sin(t),z]});
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];

// Middenschip en koor (BAG: v = -8,97 tot 1,29, even breed) onder één zadeldak: de nok ligt op v = -3,35 en NAP +43,1 (AHN-
// vlakken snijden op 43,1-43,5, 3D BAG 43,05), helling 1,50 naar het zuiden en 1,52 naar het noorden (AHN-fit 1,45-1,57,
// 55-57 graden, 3D BAG 55-58). De koorsluiting (BAG: oostzijde 4,3 m, schuine zijden 3,1 m) heeft steile schilden met helling
// 2,2 (AHN 2,24, 3D BAG 64,6-67,2 graden) vanaf een goot op NAP +34,8 (AHN 35,1-35,3 met de goot), zodat de nok tot u = 30,2
// doorloopt (AHN: 19,3 m boven NAP +23,5 tot u = 30,5).
const RV=-3.35,RZ=43.1,KS=1.50,KN=1.52,KA=2.2,ZA=34.8,CS=-8.97,CN=1.29,NW=5.42,SE0=21.52;
const naveS=[0,KS,RZ-KS*RV],naveN=[0,-KN,RZ+KN*RV];
const apse=[[30.79,CS],[33.87,-5.85],[33.87,-1.52],[31.03,CN]];
const apsePlanes=apse.slice(0,-1).map((p,i)=>edgePlane(p,facetNormal(p,apse[i+1]),KA,ZA));
const main=trim(prism([[NW,CS],...apse,[NW,CN]],B,RZ+1),[naveS,naveN,...apsePlanes]);
// Zijbeuken: lessenaarsdaken met een flauwere helling dan het middenschip, zodat de kap bij v = -8,2 en 1,6 knikt (AHN:
// helling 0,85 en 0,88, 40-41 graden, rms 5-7 cm; 3D BAG 41-43 graden). Goten op NAP +31,9 (zuid) en +31,7 (noord).
// Zuidbeuk u = 5,38 tot 21,52, v tot -13,34; de noordbeuk loopt één travee langs het koor door tot u = 26,35 (AHN: de hoge
// goot stopt daar, BAG-noordgevel tot u = 31,03).
const aisleS=[0,.846,43.22],aisleN=[0,-.882,37.0],NA=5.98,SA=-13.34,NAE=26.35;
const southAisle=trim(prism(rect(5.38,SA,SE0,-8.0),B,RZ),[aisleS]);
const northAisle=trim(prism(rect(5.46,.8,NAE,NA),B,RZ),[aisleN]);
// Sacristie (u = 26,35 tot 31,03) onder het doorgetrokken noordvlak van het koordak: goot op NAP +28,9 (AHN-fit 28,9).
const sacristy=trim(prism(rect(NAE-.05,.8,31.03,NA),B,RZ),[naveN]);
const naveGoot=+(RZ-KS*(RV-CS)).toFixed(2),aisleSGoot=+(aisleS[2]+aisleS[1]*SA).toFixed(2),aisleNGoot=+(aisleN[2]+aisleN[1]*NA).toFixed(2),sacGoot=+(naveN[2]+naveN[1]*NA).toFixed(2);
// Dakkapel op het dak van de noordbeuk boven de doorgetrokken travee (luchtfoto, foto vanuit het noordoosten; AHN +0,4 m):
// 1,1 m breed, voorkant op v = 4,3 (dak NAP +33,2), wangen tot NAP +34,1 en een zadeldakje tot NAP +34,7.
const DU=22.1,DV=4.3,dormer=union([prism(rect(DU-.55,1.6,DU+.55,DV),31,34.1),
  hull([...at(rect(DU-.62,1.6,DU+.62,DV+.07),34.05),[DU,1.6,34.7],[DU,DV-.3,34.7]])]);

// Toren (BAG u = 0 tot 5,4 vrij, v = -6,66 tot 0; het AHN toont de rand tot u = 6,6, dus een vierkant van 6,66 m dat 1,2 m
// in het schip steekt). Onderbouw tot NAP +38,85 en bovengeleding 0,12 m ingesprongen tot NAP +48,35 (AHN-rand 48,2-48,7;
// geleding uit RCE 20068219, geschaald op de torenhoogte). Daarop een spits: een vierkante voet die 0,3 m over de muren
// uitkraagt (kraag onder 45 graden) en naar de achtkante naald overgaat op NAP +50,6 met apothema 2,6 m (AHN 49-51 op 2,4-3 m
// uit het hart), top op NAP +67,8 (kegelfit op de AHN-punten: NAP 69,4 - 7,6 r; foto's: spits 0,74-0,82 maal de toren).
const TW=6.66,TU=TW/2,TV=-TW/2,T1=G0+14.9,T2=48.35,TSET=.12,TA=2.6,TO=50.6,TT=67.8;
const tRect=i=>rect(i*TSET,-TW+i*TSET,TW-i*TSET,-i*TSET);
const tTop=tRect(1),tEave=rect(TSET-.3,-TW+TSET-.3,TW-TSET+.3,-TSET+.3);
const tower=union([
  prism(tRect(0),B,T1),
  hull([...at(tRect(0),T1-.01),...at(tRect(1),T1+TSET)]),
  prism(tRect(1),T1,T2),
  hull([...at(tTop,T2-.3),...at(tEave,T2),...at(tEave,T2+.1)]),
  hull([...at(tEave,T2+.09),...oct(TU,TV,TA,TO)]),
  hull([...oct(TU,TV,TA,TO-.01),[TU,TV,TT]])]);

// Steunberen (BAG-hoeken, AHN-bulten van 1 m buiten de gevels, foto's vanuit het noorden en zuiden): op de zijbeuken 1,0 m
// breed en 1,1 m diep tot de waterlijst op 2,6 m, dan 0,7 m diep met een schuine kap tot 6,7 m boven het maaiveld; op het
// koor 1,0 m breed en 1,3 m diep tot 3,8 m, dan 0,9 m tot 9,9 m.
const buttress=(u,v,n,{d0=1.1,d1=.7,w=1.0,zs=G0+2.6,zt=G0+6.7}={})=>{const a=unit(n),t=[-a[1],a[0]];
  const pt=(s,o,z)=>[u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,z],lo=[],hi=[];
  for(const s of [-w/2,w/2]){for(const [o,z] of [[-.3,B],[d0,B],[d0,zs],[d1,zs+d0-d1],[-.3,zs+d0+.3]])lo.push(pt(s,o,z));
    for(const [o,z] of [[-.3,zs],[d1,zs],[d1,zt-d1],[-.3,zt+.3]])hi.push(pt(s,o,z))}
  return union([hull(lo),hull(hi)])};
const choirB={d0:1.3,d1:.9,zs:G0+3.8,zt:G0+9.9};
const diag=(p,n1,n2)=>[unit(n1)[0]+unit(n2)[0],unit(n1)[1]+unit(n2)[1]];
const vertexNormal=i=>{const p=apse[i],nIn=i>0?unit(facetNormal(apse[i-1],p)):S,nOut=i<apse.length-1?unit(facetNormal(p,apse[i+1])):N;return [nIn[0]+nOut[0],nIn[1]+nOut[1]]};
const buttresses=union([
  ...[10.5,16.1,21.25].map(u=>buttress(u,NA,N)),buttress(NAE,NA,N),
  ...[10.7,16.0].map(u=>buttress(u,SA,S)),
  buttress(5.46,NA,diag(0,W,N)),buttress(5.38,SA,diag(0,W,S)),buttress(SE0,SA,diag(0,E,S)),
  buttress(26.2,CS,S,choirB),
  ...apse.slice(0,3).map((p,i)=>buttress(p[0],p[1],vertexNormal(i),choirB))]);

// Vensters, deuren en galmgaten als blinde nissen; het profiel (s, z boven het maaiveld) op het gevelvlak wordt aan de
// achterkant evenveel verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],G0+z+dz]);return hull(p)};
const cuts=[];
// Zijbeuken: spitsboogvensters van 1,7 m in elke travee (2,9-6,9 m); in de tweede travee van beide beuken en de doorgetrokken
// travee van de noordbeuk een deur van 1,2 m onder een korter venster (RCE 20268929/20268930, 20068221).
const aisleBays=[7.95,13.3,18.75];
for(const [u,door] of [[7.95,0],[13.3,1],[18.75,0],[23.8,1]]){cuts.push(niche([u,NA],N,pointed(1.7,door?3.5:2.9,6.9)));if(door)cuts.push(niche([u,NA],N,pointed(1.2,.15,2.7)))}
for(const u of aisleBays){const door=u===13.3;cuts.push(niche([u,SA],S,pointed(1.7,door?3.5:2.9,6.9)));if(door)cuts.push(niche([u,SA],S,pointed(1.2,.15,2.7)))}
// Westgevels van de beuken naast de toren: een spitsboogvenster (RCE 20068219, foto 2024); oostgevel van de zuidbeuk:
// rondboogvenster (RCE 20068222). Sacristie: een venster in de noordgevel.
cuts.push(niche([5.46,3.1],W,pointed(1.7,2.4,6.4)),niche([5.38,-10.0],W,pointed(1.7,2.4,6.4)),niche([SE0,-11.15],E,round(1.4,2.5,5.6)));
cuts.push(niche([28.7,NA],N,pointed(1.2,1.4,3.6)));
// Koor: hoge spitsboogvensters van 2,0 m (3,6-9,8 m) in beide helften van de rechte travee aan de zuidkant, de oostelijke
// boven een deur; in de drie zijden van de sluiting 1,8, 2,4 en 1,8 m breed (RCE 20068221, 20068222).
cuts.push(niche([23.85,CS],S,pointed(2.0,3.6,9.8)),niche([28.5,CS],S,pointed(2.0,4.5,9.8)),niche([28.5,CS],S,pointed(1.2,.15,2.7)));
for(let i=0;i<3;i++){const p=apse[i],q=apse[i+1];cuts.push(niche([(p[0]+q[0])/2,(p[1]+q[1])/2],facetNormal(p,q),pointed(i===1?2.4:1.8,3.6,9.8)))}
// Toren, westgevel: spitsboogdeur van 2,0 m tot 4,1 m met daarboven een venster (4,7-7,5 m) en een smal venster op 10,3 m.
cuts.push(niche([0,TV],W,pointed(2.0,.3,4.1),.45,.3),niche([0,TV],W,pointed(2.0,4.7,7.5)),niche([0,TV],W,pointed(.6,10.3,11.5)));
// Bovengeleding: op elke zijde een hoge spitsboognis van 2,6 m (15,6-23,4 m; oostzijde vanaf 19,5 m boven de nok) met
// twee diepere lancetten van 0,8 m als galmgaten (RCE 20068219, 20326699).
const tFaces=[[[TSET,TV],W,15.6],[[TU,-TW+TSET],S,15.6],[[TU,-TSET],N,15.6],[[TW-TSET,TV],E,19.5]];
for(const [[u,v],n,z0] of tFaces){const t=[-n[1],n[0]];cuts.push(niche([u,v],n,pointed(2.6,z0,23.4),.3));
  for(const s of [-.6,.6])cuts.push(niche([u+t[0]*s,v+t[1]*s],n,pointed(.8,z0+.4,22.4),.6))}

const solid=union([main,southAisle,northAisle,sacristy,dormer,tower,buttresses]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,9 m buiten de gevels (modelcoördinaten): voor de toren, langs de noordbeuk en de sacristie, langs de
// zuidbeuk en de zuidgevel van het koor tussen de steunberen, en voor de sluiting.
const gp=[[-.8,-1.5],[-.8,-5.2],[8,6.8],[13.3,6.8],[19,6.8],[24,6.8],[29,6.8],[8,-14.1],[13.3,-14.1],[19,-14.1],[24,-9.7],[28.5,-9.7],[34.6,-3.7]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Oude Mattheüs Eibergen',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1859100000790678'],
  description:'De Oude Mattheüs in Eibergen (Grotestraat 50): driebeukige pseudobasiliek onder één brede kap die boven de zijbeuken knikt, met topgevels naast de toren, koor met driezijdige sluiting en steile schilden, de noordbeuk één travee langs het koor doorgetrokken en een lagere sacristie, steunberen, spitsboogvensters en deuren als nissen, en de slanke toren met getraceerde nissen in de bovengeleding en een hoge achtkante naaldspits op een uitkragende vierkante voet; X langs de as naar het oosten, Y naar het noorden, oorsprong op de as midden in het schip op het maaiveld (NAP +23,95).',
  realWorld:{groundNapM:G0,ridgeNapM:RZ,naveChoirEavesSouthNapM:naveGoot,apseEavesNapM:ZA,southAisleEavesNapM:aisleSGoot,northAisleEavesNapM:aisleNGoot,sacristyEavesNapM:sacGoot,roofPitchDeg:{nave:56,aisles:41,apse:66},towerLowerStageNapM:T1,towerEavesNapM:T2,spireOctagonNapM:TO,spireTopNapM:TT,towerM:[TW,TW],churchLengthM:33.9,churchWidthM:19.3,naveBuilt:'circa 1500',choirBuilt:'midden 15e eeuw',towerBuilt:'14e eeuw, circa 1500 verhoogd',restored:'1952-1953'},
  sources:['https://nl.wikipedia.org/wiki/Oude_Matthe%C3%BCskerk','https://www.reliwiki.nl/index.php/Eibergen,_Grotestraat_50_-_De_Oude_Matthe%C3%BCs','https://monumentenregister.cultureelerfgoed.nl/monumenten/14606','https://monumentenregister.cultureelerfgoed.nl/monumenten/14607','https://commons.wikimedia.org/wiki/Category:Oude_Mattheuskerk,_Eibergen','https://commons.wikimedia.org/wiki/File:Uitwendig_-_Eibergen_-_20068219_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Uitwendig_-_Eibergen_-_20068220_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Uitwendig_-_Eibergen_-_20068221_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Uitwendig_-_Eibergen_-_20068222_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_NOORDGEVEL_-_Eibergen_-_20268929_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Zicht_vanuit_het_westen_-_Eibergen_-_20326699_-_RCE.jpg','https://www.openstreetmap.org/way/269451783','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1859100000790678','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
