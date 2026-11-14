import {union,hull,prism,rect,circle,writeLandmark,scale,downFaces,Manifold} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// De Karmel, Woudsend (gemeente Súdwest-Fryslân): hervormde kruiskerk uit 1837 (BAG-bouwjaar 1792) op de plek van het
// karmelietenklooster, rijksmonument 39824. Vier korte armen met schilddaken van ca. 37-45° rond een kruising (nokken NAP +11,6),
// een lage aanbouw in de zuidoosthoek en aan de noordkant een neoclassicistische voorgevel met twee vrijstaande zuilen,
// hoofdgestel, attiek, een houten klokverdieping met klauwstukken en een open lantaarn met koepel (tot NAP +19,4).
// Alles is BAG-pand 0683100000293709.
// Stelsel: u langs de gevels naar het oosten (RD -2,9° vanaf oost, uit de gevels in de BAG en de nokken in de 3D BAG),
// v haaks naar het noorden (voorgevel); (u, v) = (0, 0) op RD 171172,4 / 550595,75, het kruispunt van de nokken. Dat is ook
// de oorsprong van het model. z boven NAP +0,05 (AHN-DTM: 0,0..0,2 zuid, 0,25..0,5 oost en west, 0,6..0,9 voor de gevel).
const slug='de-karmel-woudsend',B=-.3,G=.05,A=-2.9*Math.PI/180,O=[171172.4,550595.75];
const axis=[+Math.cos(A).toFixed(6),+Math.sin(A).toFixed(6)];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-G;

// Plattegrond (BAG, rechtgezet in het stelsel): noord- en zuidarm u -5,44 .. 5,83, van v -9,25 tot de voorgevel op v 9,08;
// westarm u -10,46 .. -5,44, v -5,19 .. 5,08; oostarm u 5,83 .. 10,82, v -4,95 .. 5,08; aanbouw u 5,83 .. 10,82, v -9,05 .. -4,95.
const UW=-5.44,UE=5.83,VS=-9.25,VF=9.08,WU=-10.46,WS=-5.19,AN=5.08,EU=10.82,ES=-4.95,AS=-9.05;
// Daken (3D BAG LoD2.2, AHN-DSM): goten NAP +7,5 rondom, nokken NAP +11,62 (DSM 11,6..11,7). Noord-zuidnok op u 0,12
// (helling west 36,5°, oost 35,8°), schild op de zuidarm van 44,3° (3D BAG 45,0°); west- en oostarm met de nok op hun as
// (38,7° en 39,2°, 3D BAG 38,5..39,6°) en schilden van 38,9° en 37,8° (3D BAG 38,9° en 38,0°). De noordarm loopt door tot
// de voorgevel; daar staan attiek en klokverdieping voor.
const EZ=nap(7.5),RZ=nap(11.62),UR=.12,RISE=RZ-EZ;
const s1=RISE/(UR-UW),s2=RISE/(UE-UR),sh=RISE/(9.25-5.02);
const VRW=(WS+AN)/2,sw=RISE/(AN-VRW),swh=RISE/(-5.35-WU);
const VRE=(ES+AN)/2,se=RISE/(AN-VRE),seh=RISE/(EU-5.5);
const body=roofed(rect(UW,VS,UE,VF),[[s1,0,RZ-s1*UR],[-s2,0,RZ+s2*UR],[0,sh,EZ-sh*VS]]);
const westArm=roofed(rect(WU,WS,UR,AN),[[0,sw,RZ-sw*VRW],[0,-sw,RZ+sw*VRW],[swh,0,EZ-swh*WU]]);
const eastArm=roofed(rect(UR,ES,EU,AN),[[0,se,RZ-se*VRE],[0,-se,RZ+se*VRE],[-seh,0,EZ+seh*EU]]);
// Aanbouw in de zuidoosthoek: lessenaarsdak van NAP +4,85 aan de zuidkant tot +5,55 tegen de oostarm (DSM 4,8..5,5, 3D BAG 10,8°).
const sa=(5.55-4.85)/(ES-AS),annex=roofed(rect(UE-.2,AS,EU,ES+.2),[[0,sa,nap(4.85)-sa*AS]]);
// Gootlijst rondom op NAP +7,45, 0,3 m uitkragend op een kraag van 51° (foto's: witte gootlijst).
const cornice=(p0,p1,n,zt=nap(7.45),ov=.3)=>{const L=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]),e=[(p1[0]-p0[0])/L,(p1[1]-p0[1])/L],pts=[];
  for(const [p,sg] of [[p0,-1],[p1,1]]){const q=[p[0]+e[0]*ov*sg,p[1]+e[1]*ov*sg];
    for(const [d,z] of [[-.1,zt-.75],[-.1,zt],[ov,zt],[ov,zt-.25]])pts.push([q[0]+n[0]*d,q[1]+n[1]*d,z])}return hull(pts)};
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0];
const cornices=[cornice([UW,VS],[UE,VS],S),cornice([UW,VS],[UW,WS],W),cornice([WU,WS],[UW,WS],S),cornice([WU,WS],[WU,AN],W),
  cornice([WU,AN],[UW,AN],N),cornice([UW,AN],[UW,VF],W),cornice([UE,AN],[UE,VF],E),cornice([UE,AN],[EU,AN],N),
  cornice([EU,ES],[EU,AN],E),cornice([UE,ES],[EU,ES],S),cornice([UE,VS],[UE,ES],E)];
// Schoorsteen op de zuidgevel bij de westhoek (DSM 9,8..10,4; foto 1966).
const chimney=prism(rect(-5.2,-9.0,-4.3,-8.1),B,nap(10.0));

// Voorgevel (foto's 1966, 1975, 2009, 2019; schaal uit de gevelbreedte van 11,3 m). Hart van de gevel op u 0,15.
const UC=.15;
// Hoofdgestel over de hele gevel: fries en kroonlijst van NAP +7,0 tot +8,5, 0,3 m voor de gevel op een kraag van 45°.
const entab=hull([UW,UE].flatMap(u=>[[u,VF-.1,nap(6.85)],[u,VF+.3,nap(7.35)],[u,VF+.3,nap(8.5)],[u,VF-.1,nap(8.5)]]));
// Twee vrijstaande zuilen (diameter 0,9 m, hart 3,3 m uit elkaar) onder een vooruitspringend hoofdgestel van 4,7 m breed.
const COL=[UC-1.65,UC+1.65],CV=VF+.42;
const columns=COL.flatMap(u=>[prism(circle([u,CV],.45,16),B,nap(6.7)),prism(rect(u-.55,CV-.55,u+.55,CV+.55),B,nap(1.3)),
  hull([...circle([u,CV],.45,16).map(([x,y])=>[x,y,nap(6.5)]),...rect(u-.56,CV-.56,u+.56,CV+.56).flatMap(([x,y])=>[[x,y,nap(6.95)],[x,y,nap(7.4)]])])]);
const portico=hull([UC-2.35,UC+2.35].flatMap(u=>[[u,VF-.1,nap(6.15)],[u,VF+1.1,nap(7.45)],[u,VF+1.1,nap(8.6)],[u,VF-.1,nap(8.6)]]));
// Attiek over de gevel tot NAP +9,5 (DSM 9,1..9,4 aan de gevel), 0,35 m binnen de hoeken.
const attic=prism(rect(UW+.35,VF-.9,UE-.35,VF),nap(7.2),nap(9.5));
// Houten klokverdieping van 4,9 bij 4,5 m (BAG/3D BAG u -2,66 .. 2,44, v 4,6 .. 9,1) tot NAP +12,4, kroonlijst tot +13,1
// (DSM 13,0..13,6) 0,5 m uitkragend op een kraag van 45°, en een plint in twee treden tot NAP +14,15 (DSM 14,0..14,4).
const LV=6.85,TU0=UC-2.45,TU1=UC+2.45,TV0=4.6;
const stage=prism(rect(TU0,TV0,TU1,VF),nap(7.0),nap(12.4));
const stageCornice=hull([...rect(TU0,TV0,TU1,VF).map(([u,v])=>[u,v,nap(11.85)]),...rect(TU0-.5,TV0-.5,TU1+.5,VF+.5).flatMap(([u,v])=>[[u,v,nap(12.4)],[u,v,nap(13.1)]])]);
const plinth=[prism(rect(UC-2.0,LV-2.0,UC+2.0,LV+2.0),nap(13.0),nap(13.6)),prism(rect(UC-1.6,LV-1.6,UC+1.6,LV+1.6),nap(13.5),nap(14.15))];
// Klauwstukken: S-vormige consoles op de attiek tegen de klokverdieping (foto: van de attiek op 1,9 m naast de verdieping tot
// NAP +11,15 tegen de verdieping), 0,93 m dik.
const sweepUZ=(poly,v0,v1)=>prism(poly,-v1,-v0).rotate([90,0,0]);
const scroll=[[0,9.3],[1.95,9.3],[1.95,9.6],[1.5,9.75],[1.05,10.15],[.65,10.7],[.3,11.05],[0,11.15]];
const consoles=[1,-1].map(sg=>sweepUZ(scroll.map(([d,z])=>[sg>0?TU1-.05+d:TU0+.05-d,nap(z)]),VF-.93,VF));
// Lantaarn (foto's; DSM-top 19,4 op het hart van de verdieping): voetring r 1,35 tot NAP +14,8, acht zuilen op een kern
// tot +17,6, hoofdgestel r 1,5 tot +18,3 op een kraag, koepel r 1,38 tot +19,4 en een knop tot +20,1.
const lantern=[prism(circle([UC,LV],1.35,32),nap(14.1),nap(14.8)),prism(circle([UC,LV],.95,32),nap(14.7),nap(17.6)),
  ...Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4;return prism(circle([UC+1.1*Math.cos(a),LV+1.1*Math.sin(a)],.24,12),nap(14.7),nap(17.6))}),
  hull([...circle([UC,LV],1.0,32).map(([x,y])=>[x,y,nap(17.1)]),...circle([UC,LV],1.5,32).flatMap(([x,y])=>[[x,y,nap(17.7)],[x,y,nap(18.3)]])]),
  Manifold.sphere(1,48).scale([1.38,1.38,1.1]).translate([UC,LV,nap(18.3)]).trimByPlane([0,0,1],nap(18.25)),
  hull([...circle([UC,LV],.45,8,Math.PI/8).map(([x,y])=>[x,y,nap(19.2)]),[UC,LV,nap(20.1)]])];

let solid=union([body,westArm,eastArm,annex,...cornices,chimney,entab,...columns,portico,attic,stage,stageCornice,...plinth,...consoles,...lantern]);

// Blinde nissen: c op de gevel (u, v), n uitwendige normaal, w breedte, z0..z1 NAP. niche: spitse top van 50° (spitsboog- en
// rondboogvensters), win: rechthoek met een bovenkant onder 50° naar binnen, zodat de nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const win=(c,n,w,z0,z1,depth=.3)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const [dd,zt] of [[-.3,z1+.36],[depth,z1-1.2*depth]])for(const [s,z] of [[-r,z0],[r,z0],[r,zt],[-r,zt]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const cuts=[];
// Voorgevel: deur van 1,5 m tot NAP +3,9, twee spitsboogvensters van 0,95 m (NAP 2,1..4,4) en daarboven twee vierkante
// vensters (NAP 5,3..6,2) op 3,2 m naast het hart; in de klokverdieping het halfronde galmvenster met de klok (als spitse nis).
cuts.push(win([UC,VF],N,1.5,1.0,3.9,.4));
for(const s of [-1,1])cuts.push(niche([UC+s*3.2,VF],N,.95,2.1,4.4),win([UC+s*3.2,VF],N,.95,5.3,6.2));
cuts.push(hull([-.3,.3].flatMap(dd=>[[UC-1.7,VF-dd,nap(10.1)],[UC+1.7,VF-dd,nap(10.1)],[UC,VF-dd,nap(12.05)]])));
// Galmgaten in de zijkanten van de klokverdieping.
for(const [u,n] of [[TU0,W],[TU1,E]])cuts.push(win([u,LV],n,3.0,10.1,11.8));
// Zijgevels van de noordarm: een vierkant en een spitsboogvenster (foto 2019 en 2013).
for(const [u,n] of [[UW,W],[UE,E]])cuts.push(niche([u,7.1],n,.95,2.1,4.4),win([u,7.1],n,.95,5.3,6.2));
// Noordgevels van west- en oostarm en zuidgevel van de westarm: twee blinde spiegels boven elkaar (foto 1975).
for(const [c,n] of [[[-7.95,AN],N],[[8.33,AN],N],[[-7.95,WS],S]])cuts.push(win(c,n,1.5,2.0,4.2),win(c,n,1.5,4.7,6.4));
// Oostgevel van de oostarm: drie hoge spitsboogvensters van 1,5 m (NAP 1,5..6,3; foto's 1966, 2013, 2019).
for(const v of [VRE-2.42,VRE,VRE+2.42])cuts.push(niche([EU,v],E,1.5,1.5,6.3));
// Westgevel van de westarm (foto 2014): twee hoge vensters en aan de noordkant een laag venster met een spiegel erboven.
for(const v of [VRW-2.42,VRW])cuts.push(niche([WU,v],W,1.5,1.5,6.3));
cuts.push(win([WU,VRW+2.42],W,1.5,1.5,3.8),win([WU,VRW+2.42],W,1.5,4.4,6.3));
// Zuidarm: twee vensters in de zuidgevel en één in de westgevel; venster in de zuidgevel van de oostarm boven de aanbouw.
for(const s of [-1,1])cuts.push(win([UC+s*2.0,VS],S,1.2,1.0,3.9));
cuts.push(win([UW,-7.2],W,1.0,1.0,3.9),win([8.33,ES],S,1.6,5.95,6.9));
// Aanbouw: deur en venster in de oostgevel, venster in de zuidgevel (foto 1966).
cuts.push(win([EU,-5.9],E,1.0,.3,2.6),win([EU,-7.8],E,1.0,1.4,2.8),win([7.2,AS],S,1.0,1.3,2.9));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels (voor de voorgevel naast het bordes, langs de noordarm, west, zuid en oost).
const gp=[[-3.85,10.0],[4.15,10.0],[-6.2,7],[6.6,7],[-11.3,-2.5],[-11.3,2.5],[-6.2,-7.2],[-2.5,-10.1],[3,-10.1],[11.7,-7.5],[11.7,-2.5],[11.7,2.5]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'De Karmel Woudsend',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0683100000293709'],description:'Hervormde kruiskerk uit 1837 met vier geschilde armen rond een kruising, lage aanbouw in de zuidoosthoek en een neoclassicistische voorgevel met twee zuilen, hoofdgestel, attiek, klokverdieping met klauwstukken en een open lantaarn met koepel; oorsprong op het kruispunt van de nokken, X-as oost langs de gevels.',realWorld:{groundNapM:G,eavesNapM:7.5,ridgeNapM:11.62,towerCorniceNapM:13.1,lanternDomeTopNapM:19.4,finialTopNapM:20.1,crossM:[21.3,18.3],built:1837,bagBuilt:1792,rijksmonument:39824},sources:['https://commons.wikimedia.org/wiki/Category:De_Karmel,_Woudsend','https://commons.wikimedia.org/wiki/File:Voorgevel_-_Woudsend_-_20218167_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Zijgevel_-_Woudsend_-_20218168_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Ald_Tsjerkhof_-_Woudsend_-_20218104_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Woudsend_De_Karmel_(7).JPG','https://nl.wikipedia.org/wiki/Woudsend','https://monumentenregister.cultureelerfgoed.nl/monumenten/39824','https://www.openstreetmap.org/way/288242179','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0683100000293709','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
