import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Martinuskerk in Herwen (gemeente Zevenaar), Keurbeek 9, rijksmonument 515549; neogotische hallenkerk van A. Tepe (1904-1905)
// met een ingebouwde noordnoordwestelijke toren. Eén BAG-pand (0196100000338322) voor de kerk en het lage parochiehuis aan de
// westkant. De kerk heeft één groot zadeldak van 45 graden over schip en zijbeuken (15,4 m breed), met aan de voorkant steile
// schilden boven de afgeschuinde hoeken van de zijbeuken, twee dakkapellen per zijde, een topgevel waar het schip overgaat in
// het smallere, steile koordak met driezijdige apsis, aan de oostkant een zijkapel onder een tentdak met schoorsteen en aan
// de westkant de sacristie als verlengde zijbeuk met een eigen nok (register: vijf traveeën, twee dakkapellen per dakvlak). De toren (6,3 m in het vierkant) heeft hoekberen, een spitsboogportaal
// met een groot maaswerkvenster, twee lancetten per zijde, twee galmgaten per zijde, een kroonlijst en een achtzijdige
// naaldspits met vier wijzerplaatgevels en hoekpinakels; in de hoek tussen toren en westelijke zijbeuk staat een rond
// traptorentje met een kegeldak (foto's Commons 2011-2015).
// Gebouwstelsel: u langs de nok naar het koor (-73,8 graden in RD, evenwijdig aan de BAG-gevels en de AHN-nokken), v 90 graden
// linksom (naar het oostnoordoosten); (0, 0) op RD 204311 / 433097 midden in het schip. Hoogtes in NAP; het maaiveld ligt
// rondom op NAP +13,6 tot +13,8 en aan de westkant (parochiehuis) op +14,1 tot +14,3 (AHN dtm_05m); het model staat op +13,7.
const slug='sint-martinus-kerk-herwen',G0=13.7,B=G0-.3,O=[204311,433097],deg=-73.8,rad=deg*Math.PI/180;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
// Dakvlak z = a u + b v + c; trim snijdt alles erboven weg.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top=62)=>trim(prism(poly,B,top),planes);
const lift=(planes,d)=>planes.map(([a,b,c])=>[a,b,c+d]);
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
// Dakvlak dat met helling k oploopt vanaf een goot op hoogte e langs de rand p-q, naar de kant van het punt inside.
const edgePlane=(p,q,e,k,inside)=>{const d=unit([q[0]-p[0],q[1]-p[1]]);let n=[-d[1],d[0]];
  if((inside[0]-p[0])*n[0]+(inside[1]-p[1])*n[1]<0)n=[-n[0],-n[1]];return [k*n[0],k*n[1],e-k*(p[0]*n[0]+p[1]*n[1])]};
// Blinde nissen (zie generate-sint-andreaskerk-groessen.mjs): het profiel (s, z) op het gevelvlak loopt aan de achterkant
// evenveel omlaag als de nis diep is, zodat het plafond onder 45 graden de muur in loopt. Spitsboog met een top van minstens 60 graden.
const pointed=(w,z0,z1)=>{const r=w/2,h=Math.min(r*1.4,z1-z0-.2);return [[-r,z0],[r,z0],[r,z1-h],[r*.6,z1-h*.3],[0,z1],[-r*.6,z1-h*.3],[-r,z1-h]]};
const disc=(r,zc)=>Array.from({length:12},(_,k)=>[r*Math.cos(k*Math.PI/6),zc+r*Math.sin(k*Math.PI/6)]);
const niche=([u,v],n,prof,depth=.35,front=.15)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
// Steunbeer op de muurlijn (u, v) met buitennormaal n: breedte w, uitsprong d, tot z1 aan de muur en z2 aan de voorkant.
const buttress=([u,v],n,w,d,z1,z2)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [e,z] of [[-.3,z1],[d,z2]])for(const zz of [B,z])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],zz]);return hull(p)};
const box=(u0,v0,u1,v1,z0,z1)=>prism(rect(u0,v0,u1,v1),z0,z1);
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
const outN=(p,q,inside)=>{const [a,b]=edgePlane(p,q,0,1,inside);return [-a,-b]};

// ---------------- Schip en zijbeuken onder één dak ----------------
// BAG: westgevel v = -4,36, oostgevel v = 11,0, voorgevel u = -13,82 met afgeschuinde hoeken naar (-11,91, -4,36) en
// (-11,85, 11,0); het dak eindigt op u = 12,1 (AHN). Zadeldak (AHN-vlakfit over 26 m, rms 0,2 m): nok op v = 3,31 en NAP +31,75,
// helling 1,00 aan beide kanten (3D BAG 1,02), goten op NAP +24,05. Voor de zijbeuken lopen steile schilden (helling 2,2; AHN
// en 3D BAG) vanaf een goot op NAP +23,8 omhoog; achter de toren loopt de nok door tot de voorgevel.
const RV=3.31,RZ=31.75,NV0=-4.36,NV1=11.0,FU=-13.82,NU1=12.1;
const naveRoof=[[0,1,RZ-RV],[0,-1,RZ+RV]];
const cW0=[FU,-3.05],cW1=[-11.91,NV0],cE0=[FU,9.8],cE1=[-11.85,NV1],IN=[0,RV];
const navePoly=[cW0,cW1,[NU1,NV0],[NU1,NV1],cE1,cE0];
const frontPlanes=[edgePlane(cW0,cE0,23.8,2.2,IN),edgePlane(cW0,cW1,23.8,2.2,IN),edgePlane(cE0,cE1,23.8,2.2,IN)];
const nave=union([roofed(navePoly,[...naveRoof,...frontPlanes]),roofed(rect(FU,.14,NU1,6.46),naveRoof)]);
// Topgevel tussen schip en koor met een deklijst die 0,35 m boven de dakvlakken uitkomt (foto's 2011, 2015).
const naveGable=roofed(rect(NU1-.4,NV0,NU1,NV1),lift(naveRoof,.35));
// Dakkapellen: twee per zijde op u = -4,3 en 5,3 (AHN: verhogingen tot 1,9 m boven het dakvlak), 1,4 m breed met een
// zadeldakje tot NAP +27,1 (foto's).
const dormer=(u,side)=>{const [v0,v1]=side<0?[-3.7,-1.0]:[7.6,10.3];return roofed(rect(u-.7,v0,u+.7,v1),[[1.6,0,27.1-1.6*u],[-1.6,0,27.1+1.6*u]])};
const dormers=union([dormer(-4.3,-1),dormer(5.3,-1),dormer(-4.3,1),dormer(5.3,1)]);
// Steunberen tussen de vijf traveeën (travee circa 4,8 m; foto's) en op de hoeken van de afgeschuinde voorkant.
const bayU=[-9.4,-4.6,.2,5.0,9.8],buttU=[-7.0,-2.2,2.6,7.4];
const naveButt=union([...buttU.flatMap(u=>[buttress([u,NV0],S,.9,.7,G0+8.2,G0+7.0),buttress([u,NV1],N,.9,.7,G0+8.2,G0+7.0)]),
  buttress(cW0,[-1,-.6],.9,.7,G0+8.2,G0+7.0),buttress(cW1,[-.4,-1],.9,.7,G0+8.2,G0+7.0),
  buttress(cE0,[-1,.6],.9,.7,G0+8.2,G0+7.0),buttress(cE1,[-.4,1],.9,.7,G0+8.2,G0+7.0)]);
const naveCuts=[];
for(const u of bayU){naveCuts.push(niche([u,NV0],S,pointed(1.4,G0+2.8,G0+8.8)),niche([u,NV1],N,pointed(1.4,G0+2.8,G0+8.8)))}
naveCuts.push(niche([FU,8.1],W,pointed(1.2,G0+2.5,G0+8.6)),niche([FU,-2.4],W,pointed(1.0,G0+2.5,G0+8.6)),
  niche(mid(cW0,cW1),outN(cW0,cW1,IN),pointed(.9,G0+2.8,G0+8.0)),niche(mid(cE0,cE1),outN(cE0,cE1,IN),pointed(.9,G0+2.8,G0+8.0)));

// ---------------- Sacristie: verlengde westelijke zijbeuk (u = 12,1 tot 16,98) ----------------
// BAG: tot u = 16,98 met een afgeschuinde zuidwesthoek. Het westelijke dakvlak van het schip loopt door tot een nok op
// v = -2,4 en NAP +26,05, daarna een vlak met helling 0,9 naar de koormuur (goot NAP +24,4) en een schild met helling 1,26
// naar het zuiden (AHN-vlakfit).
const aW0=[15.57,NV0],aW1=[16.98,-2.97],AIN=[14,-2];
const aislePoly=[[NU1-.2,NV0],aW0,aW1,[16.98,-.47],[NU1-.2,-.47]];
const aisle=roofed(aislePoly,[naveRoof[0],[0,-.9,24.4-.9*.47],[-1.26,0,23.8+1.26*16.98],edgePlane(aW0,aW1,23.8,1.26,AIN)]);
const aisleButt=union([buttress(aW0,[.4,-1],.9,.7,G0+8.0,G0+6.8),buttress(aW1,[1,-.4],.9,.7,G0+8.0,G0+6.8)]);
naveCuts.push(niche([13.9,NV0],S,pointed(1.3,G0+2.8,G0+8.6)),niche(mid(aW0,aW1),outN(aW0,aW1,AIN),pointed(.9,G0+2.8,G0+7.8)),
  niche([16.98,-1.72],E,pointed(1.0,G0+2.8,G0+7.8)));

// ---------------- Koor met driezijdige apsis ----------------
// BAG: v = -0,47 tot 7,18, apsis tot u = 21,93. Steil zadeldak (AHN-vlakfit: helling 2,10 en 2,16, 3D BAG 2,15-2,17), nok op
// v = 3,33 en NAP +31,5, goten op NAP +23,4; de apsisvlakken lopen met helling 2,1 op naar de nok (AHN).
const CV0=-.47,CV1=7.18,CR=3.33,CZ=31.5,CK=2.13,CIN=[16,CR];
const apse=[[19.72,CV0],[21.93,1.72],[21.93,4.95],[19.73,CV1]];
const choirPoly=[[NU1-.3,CV0],...apse,[NU1-.3,CV1]];
const apsePlanes=apse.slice(0,-1).map((p,i)=>edgePlane(p,apse[i+1],23.4,2.1,CIN));
const choir=roofed(choirPoly,[[0,CK,CZ-CK*CR],[0,-CK,CZ+CK*CR],...apsePlanes]);
const choirButt=union(apse.map((p,i)=>{const n=i===0?[.3,-1]:i===3?[.3,1]:[1,i===1?-.45:.45];return buttress(p,n,.9,.8,G0+7.6,G0+6.4)}));
const choirCuts=apse.slice(0,-1).map((p,i)=>niche(mid(p,apse[i+1]),outN(p,apse[i+1],CIN),pointed(1.1,G0+2.6,G0+8.0)));
choirCuts.push(niche([18.35,CV0],S,pointed(1.0,G0+2.6,G0+7.8)));

// ---------------- Zijkapel aan de oostkant ----------------
// BAG: u = 12,25 tot 19,27, v tot 12,27, met een driezijdige uitbouw op u = 12,25 tot 15,49 tot v = 13,43. Tentdak met een
// korte nok op v = 9,7 en NAP +29,0 (AHN, 3D BAG hellingen 1,7-1,9), goten op NAP +23,6, en een schoorsteen op de top tot
// NAP +30,2 (AHN 29,9; foto 2011). De uitbouw krijgt een schilddakje tegen de kapelmuur (AHN onder bomen; geschat).
const SU0=12.25,SU1=19.27,SV1=12.27,SE=23.6;
const chapelPoly=rect(SU0-.3,CV1-.2,SU1,SV1);
const chapel=union([prism(chapelPoly,B,SE),hull([...at(chapelPoly,SE),[15.9,9.7,29.0],[16.5,9.7,29.0]]),box(15.75,9.25,16.65,10.15,26,30.2)]);
const bayPoly=[[SU0,SV1-.1],[15.49,SV1-.1],[14.46,13.43],[13.04,13.43],[SU0,12.44]];
const chapelBay=union([prism(bayPoly,B,21.0),hull([...at(bayPoly,21.0),[13.2,SV1-.1,22.3],[14.4,SV1-.1,22.3]])]);
const chapelCuts=[niche([17.4,SV1],N,pointed(1.0,G0+2.5,G0+6.5)),niche([SU1,9.7],E,pointed(1.2,G0+2.5,G0+6.8)),niche([13.75,13.43],N,pointed(.9,G0+1.0,G0+4.6))];

// ---------------- Parochiehuis aan de westkant (laag, 1987 en 1932, in hetzelfde BAG-pand) ----------------
// Schilddak over u = -13,77 tot -1,03, v = -14,0 tot -8,19: nok op v = -11,1 en NAP +20,65, goten op NAP +17,0, zijvlakken
// helling 1,26 en schilden 1,71 (AHN, 3D BAG). Daartussen en erachter platte daken op NAP +17,75, +17,3 en +16,7 (AHN), en
// tegen de westgevel van het schip een schoorsteen tot NAP +27,8 (AHN; foto 2015).
const hall=roofed(rect(-13.77,-14.0,-1.03,-8.19),[[0,1.26,17+1.26*14.0],[0,-1.26,17-1.26*8.19],[1.71,0,17+1.71*13.77],[-1.71,0,17-1.71*1.03]]);
const flats=union([prism([[-11.6,NV0+.3],[-11.6,-8.3],[-1.03,-8.3],[-1.03,-9.8],[5.0,-9.8],[5.0,NV0+.3]],B,17.75),
  box(4.9,-7.83,8.44,NV0+.3,B,17.3),box(8.3,-5.62,11.92,NV0+.3,B,16.7),box(3.75,-5.2,4.75,NV0+.2,B,27.8)]);
const hallCuts=[...[-11.5,-8.5,-5.5,-2.8].map(u=>niche([u,-14.0],S,pointed(1.2,G0+.9,G0+2.6),.3)),niche([-13.77,-11.1],W,pointed(1.4,G0+.1,G0+2.5),.35)];

// ---------------- Toren ----------------
// BAG: u = -18,07 tot -11,75 (2 m in het schip), v = 0,14 tot 6,46; hart op (-14,91, 3,30), waar ook de spitstop in het AHN
// staat. Kern 5,5 m in het vierkant met hoekberen tot de BAG-lijn tot NAP +40,0; kroonlijst tot NAP +41,0 (AHN: 40,7-41,3 vlak
// binnen de muren). Spits: van de kroonlijst naar een achtkant van 4,6 m over de vlakken op NAP +42,5 en dan een achtzijdige
// naald tot NAP +59,3 (AHN-top 59,1 op 0,5 m; de omhullende per straal past binnen 0,5 m). Op elke zijde een wijzerplaatgevel
// tot NAP +44,4 en op de hoeken pinakels (foto's 2011, 2015).
const TC=[-14.91,3.30],TH=2.75,TB=3.16,TTOP=41.0;
const tRect=(h)=>rect(TC[0]-h,TC[1]-h,TC[0]+h,TC[1]+h);
const core=prism(tRect(TH),B,TTOP-.4);
const corners=[[-1,-1],[1,-1],[1,1],[-1,1]];
const tButt=union(corners.map(([a,b])=>{const u0=TC[0]+a*TB,v0=TC[1]+b*TB,u1=TC[0]+a*(TB-1.17),v1=TC[1]+b*(TB-1.17);return box(Math.min(u0,u1),Math.min(v0,v1),Math.max(u0,u1),Math.max(v0,v1),B,40.0)}));
const cornice=hull([...at(tRect(TH),TTOP-.4),...at(tRect(TH+.3),TTOP)]);
const oct=(r,z)=>at(circle(TC,r/Math.cos(Math.PI/8),8,Math.PI/8),z);
const SPB=42.5,SPT=59.3,SPA=2.3;
const broach=hull([...at(tRect(TH+.3),TTOP-.01),...oct(SPA,SPB)]);
const needle=hull([...oct(SPA,SPB-.01),[TC[0],TC[1],SPT]]);
const faces=[[W,[TC[0]-TH,TC[1]]],[E,[TC[0]+TH,TC[1]]],[S,[TC[0],TC[1]-TH]],[N,[TC[0],TC[1]+TH]]];
const gablets=union(faces.map(([n])=>{const t=[-n[1],n[0]],p=[];for(const [s,z] of [[-1.95,TTOP],[1.95,TTOP],[0,44.2]])for(const r of [TH+.3,1.6])p.push([TC[0]+n[0]*r+t[0]*s,TC[1]+n[1]*r+t[1]*s,z]);return hull(p)}));
const pinnacles=union(corners.map(([a,b])=>{const u=TC[0]+a*2.6,v=TC[1]+b*2.6,r=rect(u-.45,v-.45,u+.45,v+.45);return union([prism(r,TTOP-.01,42.2),hull([...at(r,42.2),[u,v,43.6]])])}));
// Gevelopeningen als nissen. Voorkant (u = -17,66): spitsboogportaal, groot maaswerkvenster, twee rozetten. Zijkanten: een
// blind spitsboogveld naast het traptorentje. Alle zichtbare zijden: twee lancetten (12,8-18 m) en twee galmgaten (19,3-25,2 m).
const tCuts=[];
const fp=([n,c],s)=>[c[0]+(-n[1])*s,c[1]+n[0]*s];
for(const f of faces){const [n]=f;
  for(const s of [-1.15,1.15])tCuts.push(niche(fp(f,s),n,pointed(1.2,G0+19.3,G0+25.2),.45));
  if(n!==E)for(const s of [-.75,.75])tCuts.push(niche(fp(f,s),n,pointed(.8,G0+12.8,G0+18.0)));
}
tCuts.push(niche(fp(faces[0],0),W,pointed(2.2,G0+.2,G0+4.4),.45),niche(fp(faces[0],0),W,pointed(2.6,G0+5.0,G0+11.0),.4),
  niche(fp(faces[0],-1.55),W,disc(.42,G0+10.4)),niche(fp(faces[0],1.55),W,disc(.42,G0+10.4)),
  niche(fp(faces[2],-1.0),S,pointed(1.5,G0+4.2,G0+10.4),.3),niche(fp(faces[3],1.0),N,pointed(1.5,G0+4.2,G0+10.4),.3));
const tower=union([union([core,tButt]).subtract(union(tCuts)),cornice,broach,needle,gablets,pinnacles]);
// Rond traptorentje (diameter 2,2 m) in de hoek van toren en westelijke zijbeuk, met kroonlijst op NAP +26,6 en een kegeldak
// tot NAP +30,0 (AHN 29,8; foto's 2011, 2015).
const TT=[-14.2,-.75];
const turret=union([prism(circle(TT,1.1,16),B,26.3),hull([...at(circle(TT,1.1,16),26.3),...at(circle(TT,1.3,16),26.6)]),hull([...at(circle(TT,1.3,16),26.6),[TT[0],TT[1],30.0]])]);

const church=union([nave,naveGable,dormers,naveButt,aisle,aisleButt,choir,choirButt,chapel,chapelBay]).subtract(union([...naveCuts,...choirCuts,...chapelCuts]));
const annex=union([hall,flats]).subtract(union(hallCuts));
const solid=union([church,annex,tower,turret]).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,9 m buiten de gevels (modelcoördinaten): voor de toren en de voorgevel, langs beide langsgevels, de
// zijkapel en de apsis. Het laagste (NAP +13,6-13,7, voorkant en oostkant) bepaalt de hoogte.
const gp=[[-18.9,3.3],[-14.6,8.3],[-14.6,-4.0],[-8,-14.8],[-3,-14.8],[14,-5.1],[18.3,-1.2],[22.7,3.3],[17.5,13.0],[8,11.8],[0,11.8],[-8,11.8]];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Martinuskerk Herwen',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0196100000338322'],
  description:'Sint-Martinuskerk in Herwen (A. Tepe, 1904-1905): neogotische hallenkerk onder één zadeldak met steile schilden boven de afgeschuinde zijbeukhoeken, dakkapellen, steunberen en spitsboogvensters als nissen, topgevel naar het steile koor met driezijdige apsis, zijkapel met tentdak en schoorsteen, sacristie als verlengde westelijke zijbeuk, laag parochiehuis met schilddak en platte daken, en een toren met hoekberen, portaal, maaswerkvenster, lancetten en galmgaten, kroonlijst, wijzerplaatgevels, pinakels en achtzijdige naaldspits, met een rond traptorentje; oorsprong midden in het schip, x-as langs de nok naar het koor.',
  realWorld:{groundNapM:G0,groundNapRangeM:[13.6,14.3],naveRidgeNapM:RZ,naveEavesNapM:24.05,naveRoofPitchDeg:45,choirRidgeNapM:CZ,choirEavesNapM:23.4,sideChapelRidgeNapM:29.0,annexRidgeNapM:20.65,towerCorniceNapM:TTOP,spireOctagonNapM:SPB,spireTopNapM:SPT,turretTopNapM:30.0,towerM:[6.32,6.32],naveWidthM:+(NV1-NV0).toFixed(2),lengthM:+(21.93+18.07).toFixed(2),built:'1904-1905',architect:'A. Tepe'},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/515549','https://www.openstreetmap.org/way/281450010','https://commons.wikimedia.org/wiki/Category:Sint_Martinus_(Herwen)','https://commons.wikimedia.org/wiki/File:Rijnwaarden,_Herwen_RM_515549_St._Martinuskerk_01.JPG','https://commons.wikimedia.org/wiki/File:Rijnwaarden,_Herwen_RM_515549_St._Martinuskerk_02.JPG','https://commons.wikimedia.org/wiki/File:Rijnwaarden,_Herwen_RM_515549_St._Martinuskerk_03.JPG','https://commons.wikimedia.org/wiki/File:Herwen,_de_Sint_Martinuskerk_RM515549_foto4_2015-08-20_11.19.jpg','https://commons.wikimedia.org/wiki/File:Herwen,_kerk_foto3_2011-02-09_11.10.jpg','https://commons.wikimedia.org/wiki/File:Catholic_Martinus_church_with_cemetry_at_Herwen_-_panoramio.jpg','https://commons.wikimedia.org/wiki/File:Martinuskerk_Herwen.JPG','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0196100000338322','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
