import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Oude Kerk in Ede, Kerkplein: laatgotische kruiskerk (Hervormde Gemeente Ede), rijksmonument 14452. Na de brand van 1420/1421 in de
// 15e en vroege 16e eeuw gebouwd, in 1635 na een blikseminslag in de toren hersteld, in 1963-1967 gerestaureerd met een nieuwe
// noordelijke zijbeuk en het herstelde dakruitertje op de kruising (Rijksmonumentenregister, Wikipedia). BAG-pand 0228100000030468
// (bouwjaar 1490). Westtoren van drie geledingen met tufsteen bekleed, bekroond met een boogfries, spitsboognissen en een borstwering,
// daarbinnen een leien spits; een basilicaal schip met lessenaarsdaken over de zijbeuken; dwarsschip en koor hoger dan het schip,
// het dwarsschip met afgewolfde kopgevels, de kruising onder het zadeldak van het koor met een trapgevel boven het schip, een diep
// koor met een 5/8-sluiting, steunberen, een sacristie aan de zuidkant van het koor en een traptoren tegen de oostmuur van het
// noordertransept (AHN, 3D BAG, BAG, PDOK-luchtfoto, Commons-foto's 1970-2014).
// Gebouwstelsel: u langs de nok van schip en koor naar het oosten (15,0 graden onder oost in RD: BAG-gevels van schip en dwarsschip
// 14,9-15,1 graden, nokken in de 3D BAG 14,6-15,1 graden), v 90 graden linksom (naar het noordnoordoosten); (u, v) = (0, 0) op RD
// 174479,58 / 450895,67, de zuidwesthoek van de toren. De oorsprong van het model ligt op (u, v) = (27, 5) in het schip, op het
// maaiveld. Alle hoogtes in NAP; het maaiveld ligt aan de westkant op NAP +22,05, langs de zijbeuken op +22,4 tot 22,6 en rond
// dwarsschip en koor op +22,7 tot 22,8 (AHN dtm_05m, 3D BAG +22,04); het model staat op NAP +22,4.
const slug='oude-kerk-ede',deg=-15.0,rad=deg*Math.PI/180,G0=22.4,B=G0-1.2,U0=27,V0=5;
const C0=[174479.58,450895.67],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top)=>trim(prism(poly,B,top),planes);
// Dakvlak dat op de lijn door p0 de hoogte z0 heeft en met helling k stijgt tegen de buitennormaal n in.
const edgePlane=(p0,n,k,z0)=>{const l=Math.hypot(n[0],n[1]),a=n[0]/l,b=n[1]/l;return [-k*a,-k*b,z0+k*(a*p0[0]+b*p0[1])]};
const facetNormal=(p,q)=>[q[1]-p[1],-(q[0]-p[0])];
// Zadeldak met nok langs u op v = rv, hoogte rz en helling k; en langs v op u = ru.
const ridgeU=(rv,rz,k)=>[[0,k,rz-k*rv],[0,-k,rz+k*rv]];
const ridgeV=(ru,rz,k)=>[[k,0,rz-k*ru],[-k,0,rz+k*ru]];
// Regelmatige achthoek (apothema a) en vierkant (halve zijde h) als punten op hoogte z.
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(t),cv+r*Math.sin(t),z]});
const sq=(cu,cv,h,z)=>[[cu-h,cv-h,z],[cu+h,cv-h,z],[cu+h,cv+h,z],[cu-h,cv+h,z]];
const oct2=(cu,cv,a)=>oct(cu,cv,a,0).map(([x,y])=>[x,y]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
// Rechthoek van inzet d in een rechthoek [u0, v0, u1, v1] als punten op hoogte z.
const inset=([u0,v0,u1,v1],d,z)=>rect(u0+d,v0+d,u1-d,v1-d).map(([u,v])=>[u,v,z]);

// Westtoren (BAG: u = 0 tot 9,9, v = 0 tot 10,05; AHN): drie geledingen met een versnijding van 45 graden, de onderste tot NAP +32,6,
// de middelste tot +41,6, de bovenste tot +50,0; daarboven op een uitkraging van 45 graden het baksteenwerk met boogfries en de
// borstwering tot NAP +54,85 (3D BAG 54,76-54,81, AHN 54-55), daarbinnen een omgang op +53,6 (3D BAG 53,55). Leien spits met een
// vierkante, uitlopende voet die in een achtkant overgaat, top op NAP +70,0 (AHN 69,6 op u = 5,2, v = 4,6; het kruis en de haan zijn
// te dun om te printen).
const TR=[0,0,9.9,10.05],TU=4.95,TV=5.03;
const tower=union([
  prism(rect(0,0,9.9,10.05),B,32.6),hull([...inset(TR,0,32.59),...inset(TR,.25,32.85)]),
  prism(rect(.25,.25,9.65,9.8),32.84,41.6),hull([...inset(TR,.25,41.59),...inset(TR,.45,41.8)]),
  prism(rect(.45,.45,9.45,9.6),41.79,50.0),hull([...inset(TR,.45,49.99),...inset(TR,.15,50.3)]),
  prism(rect(.15,.15,9.75,9.9),50.29,54.85).subtract(prism(rect(1.05,1.05,8.85,9.0),53.6,56)),
  hull([...sq(TU,TV,3.4,53.5),...oct(TU,TV,2.55,55.6)]),hull([...oct(TU,TV,2.55,55.59),[TU,TV,70.0]])]);

// Schip (BAG: van de toren op u = 9,9 tot de kruising op u = 29,5, muren v = 0 en 10; 3D BAG: dakvlakken van 47-48 graden, nok op
// NAP +39,3; AHN 39,1-39,3 op v = 5,0): zadeldak met de nok op v = 5,0, helling 1,07, goten daardoor op NAP +33,85.
const nave=roofed(rect(9.85,0,29.6,10),ridgeU(5.0,39.2,1.07),40);
// Zijbeuken (BAG: zuidgevel v = -4,85, noordgevel v = 14,65): lessenaarsdaken van 28 graden (3D BAG 27,1-27,9) van NAP +32,65 tegen
// het schip tot de goot op +30,1; daarboven blijft 1,2 m lichtbeukmuur zichtbaar (AHN, foto vanuit het noorden).
const aisles=union([roofed(rect(9.85,-4.85,29.6,.05),[[0,.53,32.65]],33),roofed(rect(9.85,9.95,29.6,14.65),[[0,-.53,32.65+.53*10]],33)]);

// Dwarsschip (BAG: muren u = 29,5 en 39,05, kopgevels v = -9,16 en 19,05; 3D BAG: dakvlakken van 57-59 graden, nok op NAP +44,05;
// AHN 43,6-44,0 op u = 34,3): zadeldak met de nok op u = 34,28, helling 1,55, goten op NAP +36,65 en schilden met dezelfde helling
// boven beide kopgevels (AHN: schildvoet op v = -4,5 en 14,3; foto's vanuit het noorden, oosten en zuiden).
const XU0=29.5,XU1=39.05,XR=34.28,RZ=44.05,K=1.55,XV0=-9.16,XV1=19.05,XE=+(RZ-K*(XR-XU0)).toFixed(2);
const transept=roofed(rect(XU0,XV0,XU1,XV1),[...ridgeV(XR,RZ,K),[0,K,XE+K*-XV0],[0,-K,XE+K*XV1]],RZ+1);
// Kruising en koor (BAG: muren v = 0 en 9,7, 5/8-sluiting met het kopvlak op u = 53,23; 3D BAG: dakvlakken van 57 graden, nok op
// NAP +44,05 van u = 29,5 tot 49,5, sluiting met schilden van 63,6 graden): één zadeldak met de nok op v = 4,85, goten op +36,53; de
// kruising ligt onder hetzelfde dak, dat aan de westkant boven het schip met een trapgevel eindigt (AHN: nok 44,0 vanaf u = 30,0).
const CV=4.85,CE=+(RZ-K*CV).toFixed(2),AK=2.02;
const apse=[[29.5,0],[50.6,0],[53.23,2.63],[53.23,7.07],[50.6,9.7],[29.5,9.7]];
const choir=roofed(apse,[...ridgeU(CV,RZ,K),...[1,2,3].map(i=>edgePlane(apse[i],facetNormal(apse[i],apse[i+1]),AK,CE))],RZ+1);
// Trapgevel boven het schip in het vlak van de westmuur van het dwarsschip (foto's vanuit het zuidwesten en noorden): treden van
// 0,97 m die 0,5 m boven het dakvlak uitsteken, een schoorsteen van 1,0 m op de top tot NAP +45,9.
const stepped=[];
for(let i=0;i<5;i++){const d0=i*.97,d1=d0+.97,z=RZ-K*d0+.5;stepped.push(prism(rect(29.05,CV-d1,29.95,CV+d1),B,z));}
stepped.push(prism(rect(29.0,CV-.5,30.0,CV+.5),40,45.9));
const crossingGable=union(stepped);

// Sacristie ten zuiden van het koor (BAG: u = 39,05 tot 42,7, v = -5,9 tot 0): lessenaarsdak van 44 graden van NAP +32,2 tegen het
// dwarsschip tot +28,65 aan de oostgevel (3D BAG 28,35-32,31, AHN 32,6 tot 29,1).
const sacristy=roofed(rect(38.9,-5.9,42.7,.05),[[-.97,0,32.2+.97*39.05]],33);
// Traptoren tegen de oostmuur van het noordertransept (BAG: halve achthoek tot u = 41,26, v = 12,44 tot 15,47; foto): achtkant met
// apothema 1,5, goot op NAP +36,2 en een achtkant dakje tot +38,5 (3D BAG 38,47).
const stairTurret=union([prism(oct2(39.75,13.95,1.5),B,36.2),hull([...oct(39.75,13.95,1.5,36.19),[39.75,13.95,38.5]])]);

// Dakruiter op de kruising (foto's; AHN tot NAP +50,5 op u = 34,0, v = 5,0): vierkante voet van 2,0 m op de nok tot +45,0, een
// achtkante lantaarn tot +47,2 (in werkelijkheid open, hier dicht), een kraag van 45 graden en een achtkante naald tot +50,6.
const ridgeTurret=union([prism(rect(XR-1,CV-1,XR+1,CV+1),41.5,45.0),hull([...sq(XR,CV,1,44.99),...oct(XR,CV,.85,45.2)]),
  prism(oct2(XR,CV,.85),45.1,47.2),hull([...oct(XR,CV,.85,47.19),...oct(XR,CV,1.05,47.4)]),hull([...oct(XR,CV,1.05,47.39),[XR,CV,50.6]])]);

// Steunberen (BAG en foto's) 0,9-1,0 m breed met een schuine kap onder de goot: langs de zijbeuken tot NAP +29,6, langs dwarsschip
// en koor tot +35,6, diagonaal op de hoeken van het dwarsschip, de koorsluiting en de sacristie.
const buttress=(u,v,n,w=.95,d0=1.35,d1=.45,zs=28.0,zt=29.6)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [o,z] of [[-.3,B],[d0,B],[d0,zs],[d1,zt-d1],[-.3,zt+.3]])p.push([u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,z]);return hull(p)};
const hi={w:1.0,d0:1.4,d1:.45,zs:33.4,zt:35.6};
const bH=(u,v,n,o={})=>{const q={...hi,...o};return buttress(u,v,n,q.w,q.d0,q.d1,q.zs,q.zt)};
const bisect=(a,b)=>{const la=Math.hypot(...a),lb=Math.hypot(...b);return [a[0]/la+b[0]/lb,a[1]/la+b[1]/lb]};
const buttresses=union([
  ...[10.8,15.47,20.17,24.75].map(u=>buttress(u,-4.85,S)),...[10.77,15.35,20.02,24.72].map(u=>buttress(u,14.65,N)),
  buttress(9.9,-4.35,W,.95,.9,.4),buttress(9.9,14.1,W,.95,1.0,.4),
  bH(XU0,XV0,[-1,-1]),bH(XU1,XV0,[1,-1]),bH(XU0,XV1,[-1,1]),bH(XU1,XV1,[1,1]),bH(34.33,XV0,S),bH(34.14,XV1,N),
  bH(46.5,0,S,{d0:1.55}),bH(42.33,9.7,N,{d0:1.35}),bH(46.43,9.7,N,{d0:1.35}),
  ...[1,2,3,4].map(i=>{const p=apse[i],nPrev=facetNormal(apse[i-1],p),nNext=facetNormal(p,apse[i+1]);return bH(p[0],p[1],bisect(nPrev,nNext))}),
  buttress(42.7,-5.9,[1,-1],.9,.9,.4,26.0,27.6)]);

// Vensters en deuren als blinde nissen van 0,35 m. Het profiel (s, z) op het gevelvlak wordt aan de achterkant evenveel verlaagd
// als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const niche=([u,v],n,prof,depth=.35)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[.1,.1],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
const cuts=[];
// Toren (foto's vanuit het zuidwesten en zuiden): onderste geleding met een groot venster en de deur in de westgevel en twee
// vensters in de zij-gevels; middelste en bovenste geleding twee slanke spitsboognissen per zijde (galmgaten boven); onder de
// borstwering een rij van vijf spitsboognisjes per zijde als boogfries.
cuts.push(niche([0,TV],W,pointed(2.2,25.2,31.6)),niche([0,TV],W,pointed(1.6,G0,25.0),.5));
for(const s of [-2.3,2.3])cuts.push(niche([TU+s,0],S,pointed(1.5,25.0,31.4)),niche([TU+s,10.05],N,pointed(1.5,25.0,31.4)));
for(const s of [-2.2,2.2]){
  cuts.push(niche([.25,TV+s],W,pointed(1.4,34.0,40.8)),niche([TU+s,.25],S,pointed(1.4,34.0,40.8)),niche([TU+s,9.8],N,pointed(1.4,34.0,40.8)));
  cuts.push(niche([.45,TV+s],W,pointed(1.4,42.6,49.3)),niche([TU+s,.45],S,pointed(1.4,42.6,49.3)),niche([TU+s,9.6],N,pointed(1.4,42.6,49.3)),niche([9.45,TV+s],E,pointed(1.4,42.6,49.3)));}
for(const s of [-3.6,-1.8,0,1.8,3.6])cuts.push(niche([.15,TV+s],W,pointed(.9,51.0,53.2),.3),niche([TU+s,.15],S,pointed(.9,51.0,53.2),.3),
  niche([TU+s,9.9],N,pointed(.9,51.0,53.2),.3),niche([9.75,TV+s],E,pointed(.9,51.0,53.2),.3));
// Zijbeuken: een spitsboogvenster per travee tussen de steunberen, een deur in de tweede travee van de noordbeuk en de derde van de
// zuidbeuk (foto's vanuit het noorden en zuidwesten).
for(const u of [13.1,17.8,22.5,27.35])cuts.push(niche([u,-4.85],S,pointed(1.6,25.4,29.0)),niche([u,14.65],N,pointed(1.6,25.8,29.2)));
cuts.push(niche([17.8,14.65],N,pointed(1.3,G0,24.9)),niche([22.5,-4.85],S,pointed(1.3,G0,24.6)));
// Dwarsschip: twee vensters in elke kopgevel naast de middelste steunbeer, een venster in de oost- en westwand van elke arm boven de
// aanbouwen en zijbeuken.
for(const u of [31.9,36.7])cuts.push(niche([u,XV0],S,pointed(2.0,26.5,35.0)),niche([u,XV1],N,pointed(2.0,26.5,35.0)));
cuts.push(niche([XU1,17.2],E,pointed(1.8,27.0,35.0)),niche([XU1,-7.5],E,pointed(1.4,27.0,35.0)),
  niche([XU0,17.0],W,pointed(1.6,30.6,35.2)),niche([XU0,-7.0],W,pointed(1.6,30.4,35.2)));
// Koor: hoge vensters in de traveeën tussen de steunberen en in elk vlak van de sluiting.
cuts.push(niche([44.45,0],S,pointed(1.8,27.0,34.8)),niche([48.7,0],S,pointed(1.8,27.0,34.8)),
  niche([40.6,9.7],N,pointed(1.6,27.0,34.8)),niche([44.4,9.7],N,pointed(1.8,27.0,34.8)),niche([48.5,9.7],N,pointed(1.8,27.0,34.8)));
for(const i of [1,2,3]){const p=apse[i],q=apse[i+1];cuts.push(niche([(p[0]+q[0])/2,(p[1]+q[1])/2],facetNormal(p,q),pointed(i===2?2.2:1.7,27.0,34.8)))}
// Sacristie: een venster in de zuid- en oostgevel.
cuts.push(niche([40.9,-5.9],S,pointed(1.0,24.0,26.6)),niche([42.7,-3.0],E,pointed(1.0,24.0,26.6)));

const solid=union([tower,nave,aisles,transept,choir,crossingGable,sacristy,stairTurret,ridgeTurret,buttresses])
  .subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8-0,9 m buiten de gevels (modelcoördinaten): naast de toren, langs beide zijbeuken tussen de steunberen, voor de
// kopgevels van het dwarsschip, langs het koor en voor de koorsluiting. Niet voor de westgevel van de toren, waar het plein 0,35 m
// lager ligt dan aan de zijkanten.
const gp=[[5,-.85],[5,10.9],[13.1,-5.7],[22.5,-5.7],[13.1,15.5],[22.5,15.5],[31.9,-10.0],[36.7,-10.0],[31.9,19.9],[44.45,-.85],[44.4,10.55],[54.1,4.85]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Oude Kerk Ede',origin:O,xAxis:axis,groundOffsetMetres:-.4,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0228100000030468'],
  description:'Oude Kerk in Ede (laatgotische kruiskerk, 15e-16e eeuw, rijksmonument 14452): westtoren van drie geledingen met boogfries, borstwering en een leien spits tot NAP +70,0, een schip onder een zadeldak van 47 graden met zijbeuken onder lessenaarsdaken, een hoger dwarsschip met afgewolfde kopgevels, de kruising en het diepe koor onder één zadeldak van 57 graden met een trapgevel boven het schip en een 5/8-sluiting, een dakruiter met naald op de kruising, de sacristie, de traptoren tegen het noordertransept, steunberen en spitsboogvensters als nissen; X langs de nok van het schip naar het koor (oostzuidoost), Y naar het noordnoordoosten, oorsprong in het schip op het maaiveld (NAP +22,4).',
  realWorld:{groundNapM:G0,naveRidgeNapM:39.2,naveEavesNapM:33.85,aisleEavesNapM:30.1,transeptRidgeNapM:RZ,transeptEavesNapM:XE,choirEavesNapM:CE,
    roofPitchDeg:{nave:47,transeptChoir:57,apse:63.6},towerBalustradeNapM:54.85,spireTopNapM:70.0,ridgeTurretTopNapM:50.6,stairTurretTopNapM:38.5,
    churchM:[53.23,+(XV1-XV0).toFixed(2)],towerM:[9.9,10.05],built:'15e-begin 16e eeuw, toren 15e eeuw met 17e-eeuwse bekroning'},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/14452','https://nl.wikipedia.org/wiki/Oude_Kerk_(Ede)','https://www.openstreetmap.org/way/271602340',
    'https://commons.wikimedia.org/wiki/File:Ede,_de_Oude_Kerk_RM14452_foto1_2012-05-27_10.13.JPG','https://commons.wikimedia.org/wiki/File:Exterieur_zuid-west_zijde_-_Ede_-_20066836_-_RCE.jpg',
    'https://commons.wikimedia.org/wiki/File:Exterieur_oost-zijde_-_Ede_-_20066832_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_noord-zijde_-_Ede_-_20066830_-_RCE.jpg',
    'https://commons.wikimedia.org/wiki/File:Toren_van_de_Oude_kerk_(Ede).jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0228100000030468','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
