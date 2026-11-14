import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Dorpskerk (hervormde kerk, voorheen Cosmas en Damianus), Molenweg 2 in Terwolde (gemeente Voorst); rijksmonumenten 38072
// (kerk) en 38073 (toren). Laatgotische kerk: een schip met een 5/8 gesloten koor (BAG en luchtfoto tonen drie vlakken) onder één
// doorlopend zadeldak, een oudere noordelijke zijbeuk onder het doorgetrokken noordelijke dakvlak, in het verlengde daarvan een
// sacristie onder een lessenaarsdak, steunberen langs de zuidgevel, de zijbeuk en de koorsluiting, en een zuidelijke aanbouw onder
// een eigen zadeldak. Tegen de westzijde de zwaar aangelegde veertiende-eeuwse toren op rechthoekige plattegrond met een zadeldak
// tussen puntgevels en een traptoren met gemetselde spits in de noordoosthoek. Alles is één BAG-pand (0285100000107167).
// Gebouwstelsel: u langs de zuidgevel (6,0 graden in RD: zuidgevel 6,4, noordgevel 5,9, nok in de 3D BAG 5,6, torenzuidgevel 6,1),
// v 90 graden linksom; (0, 0) is de zuidwesthoek van de toren (RD 203560,50 / 477515,88). De oorsprong ligt op de nok (v = 4,9) bij
// u = 20. Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt rondom op +5,6 tot +6,1; de modelnul ligt op +5,9.
const slug='dorpskerk-terwolde',G0=5.9,B=G0-.3,UO=20,VC=4.9;
const C0=[203560.50,477515.88],A=6.0*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+UO*ax[0]+VC*nx[0]).toFixed(2),+(C0[1]+UO*ax[1]+VC*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
const dirv=(deg)=>[Math.cos(deg*Math.PI/180),Math.sin(deg*Math.PI/180)];

// Schip en koor (BAG): zuidgevel op v = 0 van de toren (u = 6,9) tot u = 33,9, het schip 9,8 m breed (nok in de 3D BAG op
// v = 4,82-4,97). De koorsluiting heeft drie vlakken: twee schuine van 3,3 m en een oostvlak van 4,6 m op u = 35,9 (BAG: hoeken
// op u = 35,6-35,96).
const WN=9.8,UA=33.9,UE=35.9,VB=2.6,VD=WN-VB,P=[[6.9,0],[UA,0],[UE,VB],[UE,VD],[UA,WN],[6.9,WN]];
// Dak: zuidvlak met helling 1,48 (56 graden, 3D BAG 56,0) en noordvlak met helling 1,41 (54,6 graden, 3D BAG 54,6) tot de nok op
// NAP +23,15 (3D BAG 23,0-23,16; AHN 23,0-23,3). De zuidgoot ligt daarmee op +15,9 (3D BAG 15,8-16,0); het noordvlak loopt door
// over de zijbeuk tot de goot op +11,05 (3D BAG 10,8-11,2; AHN 11,1).
const R=23.15,KS=1.48,KN=1.41,ES=R-KS*VC,south=[0,KS,R-KS*VC],north=[0,-KN,R+KN*VC];
// Koorsluiting: elk vlak gaat door de goot van zijn muur (zuid +15,9, noord +16,2) en door het eind van de nok op u = 31,85
// (3D BAG: 57,4 graden op de schuine vlakken en 59,2 op het oostvlak; hier 57,5 en 60,8).
const RX=31.85,apex=[RX,VC,R];
const hip=(p,q,E)=>{const t=[q[0]-p[0],q[1]-p[1]],l=Math.hypot(...t),n=[t[1]/l,-t[0]/l],d=n[0]*(p[0]-apex[0])+n[1]*(p[1]-apex[1]),k=(R-E)/d;
  return [-k*n[0],-k*n[1],E+k*(n[0]*p[0]+n[1]*p[1])]};
const EN=R-KN*VC,apsePlanes=[hip(P[1],P[2],ES),hip(P[2],P[3],(ES+EN)/2),hip(P[3],P[4],EN)];
const body=trim(prism(P,B,40),[south,north,...apsePlanes]);
// Zijbeuk (BAG): van de toren (u = 7,0) tot u = 29,97, noordgevel op v = 13,5, onder het doorgetrokken noordvlak.
const VA=13.5,UZ=29.97,aisle=trim(prism(rect(6.99,WN-.1,UZ,VA),B,40),[north]);
// Sacristie in het verlengde van de zijbeuk (BAG u = 29,97 tot 33,5, noordgevel op v = 12,06): lessenaarsdak met helling 0,49
// (26 graden) van +9,95 tegen het koor naar +8,84 aan de noordgevel (3D BAG 9,95 en 8,81-8,85; AHN 9,0-10,0).
const VS=12.06,lean=[0,-.49,9.95+.49*WN],sacristy=trim(prism(rect(UZ-.1,WN-.1,33.5,VS),B,40),[lean]);
// Zuidelijke aanbouw (BAG u = 17,79 tot 23,05, zuidgevel op v = -10,35): zadeldak met helling 1,15 (49 graden, 3D BAG 48,7 en
// 49,2) en de nok haaks op het schip op +12,4 (3D BAG 12,38-12,46; AHN 12,2-12,4); goten op +9,37.
const WU0=17.79,WU1=23.05,WC=(WU0+WU1)/2,WS=-10.35,KW=1.15,RW=12.4,EW=RW-KW*(WC-WU0);
const wingPlanes=[[-KW,0,RW+KW*WC],[KW,0,RW-KW*WC]],wing=trim(prism(rect(WU0,WS,WU1,.3),B,40),wingPlanes);
// Gootlijsten: 0,3 m overstek met een onderkant van 45 graden langs de zuidgoot, de goot van de zijbeuk en de noordgoot van het koor.
const eave=(u0,u1,v,s,E,planes)=>{const w=(d)=>[[u0,v+s*d],[u1,v+s*d]];
  return trim(hull([...at(w(-.6),E-.9),...at(w(.3),E-.6),...at(w(.3),E+3),...at(w(-.6),E+3)]),planes)};
const eaves=[eave(6.95,UA,0,-1,ES,[south]),eave(6.99,UZ,VA,1,R-KN*(VA-VC),[north]),eave(UZ,UA-.2,WN,1,EN,[north])];
// Dakkapellen: twee kleine op het zuidvlak (foto's; AHN +0,6 tot +1,0 boven het dakvlak bij u = 13 en u = 27), 1,2 m breed,
// voorgevel op v = 1,4 tot +19,0 en een zadeldakje van 45 graden tot +19,6.
const dormer=(uc)=>trim(prism(rect(uc-.6,1.4,uc+.6,3.6),15,22),[[-1,0,19.6+uc],[1,0,19.6-uc]]);
const dormers=[13,27.2].map(dormer);

// Steunberen: per beer een of twee convexe profielen (d naar buiten, z) over de breedte w, op punt p met buitennormaal n.
const buttress=(p,n,w,parts)=>{const t=[-n[1],n[0]];
  return union(parts.map(pr=>hull(pr.flatMap(([d,z])=>[-w/2,w/2].map(s=>[p[0]+d*n[0]+s*t[0],p[1]+d*n[1]+s*t[1],z])))))};
// Zuidgevel (BAG): 0,75-0,93 m breed, 0,9 m diep, met een versnijding op vensterbankhoogte (+9,0) en een schuine kop onder de goot
// (foto's van het zuiden en zuidwesten).
const bS=[[[-.3,B],[.9,B],[.9,9.0],[.55,9.35],[-.3,9.35]],[[-.3,9.3],[.55,9.3],[.55,14.2],[0,14.75],[-.3,14.75]]];
const butt=[7.66,11.9,16.1,24.6,29.3,33.45].map(u=>buttress([u,0],[0,-1],.9,bS));
// Zijbeuk (BAG): drie beren van 0,75 m breed en 1,0 m diep op de noordgevel en een hoekbeer op de noordwesthoek, tot onder de goot.
const bN=[[[-.3,B],[1,B],[1,8.0],[.6,8.4],[-.3,8.4]],[[-.3,8.35],[.6,8.35],[.6,10.0],[0,10.6],[-.3,10.6]]];
for(const u of [11.92,16.22,20.57])butt.push(buttress([u,VA],[0,1],.9,bN));
butt.push(buttress([6.99,VA],dirv(135),.9,bN));
// Koorsluiting: beren op de twee oostelijke hoeken langs de bissectrice, 1,1 m diep (BAG), tot de goot.
const bA=[[[-.4,B],[1.1,B],[1.1,9.0],[.75,9.35],[-.4,9.35]],[[-.4,9.3],[.75,9.3],[.75,14.6],[0,15.35],[-.4,15.35]]];
const nrm=(p,q)=>{const t=[q[0]-p[0],q[1]-p[1]],l=Math.hypot(...t);return [t[1]/l,-t[0]/l]};
const bis=(a,b)=>{const s=[a[0]+b[0],a[1]+b[1]],l=Math.hypot(...s);return [s[0]/l,s[1]/l]};
const nSE=nrm(P[1],P[2]),nE=nrm(P[2],P[3]),nNE=nrm(P[3],P[4]);
butt.push(buttress(P[2],bis(nSE,nE),.9,bA),buttress(P[3],bis(nE,nNE),.9,bA));
// Schoorsteen tegen de noordgevel van het koor (luchtfoto u = 30,2, v = 10,3; AHN +19,0; foto van het noordoosten).
const chimney=prism(rect(29.8,WN,30.7,10.8),B,19.0);

// Toren (BAG u = 0,1 tot 7,0, v = 0 tot 9,95): zware schacht met een versnijding van 0,25 m op +15,8 (foto's), zadeldak met de nok
// langs het schip op +30,5 (3D BAG 30,4-30,7; AHN 30,3-30,5) en helling 1,68 (59 graden, 3D BAG 58,7-58,9), goten op +22,6;
// puntgevels west en oost met een 0,9 m brede gevelrand die 0,4 m boven het dakvlak uitsteekt.
const TU0=.1,TU1=7.0,TV1=9.95,TC=TV1/2,ZB=15.8,IN=.25,RT=30.5,KT=1.68;
const tLow=rect(TU0,0,TU1,TV1),tUp=rect(TU0+IN,IN,TU1,TV1-IN),tPlanes=(dz)=>[[0,KT,RT+dz-KT*TC],[0,-KT,RT+dz+KT*TC]];
const tower=union([prism(tLow,B,ZB-IN),hull([...at(tLow,ZB-IN-.01),...at(tUp,ZB)]),trim(prism(tUp,ZB-.01,40),tPlanes(0)),
  trim(prism(rect(TU0+IN,IN,TU0+IN+.9,TV1-IN),ZB,40),tPlanes(.4)),trim(prism(rect(TU1-.9,IN,TU1,TV1-IN),ZB,40),tPlanes(.4))]);
// Traptoren met gemetselde spits in de noordoosthoek van toren en schip (3D BAG: vlakken van 58-60 graden met de top op +21,2,
// goten op +18,2-19,3; AHN tot 3,5 m boven het dakvlak op u = 7,5-8, v = 8,5-9,5): achtkant van 2,0 m over de vlakken.
const SC=[7.7,9.2],oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=k*Math.PI/4+Math.PI/8,f=r/Math.cos(Math.PI/8);return [SC[0]+f*Math.cos(a),SC[1]+f*Math.sin(a),z]});
const stair=union([hull([...oct(1,B),...oct(1,18.7)]),hull([...oct(1,18.69),[SC[0],SC[1],21.2]])]);

// Vensters, deuren, galmgaten en nissen als blinde nissen; het profiel (s, z in NAP) wordt aan de achterkant evenveel verlaagd als de
// nis diep is, zodat het plafond onder 45 graden de muur in loopt. Maten uit de foto's, geschaald op goot, torenbreedte en maaiveld.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],...Array.from({length:7},(_,k)=>[r*Math.cos(k*Math.PI/6),z1-r+r*Math.sin(k*Math.PI/6)]),[-r,z0]]};
const square=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const disc=(r,zc)=>Array.from({length:8},(_,k)=>[r*Math.cos(k*Math.PI/4+Math.PI/8),zc+r*Math.sin(k*Math.PI/4+Math.PI/8)]);
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const S=[0,-1],N=[0,1],W=[-1,0],Eo=[1,0],cuts=[];
// Schip: grote spitsboogvensters van 1,9 m (+9,0 tot +13,9) in de vier volle vakken van de zuidgevel.
for(const u of [9.78,14.0,26.95,31.4])cuts.push(niche([u,0],S,pointed(1.9,9.0,13.9)));
// Koorsluiting: een spitsboogvenster van 1,4 m (+9,0 tot +14,4) in elk vlak.
for(const [p,q,n] of [[P[1],P[2],nSE],[P[2],P[3],nE],[P[3],P[4],nNE]])cuts.push(niche([(p[0]+q[0])/2,(p[1]+q[1])/2],n,pointed(1.4,9.0,14.4)));
// Zijbeuk: rondboogvensters van 1,3 m (+8,0 tot +9,9) in de drie vakken tussen de beren en oostelijk daarvan; een deur en een venster
// met luiken in het oostelijke deel zonder beren (foto van het noorden).
for(const u of [9.6,14.1,18.4,22.8])cuts.push(niche([u,VA],N,round(1.3,8.0,9.9)));
cuts.push(niche([25.0,VA],N,square(1.0,B+.3,8.0)),niche([27.8,VA],N,square(2.0,6.6,8.9)));
// Sacristie: venster in de noordgevel.
cuts.push(niche([31.7,VS],N,square(1.2,6.6,8.3)));
// Aanbouw: deur en oculus in de zuidgevel (foto van het zuiden), twee vensters in elke zijgevel.
cuts.push(niche([WC,WS],S,pointed(1.3,B+.3,8.4)),niche([WC,WS],S,disc(.55,10.5)));
for(const v of [-3.5,-7])cuts.push(niche([WU0,v],W,square(.9,6.8,8.5)),niche([WU1,v],Eo,square(.9,6.8,8.5)));
// Toren: spitsboogdeur en hoog spitsboogvenster in de westgevel; galmgaten van 0,9 m (+18,0 tot +20,6), drie in de westgevel en
// één in de zuid- en noordgevel; hoge spitsboognissen in beide puntgevels (foto's van het westen, zuidwesten en noordoosten).
cuts.push(niche([TU0,TC],W,pointed(1.5,B+.3,8.8),.4),niche([TU0,TC],W,pointed(1.6,10.0,14.8)));
for(const v of [2.2,TC,TV1-2.2])cuts.push(niche([TU0+IN,v],W,pointed(.9,18.0,20.6)));
cuts.push(niche([2.8,IN],S,pointed(.9,18.0,20.6)),niche([2.8,TV1-IN],N,pointed(.9,18.0,20.6)));
cuts.push(niche([TU0+IN,TC],W,pointed(1.2,23.0,28.3)),niche([TU1,TC],Eo,pointed(1.2,24.0,28.3)));

const solid=union([body,aisle,sacristy,wing,...eaves,...dormers,...butt,chimney,tower,stair]).subtract(union(cuts)).translate([-UO,-VC,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8-1,0 m buiten de gevels (gebouwstelsel, omgerekend naar het model): in drie vakken langs de zuidgevel en de
// zijbeuk, voor de koorsluiting, voor de westgevel van de toren, voor de zuidgevel van de aanbouw en voor de sacristie.
const gp=[[9.78,-1],[14,-1],[26.95,-1],[9.6,VA+.9],[14.1,VA+.9],[25,VA+.9],[UE+.9,VC],[34.6,-.9],[TU0-.9,2.5],[TU0-.9,7.5],[WC,WS-.9],[31.7,VS+.9]]
  .map(([u,v])=>[+(u-UO).toFixed(2),+(v-VC).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Dorpskerk Terwolde',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0285100000107167'],
  description:'Dorpskerk (hervormde kerk) aan de Molenweg in Terwolde: laatgotisch schip met driezijdige koorsluiting onder één zadeldak, een noordelijke zijbeuk onder het doorgetrokken dakvlak met sacristie, steunberen, een zuidelijke aanbouw onder een zadeldak en twee dakkapellen, tegen de westzijde de veertiende-eeuwse toren met zadeldak tussen puntgevels en een achtkante traptoren met gemetselde spits; vensters, deuren en galmgaten als blinde nissen; oorsprong op de nok bij u = 20 (20 m oostelijk van de westgevel van de toren), x-as langs de zuidgevel (6,0 graden), +y naar het noorden.',
  realWorld:{groundNapM:G0,baseNapM:B,ridgeNapM:R,southEavesNapM:+ES.toFixed(2),aisleEavesNapM:+(R-KN*(VA-VC)).toFixed(2),roofSlopeDeg:[56,54.6],naveChoirM:[UE-6.9,WN],aisleWidthM:VA-WN,towerM:[TU1-TU0,TV1],towerEavesNapM:+(RT-KT*(TC-IN)).toFixed(2),towerRidgeNapM:RT,stairTurretTopNapM:21.2,southWingRidgeNapM:RW,built:'toren 14e eeuw, zijbeuk waarschijnlijk 14e eeuw, schip verhoogd en vergroot 1540'},
  sources:['https://nl.wikipedia.org/wiki/Kerk_van_Terwolde','https://monumentenregister.cultureelerfgoed.nl/monumenten/38072','https://monumentenregister.cultureelerfgoed.nl/monumenten/38073','https://reliwiki.nl/index.php/Terwolde,_Molenweg_2_-_Dorpskerk','https://commons.wikimedia.org/w/index.php?search=Terwolde+kerk&title=Special:MediaSearch&type=image','https://www.openstreetmap.org/way/268385589','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0285100000107167','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
