import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Noord-Jeruëlkerk Houtigehage (1938, verving een houten kerkje uit 1908): zaalkerk zonder toren onder een steil
// zadeldak (55 graden) met lage goten, drie dakkapellen op muurlijn aan elke langszijde, een vooruitspringend
// middendeel aan de zuidwestzijde, een ingangsportaal met eigen zadeldakje en een dakruiter met vierzijdige spits.
// Gebouwstelsel: u langs de nok van de voorgevel (noordwest, aan de Ds. Visscherwei) naar achteren, v naar het noordoosten.
const slug='noord-jeruelkerk-houtigehage',B=-.3,O=[205131.2,574160.9],deg=-52.2,axis=[+Math.cos(deg*Math.PI/180).toFixed(5),+Math.sin(deg*Math.PI/180).toFixed(5)];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Maten in m boven maaiveld (NAP +4,9) uit BAG-contour, 3D BAG LoD2.2 en AHN dsm_05m (vlakfit per dakschild: 55 graden).
const U0=-10.28,U1=7.49,V0=-3.5,V1=5.24,VP=-3.82,VC=.87,RIDGE=9.68,SLOPE=1.45;
const ridgePlanes=[[0,SLOPE,RIDGE-SLOPE*VC],[0,-SLOPE,RIDGE+SLOPE*VC]];
// BAG-contour: middendeel van de zuidwestgevel 0,32 m vooruit (goot daar lager, zelfde dakvlak), kleine sprong in de noordoosthoek achter.
const plan=[[U0,V0],[-5.71,V0],[-5.71,VP],[2.41,VP],[2.41,V0],[U1,V0],[U1,4.71],[7.12,4.71],[7.12,V1],[U0,V1]];
const nave=roofed(plan,ridgePlanes);
// Dakkapellen op muurlijn: 1,2 m breed, goot +4,35, nok +5,2 haaks op de kerknok, om de 2,6 m (luchtfoto).
const DORMERS=[-4.05,-1.45,1.15],DW=.6,DE=4.35,DR=5.2,DK=(DR-DE)/DW;
const dormer=(uc,v0,v1)=>roofed(rect(uc-DW,Math.min(v0,v1),uc+DW,Math.max(v0,v1)),[[DK,0,DR-DK*uc],[-DK,0,DR+DK*uc]]);
const dormers=DORMERS.flatMap(u=>[dormer(u,VP,-1.8),dormer(u,V1,3.5)]);
// Ingangsportaal midden voor: 2,6 m breed, 1,0 m diep, goot +2,55, nok +4,0 (foto's, geschaald op de gevelbreedte).
const PU=-11.3,PW=1.3,PE=2.55,PR=4.0,PK=(PR-PE)/PW;
const porch=roofed(rect(PU,VC-PW,U0+.2,VC+PW),[[0,PK,PR-PK*VC],[0,-PK,PR+PK*VC]]);
// Dakruiter op de voorste nok: vierkante galmkast 0,95 m tot +10,6 (AHN +10,7) met vierzijdige spits tot +12,0.
const RU=-9.55,RS=.475,RT=10.6,RP=12.0;
const turret=prism(rect(RU-RS,VC-RS,RU+RS,VC+RS),8.5,RT);
const spire=hull([[RU-RS,VC-RS,RT-.01],[RU+RS,VC-RS,RT-.01],[RU+RS,VC+RS,RT-.01],[RU-RS,VC+RS,RT-.01],[RU,VC,RP]]);
let solid=union([nave,...dormers,porch,turret,spire]);
// Vensters en deur als blinde nissen met vlakke bovenkant (0,3 m diep). angle 0: gevel naar -v, 180: naar +v, -90: naar -u.
const niche=(x,y,w,z0,z1,angle=0,depth=.3)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1],[-r,z1]])for(const d of [-.1,depth])p.push([a,d,b]);return hull(p).rotate([0,0,angle]).translate([x,y,0])};
const cuts=[];
// Hoge vensters in de dakkapellen, beide zijden.
for(const u of DORMERS)cuts.push(niche(u,VP,.7,1.3,4.0),niche(u,V1,.7,1.3,4.0,180));
// Vensterparen in de voorste travee van beide zijgevels en een klein venster voor de eerste dakkapel (zuidwest).
cuts.push(niche(-8.0,V0,.95,1.4,2.3),niche(-8.0,V1,.95,1.4,2.3,180),niche(-5.15,VP,.5,1.4,2.3));
// Voorgevel: vensterparen naast het portaal, drie smalle vensters in de top, deur in het portaal.
cuts.push(niche(U0,VC-3.0,.95,1.4,2.3,-90),niche(U0,VC+3.0,.95,1.4,2.3,-90));
for(const dv of [-.5,0,.5])cuts.push(niche(U0,VC+dv,.32,4.9,6.4,-90));
cuts.push(niche(PU,VC,1.5,0,2.3,-90,.5));
// Achtergevel: twee vensters in de top (geschat, geen foto van de achterzijde).
cuts.push(niche(U1,VC-.6,.5,4.6,6.0,90),niche(U1,VC+.6,.5,4.6,6.0,90));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Noord-Jeruëlkerk Houtigehage',origin:O,xAxis:axis,groundOffsetMetres:-.3,replacesBuildings:['NL.IMBAG.Pand.0090100000610213'],
  description:'Zaalkerk (1938) zonder toren onder een steil zadeldak met drie dakkapellen per zijde, ingangsportaal en dakruiter met spits; X langs de nok van de voorgevel (noordwest) naar achteren (zuidoost).',
  realWorld:{groundNapM:4.9,ridgeNapM:14.58,eavesNapM:8.25,roofPitchDeg:55,turretTopNapM:15.5,spireTopNapM:16.9,planM:[17.77,8.74]},
  sources:['https://www.reliwiki.nl/index.php/Houtigehage,_Ds._Visscherwei_71_-_Noord-Jeru%C3%ABl','https://commons.wikimedia.org/wiki/File:Kerk_Noord_Jeru%C3%ABl,_Houtigehage.JPG','https://www.openstreetmap.org/way/291371607','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0090100000610213','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
