import {CrossSection,union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Doopsgezinde kerk Stavoren (Voorstraat 43, BAG-bouwjaar 1851, in gebruik genomen 1858 volgens Reliwiki; geen
// monument): torenloos bakstenen zaalkerkje onder een zadeldak van 50 graden met een driezijdige oostsluiting onder
// een schild. Aan de Voorstraat (west) een gepleisterde topgevel met twee hoekpijlers, een luifel boven de deur, een
// lunetvenster en een ruitvormig luikje, en een sokkel met windvaan op de top.
// Gebouwstelsel: u langs de nok van de topgevel (west) naar de sluiting (oost), 15,5 graden in RD (nok in de 3D BAG;
// zuidmuur 15,6); v naar het noorden, symmetrisch om de nok.
const slug='doopsgezinde-kerk-stavoren',B=-.3,O=[153136.558,543978.232],deg=15.5,axis=[+Math.cos(deg*Math.PI/180).toFixed(5),+Math.sin(deg*Math.PI/180).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Hoogtes in m boven maaiveld NAP +1,15 (AHN dtm_05m: 1,1 tot 1,3 langs de zuidmuur en de sluiting, 1,4 tot 1,5 op
// de Voorstraat; 3D BAG 0,97).
// Plattegrond (BAG-contour 0104100000131161 in het gebouwstelsel): zijmuren op v = +-3,45, topgevel op u = -7,15,
// driezijdige sluiting van u = 5,0 tot de oostmuur op u = 7,35 (2,8 m breed).
const HW=3.45,UW=-7.15,UA=5.0,UE=7.35,EW=1.4;
const poly=[[UW,-HW],[UA,-HW],[UE,-EW],[UE,EW],[UA,HW],[UW,HW]];
// Dak (AHN dsm_05m en 3D BAG LoD2.2): nok NAP +10,4, zijvlakken 1,2 (50 graden), goot op de muurlijn NAP +6,26. De
// drie vlakken van de sluiting lopen van dezelfde goot naar het nokeinde op u = 5,15 (3D BAG en DSM: 58 tot 62 graden).
const ZR=9.25,S=1.2,E=ZR-S*HW,UR=5.15;
const edges=P=>P.map((p,i)=>{const q=P[(i+1)%P.length],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);return {p,q,l,n:[dy/l,-dx/l]}});
const es=edges(poly).slice(0,5);// zonder de topgevel
const slopeOf=e=>{const d=e.n[0]*(e.p[0]-UR)+e.n[1]*e.p[1];return Math.abs(e.n[0])<1e-9?S:(ZR-E)/d};
const planes=(dz=0)=>es.map(e=>{const s=slopeOf(e);return [-s*e.n[0],-s*e.n[1],E+dz+s*(e.n[0]*e.p[0]+e.n[1]*e.p[1])]});
const body=trim(prism(poly,B,14),planes());
// Bakgoot van 0,3 m rondom (foto's: goot met klossen op de zuidgevel), bovenkant op de goothoogte, op een kraag van
// 45 graden; hij houdt op tegen de hoekpijlers van de topgevel.
const OV=.3,keep=CrossSection.square([40,40]).translate([-6.91,-20]);
const off=new CrossSection([poly]).offset(OV,'Miter',4).intersect(keep).toPolygons()[0];
const inner=new CrossSection([poly]).intersect(keep).toPolygons()[0];
const gutter=hull([...inner.map(([u,v])=>[u,v,E-2*OV]),...off.flatMap(([u,v])=>[[u,v,E-OV],[u,v,E]])]);
// Topgevel: gepleisterde gevel die 0,2 m boven de dakvlakken uitsteekt (afdekking), 0,35 m dik; sokkel van 0,9 m op
// de top tot NAP +11,15 (foto's; de smeedijzeren bekroning met windvaan is te dun en staat er niet in).
const gable=trim(prism(rect(UW,-HW,UW+.35,HW),B,14),planes(.2).filter(p=>Math.abs(p[0])<1e-9));
const pinnacle=prism(rect(UW,-.45,UW+.9,.45),ZR-.65,ZR+.75);
// Twee hoekpijlers 0,95 m breed, 0,31 m voor de gevel en 0,1 m buiten de zijmuur (BAG-contour), tot 0,6 m boven de
// goot (foto's).
const pierTop=E+.6,piers=[-1,1].map(s=>prism(rect(UW-.31,s<0?-HW-.1:HW-.85,UW+.24,s<0?-HW+.85:HW+.1),B,pierTop));
let solid=union([body,gutter,gable,pinnacle,...piers]);
// Vensters en deuren als blinde nissen met een top van 45 graden.
const niche=(u,v,n,w,z0,z1,depth=.35)=>{const r=w/2,t=[-n[1],n[0]],p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-.4,depth])p.push([u-n[0]*d+t[0]*a,v-n[1]*d+t[1]*a,b]);return hull(p)};
const diamond=(u,v,n,w,zc,depth=.3)=>{const r=w/2,t=[-n[1],n[0]],p=[];for(const [a,b] of [[-r,zc],[r,zc],[0,zc-r],[0,zc+r]])for(const d of [-.4,depth])p.push([u-n[0]*d+t[0]*a,v-n[1]*d+t[1]*a,b]);return hull(p)};
const cuts=[];
// Zuidgevel (foto's 2009 en 2017): vier traveeën van 3 m. In de westelijke een dichtgezette rondboog boven twee
// rechthoekige vensters, daarna drie hoge rondboogvensters.
const bays=[-5.4,-2.4,.6,3.6];
cuts.push(niche(bays[0],-HW,[0,-1],1.2,2.9,4.45),niche(bays[0]-.9,-HW,[0,-1],.9,.9,2.6),niche(bays[0]+.9,-HW,[0,-1],.9,.9,2.6));
for(const u of bays.slice(1))cuts.push(niche(u,-HW,[0,-1],1.1,1.8,4.4));
// Noordgevel (0,6 m van het buurpand, niet op foto's): dezelfde drie hoge vensters aangenomen.
for(const u of bays.slice(1))cuts.push(niche(u,HW,[0,1],1.1,1.8,4.4));
// Topgevel (frontale ansichtkaart, geschaald op de gevelbreedte): deur 1,2 m breed tot 2,2 m, lunetvenster 1,5 m
// breed van 4,8 tot 5,55 m, ruitvormig luikje van 0,8 m op 7,95 m.
cuts.push(niche(UW,0,[-1,0],1.2,0,2.2),niche(UW,0,[-1,0],1.5,4.8,5.55),diamond(UW,0,[-1,0],.8,7.95));
solid=solid.subtract(union(cuts));
// Luifel boven de deur, 2,0 m breed en 0,7 m diep, op een kraag van 45 graden.
const LW=1,LD=.7;
const canopy=hull([[UW+.05,-LW,2.25],[UW+.05,LW,2.25],...[-LW,LW].flatMap(v=>[[UW-LD,v,2.95],[UW-LD,v,3.1],[UW+.05,v,3.4]])]);
solid=solid.add(canopy);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
const gp=[[-8.1,-2],[-8.1,2],[-6,-4.1],[-2,-4.1],[2,-4.1],[5.5,-4.1],[8.1,-1],[8.1,1],[5.5,4],[3,4],[-3,3.85]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Doopsgezinde Kerk Stavoren',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0104100000131161'],
  description:'Torenloze zaalkerk uit 1851 onder een zadeldak met driezijdige oostsluiting, gepleisterde topgevel met hoekpijlers, luifel, lunetvenster en sokkel aan de Voorstraat; X langs de nok van de topgevel naar de sluiting.',
  realWorld:{groundNapM:1.15,eavesNapM:6.26,ridgeNapM:10.4,roofPitchDeg:50,gableTopNapM:10.6,pinnacleTopNapM:11.15,pierTopNapM:6.86,planM:[14.81,6.9]},
  sources:['https://reliwiki.nl/index.php/Stavoren,_Voorstraat_43_-_Vermaning','https://www.openstreetmap.org/way/287503107','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0104100000131161','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
