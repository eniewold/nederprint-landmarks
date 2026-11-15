import {union,hull,prism,rect,circle,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Ontmoetingskerk Zuidwolde (Boterdiep Westzijde 50, gemeente Het Hogeland): gereformeerde zaalkerk uit 1908, waarschijnlijk
// naar ontwerp van Y. van der Veen, rijksmonument 510683; sinds 2021 verkocht aan een particulier. Bruine bakstenen zaal onder
// een wolfdak van blauwe Friese pannen, aan de straatkant (zuidoost) een rechte topgevel met hoekpilasters, een middenrisaliet
// met portiek en een vierkante dakruiter (bakstenen onderbouw, houten klokkenverdieping met twee galmgaten per zijde,
// achtkante leien spits). Langsgevels door pilasters in vijf velden met elk twee rondboogvensters, bakgoot op klossen. Achter
// (noordwest) een rechthoekige apsis onder een lessenaarsdak met een rond venster erboven. Tegen de zuidwestgevel een lage
// aanbouw met platte daken (jaren twintig, zestig en tachtig).
// Stelsel: u langs de nok naar de voorgevel (zuidoost, -36,75° vanaf oost; BAG-langsgevels -36,67° en -36,7°, 3D BAG-nok
// -36,8°), v haaks naar het noordoosten; (0, 0) op RD 235346,6 / 586635,49, het midden van de zaal. z boven NAP +0,1
// (AHN-DTM rond de kerk -0,1..+0,4).
const slug='ontmoetingskerk-zuidwolde',B=-.45,G=.1,O=[235346.6,586635.49],ANG=-36.75*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const oct=(c,rin,z)=>circle(c,rin/Math.cos(Math.PI/8),8,Math.PI/8).map(([x,y])=>[x,y,z]);
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);

// Zaal (BAG: u -11,92 .. 11,92, v -6,2 .. 6,2): zadeldak met de nok op NAP +13,3 (3D BAG 13,30..13,33, AHN 13,1..13,3) midden
// boven de gevels, helling 1,07 per m (46,9°; 3D BAG op beide vlakken 46,9°), goot daardoor op NAP +6,67 (3D BAG 6,64..6,72).
// Achter een wolfeind van 1,14 per m (48,7°; 3D BAG) dat op NAP +10,3 begint 0,28 m buiten de achtergevel; het raakt de nok
// op u -9,57 (3D BAG -9,57).
const K=1.07,R=nap(13.3),KW=1.14,cW=nap(10.3)+KW*12.2;
const hall=roofed(rect(-11.92,-6.2,11.92,6.2),[[0,K,R],[0,-K,R],[KW,0,cW]]);
// Voorgevel als rechte topgevel, 0,5 m dik, 0,25 m boven de dakvlakken, met een vlakke schouder op NAP +8,24 tussen de
// hoekpilaster en de dakrand (Commons-foto recht van voren, schaal 56,9 px/m op de gevelbreedte: schouder 7,96 m boven het
// maaiveld, 4,96 m uit het midden).
const FG=[11.42,11.92];
const frontGable=union([roofed(rect(FG[0],-6.2,FG[1],6.2),[[0,K,R+.25],[0,-K,R+.25]]),prism(rect(FG[0],-6.2,FG[1],6.2),B,nap(8.24))]);
// Hoekpilasters (register: op de hoeken bakstenen pilasters met natuurstenen bekroning; foto 0,7 m breed, hier 0,9 m):
// 0,15 m uit beide gevels, voor tot NAP +8,95 (foto 8,75 m boven het maaiveld), achter tot net boven de goot (geschat).
const pil=(u0,u1,v0,v1,top)=>union([prism(rect(u0,v0,u1,v1),B,top-.25),hull([...at(rect(u0,v0,u1,v1),top-.3),...at(rect(u0-.08,v0-.08,u1+.08,v1+.08),top-.22),...at(rect(u0-.08,v0-.08,u1+.08,v1+.08),top)])]);
const cornerPils=[[11.17,12.07,nap(8.95)],[-12.07,-11.17,nap(7.3)]].flatMap(([u0,u1,t])=>[pil(u0,u1,5.3,6.35,t),pil(u0,u1,-6.35,-5.3,t)]);
// Langsgevels: vier pilasters (0,9 m, 0,25 m uit de muur) verdelen elke gevel in vijf velden van 4,77 m; tot onder de goot.
const FIELD=23.84/5,midPil=[1,2,3,4].map(k=>-11.92+k*FIELD);
const sidePils=midPil.flatMap(u=>[prism(rect(u-.45,6.1,u+.45,6.45),B,nap(6.45)),prism(rect(u-.45,-6.45,u+.45,-6.1),B,nap(6.45))]);
// Bakgoot op klossen langs beide langsgevels: bovenkant NAP +6,85, 0,35 m buiten de muur, onderkant onder 45° terug; loopt
// van de achtergevel tot de voorgevel.
const GT=nap(6.85),gutter=s=>hull([[-11.92,s*6.1,GT-.55],[FG[0],s*6.1,GT-.55],[-11.92,s*6.55,GT-.12],[FG[0],s*6.55,GT-.12],[-11.92,s*6.55,GT],[FG[0],s*6.55,GT],[-11.92,s*6.1,GT],[FG[0],s*6.1,GT]]);
// Apsis achter (BAG: u -12,92 .. -11,92, v -2,86 .. 2,64) onder een lessenaarsdak van 1,1 per m (47,8°; 3D BAG) vanaf
// NAP +5,94 aan de buitenkant.
const apse=roofed(rect(-12.92,-2.86,-11.9,2.64),[[1.1,0,nap(5.94)+1.1*12.92]]);
// Portiek voor (BAG: 0,4 m uit de gevel, v -1,8 .. 1,82) tot NAP +4,85, met een kort lessenaardakje op een goot (foto: 4,9 tot
// 5,7 m boven het maaiveld, 4,0 m breed).
const porch=prism(rect(11.9,-1.8,12.31,1.82),B,nap(4.85));
const porchRoof=hull([[11.9,-1.8,nap(4.7)],[11.9,1.82,nap(4.7)],[12.31,-1.8,nap(4.7)],[12.31,1.82,nap(4.7)],[12.48,-1.97,nap(5.0)],[12.48,1.99,nap(5.0)],[11.9,-1.97,nap(5.0)],[11.9,1.99,nap(5.0)],[12.48,-1.97,nap(5.2)],[12.48,1.99,nap(5.2)],[11.9,-1.97,nap(5.75)],[11.9,1.99,nap(5.75)]]);
// Middenrisaliet en dakruiter (AHN: bovenkant NAP +16,1..16,4 over u 10,0 .. 12,5; 3D BAG plat dak op 16,2..16,5; Commons-foto
// recht van voren): bakstenen schacht van 2,1 m die 0,15 m voor de gevel staat, vanaf het portiekdak tot 13,4 m boven het
// maaiveld; houten klokkenverdieping van 2,0 m tot 15,6 m met een kroonlijst van 2,57 m tot 15,85 m; achtkante leien spits tot
// 20,8 m (bol en windhaan tot 22,2 m weggelaten). Het AHN ziet de slanke spits niet.
const TC=[11.08,0];
const shaft=prism(rect(10.03,-1.05,12.07,1.05),nap(4.8),nap(13.6));
const belfry=prism(rect(10.08,-1,12.08,1),nap(13.5),nap(15.8));
const bcor=hull([...at(rect(10.08,-1,12.08,1),nap(15.55)),...at(rect(9.8,-1.28,12.36,1.28),nap(15.83)),...at(rect(9.8,-1.28,12.36,1.28),nap(16.05))]);
const SP=[[.85,16.0],[.85,16.05],[.72,17.2],[.45,19.0],[.22,20.2],[.03,21.0]];
const spire=union(SP.slice(1).map(([r,z],k)=>hull([...oct(TC,SP[k][0],nap(SP[k][1])),...oct(TC,r,nap(z))])));

// Aanbouw tegen de zuidwestgevel (BAG-contour; hoogtes uit de 3D BAG en het AHN): deel aan de achterkant op NAP +3,45
// (3D BAG 3,26..3,63, licht hellend), het hoogste deel op +4,82 (AHN 4,8), het voorste deel op +3,21 en de strook langs de
// kerkmuur op +2,75. Tussen de achtergevel en de aanbouw ligt een open hoek (AHN maaiveld).
const annex=union([
  prism(rect(-11.45,-13.83,-7.85,-9.82),B,nap(3.45)),prism(rect(-7.95,-10.25,-5.6,-6.15),B,nap(3.5)),
  prism([[-7.9,-17.25],[-4.5,-17.25],[.51,-17.46],[.89,-10.2],[-7.9,-10.2]],B,nap(4.82)),
  prism([[-4.5,-21.38],[4.37,-21.38],[4.35,-10.15],[.89,-10.15],[.51,-17.46],[-4.5,-17.3]],B,nap(3.21)),
  prism(rect(-5.65,-10.25,4.34,-6.15),B,nap(2.76)),
]);

let solid=union([hall,frontGable,...cornerPils,...sidePils,gutter(1),gutter(-1),apse,porch,porchRoof,shaft,belfry,bcor,spire,annex]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het maaiveld; rondboog met een punt onder 45°
// (of recht met arch:false) en een plafond dat onder 45° de muur in loopt, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch=true}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=arch?[[-r,z0,0],[r,z0,0],[r,z1-r,1],[0,z1,1],[-r,z1-r,1]]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
// Rond venster als trechter: cirkel op de gevel, 0,3 m dieper een cirkel die 0,3 m kleiner is (wanden onder 45°).
const roundWindow=(c,n,r,zc,depth=.3)=>{const t=[-n[1],n[0]],pts=[];for(let k=0;k<16;k++){const a=2*Math.PI*k/16;for(const [dd,rr] of [[-.1,r+.1],[depth,r-depth]])pts.push([c[0]+t[0]*rr*Math.cos(a)-n[0]*dd,c[1]+t[1]*rr*Math.cos(a)-n[1]*dd,zc+rr*Math.sin(a)])}return hull(pts)};
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0],cuts=[];
// Langsgevels: per veld twee rondboogvensters van 1,15 m, 0,85 m uit het veldmidden, 2,6 tot 5,8 m boven het maaiveld (onder de
// gevelband en de goot; register: de aanbouw reikt tot de onderdorpels). Aan de zuidwestkant beginnen de nissen boven het dak
// van de aanbouw.
const southSill=u=>u<-5.6?nap(3.5)+.3:u<4.35?nap(2.76)+.3:2.6;
for(let k=0;k<5;k++){const uc=-11.92+FIELD*(k+.5);for(const du of [-.85,.85]){const u=uc+du;cuts.push(opening([u,6.2],N,1.15,2.6,5.8),opening([u,-6.2],S,1.15,Math.max(2.6,southSill(u)),5.8))}}
// Voorgevel: twee tweedelige vensters van 2,0 m naast de portiek (foto: 2,5 tot 5,5 m), deur van 1,6 m in de portiek, het hoge
// venster van 1,7 m in de risaliet (6,2 tot 9,1 m), en op de schacht de ronde plaquette als nis van 1,1 m.
for(const v of [-3.65,3.65])cuts.push(opening([11.92,v],E,2.0,2.5,5.5,{arch:false}));
cuts.push(opening([12.31,0],E,1.6,.1,3.7,{depth:.35}),opening([12.07,0],E,1.7,6.2,9.1,{arch:false}),roundWindow([12.07,0],E,.55,12.4,.2));
// Klokkenverdieping: twee galmgaten van 0,53 m per zijde, 13,7 tot 15,3 m boven het maaiveld, als nissen.
for(const [c,n] of [[[12.08,0],E],[[10.08,0],W],[[TC[0],1],N],[[TC[0],-1],S]]){const t=[-n[1],n[0]];for(const s of [-.43,.43])cuts.push(opening([c[0]+t[0]*s,c[1]+t[1]*s],n,.53,13.7,15.3,{depth:.25}))}
// Achtergevel: een rondboogvenster aan weerszijden van de apsis en het ronde venster (opkomende zon) erboven, 1,9 m doorsnede.
for(const v of [-4.4,4.4])cuts.push(opening([-11.92,v],W,1.15,2.6,5.8));
cuts.push(roundWindow([-11.92,-.1],W,.95,nap(8.7)));
// Aanbouw: vensters en een deur aan de voorkant (foto's vanaf de straat: brede vensters met witte kozijnen).
for(const v of [-19.8,-17.3,-14.8,-12.3])cuts.push(opening([4.37,v],E,1.6,.9,2.3,{arch:false}));
cuts.push(opening([4.34,-8.2],E,1.0,.05,2.2,{arch:false}));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,8 m buiten de noordoostgevel, voor de voorgevel naast de portiek, voor de aanbouw, in de open hoek tussen
// achtergevel en aanbouw en achter de kerk (AHN-DTM -0,13..+0,37).
const gp=[[-9,7],[-3,7],[3,7],[9,7],[13,-4],[13,4],[5.1,-8],[5.1,-14],[-9.5,-8],[-13.6,-4.5],[-13.6,4.5]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Ontmoetingskerk Zuidwolde',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0005100000003686'],description:'Gereformeerde zaalkerk uit 1908 onder een wolfdak, met een rechte topgevel aan de straatkant met hoekpilasters, portiek en een vierkante dakruiter met houten klokkenverdieping en achtkante spits, pilasters en rondboogvensters langs de zijgevels, een apsis met rond venster achter en een lage aanbouw met platte daken aan de zuidwestkant; oorsprong in het midden van de zaal, X-as langs de nok naar de voorgevel (zuidoost).',realWorld:{groundNapM:G,ridgeNapM:13.3,eaveNapM:6.67,roofSlopeDeg:46.9,hipSlopeDeg:48.7,hallM:[23.84,12.4],frontGableShoulderNapM:8.24,cornerPilasterTopNapM:8.95,belfryCorniceNapM:16.05,spireTopNapM:21.0,annexRoofsNapM:[2.76,3.21,3.45,4.82],built:1908},sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/510683','https://reliwiki.nl/index.php/Zuidwolde,_Boterdiep_Westzijde_50_-_Gereformeerde_Kerk','https://commons.wikimedia.org/wiki/File:Ontmoetingskerk,_S%C3%BAdw%C3%A2lde.jpg','https://www.openstreetmap.org/way/270382888','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0005100000003686','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
