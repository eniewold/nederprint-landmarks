import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// De Doarpstsjerke, Nij Beets (Doarpsstrjitte 7): hervormde zaalkerk uit 1908 (gedenksteen "Gebouwd 1908", ingewijd
// 15 november 1908), recht gesloten, met houten dakruiter op de voorgevel en gepleisterd klimmend boogfries langs de
// topgevel (DBNL, gemeente Opsterland, Reliwiki 09382). In 1996 een dubbele aanbouw naar ontwerp van Rein de Valk,
// via een glazen hal met de kerk verbonden. BAG-pand 0086100000357350 omvat de kerk, de glazen hal en de aanbouw.
// Stelsel: u langs de nok van de straatgevel (noordwest) naar achteren (RD -48,5°: langsgevels in de BAG en de nok in
// de 3D BAG), v linksom (noordoost); u = 0 / v = 0 op RD 196233,61 / 565154,07 (westhoek van de kerk; de voorgevel staat
// op u -0,55). z boven NAP +0,25 m (AHN-DTM voor de voorgevel; langs de zijgevels +0,3..+0,45). Aan het eind verschoven
// naar u 9,575 / v 4,83 (midden van het schip op de nok).
const slug='de-doarpstsjerke-nij-beets',B=-.3,NAP=.25,O=[196243.572,565150.099],axis=[.662620,-.748956];
const z=(nap)=>nap-NAP;
const roofed=(poly,planes,top=25)=>{let s=prism(poly,B,top);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const shift=(planes,dz)=>planes.map(([a,b,c])=>[a,b,c+dz]);

// Schip: u -0,55..19,7, v 0..9,66 (BAG). Zadeldak uit de 3D BAG (LoD2.2) en het AHN-DSM: nok NAP +10,19 op v 4,83,
// beide vlakken 1,03 m per m (45,8°), dus goot NAP +5,22. Achter een schild vanaf u 15,8 (einde van de nok in de 3D BAG;
// AHN: NAP +7,4 op u 18 en +6,2 op u 19), even hoog aan de goot: 1,274 m per m (51,9°).
const U0=-.55,U1=19.7,W=9.66,VC=4.83,K=1.03,RN=z(10.19),HU=15.8,KH=(10.19-5.22)/(U1-HU);
const sides=[[0,K,RN-K*VC],[0,-K,RN+K*VC]],hip=[-KH,0,RN+KH*HU],navePlanes=[...sides,hip];
const roofZ=(v)=>RN-K*Math.abs(v-VC);
const nave=roofed(rect(U0,0,U1,W),navePlanes);
// Overstek met witte bakgoot langs de zijgevels en om het schild (foto's): de dakhuid van 0,2 m loopt 0,25 m buiten
// de muur door; de onderkant volgt het dakvlak (46° en 52°), dus zonder vrije overhang.
const skin=(poly,planes,t=.2)=>roofed(poly,planes).subtract(roofed(poly,shift(planes,-t)));
const naveEaves=skin(rect(U0,-.25,U1+.25,W+.25),navePlanes);

// Voorgevel: hoeklisenen van 0,7 m, 0,3 m uit de voorgevel en de zijgevel, tot boven de goot (foto 2011, ansichtkaart).
const lisenen=[prism(rect(U0-.3,-.3,U0+.7,.4),B,z(5.4)),prism(rect(U0-.3,W-.4,U0+.7,W+.3),B,z(5.4))];
// Gepleisterd klimmend boogfries langs beide schuine kanten van de topgevel: een band van 0,6 m, 0,25 m uit de gevel,
// bovenkant 0,12 m boven het dakvlak, onderkant onder 45° terug naar de gevel. De treden van het fries (circa 0,4 m)
// zijn te klein voor 1:1000.
const rake=(v0,v1)=>hull([v0,v1].flatMap(v=>{const t=roofZ(v)+.12;return [[U0-.25,v,t],[U0+.25,v,t],[U0-.25,v,t-.6],[U0+.25,v,t-.6-.5]]}));
const rakes=[rake(-.3,VC),rake(VC,W+.3)];
// Dakruiter op de top van de voorgevel (foto's; DSM tot NAP +13,4 op 0,5 m): donkere vierkante voet van 1,8 m tot
// NAP +10,9, witte klokkenstoel van 1,7 m tot NAP +12,3, lijst onder 45° naar 1,95 m en een vierzijdige leien spits tot
// NAP +14,5 (hoogtes uit de foto's geschaald op goot en nok). De haan op de spil is weggelaten.
const TU=U0+.05+.9;
const sq=(c,s,zz)=>[[c-s/2,VC-s/2,zz],[c+s/2,VC-s/2,zz],[c+s/2,VC+s/2,zz],[c-s/2,VC+s/2,zz]];
const turret=union([
  prism(rect(TU-.9,VC-.9,TU+.9,VC+.9),z(8.6),z(10.9)),
  prism(rect(TU-.85,VC-.85,TU+.85,VC+.85),z(10.85),z(12.1)),
  hull([...sq(TU,1.7,z(12.05)),...sq(TU,1.95,z(12.3))]),
  hull([...sq(TU,1.95,z(12.28)),[TU,VC,z(14.5)]]),
]);

// Glazen hal tussen kerk en aanbouw (BAG u 16,12..18,35, v 9,66..12,92): plat dak op NAP +3,22 (3D BAG en DSM).
const hall=prism(rect(16.12,W-.1,18.37,12.95),B,z(3.22));
// Aanbouw uit 1996: twee vleugels naast elkaar met de topgevels naar de straat (u 11,77..23,77), elk onder een zadeldak
// van circa 45° met de nok op NAP +7,4 (3D BAG, DSM), daartussen een plat lid op NAP +3,21.
// Vleugel A (bij de kerk): v 12,73..20,29, nok op v 16,25, 1,02 m per m, goten NAP +3,81 en +3,28.
// Vleugel B: v 21,8..29,47, nok op v 25,8, 1,04 m per m, goten NAP +3,24 en +3,58.
const AU0=11.77,AU1=23.77,RA=z(7.4);
const gable=(vr,k)=>[[0,k,RA-k*vr],[0,-k,RA+k*vr]];
const wingA=roofed(rect(AU0,12.73,AU1,20.29),gable(16.25,1.02));
const wingB=roofed(rect(AU0,21.8,AU1,29.47),gable(25.8,1.04));
const link=prism(rect(12.15,20.2,23.5,21.9),B,z(3.21));
// Overstek van 0,2 m langs de langszijden van beide vleugels (foto 2011).
const annexEaves=[skin(rect(AU0,12.53,AU1,20.49),gable(16.25,1.02)),skin(rect(AU0,21.6,AU1,29.67),gable(25.8,1.04))];

let solid=union([nave,naveEaves,...lisenen,...rakes,turret,hall,wingA,wingB,link,...annexEaves]);

// Nis met een spitse bovenkant onder 45° (rondboogvensters en deuren; een ronde boog zou vrij overhangen). Langs een
// gevel met normaal +-u (front) of +-v (zijgevel): plaats p langs de gevel, breedte w, van z0 tot de top z1, diepte d.
const archU=(uw,dir,v,w,z0,z1,d=.3)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const e of [-.4,d])p.push([uw+dir*e,v+a,b]);return hull(p)};
const archV=(vw,dir,u,w,z0,z1,d=.3)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const e of [-.4,d])p.push([u+a,vw+dir*e,b]);return hull(p)};
// Rechthoekige nis in een gevel met normaal -u, bovenkant onder 45° naar binnen.
const flatU=(uw,v0,v1,z0,z1,d=.3)=>hull([[uw-.4,v0,z0],[uw-.4,v1,z0],[uw-.4,v0,z1],[uw-.4,v1,z1],[uw+d,v0,z0],[uw+d,v1,z0],[uw+d,v0,z1-d],[uw+d,v1,z1-d]]);
// Rond venster met een spitse top (achtkant onder, punt boven).
const ocU=(uw,v,zc,r,d=.3)=>{const p=[];for(let k=0;k<5;k++){const a=Math.PI+k*Math.PI/4;for(const e of [-.4,d])p.push([uw+e,v+r*Math.cos(a),zc+r*Math.sin(a)])}for(const e of [-.4,d])p.push([uw+e,v,zc+r*Math.SQRT2]);return hull(p)};

const cuts=[];
// Voorgevel (foto 2011 van recht voor, geschaald op de goot): rondboogdeur in een diepe boog van 1,6 m tot 2,9 m, twee
// rondboogvensters van 1,4 m breed van 1,3 tot 4,0 m en een venster van 0,9 m in de top van 5,3 tot 7,3 m.
cuts.push(archU(U0,1,VC,1.6,z(.25),z(.25+2.9),.5));
for(const v of [2.0,W-2.0])cuts.push(archU(U0,1,v,1.4,z(1.55),z(4.25)));
cuts.push(archU(U0,1,VC,.9,z(5.55),z(7.55)));
// Zijgevels: rondboogvensters van 1,2 m breed van 1,3 tot 4,0 m boven het maaiveld op een steek van 4,4 m (foto's 2011
// en ansichtkaart); aan de noordoostkant valt het achterste venster achter de glazen hal.
for(const u of [3.0,7.4,11.8,16.2]){cuts.push(archV(0,1,u,1.2,z(1.55),z(4.25)));if(u<16)cuts.push(archV(W,-1,u,1.2,z(1.55),z(4.25)));}
// Aanbouw, straatgevels (foto 2011): vleugel A met een overdekte ingang van 2,65 m breed en 2,9 m hoog (0,9 m diep) en
// een glazen pui van 2,5 m, vleugel B met een venster van 3,2 m; in beide toppen een rond venster van 1,2 m.
cuts.push(flatU(AU0,13.35,16.0,z(.25),z(3.15),.9));
cuts.push(flatU(AU0,16.95,19.45,z(.45),z(3.0)));
cuts.push(flatU(AU0,25.2,28.4,z(.85),z(2.75)));
cuts.push(ocU(AU0,16.25,z(5.05),.6),ocU(AU0,25.8,z(5.05),.6));
solid=solid.subtract(union(cuts));
solid=solid.translate([-9.575,-VC,0]);

// Maaiveldpunten 0,5..1 m buiten de muren (modelstelsel): voor de voorgevel, langs beide zijgevels, achter het schip en
// voor de aanbouw. Niet achter de aanbouw: daar loopt het terrein af naar het water (NAP -0,3 tot -1).
const gp=[[-1.4,1.5],[-1.4,8.2],[4,-.9],[10,-.9],[16,-.9],[20.5,2.5],[20.5,7],[4,10.5],[10,10.5],[11,15],[11,25],[17,30.3]].map(([u,v])=>[+(u-9.575).toFixed(3),+(v-VC).toFixed(3)]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'De Doarpstsjerke Nij Beets',origin:O,xAxis:axis,groundOffsetMetres:-.45,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0086100000357350'],description:'Bakstenen zaalkerk uit 1908 onder zadeldak met schild achter, topgevel aan de straat met hoeklisenen, klimmend boogfries en houten dakruiter met vierzijdige spits, rondboogvensters, glazen hal en dubbele aanbouw uit 1996 met twee topgevels; oorsprong midden op de nok van het schip, X-as langs de nok van de straat naar achteren.',realWorld:{groundNapM:NAP,naveEaveNapM:5.22,naveRidgeNapM:10.19,turretBaseNapM:10.9,belfryTopNapM:12.3,spireTopNapM:14.5,hallRoofNapM:3.22,annexRidgeNapM:7.4,naveM:[+(U1-U0).toFixed(2),W],annexM:[AU1-AU0,+(29.47-12.73).toFixed(2)]},sources:['https://reliwiki.nl/index.php/Nij_Beets,_Doarpsstrjitte_7_-_Doarpstsjerke','https://dbnl.org/tekst/sten009monu06_01/sten009monu06_01_0120.php','https://en.opsterland.nl/19-de-doarpstsjerke','https://www.openstreetmap.org/way/289113943','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0086100000357350','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
