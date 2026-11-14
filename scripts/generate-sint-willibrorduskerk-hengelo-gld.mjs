import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Willibrorduskerk in Hengelo (Gld), Spalstraat 36: rooms-katholieke waterstaatskerk uit 1842-1843 naar ontwerp van
// H. Bauer, in 1924 verbouwd door H.C.M. van Beers; rijksmonument 514915. Een pseudobasiliek met de pastorie in het verlengde
// van het koor (west) onder één zadeldak van 37 graden: leien boven de kerk, pannen boven de pastorie, die aan de westkant in een
// schild eindigt. Aan de oostkant de voorgevel (topgevel) met een risalerende vierkante klokkentoren van drie geledingen
// (waterlijsten, gekoppelde rondboogvensters, galmgaten), een laag tentdak met een achtzijdige leien lantaarn en een
// achtzijdige naaldspits met ingesnoerde voet (1884/1922), en een portaal uit de jaren twintig met een spitse topgevel. Langs
// de zijgevels zes kerktraveeën met spitsboogvensters tussen steunberen die naar boven verjongen, de pastorie met twee lagen
// schuiframen; aan de zuidkant drie lage aanbouwen met platte daken (Rijksmonumentenregister, Wikipedia, RCE-foto's 2003 en
// Commons-foto's 2011/2020). Eén BAG-pand (1876100000032787) voor kerk, toren en pastorie; het zuidelijke buurpand
// 1876100000032786 (1956) is een ander gebouw.
// Gebouwstelsel: u langs de nok naar het oosten (9,1 graden linksom van RD-oost: AHN-dakvlakken en de BAG-noordgevel,
// 9,14 graden), v 90 graden linksom (noord); (u, v) = (0, 0) op RD 218266,0 / 451661,0, dat is ook de oorsprong van het model.
// De nok ligt op v = 1,8. Hoogtes in NAP. Maaiveld (AHN dtm_05m): NAP +14,1 tot +14,35 rondom; het model staat op NAP +14,2
// en de voet loopt door tot NAP +13,8.
const slug='sint-willibrorduskerk-hengelo-gld',deg=9.1,rad=deg*Math.PI/180,G0=14.2,B=13.8;
const C0=[218266.0,451661.0],ax=[Math.cos(rad),Math.sin(rad)];
const O=C0,axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0];

// Schip en pastorie: BAG-contour u -19,86 tot 20,24, v -6,2 tot 9,8 (rechthoek, 40,1 x 16,0 m). Zadeldak met de nok op v = 1,8
// en NAP +26,92 (AHN: vlakken met helling 0,756 aan beide kanten, rms 0,05 m; 3D BAG nok 26,92), goten op NAP +20,87. Aan de
// westkant (pastorie) een schild met dezelfde helling vanaf NAP +21,0 op de westgevel (AHN-profiel langs de nok: 0,75 per m,
// de nok begint op u = -12,0).
const UW=-19.86,UE=20.24,VS=-6.2,VN=9.8,RV=1.8,RZ=26.92,K=0.756,HZ=21.0;
const roof=(d=0)=>[[0,K,RZ+d-K*RV],[0,-K,RZ+d+K*RV]];
const hip=[K,0,HZ-K*UW];
const body=trim(prism(rect(UW,VS,UE,VN),B,RZ+1),[...roof(),hip]);
// Oostgevel: topgevel 0,5 m dik met een rand 0,3 m boven het dak; naast de toren springen twee muurdelen 0,25 m voor (BAG, v -2,27
// tot -0,61 en 4,15 tot 5,8) en de hoeken hebben lisenen van 0,9 m tot de goot.
const gable=union([trim(prism(rect(UE-.5,VS,UE,VN),B,RZ+1),roof(.3)),
  ...[[-2.27,-.58],[4.15,5.8]].map(([v0,v1])=>trim(prism(rect(UE-.1,v0,UE+.26,v1),B,RZ+1),roof(.3))),
  prism(rect(UE-.1,VS,UE+.25,VS+.9),B,20.87),prism(rect(UE-.1,VN-.9,UE+.25,VN),B,20.87)]);
// Schoorsteen van de pastorie op de nok bij het schild (foto's; AHN-piek 27,05 op u = -13).
const chimney=prism(rect(-12.95,RV-.45,-12.05,RV+.45),25,27.75);

// Steunberen tussen de zes kerktraveeën (luchtfoto: steek 4,85 m, de eerste op de grens met de pastorie), aan beide zijgevels:
// 0,9 m breed, 0,75 m diep aan de voet, verjongend tot 0,45 m op NAP +19,6 en dan onder 45 graden tegen de muur tot NAP +20,05.
const BU=[-9.2,-4.35,0.5,5.35,10.2,15.05];
const buttress=(u,v,s)=>hull([...at(rect(u-.45,v,u+.45,v+s*.75),B),...at(rect(u-.45,v,u+.45,v+s*.45),19.6),...at(rect(u-.45,v,u+.45,v+s*.01),20.05)]);
const buttresses=union(BU.flatMap(u=>[buttress(u,VN-.05,1),buttress(u,VS+.05,-1)]));

// Toren: BAG-uitsprong en AHN boven NAP +30 (u 16,9 tot 21,73, v -0,51 tot 4,09) → vierkant van 4,77 m, u 16,95 tot 21,72 en
// v -0,58 tot 4,15. Drie geledingen met waterlijsten op NAP +24,4 en +29,8, een kroonlijst tot NAP +33,35 (foto's: 19,15 m boven
// het maaiveld; AHN-vlak 33,0-33,5), een laag tentdak tot NAP +34,7, een achtzijdige leien lantaarn van 3,0 m tot NAP +37,5 (AHN:
// 3,0-3,05 m breed tussen 34 en 37,4) en een achtzijdige naaldspits met een ingesnoerde voet (3,0 → 2,0 m tot NAP +39,6; AHN
// 2,1 m op 38-39) tot NAP +48,4 (top geschat uit drie foto's; het AHN ziet de dunne naald tot 40,9). Haan en kruis zijn
// weggelaten (dunner dan 0,9 m).
const TU0=16.95,TU1=21.72,TV0=-0.58,TV1=4.15,TC=[(TU0+TU1)/2,(TV0+TV1)/2],TOP=33.35;
const sq=(e)=>rect(TU0-e,TV0-e,TU1+e,TV1+e);
const band=(z,e=.15)=>hull([...at(sq(0),z-.3),...at(sq(e),z-.15),...at(sq(e),z+.05),...at(sq(0),z+.2)]);
const oct=(flat)=>circle(TC,flat/Math.cos(Math.PI/8),8,Math.PI/8);
const tower=union([prism(sq(0),B,TOP-.4),band(24.4),band(29.8),
  hull([...at(sq(0),TOP-.45),...at(sq(.25),TOP-.2),...at(sq(.25),TOP)]),
  hull([...at(sq(.25),TOP-.01),...at(oct(3.0),34.7)]),
  prism(oct(3.0),34.69,37.5),
  hull([...at(oct(3.0),37.49),...at(oct(2.0),39.6)]),
  hull([...at(oct(2.0),39.59),[TC[0],TC[1],48.4]])]);
// Portaal uit de jaren twintig tegen de oostkant van de toren: 3,0 m breed, 0,6 m diep, muren tot NAP +18,8 en een spitse
// topgevel tot NAP +20,6 (foto's; het AHN ziet het niet).
const PV=TC[1],PW=1.485,PK=1.8/PW;
const porch=trim(prism(rect(TU1-.1,PV-PW,TU1+.58,PV+PW),B,21),[[0,PK,20.6-PK*PV],[0,-PK,20.6+PK*PV]]);

// Aanbouwen aan de zuidkant met platte daken (BAG-contour, hoogte uit AHN en 3D BAG): bij de pastorie (één laag, NAP +18,27),
// een lage gang in het midden (NAP +16,4) en bij de kerk (NAP +16,87).
const annexes=union([prism(rect(-19.85,-10.8,-14.95,VS+.05),B,18.27),prism(rect(-5.75,-8.1,4.35,VS+.05),B,16.4),prism(rect(4.35,-10.69,10.49,VS+.05),B,16.87)]);

// Vensters en deuren als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel verlaagd als
// de nis diep is, zodat het plafond onder 45 graden de muur in loopt.
const lancet=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-1.25*r],[0,z1],[-r,z1-1.25*r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const box=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Kerk: in elke travee een spitsboogvenster van 1,5 m (NAP +17,2 tot +20,2), aan beide zijgevels.
const bays=[-6.78,-1.93,2.93,7.78,12.63,17.6];
for(const u of bays)cuts.push(niche([u,VN],N,lancet(1.5,17.2,20.2)),niche([u,VS],S,lancet(1.5,17.2,20.2)));
// Pastorie: drie assen met schuiframen op twee lagen (begane grond NAP +15,1 tot +17,1, verdieping +18,4 tot +20,0); aan de
// zuidkant zit de westelijke as van de begane grond achter de aanbouw. Westgevel: vijf assen, de middelste met de deur.
const pas=[-17.6,-14.0,-10.4];
for(const u of pas){cuts.push(niche([u,VN],N,box(1.1,15.1,17.1),.3),niche([u,VN],N,box(1.0,18.4,20.0),.3),niche([u,VS],S,box(1.0,18.4,20.0),.3));
  if(u>-15)cuts.push(niche([u,VS],S,box(1.1,15.1,17.1),.3))}
for(const v of [-4.6,-1.4,1.8,5.0,8.2]){cuts.push(niche([UW,v],W,v===1.8?box(1.2,14.2,16.9):box(1.1,15.1,17.1),.3),niche([UW,v],W,box(1.0,18.4,20.0),.3))}
// Oostgevel: een lancetvenster naast de toren aan beide kanten.
for(const v of [-4.0,7.6])cuts.push(niche([UE,v],E,lancet(1.0,16.7,20.0)));
// Toren: gekoppelde rondboogvensters in de tweede geleding (oost, noord en zuid; boven het dak) en galmgaten in de derde (vier
// kanten), 0,7 m breed; de deur in het portaal als spitsboog van 1,5 m.
const tw=[[[TU1,TC[1]],E,TC[1]],[[TC[0],TV1],N,TC[0]],[[TC[0],TV0],S,TC[0]],[[TU0,TC[1]],W,TC[1]]];
for(const [[u,v],n] of tw)for(const d of [-.75,.75]){const p=n[0]?[u,v+d]:[u+d,v];
  if(n!==W)cuts.push(niche(p,n,round(.7,n===E?25.4:26.0,28.6)));
  cuts.push(niche(p,n,round(.7,30.4,32.7)))}
cuts.push(niche([TU1+.58,PV],E,lancet(1.5,14.2,18.0),.45));

const solid=union([body,gable,chimney,buttresses,tower,porch,annexes]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1,2 m buiten de gevels (modelcoördinaten): langs de noordgevel, op de zuidplaats tussen de aanbouwen, voor
// de toren aan de Spalstraat en langs de westgevel van de pastorie.
const gp=[[-17.6,10.7],[-10.4,10.7],[-1.9,11.0],[7.8,11.0],[17.6,11.0],[-17.4,-11.6],[-12.0,-7.0],[-1.9,-8.9],[17.6,-7.2],[22.9,-3.0],[23.1,1.8],[22.9,6.6],[-20.7,-3.0],[-20.7,5.0]];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Willibrorduskerk Hengelo (Gld)',origin:O,xAxis:axis,groundOffsetMetres:-.4,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1876100000032787'],
  description:'Sint-Willibrorduskerk (1843, H. Bauer; verbouwd 1924) aan de Spalstraat in Hengelo (Gld): waterstaatse pseudobasiliek met de pastorie in het verlengde onder één zadeldak met een schild in het westen, zes traveeën met spitsboogvensters als nissen tussen verjongende steunberen, en aan de oostkant de topgevel met een vierkante toren van drie geledingen (waterlijsten, rondboogvensters, galmgaten), tentdak, achtzijdige lantaarn en ingesnoerde achtzijdige naaldspits, portaal met spitse topgevel en drie lage aanbouwen aan de zuidkant; oorsprong midden in het schip, x-as langs de nok naar het oosten.',
  realWorld:{groundNapM:G0,baseNapM:B,ridgeNapM:RZ,eavesNapM:20.87,hipEavesNapM:HZ,towerCorniceNapM:TOP,lanternTopNapM:37.5,spireTopNapM:48.4,bodyM:[40.1,16.0],towerM:[4.77,4.77],roofSlopeDeg:37.1,built:1843},
  sources:['https://nl.wikipedia.org/wiki/Sint_Willibrorduskerk_(Hengelo_(Gelderland))','https://monumentenregister.cultureelerfgoed.nl/monumenten/514915','https://www.openstreetmap.org/way/257463636','https://commons.wikimedia.org/wiki/File:Hengelo_Gld,_de_Sint-Willibrorduskerk_RM514915_IMG_4836_2020-04-19_14.06.jpg','https://commons.wikimedia.org/wiki/File:Hengelo,_kerk_Heilige_Wiilibrord_foto2_2011-03-02_12.31.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_toren,_overzicht_westgevel_-_Hengelo_-_20325328_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_overzicht_noordgevel_-_Hengelo_-_20325329_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_overzicht_zuidgevel_-_Hengelo_-_20325330_-_RCE.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1876100000032787','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
