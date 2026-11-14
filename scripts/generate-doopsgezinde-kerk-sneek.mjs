import {CrossSection,union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Doopsgezinde kerk Sneek (Singel 28, 1842, P.J. Rollema; rijksmonument 34067; BAG-bouwjaar 1856): neoclassicistische
// bakstenen zaalkerk onder een afgeplat schilddak met afgeronde oosthoeken (binnen een halfronde sluiting). Aan de
// Singel (west) een gepleisterde frontpartij met vier pilasters, hoofdgestel en driehoekig fronton met oculus; aan
// de oostkant een lagere achterbouw van twee lagen onder een eigen afgeplat schilddak, met lunetvensters.
// Gebouwstelsel: u langs de as van de frontpartij (west) naar de achterbouw (oost), -7,9 graden in RD (gemeten aan
// de randen van het platte dak en de zijmuren in de 3D BAG); v naar het noorden, symmetrisch om de as.
const slug='doopsgezinde-kerk-sneek',B=-.3,O=[173505.044,560522.817],deg=-7.9,axis=[+Math.cos(deg*Math.PI/180).toFixed(5),+Math.sin(deg*Math.PI/180).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Hoogtes in m boven maaiveld NAP +0,80 (AHN dtm_05m rond de kerk 0,6 tot 1,0).
// Schip: BAG-contour 0091100000016715 in het gebouwstelsel, 15,54 m breed tussen de zijmuren (v = +-7,77), voorgevel
// op u = -12,15; de oosthoeken zijn cirkelbogen (middelpunt u = 6,8, v = +-1,97, straal 5,8; fit op de BAG-punten
// binnen 3 cm) die bij v = +-5,05 op de achterbouw aansluiten.
const HW=7.77,U0=-12.15,AC=[6.8,1.97],AR=5.8,UJ=AC[0]+Math.sqrt(AR*AR-(5.05-AC[1])**2);
const arcS=[];{const a0=-Math.PI/2,a1=Math.atan2(-(5.05-AC[1]),UJ-AC[0]);for(let k=0;k<=10;k++){const a=a0+(a1-a0)*k/10;arcS.push([AC[0]+AR*Math.cos(a),-AC[1]+AR*Math.sin(a)])}}
// Tegen de klok: zuidmuur, zuidoostboog, aansluiting op de achterbouw (koorde u = UJ), noordoostboog, noordmuur, voorgevel.
const hallPoly=[[U0,-HW],...arcS,...arcS.slice().reverse().map(([u,v])=>[u,-v]),[U0,HW]];
// Schipdak (AHN dsm_05m en 3D BAG LoD2.2): goot NAP +10,25, alle dakvlakken 1,08 (47 graden) vanaf de eigen muur,
// plat dak op NAP +16,2 (u -6,6 tot 6,3, v +-2,2). Op de koorde naar de achterbouw ligt een denkbeeldige goot,
// zodat het oostschild (3D BAG 1,09) en de kegelvlakken boven de bogen vanzelf ontstaan.
const E=9.45,S=1.08,TOP=15.4,OV=.3;
const edges=P=>P.map((p,i)=>{const q=P[(i+1)%P.length],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);return {p,q,l,n:[dy/l,-dx/l]}});
const planesOf=(es,e0,s)=>es.map(e=>[-s*e.n[0],-s*e.n[1],e0+s*(e.n[0]*e.p[0]+e.n[1]*e.p[1])]);
// Overstek van 0,3 m (witte kroonlijst op de foto's) op een kraag van 45 graden; niet over de koorde naar de achterbouw.
const block=(P,e0,s,top,keep)=>{const off=new CrossSection([P]).offset(OV,'Miter',4).intersect(keep).toPolygons()[0],zF=e0-s*OV-.1,zK=zF-OV;
  return trim(hull([...P.flatMap(([u,v])=>[[u,v,B],[u,v,zK]]),...off.flatMap(([u,v])=>[[u,v,zF],[u,v,top]])]),planesOf(edges(P),e0,s))};
const hall=block(hallPoly,E,S,TOP,CrossSection.square([40,40]).translate([UJ-40,-20]));
// Achterbouw (3D BAG en AHN): u = UJ tot 17,36, v = +-5,05; goot NAP +10,35, dakvlakken 0,95 (44 graden), plat dak
// NAP +13,1 dat in het oostschild van het schip overgaat. Het westdeel loopt binnen het schip door.
const RU1=17.36,RW=5.05,RE=9.55,RS=.95,RTOP=12.3;
const rearPoly=[[UJ,-RW],[RU1,-RW],[RU1,RW],[UJ,RW]];
const rearWest=prism(rect(8.6,-RW,UJ+.01,RW),B,RE-.5);
const rear=union([block(rearPoly,RE,RS,RTOP,CrossSection.square([40,40]).translate([UJ,-20])),trim(prism(rect(8.6,-RW,UJ+.05,RW),B,RTOP),planesOf(edges(rearPoly).filter((e,k)=>k!==3),RE,RS)),rearWest]);
// Frontpartij (frontale foto's, geschaald op de BAG-breedte 9,67 m en de AHN-nok NAP +12,95): 3,03 m voor het schip,
// pilasters tot 8,3 m, hoofdgestel 0,27 m voor de gevel op een kraag van 45 graden tot 10,11 m, fronton en het dak
// erachter als zadeldak van 0,4 (22 graden, 3D BAG) tot 12,15 m, dat in het westschild van het schip verdwijnt.
const FU=-15.18,FW=4.835,ZE0=8.3,ZE1=10.11,FO=.27,FS=.4;
const front=prism(rect(FU,-FW,U0+1.5,FW),B,ZE0);
const entab=hull([...rect(FU,-FW,U0+1.5,FW).map(([u,v])=>[u,v,ZE0-FO]),...rect(FU-FO,-FW-FO,U0+1.5,FW+FO).flatMap(([u,v])=>[[u,v,ZE0],[u,v,ZE1]])]);
const PW=FW+FO,pediment=hull([FU-FO,-9].flatMap(u=>[[u,-PW,ZE1-.01],[u,PW,ZE1-.01],[u,0,ZE1+FS*PW]]));
// Vier pilasters van 1,0 m, 0,2 m voor de gevel, op v = +-2,3 en +-4,0; stenen plint van 1,2 m, 0,15 m voor de gevel.
const pil=[-4,-2.3,2.3,4].map(v=>prism(rect(FU-.2,v-.5,FU+.1,v+.5),B,ZE0));
const plinth=prism(rect(FU-.15,-FW,FU+.1,FW),B,1.2);
let solid=union([hall,rear,front,entab,pediment,...pil,plinth]);
// Vensters en deuren als blinde nissen met een top van 45 graden (spitsboog- en rondboogvensters benaderd).
const niche=(u,v,n,w,z0,z1,depth=.35)=>{const r=w/2,t=[-n[1],n[0]],p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-.4,depth])p.push([u-n[0]*d+t[0]*a,v-n[1]*d+t[1]*a,b]);return hull(p)};
const diamond=(u,v,n,w,zc,depth=.3)=>{const r=w/2,t=[-n[1],n[0]],p=[];for(const [a,b] of [[-r,zc],[r,zc],[0,zc-r],[0,zc+r]])for(const d of [-.4,depth])p.push([u-n[0]*d+t[0]*a,v-n[1]*d+t[1]*a,b]);return hull(p)};
const cuts=[];
// Zijmuren: vier hoge spitsboogvensters per kant (foto's noord- en zuidzijde), 1,5 m breed, 1,8 tot 7,9 m.
for(const u of [-8.9,-4.5,-.1,4.3])cuts.push(niche(u,-HW,[0,-1],1.5,1.8,7.9),niche(u,HW,[0,1],1.5,1.8,7.9));
// Eén spitsboogvenster in elke afgeronde hoek (foto noordoosthoek), loodrecht op de boog.
for(const s of [-1,1]){const a=-61*Math.PI/180,n=[Math.cos(a),Math.sin(a)];cuts.push(niche(AC[0]+AR*n[0],s*(-AC[1]+AR*n[1]),[n[0],s*n[1]],1.4,1.8,7.6))}
// Frontpartij: deur met bovenlicht 1,8 m breed tot 3,6 m, rondboogvenster 2,1 m breed van 4,3 tot 7,9 m, oculus in
// het fronton als ruit van 1,0 m.
cuts.push(niche(FU,0,[-1,0],1.8,0,3.6),niche(FU,0,[-1,0],2.1,4.3,7.9),diamond(FU-FO,0,[-1,0],1.0,11.0));
// Achterbouw (foto achtergevel): vier rondboogvensters beneden (1,1 m, 0,8 tot 4,4 m) en twee lunetten boven
// (2,6 m breed, 7,4 tot 8,7 m); in de noord- en zuidgevel één lunet en één venster.
for(const v of [-3.5,-1.2,1.2,3.5])cuts.push(niche(RU1,v,[1,0],1.1,.8,4.4));
for(const v of [-2.15,2.15])cuts.push(niche(RU1,v,[1,0],2.6,7.4,8.7));
for(const s of [-1,1])cuts.push(niche(14.6,s*RW,[0,s],2.6,7.4,8.7),niche(14.6,s*RW,[0,s],1.1,.8,4.4));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
const gp=[[-16,-3],[-16,3],[-13,-8.5],[-13,8.5],[-5,-8.5],[-5,8.5],[3,-8.5],[3,8.5],[10,-7.8],[10,7.8],[18.1,-3],[18.1,3]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Doopsgezinde Kerk Sneek',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0091100000016715'],
  description:'Neoclassicistische zaalkerk uit 1842 onder een afgeplat schilddak met afgeronde oosthoeken, gepleisterde frontpartij met vier pilasters en fronton aan de Singel en een lagere achterbouw met lunetvensters; X langs de as van de frontpartij naar de achterbouw.',
  realWorld:{groundNapM:.8,eavesNapM:10.25,roofFlatNapM:16.2,roofPitchDeg:47,pedimentTopNapM:12.95,rearEavesNapM:10.35,rearFlatNapM:13.1,planM:[32.5,15.54],frontPartM:[3.03,9.67]},
  sources:['https://reliwiki.nl/index.php/Sneek,_Singel_28_-_Doopsgezinde_Kerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/34067','https://www.openstreetmap.org/way/285831719','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0091100000016715','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
