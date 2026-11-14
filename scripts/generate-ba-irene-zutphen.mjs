import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// B.A. Irene (Irenekapel) in De Hoven, Zutphen, Schoolstraat 51: kleine kerkzaal zonder toren (Reliwiki: in gebruik genomen in
// 1908, architect A. Warnaar; BAG-bouwjaar 1919), sinds 1990 in gebruik bij de hervormd-gereformeerde evangelisatie, die het
// gebouw in 2013 kocht en in 2017 renoveerde. Gepleisterde zaal onder een zadeldak met pannen, een kale tuitgevel naar het
// westen met twee spitsboogdeuren, drie spitsboogvensters per langsgevel onder een geprofileerde gootlijst, en aan de oostkant
// een lage platte aanbouw die 1,25 m achter de straatgevel terugspringt. Eén BAG-pand (0301100000015145) voor zaal en aanbouw;
// de schuurtjes ten noorden ervan (pand 0301100000020587, 1988, geen verblijfsobject) horen niet bij de kerk.
// Gebouwstelsel: u langs de straatgevel (19,5 graden in RD, BAG-gevels en de nok in de 3D BAG), v 90 graden linksom (naar het
// noorden, van de Schoolstraat af). De zuidwesthoek, RD 209385,881 / 461844,141, ligt op u = 0, v = 0. De oorsprong ligt
// midden op de nok (u = 7, v = 4,175); het model staat in x = u - 7, y = v - 4,175; de tuitgevel kijkt naar -x, de straat ligt
// naar -y.
// Hoogtes: AHN dtm_05m NAP +7,70..7,79 aan de straat en de westkant, +7,80..7,86 aan de noordkant; de modelnul op NAP +7,75.
const slug='ba-irene-zutphen',G0=7.75,B=-.3,UO=7,W=8.35,VC=W/2,VO=VC;
const C0=[209385.881,461844.141],A=Math.atan2(4.714,13.309),ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+UO*ax[0]+VO*nx[0]).toFixed(2),+(C0[1]+UO*ax[1]+VO*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top=30)=>trim(prism(poly,B,top),planes);

// Kerkzaal (BAG: u = 0 tot 14,05, v = 0 tot 8,35). Goten op NAP +13,2 (3D BAG 13,14-13,25, AHN-DSM 13,1-13,3), nok op
// NAP +16,42 (3D BAG 16,37-16,44, AHN-DSM 16,2-16,4) midden boven de zaal; beide dakvlakken 37,6 graden (3D BAG 37,5-37,7).
const U1=14.05,EAVE=13.2-G0,RIDGE=16.42-G0,K=(RIDGE-EAVE)/VC;
const southRoof=[0,K,EAVE],northRoof=[0,-K,EAVE+K*W];
const roofZ=(v)=>v<=VC?EAVE+K*v:EAVE+K*(W-v);
const hall=roofed(rect(0,0,U1,W),[southRoof,northRoof]);
// Pannen steken 0,3 m over beide kopgevels uit (AHN-DSM: dak tot u = -0,4): windveer met een onderkant onder 45 graden.
const verge=(uWall,uOut)=>{const uIn=uWall-(uOut-uWall),parts=[];for(const [v0,v1] of [[0,VC],[VC,W]]){const p=[];for(const v of [v0,v1])p.push([uIn,v,roofZ(v)-.6],[uWall,v,roofZ(v)-.6],[uIn,v,roofZ(v)],[uOut,v,roofZ(v)-.25],[uOut,v,roofZ(v)]);parts.push(hull(p))}return parts};
// Geprofileerde gootlijst langs beide langsgevels (foto: brede witte lijst onder de goot): 0,3 m uit de gevel, voorkant 0,25 m,
// onderkant steiler dan 45 graden terug naar de gevel.
const cornice=(vWall,vOut)=>{const vIn=vWall-(vOut-vWall),p=[];for(const u of [-.3,U1+.3])p.push([u,vIn,EAVE-.85],[u,vWall,EAVE-.85],[u,vIn,EAVE],[u,vOut,roofZ(vWall)-.3*K-.25],[u,vOut,roofZ(vWall)-.3*K]);return hull(p)};
const eaves=[cornice(0,-.3),cornice(W,W+.3)];

// Lage aanbouw aan de oostkant (BAG: springt op u = 14,12 1,25 m terug, schuine noordoostgrens langs de schuurtjes naar
// u = 19,77, v = 5,62 en terug naar de zaal op u = 13,61, v = 8,35); plat dak op NAP +11,1 (3D BAG 11,06-11,12, AHN-DSM 11,1).
const FLAT=11.1-G0;
const annex=prism([[U1-.15,1.25],[17.84,1.25],[19.77,5.62],[U1-.15,8.22]],B,FLAT);

let solid=union([hall,...verge(0,-.3),...verge(U1,U1+.3),...eaves,annex]);

// Vensters en deuren als blinde nissen met een spitse bovenkant van 45 graden. niche(u, v, hoek, breedte, z0, z1, diepte): (u, v)
// op het geveloppervlak, hoek = richting de muur in.
const niche=(u,v,ang,w,z0,z1,depth=.35)=>{const r=w/2,p=[];
  for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-.6,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,ang-90]).translate([u,v,0])};
const cuts=[];
// Tuitgevel (foto Reliwiki): twee spitsboogdeuren met bovenlicht, 1,15 m breed en 3,9 m hoog, symmetrisch naast het midden.
cuts.push(niche(0,VC-1.5,0,1.15,0,3.9),niche(0,VC+1.5,0,1.15,0,3.9));
// Langsgevels: drie spitsboogvensters (foto straatgevel: borstwering 1,85 m, top 4,35 m, ongeveer 1 m breed); de noordgevel
// gespiegeld aangenomen.
for(const u of [3.5,7,10.5])cuts.push(niche(u,0,90,1,1.85,4.35),niche(u,W,-90,1,1.85,4.35));
// Aanbouw: dienstingang in de teruggesprongen straatgevel.
cuts.push(niche(15.3,1.25,90,1,0,2.4));
solid=union(solid.subtract(union(cuts)).decompose().filter(c=>c.volume()>.01)).translate([-UO,-VO,0]);

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8 m buiten de gevels: drie langs de straatgevel, drie in het gangetje langs de noordgevel, twee voor de
// tuitgevel en twee voor de teruggesprongen aanbouw (u, v; hieronder als x = u - 7, y = v - 4,175).
const groundSamplePoints=[[2,-.8],[7,-.8],[12,-.8],[2,9.1],[7,9.1],[12,9.1],[-.8,2],[-.8,6.3],[15.5,.45],[17.2,.45]].map(([u,v])=>[+(u-UO).toFixed(2),+(v-VO).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'B.A. Irene Zutphen',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0301100000015145'],
  description:'Kerkzaal (Irenekapel) van 1908/1919 met zadeldak, tuitgevel met twee spitsboogdeuren (-x), drie spitsboogvensters per langsgevel onder een gootlijst, windveren over beide kopgevels en een lage platte aanbouw aan de oostkant (+x); oorsprong midden op de nok.',
  realWorld:{groundNapM:G0,ridgeNapM:16.42,eavesNapM:13.2,roofPitchDeg:+(Math.atan(K)*180/Math.PI).toFixed(1),hallM:[U1,W],annexRoofNapM:11.1},
  sources:['https://reliwiki.nl/index.php/Zutphen,_Schoolstraat_51_-_Irenekapel','https://www.openstreetmap.org/way/269590179','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0301100000015145','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
