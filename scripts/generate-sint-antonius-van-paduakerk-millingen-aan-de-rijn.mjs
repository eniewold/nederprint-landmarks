import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Antonius van Paduakerk in Millingen aan de Rijn (gemeente Berg en Dal), Sint Antoniusplein 1: neogotische
// driebeukige kruisbasiliek van W.A.M. te Riele, 1913-1914; rijksmonument 516171. Schip van een ingangstravee en twee
// traveeën, viering met transeptarmen van één travee, koor van anderhalve travee en een smallere vijfzijdige koorsluiting
// met omgang tussen twee lage kapellen; sacristie tussen de zuidelijke transeptarm en de zuidkapel. Schip en koor onder één
// leien zadeldak, het transept met schilden op dezelfde nokhoogte, lessenaardaken over zijbeuken en zijkoren, een lage
// achtkante vieringtoren. De klokkentoren staat tegen de noordelijke transeptarm: vierkante romp met twee driezijdige
// uitbouwen en een achtkante traptoren, de bovenste geleding in 1954-1955 vereenvoudigd herbouwd (B.W.A. Goddijn) als
// achtkant met vier hoektorentjes onder tentdaken en een achtkante spits. Aan de westgevel een spitsboogportaal in een
// gemetselde topgevel tussen twee pinakels en een achtkante traptoren met spits op de zuidhoek.
// Gebouwstelsel: u langs de nok van west naar oost (16,7 graden in RD, evenwijdig aan de BAG-gevels en de 3D BAG-dakvlakken),
// v 90 graden linksom (naar het noorden); (0, 0) op RD 200430 / 430670. De oorsprong van het model ligt in de viering
// (u 0,7, v -1,0: kruispunt van de nokken). Hoogtes in NAP; maaiveld rondom NAP +12,8 tot +13,1 (AHN dtm_05m), model op +12,95.
const slug='sint-antonius-van-paduakerk-millingen-aan-de-rijn',G0=12.95,B=G0-.3,deg=16.7,rad=deg*Math.PI/180;
const ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]],C0=[200430,430670],XU=.7,XV=-1.0;
const O=[+(C0[0]+XU*ax[0]+XV*nx[0]).toFixed(2),+(C0[1]+XU*ax[1]+XV*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; trim snijdt alles erboven weg.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top=70)=>trim(prism(poly,B,top),planes);
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
// Dakvlak dat met helling k oploopt vanaf een goot op hoogte e langs de rand p-q, naar de kant van het punt inside.
const edgePlane=(p,q,e,k,inside)=>{const d=unit([q[0]-p[0],q[1]-p[1]]);let n=[-d[1],d[0]];
  if((inside[0]-p[0])*n[0]+(inside[1]-p[1])*n[1]<0)n=[-n[0],-n[1]];return [k*n[0],k*n[1],e-k*(p[0]*n[0]+p[1]*n[1])]};
const outN=(p,q,inside)=>{const [a,b]=edgePlane(p,q,0,1,inside);return [-a,-b]};
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
const bis=(a,b)=>unit([a[0]+b[0],a[1]+b[1]]);
// Spitsboog als veelhoek (s, z): zijden recht tot z1 - h, dan in twee bogen naar de top (koorden steiler dan 50 graden).
const pointed=(w,z0,z1)=>{const r=w/2,h=Math.min(r*1.6,(z1-z0)*.6),zs=z1-h;
  return [[-r,z0],[r,z0],[r,zs],[-r,zs],[r*.5,zs+.62*h],[-r*.5,zs+.62*h],[0,z1]]};
const round=(w,z0,z1)=>{const r=w/2,zc=z1-r,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const a=k*Math.PI/6;p.push([r*Math.cos(a),zc+r*Math.sin(a)])}return p};
// Blinde nis: het profiel op het gevelvlak loopt aan de achterkant evenveel omlaag als de nis diep is (plafond onder 45 graden).
const niche=([u,v],n,prof,depth=.35,front=.15)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
// Steunbeer op de muurlijn (u, v) met buitennormaal n: breedte w, uitsprong d, tot z1 aan de muur en z2 aan de voorkant.
const buttress=([u,v],n,w,d,z1,z2)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [e,z] of [[-.3,z1],[d,z2]])for(const zz of [B,z])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],zz]);return hull(p)};
// Getrapte steunbeer: twee versnijdingen.
const stepped=(p,n,w,d,zA,zB)=>union([buttress(p,n,w,d,zA,zA-.6),buttress(p,n,w,d*.55,zB,zB-.5)]);
const oct=(c,ap,z)=>at(circle(c,ap/Math.cos(Math.PI/8),8,Math.PI/8),z);
const g=(h)=>G0+h;

// ---------------- Schip en koor ----------------
// Muren v = -6,7 en 4,7 (3D BAG: dakvlakken z = 32,98 + 1,269 v en 30,42 - 1,265 v; nok op v = -1,0 en NAP +31,72), van de
// westgevel (u = -25,05, BAG) tot het einde van het koor op u = 17,5 (AHN: daar zakt de nok naar de koorsluiting).
const NV0=-6.7,NV1=4.7,RZ=31.72,K=1.267,FW=-25.05,CE=17.5,VC=-1;
const naveRoof=[[0,-K,RZ+K*VC],[0,K,RZ-K*VC]];
const nave=roofed(rect(FW,NV0,CE,NV1),naveRoof);
// Topgevel van de westgevel met een gemetselde rand 0,4 m boven het dak.
const coping=roofed(rect(FW,NV0,FW+.45,NV1),naveRoof.map(([a,b,c])=>[a,b,c+.4]));
// Dakkapelletjes met loden kap (foto's): drie per kant op het schip, twee per kant op het koor; front 1,0 m boven het dak.
const dormer=(u,side)=>{const vf=side>0?3.5:-5.5,zf=RZ-K*Math.abs(vf-VC),v0=side>0?vf-1.1:vf,v1=side>0?vf:vf+1.1;return prism(rect(u-.5,v0,u+.5,v1),zf-1.5,zf+1.0)};
const dormers=union([-18,-12.5,-7,9,14].flatMap(u=>[dormer(u,1),dormer(u,-1)]));

// ---------------- Transept ----------------
// Armen u = -4,0 tot 5,4 (nok op u = 0,7, NAP +31,72; 3D BAG z = 30,68 + 1,488 u en 32,78 - 1,517 u), van v = -15,6 tot
// 13,62 (BAG) met schilden op de kopgevels (3D BAG helling 1,52, goot NAP +24,7).
const TU0=-4.0,TU1=5.4,TS=-15.6,TN=13.62;
const transept=roofed(rect(TU0,TS,TU1,TN),[[1.5,0,RZ-1.5*.7],[-1.5,0,RZ+1.5*.7],[0,1.52,24.7+1.52*-TS],[0,-1.52,24.7+1.52*TN]]);
// Lage achtkante vieringtoren met een uivormige bekroning en spits (register; AHN 35,0 net naast de top).
const VX=[.7,VC];
const flecheShaft=hull([...oct(VX,.95,30.4),...oct(VX,.95,33.0)]);
const flecheTop=hull([...oct(VX,.95,32.99),...oct(VX,1.15,33.6),[VX[0],VX[1],36.3]]);

// ---------------- Zijbeuken, zijkoren, transeptbeuken (lessenaardaken, 3D BAG) ----------------
const IN=[0,VC];
const aisleN=[[-24.69,NV1],[-24.69,7.08],[-22.77,9.44],[-9.37,9.44],[-9.37,NV1]];
const aisleNorth=roofed(aisleN,[[0,-.543,25.09],edgePlane(aisleN[0],aisleN[1],19.96,.55,[-15,6]),edgePlane(aisleN[1],aisleN[2],19.96,.55,[-15,6])]);
const aisleS=[[-24.0,NV0],[-24.0,-8.17],[-22.94,-8.17],[-19.66,-11.45],[-9.37,-11.45],[-9.37,NV0]];
const aisleSouth=roofed(aisleS,[[0,.522,26.07],edgePlane(aisleS[2],aisleS[3],20.09,.55,[-15,-8])]);
const tAisleN=roofed(rect(-9.37,NV1,TU0,TN),[[.593,0,24.84]]);
const tAisleS=roofed(rect(-9.37,TS,TU0,NV0),[[.582,0,24.9]]);
// Zuidelijk zijkoor tot de zuidkapel, en de lage beuk aan de oostkant van de zuidelijke transeptarm.
const choirAisleS=roofed(rect(TU1-.1,-12.2,18.9,NV0),[[0,.516,26.16]]);
const tEastS=roofed(rect(TU1-.1,-16.6,10.0,-12.2),[[-.658,0,26.24]]);
// Noordzijde: plat dak op NAP +22,3 tussen transept en toren (AHN), het noordelijke zijkoor, en een lage aanbouw.
const flatN=prism(rect(TU1-.1,NV1,10.86,9.4),B,22.3);
const choirAisleN=roofed(rect(10.6,NV1,18.6,9.8),[[0,-.543,25.09]]);
const annexN=roofed(rect(10.6,9.7,18.6,11.56),[[0,-1.364,18.6+1.364*9.8]]);

// ---------------- Koorsluiting met omgang ----------------
// Hoog deel: rechte zijden v = -5,5 en 3,5 vanaf u = 17,5, daarna vijf zijden van een achthoek (apothema 4,5) met het
// middelpunt op u = 21,6; zadeldak met nok op NAP +29,7 (3D BAG z = 28,46 - 1,240 v), schilden helling 1,24 vanaf de goot
// op NAP +24,1. De omgang eromheen als lage band tot NAP +17,6 met een schuine kraag (foto oostzijde, AHN).
const AC=[21.6,VC],AA=4.5,s8=Math.tan(Math.PI/8);
const apsePoly=(a,u0=CE)=>[[u0,VC-a],[AC[0]+a*s8,VC-a],[AC[0]+a,VC-a*s8],[AC[0]+a,VC+a*s8],[AC[0]+a*s8,VC+a],[u0,VC+a]];
const apseP=apsePoly(AA);
const apse=roofed(apseP,[[0,-1.24,29.7+1.24*VC],[0,1.24,29.7-1.24*VC],...[1,2,3].map(i=>edgePlane(apseP[i],apseP[i+1],24.1,1.24,AC))]);
const skirtP=apsePoly(AA+.7);
const skirt=hull([...at(skirtP,B),...at(skirtP,16.9),...at(apseP,17.6)]);
const apseButt=union([1,2,3,4].map(i=>{const p=apseP[i],n=i===1?bis(S,outN(apseP[1],apseP[2],AC)):i===4?bis(N,outN(apseP[3],apseP[4],AC)):bis(outN(apseP[i-1],apseP[i],AC),outN(apseP[i],apseP[i+1],AC));
  return union([buttress(p,n,.6,.95,22.6,22.0),buttress(p,n,.6,1.2,18.4,17.8)])}));

// ---------------- Kapellen naast de koorsluiting ----------------
// Noordkapel (meisjeskapel) u = 18,6 tot 26,51 met een driezijdige noordkant (BAG), zuidkapel u = 18,9 tot 26,51, v = -14,7 tot
// -6,2. Schilddaken met de nok op u = 22,95 en NAP +20,0, goten op NAP +16,6 (3D BAG). Op de oostkant van de zuidkapel een
// dwarse topgevel (AHN NAP +18,7 aan de gevel, foto oostzijde).
const chN=[[18.5,4.0],[26.51,4.0],[26.51,12.42],[25.38,13.59],[20.5,13.59],[19.39,12.42],[18.5,12.42]],cN=[22.95,8.5];
const chapelN=roofed(chN,[edgePlane(chN[6],chN[0],16.6,.754,cN),edgePlane(chN[1],chN[2],16.6,.95,cN),edgePlane(chN[2],chN[3],16.6,1.0,cN),
  edgePlane(chN[3],chN[4],16.6,.9,cN),edgePlane(chN[4],chN[5],16.6,1.0,cN),edgePlane(chN[5],chN[6],16.6,.9,cN),edgePlane(chN[0],chN[1],16.6,1.27,cN)]);
const chS=rect(18.8,-14.7,26.51,-6.0),cS=[22.95,-10.5];
const chapelS=roofed(chS,[edgePlane(chS[0],chS[3],16.6,.85,cS),edgePlane(chS[1],chS[2],16.6,.95,cS),edgePlane(chS[0],chS[1],16.6,1.0,cS),edgePlane(chS[2],chS[3],16.6,1.28,cS)]);
// Vulstukken in de hoeken tussen zijkoor, omgang en kapel.
const fillers=union([prism(rect(17.4,3.8,18.7,4.8),B,17.5),prism(rect(17.4,-6.8,19.0,-6.1),B,17.5)]);
const crossGable=roofed(rect(22.95,-13.7,26.51,-7.3),[[0,-1,19.8-10.5],[0,1,19.8+10.5]]);

// ---------------- Sacristie ----------------
// u = 10,0 tot 20,6, v = -17,5 tot -12,2 (BAG) onder een schilddak: nok op v = -15,3 en NAP +22,7 tussen u = 12,3 en 15,7
// (3D BAG), dakvlakken helling 1,67 (noord en zuid), 1,44 (west) en 1,22 (oost).
const sacristy=roofed(rect(10.0,-17.5,20.6,-12.1),[[0,-1.67,22.7-1.67*15.3],[0,1.67,22.7+1.67*15.3],[1.44,0,22.7-1.44*12.3],[-1.22,0,22.7+1.22*15.7]]);

// ---------------- Westgevel ----------------
// Portaal: spitsboog 4,3 m breed en 1,8 m diep (BAG v = -3,2 tot 1,15), in een gemetselde topgevel 0,35 m voor de gevel
// tussen twee pinakels op v = 1,92 en -3,95 (BAG); hoogtes uit de frontale RCE-foto (geschaald op de goot NAP +24,5).
const portalFrame=roofed(rect(FW-.35,-3.95,FW+.1,1.92),[[0,-1,g(6.2)+VC],[0,1,g(6.2)-VC]]);
const pinnacle=(v)=>{const c=FW-.01,d=[[c-.36,v],[c,v-.36],[c+.36,v],[c,v+.36]];return union([prism(d,B,g(4.6)),hull([...at(d,g(4.59)),[c,v,g(6.0)]])])};
const pinnacles=union([pinnacle(1.92),pinnacle(-3.95)]);
const portalArch=pointed(4.3,B-.1,g(5.0));
const portalCut=hull(portalArch.flatMap(([s,z])=>[[FW-.6,VC+.075+s,z],[-23.27,VC+.075+s,z]]));
// Achtkante traptoren op de zuidhoek (BAG: westzijde u = -25,08, zuidzijde v = -8,2), spits van NAP +26,1 tot +29,5 (foto).
const ST=[-24.05,-7.25];
const stair=union([hull([...oct(ST,1.0,B),...oct(ST,1.0,26.1)]),hull([...oct(ST,1.0,25.6),...oct(ST,1.18,25.78),...oct(ST,1.18,26.1)]),hull([...oct(ST,1.18,26.09),[ST[0],ST[1],29.5]])]);
const stairCuts=[4,5,6,7].map(k=>{const a=Math.PI/4*k,n=[Math.cos(a),Math.sin(a)];return niche([ST[0]+n[0],ST[1]+n[1]],n,pointed(.5,23.4,25.2),.25)});

// ---------------- Klokkentoren ----------------
// Romp 5,66 m in het vierkant (BAG u = 5,2 tot 10,86, noordgevel v = 15,03; AHN), tot de kroonlijst op NAP +42,7 (AHN-rand
// 43-44). Achtkante klokkengeleding (4,7 m over de vlakken, foto oostzijde) tot NAP +51,4 met vier vierkante hoektorentjes
// (1,1 m) onder tentdaken tot NAP +49,9, achtkante spits tot NAP +61,0 (AHN-top 61,5 met kruis). Waterlijst op NAP +28,5.
const TC=[8.03,12.2],TH=2.83,TTOP=42.7;
const tRect=(h)=>rect(TC[0]-h,TC[1]-h,TC[0]+h,TC[1]+h);
const shaft=prism(tRect(TH),B,TTOP);
const ledge=(z,d)=>hull([...at(tRect(TH),z-d),...at(tRect(TH+d),z),...at(tRect(TH+d),z+.15)]);
const cornice=union([ledge(28.5,.2),hull([...at(tRect(TH),TTOP-.7),...at(tRect(TH+.35),TTOP-.35),...at(tRect(TH+.35),TTOP)])]);
const BA=2.35,BTOP=51.4,STOP=61.0;
const belfry=hull([...oct(TC,BA,TTOP-.01),...oct(TC,BA,BTOP)]);
const belfryCorn=hull([...oct(TC,BA,BTOP-.4),...oct(TC,BA+.25,BTOP-.15),...oct(TC,BA+.25,BTOP)]);
const spire=hull([...oct(TC,BA+.1,BTOP-.01),[TC[0],TC[1],STOP]]);
const turret=(su,sv)=>{const c=[TC[0]+su*(TH-.55),TC[1]+sv*(TH-.55)];return union([prism(rect(c[0]-.55,c[1]-.55,c[0]+.55,c[1]+.55),TTOP-.01,48.4),
  hull([...at(rect(c[0]-.55,c[1]-.55,c[0]+.55,c[1]+.55),48.39),[c[0],c[1],49.9]])])};
const turrets=union([[1,1],[1,-1],[-1,1],[-1,-1]].map(([a,b])=>turret(a,b)));
// Galmgaten op de vier hoofdzijden; gekoppelde lancetten in de middengeleding; enkele lancetten in de onderste geleding.
const tCuts=[];
for(const n of [N,E,S,W]){const f=[TC[0]+n[0]*BA,TC[1]+n[1]*BA];tCuts.push(niche(f,n,pointed(.95,44.0,49.6),.35));
  const w=[TC[0]+n[0]*TH,TC[1]+n[1]*TH],t=[-n[1],n[0]];
  for(const s of [-.55,.55])tCuts.push(niche([w[0]+t[0]*s,w[1]+t[1]*s],n,pointed(.7,31.0,36.6),.35));
  if(n!==S)tCuts.push(niche(w,n,pointed(.8,22.0,27.0).map(([s,z])=>[s+(n===E?1.3:0),z]),.35));}
// Twee driezijdige uitbouwen onder de toren (BAG noord- en oostzijde), muren tot NAP +17,6 en daken helling 1,8.
const bayN=[[5.42,14.6],[5.42,15.03],[6.94,16.53],[8.79,16.55],[10.29,15.03],[10.29,14.6]],bayE=[[10.6,14.48],[10.86,14.48],[12.35,12.98],[12.35,11.42],[10.86,9.92],[10.6,9.92]];
const bayRoof=(p,c)=>p.slice(1,4).map((q,i)=>edgePlane(q,p[i+2],17.6,1.8,c));
const bays=union([roofed(bayN,bayRoof(bayN,[7.86,14])),roofed(bayE,bayRoof(bayE,[10,12.2]))]);
const bayCuts=[niche(mid(bayN[2],bayN[3]),N,pointed(.8,g(1.6),g(4.2)),.3),niche(mid(bayE[2],bayE[3]),E,pointed(.8,g(1.6),g(4.2)),.3)];
// Achtkante traptoren op de zuidoosthoek (foto's oost en noordoost), tot NAP +38,6 met een spits tot +42,2.
const TT=[11.2,9.55];
const tStair=union([hull([...oct(TT,1.05,B),...oct(TT,1.05,38.6)]),hull([...oct(TT,1.05,38.59),[TT[0],TT[1],42.2]])]);
const tower=union([shaft,cornice,belfry,belfryCorn,spire,turrets,tStair,bays]).subtract(union([...tCuts,...bayCuts]));

// ---------------- Noordportaal ----------------
// Voor de noordelijke transeptarm (BAG u = -0,8 tot 5,19, tot v = 16,3), lessenaardak van NAP +17,2 naar +15,7 (3D BAG).
const porchP=rect(-.8,TN-.2,5.19,16.3);
const porch=roofed(porchP,[[0,-.553,24.74],edgePlane([-.8,TN],[-.8,16.3],15.7,1.0,[2,15])]);

// ---------------- Steunberen ----------------
const butts=[];
for(const u of [-19.6,-15.7,-11.7])butts.push(stepped([u,9.44],N,.66,.94,g(4.3),g(6.3)));
for(const u of [-15.73,-11.78])butts.push(stepped([u,-11.45],S,.66,.94,g(4.3),g(6.3)));
butts.push(stepped([-19.66,-11.45],bis(S,outN(aisleS[2],aisleS[3],[-15,-8])),.66,.9,g(4.3),g(6.3)));
for(const u of [-3.7,-.75,2.07])butts.push(stepped([u,TS],S,.6,1.0,g(5.0),g(9.5)));
butts.push(stepped([-3.57,TN],N,.65,1.0,g(5.0),g(9.5)));
butts.push(stepped([-9.37,TN],bis(N,W),.7,.95,g(4.3),g(6.0)),stepped([-9.37,TS],bis(S,W),.7,.95,g(4.3),g(6.0)));

// ---------------- Vensters (blinde nissen) ----------------
const cuts=[portalCut];
// Westgevel: groot venster met maaswerk, twee lancetten en twee kleine vensters naast het portaal (frontale foto).
cuts.push(niche([FW,VC],W,pointed(3.35,g(6.0),g(12.5)),.4));
for(const s of [-4.1,4.1])cuts.push(niche([FW,VC+s],W,pointed(.8,g(5.6),g(11.4))),niche([FW,VC+s],W,pointed(.75,g(1.9),g(3.3)),.3));
// Zijbeuken: een lancet per travee; lichtbeuk van schip en koor: twee kleine lancetten per travee boven het lessenaardak.
for(const u of [-21.0,-17.65,-13.7])cuts.push(niche([u,9.44],N,pointed(1.1,g(2.2),g(5.8))));
for(const u of [-17.65,-13.7])cuts.push(niche([u,-11.45],S,pointed(1.1,g(2.2),g(5.8))));
for(const u of [-21.2,-17.65,-13.7,8.0,11.0,14.0,16.3])for(const s of [-.5,.5])for(const [v,n] of [[NV1,N],[NV0,S]]){
  if(v===NV1&&u<11&&u>5)continue;cuts.push(niche([u+s,v],n,pointed(.55,22.85,24.15),.3));}
// Kopgevels van het transept: drie hoge lancetten tussen de steunberen; noordkant boven het portaal.
for(const u of [-2.2,.66,3.7]){cuts.push(niche([u,TS],S,pointed(1.2,g(2.5),g(9.8)),.4));if(u<0)cuts.push(niche([u,TN],N,pointed(1.2,g(2.5),g(9.8)),.4));else cuts.push(niche([u,TN],N,pointed(1.2,g(5.0),g(9.8)),.4));}
// Transeptbeuken (westkant) en koorsluiting.
for(const v of [11.4,-13.4])cuts.push(niche([-9.37,v],W,pointed(1.0,g(2.2),g(5.3))));
for(let i=0;i<5;i++){const p=apseP[i],q=apseP[i+1],m=i===0?[20.5,apseP[0][1]]:i===4?[20.5,apseP[5][1]]:mid(p,q);cuts.push(niche(m,outN(p,q,AC),pointed(1.1,18.3,23.0),.35));}
// Kapellen en sacristie: rondboogvensters.
for(const v of [6.6,9.2,11.3])cuts.push(niche([26.51,v],E,round(.9,g(.9),g(3.1)),.3));
cuts.push(niche(mid(chN[3],chN[4]),N,round(.9,g(.9),g(3.1)),.3));
for(const u of [20.4,24.7])cuts.push(niche([u,-14.7],S,round(.9,g(.9),g(3.1)),.3));
for(const v of [-11.4,-9.6])cuts.push(niche([26.51,v],E,round(.8,g(.9),g(4.4)),.3));
for(const u of [11.6,13.8,16.0,18.2])cuts.push(niche([u,-17.5],S,round(.9,g(1.2),g(3.6)),.3));
cuts.push(niche([2.2,16.3],N,pointed(1.6,g(.4),g(3.4)),.35));

const body=union([nave,coping,dormers,transept,flecheShaft,flecheTop,aisleNorth,aisleSouth,tAisleN,tAisleS,choirAisleS,tEastS,flatN,choirAisleN,annexN,
  apse,skirt,apseButt,chapelN,chapelS,fillers,crossGable,sacristy,portalFrame,pinnacles,porch,...butts]).subtract(union(cuts));
const solid=union([body,stair.subtract(union(stairCuts)),tower]).translate([-XU,-XV,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1,0 m buiten de gevels (modelcoördinaten x = u - 0,7, y = v + 1,0).
const gp=[[-26.7,0],[-26.7,6.5],[-26.4,-6.4],[-15.7,11.3],[-5.6,15.4],[-1.5,18.1],[13.6,13.4],[23,15.4],[27.1,0],[27.1,10],[27.1,-9.5],[15.2,-17.3],[-2.9,-16.6],[-14.0,-11.3]];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Antonius van Paduakerk Millingen aan de Rijn',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0265100000001482'],
  description:'Sint-Antonius van Paduakerk in Millingen aan de Rijn (W.A.M. te Riele, 1913-1914; torenbekroning 1954-1955): neogotische driebeukige kruisbasiliek met schip en koor onder één leien zadeldak, transept met schilden, lage achtkante vieringtoren, lessenaardaken over zijbeuken, transeptbeuken en zijkoren, smallere vijfzijdige koorsluiting met omgang tussen twee kapellen met schilddaken, sacristie, westgevel met spitsboogportaal, pinakels en achtkante traptoren, en de klokkentoren tegen de noordelijke transeptarm met twee driezijdige uitbouwen, achtkante traptoren, achtkante klokkengeleding met vier hoektorentjes en achtkante spits; oorsprong in de viering, x-as langs de nok naar het koor.',
  realWorld:{groundNapM:G0,groundNapRangeM:[12.8,13.1],naveRidgeNapM:RZ,naveEavesNapM:24.5,roofPitchDeg:51.7,aisleRoofNapM:[20.0,22.6],apseRidgeNapM:29.7,chapelRidgeNapM:20.0,sacristyRidgeNapM:22.7,crossingSpireTopNapM:36.3,towerCorniceNapM:TTOP,belfryTopNapM:BTOP,spireTopNapM:STOP,stairTurretSpireNapM:29.5,towerStairSpireNapM:42.2,towerM:[5.66,5.66],naveWidthM:11.4,widthWithAislesM:20.9,transeptLengthM:29.2,lengthM:+(26.51-FW).toFixed(2),built:'1913-1914, torenbekroning 1954-1955',architect:'W.A.M. te Riele; herbouw toren B.W.A. Goddijn'},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/516171','https://nl.wikipedia.org/wiki/Sint-Antonius_van_Paduakerk_(Millingen_aan_de_Rijn)','https://reliwiki.nl/index.php/Millingen_aan_de_Rijn,_Sint_Antoniusplein_1_-_Antonius_van_Padua','https://www.wikidata.org/wiki/Q2356062','https://www.openstreetmap.org/way/275614563','https://commons.wikimedia.org/wiki/Category:Sint-Anthoniuskerk,_Millingen_aan_de_Rijn','https://commons.wikimedia.org/wiki/File:Exterieur_WESTGEVEL_-_Millingen_aan_de_Rijn_-_20268907_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_NOORD-_WESTGEVEL_-_Millingen_aan_de_Rijn_-_20268908_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_NOORD-_OOSTGEVEL_-_Millingen_aan_de_Rijn_-_20268910_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Koorzijde_-_Millingen_aan_de_Rijn_-_20159496_-_RCE.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0265100000001482','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
