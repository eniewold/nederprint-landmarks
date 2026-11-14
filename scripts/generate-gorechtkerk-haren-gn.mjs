import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Gorechtkerk in Haren (Gn), Kerkstraat 14: gereformeerde kerk uit 1913 van Y. van der Veen, interieur verbouwd en nieuwe
// torenspits in 1991 (Reliwiki 00894). Kruiskerk met steile pannendaken (circa 49 graden): een schip met de voorgevel naar de
// Kerkstraat (zuidzuidoost) en midden daarvoor een vierkante toren met een ingangsportaal en een vierzijdige metalen naaldspits,
// een dwarsschip met topgevels naar west en oost, lage platte aanbouwen in de hoeken van schip en dwarsschip, en achter het
// dwarsschip een later bouwdeel (BAG-bouwjaar 1934) met pannen schilden rondom een plat dak met zonnepanelen; aan de oostzijde
// lage platte aanbouwen tot de tuin. Alles is BAG-pand 0017100000005369.
// Stelsel: u langs de nok van het dwarsschip (RD 24,73 graden vanaf oost: gevels van de BAG-contour, nokken in de 3D BAG), v haaks
// naar links (noordnoordwest, van de voorgevel naar achteren); (u, v) = (0, 0) op RD 236578 / 576988. De oorsprong van het model
// ligt op de kruising van de nokken (u, v) = (-3,85, -5,62), RD 236576,85 / 576981,28. z boven NAP +4,90: AHN-DTM van de
// Kerkstraat en de parkeerplaats ernaast 4,86..5,05.
// Hoogtes uit de 3D BAG (LoD2.2-dakvlakken) en het AHN4-DSM: nok schip en dwarsschip NAP +17,6, goten 10,5..11,3, kap achter
// het dwarsschip NAP +15,2, achterbouw plat 12,24 met schildnokken 13,85, aanbouwen 11,0 / 9,2 / 8,8 / 8,0, torenromp 21,3 en
// spits tot circa NAP +29,3 (DSM-maximum 29,09 op 0,5 m).
const slug='gorechtkerk-haren-gn',B=-.3,G=4.9,A=24.73*Math.PI/180,axis=[+Math.cos(A).toFixed(6),+Math.sin(A).toFixed(6)],O=[236576.85,576981.28];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const box=(u0,v0,u1,v1,z1,z0=B)=>prism(rect(u0,v0,u1,v1),z0,z1);

// Schip: muren u -9,93..1,63, nok op u -3,85 (nok iets oostelijk: de 3D BAG geeft west 1,154 en oost 1,171), helling 1,16.
const NR=nap(17.6),NU=-3.85,NS=1.16,naveP=(d=0)=>[[-NS,0,NR+d+NS*NU],[NS,0,NR+d-NS*NU]];
const NW=-9.93,NE=1.63,FRONT=-21.9;
const nave=roofed(rect(NW,FRONT,NE,-3.4),naveP());
// Kap van het schip loopt achter het dwarsschip door tot v 0,2 en is daar afgeplat op NAP +15,2.
const naveStub=roofed(rect(-8.6,-3.4,1.1,.2),naveP()).trimByPlane([0,0,-1],-nap(15.2));
// Dwarsschip: gevels op u -15,3 en 7,2, zuidmuur v -11,2, nok op v -5,62 op dezelfde hoogte als het schip, helling 1,17.
const TV=-5.62,TS=1.17,TR=nap(17.59),transP=(d=0)=>[[0,-TS,TR+d+TS*TV],[0,TS,TR+d-TS*TV]];
const TW=-15.3,TE=7.2,TSo=-11.2;
const transept=roofed(rect(TW,TSo,TE,.15),transP());
// Topgevels steken 0,35 m boven het dak uit (gemetselde afdekking) met schouderstukken aan de voet.
const copings=[
  roofed(rect(NW,FRONT,NE,FRONT+.45),naveP(.35)),
  roofed(rect(TW,TSo,TW+.45,.15),transP(.35)),
  roofed(rect(TE-.45,TSo,TE,.15),transP(.35)),
  box(NW,FRONT,NW+1,FRONT+1,nap(17.6)-NS*(NU-(NW+1))+.35),
  box(NE-1,FRONT,NE,FRONT+1,nap(17.6)-NS*((NE-1)-NU)+.35),
  box(TW,TSo,TW+1,TSo+1,TR-TS*(TV-(TSo+1))+.35),
  box(TE-1,TSo,TE,TSo+1,TR-TS*(TV-(TSo+1))+.35),
];
// Lage platte aanbouwen in de hoeken van schip en dwarsschip (op goothoogte).
const annexW=box(-15.0,-13.57,NW+.05,TSo+.05,nap(10.97));
const annexE=box(NE-.05,-17.65,7.05,TSo+.05,nap(11.02));
// Achterbouw: plat dak 12,24 binnen pannen schilden; buitenvlakken west 0,764, noord 0,52, oost 0,747 (alleen in de noordoosthoek),
// binnenvlakken west 0,854 en noord 0,526 naar het platte dak (3D BAG). Uitbouw aan de westgevel plat op 11,43.
const backPoly=[[-14.28,-1],[6.8,-1],[6.8,12.5],[10.3,12.5],[10.3,23.89],[-14.25,23.89]];
const flat=nap(12.24);
const inner=union([
  roofed(backPoly,[],flat),
  roofed(backPoly,[[-.854,0,4.62-G]]),
  roofed(backPoly,[[0,.526,4.29-G]]),
]);
const outer=roofed(backPoly,[[.764,0,22.14-G],[0,-.52,23.30-G],[-.747,0,18.30-G]]);
const back=inner.intersect(outer);
const bay=box(-16.08,16.17,-14.2,20.45,nap(11.43));
// Oostelijke aanbouwen: plat op 8,8 (zuid) en 9,2 (noord), de lage vleugel met zonnepanelen op 8,0.
const east=union([
  box(6.75,-.3,11.77,6.0,nap(8.8)),
  roofed([[6.75,5.98],[13.72,5.98],[13.72,19.95],[14.2,19.95],[14.2,22.22],[11.65,22.22],[11.65,23.89],[6.75,23.89]],[],nap(9.2)),
  box(13.68,-1.65,20.25,19.95,nap(8.0)),
]);
// Toren voor het midden van de voorgevel: 3,5 x 3,45 m, romp tot NAP +21,3, vierzijdige naald tot circa NAP +29,3.
const TU0=-5.8,TU1=-2.3,TV0=-24.85,TTop=nap(21.3),TPeak=nap(29.3),tc=(TU0+TU1)/2;
const tower=box(TU0,TV0,TU1,-21.4,TTop);
const spire=hull([[TU0,TV0,TTop-.05],[TU1,TV0,TTop-.05],[TU1,-21.4,TTop-.05],[TU0,-21.4,TTop-.05],[tc,(TV0-21.4)/2,TPeak]]);
// Ingangsportaal voor de toren met een klein zadeldak (nok haaks op de gevel).
const porch=roofed(rect(tc-1.25,TV0-.6,tc+1.25,TV0+.1),[[-.64,0,4.2+.64*tc],[.64,0,4.2-.64*tc]]);
let solid=union([nave,naveStub,transept,...copings,annexW,annexE,back,bay,east,tower,spire,porch]);

// Vensters en deuren als blinde nissen van 0,35 m met een spitse (45 graden) bovenkant.
// face: 'u-' / 'u+' / 'v-' / 'v+' = buitenkant van een gevel op u = c of v = c; s = midden langs de gevel.
const niche=(face,c,s,w,z0,z1,depth=.35,top='arch')=>{const r=w/2,o=.1,p=[];const prof=top==='arch'?[[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]:[[-r,z0],[r,z0],[r,z1],[-r,z1]];
  const sg=face[1]==='-'?1:-1,d0=c-sg*o,d1=c+sg*depth;
  // Een vlakke bovenkant loopt naar binnen 45 graden af, zodat de nis zonder overhang print.
  for(const [a,b] of prof)for(const d of [d0,d1]){const bz=top==='flat'&&b===z1&&d===d1?z1-depth-o:b;p.push(face[0]==='u'?[d,s+a,bz]:[s+a,d,bz])}return hull(p)};
const cuts=[];
// Voorgevel naast de toren: twee hoge vensterparen.
for(const uc of [-7.9,-.2])for(const k of [-.7,.7])cuts.push(niche('v-',FRONT,uc+k,.9,2.0,6.4));
// Toren: deur in het portaal, venstergroep, rondboogvenster en klein galmvenster; zijkanten boven het dak.
cuts.push(niche('v-',TV0-.6,tc,1.2,0,2.7));
cuts.push(niche('v-',TV0,tc-.45,.7,5.2,9.2),niche('v-',TV0,tc+.45,.7,5.2,9.2));
cuts.push(niche('v-',TV0,tc,1.0,10.3,12.7),niche('v-',TV0,tc,1.0,13.4,14.7,.35,'flat'));
for(const f of [['u-',TU0],['u+',TU1]])cuts.push(niche(f[0],f[1],-23.1,1.0,13.2,15.0));
cuts.push(niche('v+',-21.4,tc,1.0,13.4,15.0));
// Schip: vensterparen in west- en oostmuur.
for(const vc of [-19.5,-16.0])for(const k of [-.65,.65])cuts.push(niche('u-',NW,vc+k,.8,1.2,4.6));
for(const k of [-.65,.65])cuts.push(niche('u+',NE,-19.8+k,.8,1.2,4.8));
// Dwarsschip: vijf trapsgewijze lancetten in de westgevel met een rij lage vensters, drie in de oostgevel.
[[-3,6.6],[-1.5,7.4],[0,8.2],[1.5,7.4],[3,6.6]].forEach(([k,t])=>{cuts.push(niche('u-',TW,TV+k,1.0,3.0,t),niche('u-',TW,TV+k,1.0,.9,2.3,.35,'flat'))});
[[-1.6,7.4],[0,8.2],[1.6,7.4]].forEach(([k,t])=>cuts.push(niche('u+',TE,TV+k,1.0,3.0,t)));
// Aanbouwen: rondboogvensters.
for(const uc of [-13.6,-11.4])cuts.push(niche('v-',-13.57,uc,1.0,1.2,4.6));
cuts.push(niche('u-',-15.0,-12.3,1.0,1.2,4.6));
for(const uc of [2.9,4.35,5.8])cuts.push(niche('v-',-17.65,uc,1.0,2.6,4.8));
for(const vc of [-15.8,-13.2])cuts.push(niche('u+',7.05,vc,1.0,1.2,4.6));
// Achterbouw: twee rijen vensters in de west- en noordgevel (pleisterwerk).
for(const vc of [2.3,4.8,7.3,9.8,12.3,14.8,22.0])for(const [z0,z1] of [[.8,2.3],[3.3,4.8]])cuts.push(niche('u-',-14.28,vc,1.1,z0,z1,.35,'flat'));
for(const uc of [-11.5,-8.5,-5.5,-2.5,.5,3.5,6.5])for(const [z0,z1] of [[.8,2.3],[3.3,4.8]])cuts.push(niche('v+',23.89,uc,1.1,z0,z1,.35,'flat'));
solid=solid.subtract(union(cuts)).translate([-NU,-TV,0]);

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(downFaces(solid,B));
const gs=[[-8,-22.6],[.5,-22.6],[-4,-26.1],[-10.7,-18],[-15.8,-12.3],[-16,-5],[-15,8],[-16.9,18.3],[-15,22.5],[-5,24.6],[17,20.7],[21,10],[21,-1],[8,-8],[2.6,-18.4]].map(([u,v])=>[+(u-NU).toFixed(2),+(v-TV).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Gorechtkerk Haren',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gs,replacesBuildings:['NL.IMBAG.Pand.0017100000005369'],
  description:'Kruiskerk uit 1913 met steile zadeldaken, toren met portaal en vierzijdige naaldspits voor de voorgevel, platte hoekaanbouwen en een achterbouw met schilden rond een plat dak; oorsprong op de kruising van de nokken, +X langs de nok van het dwarsschip (oostnoordoost), voorgevel naar -Y.',
  realWorld:{groundNapM:G,ridgeNapM:17.6,eavesNapM:[10.5,11.3],towerShaftNapM:21.3,spirePeakNapM:29.3,backFlatRoofNapM:12.24,backHipRidgeNapM:13.85,roofPitchDeg:49,towerWidthM:3.5,builtYear:1913,architect:'Y. van der Veen',spireRenewed:1991},
  sources:['https://reliwiki.nl/index.php/Haren,_Kerkstraat_14_-_Gorechtkerk','https://commons.wikimedia.org/wiki/File:Overgrown_Gorechtkerk,_Haren_(2020)_03.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0017100000005369','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
