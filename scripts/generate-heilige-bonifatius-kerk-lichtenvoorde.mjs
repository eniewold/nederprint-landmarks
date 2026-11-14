import {union,hull,prism,rect,circle,spire,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Heilige Bonifatiuskerk in Lichtenvoorde (gemeente Oost Gelre), rooms-katholieke parochiekerk van W. te Riele, gebouwd 1912-1913
// (BAG-bouwjaar 1910). Neogotische kerk met een breed middenschip en zijbeuken onder één gebroken zadeldak (steil boven het schip,
// flauw boven de zijbeuken) dat licht krijgt uit vier grote dakkapellen met topgevels per kant in plaats van een lichtbeuk; een even
// hoog maar smaller koor met een steiler dak en een driezijdige sluiting, aan beide kanten een lagere zijkapel met schilddak aan het
// eind van de zijbeuk, een dwarse sacristievleugel met zadeldak en een lage sacristie aan de oostkant, een plat bijgebouw en een hoge
// schoorsteen aan de westkant, een doopkapel met schilddak naast de noordgevel en een dakruiter op de nok bij het koor. De toren staat
// naast de noordgevel (oostkant): vierkante schacht met hoeksteunberen, een achtkante klokkenverdieping met hoektorentjes, vier
// klokwimpergen en een achtkante spits (archimon.nl, foto's van alle kanten). De kerk met toren is één BAG-pand (1586100000002623);
// de pastorie ten oosten met de gang langs de oostbeuk is een eigen pand (1586100000004319) en blijft PDOK.
// Gebouwstelsel: u langs de nok naar de noordgevel (71,8 graden linksom van RD-oost: alle BAG-gevels 71,8 en -18,2 graden, nokken in
// 3D BAG en AHN zonder u-component), v 90 graden linksom (west-noordwest); (u, v) = (0, 0) op RD 235910 / 444977, dat is ook de
// oorsprong van het model. Hoogtes in NAP. Maaiveld (AHN dtm_05m): NAP +20,5 (koorzijde) tot +21,0 (voorplein); het model staat op
// NAP +20,8 en de voet loopt door tot NAP +20,3.
const slug='heilige-bonifatius-kerk-lichtenvoorde',deg=71.8,rad=deg*Math.PI/180,G0=20.8,B=20.3;
const O=[235910,444977],axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
// Vlak door de gootlijn p→q op hoogte z dat met helling k naar links (binnen, bij een linksom doorlopen veelhoek) oploopt.
const eave=([pu,pv],[qu,qv],z,k)=>{const [du,dv]=unit([qu-pu,qv-pv]),n=[-dv,du];return [k*n[0],k*n[1],z-k*(n[0]*pu+n[1]*pv)]};
const N=[1,0],S=[-1,0],W=[0,1],E=[0,-1];

// Dak van schip en zijbeuken (AHN-profielen over u -12 tot 8 en 3D BAG, rms < 0,15 m): nok op v = 1,85 en NAP +42,0, schipvlakken
// 52,9 graden (helling 1,32 aan beide kanten) tot de knik op NAP +32,85 (v 8,78 en -5,08), daaronder de zijbeukvlakken van 34 graden
// (0,68) tot de goten op NAP +29,7 boven de zijbeukmuren (BAG v 13,42 en -9,69).
const RV=1.85,RZ=42.0,NK=1.32,KZ=32.85,AK=.68,KW=RV+(RZ-KZ)/NK,KE=RV-(RZ-KZ)/NK;
const naveW=[0,-NK,RZ+NK*RV],naveE=[0,NK,RZ-NK*RV],aisleW=[0,-AK,KZ+AK*KW],aisleE=[0,AK,KZ-AK*KE];
const VW=13.42,VE=-9.69,UF=21.6,US=-9.6;
// Schip en zijbeuken (BAG): noordgevel op u 21,6 tussen v -4,07 en 8,4; de zijbeuken lopen tot u 16,25 (west, daar de doopkapel) en
// 15,49 (oost, daar de toren); aan de zuidkant gaat het schip bij u -9,6 over in het koor.
const hallP=[[US,VE],[15.49,VE],[15.49,-4.07],[UF,-4.07],[UF,8.4],[16.25,8.4],[16.25,VW],[US,VW]];
// Het dak is boven de knik steiler dan eronder: het schipdeel en het zijbeukdeel zijn elk door hun eigen vlakken begrensd en samen
// het maximum van beide.
const hall=union([trim(prism(hallP,B,45),[naveW,naveE]),trim(prism(hallP,B,45),[aisleW,aisleE])]);
// Topgevel van de noordgevel: 0,6 m dik, 0,45 m boven de dakvlakken, met een pinakel op de top.
const gable=union([trim(prism(rect(UF-.6,-4.07,UF,8.4),B,45),[[0,-NK,RZ+NK*RV+.45],[0,NK,RZ-NK*RV+.45]]),prism(rect(UF-.75,RV-.45,UF,RV+.45),40,44.2)]);

// Koor (BAG): smaller dan het schip (v -2,21 tot 6,03), even hoge nok, dakvlakken 62 graden (1,89; 3D BAG 1,79-1,94) vanaf goten
// op NAP +34,2, driezijdig gesloten tot u -25,52 met schilden van 65 graden (2,1).
const CE=34.2,CK=1.89,CH=2.1;
const choirP=[[-22.94,-2.21],[US+.4,-2.21],[US+.4,6.03],[-23.04,6.03],[-25.52,4.01],[-25.52,.49]];
const choir=trim(prism(choirP,B,45),[[0,-CK,RZ+CK*RV],[0,CK,RZ-CK*RV],eave(choirP[3],choirP[4],CE,CH),eave(choirP[4],choirP[5],CE,CH),eave(choirP[5],choirP[0],CE,CH)]);
// Topgeveltjes op het koordak boven de twee lancetten van het rechte koordeel (u -20,4; 3D BAG en AHN tot NAP +36,7).
const wallGable=(u,vf,dir,w,zb,zt,depth)=>{const k=(zt-zb)/(w/2),v1=vf-dir*depth;
  return trim(prism(rect(u-w/2,Math.min(vf,v1),u+w/2,Math.max(vf,v1)),zb-3,zt+1),[[k,0,zt-k*u],[-k,0,zt+k*u]])};
const choirGables=union([wallGable(-20.4,6.03,1,2.6,CE,36.7,3.5),wallGable(-20.4,-2.21,-1,2.6,CE,36.7,3.5)]);

// Zijkapellen aan het eind van de zijbeuken (BAG en 3D BAG): west tot u -17,6 met een afgeschuinde hoek (-13,42 10,89) → (-10,4 13,42),
// oost tot de dwarsvleugel (u -17,82) met de afschuining (-13,0 -7,6) → (-10,6 -9,69); schilddaken van 40 tot 48 graden vanaf goten
// op NAP +29,3 (west) en +28,6 (oost) tot tegen de koormuur.
const WC=[[-17.6,6.03],[-9.0,6.03],[-9.0,VW],[-10.4,VW],[-13.42,10.89],[-17.6,10.89]];
const westChapel=trim(prism(WC,B,40),[aisleW,eave(WC[3],WC[4],29.4,.9),eave(WC[4],WC[5],29.3,1.1),eave(WC[5],WC[0],29.4,.85),[0,0,33.9]]);
const EC=[[-17.82,-7.6],[-13.0,-7.6],[-10.6,VE],[-9.0,VE],[-9.0,-2.21],[-17.82,-2.21]];
const eastChapel=trim(prism(EC,B,40),[aisleE,eave(EC[0],EC[1],28.6,1.1),eave(EC[1],EC[2],28.6,.85),eave(EC[5],EC[0],28.8,.9),[0,0,33.9]]);
// Oostkant: plat tussenlid op NAP +28,4 en een lage hoek op +24,1 (3D BAG), de dwarse sacristievleugel (u -22,94 tot -17,82, v tot
// -10,09) met zadeldak (nok NAP +32,8 op u -20,38, 50 graden) en een topgevel naar het oosten, en de lage sacristie (u -17,82 tot
// -12,88, v tot -13,18) met schilddak (goot +27,1, nok +28,7).
const eastLow=union([prism(rect(-17.82,VE,-12.9,-7.6),B,28.4),prism(rect(-12.9,VE,-10.6,-7.6),B,24.1)]);
const wing=trim(prism(rect(-22.94,-10.09,-17.82,-1.0),B,40),[[1.2,0,29.7+1.2*22.94],[-1.2,0,29.7-1.2*17.82]]);
const SR=rect(-17.82,-13.18,-12.88,VE);
const sacristy=trim(prism(SR,B,32),[0,1,2,3].map(i=>eave(SR[i],SR[(i+1)%4],27.1,.92)));
// Westkant: plat bijgebouw (u -23,04 tot -16,6, v tot 10,9; NAP +24,3) en de hoge schoorsteen in de hoek van koor en zijkapel
// (AHN-piek NAP +39,9).
const westAnnex=prism(rect(-23.04,6.03,-16.6,10.9),B,24.3);
const chimney=prism(rect(-18.3,6.0,-17.1,7.2),B,39.9);

// Doopkapel naast de noordgevel (BAG u 15,3 tot 19,5, v 8,4 tot 12,45 met afgeschuinde hoek): muren tot NAP +27,2 en een schilddak
// van 43 tot 47 graden (3D BAG) tot tegen het zijbeukdak.
const BP=[[15.3,8.4],[19.5,8.4],[19.5,10.8],[17.92,12.45],[16.25,12.45],[16.25,VW],[15.3,VW]];
const baptistery=trim(prism(BP,B,34),[eave(BP[1],BP[2],27.2,1.06),eave(BP[2],BP[3],27.2,.95),eave(BP[3],BP[4],27.2,.87),aisleW]);
// Lage portalen met lessenaarsdak tegen de zijbeuken: west u -5,03 tot -0,95 (NAP +23,6 → +24,2), oost u 10,97 tot 14,31 (+24,4).
const porches=union([trim(prism(rect(-5.03,VW-.3,-.95,14.45),B,25),[[0,-.39,24.2+.39*VW]]),prism(rect(10.97,-11.03,14.31,VE+.3),B,24.4)]);

// Dakkapellen met topgevels (AHN-pieken NAP +37,6 tot +37,8, 3D BAG): vier per kant, midden in de traveeën tussen de steunberen;
// de voorgevel staat op de dakknik, 6,2 m breed (de zuidelijkste boven de overgang naar het koor 4,4 m), en loopt naar binnen tot in
// het schipdak.
const dormerU=[[-9.9,4.4],[-2.98,6.2],[4.44,6.2],[11.73,6.2]];
const dormers=union(dormerU.flatMap(([u,w])=>[wallGable(u,KW,1,w,31.0,37.7,KW-3),wallGable(u,KE,-1,w,31.0,37.7,3-KE)]));
// Kleine dakkapelletjes hoger op het schipdak op de travéegrenzen (foto's), 1,1 m breed met een puntdakje.
const smallU=[-6.74,.78,8.1],ZS=37.6,vs=(RZ-ZS)/NK;
const small=union(smallU.flatMap(u=>[wallGable(u,RV+vs,1,1.1,36.0,39.4,1.6),wallGable(u,RV-vs,-1,1.1,36.0,39.4,1.6)]).map(g=>trim(g,[[0,0,39.4]])));
// Dakruiter op de nok bij de overgang naar het koor (3D BAG: vlak blok op NAP +43,7 van 1,9 bij 1,7 m op u -7,8; AHN-piek +45,2):
// voet tot NAP +44,0, achtkante lantaarn tot +47,6 en een achtkante naald tot +54,5 (hoogte geschat van foto's).
const DC=[-8.1,RV],dr=.75/Math.cos(Math.PI/8);
const ridgeTurret=union([prism(rect(DC[0]-.9,DC[1]-.9,DC[0]+.9,DC[1]+.9),40.5,44.0),prism(circle(DC,dr,8,Math.PI/8),43.9,47.6),spire(DC,dr,47.55,54.5)]);

// Steunberen (BAG-voetafdruk 0,8 m breed, 1,15-1,3 m diep): langs de zijbeuken op de travéegrenzen, diagonaal op de hoeken, aan de
// voorgevel naast het middenportaal en op de hoeken van de koorsluiting. Ze verjongen tot 0,5 m op z1 en lopen dan onder 45 graden
// tegen de muur.
const buttress=(u,v,n,z1,d0=1.15,w=.8)=>{const [a,b]=unit(n),t=[-b,a],p=[];
  for(const [d,z] of [[d0,B],[.5,z1],[.02,z1+.48]])for(const s of [-w/2,w/2])for(const e of [-.3,d])p.push([u+s*t[0]+e*a,v+s*t[1]+e*b,z]);
  return hull(p)};
const buttresses=union([
  ...[-6.74,.78,8.1].map(u=>buttress(u,VW,W,27.6)),...[-6.74,.78,8.2].map(u=>buttress(u,VE,E,27.6,1.28)),
  buttress(US-.4,VW,[-1,1],27.4,1.1),buttress(16.25,VW,[1,1],27.4,1.1),
  buttress(UF,-1.175,N,35.0,1.31,.81),buttress(UF,5.325,N,35.0,1.31,.79),buttress(UF,8.02,N,32.0,1.31,.76),
  buttress(-25.52,4.01,[-1,.8],31.0,.7),buttress(-25.52,.49,[-1,-.8],31.0,.7)]);

// Toren (BAG u 15,49 tot 22,91, v -11,85 tot -4,07; AHN-spits NAP +70,2 op u 19,5, v -8,0): vierkante schacht tot NAP +42,3 met per
// vrije hoek twee steunberen van 0,9 m (0,45 m voor de schacht, tot +40,5); een achtkante klokkenverdieping (vierkant van 6,4 m met
// afgeschuinde hoeken van 1,1 m, AHN-omhullende 6,4-6,6 m tussen +43 en +51) tot +52,5 met op de vier hoeken van de schacht een
// achtkant torentje (1 m, tot +47); daarop een achtkante spits tot NAP +70,5 met vier klokwimpergen tot +56,4.
const TU0=15.49,TU1=22.91,TV0=-11.85,TV1=-4.07,TC=[(TU0+TU1)/2,(TV0+TV1)/2],TI=.45,TS=42.3,TB=52.5,TOP=70.5;
const shaft=prism(rect(TU0+TI,TV0+TI,TU1-TI,TV1),B,TS);
const towerButtress=(u,v,n,w=.9)=>{const [a,b]=unit(n),t=[-b,a],p=[];
  for(const [d,z] of [[TI,B],[TI,40.5],[.02,40.5+TI]])for(const s of [-w/2,w/2])for(const e of [-.3,d])p.push([u+s*t[0]+e*a,v+s*t[1]+e*b,z]);return hull(p)};
const cu0=TU0+TI,cu1=TU1-TI,cv0=TV0+TI;
const towerButtresses=union([towerButtress(cu1,cv0+.45,N),towerButtress(cu1-.45,cv0,E),towerButtress(cu1,TV1-.45,N),
  towerButtress(cu0,cv0+.45,S),towerButtress(cu0+.45,cv0,E)]);
const HW=3.2,CH2=1.1,[cx,cy]=TC;
const belfryP=[[cx+HW,cy-HW+CH2],[cx+HW,cy+HW-CH2],[cx+HW-CH2,cy+HW],[cx-HW+CH2,cy+HW],[cx-HW,cy+HW-CH2],[cx-HW,cy-HW+CH2],[cx-HW+CH2,cy-HW],[cx+HW-CH2,cy-HW]];
const belfry=prism(belfryP,TS-.1,TB);
const pr=.5/Math.cos(Math.PI/8);
const pinnacles=union([[cu1-.55,cv0+.55],[cu1-.55,TV1-.55],[cu0+.55,cv0+.55],[cu0+.55,TV1-.55]].map(c=>union([prism(circle(c,pr,8,Math.PI/8),TS-.1,44.6),spire(c,pr,44.55,47.0)])));
const SA=3.0,towerSpire=spire(TC,SA/Math.cos(Math.PI/8),TB-.05,TOP);
const clockGable=(n)=>{const [a,b]=n,t=[-b,a],p=[];
  for(const e of [0,SA])for(const [s,z] of [[-1.3,TB-.1],[1.3,TB-.1],[-1.3,52.5],[1.3,52.5],[0,56.4]])p.push([cx+s*t[0]+e*a,cy+s*t[1]+e*b,z]);return hull(p)};
const tower=union([shaft,towerButtresses,belfry,pinnacles,towerSpire,...[N,S,W,E].map(clockGable)]);

// Vensters en deuren als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel verlaagd als
// de nis diep is, zodat het plafond onder 45 graden de muur in loopt.
const lancet=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-1.25*r],[0,z1],[-r,z1-1.25*r]]};
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
const mid=([a,b],[c,d])=>[(a+c)/2,(b+d)/2],out=([a,b],[c,d])=>[d-b,a-c];
const cuts=[];
// Zijbeuken: per travee drie lancetten (midden 1,3 m tot NAP +28,6, zijkanten 1,0 m tot +27,8), in de korte zuidtravee twee.
const triple=(u,v,n)=>[niche([u,v],n,lancet(1.3,23.8,28.6)),niche([u-1.65,v],n,lancet(1.0,24.2,27.8)),niche([u+1.65,v],n,lancet(1.0,24.2,27.8))];
for(const u of [-2.98,4.44,11.73])cuts.push(...triple(u,VW,W));
for(const u of [-2.98,4.44,11.8])cuts.push(...triple(u,VE,E));
for(const d of [-.75,.75])cuts.push(niche([-8.4+d,VW],W,lancet(.9,24.0,28.0)),niche([-8.4+d,VE],E,lancet(.9,24.0,28.0)));
// Dakkapellen: twee lancetten in elke topgevel; de kleine dakkapelletjes hebben geen nis (kleiner dan 0,9 m).
for(const [u,w] of dormerU){const d=w>5?.8:.65;for(const s of [-d,d])cuts.push(niche([u+s,KW],W,lancet(.9,33.4,36.3),.3),niche([u+s,KE],E,lancet(.9,33.4,36.3),.3))}
// Koor: in de drie sluitingsvlakken een lancet van 1,3 m (NAP +24,5 tot +32,6), in het vrije westelijke koordeel boven het platte
// bijgebouw twee lancetten van 1,1 m; in de topgevel van de sacristievleugel twee lancetten.
for(const k of [3,4,5])cuts.push(niche(mid(choirP[k],choirP[(k+1)%6]),out(choirP[k],choirP[(k+1)%6]),lancet(1.3,24.5,32.6)));
for(const u of [-21.2,-19.6])cuts.push(niche([u,6.03],W,lancet(1.1,25.5,32.6)),niche([u,-10.09],E,lancet(.9,23.5,29.4)));
// Noordgevel: spitsboogportaal van 3 m in het middenveld, daarboven drie lancetten (midden 1,4 m tot NAP +36,3), in de topgevel
// een lancet; in de zijvelden een deur en een lancet.
cuts.push(niche([UF,2.08],N,lancet(3.0,G0,26.8),.5),niche([UF,2.08],N,lancet(1.4,28.0,36.3),.4));
for(const d of [-1.6,1.6])cuts.push(niche([UF,2.08+d],N,lancet(1.1,28.0,35.0),.4));
cuts.push(niche([UF,2.08],N,lancet(.9,37.2,39.6),.3));
for(const v of [-2.83,6.68])cuts.push(niche([UF,v],N,lancet(1.1,G0,23.6),.4),niche([UF,v],N,lancet(1.0,25.0,31.0),.35));
// Doopkapel: lancet in de voorgevel en in de afgeschuinde hoek.
cuts.push(niche([19.5,9.6],N,lancet(1.0,23.4,26.2)),niche(mid(BP[2],BP[3]),out(BP[2],BP[3]),lancet(1.0,23.4,26.2)));
// Toren: deur en lancet in de noordgevel, een lancet in de oostgevel, op elke vrije kant twee hoge blinde lancetten onder de goot;
// klokkenverdieping met twee galmgaten (0,9 m, NAP +45,5 tot +50,8) in elk hoofdvlak.
const tn=(v)=>[cu1,v],te=(u)=>[u,cv0],ts=(v)=>[cu0,v],tw=(u)=>[u,TV1];
cuts.push(niche(tn(cy),N,lancet(1.6,G0,24.6),.45),niche(tn(cy),N,lancet(1.0,26.5,31.0)),niche(te(cx),E,lancet(1.0,26.5,31.0)));
for(const d of [-.9,.9])cuts.push(niche(tn(cy+d),N,lancet(.9,33.5,40.0)),niche(te(cx+d),E,lancet(.9,33.5,40.0)),niche(ts(cy+d),S,lancet(.9,33.5,40.0)),niche(tw(cx+d),W,lancet(.9,35.2,40.2)));
for(const d of [-.85,.85])cuts.push(niche([cx+HW,cy+d],N,lancet(.9,45.5,50.8)),niche([cx-HW,cy+d],S,lancet(.9,45.5,50.8)),niche([cx+d,cy+HW],W,lancet(.9,45.5,50.8)),niche([cx+d,cy-HW],E,lancet(.9,45.5,50.8)));

const solid=union([hall,gable,choir,choirGables,westChapel,eastChapel,eastLow,wing,sacristy,westAnnex,chimney,baptistery,porches,dormers,small,ridgeTurret,buttresses,tower]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,8 m buiten de gevels (modelcoördinaten): langs de westbeuk tussen de steunberen, voor de noordgevel en de
// toren, voor de doopkapel, de koorsluiting, het platte bijgebouw, de sacristievleugel en de sacristie. De oostbeuk grenst aan de
// gang van de pastorie en krijgt daarom geen punten.
const gp=[[-8.4,14.2],[2.6,14.2],[11.7,14.2],[23.6,2.1],[23.7,-8.0],[20.2,9.6],[-26.3,2.25],[-23.8,8.5],[-20.4,-10.9],[-15.3,-13.95]];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Heilige Bonifatiuskerk Lichtenvoorde',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1586100000002623'],
  description:'Heilige Bonifatiuskerk (RK, W. te Riele, 1912-1913) in Lichtenvoorde: neogotische kerk met schip en zijbeuken onder één gebroken zadeldak met vier dakkapellen met topgevels en drie kleine dakkapelletjes per kant, smaller koor met steiler dak, driezijdige sluiting en topgeveltjes, zijkapellen met schilddaken, sacristievleugel, sacristie, plat bijgebouw, schoorsteen, doopkapel, portalen, steunberen, dakruiter en spitsboogvensters als nissen; toren naast de noordgevel met hoeksteunberen, achtkante klokkenverdieping met hoektorentjes, klokwimpergen en achtkante spits; oorsprong midden in het schip, x-as langs de nok naar de noordgevel.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:RZ,roofBreakNapM:KZ,aisleEavesNapM:29.7,choirEavesNapM:CE,dormerTopNapM:37.7,ridgeTurretTopNapM:54.5,towerShaftNapM:TS,belfryTopNapM:TB,spireTopNapM:TOP,naveRoofDeg:52.9,aisleRoofDeg:34.2,choirRoofDeg:62.1,hallM:[31.2,23.1],towerM:[7.4,7.8]},
  sources:['https://www.openstreetmap.org/way/263655377','https://archimon.nl/gelderland/lichtenvoordebonifatius.html','https://paulus-ludger.nl/index.php/lichtenvoorde-historie','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1586100000002623','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
