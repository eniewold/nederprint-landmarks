import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Vrije Baptisten Gemeente Bethel, Hessenweg 84 in Hattem (geen monument). BAG-bouwjaar 1920; het huidige complex is grotendeels
// van de forse uitbreiding/nieuwbouw van 2003 (architect De Velde-Dekkers, Kampen; Reliwiki). Kern is een vierkante kerkzaal onder
// een rood pannen tentdak (mansardvorm: steile vlakken van 52 graden rond een plat middenstuk), met aan de oostkant een uitgebouwde
// erker met drie hoge vensters tussen roze penanten, die als een platte dakkapel in het tentdak snijdt (foto's Reliwiki). Aan de
// noordkant een vleugel met een rood zadeldak (oost-west, dakramen op het noordvlak), daartussen een platte strook met drie
// lichtkoepels. Om de zaal heen platte bouwdelen: in het westen de grote zaal van 2003 met een glazen lichtband onder de dakrand,
// in het zuiden een strook met gekleurde vensters en de dubbele entreedeur, in het zuidoosten een schuin geplaatste platte vleugel en
// in het noorden een lage platte strook. Eén BAG-pand (0244100000001529) voor alles.
// Gebouwstelsel: u langs de noordgevel naar het oosten (-6,95 graden in RD: BAG-noordgevel, nok van het zadeldak en randen van het
// tentdak in de 3D BAG -6,9 tot -7,1 graden), v 90 graden linksom; (u, v) = (0, 0) op de zuidwesthoek van de BAG-contour, RD
// 200161,37 / 498509,45. De oorsprong van het model ligt op (u, v) = (24, 10) in de kerkzaal. Hoogtes in NAP; het maaiveld (AHN
// dtm_05m) ligt rondom op NAP +3,9 tot +4,1; het model staat op NAP +4,0 en de voet loopt door tot NAP +3,7.
const slug='vrije-baptisten-gemeente-bethel-hattem',deg=-6.95,rad=deg*Math.PI/180,G0=4.0,B=3.7,U0=24,V0=10;
const C0=[200161.37,498509.45],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
// Convexe veelhoek (tegen de klok in) d naar buiten verschoven.
const grow=(poly,d)=>poly.map((p,i)=>{const a=poly[(i+poly.length-1)%poly.length],b=poly[(i+1)%poly.length];
  const n1=unit([p[1]-a[1],a[0]-p[0]]),n2=unit([b[1]-p[1],p[0]-b[0]]),m=unit([n1[0]+n2[0],n1[1]+n2[1]]),c=m[0]*n1[0]+m[1]*n1[1];
  return [p[0]+m[0]*d/c,p[1]+m[1]*d/c]});
// Platte daklijst: kraag van 45 graden onder de rand die d uitsteekt, met een boeiboord van h tot de dakhoogte z.
const fascia=(poly,z,d=.3,h=.45)=>{const o=grow(poly,d);return hull([...at(poly,z-h-d),...at(o,z-h),...at(o,z)])};

// Kerkzaal met tentdak (3D BAG LoD2.2, rmse 0,19 m, AHN4 2022; AHN-DSM per 0,5 m bevestigt): grondvlak u = 17,3 tot 30,9,
// v = 2,95 tot 15,8; plat middenstuk op NAP +12,12 over u = 20,2 tot 27,53, v = 5,9 tot 11,82. Zuid- en westvlak beginnen op de
// platte daken ernaast (NAP +8,41, helling 1,25 en 1,27), het noordvlak loopt door tot NAP +7,1 op v = 15,77 (helling 1,27), het
// oostvlak tot het dak van de erker (NAP +9,78 op u = 29,38, helling 1,29).
const hallPlanes=[[0,1.25,8.41-1.25*2.95],[0,-1.27,7.1+1.27*15.77],[1.27,0,8.41-1.27*17.32],[-1.287,0,9.78+1.287*29.38]];
const hall=trim(prism(rect(17.3,2.95,30.9,15.8),B,12.12),hallPlanes);
// Oosterker (3D BAG: plat dak NAP +9,8 over u = 29,3 tot 31,05, v = 4,9 tot 14,7): drie hoge vensters tussen roze penanten van
// 0,3 m (foto's Reliwiki), vensters 1,4 m breed van NAP +4,6 tot +9,1.
const BAYU=31.0,bay=union([prism(rect(29.2,4.9,BAYU,14.7),B,9.8),fascia(rect(29.2,4.9,BAYU,14.7),9.8,.25,.35)]);
const piers=[];for(const v of [4.9,8.15,11.45,14.4])piers.push(prism(rect(BAYU-.05,v,BAYU+.3,v+.3),B,9.45));

// Noordvleugel met zadeldak (3D BAG: u = 18,5 tot 30,8, v = 18,13 tot 25,2; nok NAP +11,78 op v = 21,68, goten NAP +7,1 aan
// beide kanten, helling 1,32 en 1,37). Overstek van 0,3 m met een kraag; topgevels aan de west- en oostkant.
const WG=rect(18.45,18.15,30.8,25.2),RV=21.68,RZ=11.78,K=1.34;
const wingPlanes=[[0,K,RZ-K*RV],[0,-K,RZ+K*RV]];
const wingOver=rect(18.45,17.85,30.8,25.5);
const wing=union([trim(prism(WG,B,RZ+1),wingPlanes),trim(hull([...at(WG,7.0-.6),...at(wingOver,7.0-.3),...at(wingOver,RZ+1)]),wingPlanes)]);
// Dakramen op het noordvlak (luchtfoto: u = 26,3 en 28,1): 1,0 x 1,2 m, 0,25 m boven het dakvlak.
const skylightSlope=(cu,cv)=>trim(prism(rect(cu-.5,cv-.6,cu+.5,cv+.6),9,13),[[0,-K,RZ+K*RV+.25]]);
const wingLights=[skylightSlope(26.3,23.1),skylightSlope(28.1,23.1)];

// Platte strook tussen zaal en noordvleugel (3D BAG NAP +7,12, v = 15,74 tot 18,15) met drie lichtkoepels (luchtfoto u = 21,8,
// 24,2 en 26,3): 1,2 m in het vierkant, 0,5 m hoog met schuine randen.
const strip=prism(rect(18.2,15.74,30.85,18.3),B,7.12);
const dome=(cu,cv)=>hull([...at(rect(cu-.6,cv-.6,cu+.6,cv+.6),7.0),...at(rect(cu-.6,cv-.6,cu+.6,cv+.6),7.32),...at(rect(cu-.35,cv-.35,cu+.35,cv+.35),7.6)]);
const domes=[dome(21.8,16.95),dome(24.2,16.95),dome(26.3,16.95)];

// Westzaal van 2003 (BAG-contour, 3D BAG plat dak NAP +8,42) met een boeiboord van 0,3 m; zuidstrook voor de kerkzaal (NAP +8,41,
// v = 1,05 tot 4,95, tot u = 32,4); lage noordstrook (NAP +7,15, u = -1,29 tot 18,93, v = 19,15 tot 25,11); zuidoostvleugel (NAP
// +7,2, schuin op -18,7 graden; BAG-hoekpunten).
const WH=[[0,0],[9.71,1.07],[18.5,1.06],[18.5,19.15],[-1.24,19.18],[-1.23,17.66],[-.31,17.64]];
const west=union([prism(WH,B,8.42),fascia([[0,0],[9.71,1.07],[9.71,19.15],[-.31,19.15]],8.42),fascia(rect(9.71,1.06,18.5,19.15),8.42)]);
const SS=rect(17.3,1.05,32.4,4.95),south=union([prism(SS,B,8.41),fascia(rect(18.5,1.05,32.4,4.95),8.41)]);
const NS=rect(-1.29,19.1,18.93,25.11),north=union([prism(NS,B,7.15),fascia(NS,7.15,.25,.35)]);
const SE=[[25.29,1.0],[36.65,-2.85],[39.31,4.99],[31.18,7.74]],east=union([prism(SE,B,7.2),fascia(SE,7.2,.25,.35)]);

// Vensters, deuren en de lichtband als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt.
const box=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const niche=([u,v],n,prof,depth=.35,front=.15)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
const along=(p,q,f)=>[p[0]+(q[0]-p[0])*f,p[1]+(q[1]-p[1])*f];
const outward=(p,q)=>[q[1]-p[1],p[0]-q[0]];
const cuts=[];
// Westzaal: glazen lichtband van NAP +6,85 tot +7,6 onder de dakrand langs de zuid- en westgevel (foto Reliwiki 'Bethelkerk 005'),
// in vakken van circa 2,2 m tussen witte stijlen van 0,4 m; in de westgevel een glazen deur van 1,8 m (NAP +4,0 tot +6,4).
// Op de hoeken blijft een penant van 0,9 m staan.
const band=(p,q)=>{const L=Math.hypot(q[0]-p[0],q[1]-p[1]),f0=.7/L,k=Math.max(1,Math.round((L-1.4)/2.6)),seg=(L-1.4)/k;
  for(let i=0;i<k;i++){const c=along(p,q,f0+(1-2*f0)*(i+.5)/k);cuts.push(niche(c,outward(p,q),box(seg-.4,6.85,7.6)))}};
band([0,0],[9.71,1.07]);band([9.71,1.07],[17.3,1.06]);band([-.31,17.64],[0,0]);
cuts.push(niche(along([-.31,17.64],[0,0],.2),outward([-.31,17.64],[0,0]),box(1.8,4.0,6.4)));
// Zuidstrook: dubbele glazen deur van 1,8 m (NAP +4,0 tot +6,4) en twee gekleurde vensters van 0,9 m (NAP +5,0 tot +6,6);
// zuidoostvleugel: drie vensters van 0,9 m in de zuidwestgevel en een deur aan de oostkant.
cuts.push(niche([19.6,1.05],S,box(1.8,4.0,6.4)),niche([22.0,1.05],S,box(.9,5.0,6.6)),niche([23.8,1.05],S,box(.9,5.0,6.6)));
for(const f of [.25,.5,.75])cuts.push(niche(along(SE[0],SE[1],f),outward(SE[0],SE[1]),box(.9,5.0,6.6)));
cuts.push(niche(along(SE[1],SE[2],.5),outward(SE[1],SE[2]),box(1.2,4.0,6.3)));
// Oosterker: drie hoge vensters tussen de penanten.
for(const v of [6.53,9.8,12.93])cuts.push(niche([BAYU,v],E,box(1.4,4.6,9.1)));
// Noordvleugel: een venster van 1,0 m in elke topgevel (NAP +8,0 tot +9,6) en twee vensters van 1,0 m in de oostgevel eronder.
cuts.push(niche([30.8,RV],E,box(1.0,8.0,9.6)),niche([18.45,RV],W,box(1.0,8.0,9.6)));
for(const v of [19.6,23.8])cuts.push(niche([30.8,v],E,box(1.0,5.0,6.4)));

const solid=union([hall,bay,...piers,wing,...wingLights,strip,...domes,west,south,north,east]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1,0 m buiten de gevels (modelcoördinaten): langs de zuidgevel, voor de zuidoostvleugel, langs de oostgevel,
// langs de noordgevel en voor de westgevel.
const gp=[[4,-.4],[14,.2],[22,.2],[30,-.5],[37,-4],[40.3,4.6],[32,10],[31.8,21],[24,26.1],[8,26],[-2.1,22],[-1.1,9]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Vrije Baptisten Gemeente Bethel Hattem',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0244100000001529'],
  description:'Kerkgebouw Bethel van de Vrije Baptisten Gemeente aan de Hessenweg in Hattem (1920, forse uitbreiding 2003): vierkante kerkzaal onder een rood tentdak met plat middenstuk en een oosterker met drie hoge vensters tussen penanten, een noordvleugel met zadeldak en dakramen, een platte tussenstrook met lichtkoepels, en platte bouwdelen eromheen (westzaal met lichtband, zuidstrook met entree en gekleurde vensters, schuine zuidoostvleugel, noordstrook); oorsprong in de kerkzaal, x-as langs de noordgevel naar het oosten.',
  realWorld:{groundNapM:G0,baseNapM:B,hallTopNapM:12.12,hallEavesNapM:8.41,bayRoofNapM:9.8,wingRidgeNapM:RZ,wingEavesNapM:7.1,westHallRoofNapM:8.42,northStripNapM:7.15,southEastWingNapM:7.2,complexM:[40.6,28.0],built:1920,extended:2003},
  sources:['https://reliwiki.nl/index.php/Hattem,_Hessenweg_84_-_Bethel','https://www.openstreetmap.org/way/271963665','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0244100000001529','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
