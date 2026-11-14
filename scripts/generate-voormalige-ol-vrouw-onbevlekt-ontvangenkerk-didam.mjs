import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Voormalige O.L. Vrouw Onbevlekt Ontvangenkerk in Loil (Didam, gemeente Montferland), Wehlseweg 36: rooms-katholieke kerk
// van M.J. Rietbergen (1910, gemeentelijk monument, sinds 2022 cultureel centrum 't Hart van Loil). "Driebeukige neogotische
// kruisbasiliek zonder toren" met traptorentje en dakruiter: een schip met smalle zijbeuken onder lessenaarsdaken, een lager
// ingangstravee met de voorgevel en het portaal (1925) aan de straat, een dwarsschip met topgevels, een kruisingsbay op
// schiphoogte, een smaller koor met driezijdige sluiting, lage kapellen met schilddaken aan weerszijden van het koor en
// platte bijgebouwen eromheen. Op de viering een dakruiter met lantaarn en naaldspits, in de noordwesthoek een traptoren
// (vierkante voet, achtkante schacht, galmgaten, spits met vier uurwerkkapellen). De pastorie ten oosten met afgeplat
// schilddak en de platte tussenleden staan in hetzelfde BAG-pand (1955100000021783) en zijn dus meegemodelleerd.
// Gebouwstelsel: u langs de nok van koor naar voorgevel (74,75 graden boven oost in RD: de nok van het schip in het AHN,
// v = -3,45 over u = 3 tot 19 binnen 0,01 m), v 90 graden linksom (westnoordwest); (u, v) = (0, 0) op RD 207030,0 / 440705,0.
// De oorsprong van het model ligt op de viering (u, v) = (-2,8, -3,45). Alle hoogtes in NAP; het maaiveld rond de kerk is
// vlak op NAP +12,15 tot 12,35 (AHN dtm_05m), het model staat op NAP +12,2.
const slug='voormalige-ol-vrouw-onbevlekt-ontvangenkerk-didam',deg=74.75,rad=deg*Math.PI/180,G0=12.2,B=G0-1.05,U0=-2.8,V0=-3.45;
const C0=[207030.0,440705.0],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top)=>trim(prism(poly,B,top),planes);
// Dakvlak dat op de lijn door p0 de hoogte z0 heeft en met helling k stijgt tegen de buitennormaal n in.
const edgePlane=(p0,n,k,z0)=>{const l=Math.hypot(n[0],n[1]),a=n[0]/l,b=n[1]/l;return [-k*a,-k*b,z0+k*(a*p0[0]+b*p0[1])]};
// Regelmatige achthoek met apothema a rond (cu, cv) op hoogte z, zijden evenwijdig aan de u- en v-as.
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(t),cv+r*Math.sin(t),z]});
const sq=(u0,v0,u1,v1,z)=>rect(u0,v0,u1,v1).map(([u,v])=>[u,v,z]);
const PU=[1,0],MU=[-1,0],PV=[0,1],MV=[0,-1];
// Alle grote daken hebben dezelfde helling: 1,487 (56,1 graden; vlakfit op het AHN, 3D BAG 55,6-56,4).
const K=1.487;

// Schip (AHN: nok op v = -3,45 en NAP +30,37 over u = -10,6 tot 20,3; muren v = -8,95 en 2,05, goot +22,2). Aan de zuidkant
// eindigt het schip met een topgevel op u = -10,6 boven het lagere koordak; aan de noordkant steekt de topgevel boven het
// ingangstravee uit.
const RV=-3.45,RZ=30.37,NV0=-8.95,NV1=2.05,NU0=-10.6,NU1=20.3;
const nave=roofed(rect(NU0,NV0,NU1,NV1),[[0,K,RZ-K*RV],[0,-K,RZ+K*RV]],RZ+1);
const naveEave=+(RZ-K*(NV1-RV)).toFixed(2);
// Ingangstravee met de voorgevel (BAG u = 20,3 tot 24,67, v = -8,2 tot 1,1): zadeldak met de nok op NAP +27,91 (AHN).
const FV=-3.55,FZ=27.91,FU1=24.67,FV0=-8.2,FV1=1.1;
const front=roofed(rect(NU1-.3,FV0,FU1,FV1),[[0,K,FZ-K*FV],[0,-K,FZ+K*FV]],FZ+1);
// Dwarsschip (AHN: nok op u = -2,8 en NAP +28,8, muren u = -7,2 en 1,6; BAG: topgevels op v = -13,3 en 6,3).
const TU=-2.8,TZ=28.8,TU0=-7.2,TU1=1.6,TV0=-13.3,TV1=6.3;
const transept=roofed(rect(TU0,TV0,TU1,TV1),[[K,0,TZ-K*TU],[-K,0,TZ+K*TU]],TZ+1);
// Koor (AHN: nok op v = -3,35 en NAP +28,57, muren v = -7,4 en 0,7, goot +22,55) met driezijdige sluiting: voorvlak op
// u = -17,85 van v = -5,35 tot -1,35 (BAG, tussen de hoeksteunberen), schuine vlakken tot de zijmuren op u = -14,7 (3D BAG:
// normalen 53-59 graden uit de as). Alle schilden met dezelfde helling en goot.
const CV=-3.35,CZ=28.57,CH=4.05,CV0=CV-CH,CV1=CV+CH,CF=2.0,CA=-17.85,CS=-14.7,CE=+(CZ-K*CH).toFixed(2);
const dSW=[-(CV1-(CV+CF)),CS-CA],dSE=[-(CV1-(CV+CF)),-(CS-CA)];
const choir=roofed([[NU0+.5,CV0],[CS,CV0],[CA,CV-CF],[CA,CV+CF],[CS,CV1],[NU0+.5,CV1]],[[0,K,CZ-K*CV],[0,-K,CZ+K*CV],
  edgePlane([CA,CV],MU,K,CE),edgePlane([CA,CV+CF],dSW,K,CE),edgePlane([CA,CV-CF],dSE,K,CE)],CZ+1);

// Zijbeuken onder lessenaarsdaken van 0,48 (26 graden; AHN en 3D BAG). West (BAG v = 4,32, tussen u = 6,0 en 11,3 tot 5,48):
// van NAP +18,1 aan de schipmuur naar 17,0 aan de gevel. Oost (BAG v = -12,54): van +18,1 naar 16,4; het eerste travee naast
// het dwarsschip heeft een smaller dak tot v = -11,0 en daarachter een plat bijgebouw op NAP +14,15 (AHN, 3D BAG).
const AK=.48;
const westAisle=roofed([[TU1-.2,NV1-.3],[15.7,NV1-.3],[15.7,4.32],[11.3,4.32],[11.3,5.48],[6.0,5.48],[6.0,4.32],[TU1-.2,4.32]],[[0,-AK,17.62+AK*3]],18.6);
const eastAisle=roofed([[TU1-.2,NV0+.3],[15.8,NV0+.3],[15.8,-12.54],[5.9,-12.54],[5.9,-11.0],[TU1-.2,-11.0]],[[0,AK,17.87+AK*9.5]],18.6);
const eastAnnex=prism(rect(TU1-.2,TV0,5.9,-10.9),B,14.15);
// Portaalgebouwtje in de noordoosthoek (BAG u = 15,73 tot 19,63, v = -13,2 tot -8,95): schilddak met de goot op NAP +18,5
// en de top op +21,4 (3D BAG 21,56).
const PZ=18.5;
const porchNE=roofed(rect(15.73,-13.2,19.63,NV0+.3),[edgePlane([15.73,0],MU,K,PZ),edgePlane([19.63,0],PU,K,PZ),edgePlane([0,-13.2],MV,K,PZ),edgePlane([0,NV0],PV,K,PZ)],PZ+3.5);

// Kapellen naast het koor (BAG; AHN-top +19,9-20,4, 3D BAG-goten 16,0-16,6): schilddaken met de goot op NAP +16,4 (west) en
// +16,0 (oost). Tussen kapel en dwarsschip een lager schild (3D BAG: goten 17,7-18,1, top 21,0-21,6).
const westChapel=roofed(rect(-16.4,CV1-.3,-10.4,6.38),[edgePlane([-16.4,0],MU,K,16.4),edgePlane([-10.4,0],PU,K,16.4),edgePlane([0,6.38],PV,K,16.4),edgePlane([0,CV1],MV,K,16.4)],21);
const eastChapel=roofed(rect(-16.3,-13.4,-10.36,CV0+.3),[edgePlane([-16.3,0],MU,K,16.0),edgePlane([-10.36,0],PU,K,16.0),edgePlane([0,-13.4],MV,K,16.0),edgePlane([0,CV0],PV,K,16.0)],21);
const westLink=roofed(rect(-10.6,NV1-.4,TU0+.2,5.75),[edgePlane([0,5.75],PV,K,17.7),edgePlane([-10.4,0],MU,K,18.0)],22.1);
const eastLink=roofed(rect(-10.6,-12.79,TU0+.2,NV0+.4),[edgePlane([0,-12.79],MV,K,18.0),edgePlane([-10.36,0],MU,K,18.1)],21.9);
// Platte bijgebouwen rond de koorsluiting (BAG; AHN en 3D BAG +15,0-15,8) en tegen de oostgevel van het dwarsschip (+15,35).
const lowSE=prism([[-17.54,-13.19],[-16.0,-13.19],[-16.0,CV0+.2],[CS+.3,CV0+.2],[CS+.3,CV-CF],[CA,CV-CF],[CA,-6.1],[-17.54,-6.1]],B,15.6);
const lowSW=prism(rect(-18.3,-1.6,CS+.3,1.3),B,15.0);
const lowE=prism(rect(-4.13,-17.73,-1.57,TV0+.2),B,15.35);

// Traptoren in de noordwesthoek (BAG u = 15,64 tot 18,83, v = 1,43 tot 4,55; foto's): vierkante voet tot de zijbeukgoot met
// schuine afzaten naar de achtkante schacht (apothema 1,45), een waterlijst op NAP +23,6, de klokkenverdieping met
// galmgaten, een overkragende lijst en een achtzijdige spits tot NAP +36,0 (3D BAG 36,31; AHN 33,5 op een pixel naast de top)
// met vier uurwerkkapellen.
const SU=17.24,SV=2.99,SA=1.45,S0=17.2,S1=26.95,S2=27.15,SS=1.65,ST=36.0;
const stairTower=union([prism(rect(15.64,1.43,18.83,4.55),B,S0),hull([...sq(15.64,1.43,18.83,4.55,S0-.01),...oct(SU,SV,SA,S0+.85)]),
  hull([...oct(SU,SV,SA,S0+.8),...oct(SU,SV,SA,S1)]),hull([...oct(SU,SV,SA,23.45),...oct(SU,SV,SA+.15,23.6),...oct(SU,SV,SA,23.75)]),
  hull([...oct(SU,SV,SA,S1-.01),...oct(SU,SV,SS,S2)]),hull([...oct(SU,SV,SS,S2-.01),[SU,SV,ST]])]);
// Uurwerkkapel: voorvlak op de spitsvoet (apothema SS), 1,0 m breed, met een zadeldakje van 45 graden.
const clock=(n)=>{const t=[-n[1],n[0]],w=.5,p=[];for(const d of [SS,SS-1.0])for(const [s,z] of [[-w,S2-.05],[w,S2-.05],[w,S2+1.15],[0,S2+1.65],[-w,S2+1.15]])p.push([SU+n[0]*d+t[0]*s,SV+n[1]*d+t[1]*s,z]);return hull(p)};
const clocks=union([PU,MU,PV,MV].map(clock));

// Dakruiter op de viering (3D BAG: vierkante voet van 2,5 m, plat op NAP +31,3; AHN-top +42,95 op u = -2,9, v = -3,6): leien
// voet tot +31,5, achtkante lantaarn (in werkelijkheid open, met galerij) tot +34,5, overkragende voet van de naaldspits en de
// spits tot NAP +43,3 (zonder de haan).
const DU=TU,DV=RV,DA=.95,D1=34.5,DT=43.3;
const flecheBase=union([prism(rect(DU-1.25,DV-1.25,DU+1.25,DV+1.25),27,31.3),hull([...sq(DU-1.25,DV-1.25,DU+1.25,DV+1.25,31.29),...sq(DU-1.0,DV-1.0,DU+1.0,DV+1.0,31.55)])]);
const fleche=union([flecheBase,hull([...oct(DU,DV,DA,31.5),...oct(DU,DV,DA,D1)]),hull([...oct(DU,DV,DA,D1-.01),...oct(DU,DV,DA+.2,D1+.2)]),hull([...oct(DU,DV,DA+.2,D1+.19),[DU,DV,DT]])]);

// Portaal (verbouwd 1925, foto's): 4,1 m breed, 0,75 m voor de gevel, tot NAP +17,4 met een topje van 45 graden.
const portal=union([prism(rect(FU1-.3,FV-2.05,FU1+.75,FV+2.05),B,17.4),hull([...sq(FU1-.3,FV-2.05,FU1+.75,FV+2.05,17.39),[FU1-.3,FV,19.45],[FU1+.75,FV,19.45]])]);

// Dakkapelletjes op het schip (foto's vanuit het noordoosten en westen: drie per dakvlak, halverwege de helling): 1,0 m breed,
// voorkant 1,0 m boven het dak, zadeldakje van 45 graden haaks op de goot.
const dormer=(cu,cv,n,w,hf,zf,len=2.4)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const d of [0,-len])for(const [s,z] of [[-w/2,zf-2],[w/2,zf-2],[w/2,zf+hf],[0,zf+hf+w/2],[-w/2,zf+hf]])p.push([cu+t[0]*s+a[0]*d,cv+t[1]*s+a[1]*d,z]);return hull(p)};
const DD=3.1,DZ=+(RZ-K*DD).toFixed(2);
const dormers=union([5.6,10.3,15.0].flatMap(u=>[dormer(u,RV-DD,MV,1.0,1.0,DZ),dormer(u,RV+DD,PV,1.0,1.0,DZ)]));

// Pastorie (BAG u = 6,9 tot 20,75, v = -24,5 tot -35,3; 3D BAG): afgeplat schilddak met de goot op NAP +19,4, helling 1,2
// (50 graden) en het platte deel op +23,2, twee dakkapellen aan de straatkant (foto's). Platte vleugel aan de kerkzijde tot
// +19,9, lage zuidvleugel tot +16,7 en de tussenleden naar de kerk tot +16,3 en +15,3 (AHN, 3D BAG). Klein portaal aan de
// straat tot +15,8.
const QE=19.4,QK=1.2,QZ=23.2,QU0=6.9,QU1=20.75,QV0=-35.3,QV1=-24.5;
const pastorie=roofed(rect(QU0,QV0,QU1,QV1),[edgePlane([QU0,0],MU,QK,QE),edgePlane([QU1,0],PU,QK,QE),edgePlane([0,QV0],MV,QK,QE),edgePlane([0,QV1],PV,QK,QE)],QZ);
const pDormers=union([-27.4,-32.3].map(v=>dormer(QU1-1.15,v,PU,1.1,1.0,+(QE+QK*1.15).toFixed(2),2.2)));
const pWing=prism(rect(13.6,QV1-.2,20.6,-19.3),B,19.9);
const pSouth=prism(rect(4.11,-35.2,QU0+.2,-27.1),B,16.7);
const pLink=union([prism(rect(8.4,QV1+.1,15.7,-14.5),B,16.3),prism(rect(8.4,-14.6,15.7,-12.2),B,15.3),prism(rect(QU1-.2,-22.9,21.5,-20.1),B,15.8)]);

// Steunberen (BAG en foto's): schuin op de hoeken van voorgevel, schip en dwarsschip en op de hoeken van de koorsluiting,
// recht tegen de zijbeuken op de traveegrenzen; 0,9 m breed met een afzaat.
const buttress=(u,v,n,w=.9,d0=.6,d1=.35,zs=19.5,zt=22.4)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [o,z] of [[-.3,B],[d0,B],[d0,zs],[d1,zt-d1],[-.3,zt+.3]])p.push([u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,z]);return hull(p)};
const bis=(a,b)=>{const la=Math.hypot(...a),lb=Math.hypot(...b);return [a[0]/la+b[0]/lb,a[1]/la+b[1]/lb]};
const buttresses=union([
  buttress(FU1,FV0,[1,-1],.9,.7,.4,19.0,21.6),buttress(FU1,FV1,[1,1],.9,.7,.4,19.0,21.6),
  buttress(NU1,NV0,[1,-1],.9,.7,.4,19.5,22.0),buttress(NU1,NV1,[1,1],.9,.7,.4,19.5,22.0),
  buttress(TU0+.45,TV1,PV,.9,.7,.4,19.5,21.8),buttress(TU1,TV1,[1,1],.9,.7,.4,19.5,21.8),
  buttress(TU0+.45,TV0,MV,.9,.7,.4,19.5,21.8),buttress(TU1-.45,TV0,MV,.9,.7,.4,19.5,21.8),
  buttress(CA,CV+CF,bis(MU,dSW),.9,.6,.35,19.5,21.9),buttress(CA,CV-CF,bis(MU,dSE),.9,.6,.35,19.5,21.9),
  ...[5.75,11.55].map(u=>buttress(u,4.32,PV,.9,.55,.3,15.2,16.6)),buttress(6.6,-12.54,MV,.9,.55,.3,14.8,16.1)]);

// Vensters, deuren en galmgaten als blinde nissen van 0,35 m. Het profiel (s, z) op het gevelvlak wordt aan de achterkant
// evenveel verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
// c = [u, v] op het gevelvlak, n = buitenwaartse normaal.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const rectP=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const niche=([u,v],n,prof,depth=.35)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[.1,.1],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
const cuts=[],bays=[3.94,8.61,13.29];
// Voorgevel: het grote drielichtvenster boven het portaal, de deur in het portaal en twee smalle lancetten ernaast (foto's).
cuts.push(niche([FU1,FV],PU,pointed(2.6,19.8,25.4)),niche([FU1+.75,FV],PU,pointed(2.0,G0-.1,16.3),.5),
  niche([FU1,FV-3.2],PU,pointed(.9,14.0,17.0)),niche([FU1,FV+3.2],PU,pointed(.9,14.0,17.0)));
// Zijgevels van het ingangstravee, de zijbeuken (een venster per travee) en de lichtbeuk (een drielichtvenster per travee).
cuts.push(niche([22.5,FV0],MV,pointed(.9,14.0,17.5)),niche([22.5,FV1],PV,pointed(.9,14.0,17.5)));
for(const u of bays){cuts.push(niche([u,NV1],PV,pointed(1.8,18.7,21.6)),niche([u,NV0],MV,pointed(1.8,18.7,21.6)));
  cuts.push(niche([u,u>6&&u<11.3?5.48:4.32],PV,pointed(1.2,13.2,u>6&&u<11.3?15.5:15.9)));}
// Dwarsschip: een groot venster in beide topgevels (foto's vanuit het zuidwesten en noordoosten).
cuts.push(niche([TU,TV1],PV,pointed(2.6,15.2,23.6)),niche([TU,TV0],MV,pointed(2.6,16.0,23.6)));
// Koorsluiting: een tweelichtvenster in elk vlak boven de platte aanbouwen (foto's vanuit het zuiden).
cuts.push(niche([CA,CV],MU,pointed(1.6,16.2,21.6)),niche([(CA+CS)/2,CV+CF+(CH-CF)/2],dSW,pointed(1.4,16.2,21.4)),niche([(CA+CS)/2,CV-CF-(CH-CF)/2],dSE,pointed(1.4,16.2,21.4)));
// Kapellen, portaalgebouwtje en traptoren.
for(const u of [-14.9,-11.9])cuts.push(niche([u,6.38],PV,pointed(.9,13.0,15.6)),niche([u,-13.4],MV,pointed(.9,13.0,15.3)));
cuts.push(niche([-16.4,3.6],MU,pointed(.9,13.0,15.6)),niche([19.63,-11.1],PU,pointed(.9,13.4,16.6)),niche([17.7,-13.2],MV,pointed(.9,13.4,16.6)));
cuts.push(niche([17.2,4.55],PV,pointed(.8,13.4,15.8)),niche([SU,SV+SA],PV,pointed(.7,19.4,21.6),.3));
for(const n of [PU,MU,PV,MV])cuts.push(niche([SU+n[0]*SA,SV+n[1]*SA],n,pointed(.8,24.0,26.4),.3));
// Lantaarn van de dakruiter: een opening per hoofdzijde.
for(const n of [PU,MU,PV,MV])cuts.push(niche([DU+n[0]*DA,DV+n[1]*DA],n,pointed(.6,31.9,34.0),.25));
// Pastorie: twee verdiepingen vensters aan de straat, de oostgevel en de vleugel (foto vanuit het noordwesten).
for(const v of [-26.6,-29.9,-33.2])cuts.push(niche([QU1,v],PU,rectP(1.1,13.0,15.4)),niche([QU1,v],PU,rectP(1.1,16.2,18.5)));
cuts.push(niche([20.6,-23.7],PU,rectP(1.1,13.0,15.4)));for(const v of [-21.0,-23.5])cuts.push(niche([20.6,v],PU,rectP(1.1,16.2,18.6)));
for(const u of [9.6,12.6,15.6,18.6])cuts.push(niche([u,QV0],MV,rectP(1.1,13.0,15.4)),niche([u,QV0],MV,rectP(1.1,16.2,18.5)));
for(const u of [16.9,19.2])cuts.push(niche([u,-19.3],PV,rectP(1.1,13.0,15.4)),niche([u,-19.3],PV,rectP(1.1,16.2,18.6)));

const solid=union([nave,front,transept,choir,westAisle,eastAisle,eastAnnex,porchNE,westChapel,eastChapel,westLink,eastLink,lowSE,lowSW,lowE,
  stairTower,clocks,fleche,portal,dormers,pastorie,pDormers,pWing,pSouth,pLink,buttresses]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,5-1 m buiten de gevels (modelcoördinaten): voor de voorgevel, langs de westelijke zijbeuk, het dwarsschip
// en de kapel, achter de koorsluiting, langs de oostkant en voor en naast de pastorie.
const gp=[[26.0,FV],[25.4,-7.6],[13.3,5.1],[8.6,6.2],[TU,7.1],[-13.4,7.2],[-19.0,CV],[-18.3,-10.0],[-13.4,-14.2],[3.5,-14.1],[21.5,-29.0],[14.0,-36.1]].map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Voormalige O.L. Vrouw Onbevlekt Ontvangenkerk Didam',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1955100000021783'],
  description:'Voormalige O.L. Vrouw Onbevlekt Ontvangenkerk (1910, M.J. Rietbergen) in Loil (Didam), Wehlseweg 36: neogotische kruisbasiliek met schip en lager ingangstravee met portaal, smalle zijbeuken onder lessenaarsdaken, dakkapelletjes, dwarsschip met topgevels, koor met driezijdige sluiting, lage kapellen met schilddaken en platte aanbouwen, dakruiter met lantaarn en naaldspits op de viering, traptoren met achtkante schacht, galmgaten en spits met uurwerkkapellen, steunberen en spitsboogvensters als nissen, en de pastorie met afgeplat schilddak en tussenleden (zelfde BAG-pand); X langs de nok van het koor naar de voorgevel (noordnoordoost), Y naar het westnoordwesten, oorsprong op de viering op het maaiveld (NAP +12,2).',
  realWorld:{groundNapM:G0,naveRidgeNapM:RZ,roofPitchDeg:56.1,naveEavesNapM:naveEave,frontRidgeNapM:FZ,transeptRidgeNapM:TZ,choirRidgeNapM:CZ,choirEavesNapM:CE,flecheTopNapM:DT,stairTowerTopNapM:ST,pastorieTopNapM:QZ,churchM:[+(FU1-CA).toFixed(2),+(TV1-TV0).toFixed(2)],built:'1910',architect:'M.J. Rietbergen'},
  sources:['https://reliwiki.nl/index.php/Didam,_Wehlseweg_36_-_O.L._Vrouw_Onbevlekt_Ontvangen','https://www.archimon.nl/gelderland/montferland.html','https://commons.wikimedia.org/wiki/File:Montferland-Loil,_de_Onze_Lieve_Vrouwekerk_GM1955-wiki-2_IMG_6652_2025-04-06_14.04.jpg','https://commons.wikimedia.org/wiki/File:RK_kerk_Loil.jpg','https://www.openstreetmap.org/way/277119801','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1955100000021783','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
