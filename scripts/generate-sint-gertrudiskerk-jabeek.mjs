import {union,hull,prism,rect,circle,ring3,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Gertrudiskerk Jabeek (Beekdaelen, Dorpstraat 34), rijksmonument 364064. Bakstenen westtoren uit de tweede helft van de
// XVe eeuw, in 1859 door P.J.H. Cuypers verhoogd met een klokkenverdieping en bekroond met een ingesnoerde achtkante
// naaldspits; daarachter Cuypers' neogotische driebeukige kerk (1858-1859): schip met lichtbeuk en zadeldak, zijbeuken met
// lessenaarsdaken en in het midden aan beide kanten een dwarse kap met een topgevel, roosvenster en een portaal eronder, een
// koortravee met lage lessenaarsaanbouwen (sacristieën) en een driezijdig gesloten koor onder een schilddak.
// Stelsel: u langs de nok van het schip van de toren naar het koor (azimut 89,4°; BAG-langsmuren en AHN-nok), v haaks naar het
// noorden; (0, 0) op RD 193934,40 / 332606,20 op de as van het schip, midden tussen de dwarse kappen. z boven NAP +61,35
// (AHN-DTM 61,0 .. 61,5 langs de muren; de kerk staat op een kerkheuvel, ten oosten zakt het terrein tot NAP +58,7).
const slug='sint-gertrudiskerk-jabeek',B=-.4,G=61.35,O=[193934.40,332606.20],ANG=.6*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=50,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);
// Kroonlijst langs de muur p0→p1 met uitwendige normaal n: bovenkant E+0,1, uitkraging o op een kraag van 45°.
const cor=(p0,p1,n,E,o=.3)=>{const pts=[];for(const e of [p0,p1]){const P=(d,z)=>[e[0]+n[0]*d,e[1]+n[1]*d,z];
  pts.push(P(-.05,E-o-.1),P(0,E-o-.1),P(o,E-.1),P(o,E+.1),P(-.05,E+.1))}return hull(pts)};
// Lijstband om een rechthoekige schacht: bovenkant z, uitkraging o op een kraag van 45°.
const band=(r,z,o=.2)=>hull([...at(grow(r,-.05),z-o-.1),...at(grow(r,o),z-.1),...at(grow(r,o),z+.05),...at(grow(r,-.05),z+.05)]);
// Steunbeer op punt c tegen een muur met uitwendige richting d: breedte w, uitsprong p, bovenkant H tegen de muur en een
// afzaat van 45° naar voren.
const buttress=(c,d,H,w=.8,p=.8)=>{const t=[-d[1],d[0]],pts=[];for(const s of [-w/2,w/2])for(const e of [-.25,p]){
  const x=c[0]+t[0]*s+d[0]*e,y=c[1]+t[1]*s+d[1]*e;pts.push([x,y,B],[x,y,H-Math.max(0,e)])}return hull(pts)};
const S=[0,-1],N=[0,1],W=[-1,0],E=[1,0];  // uitwendige normalen: zuid (-v), noord (+v), west (-u), oost (+u)

// ---------- Schip en koor (1859) ----------
// Schip en koor (BAG: koormuren op v ±4,5; AHN-DSM en 3D BAG: nok op v 0 op NAP +76,7, helling 1,07 per m (47°, 3D BAG 46-47°),
// goot op de muur NAP +71,9) van de oostgevel van de toren (u -7,9) tot het begin van de koorsluiting (u 13,0).
const NH=4.5,NR=nap(76.7),NK=1.07,NE_=NR-NK*NH,NW=-7.9,NEu=13.0;
const nave=roofed(rect(NW,-NH,NEu,NH),[[0,NK,NR],[0,-NK,NR]]);
// Driezijdige koorsluiting (BAG): schuine zijden van (13,0, ±4,5) naar (16,2, ±1,85) en een oostzijde op u 16,2; schilddak met
// de vlakken door de goot (NAP +71,9) en het eind van de nok op u 12,95 (3D BAG: 52-56°).
const AP=[[NEu,-NH],[16.2,-1.85],[16.2,1.85],[NEu,NH]],RE=[12.95,0];
const apseWalls=[[AP[0],AP[1]],[AP[1],AP[2]],[AP[2],AP[3]]].map(([p,q])=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);return {p,q,n:[dy/l,-dx/l]}});
const apsePlanes=apseWalls.map(({p,n})=>{const d=n[0]*p[0]+n[1]*p[1],k=(NR-NE_)/(d-(n[0]*RE[0]+n[1]*RE[1]));return [-k*n[0],-k*n[1],NE_+k*d]});
const apse=roofed([[NEu-.1,-NH],...AP,[NEu-.1,NH]],apsePlanes);
// Zijbeuken (AHN-DSM: lessenaarsdak 0,6 per m (31°, 3D BAG 30°) van NAP +70,2 tegen de lichtbeuk tot +68,4 op de muren op
// v -7,55 en +7,47) van de toren tot u 7,9.
const AS=-7.55,AN=7.47,AT=nap(70.2),AK=.6,AE=AT-AK*(-AS-NH),AU0=-7.8,AU1=7.9;
const aisles=[roofed(rect(AU0,AS,AU1,-NH+.1),[[0,AK,AT+AK*NH]]),roofed(rect(AU0,NH-.1,AU1,AN),[[0,-AK,AT+AK*NH]])];
// Lage aanbouwen naast de koortravee (AHN-DSM: lessenaarsdak 0,56 per m van NAP +66,75 tot +65,0; 3D BAG 28°): zuid tot de
// koorsluiting, noord tot u 10,45 (BAG).
const LT=nap(66.75),LK=.56,LE=LT-LK*(-AS-NH);
const annexes=[roofed(rect(AU1-.1,AS,NEu+.05,-NH+.1),[[0,LK,LT+LK*NH]]),roofed(rect(AU1-.1,NH-.1,10.45,AN),[[0,-LK,LT+LK*NH]])];
// Dwarse kappen midden op de zijbeuken (3D BAG: nok langs v op u 0, NAP +72,65, 51,5°; breedte 6,7 m tussen u ±3,35), met de
// topgevel in het vlak van de zijbeukmuur; de nok loopt dood in het schipdak.
const CR=nap(72.65),CK=1.26,CW=3.35;
const crossRoofs=[roofed(rect(-CW,AS,CW,-3),[[CK,0,CR],[-CK,0,CR]]),roofed(rect(-CW,3,CW,AN),[[CK,0,CR],[-CK,0,CR]])];
// Portalen onder de roosvensters (BAG: u -1,95 .. 1,95, 1,1 m voor de muur; AHN-DSM: top NAP +66,5, goten +64,6).
const PR=nap(66.5),PK=1.9/1.95;
const porches=[roofed(rect(-1.95,-8.66,1.95,AS+.15),[[PK,0,PR],[-PK,0,PR]]),roofed(rect(-1.95,AN-.15,1.95,8.57),[[PK,0,PR],[-PK,0,PR]])];
// Kroonlijsten op de goten van schip, koorsluiting, zijbeuken en aanbouwen.
const cornices=[cor([NW,NH],[NEu,NH],N,NE_),cor([NW,-NH],[NEu,-NH],S,NE_),...apseWalls.map(({p,q,n})=>cor(p,q,n,NE_)),
  cor([AU0,AS],[-CW,AS],S,AE-.05,.25),cor([CW,AS],[AU1,AS],S,AE-.05,.25),cor([AU0,AN],[-CW,AN],N,AE-.05,.25),cor([CW,AN],[AU1,AN],N,AE-.05,.25),
  cor([AU1,AS],[NEu,AS],S,LE-.05,.2),cor([AU1,AN],[10.45,AN],N,LE-.05,.2)];
// Steunberen: naast de topgevels van de dwarse kappen, op de hoeken van de koorsluiting en de koortravee; schuine hoekberen met
// een pinakel op de westhoeken van de zijbeuken (BAG-hoeken, foto's).
const bis=(a,b)=>{const x=a[0]+b[0],y=a[1]+b[1],l=Math.hypot(x,y);return [x/l,y/l]};
const buttresses=[...[-CW,CW].flatMap(u=>[buttress([u,AS],S,nap(68.0)),buttress([u,AN],N,nap(68.0))]),
  buttress(AP[0],bis(S,apseWalls[0].n),nap(70.4)),buttress(AP[1],bis(apseWalls[0].n,E),nap(70.4)),
  buttress(AP[2],bis(E,apseWalls[2].n),nap(70.4)),buttress(AP[3],bis(apseWalls[2].n,N),nap(70.4)),
  buttress([AU1,AS],S,nap(66.2),.8,.6),buttress([AU1,AN],N,nap(66.2),.8,.6)];
// Hoekbeer: een schacht die in plan een ruit is (diagonaal op de hoek, 0,85 m breed), met een piramidepinakel tot NAP +69,0.
const cornerPier=(c,d)=>{const D=[d[0]*Math.SQRT1_2,d[1]*Math.SQRT1_2],T=[-D[1],D[0]],m=[c[0]+D[0]*.3,c[1]+D[1]*.3];
  const dia=[[.6,0],[0,.6],[-.6,0],[0,-.6]].map(([a,b])=>[m[0]+D[0]*a+T[0]*b,m[1]+D[1]*a+T[1]*b]);
  return union([prism(dia,B,nap(67.6)),hull([...at(dia,nap(67.55)),[m[0],m[1],nap(69.0)]])])};
const piers=[cornerPier([AU0,AS],[-1,-1]),cornerPier([AU0,AN],[-1,1])];

// ---------- Toren ----------
// XVe-eeuwse toren (BAG u -14,2 .. -7,8, v -3,85 .. 3,15) in vier geledingen die telkens iets terugspringen (AHN-DSM-top 6,1 x
// 6,1 m; lijsten op NAP +67,2, +71,3 en +75,9 uit een frontale foto van het westen, perspectief geschat op de AHN-hoogtes),
// kroonlijst op +83,0, ingesnoerde spits: een vierkante voet die tot +84,4 insnoert naar een achtkant, daarboven een achtkante
// naald tot +102,8 (AHN-DSM-top 103,2 op een pixel; het kruis niet).
const TC=[-11.0,-.35],tr=(hu,hv)=>[TC[0]-hu,TC[1]-hv,TC[0]+hu,TC[1]+hv];
const ST=[[tr(3.2,3.5),B,nap(67.2)],[tr(3.15,3.35),nap(67.2)-.05,nap(71.3)],[tr(3.1,3.2),nap(71.3)-.05,nap(75.9)],[tr(3.05,3.05),nap(75.9)-.05,nap(83.0)]];
const stages=ST.map(([r,z0,z1])=>prism(rect(...r),z0,z1));
const towerBands=[band(ST[0][0],nap(67.2),.15),band(ST[1][0],nap(71.3),.15),band(ST[2][0],nap(75.9),.15),band(ST[3][0],nap(82.9),.22)];
const TE=nap(83.0),TF=nap(84.4),TTOP=nap(102.8),TR=2.35/Math.cos(Math.PI/8);
const flare=hull([...at(rect(...tr(3.25,3.25)),TE-.08),...at(rect(...tr(3.25,3.25)),TE),...ring3(circle(TC,TR,8,Math.PI/8),TF)]);
const needle=hull([...ring3(circle(TC,TR,8,Math.PI/8),TF-.01),[TC[0],TC[1],TTOP]]);

let solid=union([nave,apse,...aisles,...annexes,...crossRoofs,...porches,...cornices,...buttresses,...piers,
  ...stages,...towerBands,flare,needle]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1; spitsboog, rond of recht, met een plafond dat onder
// 45° de muur in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch='pointed'}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const zc=(z0+z1)/2,hh=(z1-z0)/2,zs=z1-1.25*r;
  const prof=arch==='oval'?Array.from({length:16},(_,k)=>{const a=2*Math.PI*k/16;return [r*Math.cos(a),zc+hh*Math.sin(a),Math.sin(a)>0?1:0]}):
    arch==='pointed'?[[-r,z0,0],[r,z0,0],[r,zs,1],[r*.6,zs+.62*(z1-zs),1],[0,z1,1],[-r*.6,zs+.62*(z1-zs),1],[-r,zs,1]]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const cuts=[];
// Toren: spitsboogportaal en oculus in de westgevel; in de derde geleding een spitsboogvenster op de vrije zijden, in de
// klokkenverdieping twee galmgaten en daarboven een wijzerplaat op elke zijde (foto's van het westen, zuiden en noorden).
const face=(k,n)=>{const [u0,v0,u1,v1]=ST[k][0];return n===W?[u0,TC[1]]:n===E?[u1,TC[1]]:n===S?[TC[0],v0]:[TC[0],v1]};
cuts.push(opening(face(0,W),W,2.4,0,nap(66.0),{depth:.45,out:.2}),opening(face(1,W),W,1.1,nap(68.65),nap(69.75),{arch:'oval'}));
for(const n of [W,S,N])cuts.push(opening(face(2,n),n,1.1,nap(71.8),nap(74.8)));
for(const n of [W,S,N,E]){const c=face(3,n),t=[-n[1],n[0]];
  for(const s of [-.5,.5])cuts.push(opening([c[0]+t[0]*s,c[1]+t[1]*s],n,.7,n===E?nap(77.3):nap(76.6),nap(79.8),{depth:.4}));
  cuts.push(opening(c,n,1.0,nap(81.2),nap(82.2),{arch:'oval'}))}
// Westgevels van de zijbeuken: een spitsboogvenster.
for(const v of [-6.0,6.0])cuts.push(opening([AU0,v],W,1.0,nap(62.9),nap(66.3)));
// Zijbeuken: een spitsboogvenster per travee; lichtbeuk: twee oculi per travee (foto's van het zuiden).
for(const s of [1,-1]){const n=s>0?N:S,vA=s>0?AN:AS;
  for(const u of [-5.6,5.6])cuts.push(opening([u,vA],n,1.2,nap(62.6),nap(66.9)));
  for(const u of [-6.7,-4.6,4.6,6.7])cuts.push(opening([u,s*NH],n,.9,nap(70.5),nap(71.4),{arch:'oval'}));
  // Topgevel van de dwarse kap: roosvenster; portaal: spitsboogdeur.
  cuts.push(opening([0,vA],n,2.6,nap(67.5),nap(70.1),{arch:'oval'}),opening([0,s>0?8.57:-8.66],n,1.2,0,nap(64.0),{depth:.4}));
  // Koortravee: hoog tweelichtvenster boven de aanbouw; aanbouw: een venster.
  cuts.push(opening([10.45,s*NH],n,1.5,nap(67.3),nap(71.3)),opening([s>0?9.2:10.45,vA],n,.9,nap(62.4),nap(64.3),{arch:'flat'}))}
// Koorsluiting: drie hoge spitsboogvensters.
for(const {p,q,n} of apseWalls)cuts.push(opening([(p[0]+q[0])/2,(p[1]+q[1])/2],n,1.2,nap(63.3),nap(70.8)));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de toren, de zijbeuken, de portalen, de zuidaanbouw, de koorsluiting en de noordaanbouw
// (AHN-DTM 61,0 .. 61,5 langs de muren; de kerkheuvel zakt verderop naar het oosten tot NAP +58,7).
const gp=[[-15.0,-.35],[-11.0,-4.6],[-11.0,3.9],[-5.6,-8.3],[5.6,-8.3],[0,-9.4],[10.4,-8.3],[16.9,0],[-5.6,8.2],[5.6,8.2],[0,9.3],[11.6,5.3]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Gertrudiskerk Jabeek',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0881100000604612'],description:'Rooms-katholieke kerk van Jabeek (rijksmonument 364064): XVe-eeuwse bakstenen westtoren, in 1859 door P.J.H. Cuypers verhoogd en bekroond met een ingesnoerde achtkante naaldspits, en Cuypers\' neogotische driebeukige kerk (1858-1859) met lichtbeuk, zijbeuken met lessenaarsdaken, dwarse kappen met roosvenster en portaal, lage aanbouwen naast de koortravee en een driezijdig gesloten koor; oorsprong op de as van het schip tussen de dwarse kappen, X-as langs de nok van de toren naar het koor.',realWorld:{groundNapM:G,naveRidgeNapM:76.7,naveEaveNapM:+(G+NE_).toFixed(2),naveRoofSlopeDeg:47,naveM:[20.9,9.0],aisleEaveNapM:+(G+AE).toFixed(2),crossGableRidgeNapM:72.65,towerM:[6.4,7.0],towerCorniceNapM:83.0,towerSpireNapM:102.8,built:'toren tweede helft XVe eeuw, kerk en torenverhoging 1858-1859 (P.J.H. Cuypers)'},sources:['https://nl.wikipedia.org/wiki/Sint-Gertrudiskerk_(Jabeek)','https://www.reliwiki.nl/index.php/Jabeek,_Dorpsstraat_34_-_Gertrudis','https://monumentenregister.cultureelerfgoed.nl/monumenten/364064','https://commons.wikimedia.org/wiki/Category:Sint-Gertrudiskerk_(Jabeek)','https://www.openstreetmap.org/way/274364393','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0881100000604612','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
