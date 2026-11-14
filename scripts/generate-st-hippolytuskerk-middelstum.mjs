import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Hippolytuskerk Middelstum (rijksmonument 29894, Stichting Oude Groninger Kerken): laatgotische bakstenen kruiskerk uit de
// 15e eeuw, in 1523 door Wigbold van Ewsum tot kruiskerk vergroot. Schip van drie traveeën, viering met dwarsarmen onder zadeldaken
// met topgevels, koor van twee traveeën met driezijdige sluiting onder een steil schild, steunberen op de travee-grenzen. Tegen de
// oostwand van het noorderdwarsarm en de noordwand van het koor een (16e-eeuwse) sacristie met een lessenaarsdak naar het oosten.
// Westelijk de zware toren van drie geledingen met spitsboognissen, een tentdak en een open lantaarn met koepeltje (carillon
// Hemony 1662). Alles is BAG-pand 0024100000148756 (de BAG noemt 1870 als bouwjaar; de kerk zelf is 15e-eeuws).
// Stelsel: u langs de as (RD 4,11 graden vanaf oost, uit de nokken van schip en koor in het AHN en de langsgevels van de BAG),
// v haaks naar links (noord); (u, v) = (0, 0) is het midden van de viering op RD 238516,2 / 596438,0.
// z boven NAP +2,95 (AHN-DTM: oost 2,94, langs schip, dwarsarmen en koor 3,0..3,25, west van de toren 2,55).
// Dakvlakken als planvergelijkingen z = a u + b v + c (NAP), gefit op het AHN4-DSM (0,5 m) en de 3D BAG (LoD2.2).
const slug='st-hippolytuskerk-middelstum',B=-.6,G=2.95,A=4.11*Math.PI/180,axis=[+Math.cos(A).toFixed(6),+Math.sin(A).toFixed(6)],O=[238516.2,596438.0];
const nap=z=>+(z-G).toFixed(3);
const P=(a,b,c)=>[a,b,c-G];
const roofed=(poly,planes,z=60)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const box=(u0,v0,u1,v1,z1,z0=B)=>prism(rect(u0,v0,u1,v1),z0,z1);
const norm=([x,y])=>{const l=Math.hypot(x,y);return [x/l,y/l]};
const ring=(pts,z)=>pts.map(([u,v])=>[u,v,z]);
// Dakvlak dat vanaf een muur (punt p, buitennormaal n) met helling s naar binnen oploopt, goot op NAP ze.
const wallPlane=(p,n,ze,s)=>P(-s*n[0],-s*n[1],ze+s*(n[0]*p[0]+n[1]*p[1]));
// Overstekende goot langs een muur p0-p1 (buitennormaal n): 0,3 m uit de muur, onderkant als kraag van 45 graden.
const eaves=(p0,p1,n,planes,ze,s,o=.3,ext=0)=>{const d=norm([p1[0]-p0[0],p1[1]-p0[1]]);
  const a=[p0[0]-d[0]*ext,p0[1]-d[1]*ext],b=[p1[0]+d[0]*ext,p1[1]+d[1]*ext],ao=[a[0]+n[0]*o,a[1]+n[1]*o],bo=[b[0]+n[0]*o,b[1]+n[1]*o];
  const zo=nap(ze-s*o)-.25;
  const ai=[a[0]-n[0]*.1,a[1]-n[1]*.1],bi=[b[0]-n[0]*.1,b[1]-n[1]*.1];
  return union([roofed([a,b,bo,ao],planes).trimByPlane([0,0,1],zo-.05),hull([...ring([ai,bi],zo-o-.1),...ring([ai,bi],zo),...ring([ao,bo],zo)])])};

// ---------- Schip en koor ----------
// BAG: langsgevels op v -5,37..-5,51 (zuid) en 5,46..5,54 (noord), dus ±5,47; schip van de toren (u -21,25) tot de viering
// (u -5,0), koor van u 5,3 tot 15,5, driezijdige sluiting met de oostzijde op u 18,69 tussen v -2,2 en 2,2.
const HV=5.47,NW=-21.25,CE=15.5,AE=18.69,AV=2.2;
// Zadeldak: nok NAP +21,4 op v 0 (DSM-fit: zuidvlak 1,55, noordvlak 1,53 per m, nok 21,26..21,36 op v -0,15; 3D BAG 56..57 graden),
// helling 1,52 per m (56,7 graden), goten dus op NAP +13,1 (3D BAG 13,07..13,66).
const ZR=21.4,S=1.52,ZE=+(ZR-S*HV).toFixed(2);
// Sluiting: drie vlakken van 2,14 per m (65 graden; DSM-fit oostvlak 2,14, 3D BAG 62..65 graden) vanaf dezelfde goothoogte.
const SA=2.14;
const dSE=norm([AE-CE,HV-AV]),nS_E=[dSE[1],-dSE[0]],nN_E=[dSE[1],dSE[0]];
const navePlanes=[P(0,S,ZR),P(0,-S,ZR),wallPlane([CE,-HV],nS_E,ZE,SA),wallPlane([AE,0],[1,0],ZE,SA),wallPlane([CE,HV],nN_E,ZE,SA)];
const bodyPoly=[[NW-.4,-HV],[CE,-HV],[AE,-AV],[AE,AV],[CE,HV],[NW-.4,HV]];
const body=roofed(bodyPoly,navePlanes);
// Goot rondom schip, koor en sluiting als één rand: de muurlijn 0,3 m naar buiten verschoven (westeinde tegen de toren blijft op
// u -21,25), bovenkant volgens de dakvlakken, onderkant als kraag van 45 graden.
const offsetConvex=(poly,d)=>{const n=poly.length,lines=poly.map((p,i)=>{const q=poly[(i+1)%n],t=norm([q[0]-p[0],q[1]-p[1]]),o=[t[1],-t[0]];return [[p[0]+o[0]*d,p[1]+o[1]*d],t]});
  return poly.map((_,i)=>{const [p1,t1]=lines[(i+n-1)%n],[p2,t2]=lines[i];const den=t1[0]*t2[1]-t1[1]*t2[0];const s=((p2[0]-p1[0])*t2[1]-(p2[1]-p1[1])*t2[0])/den;return [p1[0]+t1[0]*s,p1[1]+t1[1]*s]})};
const wallPoly=[[NW,-HV],[CE,-HV],[AE,-AV],[AE,AV],[CE,HV],[NW,HV]];
const outPoly=offsetConvex(wallPoly,.3).map(([u,v])=>[Math.max(u,NW),v]);
const zEaves=nap(ZE-SA*.3)-.25;
const naveEaves=union([roofed(outPoly,navePlanes).trimByPlane([0,0,1],zEaves-.05),hull([...ring(offsetConvex(wallPoly,-.1).map(([u,v])=>[Math.max(u,NW),v]),zEaves-.4),...ring(outPoly,zEaves)])]);

// ---------- Dwarsschip ----------
// BAG: dwarsarmen u -5,0..5,3, zuidgevel v -12,2, noordgevel v 12,37. Zadeldak met de nok op u 0,15 en NAP +21,2 (DSM-fit: westvlak
// 1,68 en 1,64, oostvlak 1,53 en 1,54 per m, nok 21,1..21,2), helling 1,57 per m zodat de goten ook op NAP +13,1 liggen.
const TW=-5.0,TE=5.3,TS=-12.2,TN=12.37,TU=(TW+TE)/2,ZT=21.2,ST=+((ZT-ZE)/((TE-TW)/2)).toFixed(3);
const trPlanes=[P(ST,0,ZT-ST*TU),P(-ST,0,ZT+ST*TU)];
const transept=roofed(rect(TW,TS,TE,TN),trPlanes);
const trEaves=union([
  eaves([TW,HV],[TW,TN],[-1,0],trPlanes,ZE,ST),eaves([TW,TS],[TW,-HV],[-1,0],trPlanes,ZE,ST),
  eaves([TE,TS],[TE,-HV],[1,0],trPlanes,ZE,ST),eaves([TE,HV],[TE,TN],[1,0],trPlanes,ZE,ST),
]);
// Topgevels van de dwarsarmen: 0,6 m dik, 0,35 m boven de dakvlakken (foto's: gemetselde topgevel met afdekking boven de pannen).
const gPlanes=trPlanes.map(([a,b,c])=>[a,b,c+.35]);
const gables=union([roofed(rect(TW,TN-.6,TE,TN),gPlanes),roofed(rect(TW,TS,TE,TS+.6),gPlanes)]);

// ---------- Sacristie ----------
// BAG: u 5,3..11,8, v 5,47..12,1 tegen het noorderdwarsarm en het koor. Lessenaarsdak naar het oosten: DSM-fit z = 16,94 - 0,819 u
// (39 graden; 3D BAG 37,5 graden, 11,53 tot 7,64), dus NAP +12,6 tegen het dwarsarm en goot NAP +7,3 aan de oostkant.
const SU0=5.3,SU1=11.8,SV1=12.1,SS=.819,sacPlanes=[P(-SS,0,16.94)];
const sacristy=roofed(rect(SU0-.3,HV-.3,SU1,SV1),sacPlanes);
const sacEaves=eaves([SU1,SV1],[SU1,HV],[1,0],sacPlanes,16.94-SS*SU1,SS);

// ---------- Steunberen ----------
// Op de travee-grenzen van schip en koor, op de hoeken van de sluiting (diagonaal) en aan de kopgevels van de dwarsarmen (foto's
// zuid, zuidoost, noordoost): 1,0 m breed, 0,8 m diep, tot NAP +10,4 met een afzaat van 45 graden.
const BZ=nap(10.4);
const buttress=(p,n,w=1.0,d=.8)=>{const t=[-n[1],n[0]],r=w/2,q=[];for(const s of [-r,r])for(const [e,z] of [[-.2,B],[d,B],[d,BZ],[-.2,BZ+d+.2]])q.push([p[0]+t[0]*s+n[0]*e,p[1]+t[1]*s+n[1]*e,z]);return hull(q)};
const bis=(a,b)=>norm([a[0]+b[0],a[1]+b[1]]);
const NAVEBAY=(-5-NW)/3;
const buttresses=[
  ...[NW+NAVEBAY,NW+2*NAVEBAY].flatMap(u=>[buttress([u,-HV],[0,-1]),buttress([u,HV],[0,1])]),
  buttress([(5.3+CE)/2,-HV],[0,-1]),buttress([(5.3+CE)/2+.1,HV],[0,1]),
  buttress([CE,-HV],bis([0,-1],nS_E)),buttress([CE,HV],bis([0,1],nN_E)),buttress([AE,-AV],bis(nS_E,[1,0])),buttress([AE,AV],bis(nN_E,[1,0])),
  buttress([TW+.5,TN],[0,1]),buttress([TE-.5,TN],[0,1]),buttress([TW+.5,TS],[0,-1]),buttress([TE-.5,TS],[0,-1]),
];

// ---------- Dakkapellen ----------
// Twee kleine kapellen op de zuidvlakken (ortho en foto zuid): schip u -12,4 en koor u 10,1, 1,0 m breed, voorkant op v -3,0.
const dormer=(uc)=>{const vf=-3.0,zf=ZR+S*vf,zt=zf+1.0;return roofed(rect(uc-.5,vf,uc+.5,-.5),[P(.9,0,zt+.45-.9*uc),P(-.9,0,zt+.45+.9*uc)]).trimByPlane([0,0,1],nap(zf-1.2))};
const dormers=[dormer(-12.4),dormer(10.1)];

// ---------- Toren ----------
// BAG: u -31,3..-21,25, v -5,25..4,26 (de zuidgevel ligt in het verlengde van de zuidmuur van het schip); AHN-DSM: goot op
// u -31,25..-21,5, v -5,6..4,3. Drie geledingen (foto's: banden op ongeveer een derde en twee derde van de hoogte), elk 0,2 m
// terugliggend: NAP tot 12,4, 12,4..21,8 en 21,8..31,3.
const T0=[-31.3,-5.25,-21.25,4.26],TC=[(T0[0]+T0[2])/2,(T0[1]+T0[3])/2];
const tr=(k)=>[T0[0]+k,T0[1]+k,T0[2]-k,T0[3]-k];
const tower=union([box(...tr(0),nap(12.4)),box(...tr(.2),nap(21.8),nap(12.3)),box(...tr(.4),nap(31.3),nap(21.7))]);
// Tentdak: vier vlakken van 2,1 per m (65 graden; DSM-fit 2,01..2,23) vanaf de goot op NAP +31,3 aan de muur van de bovenste
// geleding, 0,3 m overstek met een kraag van 45 graden (DSM-rand 31,4; 3D BAG 30,1..31,6).
const T3=tr(.4),TZ=31.3,TS2=2.1;
const tPlanes=[wallPlane([T3[0],0],[-1,0],TZ,TS2),wallPlane([T3[2],0],[1,0],TZ,TS2),wallPlane([0,T3[1]],[0,-1],TZ,TS2),wallPlane([0,T3[3]],[0,1],TZ,TS2)];
const tOver=[T3[0]-.3,T3[1]-.3,T3[2]+.3,T3[3]+.3],tz0=nap(TZ-TS2*.3)-.25;
const tRoof=union([roofed(rect(...tOver),tPlanes).trimByPlane([0,0,1],tz0-.05),
  hull([...ring(rect(...T3),tz0-.3),...ring(rect(...tOver),tz0)])]);
// Lantaarn (17e eeuw, foto's): achtkante omloop met witte balustrade tot NAP +39,2 (1,7 m straal), open achtkant met bogen tot
// NAP +41,8 (1,3 m), kroonlijst tot 42,1 (DSM-plateau 41,7..42,2 over 3 m), rood ingezwenkt koepeltje en een naald tot NAP +45,8
// (DSM-maximum 45,6 op 0,5 m; het windvaantje valt weg).
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=k*Math.PI/4+Math.PI/8,R=r/Math.cos(Math.PI/8);return [TC[0]+R*Math.cos(a),TC[1]+R*Math.sin(a),z]});
const octPrism=(r,z0,z1)=>hull([...oct(r,z0),...oct(r,z1)]);
const gallery=octPrism(1.6,nap(36.9),nap(39.2));
const lantern=octPrism(1.3,nap(39.1),nap(41.8));
const lCornice=union([octPrism(1.5,nap(41.8),nap(42.1)),hull([...oct(1.3,nap(41.6)),...oct(1.5,nap(41.8))])]);
const domeRings=[[1.3,42.05],[1.25,42.6],[1.05,43.1],[.7,43.5],[.45,43.8],[.35,44.1]];
const dome=union(domeRings.slice(1).map(([r,z],i)=>hull([...oct(domeRings[i][0],nap(domeRings[i][1])),...oct(r,nap(z))])));
const needle=hull([...oct(.35,nap(44.0)),[TC[0],TC[1],nap(45.8)]]);

let solid=union([body,naveEaves,transept,trEaves,gables,sacristy,sacEaves,...buttresses,...dormers,tower,tRoof,gallery,lantern,lCornice,dome,needle]);

// ---------- Nissen ----------
// Vensters, galmgaten en deuren als blinde nissen van 0,35 m; 'point' = spitsboog van 50 graden, 'arch' = rondboog als achtkantige
// boog; p = punt op de gevel, n = naar buiten; z = NAP.
const niche=(p,n,w,z0,z1,shape='point',depth=.35)=>{const r=w/2,t=[-n[1],n[0]],k=Math.tan(50*Math.PI/180);
  const prof=shape==='point'?[[-r,z0],[r,z0],[r,z1-r*k],[0,z1],[-r,z1-r*k]]:[[-r,z0],[r,z0],[r,z1-r],[r*.707,z1-r*.293],[0,z1],[-r*.707,z1-r*.293],[-r,z1-r]];
  const q=[];for(const [a,z] of prof)for(const d of [-.3,depth])q.push([p[0]+t[0]*a-n[0]*d,p[1]+t[1]*a-n[1]*d,nap(z)]);return hull(q)};
const cuts=[];
// Schip: een spitsboogvenster per travee in beide langsgevels, 2,0 m breed, NAP +6,2..11,9 (foto's zuid en noord).
for(let i=0;i<3;i++){const u=NW+NAVEBAY*(i+.5);cuts.push(niche([u,-HV],[0,-1],2.0,6.2,11.9),niche([u,HV],[0,1],2.0,6.2,11.9))}
// Koor: zuid twee vensters, noord alleen in de tweede travee (de eerste zit achter de sacristie); sluiting drie vensters van 1,8 m.
for(const u of [7.85,12.95])cuts.push(niche([u,-HV],[0,-1],2.0,6.2,11.9));
cuts.push(niche([12.95,HV],[0,1],2.0,6.2,11.9));
cuts.push(niche([AE,0],[1,0],1.8,6.2,11.9),niche([(CE+AE)/2,-(HV+AV)/2],nS_E,1.8,6.2,11.9),niche([(CE+AE)/2,(HV+AV)/2],nN_E,1.8,6.2,11.9));
// Dwarsarmen: groot venster in de kopgevels (2,6 m, NAP +6,0..12,4), blind spitsboogveld in de topgevel (1,8 m, NAP +13,6..19,0) met
// twee kleine nissen ernaast (0,9 m, NAP +14,0..16,2), en een venster in de westgevels en de oostgevel van het zuiderdwarsarm.
for(const [v,n] of [[TN,[0,1]],[TS,[0,-1]]]){cuts.push(niche([TU,v],n,2.6,6.0,12.4),niche([TU,v],n,1.8,13.6,19.0));for(const s of [-2.5,2.5])cuts.push(niche([TU+s,v],n,.9,14.0,16.2,'arch'))}
cuts.push(niche([TW,8.9],[-1,0],2.0,6.2,11.9),niche([TW,-8.9],[-1,0],2.0,6.2,11.9),niche([TE,-8.9],[1,0],2.0,6.2,11.9));
// Sacristie: drie rondboogvensters in de noordgevel (foto aanbouw noordzijde), 1,4 m breed, NAP +4,0..6,8.
for(const u of [6.7,8.6,10.5])cuts.push(niche([u,SV1],[0,1],1.4,4.0,6.8,'arch'));
// Toren: tweede geleding drie hoge spitsboognissen in west-, zuid- en noordgevel (1,6 m, NAP +13,4..20,6; de oostgevel zit achter het
// schip), derde geleding drie spitsboognissen per gevel (1,5 m, NAP +23,0..29,8; de middelste zijn de galmgaten).
const T2=tr(.2);
const faces=(T,skipEast)=>[[[T[0],TC[1]],[-1,0],[0,1]],[[TC[0],T[1]],[0,-1],[1,0]],[[TC[0],T[3]],[0,1],[1,0]],...(skipEast?[]:[[[T[2],TC[1]],[1,0],[0,1]]])];
for(const [p,n,t] of faces(T2,true))for(const s of [-2.9,0,2.9])cuts.push(niche([p[0]+t[0]*s,p[1]+t[1]*s],n,1.6,13.4,20.6));
for(const [p,n,t] of faces(T3,false))for(const s of [-2.8,0,2.8])cuts.push(niche([p[0]+t[0]*s,p[1]+t[1]*s],n,1.5,23.0,29.8));
// Westgevel: spitsboogdeur (2,0 m, NAP +2,7..6,4) met twee smalle nissen ernaast en een venster erboven (foto west).
cuts.push(niche([T0[0],TC[1]],[-1,0],2.0,2.7,6.4),niche([T0[0],TC[1]-2.0],[-1,0],.9,3.4,5.6),niche([T0[0],TC[1]+2.0],[-1,0],.9,3.4,5.6),niche([T0[0],TC[1]],[-1,0],1.2,7.5,10.2));
// Lantaarn: een rondboog in elk van de acht zijden (0,6 m breed, NAP +39,5..41,4, 0,3 m diep).
for(let k=0;k<8;k++){const a=k*Math.PI/4,n=[Math.cos(a),Math.sin(a)];cuts.push(niche([TC[0]+n[0]*1.3,TC[1]+n[1]*1.3],n,.6,39.5,41.4,'arch',.3))}
solid=solid.subtract(union(cuts));

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(downFaces(solid,B));
// Maaiveldpunten 0,8 m buiten de gevels: langs beide langsgevels van schip en koor, voor beide dwarsarmen en de oostkant
// (AHN-DTM 2,94..3,27). Het lagere maaiveld west van de toren (NAP 2,55) blijft erbuiten, zodat de kerk niet wegzakt; de voet ligt
// daarom op -0,6. Het PDOK-terrein onder de kerk ligt ongeveer 0,5 m lager dan op deze punten (de 3D BAG geeft maaiveld 2,5):
// met offset 0 zweefde de voet tot 0,22 m, met -0,55 ligt hij mediaan 0,72 m in het terrein (min 0,33 bij de toren).
const gs=[[-13,-6.3],[-8,-6.3],[8,-6.3],[13,-6.3],[-13,6.3],[-8,6.3],[13.5,6.3],[0,13.2],[0,-13.0],[19.5,0],[19,-3.5],[19,3.5]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Hippolytuskerk Middelstum',origin:O,xAxis:axis,groundOffsetMetres:-.55,groundSamplePoints:gs,replacesBuildings:['NL.IMBAG.Pand.0024100000148756'],
  description:'Laatgotische kruiskerk (15e eeuw, 1523 tot kruiskerk vergroot): schip van drie traveeën, dwarsarmen met topgevels, koor met driezijdige sluiting, steunberen en een sacristie met lessenaarsdak; westelijk de toren van drie geledingen met tentdak en open lantaarn met koepeltje; oorsprong midden in de viering, +X langs de as naar het oosten, +Y noord.',
  realWorld:{groundNapM:G,naveRidgeNapM:ZR,eavesNapM:ZE,transeptRidgeNapM:ZT,roofPitchDeg:[56.7,57.5],apsePitchDeg:65,naveWidthM:2*HV,lengthM:+(AE-T0[0]).toFixed(2),transeptLengthM:+(TN-TS).toFixed(2),towerSizeM:[10.05,9.51],towerEavesNapM:TZ,lanternCorniceNapM:42.1,needleTopNapM:45.8,sacristyRoofNapM:[12.6,7.3],builtCentury:15,crossChurchYear:1523},
  sources:['https://nl.wikipedia.org/wiki/Sint-Hippolytuskerk_(Middelstum)','https://monumentenregister.cultureelerfgoed.nl/monumenten/29894','https://reliwiki.nl/index.php/Middelstum,_Concordiaplein_1_-_Hippolytuskerk','https://commons.wikimedia.org/wiki/Category:Sint_Hippolytuskerk,_Middelstum','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0024100000148756','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
