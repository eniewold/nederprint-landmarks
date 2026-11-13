import {union,hull,prism,rect,circle,writeLandmark,scale,Manifold} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Synagoge Zwolle (Samuel Hirschstraat 8), F.C. Koch 1898/1899. Gebouwstelsel: X langs de nok
// van de voorgevel (NW, x=-13) naar de absis (ZO), Y naar het noordoosten; maaiveld NAP +2,18.
const slug='synagoge-zwolle',B=-.3,O=[203139.6,502823.4],axis=[.78261,-.62251];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Blinde nis in een gevel: (px,py) op het gevelvlak, deg = richting van de buitennormaal,
// spitse top van 50 graden zodat hij zonder steun print.
const niche=(px,py,deg,w,z0,z1,depth=.35)=>{const r=w/2,s=Math.max(z0+.1,z1-1.2*r),p=[];for(const [a,z] of [[-r,z0],[r,z0],[r,s],[0,z1],[-r,s]])for(const d of [-depth,.3])p.push([d,a,z]);return hull(p).rotate([0,0,deg]).translate([px,py,0])};
// Hoofdzaal: zadeldak 54,7 graden (3D BAG, nok +20,94 m), aan voor- en achterzijde afgewolfd.
const RIDGE=20.94,SL=1.414,FRONT=-13,REAR=12.8,W=7.27;
const hall=roofed(rect(FRONT,-W,REAR,W),[[0,-SL,RIDGE],[0,SL,RIDGE],[1.67,0,37.964],[-2.021,0,41.637]]);
// Voorgevel: topgevel met afdekking boven de dakvlakken, vlakke top met balustrade voor het wolfeind,
// hoekpijlers met schouderstukken.
const gable=prism(rect(FRONT,-W,FRONT+.9,W),B,16.85).trimByPlane([0,-SL/Math.hypot(SL,1),-1/Math.hypot(SL,1)],-(RIDGE+.45)/Math.hypot(SL,1)).trimByPlane([0,SL/Math.hypot(SL,1),-1/Math.hypot(SL,1)],-(RIDGE+.45)/Math.hypot(SL,1));
const balustrade=prism(rect(FRONT,-3,FRONT+.9,3),16.5,17.6);
const posts=[-1,1].map(s=>prism(rect(FRONT,s*3-.5,FRONT+.9,s*3+.5),16.5,18.1));
const shoulders=[-1,1].map(s=>prism(rect(FRONT-.25,s>0?6.55:-7.75,FRONT+1.2,s>0?7.75:-6.55),B,13.1));
// Ingangsportaal met driehoekige hardstenen omlijsting.
const portal=roofed(rect(FRONT-.55,-1.85,FRONT+.2,1.45),[[0,-1.39,6-1.39*.2],[0,1.39,6+1.39*.2]]);
// Achtergevel met schoorsteen op de top.
const rearGable=prism(rect(REAR-.9,-W,REAR,W),B,16.2).trimByPlane([0,-SL/Math.hypot(SL,1),-1/Math.hypot(SL,1)],-(RIDGE+.4)/Math.hypot(SL,1)).trimByPlane([0,SL/Math.hypot(SL,1),-1/Math.hypot(SL,1)],-(RIDGE+.4)/Math.hypot(SL,1));
const chimney=prism(rect(REAR-.9,-.5,REAR,.5),B,18.4);
// Pilasters langs beide zijgevels (BAG-contour), tot onder de goot.
const pil=[];for(const u of [2.35,5.6,9.2,12.35])pil.push(prism(rect(u-.45,-7.7,u+.45,-W+.05),B,10.4));for(const u of [2.2,5.5,9.1,12.35])pil.push(prism(rect(u-.45,W-.05,u+.45,7.7),B,10.4));
// Absis: ronde trommel met kegeldak, onderste deel ommanteld door een lage aanbouw met plat dak.
const AC=[12.7,0],AR=3.3,AE=8.9,AT=11.7;
const apse=union([prism(circle(AC,AR,32),B,AE),hull([...circle(AC,AR,32).map(([x,y])=>[x,y,AE]),[AC[0],AC[1],AT]])]);
const rearBlock=prism(rect(REAR,-7.3,16.1,7.2),B,4.75);
// Zijbouwen: lessenaarsdak voor (ZW), lage platte aanbouwen.
const swAnnex=roofed(rect(-12.55,-9.9,-6.57,-W+.05),[[0,1.03,16.797]]);
const swLow=prism(rect(-6.57,-9.6,1.9,-W+.05),B,3.6);
const neLow=prism(rect(-7.14,W-.05,-4.5,9.85),B,2.7);
// Gemeenschapsgebouw met afgeknot schilddak (plat bovenvlak +11,9 m, goot +8,6 m).
const commPoly=[[-17.8,6.45],[-12.9,6.45],[-12.9,W],[-10.1,W],[-10.1,9.9],[-12,14.7],[-17.8,14.65]];
const community=roofed(commPoly,[[2.2,0,8.6+2.2*17.8],[0,-2.2,8.6+2.2*14.67],[-2.0457,-.8098,-4.045],[-2.2,0,8.6-2.2*10.1],[0,2.2,8.6-2.2*6.45]],11.9);
// Traptoren: vierkante voet, zeshoekige bovenbouw op een kraag, zeshoekige leien spits.
const TC=[-15.4,5.25],hex=(r,z)=>circle(TC,r,6,Math.PI/6).map(([x,y])=>[x,y,z]);
const towerBase=prism(rect(-16.55,4.1,-14.25,6.55),B,3.4);
const corbel=hull([...rect(-16.55,4.1,-14.25,6.55).map(([x,y])=>[x,y,3]),...hex(1.3,3.8)]);
const towerHex=hull([...hex(1.3,3.6),...hex(1.3,8.3)]);
const towerSpire=hull([...hex(1.3,8.3),[TC[0],TC[1],12.9]]);
const stair=prism(rect(-14.3,4.05,-12.9,6.45),B,9.4);
// Overhuifde ingang (portiek op zuiltjes) als gesloten blok met schilddakje.
const porch=roofed(rect(-14.85,2.5,-12.9,4.15),[[1.2,0,3.9+1.2*14.85],[0,1.2,3.9-1.2*2.5]],5.1);
let solid=union([hall,gable,balustrade,...posts,...shoulders,portal,rearGable,chimney,...pil,apse,rearBlock,swAnnex,swLow,neLow,community,towerBase,corbel,towerHex,towerSpire,stair,porch]);
const cuts=[
  // voorgevel: groot venster met roos, deur, venstergroep, vensters in de ZW-aanbouw
  niche(FRONT,-.2,180,4,6.6,14.4),niche(FRONT-.55,-.2,180,1.6,0,3.5,.45),niche(FRONT,-3.5,180,1.2,1.1,3.8),niche(FRONT,-4.8,180,1.2,1.1,3.8),
  niche(-12.55,-8.6,180,1,1.3,3.6),niche(-12.55,-8.6,180,1,4.6,6.9),
  // portiek en traptoren
  niche(-14.85,3.3,180,1.1,0,3.2,.4),niche(-13.9,2.5,-90,1,0,3.2,.4),niche(-16.55,5.25,180,.9,4.4,6.6),niche(-16.55,5.25,180,.9,1,2.8),
  // achtergevel: roosvenster boven de absis, vensters in de lage aanbouw
  niche(REAR,0,0,2.2,12.2,15),niche(16.1,-5,0,1.4,1.4,3.8),niche(16.1,5,0,1.4,1.4,3.8),niche(14.5,-7.3,-90,1.4,1.4,3.8),niche(14.5,7.2,90,1.4,1.4,3.8),
  // gemeenschapsgebouw: twee bouwlagen aan de straat
  ...[-1,1].flatMap(k=>[niche(-17.8,10.6+k*2.2,180,1.1,1.2,3.7),niche(-17.8,10.6+k*2.2,180,1.1,4.6,7.4)]),niche(-17.8,10.6,180,1.1,4.6,7.4),
];
for(const u of [-4.7,-1.2,3.95,7.4,10.9])cuts.push(niche(u,-W,-90,2,4.4,9.9));
for(const u of [-4.7,-1.2,3.85,7.3,10.85])cuts.push(niche(u,W,90,2,4.4,9.9));
for(const deg of [-50,0,50]){const t=deg*Math.PI/180;cuts.push(niche(AC[0]+AR*Math.cos(t),AC[1]+AR*Math.sin(t),deg,1.4,5.4,8.3))}
for(const u of [-11,-8.3])cuts.push(niche(u,-9.9,-90,1,1.3,3.6));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:synagoge',solid]],catalog:{name:'Synagoge Zwolle',origin:O,xAxis:axis,groundOffsetMetres:-.3,replacesBuildings:['NL.IMBAG.Pand.0193100000006051'],description:'Eclectische synagoge (F.C. Koch, 1899) met afgewolfd zadeldak, topgevel met balustrade en groot venster, ronde absis achter, traptoren met zeshoekige spits en gemeenschapsgebouw met afgeknot schilddak; X van de voorgevel (NW) naar de absis.',realWorld:{groundNapM:2.18,ridgeNapM:23.12,frontGableTopNapM:19.03,eaveNapM:12.84,stairTowerPeakNapM:15.08,communityRoofNapM:14.08,apseRoofNapM:13.88},sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/41814','https://nl.wikipedia.org/wiki/Synagoge_(Zwolle)','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0193100000006051','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://commons.wikimedia.org/wiki/File:Voorgevel_met_portaal_en_traptoren_van_de_synagoge_te_Zwolle_-_Zwolle_-_20350431_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Achtergevel_-_Zwolle_-_20229988_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Zijgevel_-_Zwolle_-_20229990_-_RCE.jpg']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
