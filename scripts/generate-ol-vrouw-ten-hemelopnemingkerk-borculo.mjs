import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// O.L. Vrouw ten Hemelopnemingkerk in Borculo (gemeente Berkelland), Steenstraat 26: rooms-katholieke kerk van A. Tepe
// (1882-1883, gemeentelijk monument), "eenvoudige, driebeukige neogotische pseudobasiliek met westtoren" (Reliwiki). De
// smalle zijbeuken liggen onder lessenaarsdaken die in een knik op het steile zadeldak van het schip aansluiten; het schip
// loopt zonder sprong door in het koor met een driezijdige sluiting. Aan de zuidkant van het koor een lage aanbouw onder
// een schilddak, aan de westkant de toren met hoeksteunberen, een achtkante traptoren en de ingesnoerde naaldspits (de spits
// van 1883 woei in 1925 af en werd hersteld). Zuidelijk ervan de pastorie met een gang naar de zuidbeuk; die staat in
// hetzelfde BAG-pand (1859100000797247) en is dus meegemodelleerd. Het KJ-gebouw ten westen is een eigen pand en blijft PDOK.
// Gebouwstelsel: u langs de nok van toren naar koor (17,9 graden boven oost in RD: de normaal van beide dakvlakken van het
// schip in de 3D BAG en de nok in het AHN), v 90 graden linksom (noordnoordwest); (u, v) = (0, 0) op RD 232640,0 / 458860,0.
// De oorsprong van het model ligt op (u, v) = (5,0, 3,85) in het schip. Alle hoogtes in NAP; het maaiveld rond de kerk ligt
// op NAP +16,3 tot 16,9 (AHN dtm_05m; de tuin ten zuiden van de pastorie op 15,85), het model staat op NAP +16,6.
const slug='ol-vrouw-ten-hemelopnemingkerk-borculo',deg=17.9,rad=deg*Math.PI/180,G0=16.6,B=G0-1.05,U0=5.0,V0=3.85;
const C0=[232640.0,458860.0],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top)=>trim(prism(poly,B,top),planes);
// Dakvlak dat op de lijn door p0 de hoogte z0 heeft en met helling k stijgt tegen de buitennormaal n in.
const edgePlane=(p0,n,k,z0)=>{const l=Math.hypot(n[0],n[1]),a=n[0]/l,b=n[1]/l;return [-k*a,-k*b,z0+k*(a*p0[0]+b*p0[1])]};
// Regelmatige achthoek met apothema a rond (cu, cv) op hoogte z, zijden evenwijdig aan de u- en v-as.
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(t),cv+r*Math.sin(t),z]});
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];

// Schip en koor (AHN, dwarsprofiel over u = -3 tot 12): zadeldak met helling 1,58 (57,7 graden; 3D BAG 56,3 en 56,9) en de
// nok op v = 3,85 en NAP +30,55, recht over u = -4,5 tot 16,6. Het dak knikt op v = 0,55 en 7,15 (NAP +25,34) naar de
// lessenaarsdaken van de zijbeuken; daar staan ook de koormuren. Koor met driezijdige sluiting (BAG): rechte muren tot
// u = 18,0, voorvlak op u = 19,9 van v = 2,45 tot 5,25; de schilden hebben dezelfde helling als het schip en dezelfde
// goot, zodat de nok op u = 16,58 eindigt (AHN 16,6-16,7).
const RV=3.85,RZ=30.55,K=1.58,KH=3.3,KZ=RZ-K*KH,NV0=RV-KH,NV1=RV+KH,TE=-4.55,CS=18.0,CA=19.9,CF=1.4;
const roofZ=v=>RZ-K*Math.abs(v-RV);
const nave=roofed([[TE,NV0],[CS,NV0],[CA,RV-CF],[CA,RV+CF],[CS,NV1],[TE,NV1]],[[0,K,RZ-K*RV],[0,-K,RZ+K*RV],
  edgePlane([CA,RV],E,K,KZ),edgePlane([CS,NV0],[CA-CS,-(RV-CF-NV0)],K,KZ),edgePlane([CS,NV1],[CA-CS,NV1-(RV+CF)],K,KZ)],RZ+1);
// Zijbeuken (BAG: zuidmuur v = -2,35 van u = -6,7 tot 13,6; noordmuur v = 10,0 van u = -4,85 tot 14,2; steunberen op
// 4,6 m): lessenaarsdak van 0,63 (32 graden; 3D BAG 30,7 en 31,3) vanaf de knik, goten op NAP +23,5 (AHN 23,2-23,7). Het
// westeinde van de zuidbeuk naast de toren heeft een schild van 37 graden vanaf NAP +21,7 (3D BAG).
const KA=.63,SW=-2.35,NW=10.0;
const southAisle=roofed([[-6.7,SW],[13.6,SW],[13.6,RV],[TE,RV],[TE,1.05],[-6.7,1.05]],[[0,KA,KZ-KA*NV0],edgePlane([-6.7,0],W,.75,21.7)],KZ+3);
const northAisle=roofed(rect(-5.2,6.65,14.2,NW),[[0,-KA,KZ+KA*NV1]],KZ+3);
const aisleEave=+(KZ-KA*(NW-NV1)).toFixed(2);
// Aanbouw tegen de zuidkant van het koor (BAG u = 13,6 tot 18,3, v = -3,45 tot 0,55): schilddak van 0,95 (43 graden; 3D BAG
// 41-44) met de goot op NAP +21,8 en de top op +23,7 (3D BAG 21,5-21,98 en 23,88; AHN 23,5-23,7).
const XU0=13.6,XU1=18.3,XV0=-3.45,XV1=NV0,XZ=21.8,XK=.95;
const annex=roofed(rect(XU0,XV0,XU1,XV1+.3),[edgePlane([XU0,0],W,XK,XZ),edgePlane([XU1,0],E,XK,XZ),edgePlane([0,XV0],S,XK,XZ),edgePlane([0,XV1],N,XK,XZ)],XZ+3);

// Toren (BAG: voorgevel u = -10,1 van v = 1,05 tot 6,65; AHN boven 18 m: u -10,3..-4,8, v 1,5..6,7): 5,55 bij 5,6 m tot de
// goot op NAP +35,45 (AHN 35,3-35,7). Ingesnoerde naaldspits (AHN-omhullende: 3,0 m breed op +38,8, 2,2 op +41,8, 1,4 op
// +43,8, 0,9 op +45,8, top 50,6): een steile vierkante voet van de goot tot +38,6, waar hij overgaat in een achtzijdige
// naald met apothema 1,5 tot NAP +50,6 (zonder het kruis).
const TU0=-10.1,TV0=1.05,TV1=6.65,TU=(TU0+TE)/2,TV=(TV0+TV1)/2,TG=35.45,TS=38.6,TT=50.6,TA=1.5;
const tower=union([
  prism(rect(TU0,TV0,TE,TV1),B,TG),
  hull([...rect(TU0,TV0,TE,TV1).map(([u,v])=>[u,v,TG-.01]),...oct(TU,TV,TA,TS)]),
  hull([...oct(TU,TV,TA,TS-.01),[TU,TV,TT]])]);
// Achtkante traptoren in de hoek van toren en noordbeuk (BAG: middelpunt u = -6,2, v = 7,5, straal 1,2): muren tot
// NAP +28,0 en een achtzijdig dakje tot +29,8 (AHN 28,7-29,8; foto vanuit het westen: tot net boven de fries).
// De hoek tussen traptoren, toren en noordbeuk is tot de beukgoot dicht (anders een open schacht).
const stair=union([hull([...oct(-6.2,7.5,1.1,B),...oct(-6.2,7.5,1.1,28.0)]),hull([...oct(-6.2,7.5,1.1,27.99),[-6.2,7.5,29.8]]),
  prism(rect(-5.9,6.6,-5.0,7.4),B,25.5)]);
// Gang tussen pastorie en zuidbeuk (BAG u = -8,5 tot 0,7, v = -3,95 tot -2,3), plat op NAP +20,6 (AHN).
const corridor=prism(rect(-8.5,-3.95,.7,SW+.05),B,20.6);

// Pastorie (BAG u = -16,1 tot 0, v = -14,0 tot -3,9; erker u = -5,08 tot 0, v = -17,77 tot -14; westaanbouw u = -17,74 tot
// -16,1, v = -14,06 tot -8,2): zadeldak van 1,30 (52 graden; 3D BAG 51,5) met de nok op v = -9,1 en NAP +28,15, beide
// kopgevels met een wolfseind van 45 graden (3D BAG 45,2 en 46,2): west vanaf NAP +25,35 op de gevel, oost vanaf +26,05
// (AHN: nok van u = -13,3 tot -2,1). Erker en westaanbouw plat op NAP +20,8 en +20,4 (AHN). Twee schoorstenen op de nok
// (AHN 28,9 en 28,55; foto vanuit het zuidoosten).
const PV=-9.1,PZ=28.15,PK=1.30,PU0=-16.1,PU1=0,PS=-14.0,PN=-3.9;
const pastorie=roofed(rect(PU0,PS,PU1,PN),[[0,PK,PZ-PK*PV],[0,-PK,PZ+PK*PV],edgePlane([PU0,0],W,1.0,25.35),edgePlane([PU1,0],E,1.0,26.05)],PZ+1);
const bay=prism(rect(-5.08,-17.77,PU1,PS+.05),B,20.8);
const westWing=prism(rect(-17.74,-14.06,PU0+.05,-8.2),B,20.4);
const chimneys=union([prism(rect(-12.25,-10.45,-11.35,-9.55),PZ-1.5,29.0),prism(rect(-5.45,-9.85,-4.55,-8.95),PZ-1.5,28.75)]);

// Dakkapellen (AHN-residuen van 1,0-1,2 m boven het schipdak op u = 6,9, v = 1,2-1,8 en 5,9-6,4; foto vanuit het zuiden):
// een per dakvlak, 1,1 m breed, voorkant 1,0 m boven het dak, zadeldakje van 45 graden haaks op de goot. Op het
// noordoostschild van de koorsluiting een smalle dakkapel met spits dakje (foto vanuit het oosten).
const dormer=(cu,cv,n,w,hf,len=2.4)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],zf=roofZ(cv),p=[];
  for(const d of [.0,-len])for(const [s,z] of [[-w/2,zf-2],[w/2,zf-2],[w/2,zf+hf],[0,zf+hf+w/2],[-w/2,zf+hf]])p.push([cu+t[0]*s+a[0]*d,cv+t[1]*s+a[1]*d,z]);return hull(p)};
const dormers=union([dormer(6.9,1.3,S,1.1,1.0),dormer(6.9,6.4,N,1.1,1.0)]);
const apseZ=(u,v)=>Math.min(roofZ(v),KZ+K*(CA-u));
const apseDormer=(()=>{const n=[CA-CS,NV1-(RV+CF)],l=Math.hypot(...n),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]];
  const c=[(CS+CA)/2-a[0]*.7,(NV1+RV+CF)/2-a[1]*.7],zf=KZ+.75,w=1.0,p=[];
  for(const d of [0,-2.0])for(const [s,z] of [[-w/2,zf-1.5],[w/2,zf-1.5],[w/2,zf+1.4],[-w/2,zf+1.4]])p.push([c[0]+t[0]*s+a[0]*d,c[1]+t[1]*s+a[1]*d,z]);
  return union([hull(p),hull([...[[-w/2,-w/2],[w/2,-w/2],[w/2,w/2-.0],[-w/2,w/2]].map(([s,d])=>[c[0]+t[0]*s+a[0]*(d-.5),c[1]+t[1]*s+a[1]*(d-.5),zf+1.39]),[c[0]-a[0]*.5,c[1]-a[1]*.5,zf+2.6]])])})();

// Steunberen (BAG: 0,45-0,65 m diep, 0,5 m breed; hier 0,9 m breed en 0,6 m diep): aan de zijbeuken op de traveegrenzen
// u = 0, 4,6 en 9,15 tot NAP +22,4 met een afzaat; schuine hoekbeer op de noordwesthoek van de noordbeuk; op de hoeken van
// de koorsluiting tot +24,0 (foto vanuit het oosten); op de westhoeken van de toren twee haakse beren per hoek die tot onder
// de goot verjongen (foto vanuit het westen).
const buttress=(u,v,n,w=.9,d0=.6,d1=.35,zs=19.5,zt=22.4)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [o,z] of [[-.3,B],[d0,B],[d0,zs],[d1,zt-d1],[-.3,zt+.3]])p.push([u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,z]);return hull(p)};
const buttresses=union([
  ...[4.6,9.15].map(u=>buttress(u,SW,S)),...[0,4.6,9.15].map(u=>buttress(u,NW,N)),buttress(-5.2,NW,[-1,1],1.0,.7,.4),
  buttress(CS,NV0,[1,-1],.8,.7,.4,21.5,24.0),buttress(CA,RV-CF,[1,-.41],.8,.7,.4,21.5,24.0),buttress(CA,RV+CF,[1,.41],.8,.7,.4,21.5,24.0),buttress(CS,NV1,[1,1],.8,.7,.4,21.5,24.0),
  buttress(TU0,TV0+.45,W,.9,.6,.3,27.5,34.6),buttress(TU0+.45,TV0,S,.9,.6,.3,27.5,34.6),
  buttress(TU0,TV1-.45,W,.9,.6,.3,27.5,34.6),buttress(TU0+.45,TV1,N,.9,.6,.3,27.5,34.6)]);

// Vensters, galmgaten en deuren als blinde nissen van 0,35 m. Het profiel (s, z) op het gevelvlak wordt aan de achterkant
// evenveel verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
// c = [u, v] op het gevelvlak, n = buitenwaartse normaal.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const rectP=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const niche=([u,v],n,prof,depth=.35)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[.1,.1],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
const g=h=>G0+h,cuts=[];
// Zijbeuken: per travee een spitsboogvenster van 1,2 m (foto vanuit het zuiden: vier traveeën); boven de gang een kleiner.
for(const u of [2.3,6.9,11.4])cuts.push(niche([u,SW],S,pointed(1.2,g(2.2),g(6.0))));
cuts.push(niche([-2.3,SW],S,pointed(1.0,g(4.6),g(6.4))));
for(const u of [-2.3,2.3,6.9,11.6])cuts.push(niche([u,NW],N,pointed(1.2,g(2.2),g(6.0))));
// Koor: een groot venster in elk vlak van de sluiting en in de vrije noordmuur (foto vanuit het oosten: tot vlak onder de goot).
cuts.push(niche([CA,RV],E,pointed(1.6,g(2.6),g(8.0))),niche([(CS+CA)/2,(NV0+RV-CF)/2],[CA-CS,-(RV-CF-NV0)],pointed(1.5,g(2.6),g(8.0))),
  niche([(CS+CA)/2,(NV1+RV+CF)/2],[CA-CS,NV1-(RV+CF)],pointed(1.5,g(2.6),g(8.0))),niche([16.1,NV1],N,pointed(1.4,g(3.0),g(8.0))));
// Aanbouw: twee vensters in de zuidgevel en twee in de oostgevel (foto's vanuit het zuiden en oosten).
for(const u of [14.95,16.95])cuts.push(niche([u,XV0],S,pointed(1.0,g(1.6),g(4.4))));
for(const v of [-2.45,-.45])cuts.push(niche([XU1,v],E,pointed(1.0,g(1.6),g(4.4))));
// Toren: deur met spitse boog en het grote venster in de voorgevel, daarboven op de voorgevel en de zuidgevel drie
// spitsboognissen en in de klokkenverdieping drie op alle vier zijden (foto vanuit het westen: vier bogen per geleding, de
// middelste twee vensters of galmgaten; tussen de hoeksteunberen passen er op 1:1000 drie van 0,9 m). De noordgevel van de
// tweede geleding zit achter de traptoren.
cuts.push(niche([TU0,TV],W,pointed(1.8,g(-.1),g(3.6)),.6),niche([TU0,TV],W,pointed(2.4,g(4.6),g(9.6))));
for(const s of [-1.3,0,1.3]){
  cuts.push(niche([TU0,TV+s],W,pointed(.9,g(11.6),g(14.2))),niche([TU+s,TV0],S,pointed(.9,g(11.6),g(14.2))));
  cuts.push(niche([TU0,TV+s],W,pointed(.9,g(15.2),g(18.5))),niche([TE,TV+s],E,pointed(.9,g(15.2),g(18.5))),niche([TU+s,TV0],S,pointed(.9,g(15.2),g(18.5))),niche([TU+s,TV1],N,pointed(.9,g(15.2),g(18.5))));}
// Pastorie: twee vensterassen in de oostgevel (foto vanuit het zuidoosten), drie in de zuidgevel naast de erker (geschat),
// deur en vensters in de erker.
for(const v of [-11.1,-7.1])cuts.push(niche([PU1,v],E,rectP(1.1,g(.9),g(3.0))),niche([PU1,v],E,rectP(1.1,g(3.8),g(5.6))));
for(const u of [-14.0,-10.9,-7.8])cuts.push(niche([u,PS],S,rectP(1.1,g(.2),g(2.6))),niche([u,PS],S,rectP(1.1,g(3.4),g(5.0))));
cuts.push(niche([-2.5,-17.77],S,rectP(1.6,g(.4),g(2.8))),niche([PU1,-15.9],E,rectP(1.0,g(0),g(2.6))));
cuts.push(niche([.7,-3.1],E,rectP(1.0,g(0),g(2.6))));

const solid=union([nave,southAisle,northAisle,annex,tower,stair,corridor,pastorie,bay,westWing,chimneys,dormers,apseDormer,buttresses])
  .subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,9 m buiten de gevels (modelcoördinaten): langs de noordbeuk, achter het koor, langs de zuidbeuk en de
// aanbouw (de lagere tuin ten zuiden van de pastorie, NAP 15,85, blijft buiten), voor de toren en ten westen van de pastorie.
const gp=[[-3.0,10.8],[4.0,10.8],[12.0,10.8],[15.6,7.9],[20.7,RV],[.9,-6.0],[-10.9,0],[-8.0,8.6],[-17.0,-6.0],[-6.0,10.8]].map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'O.L. Vrouw ten Hemelopnemingkerk Borculo',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1859100000797247'],
  description:'O.L. Vrouw ten Hemelopnemingkerk (1882-1883, A. Tepe) in Borculo, Steenstraat 26: neogotische pseudobasiliek met smalle zijbeuken onder lessenaarsdaken die in een knik op het steile zadeldak van het schip aansluiten, dakkapellen, steunberen en spitsboogvensters als nissen, het koor met driezijdige sluiting en een dakkapel op het schild, een lage aanbouw met schilddak aan de zuidkant van het koor, de westtoren met hoeksteunberen, achtkante traptoren en ingesnoerde naaldspits, en de pastorie met wolfsdak, erker en gang naar de kerk (zelfde BAG-pand); X langs de nok van de toren naar het koor (oostnoordoost), Y naar het noordnoordwesten, oorsprong in het schip op het maaiveld (NAP +16,6).',
  realWorld:{groundNapM:G0,naveRidgeNapM:RZ,naveRoofPitchDeg:57.7,naveKneeNapM:+KZ.toFixed(2),aisleEavesNapM:aisleEave,aisleRoofPitchDeg:32.2,annexEavesNapM:XZ,annexTopNapM:23.7,towerEavesNapM:TG,spireSetNapM:TS,spireTopNapM:TT,stairTurretTopNapM:29.8,pastorieRidgeNapM:PZ,churchM:[+(CA-TU0).toFixed(2),+(NW-SW).toFixed(2)],built:'1882-1883',architect:'A. Tepe'},
  sources:['https://reliwiki.nl/index.php/Borculo,_Steenstraat_26_-_O.L._Vrouw_ten_Hemelopneming','https://nl.wikipedia.org/wiki/Onze_Lieve_Vrouw_Tenhemelopnemingkerk_(Borculo)','https://commons.wikimedia.org/wiki/File:Borculo,_de_Onze_Lieve_Vrouw_Tenhemelopnemingkerk_GM1859wikinr162_foto3_2015-08-22_17.33.jpg','https://www.openstreetmap.org/way/262525308','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1859100000797247','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
