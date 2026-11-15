import {union,hull,prism,rect,circle,ring3,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Matthiaskerk Maastricht (Boschstraat 99, rijksmonument 26800): driebeukige basilicale kerk in Maasgotiek. West-
// toren uit de late 13e tot vroege 15e eeuw (drie geledingen, traptoren aan de zuidwestkant, vlak afgedekt met een
// achtkante leien voet, omgang, lantaarn en bekroning uit 1769), schip van zes traveeën uit de 14e-16e eeuw onder een steil
// zadeldak met lichtbeuk, zijbeuken onder lessenaarsdaken met steunberen, koor van twee traveeën iets hoger dan het schip
// met een driezijdige sluiting (vijf zijden van een achthoek met de rechte wanden), sacristie onder een lessenaarsdak aan
// de noordkant van het koor, een lage kapel aan de zuidkant van het koor en de Banneuxkapel (1953) aan de noordkant van de
// toren.
// Stelsel: u langs de nok van schip en koor van de toren naar het koor (azimut 88° vanaf het noorden, ofwel 2,0° ten
// opzichte van de RD-x-as; nokrichting in het AHN-DSM over 28 m), v haaks naar het noorden; (0, 0) op RD 176375,0 /
// 318142,6 onder de nok van het schip. z boven NAP +47,25 (AHN-DTM voor de westgevel aan de Boschstraat; rond de rest van
// de kerk ligt het maaiveld op +47,6 tot +47,9).
const slug='sint-matthiaskerk-maastricht',G=47.25,B=-.3,O=[176375.0,318142.6],TH=2.0*Math.PI/180;
const axis=[+Math.cos(TH).toFixed(6),+Math.sin(TH).toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=45,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op hoogte E op de muurlijn door p (uitwendige normaal n) begint en met k per meter naar binnen stijgt.
const pl=(p,n,E,k)=>{const l=Math.hypot(...n),m=[n[0]/l,n[1]/l];return [-k*m[0],-k*m[1],E+k*(p[0]*m[0]+p[1]*m[1])]};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);
const unit=([x,y])=>{const l=Math.hypot(x,y);return [x/l,y/l]};
// Kroonlijst langs de muur p0→p1 met uitwendige normaal n: bovenkant E+0,1, uitkraging o op een kraag van 45°.
const cor=(p0,p1,n,E,o=.3)=>{const pts=[];for(const e of [p0,p1]){const P=(d,z)=>[e[0]+n[0]*d,e[1]+n[1]*d,z];
  pts.push(P(-.05,E-o-.2),P(0,E-o-.15),P(o,E-.1),P(o,E+.1),P(-.05,E+.1))}return hull(pts)};
// Lijstband om een rechthoekige schacht: bovenkant z+0,05, uitkraging o op een kraag van 45°.
const band=(r,z,o=.3)=>hull([...at(grow(r,-.05),z-o-.2),...at(grow(r,o),z-.1),...at(grow(r,o),z+.05),...at(grow(r,-.05),z+.05)]);
// Steunbeer op de muur door c met uitwendige richting d: breedte w, lengte L voor de muur, van z0 tot een afzaat die van zW
// aan de muur naar zO aan de voorkant zakt.
const pier=(c,d,w,L,z0,zW,zO)=>{const [dx,dy]=unit(d),t=[-dy,dx],pts=[];
  for(const s of [-w/2,w/2])for(const [l,z1] of [[-.15,zW],[L,zO]])for(const z of [z0,z1])pts.push([c[0]+t[0]*s+dx*l,c[1]+t[1]*s+dy*l,z]);return hull(pts)};
const S=[0,-1],N=[0,1],W=[-1,0],E=[1,0];

// ---------- Schip ----------
// Muren op v ±5,2 (AHN-DSM: goot op v ±5,0..5,5), van de toren (u -13,6) tot het koor (u 12,4). Goten op NAP +63,9, nok op
// +70,9 (AHN-DSM, nok over 28 m tussen +70,92 en +71,01), dus hellingen van 1,35 per meter (53,4°; 3D BAG 56,7-56,9°; de
// zuidhelling is leien en een gat in het DSM, de noordhelling meet 1,35-1,4).
const NW=5.2,EV=nap(63.9),KN=(70.9-63.9)/NW,U0=-13.6,UC=12.4;
const nave=roofed(rect(U0-.5,-NW,UC+.2,NW),[pl([0,-NW],S,EV,KN),pl([0,NW],N,EV,KN)]);

// ---------- Koor ----------
// Twee traveeën (u 12,4 .. 23,8) met dezelfde breedte en goothoogte als het schip maar een nok op +72,1 (AHN-DSM +72,03 ..
// +72,12), dus 1,58 per meter (57,6°), en een driezijdige sluiting tot u 27,0 (BAG: oostzijde 3,0 m, schuine zijden van
// 4,9 m) met een schilddak van dezelfde helling (AHN-DSM: de nok zakt vanaf u 22,5 naar +64,2 op de sluiting).
const KC=(72.1-63.9)/NW,AP=[[23.8,-NW],[27.0,-1.5],[27.0,1.5],[23.8,NW]];
const nD=unit([AP[1][1]-AP[0][1],-(AP[1][0]-AP[0][0])]),nDn=[nD[0],-nD[1]];
const choir=roofed([[UC,-NW],...AP,[UC,NW]],[pl([0,-NW],S,EV,KC),pl([0,NW],N,EV,KC),pl(AP[1],E,EV,KC),pl(AP[0],nD,EV,KC),pl(AP[3],nDn,EV,KC)]);

// ---------- Zijbeuken ----------
// Noordbeuk tot de muur op v 11,15 en zuidbeuk tot v -10,95 (BAG), beide van de westgevel (u -22,2; de zuidbeuk met een
// schuine westgevel) tot het koor. Lessenaarsdaken van 0,52 per meter (27,4°; AHN-DSM 0,5-0,55, 3D BAG 28,7-29,5°) van de
// goot op +57,15 tot +60,2 tegen de lichtbeuk. De zuidbeuk eindigt op u 13,9 bij de kapel naast het koor.
const AN=11.15,AS=-10.95,AE=nap(57.15),KA=.517;
const aisleN=roofed(rect(-22.2,4.3,UC,AN),[pl([0,AN],N,AE,KA)]);
const aisleS=roofed([[-22.2,-NW+.3],[-22.2,-7.48],[-21.74,AS],[13.9,AS],[13.9,-NW+.3]],[pl([0,AS],S,AE,KA)]);
const aisleCor=[cor([-22.2,AN],[UC,AN],N,AE-.1,.25),cor([-21.6,AS],[13.9,AS],S,AE-.1,.25)];
// Steunberen op de traveegrenzen (BAG-insnoeringen en AHN-DSM: afzaten op +55,6 op v -12,2 en 12,4), 0,9 m breed en 1,2 m
// voor de muur; aan de noordkant ook naast de toren (u -18,2 en -13,5).
const BAYS=[-9.15,-4.85,-.55,3.75,8.05];
const aisleButt=[...[...BAYS,13.3].map(u=>pier([u,AS],S,.9,1.2,B,nap(56.9),nap(55.6))),
  ...[-18.2,-13.5,...BAYS,12.4].map(u=>pier([u,AN],N,.9,1.2,B,nap(56.9),nap(55.6)))];
// Lichtbeuk: lisenen met pinakelkapjes op de traveegrenzen (foto's van het zuidoosten: rode spitsjes boven de goot).
const clerestory=[];for(const u of BAYS)for(const s of [-1,1]){const r=s<0?rect(u-.45,-NW-.6,u+.45,-NW+.1):rect(u-.45,NW-.1,u+.45,NW+.6);
  clerestory.push(prism(r,nap(58),EV),hull([...at(r,EV-.05),[u,s*(NW+.25),EV+1.3]]))}
const naveCor=[cor([U0,-NW],[UC,-NW],S,EV-.1),cor([U0,NW],[UC,NW],N,EV-.1),cor([UC,-NW],[23.8,-NW],S,EV-.1),cor([UC,NW],[23.8,NW],N,EV-.1),
  cor(AP[0],AP[1],nD,EV-.1),cor(AP[1],AP[2],E,EV-.1),cor(AP[2],AP[3],nDn,EV-.1)];

// ---------- Sacristie en zuidkapel naast het koor ----------
// Sacristie aan de noordkant van het koor (u 12,4 .. 20,56, BAG) onder een lessenaarsdak van +62,7 tegen het koor naar +57,2
// op v 11,1 (AHN-DSM, 0,93 per meter; 3D BAG 47,7°).
const sacristy=roofed(rect(UC,NW-.3,20.56,11.1),[pl([0,11.1],N,nap(57.2),.93)]);
// Kapel aan de zuidkant van het koor (u 13,9 .. 20,45, muur op v -10,45, BAG) onder een lessenaarsdak van +57,3 tegen het
// koor naar +54,4 (AHN-DSM, 0,55 per meter), met een kroonlijst en twee spitsboogvensters (foto van het zuidoosten).
const chapelS=roofed(rect(13.9,-10.45,20.45,-NW+.3),[pl([0,-10.45],S,nap(54.4),.55)]);
const chapelCor=cor([13.9,-10.45],[20.45,-10.45],S,nap(54.3),.25);
// Steunberen van het koor boven de kapel (AHN-DSM: toppen +62,1 .. +62,5 op v -6,0 .. -6,5) en op de hoeken van de sluiting
// (AHN-DSM +61,5 .. +62,3, 1,3-1,5 m voor de muur), plus een steunbeer van de kapel.
const choirButt=[...[13.2,16.8,20.45].map(u=>pier([u,-NW],S,1.0,1.5,B,nap(63.4),nap(61.6))),
  pier(AP[0],[nD[0]+0,nD[1]-1],1.0,1.4,B,nap(63.4),nap(61.6)),pier(AP[3],[nDn[0],nDn[1]+1],1.0,1.4,B,nap(63.4),nap(61.6)),
  pier(AP[1],[nD[0]+1,nD[1]],1.0,1.4,B,nap(63.4),nap(61.6)),pier(AP[2],[nDn[0]+1,nDn[1]],1.0,1.4,B,nap(63.4),nap(61.6)),
  pier([16.75,-10.45],S,.9,.9,B,nap(54.6),nap(53.5))];

// ---------- Toren ----------
// Vierkante schacht u -22,75 .. -13,6, v -5,0 .. 4,4 (BAG-westgevel en AHN-DSM, 9,2 × 9,4 m; Wikipedia 9 × 9,7 m), met een
// kroonlijst op +74,3 (AHN-DSM +74,1 .. +74,4 langs de randen). Brede hoeksteunberen aan de westgevel die 0,55 m voor de
// muur staan (BAG: u -23,3 voor v 2,25 .. 5,9 en -4,8 .. -2,05) en tot onder de kroonlijst lopen, met het portaal en het
// westvenster ertussen.
const TR=[-22.75,-5.0,-13.6,4.4],TT=nap(74.3);
const tower=prism(rect(...TR),B,TT);
const towerButt=[prism(rect(-23.3,2.25,-22.7,4.4),B,TT-.6),prism(rect(-23.3,-4.8,-22.7,-2.05),B,TT-.6),prism(rect(-23.3,4.3,-22.2,5.9),B,nap(59.5))];
const towerCor=band(TR,TT,.35);
// Traptoren op de zuidwesthoek (BAG-contour, AHN-DSM tot +75,0 .. +75,5), vlak afgedekt met een lage kap.
const STAIR=[[-23.9,-4.8],[-23.9,-6.6],[-22.8,-7.4],[-21.3,-7.5],[-20.4,-6.9],[-20.4,-4.9]];
const stair=union([prism(STAIR,B,nap(74.9)),hull([...at(STAIR,nap(74.85)),[-22.15,-6.1,nap(75.6)]])]);
// Bekroning uit 1769 (foto's van het westen en het zuidoosten, AHN-DSM omhullende rond u -18,9, v 0,15): achtkante leien voet
// van apothema 3,4 m op de toren naar 2,05 m op +78,0, een omgang met borstwering tot +78,9, een achtkante lantaarn tot
// +81,7, een klokvormige kap tot +83,9 en een naald met bol en kruis tot +85,6 (AHN-DSM-top +85,58).
const C=[-18.7,0],oct=(r,z)=>ring3(circle(C,r/Math.cos(Math.PI/8),8,Math.PI/8),z);
const crown=union([hull([...oct(3.4,TT-.05),...oct(2.05,nap(78.0))]),hull([...oct(2.2,nap(77.95)),...oct(2.2,nap(78.9))]),
  hull([...oct(1.55,nap(78.85)),...oct(1.55,nap(81.7))]),hull([...oct(1.75,nap(81.65)),...oct(1.75,nap(81.9)),...oct(1.45,nap(82.6)),...oct(.9,nap(83.4)),...oct(.45,nap(83.9))]),
  hull([...oct(.45,nap(83.85)),...oct(.45,nap(84.3)),[C[0],C[1],nap(85.6)]])]);

// ---------- Banneuxkapel en lage aanbouw aan de noordkant ----------
// Kapel uit 1953 tussen de noordbeuk en het buurpand (u -22,2 .. -11,3, v 11,15 .. 14,5; buiten het BAG-pand van de kerk) met
// een plat dak op +52,3 (AHN-DSM +51,9 .. +52,5) en een kroonlijst op consoles boven de rondboogingang in de westgevel
// (foto's van het westen). Lage aanbouw ten noorden van de noordbeuk (u 1,6 .. 12,6, AHN-DSM +50,5).
const banneux=union([prism(rect(-22.2,AN-.2,-11.3,14.5),B,nap(52.3)),cor([-22.2,AN],[-22.2,14.5],W,nap(52.2),.3)]);
const lowN=prism(rect(1.6,AN-.2,12.6,14.5),B,nap(50.5));

let solid=union([nave,choir,aisleN,aisleS,...aisleCor,...aisleButt,...clerestory,...naveCor,sacristy,chapelS,chapelCor,...choirButt,
  tower,...towerButt,towerCor,stair,crown,banneux,lowN]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1; spitsboog (top van 60°), rondboog of recht, met een
// plafond dat onder 45° de muur in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.35,out=.1,arch='pointed'}={})=>{const [nx,ny]=unit(n),t=[-ny,nx],r=w/2,pts=[];
  const prof=arch==='round'?[[-r,z0,0],[r,z0,0],...Array.from({length:9},(_,k)=>{const a=Math.PI*k/8;return [r*Math.cos(a),z1-r+r*Math.sin(a),1]})]
    :arch==='pointed'?[[-r,z0,0],[r,z0,0],[r,z1-r*1.6,1],[r*.6,z1-r*.6,1],[0,z1,1],[-r*.6,z1-r*.6,1],[-r,z1-r*1.6,1]]
    :[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-nx*dd,c[1]+t[1]*s-ny*dd,up?z+dz:z]);return hull(pts)};
const cuts=[];
// Zijbeuken: in elke travee een hoog spitsboogvenster (foto's van het noorden en zuidoosten); aan de noordkant boven de
// Banneuxkapel en de lage aanbouw.
const WIN=[-11.3,-7.0,-2.7,1.6,5.9,10.2];
for(const u of WIN)cuts.push(opening([u,AS],S,2.2,nap(49.6),nap(55.9)));
for(const u of WIN){const z0=u<-11?nap(52.8):u>1?nap(51.0):nap(49.6);cuts.push(opening([u,AN],N,2.2,z0,nap(55.9)))}
// Lichtbeuk: een spitsboogvenster per travee (foto van het zuidoosten).
for(const u of [-11.3,-7.0,-2.7,1.6,5.9,10.2])for(const s of [-1,1])cuts.push(opening([u,s*NW],[0,s],1.3,nap(60.7),nap(63.3),{depth:.3}));
// Koor: twee hoge vensters boven de zuidkapel en drie in de sluiting (foto's van het zuidoosten en noordoosten).
for(const u of [15.0,18.65])cuts.push(opening([u,-NW],S,2.0,nap(57.9),nap(63.2),{depth:.35}));
cuts.push(opening([27.0,0],E,1.8,nap(56.8),nap(63.2)));
cuts.push(opening([(AP[0][0]+AP[1][0])/2,(AP[0][1]+AP[1][1])/2],nD,2.0,nap(51.5),nap(63.2)));
cuts.push(opening([(AP[2][0]+AP[3][0])/2,(AP[2][1]+AP[3][1])/2],nDn,2.0,nap(52.0),nap(63.2)));
// Zuidkapel: twee spitsboogvensters.
for(const u of [15.0,18.65])cuts.push(opening([u,-10.45],S,1.9,nap(49.3),nap(53.7)));
// Westgevel van de toren: spitsboogportaal in de nis tussen de steunberen, daarboven het westvenster met de Calvariegroep,
// twee blinde spitsbogen in de middengeleding en twee hoge galmgaten bovenin (foto's van het westen); galmgaten ook op de
// noord- en zuidzijde.
cuts.push(opening([-22.75,.1],W,2.6,nap(47.3),nap(52.7),{depth:.6}));
cuts.push(opening([-22.75,.1],W,2.4,nap(54.0),nap(60.6),{depth:.4}));
for(const s of [-1,1]){cuts.push(opening([-22.75,.1+s*1.25],W,1.6,nap(61.6),nap(65.6),{depth:.3}));
  cuts.push(opening([-22.75,.1+s*1.25],W,1.6,nap(66.4),nap(72.6),{depth:.4}))}
for(const u of [-19.95,-17.45])cuts.push(opening([u,TR[3]],N,1.6,nap(66.4),nap(72.6),{depth:.4}));
for(const u of [-19.45,-17.05])cuts.push(opening([u,TR[1]],S,1.5,nap(66.4),nap(72.6),{depth:.4}));
// Zijbeuken aan de westkant: spitsboogvenster en deur in de zuidbeuk, venster in de noordbeuk (foto's van het westen).
const nSW=unit([AS+7.48,-(-21.74+22.2)]);
cuts.push(opening([-21.97,-9.2],nSW,1.8,nap(50.6),nap(55.6)));
cuts.push(opening([-21.97,-9.2],nSW,1.5,nap(47.3),nap(50.0),{arch:'round',depth:.4}));
cuts.push(opening([-22.2,8.6],W,1.8,nap(50.6),nap(55.6)));
// Banneuxkapel: rondboogingang in de westgevel.
cuts.push(opening([-22.2,12.8],W,1.8,nap(47.3),nap(50.9),{arch:'round',depth:.4}));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,5 tot 1,2 m buiten de westgevel aan de Boschstraat (AHN-DTM +47,2 .. +47,3), langs de zuidbeuk, de
// zuidkapel en de sluiting (+47,6 .. +47,8) en langs de noordbeuk en de sacristie (+47,7 .. +47,9); de westgevel bepaalt de voet.
const gp=[[-24.3,-2],[-24.3,3],[-22.9,-9.5],[-7.0,-11.8],[1.5,-11.8],[10.0,-11.8],[17.5,-11.2],[22.5,-6.6],[-6.0,11.9],[-1.0,11.9],[16.0,11.9]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Matthiaskerk Maastricht',origin:O,xAxis:axis,groundOffsetMetres:-.2,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0935100000019134'],description:'Driebeukige basilicale kerk in Maasgotiek (toren eind 13e-15e eeuw, schip 14e-16e eeuw, koor 15e eeuw) met westtoren met hoeksteunberen, traptoren en achtkante bekroning met lantaarn (1769), steil zadeldak met lichtbeuk, zijbeuken onder lessenaarsdaken met steunberen, iets hoger koor met driezijdige sluiting, sacristie en zuidkapel naast het koor en de Banneuxkapel aan de noordkant; oorsprong onder de nok van het schip, X-as langs de nok van de toren naar het koor.',realWorld:{groundNapM:G,groundAroundNapM:[47.6,47.9],naveM:[26.0,10.4],naveEaveNapM:63.9,naveRidgeNapM:70.9,naveRoofSlopeDeg:53.4,bayM:4.3,aisleEaveNapM:57.15,aisleRoofSlopeDeg:27.4,choirRidgeNapM:72.1,choirRoofSlopeDeg:57.6,choirEndU:27.0,towerM:[9.15,9.4],towerCorniceNapM:74.3,stairTurretTopNapM:75.6,crownGalleryNapM:78.9,lanternTopNapM:81.7,crownTopNapM:85.6,sacristyRoofNapM:[57.2,62.7],southChapelRoofNapM:[54.4,57.3],banneuxChapelRoofNapM:52.3,built:'toren eind 13e-15e eeuw, schip 14e-16e eeuw, koor 15e eeuw, bekroning 1769, Banneuxkapel 1953'},sources:['https://nl.wikipedia.org/wiki/Sint-Matthiaskerk_(Maastricht)','https://monumentenregister.cultureelerfgoed.nl/monumenten/26800','https://commons.wikimedia.org/wiki/Category:Sint-Matthiaskerk_(Maastricht)','https://www.openstreetmap.org/way/276240092','https://www.wikidata.org/wiki/Q2655732','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000019134','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
