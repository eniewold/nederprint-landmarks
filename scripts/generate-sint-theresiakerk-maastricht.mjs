// Sint-Theresiakerk, Biesland (Maastricht).
// Driebeukige kerk van Kunrader steen van J.H.H. en H.F.M. van Groenendael (1933-1934), neogotisch
// met neoromaanse torens: tweetorenfront met narthex aan het Theresiaplein (noordoost), transept,
// koor met halfronde apsis en een zware toren met koperen tentdak in de noordwestelijke hoek van
// koor en transept. Leien zadeldaken op schip, koor en transept, lessenaarsdaken op de zijbeuken.
// Het terrein loopt 3,4 m af naar het zuiden: daar ligt het souterrain (onderkerk) met een
// arcade van spitsbogen onder een terras langs de zuidbeuk. In hetzelfde BAG-pand vallen ook de
// aanbouw ten noordwesten van het koor en de pastorie (die 25 graden gedraaid staat).
// Bouwstelsel (u, v): u langs de kerkas naar het front (59,8 graden van RD-oost, gemeten aan nok
// en gevels), v naar het noordwesten; oorsprong op de nok van het transept, z = 0 op het lage
// maaiveld aan de zuidkant (NAP +61,65 m). Het plein aan noord- en oostkant ligt op +3,4 m.
// Maten uit BAG (contouren), AHN dsm_05m (nokken, goten, torens) en foto's (vensters, arcade,
// narthex, belfortgaten).
import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='sint-theresiakerk-maastricht',B=-.3;
const TH=59.8*Math.PI/180,EX=[Math.cos(TH),Math.sin(TH)];
const O=[175343.31,317002.14];
// z <= a u + b v + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z=70)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// dakvlak dat op hoogte z ligt langs de lijn door p met buitennormaal n en met helling s naar binnen oploopt
const eave=([pu,pv],[nu,nv],z,s)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;return [-s*nu,-s*nv,z+s*(nu*pu+nv*pv)]};
// blinde spitsboognis in een gevel: c op het geveloppervlak, n buitennormaal
const niche=([cu,cv],[nu,nv],w,z0,z1,depth=.4)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const r=w/2,t=[-nv,nu],p=[];for(const [a,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[-r,z1-1.2*r],[0,z1]])for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
const sq=(cu,cv,h,z)=>[[cu-h,cv-h,z],[cu+h,cv-h,z],[cu+h,cv+h,z],[cu-h,cv+h,z]];

// Schip en koor: muren v ±9,0, goot 18,9 m, nok 28,5 m (47 graden), van de koorgevel (u -15,8)
// tot de frontgevel (u 36,8).
const W=9.0,RIDGE=28.5,SL=(RIDGE-18.9)/W;
const vessel=roofed(rect(-15.8,-W,36.8,W),[[0,-SL,RIDGE],[0,SL,RIDGE]]);
// Transept: muren u ±7,4, kopgevels v ±17,25, zelfde nok, steiler (54 graden), goot 18,4 m.
const TS=(RIDGE-18.4)/7.4,TL=17.25;
const transept=roofed(rect(-7.4,-TL,7.4,TL),[[-TS,0,RIDGE],[TS,0,RIDGE]]);
// Zijbeuken langs het schip tot de fronttorens: lessenaarsdak 11,8 -> 9,6 m, buitenmuur v ±13,6.
const AW=13.6,AS=.47;
const aisles=[1,-1].map(s=>roofed(s>0?rect(7.3,W-.1,34,AW):rect(7.3,-AW,34,-W+.1),[[0,-AS*s,11.8+AS*W]]));
// Paviljoens aan het eind van de zijbeuken (trappenhuizen) met schilddak, nok 13,3 / 12,8 m;
// de zuidelijke met afgeschuinde hoeken.
const pavN=roofed(rect(28,W,34,15.1),[[-.8,0,13.3+.8*31],[.8,0,13.3-.8*31],eave([31,15.1],[0,1],10.9,.8)]);
const pavSPoly=[[28,-W],[28,-15.7],[29.5,-17.2],[31.6,-17.2],[33.1,-15.7],[33.1,-W]];
const pavS=roofed(pavSPoly,[[-.85,0,12.8+.85*30.55],[.85,0,12.8-.85*30.55],eave([30.55,-17.2],[0,-1],10.6,.85),eave([33.1,-15.7],[1,-1],10.6,.85),eave([28,-15.7],[-1,-1],10.6,.85)]);
// Steunpijlers (lisenen) tussen de traveeën, op de zijbeukmuren en op de lichtbeuk boven het zijbeukdak.
const BAYS=[12.5,17.6,22.7,27.8];
const piers=[];
for(const s of [1,-1])for(const u of BAYS){
  piers.push(prism(rect(u-.45,s>0?AW-.1:-AW-.35,u+.45,s>0?AW+.35:-AW+.1),B,9.3));
  piers.push(prism(rect(u-.45,s>0?W-.1:-W-.4,u+.45,s>0?W+.4:-W+.1),11,18.6));
}
// Zuidbeuk: souterrain met terras (+4,2 m) en arcade van spitsbogen naar het lage zuidmaaiveld.
const terrace=prism(rect(-1.8,-20.8,32.8,-13.3),B,4.2);

// Front: twee vierkante torens (4,4 m) op de hoeken van het schip met belfort (twee galmgaten per
// zijde) en steil koperen tentdak, goot 25,5 m, top 35,5 m; daartussen de narthex met vier
// spitsbogen onder een lessenaarsdak met schilden (10,8 -> 8,0 m).
const FT=[35.2,8.95],FH=2.2;
const frontTowers=[1,-1].map(s=>union([prism(rect(FT[0]-FH,s*FT[1]-FH,FT[0]+FH,s*FT[1]+FH),B,25.5),hull([...sq(FT[0],s*FT[1],FH,25.49),[FT[0],s*FT[1],35.5]])]));
const narthex=roofed(rect(36.7,-7.9,40.3,7.9),[[-.8,0,10.8+.8*36.8],eave([38,7.9],[0,1],8.0,.8),eave([38,-7.9],[0,-1],8.0,.8)]);

// Toren in de hoek van koor en noordtransept: 7,4 m in het vierkant tot 45,2 m, een lijst op 45 graden
// en een vierzijdig tentdak met overstek tot 63,5 m (AHN 62,7 m op de hoogste 0,5 m-cel).
const TC=[-11.7,16.1],TH2=3.7;
const tower=union([prism(rect(TC[0]-TH2,TC[1]-TH2,TC[0]+TH2,TC[1]+TH2),B,45.2),hull([...sq(TC[0],TC[1],TH2,45.0),...sq(TC[0],TC[1],4.0,45.35)]),prism(rect(TC[0]-4,TC[1]-4,TC[0]+4,TC[1]+4),45.3,46.0),hull([...sq(TC[0],TC[1],4.0,45.99),[TC[0],TC[1],63.5]])]);

// Apsis: halfrond (straal 5,1 m) achter de koorgevel, goot 15,6 m, halve kegel tot 20,7 m.
const AC=-16.3,AR=5.1,AE=15.6;
const apsePts=[];
for(let k=0;k<=10;k++){const a=(90+18*k)*Math.PI/180;for(const z of [B,AE])apsePts.push([AC+AR*Math.cos(a),AR*Math.sin(a),z])}
for(const sv of [1,-1])for(const z of [B,AE])apsePts.push([-15.6,sv*AR,z]);
apsePts.push([AC,0,AE+AR*1.0],[-15.6,0,AE+AR*1.0]);
const apse=hull(apsePts);
// Kapellenvleugel ten zuiden van het koor: zadeldak met de nok dwars op de kerkas (u -11,6, 14,0 m,
// 50 graden), zuidgevel op v -20,9; lage aanbouw tussen apsis en vleugel (9,8 m).
const chapel=roofed(rect(-15.6,-20.9,-7.3,-W+.1),[[-1.2,0,14.0-1.2*11.6],[1.2,0,14.0+1.2*11.6]]);
const chapelLink=prism(rect(-18.3,-7.7,-15.5,-4.6),B,9.8);
// Portalen in de westelijke hoeken van de transeptarmen (plat, 9,0 m).
const porchS=prism(rect(-7.6,-20.9,-1.8,-TL+.1),B,9.0);
const porchN=prism(rect(-7.6,TL-.1,-2.2,19.7),B,9.0);
// Platte aanbouw tussen noordelijke koormuur en toren (12,7 m).
const choirAnnex=prism(rect(-15.7,W-.1,-7.3,12.5),B,12.7);
// Aanbouw ten noordwesten van het koor: asymmetrisch zadeldak met de nok langs u op v 15,8 (14,3 m),
// flauw naar het zuiden (31 graden), steil naar het noorden; sluit aan op de pastorie.
const annex=roofed([[-15.4,6.2],[-15.4,18.9],[-24.17,18.9],[-25.49,19.52],[-30.64,8.46],[-25.9,6.16]],[[0,.6,14.3-.6*15.8],[0,-1.4,14.3+1.4*15.8]]);
// Pastorie in een eigen stelsel (p, q), 25 graden rechtsom gedraaid: zadeldak met de nok langs p op
// q 3,1 (17,3 m, 50 graden), platte aanbouw (7,6 m) aan de zuidkant en een lage achterbouw (4,1 m).
const pastorie=union([
  roofed(rect(-6.3,-2.3,5.8,7.7),[[0,-1.2,17.3+1.2*3.1],[0,1.2,17.3-1.2*3.1]]),
  prism(rect(-6.4,-5.65,5.8,-2.2),B,7.6),
  prism(rect(-1.5,-10.0,5.8,-5.6),B,4.1),
]).rotate([0,0,-25]).translate([-34.0,14.99,0]);

// Steunberen op de hoeken van de transeptgevels, met afzaat op 45 graden.
const buttresses=[];
for(const sv of [1,-1])for(const su of [1,-1]){
  const u0=su*7.4,v0=sv*TL,p=[];
  for(const du of [0,-su*1.0])for(const [dv,z] of [[-sv*.2,B],[sv*.9,B],[sv*.9,13.0],[-sv*.2,14.1]])p.push([u0+du,v0+dv,z]);
  buttresses.push(hull(p));
}

let solid=union([vessel,transept,...aisles,pavN,pavS,...piers,terrace,...frontTowers,narthex,tower,apse,chapel,chapelLink,porchS,porchN,choirAnnex,annex,pastorie,...buttresses]);

const cuts=[];
for(const s of [1,-1]){
  // lichtbeuk: één spitsboogvenster per travee, ook boven de aanbouwen van het koor
  for(const u of [9.95,15.05,20.15,25.25,30.35])cuts.push(niche([u,s*W],[0,s],1.3,12.8,17.6,.35));
  for(const u of [-13.6,-9.6])cuts.push(niche([u,s*W],[0,s],1.3,13.4,17.8,.35));
  // zijbeuken: kleine vensters per travee
  for(const u of [9.95,15.05,20.15,25.25])cuts.push(niche([u,s*AW],[0,s],1.0,5.6,8.4,.35));
  // transeptgevels: twee hoge vensters en een venster in de top; vensters in de oostmuur
  for(const u of [-1.9,1.9])cuts.push(niche([u,s*TL],[0,s],1.6,7.5,17.5));
  cuts.push(niche([0,s*TL],[0,s],1.8,20.5,23.4,.35));
  cuts.push(niche([7.4,s*15.4],[1,0],1.2,11,17));
  // fronttorens: twee galmgaten per zijde
  for(const [nu,nv] of [[1,0],[-1,0],[0,1],[0,-1]])for(const o of [-1,1])
    cuts.push(niche([FT[0]+FH*nu-o*1.0*nv,s*FT[1]+FH*nv+o*1.0*nu],[nu,nv],.9,21.0,24.3,.35));
}
// frontgevel boven de narthex: twee hoge vensters en een nis in de top
for(const v of [-1.9,1.9])cuts.push(niche([36.8,v],[1,0],1.6,12.5,21.5));
cuts.push(niche([36.8,0],[1,0],1.0,23.6,26.0,.35));
// narthex: vier spitsbogen aan de pleinzijde (plein op +3,4 m)
for(const v of [-5.25,-1.75,1.75,5.25])cuts.push(niche([40.3,v],[1,0],2.3,3.7,7.2,.6));
// toren: drie galmgaten per zijde
for(const [nu,nv] of [[1,0],[-1,0],[0,1],[0,-1]])for(const o of [-1.5,0,1.5])
  cuts.push(niche([TC[0]+TH2*nu-o*nv,TC[1]+TH2*nv+o*nu],[nu,nv],1.0,38.5,44.0,.4));
// souterrain: arcade van spitsbogen in de zuidmuur van het terras en de kapellenvleugel
for(let k=0;k<11;k++)cuts.push(niche([1.2+2.95*k,-20.8],[0,-1],2.0,.3,3.4,.5));
for(const u of [-13.9,-11.6,-9.3])cuts.push(niche([u,-20.9],[0,-1],1.4,.3,2.9,.4));
// kapellenvleugel: vensters in de zuidgevel en de westmuur
for(const u of [-13.2,-10.0])cuts.push(niche([u,-20.9],[0,-1],1.0,4.8,8.4,.35));
for(const v of [-12.5,-16.0,-19.0])cuts.push(niche([-15.6,v],[-1,0],1.0,4.5,7.8,.35));
// apsis: drie vensters
for(const d of [180,145,215]){const a=d*Math.PI/180;cuts.push(niche([AC+AR*Math.cos(a)*.99,AR*Math.sin(a)*.99],[Math.cos(a),Math.sin(a)],1.1,7.5,13.2,.4))}
// portalen: deuren
cuts.push(niche([-4.7,-20.9],[0,-1],1.8,.3,4.2,.5),niche([-4.9,19.7],[0,1],1.8,3.8,7.0,.5));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Theresiakerk Maastricht',origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.3,
  groundSamplePoints:[[2,-21.6],[14,-21.6],[26,-21.6],[-4.7,-21.7],[-11.6,-21.7],[-22.2,0],[-19,-8.5],[16,14.4],[-4.9,20.4],[41.1,4],[41.1,-4],[-39.5,19.8]],
  replacesBuildings:['NL.IMBAG.Pand.0935100000013807'],
  description:'Driebeukige kerk van Kunrader steen (Van Groenendael, 1934) met tweetorenfront en narthex, transept, halfronde apsis, zware toren met tentdak naast het koor, souterrain-arcade aan de zuidkant, aanbouw en pastorie; oorsprong op de transeptnok op het lage zuidmaaiveld, +X langs de kerkas naar het front (noordoost).',
  realWorld:{groundNapM:61.65,plazaNapM:65.05,naveRidgeNapM:90.15,naveEavesNapM:80.55,aisleEavesNapM:71.25,frontTowerTopNapM:97.15,towerCornicheNapM:106.85,towerTopNapM:125.15,lengthM:56.1,widthTranseptM:34.5},
  sources:['https://nl.wikipedia.org/wiki/Sint-Theresiakerk_(Maastricht)','https://www.wikidata.org/wiki/Q16761552','https://www.openstreetmap.org/way/666536385','https://commons.wikimedia.org/wiki/Category:Sint-Theresiakerk_(Maastricht)','https://service.pdok.nl/lv/bag/wfs/v2_0','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000013807','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
