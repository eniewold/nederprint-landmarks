import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Sebastianuskerk Herkenbosch (gemeente Roerdalen; het priesterkoor is rijksmonument 28550): vroeggotisch koor in
// mergel (13e-14e eeuw) met een vijfzijdige sluiting onder een eigen, lager schilddak en een topgevel ervoor; daarvoor
// de bakstenen hallenkerk van de wederopbouw (Harry Koene met Frits Peutz, 1948-1949, op de fundamenten van Kayser 1886-1889
// en Franssen 1924): middenschip onder een steil zadeldak en zijbeuken met per travee een dwars zadeldak dat aan de
// buitenmuur afgewolfd is; in het westen een westwerk met een brede vierkante toren (sinds 1994 een achtzijdige spits van
// 17 m met bol), twee lagere vleugels met een zadeldak dwars op de as en schuin afgesneden westhoeken, en een portiek met
// zuilen en trappen. Aan de noordkant twee veelhoekige kapellen met een steil schilddakje en een lage aanbouw met
// lessenaarsdak, ten zuiden van het koor een sacristie met zadeldak.
// Gebouwstelsel: u langs de as op 13,3 graden van oost (BAG-langsgevels op v -13,6 en 13,8 over 11 m recht, AHN-nokken), v 90
// graden linksom, (0, 0) op RD 202300 / 351754 in het middenschip; z boven NAP +30,4 (AHN-DTM op het Kerkplein voor de toren
// en aan de straatkant; de tuin ten oosten van de kerk ligt op +31,3 tot +31,6).
const slug='sint-sebastianuskerk-herkenbosch',B=-.6,G=30.4,O=[202300,351754],D=13.3*Math.PI/180;
const axis=[+Math.cos(D).toFixed(5),+Math.sin(D).toFixed(5)];
const nap=z=>z-G;
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const oct=(c,ri,z)=>{const R=ri/Math.cos(Math.PI/8);return Array.from({length:8},(_,k)=>[c[0]+R*Math.cos(Math.PI/8+k*Math.PI/4),c[1]+R*Math.sin(Math.PI/8+k*Math.PI/4),z])};
// Dak over een veelhoek: per gekozen rand een vlak dat vanaf de goot E (model-z) met helling K naar binnen oploopt.
const roofed=(poly,edges,zTop=45,z0=B)=>{let s=prism(poly,z0,zTop);const cx=poly.reduce((a,p)=>a+p[0],0)/poly.length,cy=poly.reduce((a,p)=>a+p[1],0)/poly.length;
  for(const [i,E,K] of edges){const p=poly[i],q=poly[(i+1)%poly.length],L=Math.hypot(q[0]-p[0],q[1]-p[1]);let nx=-(q[1]-p[1])/L,ny=(q[0]-p[0])/L;
    if(nx*(cx-p[0])+ny*(cy-p[1])<0){nx=-nx;ny=-ny}const a=K*nx,b=K*ny,c=E-K*(nx*p[0]+ny*p[1]),n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Steunbeer: voet [x0,y0,x1,y1] tot hoogte h, daarop een afzaat die onder 55 graden terug de muur in loopt; n wijst van de
// muur af (eenheidsvector langs een as).
const buttress=([x0,y0,x1,y1],h,n)=>{const d=Math.abs(n[0])?x1-x0:y1-y0,cap=d*1.43,pts=[...at(rect(x0,y0,x1,y1),B),...at(rect(x0,y0,x1,y1),h)];
  for(const [x,y] of rect(x0,y0,x1,y1)){const back=n[0]>0?x===x0:n[0]<0?x===x1:n[1]>0?y===y0:y===y1;if(back)pts.push([x,y,h+cap])}return hull(pts)};
// Schuine steunbeer op een hoek c, richting a (graden), breedte w, uitsprong d.
const diagButtress=(c,a,w,d,h)=>buttress([0,-w/2,d,w/2],h,[1,0]).translate([-.3,0,0]).rotate([0,0,a]).translate([c[0],c[1],0]);
// Dakkapel met zadeldakje: voorgevel op (u, v) in een dakvlak met helling K, n de uitwendige normaal, zr de dakhoogte aan
// de voorgevel; 1,0 m breed, gevel 1,0 m, top 0,5 m hoger, achterkant in het dak.
const dormer=([u,v],n,K,zr,w=1.0)=>{const t=[-n[1],n[0]],r=w/2,dep=1.6/K+.3,pts=[];
  for(const dd of [0,dep])for(const [s,z] of [[-r,zr-.3],[r,zr-.3],[r,zr+1.0],[0,zr+1.5],[-r,zr+1.0]])pts.push([u+t[0]*s-n[0]*dd,v+t[1]*s-n[1]*dd,z]);return hull(pts)};
// Openingen als blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 (model-z); spitsboog met een top van
// 60 graden of rondboog (round), het plafond loopt onder 45 graden de muur in.
const opening=(c,n,w,z0,z1,{depth=.35,out=.1,arch=true,round=false}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=!arch?[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]]:round?[[-r,z0,0],[r,z0,0],[r,z1-r,1],[r*.7,z1-r*.3,1],[0,z1,1],[-r*.7,z1-r*.3,1],[-r,z1-r,1]]:[[-r,z0,0],[r,z0,0],[r,z1-r*1.2,1],[0,z1,1],[-r,z1-r*1.2,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];

// ---------- middenschip ----------
// AHN-dwarsprofiel over u -9..10: nok op v -2,3 op NAP +48,0 (3D BAG 48,05..48,10), 1,36 per m (53,7 graden; 3D BAG 53,7), goten
// op NAP +41,1 op 5,1 m uit de as. Het schip loopt van de toren tot de oostgevel boven het koor (u 11,6), waarvan de
// bakstenen top 0,3 m boven het dak uitsteekt; daarop de schoorsteen (AHN 48,6 op 0,5 m, foto's vanuit het zuidoosten).
const VC=-2.3,NE=nap(41.1),NK=1.36;
const nave=roofed(rect(-10.4,VC-5.1,11.6,VC+5.1),[[0,NE,NK],[2,NE,NK]]);
const naveGable=roofed(rect(11.0,VC-5.1,11.7,VC+5.1),[[0,NE+.3,NK],[2,NE+.3,NK]]);
const chimney=prism(rect(10.85,VC-.5,11.85,VC+.5),B,nap(48.9));

// ---------- zijbeuken ----------
// Vier traveeën (AHN: kilgoten op u -5,5, 0 en 5,5 op NAP +41,2, nokken op u -8, -2,75, 2,75 en 8,5 op NAP +43,75; 3D BAG 42..48
// graden), elk met een dwars zadeldak van het middenschip tot de buitenmuur, daar afgewolfd onder 0,95 per m. BAG-buitenmuren:
// zuid v -12,55 / -13,6 / -13,6 / -12,42, noord v 7,7 / 13,8 / 13,8 / 7,6; de eerste travee begint achter de westwerkvleugels.
const BAYS=[-10.35,-5.5,0,5.5,11.45],SOUTH=[-12.55,-13.6,-13.6,-12.42],NORTH=[7.7,13.8,13.8,7.6],AE=nap(41.2),AR=nap(43.75),HK=.95;
const aisles=[];
for(let i=0;i<4;i++){const u0=BAYS[i],u1=BAYS[i+1],K=(AR-AE)/((u1-u0)/2);
  aisles.push(roofed(rect(u0,SOUTH[i],u1,VC),[[0,AE,HK],[1,AE,K],[3,AE,K]]),roofed(rect(u0,VC,u1,NORTH[i]),[[1,AE,K],[2,AE,HK],[3,AE,K]]))}
// Lage aanbouw met lessenaarsdak aan de noordkant van de eerste travee (BAG u -8,03 .. -5,5, v 7,7 .. 12,4; AHN en 3D BAG: van
// NAP +34,3 aan de westgevel tot +35,8 tegen de zijbeuk, 30 graden).
const leanTo=roofed(rect(-8.03,7.7,-5.5,12.4),[[3,nap(34.3),.58]]);
// Kapellen (foto van het noordoosten, AHN, BAG): een veelhoekige kapel voor de oostmuur van de derde noordtravee en een
// kleinere voor de oostmuur van de vierde; goot op NAP +36,4, schilddakje van 55 graden (3D BAG 55..56) tot de muur.
const chapelA=roofed([[5.45,8.3],[7.4,8.3],[8.6,9.5],[8.6,11.5],[7.4,12.7],[5.45,12.7]],[0,1,2,3,4].map(i=>[i,nap(36.4),1.43]));
const chapelB=roofed([[11.4,2.6],[12.5,2.6],[13.3,3.4],[13.3,5.6],[12.5,6.4],[11.4,6.4]],[0,1,2,3,4].map(i=>[i,nap(36.4),1.43]));
// Steunbeer op de noordoosthoek van de vierde noordtravee (foto van het noordoosten).
const nButtress=diagButtress([11.45,7.6],45,.9,.8,nap(39.0));

// ---------- westwerk ----------
// Toren (BAG en AHN: u -20,5 .. -10,35, v -7,25 .. 2,75): muren tot NAP +55,5 met een borstwering van 1,0 m rond een plat dak op
// +54,6. Spits (1994, 17 m): achtzijdig, op het AHN-DSM per 0,5 m: van 3,7 m uit het hart op het dak naar 1,2 m op NAP +65,2
// (77 graden), daarboven steiler naar de top op +72,3, met de bol tot +73,4 (AHN-piek 73,8 met het kruis).
const TB=[-20.5,-7.25,-10.35,2.75],TC=[-15.42,-2.3],TT=nap(55.5),TR=nap(54.6);
const shaft=prism(rect(...TB),B,TT).subtract(prism(rect(TB[0]+1,TB[1]+1,TB[2]-1,TB[3]-1),TR,TT+1));
const spireLow=hull([...oct(TC,3.7,TR-.05),...oct(TC,1.2,nap(65.2))]);
const spireTop=hull([...oct(TC,1.2,nap(65.15)),[TC[0],TC[1],nap(72.3)]]);
const ball=hull([[TC[0],TC[1],nap(72.0)],...oct(TC,.6,nap(72.65)),[TC[0],TC[1],nap(73.4)]]);
// Vleugels naast de toren (AHN en 3D BAG): zadeldak met de nok dwars op de as op u -15,25 op NAP +49,0, goten op +45,1 (37,5
// graden); topgevels op de noord- en zuidgevel, de westhoeken schuin afgesneden (BAG), waar de goot schuin oploopt.
const WE=nap(45.1),WK=(nap(49.0)-WE)/5.15;
const wingN=roofed([[-20.4,2.75],[-10.35,2.75],[-10.35,7.5],[-15.25,7.5],[-20.4,4.6]],[[1,WE,WK],[4,WE,WK]]);
const wingS=roofed([[-20.4,-9.4],[-20.4,-7.25],[-10.35,-7.25],[-10.35,-12.45],[-15.3,-12.45]],[[0,WE,WK],[2,WE,WK]]);
// Portiek met zuilen voor de toren (BAG u -23,8 .. -20,4, v -4,96 .. 0,25): schilddak van 27 graden van NAP +35,0 tot +36,4
// tegen de toren (3D BAG); de open zuilengang als nis met een schuin plafond, trappen in twee treden tot NAP +31,4 (AHN-DTM).
const porch=roofed(rect(-23.8,-4.96,-20.4,.25),[[0,nap(35.0),.53],[2,nap(35.0),.53],[3,nap(35.0),.53]]);
const steps=union([prism(rect(-26.2,-6.4,-23.7,1.7),B,.5),prism(rect(-25.2,-5.6,-23.7,.9),B,1.0)]);

// ---------- koor ----------
// Koor (BAG: wanden op v -6,6 en 2,07): nok op v -2,27 op NAP +46,25 (AHN 46,2..46,3; 3D BAG 46,39), 1,21 per m (50,5 graden; 3D BAG
// 50,7..51,2), goten op +41,0. Topgevel op u 18,4 .. 19,0 met een rand van 0,3 m; daarachter de vijfzijdige sluiting met een
// lager schilddak (AHN: goot circa NAP +39,4, 1,1 per m, tot +43,6 tegen de topgevel; 3D BAG 46..48 graden).
const CC=-2.27,CE=nap(41.0),CK=1.21;
const choir=roofed(rect(11.4,-6.6,18.8,2.07),[[0,CE,CK],[2,CE,CK]]);
const choirGable=roofed(rect(18.4,-6.6,19.0,2.07),[[0,CE+.3,CK],[2,CE+.3,CK]]);
const apsePoly=[[18.8,-6.6],[21.1,CC-3.6],[22.84,CC-1.75],[22.84,CC+1.75],[21.1,CC+3.6],[18.8,2.07]];
const apse=roofed(apsePoly,[0,1,2,3,4].map(i=>[i,nap(39.4),1.1]));
// Steunberen op de hoeken van de sluiting (BAG) tot NAP +38,6, in de bissectrice van de hoek.
const apseButs=[1,2,3,4].map(i=>{const [p,c,q]=[apsePoly[i-1],apsePoly[i],apsePoly[i+1]],n=(a,b)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1]);return [(b[1]-a[1])/L,-(b[0]-a[0])/L]};
  const n1=n(p,c),n2=n(c,q);return diagButtress(c,Math.atan2(n1[1]+n2[1],n1[0]+n2[0])*180/Math.PI,.9,.7,nap(38.6))});
// Dakkapellen op beide koorschilden (foto's van het zuidoosten en noordoosten; AHN-bulten op u 15,3).
const dorms=[dormer([15.3,-5.8],S,CK,CE+.8*CK),dormer([15.3,1.3],N,CK,CE+.77*CK)];
// Sacristie ten zuiden van het koor (BAG u 11,45 .. 18,26, zuidgevel v -12,71): zadeldak met de nok op v -10,2 op NAP +36,3
// (AHN, 3D BAG 36,36), 0,55 per m (29 graden; 3D BAG 31), dat noordwaarts doorloopt tot tegen de koormuur; topgevel in het oosten.
const sacristy=roofed(rect(11.45,-12.71,18.26,-6.6),[[0,nap(34.9),.55],[2,nap(34.3),.55]]);
// Berging uit 2013 tegen de zuidgevel van de vierde travee (BAG-pand 1669100000243915): plat dak op NAP +32,0 (3D BAG 31,85..32,08).
// De PDOK-reconstructie nam daar punten van de kerkmuur mee en stond tot circa 12 m hoog; het model vervangt hem als blok.
const shed=prism([[5.94,-12.3],[9.13,-12.3],[9.12,-14.56],[5.93,-14.39],[5.85,-13.6]],B,nap(32.0));

let solid=union([nave,naveGable,chimney,...aisles,leanTo,chapelA,chapelB,nButtress,shaft,spireLow,spireTop,ball,wingN,wingS,porch,steps,choir,choirGable,apse,...apseButs,...dorms,sacristy,shed]);

// ---------- gevelreliëf ----------
const cuts=[];
// Zijbeuken: per travee een hoog rondboogvenster van 2,0 m (NAP +34,2 tot +40,0) in de zuidgevel en in de noordgevel van de
// tweede en derde travee; in de noordgevel van de vierde het grote venster van 2,4 m (foto van het noordoosten).
const mid=i=>(BAYS[i]+BAYS[i+1])/2;
for(let i=0;i<4;i++)cuts.push(opening([mid(i),SOUTH[i]],S,2.0,nap(34.2),nap(40.0),{round:true}));
for(const i of [1,2])cuts.push(opening([mid(i),NORTH[i]],N,2.0,nap(34.2),nap(40.0),{round:true}));
cuts.push(opening([9.0,NORTH[3]],N,2.4,nap(33.6),nap(40.2),{round:true}));
// Westwerk: in de buitengevels van de vleugels drie rondboogvensters boven elkaar (foto's van het zuidwesten), in de toren
// het ronde venster boven de portiek (doorsnede 3,0 m, midden op NAP +39,6) en de ingang in de portiek.
for(const [z0,z1] of [[32.6,34.4],[37.1,38.9],[41.3,43.1]])cuts.push(opening([-13.1,-12.45],S,1.0,nap(z0),nap(z1),{round:true}),opening([-13.1,7.5],N,1.0,nap(z0),nap(z1),{round:true}));
{const c=[TB[0],TC[1]],z=nap(39.6),pts=[];for(let k=0;k<12;k++){const a=2*Math.PI*k/12,s=Math.cos(a),h=Math.sin(a);for(const [d,r] of [[-.1,1.5],[.35,1.15]])pts.push([c[0]+d,c[1]+s*r,z+h*r])}cuts.push(hull(pts))}
cuts.push(opening([-23.8,-2.35],W,2.8,nap(31.4),nap(34.1),{depth:1.2,arch:false}));
// Koor: spitsboogvensters in de vijf zijden van de sluiting (NAP +33,8 tot +38,6) en in beide zijwanden.
for(let i=0;i<5;i++){const p=apsePoly[i],q=apsePoly[i+1],m=[(p[0]+q[0])/2,(p[1]+q[1])/2],dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy);cuts.push(opening(m,[dy/L,-dx/L],i===2?1.8:i===0||i===4?1.2:1.5,nap(33.8),nap(38.6)))}
cuts.push(opening([15.0,-6.6],S,1.3,nap(37.0),nap(40.0)),opening([15.0,2.07],N,1.3,nap(34.0),nap(38.4)));
// Sacristie: drie rondboogvensters en een deur in de zuidgevel (foto van het zuidoosten).
for(const u of [12.5,13.9,15.3])cuts.push(opening([u,-12.71],S,.9,nap(32.2),nap(34.0),{round:true}));
cuts.push(opening([17.2,-12.71],S,1.1,nap(30.9),nap(33.3),{arch:false}));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de westwerkvleugels, de zuidgevel, de sacristie, de koorsluiting, de noordkapel en de
// noordgevel (AHN-DTM +30,3 op het Kerkplein en aan de straat tot +31,6 in de tuin ten oosten van de kerk).
const gp=[[-21.2,-8.6],[-21.2,3.6],[-13,-13.3],[-3,-14.4],[3,-14.4],[15,-13.5],[23.8,-2.3],[16,3.0],[2,14.6],[-12.5,8.3]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Sebastianuskerk Herkenbosch',origin:O,xAxis:axis,groundOffsetMetres:-.2,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.1669100000214716','NL.IMBAG.Pand.1669100000243915'],description:'Vroeggotisch mergelstenen koor met vijfzijdige sluiting (rijksmonument 28550) en bakstenen hallenkerk van de wederopbouw (1948-1949) met dwarse zadeldaken op de zijbeuken, berging tegen de zuidgevel, westwerk met brede toren en achtzijdige spits (1994), portiek, twee kapellen en sacristie; oorsprong op RD 202300/351754 in het middenschip, X-as op 13,3 graden.',realWorld:{groundNapM:G,groundNapRangeM:[30.3,31.6],naveRidgeNapM:48.0,naveRoofSlopeDeg:53.7,aisleEaveNapM:41.2,aisleRidgeNapM:43.75,choirRidgeNapM:46.25,choirEaveNapM:41.0,apseEaveNapM:39.4,sacristyRidgeNapM:36.3,wingRidgeNapM:49.0,wingEaveNapM:45.1,towerM:[10.15,10.0],towerTopNapM:55.5,spireTopNapM:72.3,ballTopNapM:73.4,built:'koor XIII-XIV, schip en westwerk 1948-1949 (Harry Koene, Frits Peutz), spits 1994'},sources:['https://nl.wikipedia.org/wiki/Sint-Sebastianuskerk_(Herkenbosch)','https://monumentenregister.cultureelerfgoed.nl/monumenten/28550','https://commons.wikimedia.org/wiki/Category:St._Sebastianuskerk_Herkenbosch','https://www.openstreetmap.org/way/286863186','https://www.wikidata.org/wiki/Q14855672','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1669100000214716','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
