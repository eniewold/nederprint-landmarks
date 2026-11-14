import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// H.H. Ewaldenkerk in Druten, Kerkstraat: rooms-katholieke kerk van P.J.H. Cuypers (ontwerp 1874, bouw 1875-1877 met stenen uit
// een eigen steenoven van de parochie), rijksmonument 409259; de spits van de toren is na de oorlog vereenvoudigd herbouwd
// (Rijksmonumentenregister, archimon.nl). BAG-pand 0225100000000089 (bouwjaar 1875). Neogotische driebeukige kruisbasiliek met
// leien daken: een middenschip van vijf traveeën en een koor van twee traveeën onder één zadeldak van 58 graden met een
// vijfzijdige koorsluiting, een dwarsschip met topgevels dat niet buiten de zijbeuken uitsteekt, zijbeuken met per travee een
// dwarskap boven een topgevel, twee veelhoekige kapellen naast de westtoren (doopkapel en een kapel) onder tentdaken, zijkapellen
// met dwarskappen naast het koor, lage sacristieën en een noordportaal met lessenaarsdaken, een traptorentje, twee schoorstenen,
// dakkapellen en een open klokkentorentje met spits op de kruising. De westtoren heeft twee geledingen met balustrades, pinakels
// op de hoeken van de onderste, vier hoektorentjes met achtkante spitsjes op de bovenste en een slanke achtkante naaldspits
// (AHN, 3D BAG, BAG, PDOK-luchtfoto, Commons-foto's 2008-2026).
// Gebouwstelsel: u langs de nok van schip en koor naar het oosten (6,8 graden boven oost in RD: BAG-gevels 6,7-6,9 graden, nokken in
// de 3D BAG op dezelfde richting), v 90 graden linksom (noord); (u, v) = (0, 0) op RD 170300 / 433676, vlak bij de zuidwesthoek van
// de toren. De oorsprong van het model ligt op (u, v) = (28, 3,15) op de nok van het schip. Alle hoogtes in NAP; het maaiveld ligt
// aan de noord-, west- en oostkant op NAP +9,4 tot 10,0 en in de pastorietuin aan de zuidkant op +10,8 tot 11,0 (AHN dtm_05m); het
// model staat op NAP +9,85.
const slug='hh-ewaldenkerk-druten',deg=6.8,rad=deg*Math.PI/180,G0=9.85,B=G0-1.2,U0=28,V0=3.15;
const C0=[170300,433676],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top)=>trim(prism(poly,B,top),planes);
// Dakvlak dat op de lijn door p0 de hoogte z0 heeft en met helling k stijgt tegen de buitennormaal n in.
const edgePlane=(p0,n,k,z0)=>{const l=Math.hypot(n[0],n[1]),a=n[0]/l,b=n[1]/l;return [-k*a,-k*b,z0+k*(a*p0[0]+b*p0[1])]};
// Buitennormaal van zijde p→q van een linksom doorlopen veelhoek.
const facetNormal=(p,q)=>[q[1]-p[1],-(q[0]-p[0])];
const facetPlanes=(poly,idx,k,z0)=>idx.map(i=>edgePlane(poly[i],facetNormal(poly[i],poly[(i+1)%poly.length]),k,z0));
// Zadeldak met nok langs u op v = rv, hoogte rz en helling k; en langs v op u = ru.
const ridgeU=(rv,rz,k)=>[[0,k,rz-k*rv],[0,-k,rz+k*rv]];
const ridgeV=(ru,rz,k)=>[[k,0,rz-k*ru],[-k,0,rz+k*ru]];
// Regelmatige achthoek (apothema a) en vierkant (halve zijde h) als punten op hoogte z.
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(t),cv+r*Math.sin(t),z]});
const sq=(cu,cv,h,z)=>[[cu-h,cv-h,z],[cu+h,cv-h,z],[cu+h,cv+h,z],[cu-h,cv+h,z]];
const oct2=(cu,cv,a)=>oct(cu,cv,a,0).map(([x,y])=>[x,y]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
// Topgevel: muur van 0,9 m die 0,4 m boven de dakvlakken uitsteekt.
const gableWall=(u0,u1,v0,v1,planes,up=.4)=>trim(prism(rect(u0,v0,u1,v1),B,50),planes.map(([a,b,c])=>[a,b,c+up]));

// Middenschip en koor (BAG-gevels v = -1,8 en 8,1; 3D BAG: dakvlakken van 57,4-58,3 graden, nok op NAP +30,37 van de toren tot de
// koorsluiting; AHN 30,0-30,2 op de nok): één zadeldak met de nok op v = 3,15, helling 1,6, goten daardoor op NAP +22,45.
const K=1.6,RV=3.15,RZ=30.37,NS=-1.8,NN=8.1,EAVE=+(RZ-K*(RV-NS)).toFixed(2);
const roofZ=v=>RZ-K*Math.abs(v-RV);
const nave=roofed(rect(9.0,NS,52.3,NN),ridgeU(RV,RZ,K),RZ+1);
// Vijfzijdige koorsluiting (BAG: kopvlak op u = 57,26 van v = 1,27 tot 4,70, schuine vlakken vanaf u = 54,8-54,95), symmetrisch om
// de nok; schilden van 55 graden (3D BAG 54,5-55,7) vanaf de goot.
const apse=[[52.2,NS],[54.9,NS],[57.3,1.45],[57.3,4.85],[54.9,NN],[52.2,NN]];
const choir=roofed(apse,[...ridgeU(RV,RZ,K),...facetPlanes(apse,[1,2,3],1.45,EAVE)],RZ+1);

// Dwarsschip (3D BAG: dakvlakken van 58,3-58,5 graden, nok op u = 38,4 en NAP +30,37; AHN 29,6-30,1): muren op u = 33,4 en 43,4,
// kopgevels in het vlak van de zijbeukgevels (v = -6,8 en 13,1), goten op NAP +22,37. Topgevels met schouderstukken en een
// kruisvoet op de top (foto vanuit het zuiden).
const XU0=33.4,XU1=43.4,XR=38.4,XZ=30.37,XV0=-6.8,XV1=13.1,xPlanes=ridgeV(XR,XZ,K),xEave=+(XZ-K*(XR-XU0)).toFixed(2);
const transept=roofed(rect(XU0,XV0,XU1,XV1),xPlanes,XZ+1);
const transeptGables=union([gableWall(XU0,XU1,XV0,XV0+.9,xPlanes,.45),gableWall(XU0,XU1,XV1-.9,XV1,xPlanes,.45),
  ...[XV0,XV1-.9].flatMap(v=>[prism(rect(XU0,v,XU0+1.0,v+.9),B,xEave+1.2),prism(rect(XU1-1.0,v,XU1,v+.9),B,xEave+1.2),
    prism(rect(XR-.45,v,XR+.45,v+.9),XZ-1,XZ+1.5)])]);

// Zijbeuken (BAG: buitenmuren v = -6,8 en 12,97, van de toren op u = 9,1 tot het dwarsschip): per travee een dwarskap met de nok
// haaks op het schip, dakvlakken van 60-62 graden (3D BAG 59,9-61,6, helling 1,87), nokken op NAP +21,97 en kilgoten op +17,3;
// traveegrenzen op u = 9,1 / 14,15 / 19,0 / 23,9 / 28,85 / 33,6 (kilgoten in 3D BAG en AHN). Topgevels 0,4 m boven het dak.
const AK=1.87,AZ=21.97,BAYS=[9.1,14.15,19.0,23.9,28.85,33.6],AV=[[-6.8,NS+.1],[NN-.1,12.97]];
const aisleParts=[];
for(let i=0;i+1<BAYS.length;i++){const u0=BAYS[i],u1=BAYS[i+1],m=(u0+u1)/2,pl=ridgeV(m,AZ,AK);
  for(const [v0,v1] of AV)aisleParts.push(roofed(rect(u0,v0,u1,v1),pl,AZ+1));
  aisleParts.push(gableWall(u0+.05,u1-.05,-6.8,-5.9,pl),gableWall(u0+.05,u1-.05,12.07,12.97,pl));}
const aisles=union(aisleParts);

// Kapellen naast de toren (BAG: veelhoekige kop, zuid tot v = -7,66 en noord tot v = 13,93): tentdaken van 52-56 graden (3D BAG)
// met de goot op NAP +18,3 en de top op +23,3 (3D BAG 23,25-23,41, AHN 23,0-23,1); het dak is het omhulsel van de goot en de top,
// afgesneden op de veelhoek.
const chapelS=[[1.4,-1.5],[1.35,-4.86],[3.85,-7.45],[7.06,-6.6],[9.15,-6.8],[9.15,-1.5]];
const chapelN=[[1.45,7.8],[0.83,11.32],[3.72,13.88],[7.14,12.97],[9.15,12.97],[9.15,7.8]];
const tent=(poly,apex,ze=18.3)=>union([prism(poly,B,ze+.01),hull([...poly.map(([u,v])=>[u,v,ze]),apex]).intersect(prism(poly,B,40))]);
const chapels=union([tent(chapelS,[5.6,-4.1,23.3]),tent(chapelN,[5.3,10.0,23.35])]);

// Zijkapellen naast het koor (3D BAG): noord twee dwarskappen met de nokken op u = 45,3 en 49,55 en NAP +21,35 (helling 1,75), tot
// het traptorentje een plat dakje op +18,2; zuid een dwarskap op u = 45,45 en +22,05 (63 graden) en een lagere op u = 49,6 en +19,46
// (56 graden) die tot de zuidgevel van de sacristie doorloopt.
const choirN=union([
  roofed(rect(43.2,NN-.1,47.45,12.9),ridgeV(45.3,21.35,1.75),22),roofed(rect(47.35,NN-.1,51.7,12.9),ridgeV(49.55,21.35,1.75),22),
  gableWall(43.25,47.4,12.0,12.9,ridgeV(45.3,21.35,1.75)),gableWall(47.4,51.65,12.0,12.9,ridgeV(49.55,21.35,1.75)),
  prism(rect(51.6,NN-.1,52.9,12.3),B,18.2)]);
const choirS=union([
  roofed(rect(43.3,-6.8,47.45,NS+.1),ridgeV(45.45,22.05,1.97),23),roofed(rect(47.35,-10.42,52.25,NS+.1),ridgeV(49.6,19.46,1.5),20),
  gableWall(43.35,47.4,-6.8,-5.9,ridgeV(45.45,22.05,1.97)),gableWall(47.4,52.2,-10.42,-9.52,ridgeV(49.6,19.46,1.5))]);

// Lage aanbouwen (BAG, 3D BAG, AHN):
// sacristie ten zuiden van dwarsschip en koor (u = 33,4 tot 47,3): lessenaarsdak van 40 graden van NAP +18,9 tegen de kerk tot
// +15,8 aan de zuidgevel; ten westen daarvan een plat dak op +14,4; ten oosten (u = 52,2 tot 58,66) een laag zadeldak met de nok
// op v = -7,7 en +15,46; de gang naar de pastorie (eigen BAG-pand, niet vervangen) met een plat dak op +13,6;
// noord, tegen dwarsschip en koor (u = 33,3 tot 44,69): lessenaarsdak van 51 graden van +19,5 tot +15,0 met een schild aan de
// oostkant, en het noordportaal (u = 35,34 tot 41,95, tot v = 19,0): een zadeldak langs u met de nok op v = 17,45 en +17,9 en een
// haaks zadeldak met de nok op u = 38,5 en +18,4 dat met een topgevel naar de straat eindigt.
const annexes=union([
  roofed(rect(33.4,-10.42,47.4,-6.7),[[0,.84,24.55]],19.2),
  prism(rect(29.8,-9.9,33.5,-6.7),B,14.4),
  roofed(rect(52.2,-10.42,58.66,-5.55),ridgeU(-7.7,15.46,.6),16),
  prism([[19.83,-6.7],[24.33,-6.7],[24.33,-7.06],[22.96,-11.94],[22.61,-13.17],[19.70,-12.32]],B,13.6),
  roofed(rect(33.3,12.85,44.69,16.52),[[0,-1.24,19.49+1.24*12.9],[-2.5,0,15.0+2.5*44.69]],19.6),
  roofed(rect(35.34,15.95,41.95,19.0),ridgeU(17.45,17.9,1.65),18.5),
  roofed(rect(36.6,14.3,40.4,19.0),ridgeV(38.5,18.4,1.7),19),
  gableWall(36.65,40.35,18.1,19.0,ridgeV(38.5,18.4,1.7),.3)]);

// Westtoren (AHN): onderste geleding u = -0,2 tot 9,3 en v = -1,8 tot 8,25 (BAG-voorgevel), tot de balustrade op NAP +31,9 (3D BAG
// 31,85), met een kraag van 45 graden onder de balustrade en pinakels op de hoeken; bovenste geleding 7,8 m in het vierkant
// (u = 0,6 tot 8,4, v = -0,7 tot 7,1) tot de balustrade op +41,9 (AHN 41,8-41,9, 3D BAG 41,72-41,91), met hoektorentjes van 1,5 m
// tot +45,2 en achtkante spitsjes tot +52,6 (AHN 51,6-52,7), en een achtkante naaldspits van 5,4 m breed tot +73,1 (AHN 73,07 op
// u = 4,66, v = 3,22; het kruis is te dun om te printen). Balustrades dicht.
const TU=4.5,TV=3.2;
const towerLow=union([prism(rect(-.2,-1.8,9.3,8.25),B,30.6),hull([
  ...rect(-.2,-1.8,9.3,8.25).map(([u,v])=>[u,v,30.59]),...rect(-.5,-2.1,9.3,8.55).map(([u,v])=>[u,v,30.9])]),
  prism(rect(-.5,-2.1,9.3,8.55),30.89,31.9)]);
const pinnacle=(cu,cv,z0,h=.45,zb=1.3,zt=3.1)=>union([prism(rect(cu-h,cv-h,cu+h,cv+h),z0-.5,z0+zb),hull([...sq(cu,cv,h,z0+zb-.01),[cu,cv,z0+zt]])]);
const lowPinnacles=union([[-.05,-1.65],[-.05,8.1],[8.85,-1.65],[8.85,8.1]].map(([u,v])=>pinnacle(u,v,31.9)));
const towerUp=union([prism(rect(.6,-.7,8.4,7.1),31.8,40.6),hull([...rect(.6,-.7,8.4,7.1).map(([u,v])=>[u,v,40.59]),
  ...rect(.3,-1.0,8.7,7.4).map(([u,v])=>[u,v,40.9])]),prism(rect(.3,-1.0,8.7,7.4),40.89,41.9)]);
const cornerTurret=(cu,cv)=>union([prism(rect(cu-.75,cv-.75,cu+.75,cv+.75),41.0,45.2),hull([...sq(cu,cv,.75,45.19),...oct(cu,cv,.75,45.4)]),
  hull([...oct(cu,cv,.75,45.39),[cu,cv,52.6]])]);
const turrets=union([[1.05,-.25],[7.95,-.25],[1.05,6.65],[7.95,6.65]].map(([u,v])=>cornerTurret(u,v)));
const spire=hull([...oct(TU,TV,2.7,41.0),[TU,TV,73.1]]);
const tower=union([towerLow,lowPinnacles,towerUp,turrets,spire]);

// Open klokkentorentje op de kruising (AHN: lantaarn 34,4-35,4, naald tot ten minste 44,3 op u = 37,9-38,5, v = 3,0-3,3; 3D BAG
// voet 32,2): vierkante leien voet tot +32,3, achtkante lantaarn tot +35,2 (in werkelijkheid open, hier dicht), een kraag en een
// achtkante naald tot +45,0.
const DU=XR,DV=RV;
const ridgeTurret=union([
  prism(rect(DU-1.2,DV-1.2,DU+1.2,DV+1.2),28.5,32.3),
  hull([...sq(DU,DV,1.2,32.29),...oct(DU,DV,1.0,32.5)]),
  prism(oct2(DU,DV,1.0),32.4,35.0),
  hull([...oct(DU,DV,1.0,34.99),...oct(DU,DV,1.2,35.2)]),
  hull([...oct(DU,DV,1.2,35.19),[DU,DV,45.0]])]);

// Dakkapellen (luchtfoto en AHN-pieken tot NAP +28 op v = 0 en 6): vier per dakvlak van het schip boven de zijbeuktopgevels en één
// per dakvlak van het koor, 1,0 m breed met een zadeldakje.
const dormer=(cu,cv,n,w,hf,zf,len=2.4)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const d of [0,-len])for(const [s,z] of [[-w/2,zf-2],[w/2,zf-2],[w/2,zf+hf],[0,zf+hf+w/2],[-w/2,zf+hf]])p.push([cu+t[0]*s+a[0]*d,cv+t[1]*s+a[1]*d,z]);return hull(p)};
const dormers=union([16.6,21.45,26.4,31.2,47.4].flatMap(u=>[dormer(u,0.0,S,1.0,2.0,roofZ(0.0)),dormer(u,6.3,N,1.0,2.0,roofZ(6.3))]));

// Schoorstenen (AHN: NAP +27,8 op u = 51,9, v = -1,9 en +29,8 op u = 51,6, v = 8,2; foto vanuit het zuiden), 1,0 m in het
// vierkant, en het traptorentje aan de noordkant van het koor (BAG: veelhoek rond u = 52,6, v = 12,7; AHN top 23,05): achtkant tot
// +18,3 met een spits.
const chimneys=union([prism(rect(51.4,-2.4,52.4,-1.4),18,27.8),prism(rect(51.1,7.7,52.1,8.7),20,29.8)]);
const stairTurret=union([prism(oct2(52.65,12.7,1.2),B,18.3),hull([...oct(52.65,12.7,1.2,18.29),[52.65,12.7,23.05]])]);

// Steunberen (foto's: tussen de topgevels van de zijbeuken en op de hoeken) 0,9 m breed met een schuine kap onder de kilgoot,
// diagonaal op de vrije hoeken van de kapellen en de koorsluiting.
const buttress=(u,v,n,w=.9,d0=.8,d1=.4,zs=15.4,zt=17.0)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [o,z] of [[-.3,B],[d0,B],[d0,zs],[d1,zt-d1],[-.3,zt+.3]])p.push([u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,z]);return hull(p)};
const buttresses=union([
  ...BAYS.slice(1,-1).flatMap(u=>[buttress(u,-6.8,S),buttress(u,12.97,N)]),
  buttress(XU1,XV0+.3,[1,0],.9,.7,.4,17.5,19.0),buttress(47.4,12.9,N),buttress(43.2,12.9,N),
  buttress(54.9,NS,[1,-1],.9,.7,.4,19.5,21.5),buttress(57.3,1.45,[1,-.4],.9,.7,.4,19.5,21.5),buttress(57.3,4.85,[1,.4],.9,.7,.4,19.5,21.5),
  buttress(54.9,NN,[1,1],.9,.7,.4,19.5,21.5)]);

// Vensters, deuren en wijzerplaten als blinde nissen van 0,35 m. Het profiel (s, z) op het gevelvlak wordt aan de achterkant
// evenveel verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(d,zc,n=16)=>Array.from({length:n},(_,i)=>{const t=2*Math.PI*i/n;return [d/2*Math.cos(t),zc+d/2*Math.sin(t)]});
const niche=([u,v],n,prof,depth=.35)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[.1,.1],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
const cuts=[];
// Toren, westgevel: portaal, groot venster en een rij blinde spitsbogen onder de balustrade; de zijgevels alleen de spitsbogen
// (foto's vanuit het westen en noordwesten).
cuts.push(niche([-.2,TV],W,pointed(2.4,G0+.9,16.2),.5),niche([-.2,TV],W,pointed(1.8,17.6,24.6)));
for(const s of [-3.2,-1.6,0,1.6,3.2])cuts.push(niche([-.2,TV+s],W,pointed(.9,25.6,29.6)));
for(const s of [-1.6,0,1.6,3.2])cuts.push(niche([1.8+s*1.2,-1.8],S,pointed(.9,25.6,29.6)),niche([1.8+s*1.2,8.25],N,pointed(.9,25.6,29.6)));
// Bovenste geleding: twee galmgaten en een wijzerplaat per zijde.
for(const s of [-1.0,1.0]){cuts.push(niche([.6,TV+s],W,pointed(1.0,33.4,37.6)),niche([TU+s,-.7],S,pointed(1.0,33.4,37.6)),
  niche([TU+s,7.1],N,pointed(1.0,33.4,37.6)),niche([8.4,TV+s],E,pointed(1.0,33.4,37.6)));}
cuts.push(niche([.6,TV],W,round(1.9,39.2),.3),niche([TU,-.7],S,round(1.9,39.2),.3),niche([TU,7.1],N,round(1.9,39.2),.3),niche([8.4,TV],E,round(1.9,39.2),.3));
// Zijbeuken: een spitsboogvenster in elke topgevel; lichtbeukvensters tussen de topgevels.
for(let i=0;i+1<BAYS.length;i++){const m=(BAYS[i]+BAYS[i+1])/2;cuts.push(niche([m,-6.8],S,pointed(1.3,12.6,19.2)),niche([m,12.97],N,pointed(1.3,12.6,19.2)));}
for(const u of BAYS.slice(1,-1))cuts.push(niche([u,NS],S,pointed(1.0,18.6,21.7)),niche([u,NN],N,pointed(1.0,18.6,21.7)));
// Kapellen bij de toren: een venster in elk vrij vlak van de kop.
for(const [poly,idx] of [[chapelS,[0,1,2]],[chapelN,[0,1,2]]])for(const i of idx){const p=poly[i],q=poly[i+1],n=facetNormal(p,q);
  cuts.push(niche([(p[0]+q[0])/2,(p[1]+q[1])/2],poly===chapelS?n:[-n[0],-n[1]],pointed(1.0,12.8,16.8)));}
// Dwarsschip: een groot venster met maaswerk in beide kopgevels boven de aanbouwen.
cuts.push(niche([XR,XV0],S,pointed(3.0,19.4,27.2)),niche([XR,XV1],N,pointed(3.0,19.9,27.2)));
// Koor: vensters in de zijwanden achter de zijkapellen en in elk vlak van de sluiting; zijkapellen een venster per topgevel.
for(const i of [1,2,3]){const p=apse[i],q=apse[i+1];cuts.push(niche([(p[0]+q[0])/2,(p[1]+q[1])/2],facetNormal(p,q),pointed(1.2,15.0,21.4)))}
cuts.push(niche([53.6,NS],S,pointed(1.0,15.4,21.0)),niche([53.6,NN],N,pointed(1.0,19.0,21.4)));
cuts.push(niche([45.3,12.9],N,pointed(1.2,12.6,18.4)),niche([49.55,12.9],N,pointed(1.2,12.6,18.4)),niche([45.45,-6.8],S,pointed(1.2,12.6,18.8)));
cuts.push(niche([49.6,-10.42],S,pointed(1.2,11.8,15.6)),niche([39.0,-10.42],S,pointed(1.0,11.8,14.6)),niche([43.0,-10.42],S,pointed(1.0,11.8,14.6)));
// Noordportaal: deur in de topgevel; vensters in de lessenaarsaanbouw.
cuts.push(niche([38.5,19.0],N,pointed(1.6,G0,14.4),.5),niche([34.4,16.52],N,pointed(1.0,11.0,13.8)),niche([43.4,16.52],N,pointed(1.0,11.0,13.8)));

const solid=union([nave,choir,transept,transeptGables,aisles,chapels,choirN,choirS,annexes,tower,ridgeTurret,dormers,chimneys,stairTurret,buttresses])
  .subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-1,0 m buiten de gevels (modelcoördinaten): voor de toren, langs beide zijbeuken (niet voor het noordportaal, waar de straat 0,4 m lager ligt),
// achter de koorsluiting en in de tuin aan de zuidkant.
const gp=[[-1.0,-.6],[-1.0,7.4],[12.0,13.8],[21.5,13.8],[30.0,13.8],[56.2,8.4],[58.1,3.15],[56.2,-2.2],[12.0,-7.6],[26.0,-7.6],[40.0,-11.2],[55.0,-11.2]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'H.H. Ewaldenkerk Druten',origin:O,xAxis:axis,groundOffsetMetres:-.2,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0225100000000089'],
  description:'Rooms-katholieke H.H. Ewaldenkerk (P.J.H. Cuypers, 1874-1877, rijksmonument 409259) in Druten: neogotische driebeukige kruisbasiliek met schip en koor onder één zadeldak van 58 graden en een vijfzijdige koorsluiting, een dwarsschip met topgevels, zijbeuken en zijkapellen met dwarskappen boven topgevels, twee veelhoekige kapellen met tentdaken naast de westtoren, lage sacristieën, het noordportaal, een traptorentje, schoorstenen, dakkapellen, steunberen, spitsboogvensters als nissen, een open klokkentorentje met naald op de kruising en een westtoren met twee geledingen, pinakels, vier hoektorentjes en een achtkante naaldspits tot NAP +73,1; X langs de nok van het schip naar het koor (oost), Y naar het noorden, oorsprong op de nok van het schip op het maaiveld (NAP +9,85).',
  realWorld:{groundNapM:G0,ridgeNapM:RZ,eavesNapM:EAVE,roofPitchDeg:58,aisleRidgeNapM:AZ,aisleValleyNapM:+(AZ-AK*2.45).toFixed(2),transeptRidgeNapM:XZ,transeptEavesNapM:xEave,
    chapelTopNapM:23.3,towerLowerBalustradeNapM:31.9,towerUpperBalustradeNapM:41.9,cornerSpireTopNapM:52.6,spireTopNapM:73.1,ridgeTurretTopNapM:45.0,
    churchM:[+(57.3+.2).toFixed(2),+(XV1-XV0).toFixed(2)],towerM:[9.5,10.05],built:'1875-1877',architect:'P.J.H. Cuypers'},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/409259','https://www.archimon.nl/gelderland/drutenewalden.html','https://www.openstreetmap.org/way/293925332',
    'https://commons.wikimedia.org/wiki/File:Druten,_de_Sint-Ewaldenkerk_RM409259_IMG_3758_2026-10-05_16.05.jpg','https://commons.wikimedia.org/wiki/File:Druten_RM_Ewaldenkerk_1.jpg','https://commons.wikimedia.org/wiki/File:Druten_RM_Ewaldenkerk_2.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0225100000000089','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
