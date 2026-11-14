import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// De Open Hof, St.-Jacobiparochie (Georg van Saksenstraat 14; gebouwd 1904/1905 als gereformeerde kerk, nu PKN):
// bakstenen zaalkerk zonder toren onder een schilddak met dubbele bakgoot. De oude trapgevel is bij een
// renovatie vervangen door een vlakke, hogere voorgevel van gele baksteen met een verdiept middenvlak.
// Aan de noordkant een platgedekt verenigingsgebouw met golvende westgevel en een ingang in een nis tegen de
// kerk, aan de oostkant een platte aanbouw. Alles is één BAG-pand (0063100000002195).
// Gebouwstelsel: u langs de nok van west (voorgevel aan de straat) naar oost, 5,54 graden in RD; v naar het noorden.
const slug='pkn-gemeente-open-hof-st-jacobiparochie',B=-.3,O=[169458.7,587462.6],deg=5.54,axis=[+Math.cos(deg*Math.PI/180).toFixed(5),+Math.sin(deg*Math.PI/180).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Hoogtes in m boven maaiveld NAP +1,10 (AHN dtm_05m: zuid- en westzijde 1,06-1,08, noordzijde 1,30).
// Schilddak uit AHN dsm_05m (vlakfit): langsvlakken 0,96 (43,8 graden, rms 0,07), nok NAP +12,47;
// westschild 1,087 (47,4 graden), oostschild 1,163 (49,3 graden). 3D BAG LoD2.2 geeft dezelfde nok (12,50).
const R=11.37,S=.96,OV=.35;
// Zaal: BAG-contour u -9,68 (achter de voorgevel) tot 10,7 (oostmuur), v -4,9 tot 4,9.
const H={u0:-9.68,u1:10.7,v:4.9};
const planes=[[0,-S,R],[0,S,R],[1.087,0,18.13],[-1.163,0,19.1]];
// Bakgoot 0,35 m op een kraag van 45 graden langs de zijmuren en de oostmuur; aan de westkant loopt het
// schild door tot op de hogere voorgevel.
const zFas=R-S*(H.v+OV)-.1,zK=zFas-OV;
const nave=trim(hull([...rect(H.u0,-H.v,H.u1,H.v).flatMap(([u,v])=>[[u,v,B],[u,v,zK]]),...rect(-10.3,-H.v-OV,H.u1+OV,H.v+OV).flatMap(([u,v])=>[[u,v,zFas],[u,v,30]])]),planes);
// Voorgevel van gele baksteen (BAG: u -10,65 tot -9,68, v -5,2 tot 5,12): 1 m dik, 0,8 m boven de bakgoot
// (AHN-rand NAP +8,03..8,15), het middenvlak tussen twee verticale voegen 0,3 m terug.
const FR={u0:-10.65,u1:-9.68,v:5.25,top:7.05};
const front=prism(rect(FR.u0,-FR.v,FR.u1,FR.v),B,FR.top).subtract(prism(rect(FR.u0-1,-2.1,FR.u0+.3,2.1),.35,FR.top+1));
// Oostaanbouw met plat dak NAP +5,60 tegen de oostmuur.
const east=prism(rect(10.5,-4.8,15.55,4.6),B,4.5);
// Noordvleugel, plat dak NAP +4,64: BAG-contour met de golvende westgevel en de schuine noordwesthoek.
const north=prism([[-6.4,7.91],[-1.5,7.93],[-1.5,10.2],[12.5,10.4],[12.48,24.49],[-1.55,24.48],[-3.37,24.41],[-4.58,24.84],[-5.68,25.74],
  [-8.43,23.64],[-7.65,22.45],[-6.9,20.79],[-6.48,18.96],[-6.42,17.9],[-7.09,17.29],[-7.36,17.87],[-7.72,17.7],[-7.2,16.61],[-6.75,15.4],
  [-6.49,14.02],[-6.44,12.98],[-7.19,12.39],[-7.47,12.91],[-7.83,12.72],[-7.23,11.54],[-6.76,10.24],[-6.48,8.93]],B,3.54);
// Lagere tussenbouw en noordoostvleugel, plat dak NAP +4,00, tegen de noordmuur van de kerk; de ingang ligt
// in de open nis tussen kerk en noordvleugel (u -6,4 tot -1,5).
const low=prism([[-1.5,4.7],[10.6,4.7],[10.6,4.5],[18.02,4.5],[18.03,5.44],[18.13,10.14],[18.28,17.92],[12.2,17.96],[12.2,10.6],[-1.5,10.4]],B,2.92);
// Lichtkoepels en een ventilatiekap op de platte daken (ortho, AHN +0,3..1,0 m).
const kits=[[6.09,12.87,3.54],[5.89,7.06,2.92],[11.11,7.04,2.92]].map(([u,v,z])=>hull([...rect(u-.6,v-.6,u+.6,v+.6).flatMap(([a,b])=>[[a,b,z-.2],[a,b,z+.25]]),...rect(u-.4,v-.4,u+.4,v+.4).map(([a,b])=>[a,b,z+.5])]));
const vent=prism(circle([4.43,18.94],.5,8,Math.PI/8),3.3,4.5);
// Rondboogvensters in de rode zijmuren als blinde nissen met een spitse top: vijf per zijde, het eerste
// bijna twee traveeën achter de voorgevel (foto's noordzijde), borstwering 1,9 m, top 5,2 m.
const niche=(w,z0,z1,depth=.35)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-.3,depth])p.push([a,d,b]);return hull(p)};
const cuts=[];
for(const u of [-4.76,-1.61,1.54,4.69,7.84])cuts.push(niche(1.1,1.9,5.2).translate([u,-H.v,0]),niche(1.1,1.9,5.2).rotate([0,0,180]).translate([u,H.v,0]));
let solid=union([nave,front]).subtract(union(cuts));
solid=union([solid,east,north,low,...kits,vent]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'PKN gemeente Open Hof St.-Jacobiparochie',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-8,-5.8],[0,-5.8],[8,-5.8],[13,-5.6],[-11.4,-3],[-11.4,3],[-8.5,5.8],[-4,6.4],[-8.6,16],[3,25.3],[16.4,-1],[19,11]],
  replacesBuildings:['NL.IMBAG.Pand.0063100000002195'],
  description:'Zaalkerk uit 1904/1905 zonder toren onder een schilddak, met vlakke gele voorgevel en platgedekte aanbouwen aan de noord- en oostkant; X langs de nok van de voorgevel naar het oosten.',
  realWorld:{groundNapM:1.1,eavesNapM:7.33,ridgeNapM:12.47,roofPitchDeg:43.8,frontTopNapM:8.15,northWingRoofNapM:4.64,lowWingRoofNapM:4.0,eastWingRoofNapM:5.6,hallM:[21.3,9.8]},
  sources:['https://reliwiki.nl/index.php/Sint_Jacobiparochie,_Georg_van_Saksenstraat_14_-_De_Open_Hof','https://www.openstreetmap.org/way/302661445','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0063100000002195','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
