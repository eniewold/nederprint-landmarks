import {union,hull,prism,rect,circle,ring3,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Nieuwe Sint-Salviuskerk Limbricht (Burgemeester Connenplein 2, Sittard-Geleen): neoromaanse driebeukige basiliek uit 1922-1923
// van Jos. Cuypers en Pierre Cuypers jr., in Nivelsteiner zandsteen. Vierkante toren met tentdak rechts van de voorgevel, een
// lage voorbouw met lessenaarsdaken en een steil ingangsportaal voor de westgevel, links daarvan een achtzijdige doopkapel onder
// een spits dak, zijbeuken met per travee een dwars zadeldak (een rij topgevels aan beide kanten), een schip met lichtbeuk onder
// een zadeldak, op de oostgevel een stenen klokkentorentje en een schoorsteen, een negenzijdige apsis en aan beide kanten van de
// apsis een sacristie met plat dak.
// Stelsel: u langs de nok van het schip van de toren naar de apsis (azimut 135,5° vanaf het noorden, ofwel -44,5° ten opzichte
// van de RD-x-as; 3D BAG-dakvlakken van het schip en de BAG-gevels), v haaks naar het noordoosten; (0, 0) op RD 186711,6 /
// 335976,63 onder de nok van het schip. z boven NAP +44,5 (AHN-DTM rond de kerk: +44,3 tot +44,7).
const slug='nieuwe-sint-salviuskerk-limbricht',G=44.5,B=-.3,O=[186711.6,335976.63],TH=-44.5*Math.PI/180;
const axis=[+Math.cos(TH).toFixed(6),+Math.sin(TH).toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op hoogte E op de muurlijn door p (uitwendige normaal n) begint en met k per meter naar binnen stijgt.
const pl=(p,n,E,k)=>{const l=Math.hypot(...n),m=[n[0]/l,n[1]/l];return [-k*m[0],-k*m[1],E+k*(p[0]*m[0]+p[1]*m[1])]};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);
// Kroonlijst langs de muur p0→p1 met uitwendige normaal n: bovenkant E+0,1, uitkraging o op een kraag van 45°.
const cor=(p0,p1,n,E,o=.25)=>{const pts=[];for(const e of [p0,p1]){const P=(d,z)=>[e[0]+n[0]*d,e[1]+n[1]*d,z];
  pts.push(P(-.05,E-o-.2),P(0,E-o-.15),P(o,E-.1),P(o,E+.1),P(-.05,E+.1))}return hull(pts)};
// Lijstband om een rechthoekige schacht: bovenkant z+0,05, uitkraging o op een kraag van 45°.
const band=(r,z,o=.25)=>hull([...at(grow(r,-.05),z-o-.2),...at(grow(r,o),z-.1),...at(grow(r,o),z+.05),...at(grow(r,-.05),z+.05)]);
const ringBand=(c,r,z,o=.2,n=24,ph=0)=>hull([...ring3(circle(c,r-.05,n,ph),z-o-.2),...ring3(circle(c,r+o,n,ph),z-.1),...ring3(circle(c,r+o,n,ph),z+.05),...ring3(circle(c,r-.05,n,ph),z+.05)]);
const S=[0,-1],N=[0,1],W=[-1,0],E=[1,0];

// ---------- Schip ----------
// Lichtbeukmuren v ±5,85 (AHN-DSM: dakrand op ±6,1), westgevel u -18,2, oostgevel u 21,65; zadeldak van 50,6° met de nok op
// NAP +62,96 (3D BAG en AHN-DSM), dus goten op +55,82 tegen de muur.
const NV=5.85,NW0=-18.2,NE1=21.65,NR=nap(62.96),NK=1.22,NE_=NR-NK*NV;
const nave=roofed(rect(NW0,-NV,NE1,NV),[pl([0,NV],N,NE_,NK),pl([0,-NV],S,NE_,NK)]);

// ---------- Zijbeuken ----------
// Buitenmuren v 10,65 (noordoost) en -10,87 (zuidwest) uit de BAG, steunberen van 0,75 m breed en 0,43 m diep op de
// traveegrenzen. Per travee een dwars zadeldak met de nok haaks op het schip: goten NAP +50,6 boven de steunberen, nokken +52,75
// (AHN-DSM, 3D BAG: 34°). De eerste travee aan de zuidwestkant heeft een lessenaarsdak dat tegen de toren oploopt (3D BAG, AHN).
const AV=10.65,SV=-10.87,AE=nap(50.6),AR=nap(52.75),BAYS=[-18.05,-11.5,-5.25,1.0,7.25,13.5,20.0];
const aisleWall=[prism(rect(-18.05,NV-.1,20.0,AV),B,AE),prism(rect(-17.44,SV,20.0,-NV+.1),B,AE)];
const gables=[];
for(let i=0;i<BAYS.length-1;i++){const u0=BAYS[i],u1=BAYS[i+1],k=(AR-AE)/((u1-u0)/2);
  gables.push(roofed(rect(u0,NV-.1,u1,AV),[pl([u0,0],W,AE,k),pl([u1,0],E,AE,k)],40,AE-.2));
  if(i>0)gables.push(roofed(rect(u0,SV,u1,-NV+.1),[pl([u0,0],W,AE,k),pl([u1,0],E,AE,k)],40,AE-.2))}
gables.push(roofed(rect(-17.44,SV,-11.5,-NV+.1),[pl([-11.5,0],E,AE,.68)],40,AE-.2));
const BUT=[-11.54,-5.23,1.02,7.31,13.55];
// Steunbeer: 0,75 m breed, 0,43 m voor de muur, bovenkant op een schuine kap van 45° tot net onder de goot.
const buttress=(u,v,n)=>{const w=.375,d=.43,z1=AE-.25;return hull([[u-w,v-n*.05,B],[u+w,v-n*.05,B],[u-w,v+n*d,B],[u+w,v+n*d,B],
  [u-w,v-n*.05,z1],[u+w,v-n*.05,z1],[u-w,v+n*d,z1-d],[u+w,v+n*d,z1-d]])};
const buttresses=BUT.flatMap(u=>[buttress(u,AV,1),buttress(u,SV,-1)]);

// ---------- Toren ----------
// Vierkante toren (BAG: u -23,45 .. -17,44, v -11,84 .. -5,28) tot de goot op NAP +71,2 (AHN-DSM), tentdak tot +79,2 (AHN-DSM
// +78,5 op een halve meter van de top, 3D BAG-hellingen van 64 tot 67°), met een kroonlijst onder de goot en een baksteenband
// onder de klokkenverdieping (foto's: ongeveer +66,7).
const TW=[-23.45,-11.84,-17.44,-5.28],TC=[(TW[0]+TW[2])/2,(TW[1]+TW[3])/2],TT=nap(71.2);
const tower=prism(rect(...TW),B,TT);
const towerCornice=band(TW,TT-.05,.35),towerBand=band(TW,nap(66.7),.15);
const tent=hull([...at(grow(TW,.35),TT),[TC[0],TC[1],nap(79.2)]]);

// ---------- Voorbouw, portaal en doopkapel ----------
// Lage voorbouw over de volle breedte van schip en noordbeuk (BAG-voorgevel u -21,86), lessenaarsdak van NAP +49,4 aan de
// voorgevel naar +51,8 tegen de westgevel van het schip (3D BAG: 33°).
const narthex=roofed(rect(-21.86,-5.3,NW0+.25,6.3),[pl([-21.86,0],W,nap(49.4),.657)]);
// Ingangsportaal (BAG: u -22,6, v ±2,45) onder een steil zadeldak langs de as: goten +49,4, nok +52,7 (AHN-DSM, 3D BAG: 53°).
const PV=2.45,PE=nap(49.4),PK=(nap(52.7)-PE)/PV;
const porch=roofed(rect(-22.6,-PV,NW0+.1,PV),[pl([0,PV],N,PE,PK),pl([0,-PV],S,PE,PK)]);
// Achtzijdige doopkapel in de noordhoek van de voorgevel (BAG-boog: hart u -19,6, v 7,9, straal 2,5) onder een achtzijdig spits
// dak: goot NAP +48,3, top +51,75 (3D BAG: 52°).
const BC=[-19.6,7.9],BR=2.55,BE=nap(48.3),BPH=Math.PI/8;
const baptistery=union([prism(circle(BC,BR,8,BPH),B,BE),ringBand(BC,BR,BE,.15,8,BPH),hull([...ring3(circle(BC,BR+.15,8,BPH),BE+.04),[BC[0],BC[1],nap(51.75)]])]);

// ---------- Oostpartij ----------
// Negenzijdige apsis: negen zijden van een regelmatige dertienhoek (BAG-hoekpunten: hart u 24,2, v 0, straal 4,5, een zijde
// recht naar het oosten), muur tot NAP +54,0, spits dak tot +60,6 (3D BAG: 53°; AHN-DSM +61,1 in de top).
const AC=[24.2,0],AR_=4.5,APH=13.85*Math.PI/180,AEv=nap(54.0);
const apse=union([prism(circle(AC,AR_,13,APH),B,AEv),ringBand(AC,AR_,AEv,.2,13,APH),
  hull([...ring3(circle(AC,AR_+.2,13,APH),AEv+.04),[AC[0],AC[1],nap(60.6)]]).trimByPlane([1,0,0],20.5)]);
// Stenen klokkentorentje op de oostgevel (AHN-DSM u 19,7 .. 21,75, v ±1,15) onder een zadeldak langs de as: goot NAP +64,3,
// nok +66,1 (3D BAG 66,5 met het kruis).
const TR=[19.7,-1.15,21.75,1.15],TRE=nap(64.3),TRK=(nap(66.1)-TRE)/1.15;
const turret=union([roofed(rect(...TR),[pl([0,1.15],N,TRE,TRK),pl([0,-1.15],S,TRE,TRK)],70,nap(56)),band(TR,TRE-.05,.15)]);
// Schoorsteen aan de zuidwestkant van de oostgevel (AHN-DSM: top NAP +61,5).
const chimney=prism(rect(20.75,-6.35,21.75,-5.25),nap(48),nap(61.5));
// Sacristieën met plat dak (NAP +49,05, 3D BAG) aan beide kanten van de apsis, met een lijst rond de dakrand.
const SZ=nap(49.05);
const sacS=[[19.6,-10.5],[19.6,-11.73],[23.6,-11.7],[25.73,-10.9],[27.43,-9.0],[27.43,-5.81],[25.6,-3.6],[20.0,-3.6],[20.0,-10.5]];
const sacN=[[19.9,5.8],[19.9,3.6],[25.6,3.6],[27.52,5.78],[27.49,8.36],[25.87,10.37],[19.9,10.37]];
const sacristies=[prism(sacS,B,SZ),prism(sacN,B,SZ)];
const edge=(poly,from,to,sg)=>{const out=[];for(let i=from;i<to;i++){const p=poly[i],q=poly[i+1],d=[q[0]-p[0],q[1]-p[1]],l=Math.hypot(...d);
  out.push(cor(p,q,[sg*d[1]/l,-sg*d[0]/l],SZ-.1,.2))}return out};
const sacCornices=[...edge(sacS,1,6,1),...edge(sacN,2,6,1)];

// Kroonlijsten langs de goten van het schip.
const naveCornices=[cor([NW0,NV],[NE1,NV],N,NE_),cor([NW0,-NV],[NE1,-NV],S,NE_)];

let solid=union([nave,...aisleWall,...gables,...buttresses,tower,towerCornice,towerBand,tent,narthex,porch,baptistery,apse,turret,chimney,
  ...sacristies,...sacCornices,...naveCornices]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1; rondboog of recht, met een plafond dat onder 45° de
// muur in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch='round'}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=arch==='round'?[[-r,z0,0],[r,z0,0],...Array.from({length:9},(_,k)=>{const a=Math.PI*k/8;return [r*Math.cos(a),z1-r+r*Math.sin(a),1]})]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const radial=(c,r,a)=>{const n=[Math.cos(a),Math.sin(a)];return [[c[0]+n[0]*r,c[1]+n[1]*r],n]};
const cuts=[];
// Zijbeuken: twee rondboogvensters per travee (foto's van het westen, zuidoosten en zuiden); de eerste noordoostelijke travee
// heeft er één naast de doopkapel.
for(let i=0;i<BAYS.length-1;i++){const m=(BAYS[i]+BAYS[i+1])/2;for(const s of [-1.1,1.1]){
  if(i>0||s>0)cuts.push(opening([m+s,AV],N,.8,nap(46.6),nap(49.4)));if(i>0)cuts.push(opening([m+s,SV],S,.8,nap(46.6),nap(49.4)))}}
// Lichtbeuk: drie rondboogvensters per travee aan beide kanten.
for(let i=0;i<BAYS.length-1;i++){const m=(BAYS[i]+BAYS[i+1])/2;if(m<-14)continue;for(const s of [-1.1,0,1.1])for(const sg of [1,-1])
  cuts.push(opening([m+s,sg*NV],[0,sg],.7,nap(53.25),nap(55.1),{depth:.3}))}
// Westgevel van het schip: drie hoge rondboogvensters boven de voorbouw, het middelste het hoogst, en twee kleine in de top.
for(const [v,w,z1] of [[-1.5,.8,58.4],[0,.9,59.1],[1.5,.8,58.4]])cuts.push(opening([NW0,v],W,w,nap(52.6),nap(z1),{depth:.35}));
for(const v of [-.45,.45])cuts.push(opening([NW0,v],W,.5,nap(60.2),nap(61.3),{arch:'flat'}));
// Portaal: grote rondboogdeur; voorbouw: een venster aan elke kant van het portaal.
cuts.push(opening([-22.6,0],W,2.2,0,nap(48.6),{depth:.45}));
for(const v of [-3.9,4.2])cuts.push(opening([-21.86,v],W,.6,nap(46.0),nap(47.4),{arch:'flat'}));
// Toren: rondboogdeur in de westgevel, vier galmgaten per zijde onder de goot, smalle vensters in de schacht.
const tf=[[[TW[0],TC[1]],W,[0,1]],[[TW[2],TC[1]],E,[0,1]],[[TC[0],TW[1]],S,[1,0]],[[TC[0],TW[3]],N,[1,0]]];
cuts.push(opening([TW[0],TC[1]],W,2.0,0,nap(48.7),{depth:.45}));
for(const [c,n,t] of tf)for(const s of [-1.875,-.625,.625,1.875])cuts.push(opening([c[0]+t[0]*s,c[1]+t[1]*s],n,.7,nap(67.3),nap(69.9),{depth:.4}));
for(const [c,n] of tf.slice(0,1).concat(tf.slice(2,3)))for(const z of [55.2,59.6])cuts.push(opening(c,n,.45,nap(z),nap(z+1.4),{arch:'flat'}));
// Apsis: zeven rondboogvensters, op de zeven zijden boven de sacristiedaken.
for(let k=-3;k<=3;k++){const [c,n]=radial(AC,AR_*Math.cos(Math.PI/13),k*2*Math.PI/13);cuts.push(opening(c,n,.8,nap(50.3),nap(53.2)))}
// Klokkentorentje: twee galmgaten op de lange zijden, één op de kopse kant.
for(const sg of [1,-1])for(const u of [20.2,21.25])cuts.push(opening([u,sg*1.15],[0,sg],.5,nap(62.4),nap(63.8),{depth:.25}));
cuts.push(opening([21.75,0],E,.6,nap(62.4),nap(63.8),{depth:.25}));
// Doopkapel: drie smalle rondboogvensters naar het noorden en westen.
for(const a of [Math.PI/2,3*Math.PI/4,Math.PI]){const [c,n]=radial(BC,BR*Math.cos(Math.PI/8),a);cuts.push(opening(c,n,.5,nap(45.8),nap(47.3),{depth:.25}))}
// Sacristieën: rechthoekige vensters.
for(const u of [21.3,22.9])cuts.push(opening([u,-11.71],S,.9,nap(46.2),nap(47.8),{arch:'flat'}));
for(const u of [22.3,24.1])cuts.push(opening([u,10.37],N,.9,nap(46.2),nap(47.8),{arch:'flat'}));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de zijbeuken, de toren, het portaal, de doopkapel, de apsis en de sacristieën
// (AHN-DTM +44,3 tot +44,7, vlak).
const gp=[[-24.3,-8.5],[-23.4,0],[-19.6,11.2],[-8,11.6],[4,11.6],[16,11.6],[23,11.2],[29.4,0],[22,-12.5],[16,-11.9],[4,-11.9],[-8,-11.9]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Nieuwe Sint-Salviuskerk Limbricht',origin:O,xAxis:axis,groundOffsetMetres:-.2,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.1883100000024888'],description:'Neoromaanse driebeukige basiliek uit 1922-1923 (Jos. Cuypers en Pierre Cuypers jr.): vierkante toren met tentdak naast de voorgevel, lage voorbouw met steil ingangsportaal, achtzijdige doopkapel, zijbeuken met een rij dwarse zadeldaken, schip met lichtbeuk onder een zadeldak, klokkentorentje en schoorsteen op de oostgevel, negenzijdige apsis en twee sacristieën met plat dak; oorsprong onder de nok van het schip, X-as langs de nok van de toren naar de apsis.',realWorld:{groundNapM:G,towerM:[6.0,6.56],towerEaveNapM:71.2,towerTopNapM:79.2,naveWidthM:11.7,naveEaveNapM:55.82,naveRidgeNapM:62.96,aisleEaveNapM:50.6,aisleGableRidgeNapM:52.75,bayM:6.25,porchRidgeNapM:52.7,baptisteryTopNapM:51.75,apseRadiusM:4.5,apseEaveNapM:54.0,apseTopNapM:60.6,turretRidgeNapM:66.1,chimneyTopNapM:61.5,sacristyRoofNapM:49.05,lengthM:52.0,built:'1922-1923'},sources:['https://nl.wikipedia.org/wiki/Nieuwe_Sint-Salviuskerk','https://commons.wikimedia.org/wiki/Category:Salviuskerk_(Limbricht)','https://www.openstreetmap.org/way/282449190','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1883100000024888','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
