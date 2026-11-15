import {union,hull,prism,rect,circle,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Protestantse Kerk Beek (Raadhuisstraat 28, Beek, Limburg): bakstenen zaalkerkje van drie traveeën met een driezijdige
// sluiting, in 1837 voltooid, rijksmonument 8757. Leien zadeldak dat boven de sluiting in drie schilden afloopt; boven de
// voorgevel (zuidwest, aan de straat) een dakruiter met een vierkante leien voet, een achtkante open klokkenverdieping, een
// uitgebogen kroonlijst en een slanke achtkante spits met een klokvormige voet. Pilasters op de hoeken en tussen de
// traveeën, rondboogvensters in de langsgevels en de schuine zijden van de sluiting, in de voorgevel twee lisenen, een deur
// in een natuurstenen omlijsting met een afdakje, een gevelband op goothoogte en een blinde boog in de top.
// Stelsel: u langs de nok naar de sluiting (noordoost, 37,51° vanaf oost; BAG-langsgevels 37,71° en 37,32°), v haaks naar het
// noordwesten; (0, 0) op RD 183688,745 / 327793,718, midden tussen de langsgevels. z boven NAP +79,9 (AHN-DTM rond de kerk
// 79,7 aan de zuidoostkant tot 80,8 achter de sluiting).
const slug='protestantse-kerk-beek',B=-.45,G=79.9,O=[183688.745,327793.718],ANG=37.514*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const oct=(c,rin,z)=>circle(c,rin/Math.cos(Math.PI/8),8,Math.PI/8).map(([x,y])=>[x,y,z]);
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
// Convexe veelhoek met alle zijden evenwijdig naar buiten verschoven (verstekhoeken).
const grow=(poly,d)=>{const n=poly.length,L=poly.map((p,i)=>{const q=poly[(i+1)%n],l=Math.hypot(q[0]-p[0],q[1]-p[1]),nx=(q[1]-p[1])/l,ny=-(q[0]-p[0])/l;return [p[0]+nx*d,p[1]+ny*d,q[0]-p[0],q[1]-p[1]]});
  return L.map((a,i)=>{const b=L[(i+n-1)%n],det=b[2]*a[3]-b[3]*a[2],t=((a[0]-b[0])*a[3]-(a[1]-b[1])*a[2])/det;return [b[0]+b[2]*t,b[1]+b[3]*t]})};

// Plattegrond (BAG 0888100000008112, symmetrisch gemaakt): zaal u -9,48 .. 3,46, v -4,6 .. 4,6; driezijdige sluiting tot
// u 6,02 met een kopse zijde van v -2,35 .. 2,35 (BAG -2,42 .. 2,28). Met de klok mee vanaf de voorgevel (kloksgewijs in u/v
// is tegen de klok in RD; prism() maakt de oriëntatie zelf goed).
const UF=-9.48,UC=3.46,UE=6.02,W=4.6,WE=2.35;
const plan=[[UF,-W],[UC,-W],[UE,-WE],[UE,WE],[UC,W],[UF,W]];
// Dak (3D BAG LoD2.2 en AHN): nok op NAP +90,05 (3D BAG 90,06, AHN 89,9..90,0) midden boven de zaal, zijvlakken onder 43,5°
// (3D BAG 43,3 en 43,7°), goot daardoor op NAP +85,68 (3D BAG 85,62..85,64). Boven de sluiting drie schilden die op dezelfde
// goot beginnen: het kopse vlak onder 54,2° en de schuine vlakken onder 49° (3D BAG 48,4 en 49,6°).
const R=nap(90.05),K=Math.tan(43.5*Math.PI/180),E=R-K*W,KE=Math.tan(54.2*Math.PI/180),KD=Math.tan(49*Math.PI/180);
const diag=s=>{const [p,q]=s>0?[[UE,WE],[UC,W]]:[[UC,-W],[UE,-WE]],l=Math.hypot(q[0]-p[0],q[1]-p[1]),nx=(q[1]-p[1])/l,ny=-(q[0]-p[0])/l,d=nx*p[0]+ny*p[1];return [-KD*nx,-KD*ny,E+KD*d]};
const hall=roofed(plan,[[0,K,R],[0,-K,R],[-KE,0,E+KE*UE],diag(1),diag(-1)]);
// Goot rondom langs de zijgevels en de sluiting (foto's: donkere bakgoot op klossen): bovenkant 0,1 m boven de goothoogte,
// 0,3 m buiten de muur, onderkant onder 45° terug naar de muur; stopt aan de voorgevel.
const GT=E+.1,gutter=hull([...at(plan,GT-.45),...at(grow(plan,.3),GT-.12),...at(grow(plan,.3),GT)]).trimByPlane([1,0,0],UF);
// Gevelband op goothoogte over de voorgevel (foto: uitgemetselde laag onder de top): 0,25 m voor de gevel, 0,4 m hoog met een
// onderkant onder 45°.
const band=hull([[UF,-W-.25,E-.45],[UF,W+.25,E-.45],[UF-.25,-W-.25,E-.2],[UF-.25,W+.25,E-.2],[UF-.25,-W-.25,E+.05],[UF-.25,W+.25,E+.05],[UF,-W-.25,E+.05],[UF,W+.25,E+.05]]);
// Pilasters (register: pilasterachtige gevelgeleding; foto's): 0,9 m breed, 0,2 m uit de muur, tot in de goot of de
// gevelband. Hoekpilasters voor om de hoek heen, op de zijgevels tussen de drie traveeën van 4,31 m en bij de sluiting, op de
// voorgevel twee lisenen op 1,6 m uit het midden (foto: op een derde en twee derde van de gevel).
const PT=E-.1,P=.2,BAY=(UC-UF)/3;
const pilasters=[
  ...[1,-1].map(s=>prism(rect(UF-P,s>0?W-.9:-W-P,UF+.9,s>0?W+P:-W+.9),B,PT)),
  ...[1,-1].flatMap(s=>[1,2].map(k=>prism(rect(UF+k*BAY-.45,s>0?W-.05:-W-P,UF+k*BAY+.45,s>0?W+P:-W+.05),B,PT))),
  ...[1,-1].map(s=>prism(rect(UC-.9,s>0?W-.05:-W-P,UC,s>0?W+P:-W+.05),B,PT)),
  ...[1.6,-1.6].map(v=>prism(rect(UF-P,v-.45,UF+.05,v+.45),B,PT)),
];
// Ingang midden in de voorgevel: natuurstenen omlijsting van 2,1 m breed en 0,15 m dik tot 2,45 m boven het maaiveld, met een
// afdakje van 2,2 m breed en 0,4 m diep (foto's) waarvan de onderkant onder 45° naar de gevel loopt en de bovenkant afschuint.
const frame=prism(rect(UF-.15,-1.05,UF+.05,1.05),B,2.45);
const hood=hull([[UF,-1.1,2.4],[UF,1.1,2.4],[UF-.4,-1.1,2.8],[UF-.4,1.1,2.8],[UF-.4,-1.1,2.95],[UF-.4,1.1,2.95],[UF,-1.1,3.25],[UF,1.1,3.25]]);

// Dakruiter boven de voorgevel (AHN: hart op u -7,9, v 0; klokkenverdieping NAP +91,0..92,0, spits tot +96,8; foto's van
// voren en opzij, schaal op de gevelbreedte): vierkante leien voet van 1,6 m uit het dak tot NAP +90,6, achtkante
// klokkenverdieping van 1,7 m tot +91,85, kroonlijst die onder 45° uitbuigt tot 2,1 m (+92,05) en tot +92,2 doorloopt, en een
// achtkante leien spits met een klokvormige voet die van 2,1 m naar 1,4 m insnoert en daarna recht tot NAP +96,8 loopt (bol
// en kruis met haan op het DSM-maximum samengenomen; los kleiner dan 0,9 m).
const TC=[-7.9,0];
const base=prism(rect(TC[0]-.8,-.8,TC[0]+.8,.8),R-1.5,nap(90.65));
const belfry=hull([...oct(TC,.85,nap(90.6)),...oct(TC,.85,nap(91.85))]);
const cornice=hull([...oct(TC,.85,nap(91.8)),...oct(TC,1.05,nap(92.0)),...oct(TC,1.05,nap(92.2))]);
const SP=[[1.05,92.15],[.92,92.35],[.8,92.6],[.7,92.95],[.03,96.8]];
const spire=union(SP.slice(1).map(([r,z],k)=>hull([...oct(TC,SP[k][0],nap(SP[k][1])),...oct(TC,r,nap(z))])));

let solid=union([hall,gutter,band,...pilasters,frame,hood,base,belfry,cornice,spire]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het maaiveld; boog met een punt onder 45° (of
// recht met arch:false) en een plafond dat onder 45° de muur in loopt, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch=true}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=arch?[[-r,z0,0],[r,z0,0],[r,z1-r,1],[0,z1,1],[-r,z1-r,1]]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const cuts=[];
// Langsgevels: per travee een rondboogvenster van 1,3 m, 0,9 tot 4,1 m boven het maaiveld (foto's; schaal op de goothoogte).
for(let k=0;k<3;k++){const u=UF+BAY*(k+.5);cuts.push(opening([u,W],[0,1],1.3,.9,4.1),opening([u,-W],[0,-1],1.3,.9,4.1))}
// Sluiting: in elke schuine zijde een smaller rondboogvenster van 1,0 m (interieurfoto naar het oosten); de kopse zijde is
// dicht (preekstoel).
const DL=Math.hypot(UE-UC,W-WE);for(const s of [1,-1])cuts.push(opening([(UC+UE)/2,s*(W+WE)/2],[(W-WE)/DL,s*(UE-UC)/DL],1.0,.9,4.1));
// Voorgevel: deur van 1,4 m tot 2,25 m in de omlijsting, blinde boog van 2,4 m in de top boven de gevelband.
cuts.push(opening([UF-.15,0],[-1,0],1.4,.0,2.25,{arch:false,depth:.35}),opening([UF,0],[-1,0],2.4,E+.45,E+1.75,{depth:.25}));
// Klokkenverdieping: een galmgat van 0,4 m in elke zijde van het achtkant, NAP +90,85 .. +91,6.
for(let k=0;k<8;k++){const a=k*Math.PI/4,n=[Math.cos(a),Math.sin(a)];cuts.push(opening([TC[0]+.85*n[0],TC[1]+.85*n[1]],n,.4,nap(90.85),nap(91.6),{depth:.2}))}
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,8 m buiten beide langsgevels, voor de voorgevel naast de ingang en rond de sluiting (AHN-DTM 79,9..80,8).
const gp=[[-8,5.4],[-3,5.4],[2,5.4],[-8,-5.4],[-3,-5.4],[2,-5.4],[-10.3,-3],[-10.3,3],[6.8,0],[5.4,3.9],[5.4,-3.9]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Protestantse Kerk Beek',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0888100000008112'],description:'Bakstenen zaalkerkje uit 1837 van drie traveeën met een driezijdige sluiting onder een leien zadeldak met schilden, pilasters en rondboogvensters, een voorgevel met lisenen, gevelband, blinde boog en ingang met afdakje, en een dakruiter met vierkante voet, achtkante klokkenverdieping en slanke spits; oorsprong midden tussen de langsgevels, X-as langs de nok naar de sluiting (noordoost).',realWorld:{groundNapM:G,ridgeNapM:90.05,eaveNapM:+(E+G).toFixed(2),roofSlopeDeg:43.5,apseHipSlopesDeg:[54.2,49],hallM:[15.5,9.2],belfryNapM:[90.6,91.85],spireTopNapM:96.8,built:1837},sources:['https://nl.wikipedia.org/wiki/Protestantse_Kerk_(Beek)','https://monumentenregister.cultureelerfgoed.nl/monumenten/8757','https://commons.wikimedia.org/wiki/File:Beek_(Limburg)-Hervormde_Kerk_(1).JPG','https://commons.wikimedia.org/wiki/File:Beek_(Limburg)-Hervormde_Kerk_(2).JPG','https://commons.wikimedia.org/wiki/File:Exterieur_-_Beek_-_20028962_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_OVERZICHT,_VOORGEVEL,_RECHTER_ZIJGEVEL_-_Beek_-_20284233_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Interieur_naar_het_oosten_-_Beek_-_20028965_-_RCE.jpg','https://www.openstreetmap.org/way/275339358','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0888100000008112','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
