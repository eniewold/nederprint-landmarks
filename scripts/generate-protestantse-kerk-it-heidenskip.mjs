import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Protestantse kerk It Heidenskip, Branbuorren 18: rechtgesloten zaalkerk (1886, BAG 1898) met één dwarsarm aan de
// zuidoostkant, een geveltoren met uurwerk en ingesnoerde spits op de noordoostgevel (aan de vaart) en aan de
// zuidwestkant de driezijdig gesloten consistorie (1913) onder een schilddak met een open klokkenstoeltje op de top.
// Gebouwstelsel: u langs de nok van de consistorie (zuidwest) naar de torengevel (noordoost, 40,25 graden in RD),
// v naar het noordwesten. Oorsprong RD 162663, 551384.
const slug='protestantse-kerk-it-heidenskip',B=-.3,O=[162663,551384],deg=40.25,axis=[+Math.cos(deg*Math.PI/180).toFixed(5),+Math.sin(deg*Math.PI/180).toFixed(5)];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Maten in m boven maaiveld (AHN dtm_05m rond de kerk NAP -0,65) uit de BAG-contour, 3D BAG LoD2.2 en AHN dsm_05m.
// Schip 21,1 × 6,63 m: goten +4,5 (NAP 3,85), nok +6,78 (NAP 6,13), dakhelling 34,5 graden (3D BAG en AHN).
const E=4.5,R=6.78,VS=-2.93,VN=3.70,VC=(VS+VN)/2,SN=(R-E)/((VN-VS)/2);
const naveRoof=(dz=0)=>[[0,SN,R+dz-SN*VC],[0,-SN,R+dz+SN*VC]];
// Driezijdige sluiting (BAG): eindgevel op u -10,97, schuine zijden naar de langsgevels; schilddak met de top op de nok.
const UW=-10.97,UE=10.13,UA=UW+(R-E)/1.0;
const footprint=[[UW,-1.0],[-8.99,VS],[UE,VS],[UE,VN],[-9.04,VN],[UW,1.79]];
// Dakschild boven een gevellijn p→q (binnenkant links), door de goot en de top (UA, VC, R).
const hip=([px,py],[qx,qy])=>{const l=Math.hypot(qx-px,qy-py),nx=-(qy-py)/l,ny=(qx-px)/l,d=(UA-px)*nx+(VC-py)*ny,s=(R-E)/d;return [s*nx,s*ny,E-s*(px*nx+py*ny)]};
const nave=roofed(footprint,[...naveRoof(),hip([UW,1.79],[UW,-1.0]),hip([UW,-1.0],[-8.99,VS]),hip([-9.04,VN],[UW,1.79])]);
// Dwarsarm 5,53 × 5,7 m (BAG) met zadeldak van 39,5 graden, nok gelijk aan die van het schip, topgevel naar het zuidoosten.
const DU0=.72,DU1=6.25,DV=-8.63,DC=(DU0+DU1)/2,SD=(R-E)/((DU1-DU0)/2);
const armRoof=(dz=0)=>[[SD,0,R+dz-SD*DC],[-SD,0,R+dz+SD*DC]];
const arm=roofed(rect(DU0,DV,DU1,VC),armRoof());
// Topgevels van de torengevel en de dwarsarm met gemetselde afdekking 0,25 m boven de dakvlakken (foto's).
const gableNE=roofed(rect(UE-.4,VS,UE,VN),naveRoof(.25));
const gableSE=roofed(rect(DU0,DV,DU1,DV+.4),armRoof(.25));
// Geveltoren: houten uurwerkkast 1,7 m in het vierkant op de top van de noordoostgevel, bovenkant +8,45 (3D BAG NAP 7,77,
// AHN-piek 8,1), lijst met een schuine kraag, ingesnoerde vierkante spits tot +10,5 (foto's, geschaald op de goot).
const TU=UE-.85,TS=.85,TT=8.45;
const sq=(h,z,u=TU,v=VC)=>[[u-h,v-h,z],[u+h,v-h,z],[u+h,v+h,z],[u-h,v+h,z]];
const stage=prism(rect(TU-TS,VC-TS,TU+TS,VC+TS),5.5,TT-.25);
const cornice=hull([...sq(TS,TT-.26),...sq(TS+.1,TT-.05),...sq(TS+.1,TT)]);
const spireFoot=hull([...sq(TS+.1,TT-.01),...sq(.3,TT+.6)]);
const spire=hull([...sq(.3,TT+.59),[TU,VC,10.5]]);
// Klokkenstoel op de top van het schilddak: vierkant 1,3 m tot +7,85 met piramidedakje tot +8,4 (AHN-piek NAP 7,7, foto).
const LU=UA+.1,LS=.65;
const lantern=prism(rect(LU-LS,VC-LS,LU+LS,VC+LS),5.8,7.85);
const lanternCap=hull([...sq(LS,7.84,LU),[LU,VC,8.4]]);
let solid=union([nave,arm,gableNE,gableSE,stage,cornice,spireFoot,spire,lantern,lanternCap]);
// Nissen (0,25–0,35 m diep). angle 0: gevel naar -v (zuidoost), 180: naar +v (noordwest), -90: naar -u, 90: naar +u.
const place=(m,x,y,angle)=>m.rotate([0,0,angle]).translate([x,y,0]);
// Rondboogvensters als nis met een top van 45 graden, zodat het plafond zonder steun print.
const arched=(w,z0,z1,depth=.3)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-.1,depth])p.push([a,d,b]);return hull(p)};
// Wijzerplaat: rond met een top van 45 graden, ook om zonder steun te printen.
const dial=(w,zc,depth=.25)=>{const r=w/2,p=[];for(const [a,b] of [[-r,zc-.4*r],[-.4*r,zc-r],[.4*r,zc-r],[r,zc-.4*r],[r,zc+.1*r],[0,zc+1.1*r],[-r,zc+.1*r]])for(const d of [-.1,depth])p.push([a,d,b]);return hull(p)};
const square=(w,z0,z1,depth=.3)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1],[-r,z1]])for(const d of [-.1,depth])p.push([a,d,b]);return hull(p)};
const cuts=[];
// Zuidoostgevel van het schip: drie hoge rechte vensters en een smal rondboogvenster tussen consistorie en dwarsarm,
// een rondboogvenster tussen dwarsarm en torengevel.
for(const u of [-7.8,-6.1,-4.5])cuts.push(place(square(.9,1.7,3.85),u,VS,0));
cuts.push(place(arched(.8,1.6,3.85),-.9,VS,0),place(arched(1.0,1.9,3.9),7.9,VS,0));
// Dwarsarm: twee rondboogvensters in elke zijgevel en in de topgevel, met een lunet in de top.
for(const v of [-4.64,-6.92])cuts.push(place(arched(1.1,2.0,4.1),DU0,v,-90));
for(const v of [-6.66,-4.21])cuts.push(place(arched(1.0,1.9,3.9),DU1,v,90));
for(const u of [2.4,4.6])cuts.push(place(arched(.9,2.0,3.8),u,DV,0));
cuts.push(place(arched(.8,5.0,5.6),DC,DV,0));
// Noordwestgevel (geen foto): vier rondboogvensters, twee aan elke kant van de kansel tegenover de dwarsarm (geschat).
for(const u of [-6.0,-2.5,1.2,5.8])cuts.push(place(arched(1.0,1.9,3.9),u,VN,180));
// Torengevel: ingang met omlijsting en een lunet erboven; consistorie: deur in de zuidelijke schuine zijde.
cuts.push(place(square(1.3,0,2.7,.35),UE,VC,90),place(arched(.8,4.6,5.3),UE,VC,90));
cuts.push(place(square(1.1,0,2.8,.35),(UW-8.99)/2,(-1.0+VS)/2,-44.6));
// Wijzerplaten van het uurwerk aan drie zijden en rondboogopeningen in de klokkenstoel.
for(const [x,y,a] of [[TU+TS,VC,90],[TU,VC-TS,0],[TU,VC+TS,180]])cuts.push(place(dial(.9,7.45),x,y,a));
for(const [x,y,a] of [[LU+LS,VC,90],[LU-LS,VC,-90],[LU,VC-LS,0],[LU,VC+LS,180]])cuts.push(place(arched(.6,7.0,7.7,.2),x,y,a));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Protestantse Kerk It Heidenskip',origin:O,xAxis:axis,groundOffsetMetres:-.3,replacesBuildings:['NL.IMBAG.Pand.0104100000129921'],
  description:'Rechtgesloten zaalkerk (1886) met dwarsarm, geveltoren met uurwerk en ingesnoerde spits op de noordoostgevel en een driezijdig gesloten consistorie onder een schilddak met klokkenstoel; X langs de nok van de consistorie (zuidwest) naar de torengevel (noordoost).',
  realWorld:{groundNapM:-.65,ridgeNapM:6.13,eavesNapM:3.85,roofPitchDeg:34.5,transeptPitchDeg:39.5,clockStageTopNapM:7.8,spireTopNapM:9.85,lanternTopNapM:7.75,naveM:[21.1,6.63],transeptM:[5.53,5.7]},
  sources:['https://www.reliwiki.nl/index.php/It_Heidenskip,_Branburren_18_-_Protestantse_Kerk','https://commons.wikimedia.org/wiki/Category:Hervormde_kerk,_It_Heidenskip','https://www.openstreetmap.org/way/293110485','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0104100000129921','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
