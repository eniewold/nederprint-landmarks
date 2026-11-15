import {union,hull,prism,rect,circle,ring3,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Augustijnenkerk Maastricht (Kesselskade 43): niet-georiënteerde zaalkerk van vijf traveeën in vroege Luikse barok, gebouwd
// 1609-1659 en ingewijd in 1661, met de oostgevel aan de Kesselskade: twee pilasterorden, een attiek, voluten op de schouders
// en een steil fronton. Het schip heeft een leien zadeldak met drie dakkapellen op het zuidvlak en twee op het noordvlak, een
// steil wolfseind in het westen en een barokke dakruiter bij de westhoek. Aan de westkant het rechthoekige koor van rond 1920
// (Victor Marres en Willem Sandhövel) onder een lager zadeldak, ten noorden daarvan een dwarse vleugel met zadeldak, ten westen
// een lage aanbouw met afgeplat zadeldak, en aan de noordkant lage bouwdelen met plat dak die in hetzelfde BAG-pand vallen.
// Stelsel: u langs de nok van het schip van het koor naar de voorgevel (azimut 83,5° vanaf het noorden, ofwel 6,5° ten opzichte
// van de RD-x-as; vlakfit op het AHN-DSM), v haaks naar het noorden; (0, 0) op RD 176565,12 / 317926,81 onder de nok.
// z boven NAP +47,3 (AHN-DTM voor de oostgevel; het maaiveld loopt naar het westen op tot +49,0).
const slug='augustijnenkerk-maastricht',G=47.3,B=-.3,O=[176565.12,317926.81],TH=6.5*Math.PI/180;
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
const S=[0,-1],N=[0,1],W=[-1,0],E=[1,0];

// ---------- Schip ----------
// Zuidgevel v -7,65 en noordgevel v 8,7 (BAG), westgevel u -18,9, oostgevel u 17,75. Dakvlakken uit het AHN-DSM (vlakfit over
// 26 m): nok NAP +74,8 op v 0, zuidvlak 1,57 per meter (57,5°), noordvlak 1,45 per meter (55,4°; 3D BAG 57,4 en 55,2°), dus
// goten op +62,8 en +62,2. In het westen een wolfseind van 63° dat op de westgevel op +71,2 begint.
const NS=-7.65,NN=8.7,NW0=-18.9,NE1=17.75,NR=nap(74.8),KS=1.57,KN=1.45,ES=NR+KS*NS,EN=NR-KN*NN;
const nave=roofed(rect(NW0,NS,NE1,NN),[pl([0,NS],S,ES,KS),pl([0,NN],N,EN,KN),pl([NW0,0],W,nap(71.2),2.0)]);
// Kroonlijsten langs de goten.
const naveCornices=[cor([NW0,NS],[17.0,NS],S,ES-.1,.5),cor([NW0+.6,NN],[17.0,NN],N,EN-.1,.4)];
// Pilasters met hoekblokken op de zuidgevel (BAG-voetafdruk: 1,17 m breed, 0,55 m voor de muur) op de traveegrenzen en de hoeken.
const BUT=[-17.68,-11.33,-5.1,1.15,7.39,13.62,16.81];
const pilasters=BUT.map(u=>prism(rect(u-.585,NS-.55,u+.585,NS+.05),B,ES-.45));

// ---------- Oostgevel ----------
// Gevel v -8,3 .. 8,7 (BAG), as op v 0,2. Maten van de frontale foto (RCE 20147053, schaal uit de gevelbreedte, hoogte
// gecontroleerd met de nok): plint tot +50,2, onderste hoofdgestel +57,6, bovenste kroonlijst +62,7, attiek tot +65,9 (AHN-DSM op
// de hoeken: +66,2), fronton van +69,6 tot +75,3 (3D BAG +75,57) met hellingen van 49° (3D BAG 47-48°), en op de schouders
// voluten tussen het attiek en het fronton.
const FV0=-8.3,FV1=8.7,FC=.2,FU0=17.0,FT=nap(65.9);
const facade=prism(rect(FU0,FV0,NE1,FV1),B,FT);
const xz=(u0,u1,poly)=>hull(poly.flatMap(([v,z])=>[[u0,v,z],[u1,v,z]]));
const pediment=xz(FU0,NE1,[[FC-5,FT-.1],[FC+5,FT-.1],[FC+5,nap(69.6)],[FC,nap(75.3)],[FC-5,nap(69.6)]]);
const volute=s=>xz(FU0,NE1,[[7.45,65.8],[7.3,66.8],[6.95,67.6],[6.4,68.15],[5.7,68.4],[5.0,68.9],[5.0,65.8]].map(([w,z])=>[FC+s*w,nap(z)]));
// Pilasters: dubbele hoekpilasters en twee rond de middentravee, 0,35 m voor de muur, tot onder de attieklijst.
const fPil=[[-8.3,-6.5],[-3.0,-1.8],[2.2,3.4],[6.9,8.7]].map(([a,b])=>prism(rect(NE1-.05,a,NE1+.35,b),B,nap(65.2)));
const plinth=prism(rect(NE1-.05,FV0,NE1+.55,FV1),B,nap(50.2));
const fBands=[cor([NE1,FV0],[NE1,-1.8],E,nap(57.6),.6),cor([NE1,2.2],[NE1,FV1],E,nap(57.6),.6),cor([NE1,FV0],[NE1,FV1],E,nap(62.7),.75),cor([NE1,FV0],[NE1,FV1],E,nap(65.8),.55)];

// ---------- Dakruiter ----------
// Vierkante schacht van 2,6 m op de nok bij de westhoek (AHN-DSM: hart u -14,05, v 0, 3 m breed met de lijst) tot +77,6, een
// achtzijdige klokvormige kap tot +79,7, een lantaarn en een naald tot +81,7 (AHN-DSM-top, 3D BAG +81,5).
const DC=[-14.05,0],DR=[DC[0]-1.3,DC[1]-1.3,DC[0]+1.3,DC[1]+1.3],DPH=Math.PI/8;
const turret=union([prism(rect(...DR),nap(70),nap(77.6)),band(DR,nap(77.6),.2),
  hull([...ring3(circle(DC,1.5,8,DPH),nap(77.6)),...ring3(circle(DC,1.35,8,DPH),nap(78.5)),...ring3(circle(DC,.9,8,DPH),nap(79.3)),...ring3(circle(DC,.55,8,DPH),nap(79.75))]),
  prism(circle(DC,.5,8,DPH),nap(79.6),nap(80.6)),hull([...ring3(circle(DC,.5,8,DPH),nap(80.55)),[DC[0],DC[1],nap(81.7)]])]);

// ---------- Dakkapellen en schoorsteen ----------
// Dakkapellen met zadeldakje (AHN-DSM: verhogingen van 0,8-1,2 m op v -3,8 en +4,0; foto's van het zuiden): drie op het zuidvlak,
// twee op het noordvlak, 1,3 m breed, voorkant 1,5 m boven het dakvlak.
const dormer=(u,s,k,ridge,vf=4.6)=>{const zr=ridge-k*vf,zt=zr+1.5,w=.65;
  return roofed(s<0?rect(u-w,-vf,u+w,-1.5):rect(u-w,1.5,u+w,vf),[pl([u-w,0],W,zt,.9),pl([u+w,0],E,zt,.9)],zt+1,zr-2)};
const dormers=[...[-7.6,2.7,11.8].map(u=>dormer(u,-1,KS,NR)),...[-8.0,2.6].map(u=>dormer(u,1,KN,NR))];
// Schoorsteen op de westgevel (AHN-DSM u -18,9 .. -18,3, v 5,1 .. 6,1, top +70,7).
const chimney=prism(rect(-19.3,5.0,-18.3,6.0),nap(56),nap(70.7));

// ---------- Koor ----------
// Rechthoekig koor (BAG: u -28,45 .. -18,9, zuidgevel v -4,6) onder een zadeldak met de nok op +69,5 op v 0,4 (AHN-DSM),
// zuidvlak 1,55 en noordvlak 1,6 per meter (3D BAG 57°), topgevel in het westen. Hoekpilaster in het zuidwesten (BAG), kroonlijst
// met consoles en één dakkapel (foto van het zuiden).
const CS=-4.6,CN=5.0,CR=nap(69.5),CV=.4;
const choir=roofed(rect(-28.45,CS,NW0,CN),[pl([0,CS],S,CR-1.55*(CV-CS),1.55),pl([0,CN],N,CR-1.6*(CN-CV),1.6)]);
const choirExtra=[prism(rect(-27.6,CS-.5,-26.35,CS+.05),B,nap(61.2)),cor([-28.45,CS],[NW0,CS],S,nap(61.55),.4)];
const choirDormer=roofed(rect(-24.55,-3.0,-23.25,-1.2),[pl([-24.55,0],W,nap(65.6),.9),pl([-23.25,0],E,nap(65.6),.9)],nap(66.6),nap(62));

// ---------- Noordvleugel, westaanbouw en lage bouwdelen ----------
// Dwarse vleugel ten noorden van het koor (AHN-DSM): zadeldak met de nok langs v op u -23,55 en +64,85, hellingen van 55°, goten
// op +58,1, topgevel op v 12,4.
const wing=roofed(rect(-28.2,3.0,NW0,12.4),[pl([-28.2,0],W,nap(58.1),1.45),pl([NW0,0],E,nap(58.1),1.45)]);
// Lage aanbouw ten westen van het koor tot de BAG-grens op u -34,5: afgeplat zadeldak langs u, plat op +61,75 van v -0,2 tot 2,2,
// hellingen van 52-53° (3D BAG) naar goten op +58,1 en +57,3.
const annex=roofed(rect(-34.5,-3.0,-28.45,5.6),[pl([0,-3.0],S,nap(58.1),1.3),pl([0,5.6],N,nap(57.3),1.35)],nap(61.75));
// Lage bouwdelen met plat dak op +53,1 aan de noordkant (BAG-contour, AHN-DSM +52,9 .. +53,3) en een opbouw op +56,8.
const low=prism([[-45.71,7.78],[-34.4,8.31],[-34.43,5.6],[-28.6,5.6],[-28.6,3.0],[NW0,3.0],[NW0,8.6],[-14.9,8.6],[-14.83,14.67],
  [-19.94,15.16],[-24.91,15.44],[-29.18,15.76],[-44.2,16.73]],B,nap(53.1));
const lowTop=prism(rect(-31.3,6.0,-28.2,9.2),nap(52),nap(56.8));

let solid=union([nave,...naveCornices,...pilasters,facade,pediment,volute(-1),volute(1),...fPil,plinth,...fBands,turret,...dormers,chimney,
  choir,...choirExtra,choirDormer,wing,annex,low,lowTop]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1; rondboog of recht, met een plafond dat onder 45° de
// muur in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch='round'}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=arch==='round'?[[-r,z0,0],[r,z0,0],...Array.from({length:9},(_,k)=>{const a=Math.PI*k/8;return [r*Math.cos(a),z1-r+r*Math.sin(a),1]})]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const cuts=[];
// Schip: in elke travee een hoog rondboogvenster (foto's van het zuidoosten), aan de noordkant alleen boven de lage bouwdelen.
const BAYS=[-14.5,-8.2,-2.0,4.27,10.5];
for(const u of BAYS)cuts.push(opening([u,NS],S,2.6,nap(51.8),nap(60.3),{depth:.4}));
for(const u of BAYS.slice(1))cuts.push(opening([u,NN],N,2.6,nap(51.8),nap(60.3),{depth:.4}));
// Oostgevel: rondboogdeur, groot rondboogvenster in de middentravee, rondboogvensters beneden en nissen boven in de zijtraveeën.
cuts.push(opening([NE1+.55,FC],E,2.25,nap(47.9),nap(51.95),{depth:.95}));
cuts.push(opening([NE1,FC],E,3.15,nap(55.15),nap(61.0),{depth:.4}));
for(const s of [-1,1]){cuts.push(opening([NE1,FC+s*4.85],E,2.05,nap(50.4),nap(53.1),{depth:.35}));
  cuts.push(opening([NE1,FC+s*4.85],E,1.65,nap(58.8),nap(61.4),{depth:.35}))}
// Koor: groot rondboogvenster boven een rechte deur in de zuidgevel (foto van het zuiden).
cuts.push(opening([-23.9,CS],S,2.9,nap(54.0),nap(59.7),{depth:.4}));
cuts.push(opening([-23.9,CS],S,2.6,nap(48.8),nap(51.6),{depth:.35,arch:'flat'}));
// Dakruiter: een galmgat per zijde.
for(const [c,n] of [[[DR[0],DC[1]],W],[[DR[2],DC[1]],E],[[DC[0],DR[1]],S],[[DC[0],DR[3]],N]])cuts.push(opening(c,n,1.0,nap(75.7),nap(77.2),{depth:.25}));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1,2 m buiten de zuidgevel, de oostgevel, de noordgevel en het koor (AHN-DTM +47,2 voor de oostgevel tot
// +48,8 bij het koor); de laagste, voor de oostgevel, bepaalt de voet.
const gp=[[-14,-8.9],[-2,-8.9],[10,-8.9],[16,-8.9],[19.0,-5],[19.0,5],[14,9.5],[4,9.5],[-8,9.5],[-23.9,-5.4]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Augustijnenkerk Maastricht',origin:O,xAxis:axis,groundOffsetMetres:-.15,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0935100000021472'],description:'Zaalkerk van vijf traveeën in vroege Luikse barok (1609-1661) met barokke oostgevel aan de Kesselskade (pilasterorden, attiek, voluten en fronton), leien zadeldak met wolfseind, dakkapellen en dakruiter, rechthoekig koor van rond 1920, dwarse noordvleugel, westaanbouw en lage bouwdelen met plat dak in hetzelfde pand; oorsprong onder de nok van het schip, X-as langs de nok van het koor naar de voorgevel.',realWorld:{groundNapM:G,groundWestNapM:49.0,naveM:[36.65,16.35],naveEaveNapM:[62.79,62.19],naveRidgeNapM:74.8,naveRoofSlopeDeg:[57.5,55.4],facadeAtticNapM:65.9,facadeApexNapM:75.3,turretTopNapM:81.7,bayM:6.24,choirRidgeNapM:69.5,choirEaveNapM:61.75,wingRidgeNapM:64.85,annexTopNapM:61.75,lowRoofNapM:53.1,chimneyTopNapM:70.7,built:'1609-1661, koor ca. 1920'},sources:['https://nl.wikipedia.org/wiki/Augustijnenkerk_(Maastricht)','https://monumentenregister.cultureelerfgoed.nl/monumenten/27175','https://commons.wikimedia.org/wiki/Category:Augustijnenkerk_(Maastricht)','https://www.openstreetmap.org/way/275826845','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000021472','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
