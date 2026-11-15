import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Andrieskapel Maastricht (Andriespoort 11): eenbeukige laatgotische kloosterkapel van het Sint-Andriesklooster
// (ca. 1435, gewijd 1471; rijksmonument 26645) in mergel met een driezijdig gesloten koor (3/8-sluiting) in het oosten,
// getrapte steunberen met topgeveltjes langs de noordgevel en het koor, een overhoekse steunbeer op de noordwesthoek, een
// leien zadeldak met een steil schild over het koor, en een westelijke topgevel met opstaande gevelrand, schouderstukken en
// twee spitsboogvensters boven een bakstenen onderzone (restant van een gesloopte aanbouw) met de entree. Tegen de zuidgevel
// staat de kloostervleugel (eigen BAG-pand, niet in dit model).
// Stelsel: u langs de nok van west naar oost (azimut 95,25° vanaf het noorden, ofwel -5,25° ten opzichte van de RD-x-as;
// uit de BAG-gevels en de nok in het AHN-DSM), v haaks naar het noorden; (0, 0) op RD 176185,503 / 318314,435 midden tussen
// de langsgevels. z boven NAP +46,4 (AHN-DTM in de tuin ten noorden; 3D BAG-maaiveld +46,33).
const slug='sint-andrieskapel-maastricht',G=46.4,B=-.3,O=[176185.503,318314.435],TH=-5.25*Math.PI/180;
const axis=[+Math.cos(TH).toFixed(6),+Math.sin(TH).toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op hoogte E op de muurlijn door p (uitwendige normaal n) begint en met k per meter naar binnen stijgt.
const pl=(p,n,E,k)=>{const l=Math.hypot(...n),m=[n[0]/l,n[1]/l];return [-k*m[0],-k*m[1],E+k*(p[0]*m[0]+p[1]*m[1])]};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
// Convexe veelhoek evenwijdig verschoven: d[i] is de verschuiving van zijde i (punt i naar i+1) naar buiten.
const offset=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],t=[q[0]-p[0],q[1]-p[1]],l=Math.hypot(...t),m=[t[1]/l,-t[0]/l];
  return {p:[p[0]+m[0]*d[i],p[1]+m[1]*d[i]],t}});
  return L.map((e,i)=>{const f=L[(i+L.length-1)%L.length],den=f.t[0]*e.t[1]-f.t[1]*e.t[0],dx=e.p[0]-f.p[0],dy=e.p[1]-f.p[1],s=(dx*e.t[1]-dy*e.t[0])/den;
    return [f.p[0]+f.t[0]*s,f.p[1]+f.t[1]*s]})};
const S=[0,-1],N=[0,1],W=[-1,0];

// ---------- Schip en koor ----------
// Langsgevels v ±4,615 (BAG 9,23 m), westgevel u -11,7, koor als 3/8-sluiting: schuine zijden van 45° vanaf u 10,85 en een
// oostzijde van 3,86 m op u 13,55 (BAG). Goten op NAP +56,8 en nok op +64,2 (3D BAG, AHN-DSM +64,1), dus 58° (1,60 per meter).
// Het schild over het koor loopt naar de nok op u 10,5 (AHN-DSM: oostvlak 2,4-2,6 per meter, 3D BAG schuine vlakken 64°).
const HW=4.615,UW=-11.7,UJ=10.85,UE=13.55,VE=1.93,E=nap(56.8),R=nap(64.2),K=(R-E)/HW,APX=[10.5,0];
const plan=[[UW,-HW],[UJ,-HW],[UE,-VE],[UE,VE],[UJ,HW],[UW,HW]];
// Dakvlak op de zijde p0-p1 (uitwendige normaal n) dat precies de top APX op de nokhoogte haalt.
const toApex=(p,n)=>{const l=Math.hypot(...n),m=[n[0]/l,n[1]/l];return pl(p,n,E,(R-E)/(m[0]*(p[0]-APX[0])+m[1]*(p[1]-APX[1])))};
const planes=[pl([0,-HW],S,E,K),pl([0,HW],N,E,K),toApex([UE,-VE],[1,-1]),toApex([UE,0],[1,0]),toApex([UE,VE],[1,1])];
const body=roofed(plan,planes);
// Dakoverstek van 0,3 m met een kraag van 45° eronder (geen overstek aan de westkant: daar staat de topgevel).
const O3=.3,ZA=nap(55.95),planX=offset(plan,[O3,O3,O3,O3,O3,0]);
const roof=roofed(planX,planes,40,ZA).intersect(hull([...at(plan,ZA),...at(planX,ZA+O3),...at(planX,30)]));

// ---------- Westgevel ----------
// Opstaande gevelrand 0,45 m boven het dakvlak, 0,55 m dik en 0,05 m voor de gevel, met schouderstukken op de goothoogte
// die 0,35 m buiten de langsgevels steken (foto's van het westen en zuidwesten).
const gable=roofed(rect(UW-.05,-HW,UW+.5,HW),[[0,K,R+.45],[0,-K,R+.45]]);
const kneeler=s=>{const r=v=>[[UW-.05,s*v],[UW+.5,s*v]];return hull([...at([...r(HW-.25),...r(HW)],E-.8),...at([...r(HW-.25),...r(HW+.35)],E-.45),...at([...r(HW-.25),...r(HW+.35)],E+.55)])};
// Bakstenen onderzone voor de westgevel: 0,3 m dik tot NAP +54,3 met een waterlijst van 45° tot +54,6 (AHN-DSM +54,5 op de
// noordwesthoek; foto's van het westen).
const westZone=hull([...at(rect(UW-.3,-HW,UW,HW),B),...at(rect(UW-.3,-HW,UW,HW),nap(54.3)),...at(rect(UW-.01,-HW,UW,HW),nap(54.6))]);

// ---------- Steunberen ----------
// Getrapte steunbeer op de muurlijn (punt c, uitwendige normaal n, breedte w): drie stukken met waterlijsten van 45° op de
// sprongen en een topgeveltje (zadeldakje haaks op de muur). Maten van de foto's van het noordoosten (schaal uit de
// goothoogte): sprongen op NAP +50,6 en +53,3, top op +56,0; voet 1,2 m, daarna 0,9 en 0,6 m voor de muur (3D BAG: 1,1 m).
const buttress=(c,n,{w=.9,proj=[1.2,.9,.6],z=[nap(50.6),nap(53.3),nap(56.0)]}={})=>{const l=Math.hypot(...n),m=[n[0]/l,n[1]/l],t=[-m[1],m[0]];
  const P=(s,d,zz)=>[c[0]+t[0]*s+m[0]*d,c[1]+t[1]*s+m[1]*d,zz],box=(d,z0,z1)=>[P(-w/2,-.1,z0),P(w/2,-.1,z0),P(-w/2,d,z0),P(w/2,d,z0),P(-w/2,-.1,z1),P(w/2,-.1,z1)];
  const parts=[];let z0=B;
  for(let i=0;i<3;i++){const d=proj[i],dn=i<2?proj[i+1]:0,top=z[i];
    const pts=[...box(d,z0,top),P(-w/2,d,top),P(w/2,d,top)];
    if(i<2)pts.push(P(-w/2,dn,top+(d-dn)),P(w/2,dn,top+(d-dn)),P(-w/2,-.1,top+(d-dn)),P(w/2,-.1,top+(d-dn)));
    else pts.push(P(0,d,top+w/2),P(0,-.1,top+w/2));
    parts.push(hull(pts));z0=i<2?top:z0}
  return union(parts)};
// Noordgevel: vijf tussensteunberen (AHN-DSM 0,4-0,9 m buiten de gevel: u -6,8, -3,5, -0,3, 3,8 en 7,1; foto's van het
// noorden: vrijwel gelijke traveeën van 3,5 m) en één op de aansluiting van het koor. Zuidgevel: dezelfde drie oostelijke
// (3D BAG: u -0,15, 3,55 en 6,95), één op de aansluiting van het koor en een zware op de zuidwesthoek; ertussen staat de
// kloostervleugel. Koor: steunberen op de twee hoeken van de oostzijde, op de bissectrice (foto van het noordoosten).
const BU=[-7.0,-3.55,-0.1,3.55,7.0];
const buttresses=[...BU.map(u=>buttress([u,HW],N)),...BU.slice(2).map(u=>buttress([u,-HW],S)),
  buttress([UJ-.25,HW],N),buttress([UJ-.25,-HW],S),buttress([UW+.55,-HW],S,{w:1.1,proj:[1.3,.95,.6]}),
  buttress([UE,VE],[1+Math.SQRT1_2,Math.SQRT1_2],{w:.85}),buttress([UE,-VE],[1+Math.SQRT1_2,-Math.SQRT1_2],{w:.85})];
// Overhoekse steunbeer op de noordwesthoek (AHN-DSM: tot 2 m buiten de hoek en NAP +54,6; RCE-foto 20147075).
const nwButtress=buttress([UW,HW],[-1,1],{w:1.2,proj:[1.9,1.4,1.0],z:[nap(50.6),nap(52.6),nap(54.0)]});

let solid=union([body,roof,gable,kneeler(1),kneeler(-1),westZone,...buttresses,nwButtress]);

// ---------- Vensters en deuren als blinde nissen ----------
// c op de gevel, n uitwendige normaal, w breedte, z0..z1; rondboog, spitsboog of recht, met een plafond dat onder 45° de muur
// in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.35,out=.1,arch='round'}={})=>{const l=Math.hypot(...n),m=[n[0]/l,n[1]/l],t=[-m[1],m[0]],r=w/2,pts=[];
  const prof=arch==='round'?[[-r,z0,0],[r,z0,0],...Array.from({length:9},(_,k)=>{const a=Math.PI*k/8;return [r*Math.cos(a),z1-r+r*Math.sin(a),1]})]
    :arch==='pointed'?[[-r,z0,0],[r,z0,0],[r,z1-1.6*r,1],[r*.55,z1-.5*r,1],[0,z1,1],[-r*.55,z1-.5*r,1],[-r,z1-1.6*r,1]]
    :[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-m[0]*dd,c[1]+t[1]*s-m[1]*dd,up?z+dz:z]);return hull(pts)};
const cuts=[];
// Noordgevel: per travee boven een rechthoekig venster (NAP +53,3 tot +55,4) en beneden een getoogd venster (+47,3 tot +49,9),
// 1,2 en 1,4 m breed (foto's van het noorden en noordoosten, schaal uit de goothoogte).
const BAYS=[-9.15,-5.275,-1.825,1.725,5.275,8.9];
for(const u of BAYS){cuts.push(opening([u,HW],N,1.2,nap(53.3),nap(55.4),{arch:'flat'}),opening([u,HW],N,1.4,nap(47.3),nap(49.9)))}
// Zuidgevel: rechthoekige vensters in de drie oostelijke traveeën en de rondboogdeur tussen de zuidwesthoek en de
// kloostervleugel (foto van het zuidwesten).
for(const u of BAYS.slice(3))cuts.push(opening([u,-HW],S,1.2,nap(53.3),nap(55.4),{arch:'flat'}));
cuts.push(opening([-9.6,-HW],S,1.3,nap(46.4),nap(49.0),{depth:.4}));
// Koor: hoge dichtgezette spitsboogvensters in de drie zijden (foto's van het noordoosten en zuidoosten).
for(const [c,n] of [[[(UJ+UE)/2,(HW+VE)/2],[1,1]],[[UE,0],[1,0]],[[(UJ+UE)/2,-(HW+VE)/2],[1,-1]]])cuts.push(opening(c,n,1.4,nap(49.0),nap(55.2),{arch:'pointed'}));
// Westgevel: twee spitsboogvensters in de topgevel (NAP +55,7 tot +58,3, 1,25 m breed, op v ±2,2) en de hoge entree van 2018
// in de bakstenen onderzone (2,2 m breed tot +51,0).
for(const v of [-2.2,2.2])cuts.push(opening([UW-.05,v],W,1.25,nap(55.7),nap(58.3),{arch:'pointed'}));
cuts.push(opening([UW-.3,0],W,2.2,nap(46.4),nap(51.0),{arch:'flat',depth:.6}));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de noordgevel (tussen de steunberen), de zuidgevel, de westgevel en het koor (AHN-DTM
// +46,4 in de tuin ten noorden tot +46,9 op het pleintje ten westen); de laagste, ten noorden, bepaalt de voet.
const gp=[[-5.3,5.4],[1.7,5.4],[8.9,5.4],[-9.6,-5.4],[1.7,-5.4],[5.3,-5.4],[8.9,-5.4],[-12.8,-2.5],[-12.8,2.5],[14.4,0],[12.9,3.9],[12.9,-3.9]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Andrieskapel Maastricht',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0935100000017559'],description:'Eenbeukige laatgotische kloosterkapel (ca. 1435, gewijd 1471) met driezijdig gesloten koor, getrapte steunberen met topgeveltjes, overhoekse steunbeer op de noordwesthoek, leien zadeldak met schild over het koor, westelijke topgevel met opstaande gevelrand, schouderstukken en spitsboogvensters boven een bakstenen onderzone met de entree, en blinde nissen voor de vensters; oorsprong midden tussen de langsgevels, X-as langs de nok naar het koor. De kloostervleugel tegen de zuidgevel is een eigen pand en staat er niet in.',realWorld:{groundNapM:G,lengthM:25.25,widthM:9.23,eaveNapM:56.8,ridgeNapM:64.2,roofSlopeDeg:58,apseRoofSlopeDeg:[64,68],gableCopingAboveRoofM:.45,westZoneTopNapM:54.6,buttressStepsNapM:[50.6,53.3,56.0],bayM:3.5,built:'ca. 1435, gewijd 1471; gerestaureerd 1982-1985 en 2018'},sources:['https://nl.wikipedia.org/wiki/Sint-Andrieskapel_(Maastricht)','https://monumentenregister.cultureelerfgoed.nl/monumenten/26645','https://commons.wikimedia.org/wiki/Category:Sint-Andrieskapel_(Maastricht)','https://www.openstreetmap.org/way/276240217','https://www.wikidata.org/wiki/Q16918005','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000017559','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
