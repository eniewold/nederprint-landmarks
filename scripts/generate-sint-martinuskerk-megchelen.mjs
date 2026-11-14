import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Martinuskerk in Megchelen (gemeente Oude IJsselstreek), rooms-katholieke kerk van 1934-1935 naar een ontwerp van
// Johannes Sluijmer (Wikipedia; de BAG noemt 1920), sinds 2018 onttrokken aan de eredienst. Vroeggotiserende driebeukige
// kruiskerk in schoon metselwerk: schip en zijbeuken onder één zadeldak dat boven de zijbeuken flauwer uitloopt, een lager
// dwarsschip met eigen zadeldak en topgevels met drie lancetten, een lage vleugel met zadeldak ten oosten van de zuidarm
// (sacristie), een klokgevel op de nok en een ongelede westtoren met een vierzijdige naaldspits; tegen de zuidkant van de
// toren een smalle traptoren met lessenaarsdak (foto's Commons). De kerk is één BAG-pand (1509100000188759).
// Gebouwstelsel: u langs de nok naar het oosten (8,0 graden linksom van RD-oost: 3D BAG-dakvlakken -7,8 tot -8,2 graden,
// BAG-langsgevels 7,0 tot 9,2 graden), v 90 graden linksom (noord); (u, v) = (0, 0) op RD 224378,0 / 428187,0, in het schip
// net voor de kruising, dat is ook de oorsprong van het model. Hoogtes in NAP. Maaiveld (AHN dtm_05m): NAP +17,07 tot +17,28
// rondom; het model staat op NAP +17,15 en de voet loopt door tot NAP +16,75.
const slug='sint-martinuskerk-megchelen',deg=8.0,rad=deg*Math.PI/180,G0=17.15,B=16.75;
const O=[224378.0,428187.0],axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0];
// Een dak dat naar de goot flauwer wordt (steil boven, flauw onder) is het maximum van twee vlakparen: twee afgesneden prisma's.
const kicked=(poly,top,steep,low)=>union([trim(prism(poly,B,top),steep),trim(prism(poly,B,top),low)]);

// Schip en zijbeuken (AHN-profielen over u -12 tot -1,5, rms < 0,1 m): nok op v = 0 en NAP +31,55 (3D BAG 31,56), helling 1,47
// (55,8 graden) tot de knik op |v| = 5,75 (NAP +23,10), daarna 0,5 (26,6 graden) tot de goot op de zijbeukmuren (|v| = 6,9,
// NAP +22,53). Het schip loopt van de toren (u = -13,4) tot de oostgevel op u = 11,2 (BAG); tussen zijbeuk en dwarsschip springt
// een travee uit tot |v| = 9,3 (BAG u -4,2 tot -1,4) onder hetzelfde flauwe dakvlak (goot NAP +21,33; AHN 22,0 op v = ±8).
const RZ=31.55,NK=1.47,KV=5.75,KZ=RZ-NK*KV,LK=.5,AV=6.9;
const naveP=[[-13.4,-AV],[-4.25,-AV],[-4.25,-9.3],[-1.4,-9.3],[-1.4,-AV],[11.2,-AV],[11.2,AV],[-1.4,AV],[-1.4,9.3],[-4.25,9.3],[-4.25,AV],[-13.4,AV]];
const nave=kicked(naveP,40,[[0,NK,RZ],[0,-NK,RZ]],[[0,LK,KZ+LK*KV],[0,-LK,KZ+LK*KV]]);

// Dwarsschip (BAG u -1,4 tot 12,1, v -13,45 tot 13,32): nok op u = 4,675 en NAP +28,08 (AHN-vlakken 1,38 en 1,346; 3D BAG
// 28,05-28,10), helling 1,36 (53,7 graden) tot de knikken op u = 0,28 en 9,0, daarna 0,57 (29,7 graden) tot de goten (west
// NAP +21,16, oost +20,43). De nok steekt tot |v| = 2,3 in het schipdak (AHN: 27,8 op v = ±2..6).
const TU=4.675,TZ=28.08,TK=1.36,TL=.57,TW0=.28,TE0=9.0;
const twz=TZ-TK*(TU-TW0),tez=TZ-TK*(TE0-TU);
const transP=[[-1.4,-13.45],[12.1,-13.45],[12.1,13.32],[-1.4,13.32]];
const transept=kicked(transP,40,[[TK,0,TZ-TK*TU],[-TK,0,TZ+TK*TU]],[[TL,0,twz-TL*TW0],[-TL,0,tez+TL*TE0]]);
// Hoekje tussen noordarm en oostgevel van het schip (BAG u 11,2 tot 12,9, v 4,43 tot 9,2), plat tot NAP +21,2 (AHN 21,1-21,7).
const corner=prism(rect(11.2,4.43,12.9,9.2),B,21.2);

// Sacristievleugel ten oosten van de zuidarm (BAG u 11,14 tot 18,05, v -11,8 tot -4,43): nok langs u op v = -8,1 en NAP +25,3,
// helling 1,4 (54,5 graden) tot 2,9 m van de nok, daarna 0,35 tot de goten op NAP +20,96 (AHN 21,0 op beide gootlijnen); de
// nok loopt in het oostdakvlak van het dwarsschip dood (u = 6,7). Oostgevel als topgevel met schoorsteen.
const WV=-8.1,WZ=25.3,WK=1.4,WD=2.9,WL=.35,wkz=WZ-WK*WD;
const wingP=[[6.5,-11.8],[18.05,-11.8],[18.05,-4.43],[6.5,-4.43]];
const wing=kicked(wingP,30,[[0,WK,WZ-WK*WV],[0,-WK,WZ+WK*WV]],[[0,WL,wkz-WL*(WV-WD)],[0,-WL,wkz+WL*(WV+WD)]]);

// Klokgevel op de nok van het schip (AHN-piek NAP +33,3 op u 8,5-9, v 0; foto's): een muurtje van 0,9 m dik en 1,8 m breed
// haaks op de nok met een zadeldakje tot NAP +33,8. Schoorstenen op de oostgevel van het schip (AHN 32,0) en op de topgevel van
// de sacristievleugel (AHN 25,8).
const bell=union([prism(rect(8.3,-.9,9.2,.9),28.5,32.9),hull([...at(rect(8.3,-.9,9.2,.9),32.89),[8.3,0,33.8],[9.2,0,33.8]])]);
const chimneys=union([prism(rect(10.6,-.45,11.5,.45),29.5,32.4),prism(rect(17.15,-8.55,18.05,-7.65),23.5,26.1)]);
// Topstukjes op de topgevels van het dwarsschip (foto's): 0,9 m breed met een spits dakje, 1,2 m boven de nok.
const finial=(v0,v1)=>union([prism(rect(TU-.45,v0,TU+.45,v1),26.5,28.7),hull([...at(rect(TU-.45,v0,TU+.45,v1),28.69),[TU,(v0+v1)/2,29.3]])]);
const finials=union([finial(-13.45,-12.55),finial(12.42,13.32)]);

// Steunberen (ortho en foto's): 0,8 m breed en 0,9 m diep, verjongend tot 0,5 m op z1 en daarna onder 45 graden tegen de muur.
// Aan de zijbeuken op de westhoek en tussen de twee travees (u -8,4), op de westhoek van de uitspringende travee, en aan de
// topgevels van het dwarsschip op de knikken van het dak.
const buttress=(u,v,n,z1,d0=.9,w=.8)=>{const [a,b]=unit(n),t=[-b,a],p=[];
  for(const [d,z] of [[d0,B],[.5,z1],[.02,z1+.48]])for(const s of [-w/2,w/2])for(const e of [-.3,d])p.push([u+s*t[0]+e*a,v+s*t[1]+e*b,z]);
  return hull(p)};
const buttresses=union([
  ...[-1,1].flatMap(s=>[buttress(-12.95,s*AV,[0,s],21.4),buttress(-8.4,s*AV,[0,s],21.4),buttress(-4.25,s*8.7,W,20.6)]),
  ...[-13.45,13.32].flatMap(v=>[buttress(TW0,v,[0,Math.sign(v)],21.4),buttress(TE0,v,[0,Math.sign(v)],21.4)])]);

// Toren (BAG u -18,25 tot -13,3, v -3,4 tot 3,5): muren tot NAP +34,45 (AHN-plat 34,6), een flauwe kraag naar de voet van de
// spits op NAP +35,0 en een vierzijdige naaldspits op een rechthoekige voet (AHN: u -17,65 tot -13,8, v -2,5 tot 2,5; hellingen
// 4,7 en 6,1) tot NAP +46,6. Het kruis is weggelaten (dunner dan 0,9 m).
const TR=rect(-18.25,-3.4,-13.3,3.5),TC=[-15.72,.05],SB=rect(-17.65,-2.45,-13.8,2.55),TE=34.45,SZ=35.0,TOP=46.6;
const tower=union([prism(TR,B,TE),hull([...at(TR,TE-.01),...at(SB,SZ)]),hull([...at(SB,SZ-.01),[TC[0],TC[1],TOP]])]);
// Traptoren tegen de zuidkant van de toren (BAG u -15,5 tot -13,45, v -4,75 tot -3,4) met een lessenaarsdak van 71 graden dat
// tegen de toren oploopt (AHN 28 op v = -4,5, 31,8 op v = -4): goot NAP +27,4, boven NAP +31,4.
const stair=trim(prism(rect(-15.5,-4.75,-13.3,-3.3),B,32),[[0,3.0,27.4+3.0*4.75]]);

// Vensters en deuren als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel verlaagd als
// de nis diep is, zodat het plafond onder 45 graden de muur in loopt.
const lancet=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-1.25*r],[0,z1],[-r,z1-1.25*r]]};
const square=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const arch=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=8;k++){const t=k/8*Math.PI;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Zijbeuken: per travee twee spitsboogvensters van 0,8 m (NAP +18,6 tot +21,5); in de uitspringende travee één venster.
for(const s of [-1,1])for(const u of [-10.7,-6.3])for(const d of [-.65,.65])cuts.push(niche([u+d,s*AV],[0,s],lancet(.8,18.6,21.5)));
for(const s of [-1,1])cuts.push(niche([-2.8,s*9.3],[0,s],lancet(.9,18.6,20.8)));
// Topgevels van het dwarsschip: drie lancetten, de middelste het hoogst (NAP +18,4 tot +25,4, zijlancetten tot +24,4).
for(const v of [-13.45,13.32]){const n=[0,Math.sign(v)];cuts.push(niche([TU,v],n,lancet(1.0,18.4,25.4)));for(const d of [-1.3,1.3])cuts.push(niche([TU+d,v],n,lancet(.9,18.4,24.4)))}
// Sacristievleugel: in de zuidgevel vier rechthoekige vensters (0,8 m, NAP +18,3 tot +19,8) en een deur bij het dwarsschip;
// een rondboogdeur in de noordgevel en een deur in de oostgevel.
for(const u of [13.6,14.75,15.9,17.05])cuts.push(niche([u,-11.8],S,square(.8,18.3,19.8),.3));
cuts.push(niche([12.5,-11.8],S,arch(1.0,G0,19.6),.35),niche([14.9,-4.43],N,arch(1.1,G0+.4,19.8),.35),niche([18.05,-9.6],E,arch(1.0,G0,19.4),.35));
// Toren: spitsboogdeur in de westgevel (2,4 m, tot NAP +21,0), op elke vrije gevel een smal venster halverwege (NAP +22,5 tot
// +25,5) en galmgaten onder de wijzerplaten: twee van 0,9 m in de westgevel, één van 1,2 m in de noord- en zuidgevel (NAP +29,3
// tot +31,6). De wijzerplaten zelf zijn weggelaten.
const tw=(v)=>[-18.25,v],tn=(u)=>[u,3.5],ts=(u)=>[u,-3.4];
cuts.push(niche(tw(TC[1]),W,lancet(2.4,G0,21.0),.45));
cuts.push(niche(tw(TC[1]),W,lancet(.8,22.5,25.5),.3),niche(tn(TC[0]),N,lancet(.8,22.5,25.5),.3),niche(ts(TC[0]),S,lancet(.8,23.5,26.0),.3));
for(const d of [-.75,.75])cuts.push(niche(tw(TC[1]+d),W,lancet(.9,29.3,31.6),.35));
cuts.push(niche(tn(TC[0]),N,lancet(1.2,29.3,31.6),.35),niche(ts(TC[0]),S,lancet(1.2,29.3,31.6),.35));

const solid=union([nave,transept,corner,wing,bell,chimneys,finials,buttresses,tower,stair]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,9 m buiten de gevels (modelcoördinaten): voor de toren, langs beide zijbeuken, voor beide topgevels van
// het dwarsschip en rond de sacristievleugel.
const gp=[[-19.0,-1.6],[-19.0,1.7],[-10.7,-7.7],[-6.3,-7.7],[-10.7,7.7],[-6.3,7.7],[2.5,-14.2],[7.5,-14.2],[2.5,14.1],[7.5,14.1],[15.3,-12.6],[18.8,-6.5]];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Martinuskerk Megchelen',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1509100000188759'],
  description:'Sint-Martinuskerk (RK, 1934-1935, J. Sluijmer) in Megchelen: driebeukige kruiskerk met schip en zijbeuken onder één zadeldak dat boven de zijbeuken flauwer uitloopt, uitspringende travees voor het dwarsschip, lager dwarsschip met topgevels met drie lancetten en topstukjes, sacristievleugel met zadeldak ten oosten van de zuidarm, klokgevel op de nok, steunberen en vensters als nissen; ongelede westtoren met vierzijdige naaldspits en een traptoren met lessenaarsdak; oorsprong in het schip voor de kruising, x-as langs de nok naar het oosten.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:RZ,naveRoofBreakNapM:+KZ.toFixed(2),aisleEavesNapM:+(KZ-LK*(AV-KV)).toFixed(2),transeptRidgeNapM:TZ,transeptEavesNapM:[+(twz-TL*(TW0+1.4)).toFixed(2),+(tez-TL*(12.1-TE0)).toFixed(2)],sacristyRidgeNapM:WZ,bellGableTopNapM:33.8,towerEavesNapM:TE,spireTopNapM:TOP,stairTurretTopNapM:31.4,naveRoofDeg:55.8,transeptRoofDeg:53.7,lengthM:36.3,transeptM:[13.5,26.8],towerM:[4.95,6.9]},
  sources:['https://nl.wikipedia.org/wiki/Sint-Martinuskerk_(Megchelen)','https://www.openstreetmap.org/way/270933442','https://www.wikidata.org/wiki/Q17048066','https://commons.wikimedia.org/wiki/File:2010-09-11_om_oij_megchelen_kat_kerk.JPG','https://commons.wikimedia.org/wiki/File:Megchelen,_de_Sint_Martinuskerk_foto4_2015-05-14_14.54.jpg','https://commons.wikimedia.org/wiki/File:H._Martinuskerk_Megchelen_(31).JPG','https://commons.wikimedia.org/wiki/File:H._Martinuskerk_Megchelen_(28).JPG','https://commons.wikimedia.org/wiki/File:H._Martinuskerk_Megchelen_(29).JPG','https://commons.wikimedia.org/wiki/File:2024-09-14_H._Martinuskerk_Megchelen_01.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1509100000188759','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
