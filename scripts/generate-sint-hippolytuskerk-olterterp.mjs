import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Hippolytuskerk, Olterterp (Achterwei 6): middeleeuwse zaalkerk (bouw begonnen 1414/1415, in 1913 gerestaureerd) met
// recht gesloten oostgevel als trapgevel met drie lancetvensters, een westgevel met trappen naast de toren, en een
// bakstenen westtoren uit 1744 met witte houten kroonlijst, galmgaten en ingesnoerde achtkante naaldspits met dakkapel
// aan de oostkant; rijksmonument 31862 (Reliwiki 09413). BAG-pand 0086100000357102 omvat kerk en toren.
// Stelsel: u langs de zuidgevel van west naar oost (RD +15,55°: zuid- en noordgevel in de BAG), v linksom (noord);
// u = 0 / v = 0 op RD 202813,85 / 564644,42 (zuidoosthoek van de westgevel in de BAG). z boven NAP +2,1 m (AHN-DTM rond
// de kerk: zuid +2,29, oost +2,16, noord +1,96, west +1,85). Aan het eind verschoven naar u 9,15 / v 3,46 (midden van het
// schip onder de nok).
const slug='sint-hippolytuskerk-olterterp',B=-.3,NAP=2.1,O=[202821.738,564650.206],axis=[.963412,.268025];
const z=(nap)=>nap-NAP;
const roofed=(poly,planes,top=40)=>{let s=prism(poly,B,top);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const shift=(planes,dz)=>planes.map(([a,b,c])=>[a,b,c+dz]);

// Schip: zuidgevel v 0, noordgevel v 6,92 (BAG), westgevel u -0,65, oostgevel u 18,95 (BAG). Zadeldak uit het AHN-DSM
// (vlakfit over u 1..17,5: zuid 1,208 en noord 1,217 per m, rms 6 cm): helling 1,21 (50°), nok NAP +10,6 in het midden,
// goot NAP +6,41 op de gevellijn.
const U0=-.65,U1=18.95,V0=0,V1=6.92,VC=(V0+V1)/2,K=1.21,RIDGE=z(10.6),EAVE=RIDGE-K*(VC-V0);
const planes=[[0,K,EAVE-K*V0],[0,-K,EAVE+K*V1]];
const nave=roofed(rect(U0,V0,U1,V1),planes);
// Overstek van 0,3 m langs de goten als dakhuid van 0,2 m die het dakvlak volgt (geen vrije overhang); de daken lopen
// tussen de trapgevels, die er boven uitsteken (foto's zuidoost).
const eaves=roofed(rect(U0+.9,V0-.3,U1-.9,V1+.3),planes).subtract(roofed(rect(U0,V0-.4,U1,V1+.4),shift(planes,-.2)));

// Trapgevels: per kant vier trappen van 0,75 m (de foto's tonen er vijf à zes van ~0,5 m; voor 1:1000 samengenomen),
// elke trap 0,55 m boven het dakvlak aan zijn binnenrand, en een topstuk van 0,9 m breed tot NAP +12,0 (foto's oost:
// ~1,7 m boven de nok; AHN-DSM op de oostgevel: +10,2..+10,3 op de bovenste trappen, +11,15 op het topstuk).
const RUN=.75,TOP=z(12.0);
const gable=(ua,ub,steps=4,top=true)=>{const parts=[];for(let k=0;k<steps;k++){const d0=k*RUN,d1=(k+1)*RUN,top=EAVE+K*d1+.55;parts.push(prism(rect(ua,V0+d0,ub,V0+d1),B,top),prism(rect(ua,V1-d1,ub,V1-d0),B,top))}
  if(top)parts.push(prism(rect(ua,V0+4*RUN-.01,ub,V1-4*RUN+.01),B,TOP));return union(parts)};
// Westgevel: alleen de drie trappen naast de toren (foto west); het midden zit achter de toren.
const gables=[gable(U1-.9,U1),gable(U0,U0+.9,3,false)];

// Toren: vierkant van 3,4 m tegen de westgevel (BAG u -3,98..-0,53, v 1,77..5,19; hier gecentreerd op de as), muren tot
// NAP +13,0, witte houten kroonlijst die 0,35 m uitsteekt (onderkant onder 45°) tot NAP +13,6 (AHN-DSM op de torenrand
// +13,3..+14,1; foto's zuidoost: kroonlijst ~11 m boven het maaiveld).
const TU0=-4.05,TU1=U0+.25,TV0=VC-1.7,TV1=VC+1.7,TC=[-2.35,VC],TH=z(13.0),CT=z(13.6);
const tower=prism(rect(TU0,TV0,TU1,TV1),B,TH);
const sq=(cx,cy,h,zz)=>[[cx-h,cy-h,zz],[cx+h,cy-h,zz],[cx+h,cy+h,zz],[cx-h,cy+h,zz]];
const cornice=hull([...sq(TC[0],TC[1],1.7,TH-.36),...sq(TC[0],TC[1],2.05,TH),...sq(TC[0],TC[1],2.05,CT)]);
// Ingesnoerde achtkante naaldspits (foto's zuidoost en west, luchtfoto): leien voet die over de kroonlijst uitzwenkt,
// vierkant naar een achthoek (apothema 1,15 m) op NAP +14,6 met broches op de hoeken, naald tot NAP +18,8 (foto's: ~5 m
// boven de kroonlijst; AHN-DSM tot +19,4 rond de as met bomen ernaast).
const OCT=z(14.6),APEX=z(18.8),R8=1.15/Math.cos(Math.PI/8);
const oct=(r,zz)=>circle(TC,r,8,Math.PI/8).map(([x,y])=>[x,y,zz]);
const foot=hull([...sq(TC[0],TC[1],1.9,CT-.05),...sq(TC[0],TC[1],1.6,CT+.3)]);
const broach=hull([...sq(TC[0],TC[1],1.6,CT+.25),...oct(R8,OCT)]);
const needle=hull([...oct(R8,OCT-.05),[TC[0],TC[1],APEX]]);
// Dakkapel met venster aan de oostkant van de spits (foto's zuidoost): 1,0 m breed, voorkant 1,55 m uit de as, zadeldakje.
const lucarne=hull([[TC[0],TC[1]-.5,CT+.1],[TC[0]+1.55,TC[1]-.5,CT+.1],[TC[0],TC[1]+.5,CT+.1],[TC[0]+1.55,TC[1]+.5,CT+.1],
  [TC[0],TC[1]-.5,CT+.95],[TC[0]+1.55,TC[1]-.5,CT+.95],[TC[0],TC[1]+.5,CT+.95],[TC[0]+1.55,TC[1]+.5,CT+.95],[TC[0],TC[1],CT+1.45],[TC[0]+1.55,TC[1],CT+1.45]]);

let solid=union([nave,eaves,...gables,tower,cornice,foot,broach,needle,lucarne]);

// Nis met een spitse top (gotische vensters en deuren; ronde bogen als spits): op het geveldeel p, naar buiten n, breedte w,
// van z0 tot de top z1 (de schuine zijden 50°), diepte d.
const niche=(p,n,w,z0,z1,d=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])for(const e of [-d,.4])pts.push([p[0]+t[0]*a+n[0]*e,p[1]+t[1]*a+n[1]*e,b]);return hull(pts)};
const S=[0,-1],N=[0,1],E=[1,0],W=[-1,0];
const cuts=[
  // Zuidgevel (foto zuid, frontaal): klein venster in het westen, dichtgezette rondboogdeur, tweelichtvenster met
  // maaswerk, en vier spitsboogvensters (0,65 m, hier 0,75 m).
  niche([1.36,V0],S,.8,2.2,3.6),niche([4.0,V0],S,1.1,.1,2.4),niche([5.97,V0],S,1.4,1.3,3.7),
  ...[8.72,10.99,13.23,17.0].map(u=>niche([u,V0],S,.75,1.65,3.75)),
  // Noordgevel (foto noord): vier spitsboogvensters, het westelijke groter.
  niche([.86,V1],N,.85,1.4,3.75),...[5.3,11.3,17.4].map(u=>niche([u,V1],N,.75,1.65,3.75)),
  // Oostgevel (foto's zuidoost): drie lancetvensters, het middelste hoger, en een klein venster in de top van de gevel.
  niche([U1,VC],E,.75,2.6,6.3),niche([U1,VC-1.05],E,.65,2.6,5.5),niche([U1,VC+1.05],E,.65,2.6,5.5),niche([U1,VC],E,.6,7.0,7.9),
  // Toren: rondboogdeur in de westgevel (foto west) en twee galmgaten per zijde net onder de kroonlijst.
  niche([TU0,TC[1]],W,1.3,0,2.7,.5),
];
for(const [p,n] of [[[TC[0],TV0],S],[[TC[0],TV1],N],[[TU0,TC[1]],W],[[TU1,TC[1]],E]])for(const s of [-.75,.75]){const q=[p[0]-n[1]*s,p[1]+n[0]*s];cuts.push(niche(q,n,.75,TH-1.5,TH-.15,.35))}
solid=solid.subtract(union(cuts));
const UC=(U0+U1)/2;solid=solid.translate([-UC,-VC,0]);

// Maaiveldpunten 0,6..0,8 m buiten de muren: langs de zuid- en noordgevel, voor de oostgevel en rond de toren.
const gp=[[1.5,-.7],[7,-.7],[12.5,-.7],[18,-.7],[1.5,7.6],[7,7.6],[12.5,7.6],[18,7.6],[19.7,1.5],[19.7,5.4],[-4.7,VC],[-2.35,1.0],[-2.35,5.9]].map(([u,v])=>[+(u-UC).toFixed(3),+(v-VC).toFixed(3)]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Hippolytuskerk Olterterp',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0086100000357102'],description:'Middeleeuwse zaalkerk onder een zadeldak van 50° tussen twee trapgevels (oost met drie lancetvensters), spitsboogvensters en deuren als nissen, en westtoren uit 1744 met witte kroonlijst, galmgaten en ingesnoerde achtkante naaldspits met dakkapel; oorsprong midden in het schip onder de nok, X-as langs de zuidgevel van west naar oost.',realWorld:{groundNapM:NAP,eaveNapM:+(EAVE+NAP).toFixed(2),ridgeNapM:10.6,roofPitchDeg:50,eastGableTopNapM:12.0,towerWallTopNapM:13.0,towerCorniceNapM:13.6,spireTopNapM:18.8,naveM:[+(U1-U0).toFixed(2),V1-V0],towerM:[3.4,3.4]},sources:['https://reliwiki.nl/index.php/Olterterp,_Achterwei_6_-_Sint_Hippolytuskerk_(1415_-_1996)','https://nl.wikipedia.org/wiki/Sint-Hippolytuskerk_(Olterterp)','https://monumentenregister.cultureelerfgoed.nl/monumenten/31862','https://commons.wikimedia.org/w/index.php?search=Olterterp+kerk','https://www.openstreetmap.org/way/289268274','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0086100000357102','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
