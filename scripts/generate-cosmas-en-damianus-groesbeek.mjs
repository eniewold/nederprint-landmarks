import {union,hull,prism,rect,circle,ccw,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// HH. Cosmas en Damianuskerk in Groesbeek (gemeente Berg en Dal), Pannenstraat 1, gemeentelijk monument. Neoromaanse
// kruiskerk van C.J.H. Franssen (Roermond), gebouwd 1920-1922 en in 1922 in gebruik genomen (Reliwiki); BAG-pand
// 0241100000006860 (bouwjaar 1822 in de BAG is een registratiefout) omvat de hele kerk met torens, portaal en sacristie.
// Opbouw (AHN dsm_05m/dtm_05m, 3D BAG LoD2.2, BAG-contour, luchtfoto, foto's): een kruis van vier even brede armen onder
// zadeldaken van 37 graden met de nokken op NAP +63,15 (schip naar het westen, dwarsschip, koorarm naar het oosten), een
// halfronde (zevenzijdige) apsis met een schilddak tot NAP +59,3 tegen de oostgevel, in elk van de vier hoeken drie lage
// traveeën met elk een eigen tentdak (top NAP +53,6, 42 graden), aan de oostkant met kleine apsiden onder het doorlopende
// dakvlak, een vierkante toren met tentdak links (noord) van de westgevel met een halfrond traptorentje, een slank
// traptorentje met naaldspits rechts (zuid) van de westgevel, een dakruiter op de kruising tot NAP +69,2, acht dakkapellen,
// het noordportaal en de sacristie met tentdaken, en de westgevel met drie portalen onder wimbergen.
// Gebouwstelsel: u langs het schip naar het oosten (6,3 graden in RD: BAG-gevels 5,5 tot 7,2, nokken in de 3D BAG evenwijdig),
// v 90 graden linksom (noord); (u, v) = (0, 0) op RD 192689 / 420932. De oorsprong van het model ligt op de kruising van de
// nokken, (u, v) = (0,5, -0,55). Hoogtes in NAP; het maaiveld rond de kerk ligt op NAP +41,9 tot 42,4 en loopt aan de
// zuidkant op tot 43,0 (AHN dtm_05m); het model staat op NAP +42,2.
const slug='cosmas-en-damianus-groesbeek',deg=6.3,rad=deg*Math.PI/180,G0=42.2,B=G0-.3,U0=.5,V0=-.55;
const C0=[192689,420932],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const ridgeV=(vc,z,k,dz=0)=>[[0,k,z+dz-k*vc],[0,-k,z+dz+k*vc]],ridgeU=(uc,z,k,dz=0)=>[[k,0,z+dz-k*uc],[-k,0,z+dz+k*uc]];
const tent=(poly,cu,cv,z,k,top=z+1)=>trim(prism(poly,B,top),[...ridgeU(cu,z,k),...ridgeV(cv,z,k)]);
const ring=(r,z)=>rect(...r).map(([x,y])=>[x,y,z]);
const grow=([a,b,c,d],e)=>[a-e,b-e,c+e,d+e];

// Kruis: vier armen van 13,3 m breed tussen de muren (BAG: westgevel 13,46, kopgevels dwarsschip 13,2), zadeldaken van 37,2
// graden (3D BAG 37,1-37,2) met de nokken op NAP +63,15 (3D BAG 63,13-63,15, AHN 63,0-63,2) en de goten op NAP +58,1.
// Westgevel op u = -25,3, kopgevels van het dwarsschip op v = 19,0 en -19,8, oostgevel boven de apsis op u = 19,3.
const K=.759,ZR=63.15,W=6.65,ZE=ZR-K*W;
const nave=trim(prism(rect(-25.3,V0-W,19.3,V0+W),B,ZR+1),ridgeV(V0,ZR,K));
const transept=trim(prism(rect(U0-W,-19.8,U0+W,19.0),B,ZR+1),ridgeU(U0,ZR,K));
// Deklijsten 0,35 m boven het dak op de vier topgevels, een opzetstuk op de top van de westgevel (beeldnis) en de schoorsteen
// op de top van de oostgevel (foto's).
const copings=union([
  trim(prism(rect(-25.35,V0-W,-24.75,V0+W),B,ZR+2),ridgeV(V0,ZR,K,.35)),trim(prism(rect(18.75,V0-W,19.35,V0+W),B,ZR+2),ridgeV(V0,ZR,K,.35)),
  trim(prism(rect(U0-W,18.4,U0+W,19.0),B,ZR+2),ridgeU(U0,ZR,K,.35)),trim(prism(rect(U0-W,-19.8,U0+W,-19.2),B,ZR+2),ridgeU(U0,ZR,K,.35)),
  prism(rect(-25.45,V0-.5,-24.75,V0+.5),ZR-2,ZR+.9),prism(rect(18.7,V0-.5,19.7,V0+.5),ZR-2,ZR+1.5)]);
// Gootlijst op een kraag van 0,3 m onder 45 graden langs alle langsmuren van de vier armen.
const corniceAlong=(p0,p1,o,z)=>{const p=[];for(const [u,v] of [p0,p1])for(const [du,dv,dz] of [[0,0,-.6],[o[0]*.3,o[1]*.3,-.3],[o[0]*.3,o[1]*.3,0],[0,0,0]])p.push([u+du-o[0]*.1,v+dv-o[1]*.1,z+dz]);return hull(p)};
const vN=V0+W,vS=V0-W,uW=U0-W,uE=U0+W;
const cornices=union([corniceAlong([-24.15,vN],[uW,vN],[0,1],ZE),corniceAlong([-25.3,vS],[uW,vS],[0,-1],ZE),
  corniceAlong([uE,vN],[19.3,vN],[0,1],ZE),corniceAlong([uE,vS],[19.3,vS],[0,-1],ZE),
  corniceAlong([uW,vN],[uW,19.0],[-1,0],ZE),corniceAlong([uE,vN],[uE,19.0],[1,0],ZE),
  corniceAlong([uW,vS],[uW,-19.8],[-1,0],ZE),corniceAlong([uE,vS],[uE,-19.8],[1,0],ZE)]);

// Apsis: halve veertienhoek (zeven zijden, BAG-contour) met een straal van 6,0 m vanaf de oostgevel, goot NAP +54,6 (3D BAG
// 54,3-55,1), schilddak van 39 graden (3D BAG 37,8-39,2) tot NAP +59,3 tegen de oostgevel.
const AC=[19.3,V0],AR=6.0,ZA=54.6;
const apsePoly=Array.from({length:8},(_,k)=>{const a=(-90+k*180/7)*Math.PI/180;return [AC[0]+AR*Math.cos(a),AC[1]+AR*Math.sin(a)]});
const apse=union([prism(apsePoly,B,ZA),hull([...apsePoly.map(([x,y])=>[x,y,ZA-.05]),[AC[0],AC[1],59.3]])]);

// Lage traveeën in de vier hoeken van het kruis: per hoek drie vakken met elk een tentdak van 42 graden (3D BAG 41,2-44,0)
// met de top op NAP +53,6. De toppen staan 8,95 en 14,75 m uit het hart van de kruising, de kilgoten op 11,85 m. Aan de
// oostkant lopen de dakvlakken door over kleine apsiden (goten tot NAP +47,6).
const ZB=53.62,KB=.9,ui=[U0-8.95,U0+8.95],uo=[U0-14.75,U0+14.75],vi=[V0-8.95,V0+8.95],vo=[V0-14.75,V0+14.75];
const uk=[U0-11.85,U0+11.85],vk=[V0-11.85,V0+11.85],ua=[U0-W+.5,U0+W-.5],va=[V0-W+.5,V0+W-.5];
const bays=union([
  // Zuidwest
  tent(rect(...grow([uk[0],vk[0],ua[0],va[0]],.05)),ui[0],vi[0],ZB,KB),tent(rect(-17.9,-13.2,uk[0],va[0]),uo[0],vi[0],ZB,KB),tent(rect(-12.45,-18.9,ua[0],vk[0]),ui[0],vo[0],ZB,KB),
  // Noordwest
  tent(rect(...grow([uk[0],va[1],ua[0],vk[1]],.05)),ui[0],vi[1],ZB,KB),tent(rect(-17.8,va[1],uk[0],12.8),uo[0],vi[1],ZB,KB),tent(rect(-12.0,vk[1],ua[0],18.0),ui[0],vo[1],ZB,KB),
  // Noordoost, met de kleine apsiden (BAG-contour)
  tent(rect(...grow([ua[1],va[1],uk[1],vk[1]],.05)),ui[1],vi[1],ZB,KB),
  tent([[uk[1],va[1]],[19.45,va[1]],[19.45,6.02],[20.45,6.27],[20.92,6.93],[21.48,7.8],[21.4,9.92],[20.33,10.81],[18.95,11.09],[18.85,12.33],[uk[1],12.33]],uo[1],vi[1],ZB,KB),
  tent([[ua[1],vk[1]],[uk[1],vk[1]],[uk[1],12.37],[14.76,12.37],[15.52,13.44],[15.54,15.35],[14.73,16.36],[13.43,16.67],[13.35,18.11],[12.87,18.05],[12.88,18.96],[ua[1],18.96]],ui[1],vo[1],ZB,KB),
  // Zuidoost
  tent(rect(...grow([ua[1],vk[0],uk[1],va[0]],.05)),ui[1],vi[0],ZB,KB),
  tent([[uk[1],va[0]],[19.4,va[0]],[19.74,-7.14],[20.47,-7.39],[21.27,-8.42],[21.39,-10.24],[20.59,-11.16],[21.53,-11.31],[21.74,-12.8],[uk[1],-12.8]],uo[1],vi[0],ZB,KB),
  tent(rect(ua[1],-18.9,13.5,vk[0]),ui[1],vo[0],ZB,KB),
]);
// Sacristie aan de zuidoostkant met tentdak tot NAP +50,6 (3D BAG 50,5-50,7, 43-44 graden), een platte gang op NAP +45,8
// ernaartoe en een klein plat blok tegen de zuidelijke apsis op NAP +44,7.
const sacristy=union([tent(rect(17.7,-18.93,23.7,-12.78),20.7,-15.85,50.6,.95),prism(rect(13.4,-18.9,17.75,-12.8),B,45.8),prism(rect(21.2,-10.24,23.6,-8.5),B,44.7)]);
// Noordportaal met tentdak tot NAP +49,4 (3D BAG 49,4, goten 46,4) en een lessenaarsdak aan de westkant van NAP +46,8 tot 44,7.
const porch=union([tent(rect(6.8,18.9,12.93,24.13),9.87,21.5,49.4,1.0),trim(prism(rect(4.6,18.9,6.85,22.45),B,47),[[.93,0,46.8-.93*6.85]])]);

// Westgevel: portaalzone van 0,65 m voor de gevel (BAG: penanten op u = -25,9) tot 5,2 m boven het maaiveld met drie wimbergen
// tot 7,3 m (foto's), tussen penanten op v = 5,1, 1,4, -2,35 en -6,2.
const piers=[5.1,1.4,-2.35,-6.2];
const portal=union([prism(rect(-25.95,-6.6,-25.25,5.65),B,G0+5.2),
  ...[0,1,2].map(i=>{const a=piers[i+1],b=piers[i],m=(a+b)/2,p=[];for(const u of [-25.95,-25.25]){p.push([u,a,G0+5.0],[u,b,G0+5.0],[u,m,G0+7.3])}return hull(p)})]);

// Noordwesttoren (BAG 6,35 bij 6,7 m) met tentdak van 45 graden tot NAP +61,3 (3D BAG 61,3, goten 58,0-58,5); de onderbouw is
// 0,15 m breder tot 9 m boven het maaiveld, met een afzaat onder 45 graden (foto noordwest).
const TW=[-24.15,5.6,-17.8,12.3],TWb=grow(TW,.15);
const towerNW=union([tent(rect(...TW),(TW[0]+TW[2])/2,(TW[1]+TW[3])/2,61.3,1.0,62),prism(rect(...TWb),B,G0+8.85),hull([...ring(TWb,G0+8.8),...ring(TW,G0+8.95)])]);
// Halfrond traptorentje aan de noordkant van de toren: halve achthoek met een straal van 2,2 m, kegeldak van NAP +46,8 tot
// +48,8 (3D BAG 46,4-48,4, foto noordwest).
const TT=[-20.8,12.3],ttPoly=[[TT[0]+2.2,TT[1]-.3],...Array.from({length:5},(_,k)=>{const a=k*Math.PI/4;return [TT[0]+2.2*Math.cos(a),TT[1]+2.2*Math.sin(a)]}),[TT[0]-2.2,TT[1]-.3]];
const turret=union([prism(ttPoly,B,46.8),hull([...ttPoly.map(([x,y])=>[x,y,46.75]),[TT[0],TT[1],48.8],[TT[0],TT[1]-.3,48.8]])]);
// Zuidwestelijk traptorentje (BAG 2,4 bij 2,25 m) tot NAP +60,6 met een kraag en een vierzijdige naaldspits tot NAP +65,1
// (3D BAG 65,08, AHN 65,0).
const TS=[-20.3,-9.45,-17.9,-7.0],TSc=[(TS[0]+TS[2])/2,(TS[1]+TS[3])/2];
const towerSW=union([prism(rect(...TS),B,60.4),hull([...ring(TS,60.35),...ring(grow(TS,.15),60.5)]),prism(rect(...grow(TS,.15)),60.45,60.65),
  hull([...ring(grow(TS,.15),60.6),[TSc[0],TSc[1],65.1]])]);
// Dakruiter op de kruising: vierkante voet en lantaarn van 1,9 m met een kraag en een tentdak tot NAP +69,2 (3D BAG 69,22,
// AHN 68,9); foto's.
const DR=[U0-1.0,V0-1.0,U0+1.0,V0+1.0],DL=grow(DR,-.05);
const ridgeTurret=union([prism(rect(...DR),61.5,64.2),prism(rect(...DL),64.1,66.15),hull([...ring(DL,66.1),...ring(grow(DL,.2),66.3)]),
  hull([...ring(grow(DL,.2),66.25),[U0,V0,69.2]])]);
// Acht dakkapellen met een zadeldakje (luchtfoto, foto noordoost): op elke arm aan beide kanten, 12,2 m uit de kruising en
// 4,9 m uit de nok.
const dormer=(s,dir,side)=>{const zr=ZR-K*4.9,p=[];const at=(a,n,z)=>dir==='u'?[U0+s+a,V0+side*n,z]:[U0+side*n,V0+s+a,z];
  for(const n of [4.9,2.4])for(const a of [-.65,.65])p.push(at(a,n,zr-.45),at(a,n,zr+.95));for(const n of [4.9,2.4])p.push(at(0,n,zr+1.55));return hull(p)};
const dormers=union([dormer(12.2,'u',1),dormer(12.2,'u',-1),dormer(-12.2,'u',1),dormer(-12.2,'u',-1),dormer(12.2,'v',1),dormer(12.2,'v',-1),dormer(-12.2,'v',1),dormer(-12.2,'v',-1)]);

// Vensters en deuren als blinde nissen met een rondboog; het profiel (s, z boven het maaiveld) op het gevelvlak wordt aan de
// achterkant evenveel verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
const arched=(w,z0,z1)=>{const r=w/2,zc=z1-r,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const a=k*Math.PI/6;p.push([r*Math.cos(a),zc+r*Math.sin(a)])}return p};
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],G0+z+dz]);return hull(p)};
const cuts=[];
// Westgevel: drie hoge vensters (het middelste breder), de beeldnis in de top en de drie portalen (foto's west).
cuts.push(niche([-25.3,V0],[-1,0],arched(1.45,8.5,13.9)),niche([-25.3,V0+2.15],[-1,0],arched(1.2,8.5,13.2)),niche([-25.3,V0-2.15],[-1,0],arched(1.2,8.5,13.2)),
  niche([-25.3,V0],[-1,0],arched(1.0,16.6,18.6)));
for(let i=0;i<3;i++)cuts.push(niche([-25.95,(piers[i]+piers[i+1])/2],[-1,0],arched(2.0,-.7,4.6),.45));
// Kopgevels van het dwarsschip: drie hoge vensters.
for(const [v,s] of [[19.0,1],[-19.8,-1]])cuts.push(niche([U0,v],[0,s],arched(1.5,9.8,15.3)),niche([U0+2.2,v],[0,s],arched(1.2,9.8,14.6)),niche([U0-2.2,v],[0,s],arched(1.2,9.8,14.6)));
// Lichtbeuk: per travee twee rondboogvensters boven de lage daken, op het schip en op het dwarsschip.
for(const u of [ui[0],uo[0],ui[1],uo[1]])for(const d of [-1.1,1.1])cuts.push(niche([u+d,vN],[0,1],arched(.9,12.0,14.7)),niche([u+d,vS],[0,-1],arched(.9,12.0,14.7)));
for(const v of [vi[0],vo[0],vi[1],vo[1]])for(const d of [-1.1,1.1])cuts.push(niche([uW,v+d],[-1,0],arched(.9,12.0,14.7)),niche([uE,v+d],[1,0],arched(.9,12.0,14.7)));
cuts.push(niche([-22.8,vS],[0,-1],arched(1.2,8.5,13.5)));
// Lage traveeën: een rondboogvenster in elke vrije buitenmuur; kleine vensters in de apsiden.
const bayWin=[[[-17.9,-11.3],[-1,0]],[[-14.6,-13.2],[0,-1]],[[-9.0,-18.9],[0,-1]],[[-12.45,-15.7],[-1,0]],[[-14.6,12.8],[0,1]],[[-9.0,18.0],[0,1]],[[-12.0,15.0],[-1,0]],
  [[15.6,12.33],[0,1]],[[9.5,-18.9],[0,-1]]];
for(const [p,n] of bayWin)cuts.push(niche(p,n,arched(1.1,2.6,6.6)));
cuts.push(niche([15.6,-12.8],[0,-1],arched(1.1,4.2,7.4)));
const smallApse=[[[21.48,7.8],[21.4,9.92]],[[20.33,10.81],[21.4,9.92]],[[15.52,13.44],[15.54,15.35]],[[14.73,16.36],[15.54,15.35]],[[21.27,-8.42],[20.47,-7.39]],[[20.59,-11.16],[21.53,-11.31]]];
for(const [a,b] of smallApse){const m=[(a[0]+b[0])/2,(a[1]+b[1])/2],d=[b[0]-a[0],b[1]-a[1]];let n=unit([d[1],-d[0]]);if(n[0]*(m[0]-U0)+n[1]*(m[1]-V0)<0)n=[-n[0],-n[1]];cuts.push(niche(m,n,arched(.7,2.2,4.4),.3))}
// Apsis: hoge vensters in de vijf vrije zijden en een band van drie kleine vensters in elke zijde onder de goot.
for(let k=0;k<7;k++){const a0=apsePoly[k],a1=apsePoly[k+1],m=[(a0[0]+a1[0])/2,(a0[1]+a1[1])/2],n=unit([m[0]-AC[0],m[1]-AC[1]]),t=[-n[1],n[0]];
  if(k>0&&k<6)cuts.push(niche(m,n,arched(1.1,3.5,8.0)));
  for(const s of [-.85,0,.85])cuts.push(niche([m[0]+t[0]*s,m[1]+t[1]*s],n,arched(.4,9.6,10.9),.3));}
// Noordwesttoren: rondboogvenster onderin en twee smalle vensters bovenin (west- en noordzijde, foto's).
const tc=[(TW[0]+TW[2])/2,(TW[1]+TW[3])/2];
cuts.push(niche([TWb[0],tc[1]],[-1,0],arched(.9,3.0,4.8)));
for(const d of [-.45,.45])cuts.push(niche([TW[0],tc[1]+d],[-1,0],arched(.45,10.5,13.0),.3),niche([tc[0]+d,TW[3]],[0,1],arched(.45,10.5,13.0),.3));
// Traptorentje: vier kleine vensters in de vrije zijden.
for(const a of [22.5,67.5,112.5,157.5].map(d=>d*Math.PI/180))cuts.push(niche([TT[0]+2.2*Math.cos(Math.PI/8)*Math.cos(a),TT[1]+2.2*Math.cos(Math.PI/8)*Math.sin(a)],[Math.cos(a),Math.sin(a)],arched(.45,2.4,3.6),.3));
// Zuidwestelijk traptorentje: twee galmgaten per zijde onder de kraag.
for(const [p,n] of [[[TS[0],TSc[1]],[-1,0]],[[TS[2],TSc[1]],[1,0]],[[TSc[0],TS[1]],[0,-1]],[[TSc[0],TS[3]],[0,1]]]){const t=[-n[1],n[0]];
  for(const s of [-.5,.5])cuts.push(niche([p[0]+t[0]*s,p[1]+t[1]*s],n,arched(.45,16.3,17.8),.3));}
// Dakruiter: twee galmgaten per zijde in de lantaarn.
for(const [p,n] of [[[DL[0],V0],[-1,0]],[[DL[2],V0],[1,0]],[[U0,DL[1]],[0,-1]],[[U0,DL[3]],[0,1]]]){const t=[-n[1],n[0]];
  for(const s of [-.38,.38])cuts.push(niche([p[0]+t[0]*s,p[1]+t[1]*s],n,arched(.4,22.4,23.7),.3));}
// Noordportaal: deur in de noordgevel en drie smalle vensters in de oostgevel (foto noordoost); sacristie: twee vensters.
cuts.push(niche([9.87,24.13],[0,1],arched(1.4,-.7,2.7),.35));
for(const v of [20.8,21.55,22.3])cuts.push(niche([12.93,v],[1,0],arched(.4,1.8,3.1),.3));
for(const u of [19.2,22.2])cuts.push(niche([u,-18.93],[0,-1],arched(.9,1.5,3.6),.3));

const solid=union([nave,transept,copings,cornices,apse,bays,sacristy,porch,portal,towerNW,turret,towerSW,ridgeTurret,dormers])
  .subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,5-1 m buiten de gevels (modelcoördinaten): voor de westgevel, langs de noordkant (traptorentje, kopgevel,
// portaal), voor de apsis en de kleine apsiden, en langs de zuidkant (sacristie, kopgevel, zuidwesttraveeën).
const gp=[[-26.8,-4],[-26.8,3],[-20.8,15.2],[-9,18.8],[9.9,24.9],[22.3,8.8],[25.9,-.5],[20.7,-19.7],[.5,-20.6],[-9,-19.7],[-15,-14.0]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Cosmas en Damianuskerk Groesbeek',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0241100000006860'],
  description:'HH. Cosmas en Damianuskerk in Groesbeek (neoromaanse kruiskerk van C.J.H. Franssen, 1920-1922): vier even brede armen onder zadeldaken met deklijsten en gootlijsten, een zevenzijdige apsis met schilddak, in de hoeken lage traveeën met tentdaken en kleine apsiden, een vierkante toren met tentdak en halfrond traptorentje links van de westgevel, een traptorentje met naaldspits rechts ervan, een dakruiter op de kruising, acht dakkapellen, het noordportaal en de sacristie met tentdaken, en de westgevel met drie portalen onder wimbergen; vensters als blinde rondboognissen. X langs het schip naar het oosten (de apsis), Y naar het noorden, oorsprong op de kruising van de nokken op het maaiveld (NAP +42,2).',
  realWorld:{groundNapM:G0,ridgeNapM:ZR,eavesNapM:+ZE.toFixed(2),roofPitchDeg:37.2,apseEavesNapM:ZA,apseTopNapM:59.3,baysTopNapM:ZB,baysPitchDeg:42,
    northwestTowerTopNapM:61.3,southwestTurretTopNapM:65.1,ridgeTurretTopNapM:69.2,lengthM:51.2,transeptLengthM:38.8,armWidthM:13.3,
    built:'1920-1922',architect:'C.J.H. Franssen',gemeentelijkMonument:true},
  sources:['https://reliwiki.nl/index.php/Groesbeek,_Pannenstraat_1_-_Cosmas_en_Damianus','https://commons.wikimedia.org/wiki/Category:Sint_Cosmas_en_Damianus_(Groesbeek)','https://www.openstreetmap.org/way/275558161','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0241100000006860','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
