import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Gereformeerde Kerk Onstwedde, Dorpsstraat 5 (gemeente Stadskanaal), Reliwiki 01113: kerk uit 1869 van de in 1835
// gestichte afgescheiden gemeente, in 1927 uitgebreid en verbouwd. Bakstenen schip onder een zadeldak met lisenen en
// spitsboogvensters; aan de straatkant (oostzuidoost) een voorgevel met hoekpostamenten en holle vleugelstukken naar een
// vierkante, half vóór de gevel staande toren met wit hoofdgestel, balustrade, een achtkante open lantaarn en een
// klokvormige achtkante spits met windhaan. Daarachter een dwarsschip onder een schilddak met drie spitsboogvensters per
// kopgevel, met in de oksels aan de voorkant twee lage portalen. Achter het dwarsschip, via een platte gang met lichtstraat,
// een zaal onder een zadeldak dwars op de as, een platte tussenbouw en een lange zaal (schuin, onder een zadeldak met een
// lessenaar aan de kop). Alles hoort bij BAG-pand 0037100000017695 en staat dus in het model.
// Stelsel: u langs de nok van het schip naar de toren (RD -23,8° vanaf oost, uit de BAG-gevels en de nokken in het
// AHN-DSM), v haaks naar het noordnoordoosten; (u, v) = (0, 0) op RD 265940 / 562000. De oorsprong van het model ligt in
// de kruising op (u, v) = (-1,14, 3,0); z boven NAP +4,7 (AHN-DTM rond de kerk 4,7..4,8, achter de zalen 4,5..4,6).
const slug='gereformeerde-kerk-onstwedde',B=-.3,G=4.7,U0=-1.14,V0=3.0,P0=[265940,562000],ANG=-23.8*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const O=[+(P0[0]+U0*axis[0]-V0*axis[1]).toFixed(3),+(P0[1]+U0*axis[1]+V0*axis[0]).toFixed(3)];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-G;

// Schip (BAG v -1,98 .. 8,0, voorgevel u 17,95): nok NAP +14,45 op v 3,0 (AHN-DSM 14,42..14,47), helling 0,74 (36,5°, AHN
// 0,72..0,74 per m), goot NAP +10,8 aan de muur. Het schip loopt door tot de nok van het dwarsschip.
const NV0=-1.98,NV1=8.0,NC=3.0,UF=17.95,NR=nap(14.45),NS=.74;
const nave=roofed(rect(U0,NV0,UF,NV1),[[0,NS,NR-NS*NC],[0,-NS,NR+NS*NC]]);
// Dwarsschip (BAG u -6,24 .. 3,96, v -7,58 .. 12,22): schilddak met de nok NAP +14,52 op u -1,14 (AHN 14,52), langsvlakken
// 0,72 (35,8°), kopschilden 0,88 (41,3°, AHN 0,87..0,88 per m) tot een goot van NAP +10,85 rondom.
const TU0=-6.24,TU1=3.96,TV0=-7.58,TV1=12.22,TR=nap(14.52),TS=.72,TE=TR-TS*(TU1-TU0)/2,TH=.88;
const transept=roofed(rect(TU0,TV0,TU1,TV1),[[TS,0,TR-TS*U0],[-TS,0,TR+TS*U0],[0,TH,TE-TH*TV0],[0,-TH,TE+TH*TV1]]);
// Lisenen van 0,7 m, 0,25 m uit de muur: twee per kopgevel van het dwarsschip, twee per zijgevel van het schip.
const lis=(u,v0,v1,z1)=>prism(rect(u-.35,v0,u+.35,v1),B,z1);
const lisenes=[...[-2.84,.56].flatMap(u=>[lis(u,TV0-.25,TV0+.1,TE-.3),lis(u,TV1-.1,TV1+.25,TE-.3)]),
  ...[9.64,13.44].flatMap(u=>[lis(u,NV0-.25,NV0+.1,nap(10.5)),lis(u,NV1-.1,NV1+.25,nap(10.5))])];
// Portalen in de oksels aan de voorkant (BAG 1,9 bij 1,85 m): lage aanbouw met een hoekschild tegen dwarsschip en schip,
// 0,7 per m (AHN: 8,5 bij de muren, 7,7 aan de voorkant), goot NAP +7,7.
const porchS=roofed(rect(TU1-.1,-3.83,5.84,NV0+.1),[[-.7,0,nap(9.0)+.7*TU1],[0,.7,nap(9.0)-.7*NV0]]);
const porchN=roofed(rect(TU1-.1,NV1-.1,5.78,9.97),[[-.7,0,nap(9.0)+.7*TU1],[0,-.7,nap(9.0)+.7*NV1]]);

// Voorgevel: hoekpostamenten van 1,15 m tot NAP +12,5 met een witte dekplaat tot 12,75 (kraag van 45°), en daartussen holle
// vleugelstukken die van NAP +12,1 aan het postament oplopen tot NAP +13,6 tegen de toren (foto's recht van voren).
const PW=1.15,PU0=UF-1.0,PU1=UF+.25;
const post=(v0,v1)=>union([prism(rect(PU0,v0,PU1,v1),B,nap(12.5)),hull([...rect(PU0,v0,PU1,v1).map(([x,y])=>[x,y,nap(12.35)]),
  ...rect(PU0-.15,v0-.15,PU1+.15,v1+.15).flatMap(([x,y])=>[[x,y,nap(12.5)],[x,y,nap(12.75)]])])]);
const posts=[post(NV0,NV0+PW),post(NV1-PW,NV1)];
// Toren (BAG 3,74 m breed, 2,36 m vóór de gevel; hier op de as van het schip): schacht u 16,61 .. 20,35 tot NAP +17,2.
const TW=3.74,TC=NC,QU0=20.35-TW,QU1=20.35,QV0=TC-TW/2,QV1=TC+TW/2;
const wing=(vPost,vTower)=>{const pts=[[vPost,nap(9.5)],[vPost,nap(12.1)]];for(let k=1;k<=12;k++){const th=k/12*Math.PI/2;
  pts.push([vPost+(vTower-vPost)*Math.sin(th),nap(13.6)-(nap(13.6)-nap(12.1))*Math.cos(th)])}pts.push([vTower,nap(9.5)]);
  return prism(pts,UF-.6,UF).rotate([90,0,90])};
const gableWings=[wing(NV0+PW-.05,QV0+.05),wing(NV1-PW+.05,QV1-.05)];
// Schacht, wit hoofdgestel (kraag tot 0,15 m buiten de schacht, NAP +17,2 .. 17,7) en de balustrade als dichte borstwering
// tot NAP +18,9 (de spijlen zijn op 1:1000 niet te printen).
const shaft=prism(rect(QU0,QV0,QU1,QV1),B,nap(17.2));
const cornice=union([hull([...rect(QU0,QV0,QU1,QV1).map(([x,y])=>[x,y,nap(17.05)]),...rect(QU0-.15,QV0-.15,QU1+.15,QV1+.15).flatMap(([x,y])=>[[x,y,nap(17.2)],[x,y,nap(17.7)]])]),
  prism(rect(QU0-.05,QV0-.05,QU1+.05,QV1+.05),nap(17.7),nap(18.9))]);
// Achtkante lantaarn (2,1 m over de vlakken) tot NAP +20,4, kroonlijst met kraag tot 2,5 m en NAP +20,84; klokvormige
// achtkante spits (breedtes over de vlakken van de foto recht van voren, 42 px/m op het torenvlak): 2,3 m op 20,84, 1,7 op
// 21,25, 1,0 op 21,84, 0,69 op 22,44, 0,5 op 23,03, 0,31 op 23,63 en de punt op NAP +24,3 (AHN-DSM 22,4 op 0,5 m;
// makelaar en windhaan weggelaten).
const TCU=(QU0+QU1)/2,oct=(w,z)=>{const r=w/2/Math.cos(Math.PI/8);return Array.from({length:8},(_,k)=>[TCU+r*Math.cos(Math.PI/8+k*Math.PI/4),TC+r*Math.sin(Math.PI/8+k*Math.PI/4),nap(z)])};
const lantern=union([hull([...oct(2.1,18.5),...oct(2.1,20.4)]),hull([...oct(2.1,20.3),...oct(2.5,20.5),...oct(2.5,20.84)])]);
const SP=[[20.84,2.3],[21.25,1.7],[21.84,1.0],[22.44,.69],[23.03,.5],[23.63,.31]];
const spire=union([...SP.slice(1).map(([z,w],k)=>hull([...oct(SP[k][1],SP[k][0]-(k?0:.05)),...oct(w,z)])),hull([...oct(.31,23.63),[TCU,TC,nap(24.3)]])]);

// Gang tussen dwarsschip en achterzaal (BAG u -9,5 .. -6,24): plat, NAP +7,3 aan de zuidkant en +7,74 aan de noordkant
// (AHN), met een lichtstraat van 1,4 m breed tot NAP +8,9 op de noordhelft (luchtfoto: glas, AHN 8,2..9,5).
const link=union([prism(rect(-8.75,-8.82,TU0+.1,0),B,nap(7.3)),prism(rect(-9.5,0,TU0+.1,8.09),B,nap(7.74)),
  roofed(rect(-8.3,.5,-6.9,5.5),[[1,0,nap(8.9)+7.6],[-1,0,nap(8.9)-7.6]]).trimByPlane([0,0,1],nap(7.5))]);
// Achterzaal (BAG u -17,71 .. -8,7; AHN-gevels v -9,0 .. 6,85): zadeldak dwars op de as, nok NAP +11,42 op u -13,2 (AHN
// 11,38..11,44), helling 0,49 (26°), goot NAP +9,2.
const WR=nap(11.42),WS=.49,WU=-13.2;
const backHall=roofed(rect(-17.71,-9.0,-8.7,6.85),[[WS,0,WR-WS*WU],[-WS,0,WR+WS*WU]]);
// Lange zaal: eigen stelsel (s, t) langs de lange gevels (RD 37,2°, BAG 31,79 bij 11,35 m), s = 0 op de zuidwestkop, t = 0
// op de noordwestgevel, t negatief naar het zuidoosten. Zadeldak met de nok NAP +11,45 op t -5,68 (AHN 11,4..11,5), helling
// 0,5 (26,6°), goot NAP +8,6, topgevels op s 3,25 en 27,8; aan de zuidwestkop een lessenaar van NAP +6,95 tot 7,8 (AHN).
const HA=[-34.97,-36.64],HANG=61.05,HL=11.35,HC=-HL/2,HR=nap(11.45),HS=.5;
const toUV=([s,t])=>{const c=Math.cos(HANG*Math.PI/180),d=Math.sin(HANG*Math.PI/180);return [HA[0]+s*c-t*d,HA[1]+s*d+t*c]};
const longHall=union([roofed(rect(3.25,-HL,27.8,0),[[0,HS,HR-HS*HC],[0,-HS,HR+HS*HC]]),
  roofed(rect(0,-HL,3.3,0),[[.26,0,nap(6.95)]])]).rotate([0,0,HANG]).translate([...HA,0]);
// Platte tussenbouw (BAG) tussen lange zaal, achterzaal en gang: NAP +7,53 (AHN 7,51..7,56).
const flatBlock=prism([toUV([27.7,0]),[-19.58,-8.82],[-5.95,-8.82],[-5.95,-17.71],toUV([27.7,-HL])],B,nap(7.53));

let solid=union([nave,transept,...lisenes,porchS,porchN,...posts,...gableWings,shaft,cornice,lantern,spire,link,backHall,longHall,flatBlock]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP; spitsboog met een top van 50°, rechthoekige
// deur met een bovenkant onder 50° naar binnen, zodat de nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const dd of [-.4,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const door=(c,n,w,z0,z1,depth=.3)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const [dd,zt] of [[-.4,z1+.48],[depth,z1-1.2*depth]])for(const [s,z] of [[-r,z0],[r,z0],[r,zt],[-r,zt]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const N_=[0,1],S_=[0,-1],E_=[1,0],cuts=[];
// Schip: drie traveeën per zijgevel met spitsboogvensters (de voorste blind met een klein raam erin), NAP 6,3 .. 9,6.
for(const u of [7.74,11.54,15.34])cuts.push(niche([u,NV0],S_,1.1,6.3,9.6),niche([u,NV1],N_,1.1,6.3,9.6));
// Dwarsschip: drie hoge spitsboogvensters per kopgevel (zuid: foto, noord: aangenomen gelijk), één in elke oostgevel.
for(const u of [-4.54,-1.14,2.26])cuts.push(niche([u,TV0],S_,1.7,6.5,10.1),niche([u,TV1],N_,1.7,6.5,10.1));
cuts.push(niche([TU1,-5.7],E_,1.2,6.5,9.8),niche([TU1,11.1],E_,1.0,6.5,9.8));
// Portalen: deur in de oostgevel.
cuts.push(door([5.84,-2.9],E_,1.0,4.8,7.0),door([5.78,8.98],E_,1.0,4.8,7.0));
// Toren: deur met wit kozijn, twee spitsboogvensters en daarboven één (foto recht van voren, 43,6 px/m op het torenvlak).
cuts.push(door([QU1,TC],E_,1.7,4.8,8.6),niche([QU1,TC-.67],E_,.65,10.2,13.2),niche([QU1,TC+.67],E_,.65,10.2,13.2),niche([QU1,TC],E_,.67,14.0,16.6));
// Lantaarn: rondboogvormige galmgaten in de acht zijden als nissen van 0,3 m.
for(let k=0;k<8;k++){const a=k*Math.PI/4,n=[Math.cos(a),Math.sin(a)];cuts.push(niche([TCU+1.05*n[0],TC+1.05*n[1]],n,.55,19.0,20.15,.3))}
solid=solid.subtract(union(cuts)).translate([-U0,-V0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6..1 m buiten de gevels van kerk en toren (AHN-DTM 4,7..4,8); de zalen erachter liggen op 4,5..4,6
// en zakken met de voet al iets in. groundOffset -0,45: met -0,3 lag de voet in de exportcontrole maar 0,40 m (mediaan)
// onder het PDOK-maaiveld, omdat het terrein onder de zalen lager ligt.
const gp=[[21.2,1.5],[21.2,4.5],[18.8,-2.8],[18.8,8.8],[11.5,-2.8],[11.5,8.8],[6.6,-3.0],[6.6,9.0],[-1.1,-8.4],[-1.1,13.0],[-4.5,-8.4],[-4.5,13.0]].map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Gereformeerde Kerk Onstwedde',origin:O,xAxis:axis,groundOffsetMetres:-.45,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0037100000017695'],description:'Kerk uit 1869 (uitgebreid 1927) met schip, dwarsschip onder een schilddak, voorgevel met holle vleugelstukken en een toren met balustrade, achtkante lantaarn en klokvormige spits; daarachter een gang, een achterzaal, een platte tussenbouw en een lange zaal; oorsprong in de kruising, X-as langs de nok naar de toren (oostzuidoost).',realWorld:{groundNapM:G,naveRidgeNapM:14.45,naveEaveNapM:10.8,transeptRidgeNapM:14.52,transeptEaveNapM:10.85,towerCorniceNapM:17.7,balustradeNapM:18.9,lanternTopNapM:20.84,spireTopNapM:24.3,backHallRidgeNapM:11.42,longHallRidgeNapM:11.45,naveM:[19.1,9.98],transeptM:[10.2,19.8],built:1869,extended:1927,reliwiki:'01113'},sources:['https://reliwiki.nl/index.php/Onstwedde,_Dorpsstraat_5_-_Gereformeerde_Kerk','https://commons.wikimedia.org/wiki/File:Onstwedde_-_gereformeerde_kerk_(1).jpg','https://commons.wikimedia.org/wiki/File:Onstwedde_-_gereformeerde_kerk_(2).jpg','https://commons.wikimedia.org/wiki/File:Gereformeerde_Kerk_Onstwedde_(30750734542).jpg','https://www.openstreetmap.org/way/286378302','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0037100000017695','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
