import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// 't Marnehoes, de voormalige hervormde kerk van Wehe (Wehe-den Hoorn, gemeente Het Hogeland), rijksmonument 24025, eigendom van
// de Stichting Oude Groninger Kerken en sinds 1985 cultureel centrum. Zaalkerk uit het tweede kwart van de 13e eeuw, in 1880
// bepleisterd (lisenen, rondboogvensters, schilddak aan de oostkant); de bakstenen westtoren is jonger, in 1656 verhoogd met een
// achtkante bovenbouw op een vierkante onderbouw met hoekpinakels, de bekroning (achtkante spits met uitgebogen voet) is in 1819
// en 1912 vernieuwd.
// Stelsel: x langs de nok naar het oosten (RD 1,23° vanaf oost, uit de BAG-gevels; de nok in het AHN en de 3D BAG loopt
// evenwijdig), y haaks naar het noorden; (0, 0) op RD 223463,85 / 597441,21, midden op de westgevel van het schip (oorsprong van
// het model). z boven NAP +2,85 (AHN-DTM langs het schip 2,8..3,1, bij de oostgevel 2,7..2,8, voor de toren 2,6..2,7).
const slug='t-marnehoes-wehe-den-hoorn',B=-.45,G=2.85,O=[223463.846,597441.212],ANG=Math.atan2(.426,19.837);
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const oct=(c,rf,z)=>{const R=rf/Math.cos(Math.PI/8);return Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4;return [c[0]+R*Math.cos(a),c[1]+R*Math.sin(a),z]})};

// Schip (BAG x 0 .. 19,84, y -4,60 .. 4,60): zadeldak van 49,6° (AHN-dwarsprofiel 1,17..1,18 per m, 3D BAG 49,7 en 50,2°), nok
// NAP +14,86 (AHN 14,82..14,93, 3D BAG 14,87..14,93), goot NAP +9,45 op de muren (3D BAG 9,3..9,6). Aan de oostkant een schild met
// dezelfde helling (3D BAG 49,3°, de nok eindigt op x 15,1..15,3); aan de westkant een kale topgevel tegen de toren.
const K=1.175,NR=nap(14.86),NL=19.84,NW=4.6,ZE=NR-K*NW;
const planes=[[0,K,NR],[0,-K,NR],[-K,0,ZE+K*NL]];
// Bakgoot rondom (noord, zuid en oost): 0,25 m overstek, onderkant onder 45° tegen de muur, bovenkant in het dakvlak.
const OV=.25,Z0=ZE-.75;
const cornice=hull([...rect(0,-NW,NL,NW).map(([x,y])=>[x,y,Z0]),...rect(0,-NW-OV,NL+OV,NW+OV).flatMap(([x,y])=>[[x,y,Z0+OV],[x,y,NR+1]])]);
// Lisenen van 0,9 m breed en 0,25 m reliëf: op de vier hoeken en één per langsgevel tussen het westelijke en het middelste
// venster (RCE-foto recht op de noordgevel, 56 px/m: x 6,65; de zuidgevel op de schuine foto's gelijk). Het korte stuk lisene
// boven de noordingang (0,55 m breed) is weggelaten.
const lis=[];
for(const s of [-1,1]){
  for(const x of [6.65])lis.push(prism(rect(x-.45,s>0?NW-.1:-NW-.25,x+.45,s>0?NW+.25:-NW+.1),B,Z0));
  lis.push(prism(rect(-.05,s>0?NW-.6:-NW-.25,.9,s>0?NW+.25:-NW+.6),B,Z0));
  lis.push(prism(rect(NL-.9,s>0?NW-.6:-NW-.25,NL+.25,s>0?NW+.25:-NW+.6),B,Z0));
}
const nave=roofed(rect(0,-NW-OV,NL+OV,NW+OV),planes).intersect(union([prism(rect(0,-NW,NL,NW),B,40),cornice,...lis]));

// Toren: vierkante onderbouw (BAG x -4,14 .. 0, 4,38 m breed; in het AHN, de 3D BAG en de luchtfoto staat hij 0,38 m zuidelijker
// dan de BAG-contour, de spits op y -0,4..-0,5), kroonlijst op NAP +15,4 (RCE-foto's van noord, zuid en zuidwest: onderbouw,
// achtkant en spits staan daar als 0,6 : 0,23..0,25 : 0,15..0,17 van de hoogte tot de top), hoekpinakels, schuine overgangen op de hoeken naar de achtkante bovenbouw (3,9 m tussen de zijden), goot van de spits
// op NAP +20,6 (3D BAG 20,0..20,9, AHN-rand 21,0), uitgebogen voet onder 39° (3D BAG 38,7..39,2°) en een achtkante spits tot
// NAP +24,6 (AHN 24,2..24,6 naast de as; de bol met windvaan reikt tot 26,5).
const TX=[-4.14,.05],TC=[-2.07,-.38],TH=2.19,TS=nap(15.4),TO=1.95,TE=nap(20.6),TA=nap(24.6);
const TY=[TC[1]-TH,TC[1]+TH];
const tSquare=prism(rect(TX[0],TY[0],TX[1],TY[1]),B,TS);
// Kroonlijst: 0,2 m uit de muur, onderkant onder 45°.
const tCornice=hull([...rect(TX[0],TY[0],-.0,TY[1]).map(([x,y])=>[x,y,TS-.45]),...rect(TX[0]-.2,TY[0]-.2,.0,TY[1]+.2).flatMap(([x,y])=>[[x,y,TS-.25],[x,y,TS]])]);
// Overgang: de hoekdriehoeken lopen onder 48° op naar de schuine zijden van de achtkant.
const broach=hull([...rect(TX[0]-.2,TY[0]-.2,.0,TY[1]+.2).map(([x,y])=>[x,y,TS-.01]),...oct(TC,TO,TS+1.2)]);
const octagon=hull([...oct(TC,TO,TS),...oct(TC,TO,TE-.3)]);
const pin=(x,y)=>union([prism(rect(x-.45,y-.45,x+.45,y+.45),TS-.1,TS+.75),hull([[x-.45,y-.45,TS+.74],[x+.45,y-.45,TS+.74],[x+.45,y+.45,TS+.74],[x-.45,y+.45,TS+.74],[x,y,TS+1.35]])]);
const pinnacles=[[TX[0]+.4,TY[0]+.4],[TX[0]+.4,TY[1]-.4],[-.4,TY[0]+.4],[-.4,TY[1]-.4]].map(([x,y])=>pin(x,y));
// Goot van de spits: 0,3 m overstek, onderkant onder 45°; voet onder 39°, daarboven de spits.
const eave=hull([...oct(TC,TO,TE-.3),...oct(TC,TO+.3,TE),...oct(TC,TO+.3,TE+.1)]);
const flare=hull([...oct(TC,TO+.3,TE+.09),...oct(TC,1.75,TE+.5)]);
const spire=hull([...oct(TC,1.8,TE+.45),[TC[0],TC[1],TA]]);
const tower=union([tSquare,tCornice,broach,octagon,...pinnacles,eave,flare,spire]);

let solid=union([nave,tower]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP; rondboog (punt onder 45°) of spitsboog (schouders
// op 1,5 r onder de top), plafond onder 45° de muur in, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{arch='round',depth=.3,out=.4}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  const sh=arch==='lancet'?1.5*r:r;
  const prof=arch==='flat'?[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]]:[[-r,z0,0],[r,z0,0],[r,z1-sh,1],[0,z1,1],[-r,z1-sh,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const S=[0,-1],N=[0,1],E=[1,0],W=[-1,0],cuts=[];
// Schip: drie rondboogvensters van 1,5 m per langsgevel (RCE-foto recht op de noordgevel, 56 px/m: x 4,0, 10,05 en 15,6, NAP
// +4,6 .. +8,0; de zuidgevel op de schuine foto's gelijk); in de noordgevel tussen het oostelijke en het middelste venster de
// ingang van 1880 (x 12,75) met spitsboogomlijsting, hier als spitsboognis van 1,4 m tot NAP +6,4.
for(const x of [4.0,10.05,15.6])cuts.push(opening([x,-NW],S,1.5,4.6,8.0),opening([x,NW],N,1.5,4.6,8.0));
cuts.push(opening([12.75,NW],N,1.4,2.85,6.4,{arch:'lancet'}));
// Oostgevel: twee rondboogvensters van 1,5 m (RCE-foto van de oostgevel), NAP +4,6 .. +8,0.
for(const y of [-2.2,2.2])cuts.push(opening([NL,y],E,1.5,4.6,8.0));
// Toren: spitsboogingang van 1,2 m in de westgevel (NAP +2,85 .. +5,7), kleine rondboogvensters van 0,7 m op drie hoogtes in de
// zuid- en noordgevel en op twee in de westgevel (boven de ingang zit de gevelsteen), en galmgaten van 0,8 m (rondboog,
// NAP +17,3 .. +19,4) in de vier hoofdzijden van de achtkant.
cuts.push(opening([TX[0],TC[1]],W,1.2,2.85,5.7,{arch:'lancet'}));
for(const [z0,z1] of [[7.3,8.4],[10.3,11.4],[13.1,14.2]]){cuts.push(opening([-2.07,TY[0]],S,.7,z0,z1),opening([-2.07,TY[1]],N,.7,z0,z1));if(z0>8)cuts.push(opening([TX[0],TC[1]],W,.7,z0,z1))}
for(const [n,c] of [[W,[TC[0]-TO,TC[1]]],[E,[TC[0]+TO,TC[1]]],[S,[TC[0],TC[1]-TO]],[N,[TC[0],TC[1]+TO]]])cuts.push(opening(c,n,.8,17.3,19.4));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,75..0,9 m buiten de langsgevels van het schip, de oostgevel en de flanken van de toren (AHN-DTM 2,7..3,1).
// Voor de westgevel van de toren ligt het pad 0,2 m lager (2,6..2,7); daar staan bewust geen punten.
const gp=[[2.5,-5.4],[7.5,-5.4],[12.5,-5.4],[17.5,-5.4],[2.5,5.4],[7.5,5.4],[12.5,5.4],[17.5,5.4],[20.65,-2.5],[20.65,2.5],[-2.07,TY[0]-.8],[-2.07,TY[1]+.8]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:"'t Marnehoes",origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.1663100000004646'],description:"Voormalige hervormde kerk van Wehe: bepleisterde 13e-eeuwse zaalkerk met lisenen, rondboogvensters, bakgoot en een schilddak aan de oostkant, en een bakstenen westtoren met kroonlijst en hoekpinakels, een achtkante bovenbouw met galmgaten en een achtkante spits met uitgebogen voet; oorsprong midden op de westgevel van het schip, X-as langs de nok naar het oosten (de toren staat naar -X, west).",realWorld:{groundNapM:G,naveRidgeNapM:14.86,naveEaveNapM:9.45,naveM:[19.84,9.2],towerM:[4.14,4.38],towerCorniceNapM:15.4,octagonAcrossFlatsM:3.9,spireEaveNapM:20.6,spireApexNapM:24.6,vaneNapM:26.5,built:'2e kwart 13e eeuw',towerRaised:1656,plastered:1880,rijksmonument:24025},sources:['https://nl.wikipedia.org/wiki/Kerk_van_Wehe','https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Wehe-den_Hoorn)','https://www.openstreetmap.org/way/51860169','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1663100000004646','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
