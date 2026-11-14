import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Antonius van Paduakerk in Nijmegen, Groesbeekseweg 92: neogotische bakstenen driebeukige kruisbasiliek van Jos Margry,
// 1916-1917; gemeentelijk monument (2008). Schip van twee traveeën plus een voorbouw (de onvoltooide toren: de geplande toren
// van 50 m is nooit gebouwd; de vertandingen en de grote spitsboog in de voorgevel zijn de aansluitingen), een dwarsschip van
// twee beuken naast elkaar met twee evenwijdige nokken en een schild over beide beuken aan elke kopgevel, op de viering een
// zeskantige koepel (leien tentdak) met een zeskantige lantaarn met wimbergen, een open klokkenstoel en een naaldspits; koor
// met vijfzijdige sluiting boven een lage omgang, aan weerszijden van het koor kapellen met zadeldaken en een dwarse vleugel
// met topgevel, een sacristie met afgeplat schilddak, twee traptorens met achtkante spitsen in de hoeken tussen dwarsschip en
// koorkapellen, lage hoekkapellen met schilddaken tussen dwarsschip en zijbeuken, lessenaardaken over de zijbeuken, een
// ingangsportaal met topgevel in de voorgevel en twee kleine portalen voor de zijbeuken. De pastorie (1917, ook van Margry)
// hoort bij hetzelfde BAG-pand en staat links voor de kerk: twee bouwlagen onder een afgeplat schilddak met dakkapellen.
// Gebouwstelsel: u langs de nok van het koor naar de voorgevel (46,2 graden in RD, evenwijdig aan de BAG-gevels en de 3D
// BAG-dakvlakken), v 90 graden linksom (naar het noordwesten); (0, 0) op RD 187950,4 / 427793,4. De kerkas ligt op v = -0,5;
// de oorsprong van het model ligt in het midden van de viering (u 0,6, v -0,5). Hoogtes in NAP; maaiveld rondom NAP +35,0 tot
// +35,7 (AHN dtm_05m), model op +35,35.
const slug='sint-antonius-van-padua-nijmegen',G0=35.35,B=G0-.3,deg=46.2,rad=deg*Math.PI/180;
const ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]],C0=[187950.4,427793.4],XU=.6,XV=-.5;
const O=[+(C0[0]+XU*ax[0]+XV*nx[0]).toFixed(2),+(C0[1]+XU*ax[1]+XV*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; trim snijdt alles erboven weg.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top=75)=>trim(prism(poly,B,top),planes);
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
// Dakvlak dat met helling k oploopt vanaf een goot op hoogte e langs de rand p-q, naar de kant van het punt inside.
const edgePlane=(p,q,e,k,inside)=>{const d=unit([q[0]-p[0],q[1]-p[1]]);let n=[-d[1],d[0]];
  if((inside[0]-p[0])*n[0]+(inside[1]-p[1])*n[1]<0)n=[-n[0],-n[1]];return [k*n[0],k*n[1],e-k*(p[0]*n[0]+p[1]*n[1])]};
const outN=(p,q,inside)=>{const [a,b]=edgePlane(p,q,0,1,inside);return [-a,-b]};
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
const bis=(a,b)=>unit([a[0]+b[0],a[1]+b[1]]);
const dirOf=(degA)=>[Math.cos(degA*Math.PI/180),Math.sin(degA*Math.PI/180)];
// Spitsboog als veelhoek (s, z): zijden recht tot z1 - h, dan in twee bogen naar de top (koorden steiler dan 50 graden).
const pointed=(w,z0,z1)=>{const r=w/2,h=Math.min(r*1.6,(z1-z0)*.6),zs=z1-h;
  return [[-r,z0],[r,z0],[r,zs],[-r,zs],[r*.5,zs+.62*h],[-r*.5,zs+.62*h],[0,z1]]};
const round=(w,z0,z1)=>{const r=w/2,zc=z1-r,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const a=k*Math.PI/6;p.push([r*Math.cos(a),zc+r*Math.sin(a)])}return p};
const square=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
// Blinde nis: het profiel op het gevelvlak loopt aan de achterkant evenveel omlaag als de nis diep is (plafond onder 45 graden).
const niche=([u,v],n,prof,depth=.35,front=.15)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
// Steunbeer op de muurlijn (u, v) met buitennormaal n: breedte w, uitsprong d, tot z1 aan de muur en z2 aan de voorkant.
const buttress=([u,v],n,w,d,z1,z2,z0=B)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [e,z] of [[-.3,z1],[d,z2]])for(const zz of [z0,z])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],zz]);return hull(p)};
// Dakkapel met zadeldakje: front op (u, v) met buitennormaal n, breedte w, muur tot zw, nok zr, diepte d naar binnen.
const dormer=([u,v],n,w,zw,zr,d=2.2,z0=zw-3)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  const P=(s,e,z)=>[u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z];
  for(const e of [0,-d]){for(const s of [-w/2,w/2])p.push(P(s,e,z0),P(s,e,zw));p.push(P(0,e,zr))}return hull(p)};
const oct=(c,ap,z)=>at(circle(c,ap/Math.cos(Math.PI/8),8,Math.PI/8),z);
const hex=(c,ap,z)=>at(circle(c,ap/Math.cos(Math.PI/6),6,Math.PI/6),z);
const g=(h)=>G0+h;
const VC=-.5;

// ---------------- Schip en koor ----------------
// Muren v = -6,1 en 5,1 (AHN: dakrand; 3D BAG dakvlakken z = 58,56 + 1,238 v en 57,10 - 1,247 v, nok op v = -0,55 en
// NAP +57,83), goot NAP +50,9 (frontale foto: voet van de topgevel). Van de koorsluiting (middelpunt u = -14,0) tot de
// voorgevel op u = 29,03 (BAG).
const NV0=-6.1,NV1=5.1,RZ=57.83,EV=50.9,K=(RZ-EV)/5.6,FR=29.03;
const naveRoof=[[0,K,RZ-K*VC],[0,-K,RZ+K*VC]];
const nave=roofed(rect(-14.0,NV0,FR,NV1),naveRoof);
// Dakkapellen op het schip (foto's): twee per kant.
const naveDormers=union([19.0,24.6].flatMap(u=>[dormer([u,VC+3.3],N,1.2,RZ-K*3.3+1.1,RZ-K*3.3+1.8),dormer([u,VC-3.3],S,1.2,RZ-K*3.3+1.1,RZ-K*3.3+1.8)]));

// ---------------- Voorbouw (onvoltooide toren) ----------------
// BAG: voorgevel u = 29,03, hoeken met vertanding v = -6,82 en 5,75 (breder dan het schip), tot NAP +50,9 (frontale foto);
// daarboven de topgevel van het schip met een rand 0,3 m boven het dak.
const SV0=-6.82,SV1=5.75;
// Grote spitsboog (8,4 m breed, top NAP +46,86) als nis in de voorbouw zelf, zodat het portaal ervoor heel blijft.
const stump=prism(rect(27.0,SV0,FR,SV1),B,EV).subtract(niche([FR,-.37],E,pointed(8.4,41.0,46.86),.4));
const coping=roofed(rect(FR-.45,NV0,FR,NV1),naveRoof.map(([a,b,c])=>[a,b,c+.3]));
// Vertandingen: horizontale tanden van 0,3 m met een schuine onderkant (45 graden), om de 1,6 m, op twee banden van 2,3 m
// aan de randen van de voorgevel, afwisselend lang en kort (frontale foto, tot NAP +47,7).
const teeth=[];
for(let i=0;i<8;i++){const z0=g(.9)+i*1.6;if(z0+.8>47.7)break;const w=i%2?1.4:2.3;
  for(const [v0,v1] of [[SV0,SV0+w],[SV1-w,SV1]])teeth.push(hull([[FR-.05,v0,z0-.3],[FR-.05,v1,z0-.3],[FR+.3,v0,z0],[FR+.3,v1,z0],[FR-.05,v0,z0+.8],[FR-.05,v1,z0+.8],[FR+.3,v0,z0+.8],[FR+.3,v1,z0+.8]]))}
// Ingangsportaal: BAG u = 29,03 tot 31,8, v = -3,18 tot 2,44; topgevel met goot NAP +42,9 en nok +46,7 (foto, 3D BAG).
const PV0=-3.18,PV1=2.44,PC=(PV0+PV1)/2,PU=31.8;
const porch=roofed(rect(FR-.6,PV0,PU,PV1),[[0,1.35,46.7-1.35*PC],[0,-1.35,46.7+1.35*PC]]);
const porchCoping=roofed(rect(PU-.35,PV0,PU,PV1),[[0,1.35,47.0-1.35*PC],[0,-1.35,47.0+1.35*PC]]);
const porchButt=union([PV0,PV1].map(v=>prism(rect(PU-.3,v-.35,PU+.45,v+.35),B,g(2.4))));

// ---------------- Zijbeuken met lessenaardaken (3D BAG) ----------------
// Noord v = 5,1 tot 9,2 (dak 48,006 - 0,428 v), zuid v = -10,74 tot -6,1 (dak 48,483 + 0,408 v), van de hoekkapellen tot de
// voorgevels op u = 28,1. Hoekpijlers aan de buitenkant van de voorgevels.
const AU=28.1;
const aisleN=roofed(rect(15.0,NV1-.1,AU,9.2),[[0,-.428,48.006]]);
const aisleS=roofed(rect(16.0,-10.74,AU,NV0+.1),[[0,.408,48.483]]);
const pier=(v0,v1)=>union([prism(rect(AU-.9,v0,AU+.25,v1),B,g(8.9)),hull([...at(rect(AU-.9,v0,AU+.25,v1),g(8.89)),[AU-.32,(v0+v1)/2,g(10.0)]])]);
const piers=union([pier(8.6,9.8),pier(-11.3,-10.1)]);
// Kleine portalen met topgevel voor beide zijbeuken (BAG; goot NAP +37,85, nok +39,85 uit de frontale foto).
const sidePorch=(v0,v1,u1)=>{const c=(v0+v1)/2,k=2.0/((v1-v0)/2);return roofed(rect(AU-.6,v0,u1,v1),[[0,k,39.85-k*c],[0,-k,39.85+k*c]])};
const sidePorches=union([sidePorch(5.75,8.81,29.79),sidePorch(-9.8,-6.79,29.92)]);
// Steunberen tussen de traveeën van de zijbeuken (BAG).
const aisleButts=union([buttress([21.4,9.2],N,.7,.75,g(5.2),g(4.4)),buttress([22.8,-10.74],S,.9,.6,g(5.2),g(4.4))]);

// ---------------- Dwarsschip: twee beuken naast elkaar ----------------
// Muren u = -8,6 en 9,0, dal op u = 0,2 (NAP +51,25), nokken op u = -4,2 en 4,6 op NAP +56,7 (AHN, 3D BAG), kopgevels
// v = 14,6 en -15,5 (BAG) met één schild over beide beuken (3D BAG helling 1,2, goot NAP +51,0).
const TU0=-8.6,TU1=9.0,TVM=.2,TN=14.6,TS=-15.5,TR=56.7,TK=1.24,TE=51.0;
const hips=[[0,-1.2,TE+1.2*TN],[0,1.2,TE-1.2*TS]];
const beukW=roofed(rect(TU0,TS,TVM,TN),[[TK,0,TR+TK*4.2],[-TK,0,TR-TK*4.2],...hips]);
const beukE=roofed(rect(TVM,TS,TU1,TN),[[TK,0,TR-TK*4.6],[-TK,0,TR+TK*4.6],...hips]);
// Lisenen op de kopgevels: op de hoeken en tussen de twee beuken.
const lisenes=union([TU0+.45,TVM,TU1-.45].flatMap(u=>[prism(rect(u-.45,TN-.1,u+.45,TN+.4),B,50.7),prism(rect(u-.45,TS-.4,u+.45,TS+.1),B,50.7)]));
// Dakkapellen op de schilden en op de oostbeuk (foto's van voor en opzij).
const hipZ=(d)=>TE+1.2*d;
const tDormers=union([...[-4.2,4.6].flatMap(u=>[dormer([u,TN-1.6],N,1.2,hipZ(1.6)+1.0,hipZ(1.6)+1.7),dormer([u,TS+1.6],S,1.2,hipZ(1.6)+1.0,hipZ(1.6)+1.7)]),
  ...[9.5,-10.5].map(v=>dormer([7.4,v],E,1.2,TR-TK*2.8+1.0,TR-TK*2.8+1.7))]);

// ---------------- Vieringkoepel en lantaarn ----------------
// Zeskantig tentdak (3D BAG: zes vlakken met helling 1,41, normalen op 0, ±60, ±120 en 180 graden, top op NAP +63,15) op
// een zeskantige onderbouw binnen het dwarsschip. Lantaarn (foto's): zeskantige trommel met vierpasband (apothema 1,7 m)
// tot NAP +61,8, zes wimbergen tot +63,5, een klokvormig dakje, een open klokkenstoel (dicht gemodelleerd) en een naald
// tot NAP +69,4 (3D BAG hoogste punt 69,7 met kruis; AHN 68,3).
const VX=[.6,VC],DK=1.41,DTOP=63.15,DA=7.6,DE=DTOP-DK*DA;
const domeBase=prism(hex(VX,DA,0).map(([u,v])=>[u,v]),B,DE);
const DL=1.7,DZ=DTOP-DK*DL;
const dome=hull([...hex(VX,DA,DE-.01),...hex(VX,DL,DZ)]);
const drum=hull([...hex(VX,DL,DZ-.01),...hex(VX,DL,61.8)]);
const gablets=union([0,1,2,3,4,5].map(k=>{const a=Math.PI/3*k,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],s=DL*Math.tan(Math.PI/6),p=[];
  for(const e of [0,-.9])for(const [q,z] of [[-s,61.79],[s,61.79],[0,63.5]])p.push([VX[0]+n[0]*(DL+e)+t[0]*q,VX[1]+n[1]*(DL+e)+t[1]*q,z]);return hull(p)}));
const bell=hull([...hex(VX,DL,61.79),...hex(VX,1.25,63.3),...hex(VX,.78,64.1)]);
const belfry=hull([...hex(VX,.78,64.09),...hex(VX,.78,65.3)]);
const belfryCap=hull([...hex(VX,.78,65.29),...hex(VX,.9,65.45),...hex(VX,.9,65.6)]);
const needle=hull([...hex(VX,.9,65.59),[VX[0],VX[1],69.4]]);
const lantern=union([dome,drum,gablets,bell,belfry,belfryCap,needle]);

// ---------------- Koorsluiting met omgang ----------------
// Vijf zijden van een tienhoek (apothema 5,6 = halve koorbreedte) om u = -14,0; schilden met dezelfde helling als het koordak
// (3D BAG 1,24 tot 1,29) tot de nok. Lage omgang eromheen (BAG: buitenzijde op u = -21,4; dak NAP +42,2 tot +43,5).
const AC=[-14.0,VC],AA=5.6;
const ngon=(ap,normals,c)=>{const p=[];for(let i=0;i+1<normals.length;i++){const a0=normals[i],a1=normals[i+1],m=(a0+a1)/2,r=ap/Math.cos((a1-a0)/2*Math.PI/180);
  const d=dirOf(m);p.push([c[0]+r*d[0],c[1]+r*d[1]])}return p};
const AN=[90,108,144,180,216,252,270];
const apseV=ngon(AA,AN,AC);
const apseP=[[-12.0,VC+AA],...apseV,[-12.0,VC-AA]];
const apseEdges=[];for(let i=0;i+1<apseV.length;i++)apseEdges.push([apseV[i],apseV[i+1]]);
const apse=roofed(apseP,[...naveRoof,...apseEdges.map(([p,q])=>edgePlane(p,q,EV,K,AC))]);
const RA=7.3,ringV=ngon(RA,[90,108,144,180,216,252,270],AC);
const ringP=[[-14.0,VC+RA],...ringV,[-14.0,VC-RA]];
const ring=roofed(ringP,[...ringV.slice(0,-1).map((p,i)=>edgePlane(p,ringV[i+1],42.2,.75,AC))]);
// Steunberen op de hoeken van de koorsluiting, boven het omgangsdak.
const apseButts=union(apseV.slice(1,-1).map((p,i)=>{const n=dirOf(126+36*i);return buttress(p,n,.8,.9,48.6,47.8)}));
// Schoorsteen bij de nok van de koorsluiting (foto's achterzijde).
const chimney=prism(rect(-16.0,VC-.45,-15.1,VC+.45),B,58.9);
const apseDormers=union([144,216].map(a=>{const d=dirOf(a),p=[AC[0]+d[0]*(AA-1.9),AC[1]+d[1]*(AA-1.9)];return dormer(p,d,1.1,EV+K*1.9+1.0,EV+K*1.9+1.6,1.8)}));

// ---------------- Koorkapellen ----------------
// Langs het koor: zadeldak met de nok evenwijdig aan de as op 7,4 m van de as (NAP +49,2, 3D BAG helling 1,15) en een schild
// naar het westen. Daarachter een dwarse vleugel met de nok haaks op de as op u = -10,7 (NAP +47,75; 3D BAG 0,931 u + 57,711
// en -0,821 u + 38,963) en een topgevel naar buiten op 13,12 m van de as; het westelijke dakvlak loopt door over de afgeschuinde
// lage hoek (BAG). Noord- en zuidkant gespiegeld om de as.
const mir=(poly)=>poly.map(([u,v])=>[u,2*VC-v]);
const chA=[[TU0+.1,NV1-.1],[TU0+.1,9.6],[-17.0,9.6],[-18.3,7.8],[-18.3,NV1-.1]];
const chBC=[[TU0,8.8],[TU0,12.62],[-14.8,12.62],[-16.0,11.4],[-17.0,9.6],[-17.0,8.8]];
const chapelA=(poly,s)=>roofed(poly,[[0,-1.15*s,49.2+1.15*(VC+7.4*s)*s],[0,1.15*s,49.2-1.15*(VC+7.4*s)*s],[1.0,0,46.0+18.0]]);
const chapelBC=(poly)=>roofed(poly,[[.931,0,57.711],[-.821,0,38.963]]);
const chapels=union([chapelA(chA,1),chapelA(mir(chA),-1),chapelBC(chBC),chapelBC(mir(chBC))]);
const gableCope=union([1,-1].map(s=>{const v=VC+13.12*s,v0=Math.min(v,v-.4*s),v1=Math.max(v,v-.4*s);return roofed(rect(-13.6,v0,TU0+.1,v1),[[.931,0,58.0],[-.821,0,39.25]])}));

// ---------------- Sacristie ----------------
// BAG u = -21,27 tot -10,42, v = -19,94 tot -8,78; schilddak met goot NAP +41,6, helling 1,0 en een plat dak op +43,9 (3D BAG).
const sacP=rect(-21.27,-19.94,-10.42,-8.78);
const sacristy=roofed(sacP,[[0,0,43.9],...[[0,1],[1,2],[2,3],[3,0]].map(([i,j])=>edgePlane(sacP[i],sacP[j],41.6,1.0,[-15.8,-14.4]))]);

// ---------------- Hoekkapellen tussen dwarsschip en zijbeuken ----------------
// Noord u = 8,9 tot 15,25, v tot 14,5; zuid u = 8,9 tot 16,2, v tot -15,5 (BAG); schilddaken met een korte nok tot NAP
// +47,85 (3D BAG-vlakken).
const cornerN=roofed(rect(8.9,NV1-.1,15.25,14.5),[[1.07,0,35.205],[-1.062,0,60.412],[0,-1.076,58.948],[0,1.106,38.709]]);
const cornerS=roofed(rect(8.9,-15.5,16.2,NV0+.1),[[1.034,0,35.775],[-1.055,0,60.142],[0,1.061,60.111],[0,-.998,38.116]]);

// ---------------- Noordportaal ----------------
// Voor de noordelijke kopgevel (BAG u = -9,4 tot -4,55, tot v = 17,35), lessenaardak van NAP +41,3 naar +39,1 (3D BAG).
const northPorch=roofed(rect(-9.4,TN-.2,-4.55,17.35),[[0,-.803,53.005]]);

// ---------------- Traptorens ----------------
// In de hoeken tussen de kopgevels van het dwarsschip en de koorkapellen (AHN-pieken op u = -8,8): vierkante schacht van
// 2,7 m tot NAP +50,6, achtkant (apothema 1,25 m) met vensters tot +55,3, schuine kraag en achtkante leien spits tot +62,0
// (3D BAG-vlakken tot 61,9; foto's).
const turret=(c)=>{const sq=rect(c[0]-1.35,c[1]-1.35,c[0]+1.35,c[1]+1.35);
  const body=union([prism(sq,B,50.6),hull([...oct(c,1.25,50.59),...oct(c,1.25,55.35)]),hull([...oct(c,1.25,55.34),...oct(c,1.5,55.6),...oct(c,1.5,55.75)]),hull([...oct(c,1.5,55.74),[c[0],c[1],62.0]])]);
  const cuts=[0,2,4,6].map(k=>{const a=Math.PI/4*k,n=[Math.cos(a),Math.sin(a)];return niche([c[0]+n[0]*1.25,c[1]+n[1]*1.25],n,round(.55,53.0,54.9),.3)});
  return body.subtract(union(cuts))};
const turrets=union([turret([-8.8,13.7]),turret([-8.8,-14.6])]);

// ---------------- Pastorie (zelfde BAG-pand) ----------------
// BAG u = 26,83 tot 43,35, v = -26,4 tot -11,2 met erkers op de west- en oosthoek; afgeplat schilddak met goot NAP +44,0,
// helling 1,08 en plat dak op +49,6 (3D BAG); dakkapellen (foto's) en een schoorsteen. Lage verbinding naar de kerk (NAP +39,1).
const PS=[[26.83,-26.45],[43.35,-26.45],[43.35,-11.2],[26.83,-11.2]];
const pastorie=roofed(PS,[[0,0,49.6],...[[0,1],[1,2],[2,3],[3,0]].map(([i,j])=>edgePlane(PS[i],PS[j],44.0,1.08,[35,-18.8]))]);
const bayW=[[26.9,-20.9],[26.37,-20.89],[25.56,-21.71],[25.55,-25.48],[26.77,-26.27],[26.9,-26.3]];
const bayE=[[43.3,-20.53],[43.37,-20.53],[44.8,-21.93],[44.8,-24.89],[43.38,-26.32],[43.3,-26.32]];
const bays=union([roofed(bayW,[[1.0,0,43.6-25.55]]),roofed(bayE,[[-1.06,0,43.6+1.06*44.8]])]);
const pDormers=union([dormer([43.35-1.1,-14.6],E,1.4,hipFront(1.1)+1.3,hipFront(1.1)+2.0),dormer([43.35-1.1,-18.2],E,1.4,hipFront(1.1)+1.3,hipFront(1.1)+2.0),
  dormer([31.2,-26.45+1.1],S,1.4,hipFront(1.1)+1.3,hipFront(1.1)+2.0),dormer([37.6,-26.45+1.1],S,1.4,hipFront(1.1)+1.3,hipFront(1.1)+2.0),
  dormer([26.83+1.1,-15.0],W,1.4,hipFront(1.1)+1.3,hipFront(1.1)+2.0)]);
function hipFront(d){return 44.0+1.08*d}
const pChimney=prism(rect(34.6,-19.3,35.5,-18.4),B,50.9);
const link=prism(rect(26.6,-11.3,33.4,-9.75),B,39.1);

// ---------------- Vensters en deuren (blinde nissen) ----------------
const cuts=[];
// Voorgevel: portaaldeur en drie lancetten (frontale foto).
cuts.push(niche([PU,PC],E,pointed(3.0,B-.1,41.55),.45));
cuts.push(niche([PU,PC],E,pointed(.8,41.9,44.4),.3));for(const s of [-1.05,1.05])cuts.push(niche([PU,PC+s],E,pointed(.7,41.9,43.9),.3));
// Voorgevels van de zijbeuken: drie blinde bogen onder de schuine bovenkant; deuren in de zijportalen.
for(const [v0,dir] of [[SV1,1],[SV0,-1]])for(let i=0;i<3;i++){const d=.6+i*.9,top=45.94-2.1*(d/3.9)-.55;cuts.push(niche([AU,v0+dir*d],E,round(.7,41.05,top),.3))}
cuts.push(niche([29.79,7.28],E,square(1.3,B-.1,g(2.3)),.3),niche([29.92,-8.3],E,square(1.3,B-.1,g(2.3)),.3));
// Lichtbeuk van het schip: twee rondboogvensters per travee; zijbeuken: twee spitsboogvensters per travee.
for(const u of [18.3,24.6])for(const s of [-.75,.75]){cuts.push(niche([u+s,NV1],N,round(.9,46.6,49.9),.3),niche([u+s,NV0],S,round(.9,46.6,49.9),.3));
  cuts.push(niche([u+s*.8,9.2],N,pointed(.8,g(1.8),g(5.9)),.3));if(u<24)cuts.push(niche([u+s*.8,-10.74],S,pointed(.8,g(1.8),g(5.9)),.3));}
// Kopgevels van het dwarsschip: per beuk een hoog venster met roos (rondboog); boven het noordportaal hoger.
for(const u of [-4.2,4.6]){cuts.push(niche([u,TS],S,round(2.6,g(3.4),49.6),.4));cuts.push(niche([u,TN],N,round(2.6,u<0?42.0:g(3.4),49.6),.4))}
cuts.push(niche([-6.9,17.35],N,pointed(1.6,B-.1,g(3.0)),.35));
// Oostwand van het dwarsschip boven de hoekkapellen en westwand boven de koorkapellen.
for(const v of [11.9,-12.9])cuts.push(niche([TU1,v],E,round(1.2,48.3,50.5),.3));
// Rozet in de topgevel van de dwarse koorkapelvleugels (foto zijgevel).
for(const s of [1,-1])cuts.push(niche([-11.0,VC+13.12*s],[0,s],pointed(1.4,g(2.8),g(7.6)),.35));
// Koorsluiting: een spitsboogvenster per zijde; omgang: kleine rondboogvensters.
for(let i=0;i<apseEdges.length;i++){const [p,q]=apseEdges[i];cuts.push(niche(mid(p,q),outN(p,q,AC),pointed(1.0,45.2,49.9),.35))}
for(const i of [1,2,3]){const p=ringV[i],q=ringV[i+1];cuts.push(niche(mid(p,q),outN(p,q,AC),round(.8,g(2.4),g(5.0)),.3))}
// Sacristie: rechthoekige vensters.
for(const u of [-19.0,-15.8,-12.6])cuts.push(niche([u,-19.94],S,square(1.0,g(1.2),g(4.4)),.3));
for(const v of [-11.5,-14.4,-17.3])cuts.push(niche([-21.27,v],W,square(1.0,g(1.2),g(4.4)),.3));
// Pastorie: twee bouwlagen rechthoekige vensters.
const pw=(p,n)=>{cuts.push(niche(p,n,square(1.1,g(1.0),g(3.2)),.3),niche(p,n,square(1.1,g(4.3),g(6.6)),.3))};
for(const v of [-12.8,-15.2,-17.6])pw([43.35,v],E);
for(const u of [29.0,31.5,34.0,36.5,39.0,41.5])pw([u,-26.45],S);
for(const v of [-13.0,-15.6,-18.2])pw([26.83,v],W);
for(const u of [35.0,38.0,41.0])pw([u,-11.2],N);
pw([44.8,-23.4],E);pw([25.55,-23.6],W);

const church=union([nave,naveDormers,stump,coping,...teeth,porch,porchCoping,porchButt,aisleN,aisleS,piers,sidePorches,aisleButts,beukW,beukE,lisenes,tDormers,
  domeBase,lantern,apse,ring,apseButts,chimney,apseDormers,chapels,gableCope,sacristy,cornerN,cornerS,northPorch,turrets,
  pastorie,bays,pDormers,pChimney,link]);
const solid=church.subtract(union(cuts)).translate([-XU,-XV,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1,0 m buiten de gevels (modelcoördinaten x = u - 0,6, y = v + 0,5).
const gp=[[33.2,0.1],[30.3,7.8],[30.3,-7.8],[18.4,10.7],[9.0,15.6],[-6.4,18.8],[-13.6,14.1],[-22.6,0.0],[-22.6,-13.5],[-16.4,-20.4],[-4.4,-16.0],[11.6,-16.0],[43.8,-16.2],[35.0,-26.6]];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Antonius van Paduakerk Nijmegen',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0268100000027693'],
  description:'Antonius van Paduakerk aan de Groesbeekseweg in Nijmegen (Jos Margry, 1916-1917): neogotische driebeukige kruisbasiliek met de voorbouw van de nooit voltooide toren (vertandingen en grote spitsboog), ingangsportaal en twee zijportalen, lessenaardaken over de zijbeuken, een dwarsschip van twee beuken met twee nokken en schilden, een zeskantige vieringkoepel met lantaarn, klokkenstoel en naald, een vijfzijdige koorsluiting boven een lage omgang, koorkapellen met dwarse topgevels, twee traptorens met achtkante spitsen, hoekkapellen, de sacristie en de pastorie in hetzelfde BAG-pand; oorsprong in de viering, x-as langs de kerkas naar de voorgevel (noordoost).',
  realWorld:{groundNapM:G0,groundNapRangeM:[35.0,35.7],naveRidgeNapM:RZ,naveEavesNapM:EV,roofPitchDeg:51,transeptRidgeNapM:TR,crossingDomeTopNapM:DTOP,lanternNeedleTopNapM:69.4,turretSpireTopNapM:62.0,porchRidgeNapM:46.7,aisleRoofNapM:[44.1,45.9],chapelRidgeNapM:49.2,sacristyRoofNapM:43.9,pastorieRoofNapM:49.6,naveWidthM:11.2,widthWithAislesM:19.9,transeptLengthM:30.1,lengthM:+(FR+21.4).toFixed(2),built:'1916-1917',architect:'Jos Margry'},
  sources:['https://nl.wikipedia.org/wiki/Antonius_van_Paduakerk_(Nijmegen)','https://www.wikidata.org/wiki/Q2384187','https://www.openstreetmap.org/way/278460878','https://commons.wikimedia.org/wiki/Category:Antonius_van_Paduakerk_Nijmegen','https://commons.wikimedia.org/wiki/File:Exterieur_VOORZIJDE_-_Nijmegen_-_20315630_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_ACHTERZIJDE_-_Nijmegen_-_20315632_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_RECHTER_ZIJGEVEL_-_Nijmegen_-_20315631_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_RECHTER_ZIJGEVEL_-_Nijmegen_-_20315633_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Antonius_van_Paduakerk_(Nijmegen).JPG','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0268100000027693','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
