import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Nederlands Hervormde Kerk in Kerkwijk (gemeente Zaltbommel), Kerkplein: eenbeukige kerk met een romaans tufstenen schip uit
// de vroege 12e eeuw (hoge, ondiepe rondboognissen om de kleine vensters, in 1956 gerestaureerd), een laatgotisch bakstenen
// koor uit de 15e eeuw met een driezijdige sluiting, spitsboogvensters en lisenen, een ongeveer twee eeuwen jongere
// laatromaanse bakstenen westtoren (rijksmonument 23606) met lisenen en boogfriezen, gotische galmgaten en een ingesnoerde
// naaldspits, en een ronde traptoren uit de 15e eeuw tegen de noordkant van de toren. Tegen de zuidkant van het koor een
// bakstenen consistoriekamer met een zadeldak haaks op de kerk (Archimon; Rijksmonumentenregister; Vermeulen, De Bommeler- en
// de Tielerwaard). Eén BAG-pand (0297100000002138, bouwjaar 1150) voor toren, traptoren, schip, koor en consistorie.
// Gebouwstelsel: u langs het schip naar het oosten (7,1 graden linksom van RD-oost: BAG-zijgevels 7,0 en 7,5 graden), v 90
// graden linksom (noord); (u, v) = (0, 0) op RD 143474,25 / 420731,93, midden in het schip, ook de oorsprong van het model. Het
// koor en de consistorie staan 2,7 graden anders (BAG-gevels en AHN-nok van het koor op 4,4 graden): die worden in een eigen
// koorstelsel gebouwd (zelfde oorsprong) en daarna gedraaid. Hoogtes in NAP. Maaiveld (AHN dtm_05m): NAP +3,8 tot +4,2 rondom;
// het model staat op NAP +4,0 en de voet loopt door tot NAP +3,6.
const slug='nederlands-hervormde-kerk-kerkwijk',deg=7.1,rad=deg*Math.PI/180,G0=4.0,B=3.6;
const O=[143474.25,420731.93],axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const CHOIR=4.4-deg; // koorstelsel ten opzichte van het schip, graden
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0];
const toNave=([u,v])=>{const t=CHOIR*Math.PI/180;return [u*Math.cos(t)-v*Math.sin(t),u*Math.sin(t)+v*Math.cos(t)]};

// Vensters, nissen en deuren als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt.
const lancet=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-1.25*r],[0,z1],[-r,z1-1.25*r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const box=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};

// ---------- schip (schipstelsel) ----------
// BAG u -8,72 tot 8,6, v -4,96 tot 5,14 (17,3 x 10,1 m). Zadeldak van 54,8 graden (AHN-vlak zuid: helling 1,419, rms 0,06 m; het
// noordvlak ligt deels onder een boom en heeft in het profiel dezelfde helling) met de nok op v = -0,3 en NAP +17,85. De nok ligt
// niet in het midden: goot zuid NAP +11,25, goot noord NAP +10,15 (3D BAG: 11,2-11,4 en 10,4-10,6).
const NU0=-8.72,NU1=8.6,NV0=-4.96,NV1=5.14,NR=-0.3,NZ=17.85,NK=1.415;
const nave=trim(prism(rect(NU0,NV0,NU1,NV1),B,NZ+1),[[0,NK,NZ-NK*NR],[0,-NK,NZ+NK*NR]]);

// ---------- toren (schipstelsel) ----------
// BAG en AHN-omhullende (NAP +20, cellen plus een halve cel): u -14,05 tot -8,7, v -2,5 tot 2,2 (5,35 x 4,7 m). Muren tot NAP
// +20,0 (AHN-randen 20,2-21,0 met het overstek). Ingesnoerde naaldspits: van de rechthoek met 0,25 m overstek op NAP +20,05
// naar een achthoek met apothema 2,1 m op NAP +22,3, dan recht naar de top op NAP +31,5 (AHN-omhullende: halve breedte 2,25 m op
// NAP +22, 1,8 op +24, 1,3 op +26, 0,75 op +28; helling 4,1-4,4 per m; hoogste cel NAP +31,4). Op de foto's acht graten boven
// een vierkante voet met knik.
const TU0=-14.05,TU1=-8.7,TV0=-2.5,TV1=2.2,TC=[(TU0+TU1)/2,(TV0+TV1)/2],TT=20.0,KZ=22.3,TOP=31.5;
const sq=(e)=>rect(TU0-e,TV0-e,TU1+e,TV1+e);
const oct=circle(TC,2.1/Math.cos(Math.PI/8),8,Math.PI/8);
const tower=union([prism(rect(TU0,TV0,TU1+.2,TV1),B,TT),
  hull([...at(sq(-.1),TT-.35),...at(sq(.25),TT+.05),...at(oct,KZ)]),
  hull([...at(oct,KZ-.01),[TC[0],TC[1],TOP]])]);
// Traptoren (15e eeuw) in de hoek van de noordkant van de toren en de westgevel van het schip: rond, middelpunt u -9,6, v 3,45,
// straal 1,42 (BAG-boog), tot NAP +16,3 met een achtkant kegeldak tot NAP +18,6 (AHN-piek 18,4; foto noordzijde).
const SC=[-9.6,3.45];
// De hoek tussen toren, traptoren en schip is tot NAP +12,5 dicht, anders loopt er een smalle schacht van onder tot boven door.
const stair=union([prism(circle(SC,1.42,28),B,16.3),hull([...at(circle(SC,1.47,8,Math.PI/8),16.25),[SC[0],SC[1],18.6]]),prism(rect(-9.8,TV1-.1,NU0+.1,2.8),B,12.5)]);

// ---------- koor (koorstelsel) ----------
// BAG: noordgevel v 4,3, zuidgevel v -3,58 (7,9 m breed), van het schip (u 8,5) tot u 17,0, dan een driezijdige sluiting met
// drie gelijke zijden van 3,85 m (oostzijde op u 20,27). Zadeldak van 54,5 graden (AHN-vlakken: 1,40 zuid, 1,39 noord) met de
// nok op v = 0,05 en NAP +18,55; goot zuid NAP +13,45, noord +12,65 (3D BAG 13,4 en 12,4-12,8). Boven de sluiting een schild
// van drie vlakken vanaf het nokeinde op u 17,0 (AHN-profiel langs de nok: 1,4-1,7 per m; goten op circa NAP +13,1 en +12,6).
const CU0=8.3,CV0=-3.58,CV1=4.3,CZ=18.55,CRV=.05,CRU=17.0;
const apse=[[16.97,CV0],[20.26,-1.6],[20.27,2.24],[16.99,CV1]];
const choirPoly=[[CU0,CV0],...apse,[CU0,CV1]];
const hip=([p,q],eaves)=>{const d=unit([q[0]-p[0],q[1]-p[1]]),n=[d[1],-d[0]],dist=(p[0]-CRU)*n[0]+(p[1]-CRV)*n[1],k=(CZ-eaves)/dist;
  return [-k*n[0],-k*n[1],CZ+k*(CRU*n[0]+CRV*n[1])]};
const choirPlanes=[[0,1.40,CZ-1.40*CRV],[0,-1.39,CZ+1.39*CRV],hip([apse[0],apse[1]],13.1),hip([apse[1],apse[2]],13.05),hip([apse[2],apse[3]],12.6)];
const choir=trim(prism(choirPoly,B,CZ+1),choirPlanes);
// Westgevel van het koor boven het schipdak (het koor is 0,7 m hoger): 0,5 m dik, met een rand 0,25 m boven het dak, en een
// schoorsteen op de top (AHN-piek NAP +19,3 op u 8,5-9,0, foto's zuid en oost: 0,9 m breed).
const gable=trim(prism(rect(CU0,CV0,CU0+.5,CV1),B,CZ+1),choirPlanes.slice(0,2).map(([a,b,c])=>[a,b,c+.25]));
const chimney=prism(rect(8.4,-.55,9.3,.35),17.0,19.5);
// Lisenen van het koor (foto's noord, zuidoost en oost): 0,9 m breed en 0,45 m diep, tot net onder de goot, met een schuine
// kop onder 45 graden; op de vier hoeken van de sluiting, midden op de noordgevel en naast de consistorie op de zuidgevel.
const pier=(u,v,n,top)=>{const [a,b]=unit(n),t=[-b,a],p=[];
  for(const [d,z] of [[.45,B],[.45,top],[.02,top+.43]])for(const s of [-.45,.45])for(const e of [-.02,d])p.push([u+s*t[0]+e*a,v+s*t[1]+e*b,z]);
  return hull(p)};
const faceN=(p,q)=>{const d=unit([q[0]-p[0],q[1]-p[1]]);return [d[1],-d[0]]};
const fn=[S,faceN(apse[0],apse[1]),faceN(apse[1],apse[2]),faceN(apse[2],apse[3]),N];
const piers=union([...apse.map(([u,v],k)=>pier(u,v,[fn[k][0]+fn[k+1][0],fn[k][1]+fn[k+1][1]],k<3?12.2:11.8)),
  pier(12.75,CV1,N,11.8),pier(13.75,CV0,S,12.6)]);
// Consistoriekamer tegen de zuidgevel van het koor: BAG u 8,6 tot 13,3, v -10,9 tot de koormuur. Zadeldak haaks op de kerk
// (AHN: nok op u 10,95 en NAP +10,75, helling 1,35, goten NAP +7,6), met een geveltop met een rand van 0,25 m aan de zuidkant.
const KU0=8.6,KU1=13.3,KV0=-10.9,KR=10.95,KZ2=10.75,KK=1.35;
const annexPlanes=[[KK,0,KZ2-KK*KR],[-KK,0,KZ2+KK*KR]];
const annex=trim(prism(rect(KU0,KV0,KU1,CV0+.3),B,KZ2+1),annexPlanes);
const annexGable=trim(prism(rect(KU0,KV0,KU1,KV0+.45),B,KZ2+1),annexPlanes.map(([a,b,c])=>[a,b,c+.25]));
const choirCuts=[];
// Koor: spitsboogvensters van 1,5 m (NAP +6,3 tot +11,9) in de drie zijden van de sluiting en in de oostelijke travee van de
// zuidgevel, en een kleiner venster boven het dak van de consistorie; de noordgevel is dicht (foto's).
for(let k=0;k<3;k++){const [a,b]=apse[k],[c,d]=apse[k+1];choirCuts.push(niche([(a+c)/2,(b+d)/2],fn[k+1],lancet(1.5,6.3,11.9),.4))}
choirCuts.push(niche([15.35,CV0],S,lancet(1.5,6.3,11.9),.4),niche([12.2,CV0],S,lancet(1.1,10.0,12.6),.4));
// Consistorie: twee vensters in de zuidgevel (foto zuid).
for(const u of [9.75,11.7])choirCuts.push(niche([u,KV0],S,box(1.0,5.0,6.8)));
const choirPart=union([choir,gable,chimney,piers,annex,annexGable]).subtract(union(choirCuts)).rotate([0,0,CHOIR]);

// ---------- nissen in schip en toren (schipstelsel) ----------
const cuts=[];
// Schip: zes hoge rondboognissen per zijgevel (2,1 m breed, van de plint tot NAP +10,0) op een steek van 2,6 m, met de kleine
// vensters erin (te klein om apart te tonen).
for(const u of [-6.5,-3.9,-1.3,1.3,3.9,6.5])cuts.push(niche([u,NV0],S,round(2.1,G0+.3,10.0),.3),niche([u,NV1],N,round(2.1,G0+.3,9.3),.3));
// Toren: lisenen op de hoeken (0,6 m) met daartussen verdiepte velden onder de boogfriezen, in drie geledingen (NAP +4,6 tot
// +13,0, +13,6 tot +16,2 en +16,8 tot +19,5), op de west- en zuidkant (de noordkant is op de foto's vlakker). In de bovenste
// geleding per kant een galmgat (gekoppeld, als één nis van 1,2 m).
const tw=TU1-TU0,th=TV1-TV0,stages=[[4.6,13.0],[13.6,16.2],[16.8,19.5]];
const tf=[[[TU0,TC[1]],W,th],[[TC[0],TV0],S,tw],[[TC[0],TV1],N,tw]];
tf.slice(0,2).forEach(([p,n,w])=>stages.forEach(([z0,z1])=>cuts.push(niche(p,n,box(w-1.2,z0,z1),.3))));
for(const [p,n] of tf)cuts.push(niche(p,n,round(1.2,17.3,19.2),.6));

let solid=union([nave,tower,stair,choirPart]).subtract(union(cuts));
// Aanbouwtje tegen de westgevel van het schip, naast de toren (foto zuidwest): 1,2 x 1,2 m, lessenaarsdak naar het westen.
const lean=trim(prism(rect(-9.9,-3.7,NU0+.1,TV0),B,G0+3.2),[[.6,0,G0+3.0+.6*-NU0]]);
solid=union([solid,lean]).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1,0 m buiten de gevels (modelcoördinaten): langs de zuid- en noordgevel van het schip, voor de toren, langs
// de koorgevels, voor de sluiting en voor de consistorie.
const gp=[[-5,-5.7],[0,-5.7],[5,-5.7],[-5,5.9],[0,5.9],[5,5.9],[-14.8,-1],[-14.8,1.5],...[[21,0.3],[14,5.0],[15,-4.3],[11,-11.6]].map(toNave)].map(([u,v])=>[+u.toFixed(2),+v.toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Nederlands Hervormde Kerk Kerkwijk',origin:O,xAxis:axis,groundOffsetMetres:-.4,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0297100000002138'],
  description:'Nederlands Hervormde Kerk aan het Kerkplein in Kerkwijk: romaans tufstenen schip (12e eeuw) met zes hoge rondboognissen per zijgevel onder een zadeldak, hoger laatgotisch koor met driezijdige sluiting, spitsboogvensters en lisenen, laatromaanse westtoren (rijksmonument 23606) met verdiepte velden, galmgaten en een ingesnoerde achtkante naaldspits, ronde traptoren met kegeldak tegen de noordkant van de toren, en een consistoriekamer met zadeldak tegen de zuidkant van het koor; oorsprong midden in het schip, x-as langs het schip naar het oosten.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:NZ,naveEavesNapM:[11.25,10.15],choirRidgeNapM:CZ,choirEavesNapM:[13.45,12.65],towerWallTopNapM:TT,spireBaseNapM:KZ,spireTopNapM:TOP,stairTurretTopNapM:18.6,consistoryRidgeNapM:KZ2,naveM:[17.3,10.1],choirM:[12.0,7.9],towerM:[5.35,4.7],naveRoofDeg:54.8,choirRoofDeg:54.5},
  sources:['https://www.archimon.nl/gelderland/kerkwijkherv.html','https://monumentenregister.cultureelerfgoed.nl/monumenten/23606','https://dbnl.org/tekst/verm127bomm02_01/verm127bomm02_01_0011.php','https://www.openstreetmap.org/way/56739696','https://commons.wikimedia.org/wiki/File:Kerkwijk_-_Hervormde_Kerk_(2).jpg','https://commons.wikimedia.org/wiki/File:Kerkwijk_NH_Kerk_(1).jpg','https://commons.wikimedia.org/wiki/File:Kerkwijk_NH_Kerk_(2).jpg','https://commons.wikimedia.org/wiki/File:NHkerkKerkwijk.JPG','https://commons.wikimedia.org/wiki/File:Overzicht_van_de_zuidoostgevel_-_Kerkwijk_-_20381879_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_van_de_zuidgevel_en_kerktoren_-_Kerkwijk_-_20381880_-_RCE.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0297100000002138','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
