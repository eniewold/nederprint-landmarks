import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Dorpskerk van Garderen, Mazenhofstraat 4 (sinds 2004 in gebruik bij de Hersteld Hervormde Gemeente; BAG-panden 0203100000440816,
// de kerkzaal van 1859, en 0203100001008407, de toren). Neogotische, rechtgesloten zaalkerk van 1859 (architect Verhoeven,
// Harderwijk) achter de zware bakstenen westtoren van de middeleeuwse voorganger: toren vroeg 14e eeuw met smalle spitsboognisjes en
// rondboognissen in romaniserende trant, klokkenverdieping 15e eeuw, ingesnoerde spits 18e eeuw (rijksmonument 8620, alleen de toren).
// De ingang ligt in de oostgevel, met een hoge smalle middentopgevel tussen twee lagere zijtopgevels (Reliwiki, Commons-foto's).
// Gebouwstelsel: u langs de nok van de kerkzaal naar het oosten (10,9 graden onder oost in RD: nok in de 3D BAG -10,7 graden, gevels
// -11,0), v 90 graden linksom (naar het noorden); (u, v) = (0, 0) op RD 177350,00 / 471614,00, op de nok midden in de zaal, en dat is
// ook de oorsprong van het model, op het maaiveld. Alle hoogtes in NAP; het maaiveld ligt op NAP +46,3 voor de toren tot +46,8 langs
// de zaal (AHN dtm_05m); het model staat op NAP +46,6.
const slug='hersteld-hervormde-kerk-garderen',deg=-10.9,rad=deg*Math.PI/180,G0=46.6,B=G0-1.0;
const C0=[177350.0,471614.0],ax=[Math.cos(rad),Math.sin(rad)];
const O=[...C0],axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top,z0=B)=>trim(prism(poly,z0,top),planes);
const ridgeU=(rv,rz,k)=>[[0,k,rz-k*rv],[0,-k,rz+k*rv]];
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(t),cv+r*Math.sin(t),z]});
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
const ring=(r,z,d=0)=>rect(r[0]+d,r[1]+d,r[2]-d,r[3]-d).map(([u,v])=>[u,v,z]);
const cap=(r,z0,z1)=>hull([...ring(r,z0),[(r[0]+r[2])/2,(r[1]+r[3])/2,z1]]);

// Kerkzaal (BAG: u = -9,72 tot 15,27, v = -7,5 tot 7,42; 3D BAG en AHN: zadeldak van 47 graden met de nok op NAP +64,75 en de goten
// op +56,7). Onder de goot een gemetselde spitsboogfries, hier een lijst van 0,25 m op een schuine kraag van 45 graden.
// Oostkant (3D BAG en AHN, foto's vanuit het noordoosten en zuiden): het middendeel tussen de lisenen (|v| < 2,75) heeft een
// smalle steile topgevel van 72 graden met een eigen zadeldakje tot de nok; daarnaast schildt het dak vanaf u = 8,66 af onder 54 graden,
// en boven de zijtraveeën loopt het dakvlak door tot een zijtopgevel met de top op v = +-4,6 (NAP +59,75), die naar binnen weer
// onder 47 graden tot een kilgoot op NAP +57,2 zakt.
const HU0=-9.72,HU1=15.27,HV=7.45,RZ=64.75,RK=1.08,EZ=+(RZ-RK*HV).toFixed(2);
const main=ridgeU(0,RZ,RK),hip=[-1.376,0,RZ+1.376*8.66],SV=4.6,SZ=59.75;
const inner=[[0,-RK,SZ-RK*SV],[0,RK,SZ-RK*SV]];
const hallBody=(d=0)=>union([prism(rect(HU0,-HV,HU1+d,HV),B,55.66),hull([...ring([HU0,-HV,HU1,HV],55.65),...ring([HU0,-HV-.25,HU1,HV+.25],55.9)]),
  prism(rect(HU0,-HV-.25,HU1+d,HV+.25),55.89,RZ+2)]);
const hallRoof=(dz=0,body=hallBody())=>union([trim(body,[...main,hip].map(([a,b,c])=>[a,b,c+dz])),
  ...inner.map(p=>trim(body,[...main,p].map(([a,b,c])=>[a,b,c+dz])))]);
const CGU=10.2,CGV=2.75,CGZ=64.6,CGK=3.2;
const centralGable=(u0,u1,dz=0)=>roofed(rect(u0,-CGV,u1,CGV),ridgeU(0,CGZ+dz,CGK),CGZ+1);
const hall=union([hallRoof(),centralGable(CGU,HU1)]);
// Oostgevel als opstaande rand van 0,3 m boven het dak (0,4 m dik), met een pinakel van 0,9 m op de top (foto vanuit het zuiden).
const slab=prism(rect(HU1-.4,-HV-.3,HU1,HV+.3),B,70);
const gableEdge=union([hallRoof(.3,hallBody(0)).intersect(slab),centralGable(HU1-.4,HU1,.3)]);
const pinnacle=union([prism(rect(HU1-.75,-.45,HU1+.15,.45),63.6,65.4),cap([HU1-.75,-.45,HU1+.15,.45],65.39,66.3)]);

// Steunberen en lisenen 0,45 m diep (BAG-uitstulpingen): vijf per langsgevel (tussen de traveeën en op de hoeken van de oostgevel)
// en twee naast de middentravee van de oostgevel. Ze lopen tot onder de goot met een schuine kap; de hoekberen van de oostgevel en
// de lisenen naast de middentopgevel steken als pinakeltjes boven de gevel uit (foto's vanuit het noordoosten en oosten).
const buttress=(u,v,n,w=.8,d0=.45,d1=.15,zs=55.2,zt=55.8)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [o,z] of [[-.3,B],[d0,B],[d0,zs],[d1,zt-d1],[-.3,zt+.3]])p.push([u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,z]);return hull(p)};
const BU=[-9.26,-3.17,2.92,8.9];
const pier=(b,z1,z2)=>union([prism(rect(...b),B,z1),cap(b,z1-.01,z2)]);
const buttresses=union([
  ...BU.flatMap(u=>[buttress(u,-HV,S),buttress(u,HV,N)]),
  pier([14.47,-7.97,15.72,-7.05],57.3,58.2),pier([15.0,-7.97,15.72,-6.66],57.3,58.2),
  pier([14.22,7.05,15.72,7.83],57.3,58.2),pier([15.0,6.62,15.72,7.83],57.3,58.2),
  pier([15.0,-2.71,15.72,-2.07],57.6,58.3),pier([15.0,1.99,15.72,2.78],57.6,58.3)]);

// Aanbouwen ter weerszijden van de toren (BAG: u = -16,82 tot -9,72; 3D BAG: lessenaarsdaken van 38 graden van NAP +51,9 tegen de
// toren tot +49,2 aan de buitenkant).
const leanS=roofed(rect(-16.82,-7.48,HU0+.05,-4.0),[[0,-.8,51.9-.8*4.06]],52.5);
const leanN=roofed(rect(-16.82,3.65,HU0+.05,7.44),[[0,.8,51.9-.8*3.70]],52.5);

// Toren (BAG: u = -17,5 tot -9,72, v = -4,06 tot 3,71; AHN): bakstenen romp tot de kroonlijst op NAP +65,3 met een kraag van
// 0,35 m onder 45 graden, daarop de ingesnoerde spits: een vierkante voet met een flauwe helling (34 graden) tot NAP +67,2 en daarboven
// een steile achtkante spits (apothema 2,1 m, 75 graden; ribben geteld op de foto vanuit het westen) tot NAP +75,3 (AHN 74,5 op
// 0,3 m naast de as; kruis en windwijzer zijn te dun om te printen).
const TR=[-17.5,-4.06,-9.72,3.71],TU=(TR[0]+TR[2])/2,TV=(TR[1]+TR[3])/2,TC=65.3,TK=67.2,TS=75.3;
const tower=union([prism(rect(...TR),B,TC),hull([...ring(TR,TC-.36),...ring(TR,TC,-.35)]),
  hull([...ring(TR,TC-.01,-.35),...oct(TU,TV,2.1,TK)]),hull([...oct(TU,TV,2.1,TK-.01),[TU,TV,TS]])]);

// Vensters, deuren en spaarvelden als blinde nissen van 0,3-0,4 m. Het profiel (s, z) op het gevelvlak wordt aan de achterkant
// evenveel verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let i=0;i<=6;i++){const t=i*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const disc=(d,zc)=>Array.from({length:12},(_,i)=>{const t=i*Math.PI/6;return [d/2*Math.cos(t),zc+d/2*Math.sin(t)]});
const niche=([u,v],n,prof,depth=.35)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[.1,.1],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
const cuts=[];
// Kerkzaal: per travee van de langsgevels een hoog spitsboogvenster (foto's vanuit het zuiden en noordoosten).
for(const u of [-6.2,-.12,5.9,11.7])cuts.push(niche([u,-HV],S,pointed(2.0,49.2,55.2),.4),niche([u,HV],N,pointed(2.0,49.2,55.2),.4));
// Oostgevel: spitsboogdeur met roosvenster erboven in de middentravee, hoge spitsboogvensters in de zijtraveeën, drie lancetten
// (hier één nis) in de middentopgevel (foto's vanuit het oosten).
cuts.push(niche([HU1,0],E,pointed(2.2,G0,51.4),.4),niche([HU1,0],E,disc(1.7,53.7),.35),niche([HU1,0],E,pointed(1.4,57.4,60.3),.3));
for(const v of [-4.7,4.7])cuts.push(niche([HU1,v],E,pointed(2.0,49.3,55.3),.4));
// Toren (foto's vanuit het westen, zuidwesten en noorden): rondboogdeur in de westgevel; op west-, zuid- en noordgevel een fries van
// smalle spitsboognisjes, daarboven rondboognissen met een dubbele middennis, en in de klokkenverdieping vier rondboognissen.
cuts.push(niche([TR[0],TV],W,round(1.6,G0,50.0),.4));
for(const [p,n] of [[[TR[0],TV],W],[[TU,TR[1]],S],[[TU,TR[3]],N]]){
  const t=[-n[1],n[0]],at=s=>[p[0]+t[0]*s,p[1]+t[1]*s];
  for(const s of [-3,-2,-1,0,1,2,3])cuts.push(niche(at(s),n,pointed(.6,56.3,58.2),.3));
  for(const s of [-3,-2,2,3])cuts.push(niche(at(s),n,round(.75,58.6,60.5),.3));
  cuts.push(niche(at(0),n,round(1.9,58.4,61.0),.3));
  for(const s of [-1.85,-.75,.75,1.85])cuts.push(niche(at(s),n,round(.9,62.6,64.8),.3));}
// Aanbouwen: een deur in de zuidgevel van de zuidelijke aanbouw (foto vanuit het zuiden), een venster in elke westgevel.
cuts.push(niche([-13.3,-7.48],S,square(1.0,G0,48.7),.3),niche([-16.82,-5.8],W,square(.9,47.6,48.6),.3),niche([-16.82,5.6],W,square(.9,47.6,48.6),.3));
function square(w,z0,z1){const r=w/2;return [[-r,z0],[r,z0],[r,z1],[-r,z1]]}

const solid=union([hall,gableEdge,pinnacle,buttresses,leanS,leanN,tower]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,9 m buiten de gevels (modelcoördinaten): voor de toren en de aanbouwen, langs beide langsgevels en voor de
// oostgevel. Het maaiveld ligt op NAP +46,3 (west) tot +46,8 (zaal).
const gp=[[-18.3,0],[-17.6,-6],[-17.6,6],[-12.5,-8.3],[-12.5,8.3],[-6.2,-8.7],[5.9,-8.7],[-6.2,8.7],[5.9,8.7],[11.7,-8.7],[11.7,8.7],[16.5,-4.7],[16.5,4.7]];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Hersteld Hervormde Kerk Garderen',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0203100000440816','NL.IMBAG.Pand.0203100001008407'],
  description:'Dorpskerk van Garderen, sinds 2004 van de Hersteld Hervormde Gemeente: neogotische zaalkerk van 1859 onder een zadeldak van 47 graden met spitsboogvensters tussen steunberen, een oostgevel met hoge smalle middentopgevel, twee lagere zijtopgevels, pinakels, spitsboogdeur en roosvenster, en de middeleeuwse westtoren (rijksmonument 8620) met nissenfriezen, klokkenverdieping en een ingesnoerde achtkante spits tot NAP +75,3, geflankeerd door twee lage aanbouwen met lessenaarsdaken; vensters en deuren als nissen; X langs de nok naar het oosten (ingang), Y naar het noorden, oorsprong op de nok midden in de zaal op het maaiveld (NAP +46,6).',
  realWorld:{groundNapM:G0,hallRidgeNapM:RZ,hallEavesNapM:EZ,roofPitchDeg:47.2,eastHipPitchDeg:54,centralGablePitchDeg:72.6,sideGableTopNapM:SZ,
    towerCorniceNapM:TC,spireKneeNapM:TK,spireTopNapM:TS,leanToRoofNapM:[49.2,51.9],hallM:[+(HU1-HU0).toFixed(2),+(2*HV).toFixed(2)],towerM:[7.78,7.77],
    built:'toren vroeg 14e eeuw, klokkenverdieping 15e eeuw, spits 18e eeuw; kerkzaal 1859'},
  sources:['https://www.reliwiki.nl/index.php/Garderen,_Mazenhofstraat_4_-_Dorpskerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/8620',
    'https://www.wikidata.org/wiki/Q17613929','https://www.openstreetmap.org/way/48073209',
    'https://commons.wikimedia.org/wiki/Category:Dorpskerk_(Garderen)',
    'https://commons.wikimedia.org/wiki/File:Garderen,_de_Nederlands_Hervormde_kerk_RM8620_IMG_4660_2020-04-16_13.45.jpg',
    'https://commons.wikimedia.org/wiki/File:Dorpskerk_Garderen_P1370821.jpg','https://commons.wikimedia.org/wiki/File:Dorpskerk_Garderen_P1370824.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0203100000440816','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
