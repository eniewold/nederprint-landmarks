import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Hubertuskerk in Ooij (gemeente Berg en Dal), Kerkdijk 24, gemeentelijk monument (12088). Driebeukige neogotische
// pseudobasiliek van C.J.H. Franssen, in 1906 in gebruik genomen als vervanger van een waterstaatskerk; na oorlogsschade
// hersteld, de toren is van 1955 (Reliwiki). BAG-pand 0282100000004704 (bouwjaar 1905) omvat de hele kerk met toren en
// sacristieën; de pastorie (0282100000004703) staat 5 m ten zuiden van de kerk los.
// Opbouw (AHN dsm_05m/dtm_05m, 3D BAG LoD2.2, BAG-contour, luchtfoto, foto's): één doorlopend dak over schip en zijbeuken
// met een knik (53 graden boven het schip, 36 graden boven de zijbeuken), nok NAP +30,65, goten NAP +21,2; per zijbeuk twee
// dwarse topgevels met een groot spitsboogvenster; een smaller koor met driezijdige sluiting naar het westen (goot NAP +25,0)
// met lage sacristieën ernaast; een dakruiter op de nok boven de overgang van schip naar koor; dakkapellen; en de toren van
// 1955 voor de oostgevel aan de dijk, met steunberen, vier topgevels en een achtzijdige naaldspits tot NAP +50,5.
// Gebouwstelsel: u langs de kerk naar het oosten (5,39 graden in RD: BAG-zijgevels), v 90 graden linksom (noord);
// (u, v) = (0, 0) op RD 193007,5 / 429600,0. De as van schip en toren ligt op v = -0,05. Hoogtes in NAP.
// Het maaiveld loopt van NAP +11,2 aan de koorkant (west) op tot NAP +14,2 voor de toren op de Kerkdijk (AHN dtm_05m);
// het model staat op NAP +11,2 en de onderbouw van de toren zit 3 m in de dijk.
const slug='sint-hubertuskerk-ooij',deg=5.39,rad=deg*Math.PI/180,G0=11.2,B=G0-.3,U0=0,VC=-.05;
const C0=[193007.5,429600.0],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+VC*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+VC*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z <= a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
// Zadeldak met de nok evenwijdig aan u op v = vc (helling k) of evenwijdig aan v op u = uc.
const ridgeV=(vc,z,k,dz=0)=>[[0,k,z+dz-k*vc],[0,-k,z+dz+k*vc]],ridgeU=(uc,z,k,dz=0)=>[[k,0,z+dz-k*uc],[-k,0,z+dz+k*uc]];
const ring=(r,z)=>rect(...r).map(([x,y])=>[x,y,z]);

// Schip en zijbeuken (BAG: zijgevels op v = 8,68 en -8,79, oostgevel op u = 16,15, westgevel van de zijbeuken op u = -12,2).
// Pseudobasiliek onder één dak: middenvlakken van 53,1 graden van de nok op NAP +30,65 (3D BAG 30,73, AHN 30,6) tot de knik
// op 5,1 m uit de as op NAP +23,85 (AHN 23,8-24,0), daarna zijbeukvlakken van 36 graden tot de goten op NAP +21,2 (3D BAG
// 21,1-21,3).
const ZR=30.65,ZK=23.85,K=(ZR-ZK)/5.1,ZE=21.2,HW=8.73,KA=(ZK-ZE)/(HW-5.1),VN=VC+HW,VS=VC-HW,UE=16.2,UW=-12.2;
const mainPl=ridgeV(VC,ZR,K),aislePl=[[0,-KA,ZK+KA*(VC+5.1)],[0,KA,ZK-KA*(VC-5.1)]];
const knik=(r,dz=0)=>union([trim(prism(r,B,ZR+2),ridgeV(VC,ZR,K,dz)),trim(prism(r,B,ZR+2),[[0,-KA,ZK+dz+KA*(VC+5.1)],[0,KA,ZK+dz-KA*(VC-5.1)]])]);
const nave=knik(rect(UW,VS,UE,VN));
// Twee dwarse topgevels per zijbeuk (3D BAG, AHN): 5,6 m breed rond u = -4,75 en 8,85, goot NAP +21,2, nok NAP +24,7
// (3D BAG 24,7-24,85, AHN 24,5), 51 graden; met een deklijst van 0,3 m boven het dak op de gevel.
const GU=[-4.75,8.85],GH=2.8,ZG=24.7,KG=(ZG-ZE)/GH;
const gables=union(GU.flatMap(u=>[trim(prism(rect(u-GH,VC+4.3,u+GH,VN),B,ZG+1),ridgeU(u,ZG,KG)),trim(prism(rect(u-GH,VS,u+GH,VC-4.3),B,ZG+1),ridgeU(u,ZG,KG)),
  trim(prism(rect(u-GH,VN-.55,u+GH,VN),B,ZG+1.5),ridgeU(u,ZG,KG,.3)),trim(prism(rect(u-GH,VS,u+GH,VS+.55),B,ZG+1.5),ridgeU(u,ZG,KG,.3))]));
// Deklijst op de oostgevel (zijbeuken en schip naast de toren).
const eastCoping=knik(rect(UE-.55,VS,UE,VN),.3);
// Gootlijst op een kraag van 0,3 m onder 45 graden langs de zijbeukmuren tussen de topgevels (rondboogfries op de foto's).
const corniceAlong=(u0,u1,side)=>{const v=side>0?VN:VS,p=[];for(const u of [u0,u1])for(const [d,dz] of [[0,-.6],[.3,-.3],[.3,0],[-.1,0],[-.1,-.6]])p.push([u,v+side*d,ZE+dz]);return hull(p)};
const cornices=union([1,-1].flatMap(s=>[corniceAlong(UW,GU[0]-GH,s),corniceAlong(GU[0]+GH,GU[1]-GH,s),corniceAlong(GU[1]+GH,UE,s)]));

// Koor (BAG: 9,7 m breed tussen de muren op v = 4,85 uit de as) met het doorlopende middendak (goot NAP +24,2) en een
// driezijdige sluiting naar het westen (BAG-contour: 3,6 m brede kopzijde op u = -21,05, schuine zijden naar u = -18,55 op
// 4,1 m uit de as), goot NAP +25,0 (3D BAG 24,9-25,2) en drie dakschilden van 53 graden.
const ZA=25.0,UJ=-18.55,UF=-21.05;
const apsePoly=[[UJ,VC+4.1],[UF,VC+1.8],[UF,VC-1.8],[UJ,VC-4.1]];
const facePlane=(p,q)=>{const e=unit([q[0]-p[0],q[1]-p[1]]);let n=[e[1],-e[0]];const m=[(p[0]+q[0])/2-(UJ+UF)/2,(p[1]+q[1])/2-VC];if(n[0]*m[0]+n[1]*m[1]<0)n=[-n[0],-n[1]];
  return [-K*n[0],-K*n[1],ZA+K*(p[0]*n[0]+p[1]*n[1])]};
const apsePl=[facePlane(apsePoly[0],apsePoly[1]),facePlane(apsePoly[1],apsePoly[2]),facePlane(apsePoly[2],apsePoly[3])];
const choir=trim(prism([[UW+.1,VC-4.85],[UW+.1,VC+4.85],[UJ,VC+4.85],...apsePoly,[UJ,VC-4.85]],B,ZR+2),[...mainPl,...apsePl]);
// Sacristieën naast het koor (BAG, 3D BAG): zadeldaken van 52 graden met de nok evenwijdig aan het koor op NAP +20,9, goten
// NAP +18,2; de noordelijke met een schild aan de westkant vanaf NAP +19,15, de zuidelijke met een topgevel.
const KS=1.28;
const sacristies=union([
  trim(prism(rect(-18.65,VC+4.7,UW+.1,VN),B,22),[...ridgeV(6.65,20.88,KS),[1.2,0,19.15+1.2*18.65]]),
  trim(prism(rect(-18.3,VS,UW+.1,VC-4.7),B,22),ridgeV(-6.8,20.9,KS))]);

// Dakruiter op de nok boven de overgang van schip naar koor (u = -12,0; AHN 34,4 op de lantaarn): een vierkante voet over de
// nok, een achtzijdige lantaarn van 1,6 m tot NAP +34,4, een kraag en een achtzijdige naaldspits tot NAP +39,0 (foto's).
const DU=-12.0,oct=(r,z)=>circle([DU,VC],r,8,Math.PI/8).map(([x,y])=>[x,y,z]);
const ridgeTurret=union([prism(rect(DU-.8,VC-.8,DU+.8,VC+.8),ZR-1.5,ZR+.95),hull([...oct(.8,ZR+.9),...oct(.8,34.4)]),hull([...oct(.8,34.35),...oct(1.0,34.55)]),
  hull([...oct(1.0,34.5),[DU,VC,39.0]])]);

// Toren (1955) voor de oostgevel: schacht van 4,7 m (AHN-omhullende boven de nok, BAG-voorgevel met steunberen op u = 21,6),
// as op u = 18,75 (AHN-top), tot de goot van vier topgevels op NAP +38,2, topgevels tot NAP +40,3 (AHN 39,5-40,4), en een
// achtzijdige naaldspits tot NAP +50,5 (AHN 50,5). De schacht loopt onderin door tot in de oostgevel.
const TC=[18.75,0],TH=2.35,TW=[TC[0]-TH,TC[1]-TH,TC[0]+TH,TC[1]+TH],ZT=38.2,ZTG=40.3,KT=(ZTG-ZT)/TH;
const towerOct=(r,z)=>circle(TC,r,8,Math.PI/8).map(([x,y])=>[x,y,z]);
const tower=union([prism(rect(UE-.2,TW[1],TW[2],TW[3]),B,ZR+1),prism(rect(...TW),ZR,ZT),
  trim(prism(rect(...TW),ZT-.3,ZTG+1),ridgeV(TC[1],ZTG,KT)),trim(prism(rect(...TW),ZT-.3,ZTG+1),ridgeU(TC[0],ZTG,KT)),
  hull([...towerOct(1.75,38.6),[TC[0],TC[1],50.5]])]);

// Steunberen: per stap een hull van de doorsnede (breedte w, uitsprong p) met afzaten onder 45 graden.
const pier=([u,v],n,w,steps)=>{const t=[-n[1],n[0]],parts=[];
  const sec=(p,z)=>[[-w/2,-.1],[w/2,-.1],[w/2,p],[-w/2,p]].map(([s,q])=>[u+t[0]*s+n[0]*q,v+t[1]*s+n[1]*q,z]);
  for(let i=0;i<steps.length;i++){const [p,z0,z1]=steps[i],next=steps[i+1]?steps[i+1][0]:0;
    parts.push(hull([...sec(p,z0),...sec(p,z1),...sec(Math.max(next,.02),z1+Math.max(p-next,.02))]))}
  return union(parts)};
// Zijbeuken: steunberen van 0,9 m op de travéegrenzen naast de topgevels en tussen de vensters, 0,75 m uit de muur tot
// NAP +15,3 en 0,45 m tot NAP +19,6 (foto's).
const bayU=[-7.55,-1.95,2.1,6.05,11.65],aisleSteps=[[.75,B,15.3],[.45,15.3,19.6]];
const piers=[];
for(const u of bayU){piers.push(pier([u,VN],[0,1],.9,aisleSteps),pier([u,VS],[0,-1],.9,aisleSteps))}
// Hoeken van de oostgevel: een steunbeer op de zijgevel en een op de oostgevel.
for(const s of [1,-1]){piers.push(pier([UE-.45,s>0?VN:VS],[0,s],.9,aisleSteps),pier([UE,VC+s*(HW-.45)],[1,0],.9,aisleSteps))}
// Koorsluiting: steunberen op de vier hoeken, in de bissectrice, tot NAP +22,6.
const apseSteps=[[.75,B,17.0],[.45,17.0,22.6]];
const apseN=[0,1,2].map(k=>{const p=apsePoly[k],q=apsePoly[k+1],m=[(p[0]+q[0])/2,(p[1]+q[1])/2],e=unit([q[0]-p[0],q[1]-p[1]]);let n=[e[1],-e[0]];
  if(n[0]*(m[0]-UJ)+n[1]*(m[1]-VC)<0)n=[-n[0],-n[1]];return n});
const bis=(a,b)=>unit([a[0]+b[0],a[1]+b[1]]);
piers.push(pier(apsePoly[0],apseN[0],.9,apseSteps),pier(apsePoly[1],bis(apseN[0],apseN[1]),.9,apseSteps),pier(apsePoly[2],bis(apseN[1],apseN[2]),.9,apseSteps),pier(apsePoly[3],apseN[2],.9,apseSteps));
// Toren: op elke hoek twee steunberen van 1,0 m (voor- en zijkant), 0,5 m uit de muur tot NAP +23,1, 0,35 m tot +29,9 en
// 0,2 m tot +35,2 (foto's oost en noord; BAG-voorgevel 21,6).
const towerSteps=[[.5,B,23.1],[.35,23.1,29.9],[.2,29.9,35.2]];
for(const sv of [1,-1]){const v=TC[1]+sv*TH;
  piers.push(pier([TW[2],TC[1]+sv*(TH-.5)],[1,0],1.0,towerSteps));
  for(const u of [TW[2]-.5,TW[0]+.5])piers.push(pier([u,v],[0,sv],1.0,towerSteps));}

// Dakkapellen (luchtfoto, AHN 0,25 m, foto's noord): op het middendak drie per kant op 2,8 m uit de as boven u = -13,4,
// -4,75 en 8,8; op de zijbeuk één per kant boven u = 2,1; op de koorsluiting één. Kleine kapellen met een schilddakje.
const dormer=(u,side,vf,vb,zw,zt,zr,w)=>{const at=(s,q,z)=>[u+s,VC+side*q,z];
  return union([hull([at(-w/2,vf,zw),at(w/2,vf,zw),at(-w/2,vb,zw),at(w/2,vb,zw),at(-w/2,vf,zt),at(w/2,vf,zt),at(-w/2,vb,zt),at(w/2,vb,zt)]),
    hull([at(-w/2,vf,zt-.05),at(w/2,vf,zt-.05),at(-w/2,vb,zt-.05),at(w/2,vb,zt-.05),at(0,vf-.5,zr),at(0,vb,zr)])])};
const dormers=union([...[-13.4,-4.75,8.8].flatMap(u=>[1,-1].map(s=>dormer(u,s,3.0,1.4,26.0,27.45,28.15,1.0))),
  ...[1,-1].map(s=>dormer(2.1,s,7.6,5.2,21.5,22.95,23.7,1.1)),
  union([hull([[-20.1,VC-.55,25.8],[-20.1,VC+.55,25.8],[-18.6,VC-.55,25.8],[-18.6,VC+.55,25.8],[-20.1,VC-.55,27.2],[-20.1,VC+.55,27.2],[-18.6,VC-.55,27.2],[-18.6,VC+.55,27.2]]),
    hull([[-20.1,VC-.55,27.15],[-20.1,VC+.55,27.15],[-18.6,VC-.55,27.15],[-18.6,VC+.55,27.15],[-19.6,VC,27.9],[-18.6,VC,27.9]])])]);

// Vensters en deuren als blinde nissen met een spitsboog; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant
// evenveel verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
const pointed=(w,z0,z1)=>{const r=w/2,zs=z1-Math.sqrt(3)*r,p=[[-r,z0],[r,z0]];for(let k=0;k<=5;k++){const a=k*Math.PI/15;p.push([-r+w*Math.cos(a),zs+w*Math.sin(a)],[r-w*Math.cos(a),zs+w*Math.sin(a)])}
  p.push([0,z1]);return p};
const niche=([u,v],n,prof,depth=.35,front=.15)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
const cuts=[];
// Zijbeuken: een spitsboogvenster per travee, de grote vensters in de topgevels (foto's noord).
for(const u of [-9.9,.08,4.08,13.9])cuts.push(niche([u,VN],[0,1],pointed(1.8,15.6,20.0)),niche([u,VS],[0,-1],pointed(1.8,15.6,20.0)));
for(const u of GU)cuts.push(niche([u,VN],[0,1],pointed(2.8,14.6,23.4)),niche([u,VS],[0,-1],pointed(2.8,14.6,23.4)));
// Koorsluiting: een hoog venster in elke zijde (foto west); koor: twee kleine vensters per kant boven de sacristieën (foto noordwest).
for(let k=0;k<3;k++){const p=apsePoly[k],q=apsePoly[k+1],m=[(p[0]+q[0])/2,(p[1]+q[1])/2],e=unit([q[0]-p[0],q[1]-p[1]]);let n=[e[1],-e[0]];if(n[0]*(m[0]-UJ)+n[1]*(m[1]-VC)<0)n=[-n[0],-n[1]];
  cuts.push(niche(m,n,pointed(1.3,18.0,23.6)))}
for(const u of [-16.9,-14.0])cuts.push(niche([u,VC+4.85],[0,1],pointed(1.0,21.1,23.4),.3),niche([u,VC-4.85],[0,-1],pointed(1.0,21.1,23.3),.3));
// Sacristieën: een grote blinde boog in de langsgevel (foto noordwest) en een venster in de westgevel.
cuts.push(niche([-15.4,VN],[0,1],pointed(3.2,13.0,17.4)),niche([-15.25,VS],[0,-1],pointed(3.2,13.0,17.4)));
cuts.push(niche([-18.65,6.65],[-1,0],pointed(1.0,13.0,16.2),.3),niche([-18.3,-6.8],[-1,0],pointed(1.0,13.0,16.6),.3));
// Oostgevel: een blinde boog in elke zijbeuk naast de toren (foto oost).
for(const s of [1,-1])cuts.push(niche([UE,VC+s*5.55],[1,0],pointed(2.4,15.0,18.8)));
// Toren: deur in de oostgevel, twee kleine vensters erboven, een smal hoog venster in de zijgevels en twee galmgaten per zijde.
cuts.push(niche([TW[2],TC[1]],[1,0],pointed(1.8,13.7,17.6),.4),niche([TW[2],TC[1]],[1,0],pointed(.9,21.3,23.2),.3),niche([TW[2],TC[1]],[1,0],pointed(.9,29.2,31.2),.3));
for(const s of [1,-1])cuts.push(niche([TC[0],TC[1]+s*TH],[0,s],pointed(.9,19.0,24.2),.3));
for(const [p,n] of [[[TW[2],TC[1]],[1,0]],[[TW[0],TC[1]],[-1,0]],[[TC[0],TW[3]],[0,1]],[[TC[0],TW[1]],[0,-1]]]){const t=[-n[1],n[0]];
  for(const s of [-.55,.55])cuts.push(niche([p[0]+t[0]*s,p[1]+t[1]*s],n,pointed(.75,33.9,36.6),.3));}

const solid=union([nave,gables,eastCoping,cornices,choir,sacristies,ridgeTurret,tower,...piers,dormers])
  .subtract(union(cuts)).translate([-U0,-VC,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,5-1 m buiten de gevels (modelcoördinaten): voor de koorsluiting, langs beide zijgevels tussen de
// steunberen en voor de toren. Het laagste punt (west, NAP +11,2) bepaalt de hoogte.
const gp=[[-21.9,0],[-15.4,9.5],[-9.9,9.6],[.1,9.6],[13.9,9.6],[-15.3,-9.6],[-9.9,-9.6],[.1,-9.6],[13.9,-9.6],[22.4,-1.4],[22.4,1.4]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-VC).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Hubertuskerk Ooij',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0282100000004704'],
  description:'Sint-Hubertuskerk in Ooij (neogotische pseudobasiliek van C.J.H. Franssen, 1906, toren 1955): schip en zijbeuken onder één dak met een knik, twee dwarse topgevels met grote spitsboogvensters per zijbeuk, een smaller koor met driezijdige sluiting naar het westen, sacristieën met zadeldaken, een dakruiter met achtzijdige lantaarn en naaldspits, dakkapellen, steunberen, en voor de oostgevel aan de dijk de toren met steunberen, vier topgevels en een achtzijdige naaldspits; vensters, deuren en galmgaten als blinde spitsboognissen. X langs de kerk naar het oosten (de toren), Y naar het noorden, oorsprong op de as onder het midden van de nok op het maaiveld aan de koorkant (NAP +11,2).',
  realWorld:{groundNapM:G0,groundEastNapM:14.2,ridgeNapM:ZR,naveKnickNapM:ZK,aisleEavesNapM:ZE,navePitchDeg:53.1,aislePitchDeg:36,crossGableRidgeNapM:ZG,
    apseEavesNapM:ZA,sacristyRidgeNapM:20.9,ridgeTurretTopNapM:39.0,towerEavesNapM:ZT,towerGableTopNapM:ZTG,towerTopNapM:50.5,lengthM:42.7,widthM:17.5,
    built:'1905-1906',towerBuilt:1955,architect:'C.J.H. Franssen',gemeentelijkMonument:true},
  sources:['https://reliwiki.nl/index.php/Ooij,_Kerkdijk_24_-_St._Hubertuskerk','https://commons.wikimedia.org/wiki/Category:Sint-Hubertuskerk_(Ooij)','https://nl.wikipedia.org/wiki/Lijst_van_gemeentelijke_monumenten_in_Ooij','https://www.openstreetmap.org/way/275778125','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0282100000004704','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
