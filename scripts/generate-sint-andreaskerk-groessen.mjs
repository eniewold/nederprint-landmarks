import {union,hull,prism,rect,circle,strip,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Andreaskerk in Groessen (gemeente Duiven), Dorpstraat 7, rijksmonument 14179; sinds 2024 aan de eredienst onttrokken.
// Romaanse tufstenen westtoren (circa 1150-1180, drie geledingen met lisenen en boogfriezen) met een zeer hoge, ingesnoerde
// naaldspits met uurwerkkapelletjes; laatgotisch pseudobasilicaal schip (circa 1500) onder één hoog dak met een knik boven de
// zijbeuken; in 1921 een noordelijke uitbouw met schilddak; in 1932-1933 naar ontwerp van H.W. Valk een monumentaal dwarspand
// met een hoge, dwars gekapte kruisingstoren (zadeldak met topgevels en dakruiter) en een koor met driezijdige apsis.
// Het dwarspand heeft lage zijbeuken met lessenaarsdaken, topgevels met kniestukken en pinakels, dakkapellen in de vorm van
// gevelkapellen boven de zijbeuken, en aan het zuideinde een lagere travee met schoorsteen. Eén BAG-pand (0226100000010984,
// bouwjaar 1200) voor het hele complex (Rijksmonumentenregister; Wikipedia; foto's Commons/RCE 20091997, 20359541, 2009-2022).
// Twee gebouwstelsels: het dwarspand van Valk ligt op -1,2 graden in RD (BAG-gevels -1,1 tot -1,2; de AHN-nokken evenwijdig),
// het oude schip en de toren op -2,5 graden (BAG-gevels -2,48). Hoofdstelsel: u langs -1,2 graden (naar het oosten), v 90 graden
// linksom (naar het noorden), (0, 0) op RD 199170 / 438322 midden in de viering. Het schip wordt in zijn eigen stelsel (u', v')
// om hetzelfde punt gebouwd en daarna -1,3 graden gedraaid. Hoogtes in NAP; het maaiveld loopt af van NAP +11,8 (noordwest)
// via +11,6 (schip) naar +11,2 (oost) en +11,1 (zuid, AHN dtm_05m); het model staat op NAP +11,1.
const slug='sint-andreaskerk-groessen',deg=-1.2,rad=deg*Math.PI/180,G0=11.1,B=G0-.3;
const RD0=[199170,438322],O=RD0,axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
// Dakvlak z = a u + b v + c; trim snijdt alles erboven weg. keep houdt n·p >= d (voor schuine afschuiningen).
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top=45)=>trim(prism(poly,B,top),planes);
const lift=(planes,d)=>planes.map(([a,b,c])=>[a,b,c+d]);
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
// Zadeldak met de nok evenwijdig aan u (nok op v = vr, hoogte zr, helling k) of aan v (nok op u = ur).
const ridgeU=(vr,zr,k)=>[[0,k,zr-k*vr],[0,-k,zr+k*vr]];
const ridgeV=(ur,zr,k)=>[[k,0,zr-k*ur],[-k,0,zr+k*ur]];
// Blinde nissen; het profiel (s, z) op het gevelvlak wordt aan de achterkant evenveel verlaagd als de nis diep is, zodat het
// plafond onder 45 graden de muur in loopt en zonder steun print. Spitsboog met een top van minstens 60 graden.
const pointed=(w,z0,z1)=>{const r=w/2,h=Math.min(r*1.4,z1-z0-.2);return [[-r,z0],[r,z0],[r,z1-h],[r*.6,z1-h*.3],[0,z1],[-r*.6,z1-h*.3],[-r,z1-h]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const square=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1],[-r,z1]]};
const disc=(r,zc)=>Array.from({length:12},(_,k)=>[r*Math.cos(k*Math.PI/6),zc+r*Math.sin(k*Math.PI/6)]);
const niche=([u,v],n,prof,depth=.35,front=.15)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
// Steunbeer op de muurlijn (u, v) met buitennormaal n: breedte w, uitsprong d, tot z1 aan de muur en z2 aan de voorkant.
const buttress=([u,v],n,w,d,z1,z2)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [e,z] of [[-.3,z1],[d,z2]])for(const zz of [B,z])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],zz]);return hull(p)};
const box=(u0,v0,u1,v1,z0,z1)=>prism(rect(u0,v0,u1,v1),z0,z1);
// Pinakel of kruisblok op een gevelpunt: vierkant blok met een piramidetje.
const finial=(u,v,z0,z1,w=.9)=>union([box(u-w/2,v-w/2,u+w/2,v+w/2,z0,z1-w*.6),hull([...at(rect(u-w/2,v-w/2,u+w/2,v+w/2),z1-w*.6),[u,v,z1]])]);

// ---------------- Dwarspand (Valk, 1932-1933) ----------------
// Armen (AHN-dwarsprofiel, mediaan over 10 m): nok op u = 0,6 en NAP +26,75, helling 1,13 (48 graden; 3D BAG 1,12-1,13),
// gevels op u = -6,9 en 8,1 (BAG -6,86; de AHN-goten op -7,1 en 8,3), goten op NAP +18,3. Noordgevel op v = 18,2 (BAG),
// de hoge zuidarm eindigt op v = -17,4 met een topgevel boven de lagere eindtravee (nok NAP +25,45, helling 1,17, gevel
// v = -23,28; BAG en AHN), waarvan het dak aan de oostkant doorloopt tot de hoek op u = 9,4.
const TU0=-6.9,TU1=8.1,TR=.6,TZ=26.75,TK=1.13,TV1=18.2,TVS=-17.4,EV=-23.28,EZ=25.45,EK=1.17;
const armRoof=ridgeV(TR,TZ,TK),endRoof=ridgeV(.55,EZ,EK);
const arms=roofed(rect(TU0,TVS,TU1,TV1),armRoof);
const endBay=roofed(rect(-6.86,EV,9.4,TVS+.2),endRoof);
// Topgevels: muurplaat van 0,45 m die 0,35 m boven de dakvlakken uitkomt, met pinakel op de top en kniestukken aan de voet.
const gableN=roofed(rect(TU0,TV1-.45,TU1,TV1),lift(armRoof,.35));
const gableStep=roofed(rect(TU0,TVS-.45,TU1,TVS),lift(armRoof,.35));
const gableS=roofed(rect(-6.86,EV,9.4,EV+.45),lift(endRoof,.35));
const kneel=(u,v,z)=>finial(u,v,B,z+1.0,1.0);
const transeptTrim=union([gableN,gableStep,gableS,
  finial(TR,TV1-.45,TZ-.5,27.4),finial(TR,TVS,TZ-.5,27.7),finial(.55,EV+.45,EZ-.5,26.6),
  kneel(TU0+.4,TV1-.4,18.3),kneel(TU1-.4,TV1-.4,18.3),kneel(-6.86+.4,EV+.4,16.8),
  // Schoorsteen op de westflank van de zuidgevel (foto 2019), top NAP +27,8 (AHN).
  box(-1.6,EV+.1,-.6,EV+1.0,20,27.8)]);

// Lage zijbeuken. West van de zuidarm: plat dak op NAP +15,75 (AHN 15,6-15,8) voor u < -9,9 en een lessenaarsdak van
// NAP +15,75 tot +17,35 tegen de armgevel (3D BAG helling 0,53). Oost langs beide armen: lessenaarsdak van NAP +17,3 aan de
// armgevel naar +15,8 op de buitenmuur u = 10,5 (AHN, 3D BAG 0,71); de zuidelijke loopt tot v = -19,4 (BAG).
const aisles=union([
  box(-12.43,-17.6,-9.92,-11.0,B,15.75),
  roofed(rect(-9.95,-17.6,TU0+.1,-7.3),[[.523,0,15.75+.523*9.92]]),
  roofed(rect(TU1-.1,-19.4,10.52,-7.3),[[-.62,0,17.3+.62*TU1]]),
  roofed(rect(TU1-.1,8.4,10.46,16.6),[[-.62,0,17.3+.62*TU1]])]);
// Gevelkapellen (dakkapellen in de goot) boven de zijbeuken: 2,6 m breed, muren tot NAP +19,6 en een zadeldakje tot +21,0
// (AHN: verhogingen tot 20,6-21,0 op v = -14, -9 en 16,6 west en -14, -9, 11 en 15,5 oost; foto's 2009, 2022).
const dormer=(uw,dir,v)=>{const u0=dir<0?uw-.15:uw-2.4,u1=dir<0?uw+2.4:uw+.15;return roofed(rect(u0,v-1.3,u1,v+1.3),ridgeU(v,21.0,1.08))};
const dormerSpots=[[TU0,-1,-14],[TU0,-1,-9],[TU0,-1,16.6],[TU1,1,-14],[TU1,1,-9],[TU1,1,11],[TU1,1,15.5]];
const dormers=union(dormerSpots.map(([u,d,v])=>dormer(u,d,v)));

// Kruisingstoren: een hoog dwars zadeldak (nok evenwijdig aan u) over de volle breedte van het dwarspand, v = -3,7 tot 4,9,
// nok op v = 0,6 en NAP +34,45, helling 1,5 (56 graden; AHN 1,55, 3D BAG 1,52-1,55), goten op NAP +28,0; topgevels met
// pinakels (AHN 36,0 west en 35,2 oost). Dakruiter midden op de nok: vierkante voet, lantaarn en achtzijdige naald tot
// NAP +42,5 (foto's 2009 en RCE 20359541; de AHN ziet alleen de voet op 36,6).
const CV0=-3.7,CV1=4.9,CVR=.6,CZ=34.45,CK=1.5,crossRoof=ridgeU(CVR,CZ,CK);
const crossing=roofed(rect(TU0,CV0,TU1,CV1),crossRoof);
const oct=(c,r,z)=>at(circle(c,r/Math.cos(Math.PI/8),8,Math.PI/8),z);
const fleche=union([box(TR-.9,CVR-.9,TR+.9,CVR+.9,CZ-1.5,36.6),hull([...oct([TR,CVR],.9,36.6),...oct([TR,CVR],.6,37.0)]),
  hull([...oct([TR,CVR],.6,36.9),...oct([TR,CVR],.55,38.2)]),hull([...oct([TR,CVR],.6,38.1),[TR,CVR,42.5]])]);
const crossingTrim=union([
  roofed(rect(TU0,CV0,TU0+.45,CV1),lift(crossRoof,.35)),roofed(rect(TU1-.45,CV0,TU1,CV1),lift(crossRoof,.35)),
  finial(TU0+.45,CVR,CZ-.5,36.0),finial(TU1-.45,CVR,CZ-.5,35.2),fleche]);

// Koor (u = 8 tot 13,55, v = -3,5 tot 4,45; BAG) met een driezijdige apsis tot u = 15,75. Nok op v = 0,48 en NAP +27,15;
// het AHN-dwarsprofiel is bovenaan steil (1,75) en onderaan vlakker (0,9), met de goot op NAP +21,35. De apsisvlakken lopen
// met helling 1,4 van de goot op naar de nok (AHN: de nok eindigt op u = 11,6).
const CH0=8.0,CHV0=-3.5,CHV1=4.45,CHC=.48,CHZ=27.15,CHE=21.35;
const apsePoly=[[13.5,CHV0],[15.75,-1.15],[15.75,2.25],[13.5,CHV1]];
const choirPoly=[[CH0,CHV0],...apsePoly,[CH0,CHV1]];
const kinked=(vc,zr,k1,k2,dk)=>{const zk=zr-k1*dk;return [ridgeU(vc,zr,k1),ridgeU(vc,zk+k2*dk,k2)]};
const [choirSteep,choirFlat]=kinked(CHC,CHZ,1.75,.9,2.6);
const apsePlanes=apsePoly.slice(0,-1).map((p,i)=>{const q=apsePoly[i+1],d=unit([q[0]-p[0],q[1]-p[1]]),n=[-d[1],d[0]];
  // z = CHE + 1,4 · (afstand naar binnen vanaf de rand) = CHE + 1,4 · ((u,v) - p)·n
  return [1.4*n[0],1.4*n[1],CHE-1.4*(p[0]*n[0]+p[1]*n[1])]});
const choir=union([roofed(choirPoly,[...choirSteep,...apsePlanes]),roofed(choirPoly,[...choirFlat,...apsePlanes])]);
// Lage kapellen naast het koor (u tot 13,55; v -7,38 tot -3,5 en 4,45 tot 8,4; BAG) met een lessenaarsdak van NAP +19,0
// tegen het koor naar +15,7 op de buitenmuur (AHN; 3D BAG helling 0,83-0,85).
const chapels=union([roofed(rect(TU1-.1,-7.38,13.55,CHV0+.1),[[0,.85,19.0+.85*3.5]]),roofed(rect(TU1-.1,CHV1-.1,13.5,8.4),[[0,-.85,19.0+.85*4.45]])]);
// Steunberen op de hoeken van de apsis (BAG: 1,4 m uitsprong, 0,6 m breed; hier 0,8 m) en op de zuidwesthoek.
const apseButt=union([buttress([15.75,-1.15],[1,-.32],.8,1.35,19.5,15.5),buttress([15.75,2.25],[1,.4],.8,1.35,19.5,15.5),
  buttress([13.5,CHV0],[.45,-1],.8,1.0,18.8,15.6),buttress([13.5,CHV1],[.45,1],.8,1.0,18.8,15.6)]);

// ---------------- Noordelijke uitbouw (1921) en portalen ----------------
// Uitbouw u = -12,5 tot -6,9 en v = 8,3 tot 14,2: schilddak met de nok evenwijdig aan v op u = -9,7, NAP +22,2 (AHN), helling
// 1,42 (3D BAG 1,41-1,46), goten op NAP +18,2. Daarachter een plat dakje op NAP +15,7 en een lessenaar tegen het dwarspand
// (AHN 15,7-17,0), en aan de straatkant een laag portaal (v tot 19,85, BAG) met een topgevel om de rondboogdeur (foto RCE
// 20359541) en een lessenaarsdak naar het noorden (AHN 15,6 tot 14,3).
const wingRoof=[...ridgeV(-9.7,22.2,1.42),[0,-1.42,22.2+1.42*11.4]];
const wing=roofed(rect(-12.5,7.0,TU0+.1,14.2),wingRoof);
const nwLow=union([box(-12.5,14.1,-9.5,TV1,B,15.7),roofed(rect(-9.55,14.1,TU0+.1,TV1),[[.5,0,15.8+.5*9.5]]),
  roofed(rect(-12.3,TV1-.1,-6.13,19.85),[[0,-.79,15.6+.79*TV1]])]);
const porchGable=roofed(rect(-10.0,TV1,-7.6,19.85),ridgeV(-8.8,16.7,1.0));

// ---------------- Schip (circa 1500) en toren, in het stelsel (u', v') van -2,5 graden ----------------
// Schip: v' = -7,6 tot 8,1 (BAG), westgevel op u' = -21,82 (zuid) en -22,31 (noord), loopt tot onder de kruisingstoren door.
// Pseudobasilicaal dak: nok op v' = 0,25 en NAP +28,7 (AHN 28,6-28,7), boven het middenschip helling 1,45 (55 graden; 3D BAG
// 1,41-1,42), boven de zijbeuken vanaf de knik op 4,4 m uit de nok (NAP +22,3) helling 1,0 (3D BAG 1,01-1,05), goot op +18,85.
const NV0=-7.6,NV1=8.1,NVC=.25,NZ=28.7;
const [naveSteep,naveFlat]=kinked(NVC,NZ,1.45,1.0,4.4);
const navePoly=[[-21.82,NV0],[-2.5,NV0],[-2.5,NV1],[-22.31,NV1],[-22.31,3.5],[-23.0,3.5],[-23.0,-4.1],[-21.82,-4.1]];
const nave=union([roofed(navePoly,naveSteep),roofed(navePoly,naveFlat)]);
// Steunberen tegen de zuidmuur (BAG u' -17,22..-16,66 en -12,24..-11,68, 0,9 m uitsprong; hier 0,8 m breed), één tegen de
// noordmuur en een hoeksteunbeer op de zuidwesthoek (BAG).
const naveButt=union([buttress([-16.94,NV0],S,.8,.9,16.6,13.6),buttress([-11.96,NV0],S,.8,.9,16.6,13.6),
  buttress([-17.0,NV1],N,.8,.9,16.6,13.6),buttress([-21.82,NV0],[-1,-1],.8,1.0,16.0,13.2)]);
// Omlijsting van de kruisigingsgroep tegen de westgevel, noordelijk van de toren, met een lessenaarsdakje tot NAP +20,0
// (AHN 17,8-20,0; foto's RCE 20091997 en 2007). Het portaaltje in de zuidwesthoek valt onder het schipdak (AHN).
const nwCorner=roofed(rect(-23.4,4.6,-22.2,7.6),[[.9,0,20.0+.9*22.31]]);

// Toren: u' = -28,36 tot -22,96, v' = -2,73 tot 3,51 (BAG), muren tot NAP +29,3 met een kroonlijst van 0,35 m onder 45 graden
// (de AHN ziet de voet van de spits op NAP +28,8-29,4 tot 0,4 m buiten de muren). Drie geledingen (foto RCE 20091997):
// spaarvelden met boogfriezen tot 7,3 en 11,5 m boven het maaiveld, daarboven per zijde twee galmgaten (15,3-17,3 m).
// Spits: vierkante, ingesnoerde voet van de kroonlijst naar een achtkant van 4,1 m over de vlakken op NAP +33,6 (AHN), met op
// elke zijde een uurwerkkapelletje, dan een achtzijdige naald tot NAP +53,6 (AHN-top 53,4 op de as).
const TW0=-28.36,TW1=-22.96,TS0=-2.73,TS1=3.51,TC=29.3,TO=.35,tc=[(TW0+TW1)/2,(TS0+TS1)/2];
const towerRect=rect(TW0,TS0,TW1,TS1),towerTop=rect(TW0-TO,TS0-TO,TW1+TO,TS1+TO);
const SPK=33.6,SPT=53.6,octR=2.05;
const spireBase=hull([...at(towerTop,TC),...oct(tc,octR,SPK)]);
const needle=hull([...oct(tc,octR,SPK-.01),[tc[0],tc[1],SPT]]);
const clocks=union([[-1,0],[1,0],[0,-1],[0,1]].map(([du,dv])=>{
  const half=dv===0?(TW1-TW0)/2:(TS1-TS0)/2,cu=tc[0]+du*(half-.15),cv=tc[1]+dv*(half-.15),iu=tc[0]+du*.8,iv=tc[1]+dv*.8;
  const w=.7,p=dv===0?rect(Math.min(cu,iu),cv-w,Math.max(cu,iu),cv+w):rect(cu-w,Math.min(cv,iv),cu+w,Math.max(cv,iv));
  return union([prism(p,TC,32.4),hull([...at(p,32.4),[cu,cv,33.2],[iu,iv,33.2]])]);}));
const tFace={W:[[TW0,tc[1]],W,TS1-TS0],E:[[TW1,tc[1]],E,TS1-TS0],S:[[tc[0],TS0],S,TW1-TW0],N:[[tc[0],TS1],N,TW1-TW0]};
const tCuts=[];
for(const [f,[[u,v],n,len]] of Object.entries(tFace)){
  if(f==='E')continue; // de oostzijde gaat tot de nok schuil achter het schipdak
  const a=unit(n),t=[-a[1],a[0]],pt=s=>[u+t[0]*s,v+t[1]*s];
  const lis=.8,inner=len-2*lis;
  // Eerste geleding: twee spaarvelden met boogfries (rondboog) tot 7,0 m; tweede: drie velden tot 11,2 m.
  if(f==='N'||f==='S')for(const s of [-inner/4-.15,inner/4+.15])tCuts.push(niche(pt(s),n,round(inner/2-.3,G0+1.0,G0+7.0),.25));
  for(const s of [-inner/3,0,inner/3])tCuts.push(niche(pt(s),n,round(inner/3-.35,G0+7.6,G0+11.2),.25));
  // Galmgaten: twee per zijde, 1,3 m breed, rondboog (oostzijde boven het schipdak).
  for(const s of [-1.15,1.15])tCuts.push(niche(pt(s),n,round(1.3,G0+15.3,G0+17.4),.4));
}
// Westportaal (omlijsting van basaltlava) en het spitsboogvenster erboven (foto's RCE 20294509, 2022).
tCuts.push(niche([TW0,tc[1]],W,round(1.8,G0+.15,G0+3.4),.45),niche([TW0,tc[1]],W,pointed(1.2,G0+4.4,G0+6.8),.35));
const tower=union([prism(towerRect,B,TC-.4).subtract(union(tCuts)),hull([...at(towerRect,TC-.75),...at(towerTop,TC-.4),...at(towerTop,TC)]),
  spireBase,needle,clocks]);

// Vensters als nissen in het schip: twee spitsbogen per zijde van 1,6 m (foto's RCE 20091997, 2022).
const naveCuts=[];
for(const u of [-19.6,-14.4]){naveCuts.push(niche([u,NV0],S,pointed(1.6,G0+2.7,G0+6.6)),niche([u,NV1],N,pointed(1.6,G0+2.7,G0+6.6)))}
const naveBlock=union([nave,naveButt,nwCorner]).subtract(union(naveCuts));
const westPart=union([naveBlock,tower]).rotate([0,0,-1.3]);

// ---------------- Vensters en deuren in het dwarspand ----------------
const cuts=[];
// Noordgevel: twee hoge lancetten en een oculus (foto RCE 20359541). Zuidgevel: twee lancetten, oculus, twee lage vensters.
for(const s of [-1.55,1.55]){cuts.push(niche([TR+s,TV1],N,pointed(1.3,G0+2.6,G0+11.2)));cuts.push(niche([.55+s,EV],S,pointed(1.2,G0+4.4,G0+10.6)),niche([.55+s,EV],S,pointed(.9,G0+1.4,G0+3.4)))}
cuts.push(niche([TR,TV1],N,disc(.5,24.4)),niche([.55,EV],S,disc(.5,23.4)));
// Kruisingstoren: oculus en twee lancetten in de westgevel, lancetten in de noord- en zuidmuur boven de armdaken, twee
// blinde lancetten in de oostgevel (foto's 2009, RCE 20091997).
cuts.push(niche([TU0,CVR],W,disc(.9,31.6)));
for(const v of [-2.3,3.5])cuts.push(niche([TU0,v],W,pointed(1.0,25.6,28.0)));
for(const u of [-4.2,5.2])cuts.push(niche([u,CV0],S,pointed(1.1,23.2,27.3)),niche([u,CV1],N,pointed(1.1,23.2,27.3)));
for(const v of [CVR-1.3,CVR+1.3])cuts.push(niche([TU1,v],E,pointed(1.0,28.3,31.3)));
// Apsis: een lancet per zijde (foto 2009); kapellen: oculi in de oostmuren en kleine vensters opzij.
const apseFaces=[[[14.62,-2.33],[.72,-.69]],[[15.75,.55],E],[[14.62,3.35],[.70,.71]]];
for(const [p,n] of apseFaces)cuts.push(niche(p,n,pointed(1.3,G0+2.8,G0+8.9)));
cuts.push(niche([13.55,-5.45],E,disc(.55,G0+3.3)),niche([13.5,6.4],E,disc(.55,G0+3.3)));
for(const u of [11.3,12.7])cuts.push(niche([u,-7.38],S,pointed(.9,G0+1.2,G0+3.2)),niche([u,8.4],N,pointed(.9,G0+1.2,G0+3.2)));
// Zijbeuken: kleine lancetten in de buitenmuren; gevelkapellen: een venster in de voorkant.
for(const v of [-17,-13.5,-10.5])cuts.push(niche([10.52,v],E,pointed(.9,G0+1.2,G0+3.3)));
for(const v of [10.3,15.4])cuts.push(niche([10.46,v],E,pointed(.9,G0+1.2,G0+3.3)));
for(const [u,d,v] of dormerSpots)cuts.push(niche([u+d*.15,v],[d,0],round(1.3,18.45,20.0),.3));
// West: rode deur in rondboog in het lage zijbeukblok (foto 2022), vensters in de zuidmuur ervan; uitbouw: twee lancetten in
// de westmuur; portaal: rondboogdeur.
cuts.push(niche([-12.43,-14.3],W,round(1.4,G0+.15,G0+2.8)),niche([-12.5,10.0],W,pointed(1.0,G0+2.4,G0+5.6)),niche([-12.5,12.5],W,pointed(1.0,G0+2.4,G0+5.6)));
for(const u of [-11.2,-8.4])cuts.push(niche([u,-17.6],S,pointed(.9,G0+1.2,G0+3.2)));
cuts.push(niche([-8.8,19.85],N,round(1.4,G0+.15,G0+2.9)));

const east=union([arms,endBay,transeptTrim,aisles,dormers,crossing,crossingTrim,choir,chapels,apseButt,wing,nwLow,porchGable]).subtract(union(cuts));
const solid=union([east,westPart]).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,9 m buiten de gevels (modelcoördinaten = hoofdstelsel): de laagste (zuidgevel, NAP +11,07) bepaalt de
// hoogte, zodat de voet aan de lage zuid- en oostkant niet zweeft; in het noordwesten ligt het maaiveld tot 0,7 m hoger.
const gp=[[-17,-8.6],[-11,-18.4],[2,-24.1],[11.3,-12],[16.6,.5],[11.3,12],[-1,19.0],[-9,20.7],[-17,9.0],[-29.3,.5]];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Andreaskerk Groessen',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0226100000010984'],
  description:'Sint-Andreaskerk in Groessen: romaanse westtoren met spaarvelden, galmgaten en een ingesnoerde achtzijdige naaldspits met uurwerkkapelletjes, laatgotisch pseudobasilicaal schip onder één geknikt dak met steunberen, noordelijke uitbouw van 1921 met schilddak, en het dwarspand van H.W. Valk (1933) met een hoge, dwars gekapte kruisingstoren met topgevels en dakruiter, armen met topgevels en pinakels, een lagere zuidtravee met schoorsteen, lage zijbeuken met gevelkapellen, koor met driezijdige apsis, kapellen en portalen; vensters als nissen; oorsprong midden in de viering, x-as langs het dwarspand naar het oosten.',
  realWorld:{groundNapM:G0,groundNapRangeM:[11.07,11.8],towerShaftTopNapM:TC,spireOctagonNapM:SPK,spireTopNapM:SPT,naveRidgeNapM:NZ,naveEavesNapM:18.85,transeptRidgeNapM:TZ,transeptEavesNapM:18.27,southBayRidgeNapM:EZ,crossingRidgeNapM:CZ,crossingEavesNapM:28.0,flecheTopNapM:42.5,choirRidgeNapM:CHZ,wingRidgeNapM:22.2,towerM:[+(TW1-TW0).toFixed(2),+(TS1-TS0).toFixed(2)],naveWidthM:+(NV1-NV0).toFixed(2),transeptM:[+(TU1-TU0).toFixed(2),+(TV1-EV).toFixed(2)],towerBuilt:'1150-1180',naveBuilt:'circa 1500',northWing:1921,transeptBuilt:'1932-1933'},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/14179','https://nl.wikipedia.org/wiki/Sint-Andreaskerk_(Groessen)','https://www.wikidata.org/wiki/Q1975926','https://www.openstreetmap.org/way/281360409','https://commons.wikimedia.org/wiki/Category:Sint-Andreaskerk,_Groessen','https://commons.wikimedia.org/wiki/File:Exterieur_naar_het_zuid-westen_-_Groessen_-_20091997_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_noordwestgevel_met_kerktoren_-_Groessen_-_20359541_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Groessen,_kerk_foto2_2009-07-26.JPG','https://commons.wikimedia.org/wiki/File:Groessen,_de_Sint-Andreaskerk_RM14179_IMG_9022_2019-04-01_15.50.jpg','https://commons.wikimedia.org/wiki/File:Sint-Andreaskerk.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0226100000010984','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
