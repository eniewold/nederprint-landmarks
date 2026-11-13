import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Protestantse kerk Idskenhuizen, Bramerstraat 12: gebouwd in 1889 als gereformeerde kerk (architect Bosma, Drachten),
// in 1929 verbouwd tot de huidige zaalkerk met steil zadeldak, topgevel met groot spitsboogvenster, laag ingangsportaal
// met plat dak en een houten dakruiter met achtkante spits op de voorste nok; achter de kerk een platte zaalaanbouw.
// Gebouwstelsel: u langs de nok van de voorgevel (zuid, aan de Bramerstraat) naar achteren (noord), v naar het westen.
const slug='protestantse-kerk-idskenhuizen',B=-.3,O=[177051.6,549106.9],deg=79.9,axis=[+Math.cos(deg*Math.PI/180).toFixed(5),+Math.sin(deg*Math.PI/180).toFixed(5)];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Maten in m boven maaiveld (NAP +0,72) uit BAG-contour, 3D BAG LoD2.2 en AHN dsm_05m (vlakfit per dakschild: 43 graden).
const U0=-10.45,U1=10.5,VW=4.55,VC=-.05,RIDGE=9.61,SLOPE=.93;
const ridgePlanes=(dz=0)=>[[0,SLOPE,RIDGE+dz-SLOPE*VC],[0,-SLOPE,RIDGE+dz+SLOPE*VC]];
// Schip 20,95 × 9,1 m onder één zadeldak; nok +9,61, goten +5,4. Achtergevel recht (geen schild), met dakrand.
const nave=roofed(rect(U0,-VW,U1,VW),ridgePlanes());
// Voorgevel als topgevel 0,3 m boven de dakvlakken (gemetselde afdekking, foto's).
const gable=roofed(rect(U0,-VW,U0+.5,VW),ridgePlanes(.3));
// Schuin uitgemetselde hoekpijlers aan de voorgevel: 0,45 m opzij aan de voet, verlopend tot de goot (foto's van voren).
const pier=s=>hull([[U0,s*(VW-.1),B],[U0+1.15,s*(VW-.1),B],[U0,s*(VW+.45),B],[U0+1.15,s*(VW+.45),B],[U0,s*(VW-.1),5.4],[U0+1.15,s*(VW-.1),5.4],[U0,s*VW,5.4],[U0+1.15,s*VW,5.4]]);
// Ingangsportaal met plat dak (BAG 4,4 × 4,8 m, AHN +2,98).
const porch=prism(rect(-14.8,-2.4,U0+.2,2.4),B,2.98);
// Zaalaanbouw achter de kerk met plat dak: westdeel +3,78, oostdeel +3,63 met een glazen pui onder de dakrand (AHN, BAG, foto).
const hallW=prism(rect(U1-.1,-4.56,22.5,9.35),B,3.78);
const hallE=prism(rect(9.2,-8.86,22.5,-4.5),B,3.63);
// Lage uitbouw tegen de achtergevel met lessenaarsdak (3D BAG: van +7,5 aan de gevel naar +5,9) en schoorsteen op de nok.
const backBox=roofed(rect(U1-.1,-1.4,12.9,1.2),[[-.695,0,14.84]]);
const chimney=prism(rect(10.2,-.6,11.2,.6),6,9.9);
// Dakruiter: vierkante houten galmkast 2,0 m tot +11,58 (AHN +12,3 NAP), opstaande voet naar een achtkant en spits tot +17,5 (foto's, AHN-piek 17,0 NAP).
const TU=-9.0,TV=-.05,TS=1.0,TT=11.58,TR=.8,TK=12.1,TP=17.48;
const turret=prism(rect(TU-TS,TV-TS,TU+TS,TV+TS),7.5,TT);
const oct=(r,z)=>Array.from({length:8},(_,k)=>[TU+r*Math.cos((k+.5)*Math.PI/4),TV+r*Math.sin((k+.5)*Math.PI/4),z]);
const skirt=hull([[TU-TS,TV-TS,TT-.01],[TU+TS,TV-TS,TT-.01],[TU+TS,TV+TS,TT-.01],[TU-TS,TV+TS,TT-.01],...oct(TR,TK)]);
const spire=hull([...oct(TR,TK-.01),[TU,TV,TP]]);
let solid=union([nave,gable,pier(1),pier(-1),porch,hallW,hallE,backBox,chimney,turret,skirt,spire]);
// Nissen (0,3–0,4 m diep). angle 0: gevel naar -v (oost), 180: naar +v (west), -90: naar -u (voorgevel), 90: naar +u.
const place=(m,x,y,angle)=>m.rotate([0,0,angle]).translate([x,y,0]);
const pointed=(w,z0,z1,depth=.3)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r*1.2],[0,z1],[-r,z1-r*1.2]])for(const d of [-.1,depth])p.push([a,d,b]);return hull(p)};
const square=(w,z0,z1,depth=.3)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1],[-r,z1]])for(const d of [-.1,depth])p.push([a,d,b]);return hull(p)};
// Spitsboog uit twee cirkelbogen met straal = breedte (gelijkzijdig), van de dorpel tot de top.
const arch=(w,z0,depth=.35)=>{const r=w/2,p=[],zs=z0+.15;for(let k=0;k<=8;k++){const t=k/8*Math.PI/3;for(const s of [-1,1]){const a=s*(w*Math.cos(t)-r),b=zs+w*Math.sin(t);for(const d of [-.1,depth])p.push([a,d,b])}}for(const s of [-1,1])for(const d of [-.1,depth])p.push([s*r,d,z0]);return hull(p)};
const cuts=[];
// Groot spitsboogvenster in de voorgevel: 3,6 m breed, dorpel +4,4, top +7,6; deur in het portaal.
cuts.push(place(arch(3.6,4.4),U0,VC,-90),place(square(2.0,0,2.4,.4),-14.8,0,-90));
// Zijgevels: vier hoge spitsboogvensters achterin, vier kleine vensters in een rij en een smal venster vooraan.
for(const [v,a] of [[-VW,0],[VW,180]]){
  for(const u of [.6,3.2,5.8,8.3])cuts.push(place(pointed(1.0,1.6,4.4),u,v,a));
  for(const u of [-6.6,-5.7,-4.8,-3.9])cuts.push(place(square(.6,.9,1.7),u,v,a));
  cuts.push(place(square(.9,2.6,4.0),-8.0,v,a));
}
// Galmgaten in de dakruiter, alle vier de zijden.
for(const [x,y,a] of [[TU-TS,TV,-90],[TU+TS,TV,90],[TU,TV-TS,0],[TU,TV+TS,180]])cuts.push(place(pointed(.7,10.0,11.1,.3),x,y,a));
// Glazen pui van de zaalaanbouw (oostdeel) als ondiepe nissen aan de voorkant en de oostkant.
cuts.push(place(square(3.4,0,2.6,.35),9.2,-6.7,-90),place(square(6,0,2.6,.35),14.5,-8.86,0));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Protestantse Kerk Idskenhuizen',origin:O,xAxis:axis,groundOffsetMetres:-.3,replacesBuildings:['NL.IMBAG.Pand.0051100001233152'],
  description:'Zaalkerk (1889, verbouwd 1929) onder een steil zadeldak met topgevel en spitsboogvenster, laag ingangsportaal, dakruiter met achtkante spits en een platte zaalaanbouw achter; X langs de nok van de voorgevel (zuid) naar achteren (noord).',
  realWorld:{groundNapM:.72,ridgeNapM:10.33,eavesNapM:6.15,roofPitchDeg:43,turretTopNapM:12.3,spireTopNapM:18.2,naveM:[20.95,9.1],hallRoofNapM:4.5},
  sources:['https://www.reliwiki.nl/index.php/Idskenhuizen,_Bramerstraat_12_-_Protestantse_Kerk','https://commons.wikimedia.org/wiki/File:2024_Jiskenhuzen,_PKN-tsjerke_%C3%BAt_1889_(earder_de_grifformearde_tsjerke).jpg','https://commons.wikimedia.org/wiki/File:Idskenhuizen_-_hervormde_kerk.JPG','https://www.openstreetmap.org/way/286934736','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0051100001233152','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
