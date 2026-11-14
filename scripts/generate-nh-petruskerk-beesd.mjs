import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Pieterskerk of Petruskerk in Beesd (Voorstraat 92), rijksmonumenten 16482 (kerk) en 16483 (toren). De zaalkerk is in
// 1825 gebouwd op de muren van de laatmiddeleeuwse hallenkerk: wit gepleisterd, een gele kroonlijst, vijf spitsboogvensters in
// elke langsgevel en een hoog schilddak, dat volgens het AHN bovenaan vlak is afgeknot. De vrijstaande toren ten westen is
// onvoltooid laatgotisch: een onderbouw van circa 1500 met overhoekse steunberen, een tweede geleding uit het tweede kwart van
// de 16e eeuw met overhoekse steunberen met pinakels en vier smalle spitsboognissen per gevel, en daarop de achtkante aanzet
// van een nooit gebouwde derde geleding met de uurwerken onder een plat tentdakje.
// Tegen de oostgevel staan het lage portaal uit 1825 en het huis Voorstraat 90 (één BAG-pand 0236100000021235); die horen in
// het model, want de PDOK-reconstructie van dat pand neemt de kroonlijst van het schip mee en steekt erboven uit.
// Stelsel: x langs de langsgevels naar het oosten (RD 12,2°, uit de BAG-contour en de dakvlakken van de 3D BAG), y naar het
// noorden, oorsprong in het midden van het schip (RD 141557,38 / 432873,40); z boven NAP +4,75, het maaiveld rond de kerk
// (AHN-DTM 4,65 aan de zuidkant, 4,7 rond de toren, 4,9 aan de noordkant).
const slug='nh-petruskerk-beesd',B=-.3,NAP=4.75,BN=NAP+B,O=[141557.38,432873.40],axis=[.97742,.21132];
// Dakvlakken als z_NAP <= a x + b y + c.
const roofed=(poly,planes,z0=BN,z=60)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};

// Schip (BAG 0236100000022771: x -11,97..11,98, y ±8,01). Afgeknot schilddak: vier vlakken van 54,3° (AHN-helling 1,38..1,40
// op alle vier de zijden, 3D BAG 53..55°) tot een plat dak op NAP +19,8 (AHN 19,73..19,87 over x -7,5..7,3, y -3,6..3,5).
// Goot op NAP +13,55 (3D BAG 13,44..13,61); kroonlijst 0,35 m buiten de muren op een kraag van 45°.
const XW=-11.97,XE=11.98,YH=8.01,R=19.8,S=1.39,EV=13.55,OV=.35;
const XF=-XW-(R-EV)/S,YF=YH-(R-EV)/S;
const NP=[[0,S,R+S*YF],[0,-S,R+S*YF],[S,0,R+S*XF],[-S,0,R+S*XF],[0,0,R]];
const wall=rect(XW,-YH,XE,YH),eaveRect=rect(XW-OV,-YH-OV,XE+OV,YH+OV);
const ring=(r,z)=>r.map(([x,y])=>[x,y,z]);
const cornice=(poly,planes,ev,ov=OV)=>{const [x0,y0]=poly[0],[x1,y1]=poly[2],out=rect(x0-ov,y0-ov,x1+ov,y1+ov);
  return union([roofed(poly,planes),roofed(out,planes,ev-.7),hull([...ring(poly,ev-.7-ov-.01),...ring(out,ev-.7)])])};
const nave=cornice(wall,NP,EV);
// Portaal uit 1825 tussen schip en huis (BAG x 11,97..15,64, y -2,94..7,12): plat dak op NAP +10,85 (AHN 10,6..10,9).
const porch=prism(rect(11.9,-2.94,15.8,7.12),BN,10.85);
// Huis Voorstraat 90 (BAG x 15,64..21,58, y -4,07..7,39), twee bouwlagen: schilddak met de nok langs y op NAP +14,85 (AHN
// 14,7..14,9, 3D BAG 14,97), zijvlakken van 47,5° en schilden van 56° (3D BAG), goot op NAP +11,61 (3D BAG 11,64..11,74).
// Twee schoorstenen op de nok bij de schilden (AHN 15,5 en 15,6, oude RCE-foto), 0,9 m in het vierkant.
const HX=[15.64,21.58],HY=[-4.07,7.39],HC=(HX[0]+HX[1])/2,HR=14.85,HS=1.09,HE=1.48,HV=HR-HS*(HX[1]-HC),HY0=HY[0]+(HR-HV)/HE,HY1=HY[1]-(HR-HV)/HE;
const HP=[[HS,0,HR-HS*HC],[-HS,0,HR+HS*HC],[0,HE,HR-HE*HY0],[0,-HE,HR+HE*HY1]];
const house=union([cornice(rect(HX[0],HY[0],HX[1],HY[1]),HP,HV),...[HY0+.3,HY1-.3].map(y=>prism(rect(HC-.45,y-.45,HC+.45,y+.45),HR-1.5,15.6))]);

// Toren (BAG 0236100000004637): onderbouw x -24,0..-14,5, y -1,0..8,37, vrij van het schip (2,5 m tussenruimte).
// Overhoekse steunberen op de vier hoeken (BAG: 1,9 m breed, 0,6 m buiten de hoek), met een versnijding op NAP +11,4 en een
// afgeschuinde kop rond NAP +22,6. Bovenkant van de onderbouw (boogfries) op NAP +21,2 met een versnijding van 0,5 m onder 45°
// naar de tweede geleding (x -23,5..-15,0, y -0,5..7,87) tot NAP +32,8 (AHN 32,7..32,9 rond de rand). De overhoekse
// steunberen van de tweede geleding springen 0,7 m uit tot NAP +26,5 en 0,35 m tot NAP +30,0 (pinakels weggelaten).
// Daarop de achtkante aanzet van de derde geleding (AHN 34,5..35,5 over 7 m) tot NAP +35,0 met een tentdakje tot NAP +36,3
// (AHN 36,0..36,6 in het midden; vlaggenmast en haan weggelaten). Hoogtes van de geledingen uit foto's, geschaald op het AHN.
const T0=[-24.0,-1.0],T1=[-14.5,8.37],TC=[(T0[0]+T1[0])/2,(T0[1]+T1[1])/2],Z1=21.2,SB=.5,Z2=32.8,ZO=35.0,ZP=36.3,RO=3.5;
const lower=rect(T0[0],T0[1],T1[0],T1[1]),upper=rect(T0[0]+SB,T0[1]+SB,T1[0]-SB,T1[1]-SB);
const corners=(inset)=>[[T0[0]+inset,T0[1]+inset,-1,-1],[T1[0]-inset,T0[1]+inset,1,-1],[T1[0]-inset,T1[1]-inset,1,1],[T0[0]+inset,T1[1]-inset,-1,1]];
// Overhoekse steunbeer: hoek c, richting d naar buiten (diagonaal), breedte w, trappen [[uitsprong, z_onder, z_boven]...];
// de kop loopt onder 45° de muur in.
const diagPier=([cx,cy,sx,sy],w,steps)=>{const d=[sx/Math.SQRT2,sy/Math.SQRT2],t=[-d[1],d[0]],parts=[];
  for(const [o,z0,z1] of steps){const p=[];for(const s of [-w/2,w/2])for(const [oo,z] of [[-1.4,z0],[o,z0],[o,z1],[-1.4,z1+o+1.4]])p.push([cx+t[0]*s+d[0]*oo,cy+t[1]*s+d[1]*oo,z]);parts.push(hull(p))}
  return union(parts)};
const lowerPiers=corners(0).map(c=>diagPier(c,1.9,[[.6,BN,11.4],[.25,11.0,22.6]]));
const upperPiers=corners(SB).map(c=>diagPier(c,1.5,[[.7,Z1,26.5],[.35,26.0,30.0]]));
const oct=(r,z)=>Array.from({length:8},(_,i)=>{const a=Math.PI/8+i*Math.PI/4,rr=r/Math.cos(Math.PI/8);return [TC[0]+rr*Math.cos(a),TC[1]+rr*Math.sin(a),z]});
const tower=union([prism(lower,BN,Z1),hull([...ring(lower,Z1-.01),...ring(upper,Z1+SB)]),prism(upper,Z1,Z2),
  ...lowerPiers,...upperPiers,hull([...oct(RO,Z2-.5),...oct(RO,ZO)]),hull([...oct(RO,ZO-.01),[TC[0],TC[1],ZP]])]);


// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP, spitse top (rondbogen ook spits, want een ronde
// nis zou een overhang geven).
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.5,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const cuts=[];
// Schip: vijf spitsboogvensters in elke langsgevel (foto's), 1,3 m breed van NAP +7,4 tot +12,2; in de oostgevel één
// spitsboogvenster ten zuiden van het portaal, in de westgevel de ingang.
for(const x of [-8.4,-4.2,0,4.2,8.4])for(const s of [1,-1])cuts.push(niche([x,s*YH],[0,s],1.3,7.4,12.2,.3));
cuts.push(niche([XE,-5.6],[1,0],1.6,7.4,12.4,.3),niche([XW,0],[-1,0],1.6,NAP,NAP+3.2,.35));
// Toren, onderbouw: op elke gevel een groot spitsboogvenster of blind venster met tracering (2,4 m, NAP +11,8..+20,0), in de
// westgevel daaronder de ingang.
const faces=[[[T0[0],TC[1]],[-1,0]],[[T1[0],TC[1]],[1,0]],[[TC[0],T0[1]],[0,-1]],[[TC[0],T1[1]],[0,1]]];
for(const [c,n] of faces)cuts.push(niche(c,n,2.4,11.8,20.0,.4));
cuts.push(niche([T0[0],TC[1]],[-1,0],1.7,NAP,NAP+4.0,.4));
// Tweede geleding: vier smalle spitsboognissen per gevel (de middelste twee zijn galmgaten), 1,0 m breed, NAP +23,8..+31,3.
for(const [c0,n] of faces){const c=[c0[0]-n[0]*SB,c0[1]-n[1]*SB],t=[-n[1],n[0]];
  for(const o of [-2.175,-.725,.725,2.175])cuts.push(niche([c[0]+t[0]*o,c[1]+t[1]*o],n,1.0,23.8,31.3,.35))}
// Kerk en toren staan los van elkaar (2,5 m tussenruimte): twee nodes, elk één gesloten solid.
const cut=union(cuts),kerk=union([nave,porch,house]).subtract(cut).translate([0,0,-NAP]),toren=tower.subtract(cut).translate([0,0,-NAP]);
if(process.argv.includes('--components'))for(const [k,m] of [['kerk',kerk],['toren',toren]])for(const c of m.decompose())console.log(k,'component',c.volume(),c.genus(),c.boundingBox());

// Maaiveldpunten 0,8 m buiten de muren: langs beide langsgevels, voor de west- en oostgevel van het schip (naast het portaal)
// en rond de toren (AHN-DTM 4,65..4,93).
const groundSamplePoints=[[-8,-8.8],[8,-8.8],[-8,8.8],[8,8.8],[-12.8,-5],[12.8,-6.2],[16.5,-4.9],[22.4,1.5],[18.6,8.2],[-24.8,3.7],[-19.25,-1.8],[-19.25,9.2]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',kerk],['building:toren',toren]],catalog:{name:'N.H. Petruskerk Beesd',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0236100000022771','NL.IMBAG.Pand.0236100000004637','NL.IMBAG.Pand.0236100000021235'],
  description:'Sint-Pieterskerk of Petruskerk in Beesd: wit gepleisterde zaalkerk uit 1825 met kroonlijst, vijf spitsboogvensters per langsgevel en een afgeknot schilddak, en de vrijstaande, onvoltooide laatgotische toren (circa 1500 en tweede kwart 16e eeuw) met overhoekse steunberen, spitsboognissen en een achtkante aanzet met tentdakje; X langs de langsgevels naar het oosten (oostnoordoost), Y naar het noorden, oorsprong in het midden van het schip op RD 141557,38, 432873,40, z = 0 op NAP +4,75.',
  realWorld:{groundNapM:NAP,naveEavesNapM:EV,naveFlatRoofNapM:R,roofPitchDeg:54.3,naveM:[+(XE-XW).toFixed(2),2*YH],towerM:[+(T1[0]-T0[0]).toFixed(2),+(T1[1]-T0[1]).toFixed(2)],
    towerLowerStageNapM:Z1,porchRoofNapM:10.85,houseEavesNapM:+HV.toFixed(2),houseRidgeNapM:HR,towerUpperStageNapM:Z2,towerOctagonNapM:ZO,towerTopNapM:ZP,built:'toren ca. 1500 en 2e kwart 16e eeuw, kerk 1825',monument:'rijksmonumenten 16482 en 16483'},
  sources:['https://www.reliwiki.nl/index.php?curid=12543','https://monumentenregister.cultureelerfgoed.nl/monumenten/16482','https://monumentenregister.cultureelerfgoed.nl/monumenten/16483',
    'https://commons.wikimedia.org/wiki/Category:Petruskerk_(Beesd)','https://www.wikidata.org/wiki/Q17374061','https://www.openstreetmap.org/way/47779594',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0236100000022771','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0236100000004637','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0236100000021235',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
