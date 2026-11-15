import {union,hull,prism,rect,circle,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Kerk van Woltersum (Kerkpad 4, gemeente Groningen): hervormde zaalkerk op de plaats van een middeleeuwse kerk, in 1765
// verkleind en in 1837..1838 verbouwd, waarbij de vrijstaande toren en de apsis verdwenen en aan de oostkant een nieuwe,
// half uitgebouwde toren met een achtkante stenen bovenbouw kwam (rijksmonument 9798); sinds 1996 van de Stichting Oude
// Groninger Kerken. Bakstenen zaal onder een zadeldak met een schild aan de westkant, vier hoge rondboogvensters in elke
// langsgevel, twee schuine steunberen tegen de noordgevel en een laag aanbouwtje tegen de zuidgevel. De toren: vierkante
// romp met ingang en lunetvenster, kroonlijst, een overgang met hoekschilden en wijzerplaat naar de achtkante klokkenverdieping
// met rondboognissen en galmgaten, kroonlijst, en een klokvormig uitlopende achtkante leien spits met bol en windvaan.
// Stelsel: u langs de nok naar het oosten (6,75° vanaf oost; BAG-langsgevels 6,68° en 6,81°), v haaks naar het noorden;
// (0, 0) op RD 244619,5 / 587966,705, het midden van de zaal. z boven NAP +1,1 (AHN-DTM rond de kerk 1,0..1,2).
const slug='kerk-woltersum',B=-.45,G=1.1,O=[244619.5,587966.705],ANG=6.75*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const oct=(c,rin,z)=>circle(c,rin/Math.cos(Math.PI/8),8,Math.PI/8).map(([x,y])=>[x,y,z]);
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);

// Zaal (BAG: zuidgevel v -5,48 van u -9,2 tot 9,38, noordgevel v 5,48 van u -9,46 tot 9,27; de westgevel staat 1,4° scheef):
// zadeldak met de nok op NAP +15,33 (3D BAG 15,34, AHN 15,1..15,3) midden boven de gevels, helling 1,23 per m (51°; 3D BAG
// 50,9° op beide vlakken, AHN zuid 1,22, noord 1,25), muur tot NAP +8,6. Westelijk schild van 1,39 per m (54°; 3D BAG 54,2°,
// AHN 1,4) haaks op de scheve westgevel, met dezelfde goothoogte; de nok begint daardoor bij u -4,5.
const WALL=[[-9.2,-5.48],[9.38,-5.48],[9.27,5.48],[-9.46,5.48]];
const K=1.23,R=nap(15.33),EAVE=R-K*5.48;
const nw=[-10.96,-.26].map(c=>c/Math.hypot(10.96,.26)),KW=1.39,cW=nw[0]*-9.46+nw[1]*5.48;
const hipPlane=[-KW*nw[0],-KW*nw[1],EAVE+KW*cW];
const body=roofed(WALL,[[0,K,R],[0,-K,R],hipPlane]);
// Goot op klossen langs beide langsgevels en om het schild (foto's: witte hanggoot op beugels; AHN 8,5 op 0,5 m buiten de
// zuidgevel): bovenkant NAP +8,6, 0,4 m buiten de muur, onderkant onder 45° terug tegen de muur. Aan de oostkant loopt hij
// dood tegen de topgevel.
const GT=nap(8.6),grown=[[-9.6,-5.88],[9.38,-5.88],[9.27,5.88],[-9.87,5.88]];
const gutter=hull([...at(WALL,GT-.7),...at(grown,GT-.3),...at(grown,GT)]);
// Oostgevel: topgevel 0,45 m dik die 0,25 m boven de dakvlakken uitsteekt (foto's van voren: gemetselde vlechtingen langs de
// dakrand), aan beide kanten van de toren.
const eastGable=roofed([[8.93,-5.48],[9.38,-5.48],[9.27,5.48],[8.82,5.48]],[[0,K,R+.25],[0,-K,R+.25]]);
// Steunberen tegen de noordgevel (BAG: 0,65 m breed op u -3,32 en -0,31, 1,91 m uit de gevel; hier 0,9 m breed): schuine
// bovenkant van NAP +7,8 tegen de muur via +3,9 op 0,77 m naar +1,5 bij de teen (AHN: 5,5..6,2 op 0,5 m, 3,1..3,6 op 1 m en
// ongeveer 2 op 1,5 m uit de gevel; foto's vanaf het noordwesten en noordoosten: lange schuine beren tot vlak onder de goot).
const butPart=(u,prof)=>hull(prof.flatMap(([v,z])=>[[u-.45,v,z],[u+.45,v,z]]));
const buttress=u=>union([butPart(u,[[5.3,nap(7.8)],[6.25,nap(3.9)],[6.25,B],[5.3,B]]),butPart(u,[[6.2,nap(3.9)+.1],[6.25,nap(3.9)],[7.39,nap(1.5)],[7.39,B],[6.2,B]])]);
const buttresses=[-3.32,-.31].map(buttress);
// Aanbouwtje tegen de zuidgevel bij de westhoek (niet in de BAG; AHN u -7,3 .. -4,1, tot 1,3 m uit de gevel, plat op NAP +3,45;
// foto's: bakstenen aanbouw met plat dak, op oudere foto's een houten berging op dezelfde plek).
const annex=prism(rect(-7.3,-6.8,-4.1,-5.3),B,nap(3.45));
const annexCap=hull([...at(rect(-7.3,-6.8,-4.1,-5.3),nap(3.3)),...at(rect(-7.45,-6.95,-3.95,-5.3),nap(3.45)),...at(rect(-7.45,-6.95,-3.95,-5.3),nap(3.55))]);

// Toren (BAG: 3,0 m uit de oostgevel tot u 12,32, v -2,12 .. 2,19; vierkant van 4,3 m, dus 1,3 m binnen de zaal; AHN-
// omhullende van de bovenbouw u 8,5 .. 12,3, v -2,4 .. 2,3). Hoogtes uit de RCE-foto's met evenwijdige verticalen (oostzijde,
// noordoosten; schaal op de AHN-hoogte van de kroonlijst onder de spits): romp tot 12,9 m (NAP +14,0) met een kroonlijst,
// overgang met hoekschilden en wijzerplaat tot 15,2 m (AHN op de hoeken van de romp 15,5..16,5), achtkante klokkenverdieping
// (binnenstraal 1,95 m) tot 18,9 m, kroonlijst tot 19,5 m (AHN 20,1..20,8), klokvormig uitlopende leien spits tot 27,6 m
// (NAP +28,7; AHN ziet de spits maar tot 27,6 door gaten in het leien vlak), bol en windvaan tot 29,0 m.
const TC=[10.16,.035],TH=2.16,SQ=[TC[0]-TH,TC[1]-TH,TC[0]+TH,TC[1]+TH];
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);
const shaft=prism(rect(...SQ),B,12.95);
const shaftCornice=hull([...at(rect(...SQ),12.55),...at(grow(SQ,.2),12.75),...at(grow(SQ,.2),12.95)]);
const transition=hull([...at(rect(...SQ),12.9),...oct(TC,1.95,15.15)]);
const band=hull([...oct(TC,1.95,15.0),...oct(TC,2.1,15.15),...oct(TC,2.1,15.3)]);
const belfry=hull([...oct(TC,1.95,15.25),...oct(TC,1.95,18.95)]);
const belfryCornice=hull([...oct(TC,1.95,18.85),...oct(TC,2.25,19.15),...oct(TC,2.25,19.5)]);
const SPIRE=[[2.25,19.5],[1.95,19.85],[1.72,20.3],[1.5,20.85],[1.35,21.5],[.05,27.6]];
const spire=union(SPIRE.slice(1).map(([r,z],k)=>hull([...oct(TC,SPIRE[k][0],SPIRE[k][1]),...oct(TC,r,z)])));
const finial=hull([...oct(TC,.05,27.5),...oct(TC,.3,27.8),...oct(TC,.3,27.95),[TC[0],TC[1],29.0]]);
// Wijzerplaat van 1,3 m op de oostzijde van de overgang (foto's: alleen aan de straatkant), 0,12 m voor het metselwerk.
const dial=(()=>{const x=TC[0]+1.95+(TH-1.95)*.45,pts=[];for(const s of [-.65,.65])for(const [d,z0] of [[-.1,-.65],[.12,-.43]])for(const z of [z0,.65])pts.push([x+d,TC[1]+s,14.05+z]);return hull(pts)})();

let solid=union([body,gutter,eastGable,...buttresses,annex,annexCap,shaft,shaftCornice,transition,band,belfry,belfryCornice,spire,finial,dial]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het maaiveld; rondboog met een punt onder 45°
// en een plafond dat onder 45° de muur in loopt, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=[[-r,z0,0],[r,z0,0],[r,z1-r,1],[0,z1,1],[-r,z1-r,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const S=[0,-1],N=[0,1],E=[1,0],cuts=[];
// Langsgevels: vier hoge rondboogvensters van 1,4 m, van 2,4 tot 6,2 m boven het maaiveld, op een travee van 3,07 m (zuidgevel
// uit de RCE-foto teruggerekend, noordgevel gelijk: de steunberen staan tussen het eerste en tweede en het tweede en derde
// venster vanaf het westen). Het oostelijke derde van beide gevels is dicht.
for(const u of [-4.75,-1.68,1.39,4.46])cuts.push(opening([u,-5.48],S,1.4,2.4,6.2),opening([u,5.48],N,1.4,2.4,6.2));
// Westgevel onder het schild: twee lage rondboogvensters van 1,3 m (foto's vanaf het zuidwesten en noordwesten).
for(const v of [-3.5,3.5]){const u=-9.33-v*.0238;cuts.push(opening([u,v],nw,1.3,3.1,4.7))}
// Toren: ingang van 1,3 m tot 3,0 m in een iets bredere boognis, lunetvenster van 1,3 m (4,8..5,7 m) erboven.
cuts.push(opening([TC[0]+TH,TC[1]],E,1.3,0,3.0,{depth:.45}),opening([TC[0]+TH,TC[1]],E,1.3,4.8,5.7));
// Aanbouw: deur aan de zuidkant.
cuts.push(opening([-5.7,-6.8],S,.9,0,2.0));
// Klokkenverdieping: rondboognis van 0,9 m in elk van de acht vlakken (in de vier hoofdrichtingen in werkelijkheid galmgaten
// met galmborden, op de schuine vlakken blinde nissen).
for(let k=0;k<8;k++){const a=k*Math.PI/4,n=[Math.cos(a),Math.sin(a)];cuts.push(opening([TC[0]+1.95*n[0],TC[1]+1.95*n[1]],n,.9,15.5,18.3,{depth:.25}))}
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,8 m buiten de langsgevels (noord tussen en naast de steunberen, zuid naast de aanbouw), voor de westgevel
// en aan de oostkant naast en voor de toren (AHN-DTM overal 1,0..1,2).
const gp=[[-8.3,-6.3],[-2.5,-6.3],[2,-6.3],[6.5,-6.3],[-7,6.3],[-1.8,6.3],[3,6.3],[7,6.3],[-10.2,-3],[-10.4,3],[10.2,-3.5],[10.2,3.5],[13.1,0]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Kerk van Woltersum',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0009100007679769'],description:'Zaalkerk onder een zadeldak met westelijk schild, vier rondboogvensters per langsgevel, twee schuine steunberen aan de noordkant en een aanbouwtje aan de zuidkant, met een half uitgebouwde oosttoren van 1838: vierkante romp met ingang, overgang met hoekschilden en wijzerplaat, achtkante klokkenverdieping met rondboognissen en een klokvormige achtkante spits; oorsprong in het midden van de zaal, X-as langs de nok naar het oosten (de toren staat naar +X).',realWorld:{groundNapM:G,ridgeNapM:15.33,eaveNapM:8.6,roofSlopeDeg:51,hipSlopeDeg:54,naveM:[18.6,10.96],towerSquareM:4.3,towerShaftTopNapM:14.0,belfryTopNapM:20.0,spireFootNapM:20.6,spireTopNapM:28.7,vaneTopNapM:30.1,built:1838},sources:['https://nl.wikipedia.org/wiki/Kerk_van_Woltersum','https://monumentenregister.cultureelerfgoed.nl/monumenten/9798','https://reliwiki.nl/index.php/Woltersum,_Kerkpad_4_-_Hervormde_Kerk','https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Woltersum)','https://www.openstreetmap.org/way/270329474','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0009100007679769','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
