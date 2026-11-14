import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Immanuëlkerk in Oldebroek, Zuiderzeestraatweg 93: boerderij uit 1918 (gemeentelijk monument), sinds 2012 kerk van de
// Hersteld Hervormde Gemeente Oldebroek-'t Harde; de kerkzaal zit in de deel, entree en consistorie in het voorhuis (Reliwiki).
// Voorhuis aan de Zuiderzeestraatweg onder een schilddak met twee schoorstenen op de nokeinden, een dakkapel boven de
// voordeur en een witte kroonlijst; daarachter een korte tussenzone met een flauwer dak en een hogere goot, en de lange deel
// onder een zadeldak van 44 graden met lage goten en een topgevel met deeldeur naar het zuidoosten (AHN, 3D BAG, foto's).
// Gebouwstelsel: u langs de nok van de deel van de voorgevel naar de achtergevel (-52,1 graden in RD, langs de BAG-gevels),
// v 90 graden linksom (noordoost), (u, v) = (0, 0) op de westhoek van BAG-pand 0269100000001456, RD 189476,57, 495437,50.
// De oorsprong van het model ligt op (u, v) = (15,5, 5,8). Alle hoogtes in NAP; het maaiveld rond de kerk ligt op NAP
// +2,80 tot 2,93 (AHN dtm_05m), het model staat op NAP +2,85.
const slug='immanuelkerk-oldebroek',deg=-52.1,rad=deg*Math.PI/180,G0=2.85,B=G0-.3,U0=15.5,V0=5.8;
const C0=[189476.57,495437.50],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Binnenblok over de gevels plus een overstek van d over de zijden in sides [u0, v0, u1, v1], beide afgesneden door de
// dakvlakken; onder het overstek een kraag van 45 graden vanaf de gevel (zs = goot aan de buitenrand van die zijde).
const roofed=(u0,v0,u1,v1,d,planes,sides=[1,1,1,1])=>{
  const e=sides.map(s=>s?d:0),R=[u0-e[0],v0-e[1],u1+e[2],v1+e[3]],q=Math.SQRT2;
  const zAt=(u,v)=>Math.min(...planes.map(([a,b,c])=>a*u+b*v+c));
  const inner=trim(prism(rect(u0,v0,u1,v1),B,14),planes);
  let over=trim(prism(rect(...R),B,14),planes);
  const defs=[[[-1,0],-u0,[R[0],(v0+v1)/2]],[[0,-1],-v0,[(u0+u1)/2,R[1]]],[[1,0],u1,[R[2],(v0+v1)/2]],[[0,1],v1,[(u0+u1)/2,R[3]]]];
  defs.forEach(([n,w,o],k)=>{if(sides[k])over=over.trimByPlane([-n[0]/q,-n[1]/q,1/q],(zAt(...o)-d-w)/q)});
  return union([inner,over]);
};

// Voorhuis (BAG 1456, u = 0 tot 8,3; de achtergevel uit de nok en de foto's): schilddak met de nok evenwijdig aan de
// voorgevel op u = 4,15 en NAP +10,8 (AHN 10,7-10,8, 3D BAG 10,79-10,82). Voor- en achterschild 0,89 (41,7 graden; AHN-fit
// 0,81, 3D BAG 0,89 en 0,88), zijschilden 1,7 (60 graden; 3D BAG 1,72 en 1,69), de nok van v = 2,0 tot 9,6. Witte kroonlijst:
// overstek 0,35 m met de goot op NAP +6,8 aan de buitenrand.
const VU=8.3,VW=11.61,VR=10.8,VK=.89,VH=1.7,VD=.35,VG=VR-VK*(4.15+VD);
const front=roofed(0,0,VU,VW,VD,[[VK,0,VR-VK*4.15],[-VK,0,VR+VK*4.15],[0,VH,VG+VH*VD],[0,-VH,VG+VH*(VW+VD)]]);
// Schoorstenen op de nokeinden (AHN-pieken NAP +11,2-11,3 op v = 2,0 en 8,8; foto's), 0,9 m in het vierkant.
const chimneys=[2.1,8.8].map(v=>prism(rect(4.15-.45,v-.45,4.15+.45,v+.45),VR-1,11.45));
// Dakkapel boven de voordeur (AHN-bult op v = 5-6,4, foto's 2017-2023): 1,8 m breed, gevel op de voorgevel, goten op
// NAP +8,5, eigen zadeldakje met de nok haaks op de voorgevel tot NAP +9,3.
const DV=5.85,DW=.9,DG=8.5,DR=9.3,DK=(DR-DG)/DW;
const dormer=trim(prism(rect(.05,DV-DW,3.2,DV+DW),VG-.4,DR+.1),[[0,DK,DR-DK*DV],[0,-DK,DR+DK*DV]]);

// Tussenzone (u = 8,3 tot 12,8; 3D BAG-vlak tot u = 12,8): zelfde nok als de deel, maar flauwere schilden (AHN-fit 0,82
// en 0,85) en dus een goot ongeveer 0,6 m hoger (AHN NAP +6,2 op de gevellijn tegen 5,3 verderop).
const RV=5.7,RR=10.88,MK=.83,AD=.3;
const mid=roofed(VU-.2,0,12.8,VW,AD,[[0,MK,RR-MK*RV],[0,-MK,RR+MK*RV]],[0,1,0,1]);
// Deel (u = 12,8 tot 30,96): zadeldak met de nok op v = 5,7 en NAP +10,88 (AHN-fit 0,973 en -0,992, snijlijn 10,92; 3D BAG
// 10,80-10,90), lage goten (NAP +5,3 zuidwest, +5,0 noordoost op de gevellijn), overstek 0,3 m. Topgevel naar het zuidoosten.
const KS=.975,KN=.99,DE=30.96;
const barn=roofed(12.7,0,DE,VW,AD,[[0,KS,RR-KS*RV],[0,-KN,RR+KN*RV]],[0,1,0,1]);

// Vensters, deuren en deeldeur als blinde nissen met een spitse top van 45 graden.
// niche: breedte langs de gevel, diepte naar binnen vanaf 0,1 m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  const l=Math.hypot(n[0],n[1]);return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]/l*.1,y+n[1]/l*.1,0])};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0],cuts=[];
// Voorgevel (foto's 2017 en 2023, afgemeten op de gevelbreedte): vier hoge vensters van 1,1 m en de voordeur in het midden.
for(const v of [1.8,4.3,7.4,10.35])cuts.push(niche(0,v,1.1,G0+.8,G0+3.2,W));
cuts.push(niche(0,DV,1.1,G0+.05,G0+3.0,W));
cuts.push(niche(.05,DV,.8,DG-1.4,DG+.1,W,.3));
// Zijgevels van het voorhuis: twee vensters per kant (zuidwest op de foto's; noordoost aangenomen).
for(const u of [2,6.3]){cuts.push(niche(u,0,1.1,G0+.8,G0+3.2,S));cuts.push(niche(u,VW,1.1,G0+.8,G0+3.2,N))}
// Lage zijgevels van tussenzone en deel: deuren en kleine vensters op een steek van 2,5 m (zuidwest op de foto van de
// achterkant; noordoost aangenomen).
cuts.push(niche(10.5,0,1.0,G0+.05,G0+2.3,S),niche(10.5,VW,1.0,G0+.05,G0+2.3,N));
for(const u of [14,16.5,19,21.5,24,26.5,29]){cuts.push(niche(u,0,.9,G0+.6,G0+1.75,S));cuts.push(niche(u,VW,.9,G0+.6,G0+1.5,N))}
// Achtergevel (foto 2017): deeldeur van 2,9 m in het midden, twee zijdeuren, een venster in de topgevel.
cuts.push(niche(DE,6.1,2.9,G0+.05,G0+2.8,E),niche(DE,1.5,1.0,G0+.05,G0+2.3,E),niche(DE,10.4,1.0,G0+.05,G0+2.3,E));
cuts.push(niche(DE,RV,1.0,G0+3.9,G0+5.3,E));

const solid=union([front,...chimneys,dormer,mid,barn]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7 m buiten de gevels (modelcoördinaten): voor de voorgevel, langs beide langsgevels en voor de achtergevel.
const gp=[[-.7,2],[-.7,6],[-.7,10],[4,-.7],[12,-.7],[20,-.7],[28,-.7],[31.66,2],[31.66,6],[31.66,10],[28,12.31],[20,12.31],[12,12.31],[4,12.31]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Immanuëlkerk Oldebroek',origin:O,xAxis:axis,groundOffsetMetres:-.5,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0269100000001456'],
  description:'Immanuëlkerk (boerderij uit 1918, kerk sinds 2012) aan de Zuiderzeestraatweg 93 in Oldebroek: voorhuis onder een schilddak met kroonlijst, twee schoorstenen en een dakkapel, tussenzone met hogere goot en een deel onder een zadeldak van 44 graden met topgevel en deeldeur; vensters en deuren als nissen; X langs de nok van de voorgevel naar de achtergevel (zuidoost), Y naar het noordoosten, oorsprong in de deel op het maaiveld (NAP +2,85).',
  realWorld:{groundNapM:G0,frontHouseRidgeNapM:VR,frontHouseEavesNapM:+VG.toFixed(2),frontHouseRoofPitchDeg:41.7,frontHouseHipPitchDeg:59.5,chimneyTopNapM:11.45,dormerRidgeNapM:DR,barnRidgeNapM:RR,barnEavesNapM:[+(RR-KS*RV).toFixed(2),+(RR-KN*(VW-RV)).toFixed(2)],barnRoofPitchDeg:44.4,lengthM:DE,widthM:VW,built:1918,churchSince:2012},
  sources:['https://reliwiki.nl/index.php/Oldebroek,_Zuiderzeestraatweg_93_-_Hersteld_Hervormde_Kerk','https://commons.wikimedia.org/wiki/File:Oldebroek_GM_Zuiderzeestraatweg_93.jpg','https://www.openstreetmap.org/way/282439478','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0269100000001456','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
