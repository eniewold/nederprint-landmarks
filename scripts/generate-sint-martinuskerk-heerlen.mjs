import {union,hull,prism,rect,circle,ring3,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Martinuskerk Welten (Heerlen, Welterkerkstraat 3): rooms-katholieke dubbelkerk zonder monumentstatus. Een kleine
// neoromaanse kruiskerk van L. Oostwegel (1875, baksteen) met een westtoren van J. Seelen (1897, baksteen, vier wimpergen en een
// ruitspits), waarvan Seelen in 1925-1927 het schip sloopte en er dwars op een driebeukige romaniserende basiliek van Kunrader steen
// bouwde, met een ronde apsis aan de zuidkant en een zadeldaktoren naast de nieuwe voorgevel aan het noorden. Van de oude kerk
// staan nog de toren (nu aan de zuidwesthoek van de basiliek), het dwarspand met viering, dakruiter en ronde koorapsis aan de
// oostkant, en twee lage aanbouwen met een ronde hoek naast het koor. Voor de toren staat een laag stenen bouwdeel met een
// schilddak.
// Stelsel: u langs de nok van de basiliek van de noordgevel naar de apsis (azimut 165,7°; BAG-langsmuren en AHN-nok), v haaks
// naar het oostnoordoosten, langs de as van de kruiskerk van 1875 (toren → koor); (0, 0) op RD 195935,1 / 320838,0, op de as van
// het schip. z boven NAP +105,8 (AHN-DTM 105,7 voor de noordgevel tot 106,8 aan de zuidkant).
const slug='sint-martinuskerk-heerlen',B=-.4,G=105.8,O=[195935.1,320838.0],ANG=165.7*Math.PI/180;
const axis=[+Math.sin(ANG).toFixed(6),+Math.cos(ANG).toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);
const ngon=(c,r,n,ph=Math.PI/n)=>circle(c,r,n,ph);
// Kroonlijst langs de muur p0→p1 met uitwendige normaal n: bovenkant E+0,1, uitkraging o op een kraag van 45°.
const cor=(p0,p1,n,E,o=.3)=>{const pts=[];for(const e of [p0,p1]){const P=(d,z)=>[e[0]+n[0]*d,e[1]+n[1]*d,z];
  pts.push(P(-.05,E-o-.1),P(0,E-o-.1),P(o,E-.1),P(o,E+.1),P(-.05,E+.1))}return hull(pts)};
// Lisene of pilaster van w breed en d dik op de muur door c met uitwendige normaal n, tot z1.
const pil=(c,n,z1,w=.9,d=.3)=>{const t=[-n[1],n[0]],P=(s,e)=>[c[0]+t[0]*s+n[0]*e,c[1]+t[1]*s+n[1]*e];return prism([P(-w/2,-.1),P(w/2,-.1),P(w/2,d),P(-w/2,d)],B,z1)};
// Lijstband om een rechthoekige schacht: bovenkant z, uitkraging o op een kraag van 45°.
const band=(r,z,o=.2)=>hull([...at(grow(r,-.05),z-o-.1),...at(grow(r,o),z-.1),...at(grow(r,o),z+.05),...at(grow(r,-.05),z+.05)]);
const S=[-1,0],N=[1,0],W=[0,-1],E=[0,1];  // uitwendige normalen: noord (-u), zuid (+u), west (-v), oost (+v)

// ---------- Basiliek van 1925-1927 ----------
// Schip (AHN-DSM: nok op v 0,15, NAP +121,7 (121,5 noord tot 121,9 zuid; 3D BAG 121,9); helling 52° (DSM 1,27 per m, 3D BAG
// 52,0°); lichtbeukmuren v -5,15 en 5,45 met de goot daardoor op NAP +115,0): van de noordgevel (BAG u -19,2) tot de apsis (u 23,0).
const NC=.15,NWv=-5.15,NEv=5.45,NU=-19.2,SU=23.0,NR=nap(121.7),NK=1.27,NE_=NR-NK*(NEv-NC);
const nave=roofed(rect(NU,NWv,SU,NEv),[[0,NK,NR-NK*NC],[0,-NK,NR+NK*NC]]);
// Zijbeuken met lessenaarsdaken (DSM 0,62 per m, 3D BAG 30°) van NAP +111,9 tegen de lichtbeuk tot +109,7 op de muren (BAG v -8,65
// en 9,25); de uitbouwen van 1,5 m (BAG) liggen onder hetzelfde dakvlak. Aan de zuidkant van de oostbeuk zakt het dak ook naar
// het zuiden (3D BAG 23°).
const AT=nap(111.9),AK=.62,WA=-8.65,EA=9.25;
const westAisle=union([roofed(rect(NU,WA,SU,NWv+.1),[[0,AK,AT+AK*(-NWv)]]),roofed(rect(-12.82,-10.16,-8.05,WA+.1),[[0,AK,AT+AK*(-NWv)]])]);
const eastAisle=union([roofed(rect(NU,NEv-.1,22.95,EA),[[0,-AK,AT+AK*NEv],[-.42,0,nap(111.7)+.42*19.6]]),
  ...[[-12.86,-8.18],[-.54,4.12]].map(([a,b])=>roofed(rect(a,EA-.1,b,10.7),[[0,-AK,AT+AK*NEv]]))]);
// Dwarsgevel in de westbeuk (BAG u -0,65 .. 4,1 tot v -10,2; 3D BAG-nok NAP +111,7, 39°): zadeldak met de nok haaks op het schip.
const GU=1.73,GR=nap(111.75),GK=.81;
const westGable=roofed(rect(-.65,-10.2,4.1,NWv),[[GK,0,GR-GK*GU],[-GK,0,GR+GK*GU]]);
// Zuidelijke apsis (BAG halve cirkel om u 23,0, v 0,3, straal 4,15): muur tot NAP +112,7, kegeldak van 52° (3D BAG 52..53°) tot +118,0.
const AC=[SU,.3],AR=4.15,AE=nap(112.7),AA=nap(118.0);
const apse=union([prism(circle(AC,AR,48),B,AE),hull([...ring3(circle(AC,AR,48),AE-.01),[AC[0],AC[1],AA]])]);
const apseCor=hull([...ring3(circle(AC,AR-.05,48),AE-.4),...ring3(circle(AC,AR+.3,48),AE-.1),...ring3(circle(AC,AR+.3,48),AE+.05),...ring3(circle(AC,AR-.05,48),AE+.05)]);
// Schoorsteen op de top van de zuidgevel (AHN-DSM-piek NAP +122,6).
const chimney=prism(rect(22.4,-.3,23.3,.6),NR-2,nap(122.7));
// Dakkapellen: drie op elk dakvlak van het schip (foto's van west en noordoost), 1,2 m breed met een puntje.
const dormer=(uc,side)=>{const pts=[],vf=NC+side*4.7,zf=NR-NK*4.7;for(const dd of [0,2.2]){const v=vf-side*dd;
  for(const s of [-.6,.6])pts.push([uc+s,v,zf-.15],[uc+s,v,zf+1.25]);pts.push([uc,v,zf+1.8])}return hull(pts)};
const dormers=[-10.3,-1.7,6.6].flatMap(u=>[dormer(u,-1),dormer(u,1)]);
// Kroonlijsten langs de goten van het schip en de zijbeuken; lisenen tussen de traveeën van de lichtbeuk (zeven traveeën van
// 4,09 m tussen de twee torens).
const bay=k=>-16.15+4.086*k;
const cornices=[cor([-16.15,NWv],[12.45,NWv],W,NE_),cor([NU,NEv],[12.1,NEv],E,NE_),cor([NU,WA],[12.45,WA],W,AT-AK*(-WA+NWv)-.05,.25),cor([NU,EA],[7.75,EA],E,AT-AK*(EA-NEv)-.05,.25)];
const lisenen=[];for(let k=1;k<7;k++){lisenen.push(pil([bay(k),NWv],W,NE_-.4),pil([bay(k),NEv],E,NE_-.4))}

// Zadeldaktoren van 1925 (BAG u -20,06 .. -16,15, v -9,19 .. -4,63; AHN-DSM: nok langs u op NAP +129,2 (3D BAG 129,3), goot +125,6,
// helling 57°): topgevels naar noord en zuid.
const ST=[-20.06,-9.19,-16.15,-4.63],SC=(ST[1]+ST[3])/2,SE=nap(125.6),SR=nap(129.2),SK=(SR-SE)/((ST[3]-ST[1])/2);
const stoneTower=roofed(rect(...ST),[[0,SK,SR-SK*SC],[0,-SK,SR+SK*SC]]);
const stoneCor=[cor([ST[0],ST[1]],[ST[2],ST[1]],W,SE,.25),cor([ST[0],ST[3]],[ST[2],ST[3]],E,SE,.25)];

// ---------- Kruiskerk van 1875 en toren van 1897 ----------
// Bakstenen toren (BAG u 12,45 .. 17,5 tot v -10,4; AHN-DSM: muren u 12,45 .. 18,45, v -10,4 .. -4,4): schacht tot de voet van de
// wimpergen op NAP +122,0 (AHN-diagonaal van de spits teruggerekend naar de hoek), vier wimpergen tot +127,6 (foto's), ruitspits
// tot +136,6 (AHN-helling 3,4 per m langs de diagonaal, hoogste punt 134,6 op 0,7 m uit het hart; het kruis niet).
const BT=[12.45,-10.4,18.45,-4.4],BC=[(BT[0]+BT[2])/2,(BT[1]+BT[3])/2],BE=nap(122.0),BG=nap(127.6),BTOP=nap(136.6);
const brickShaft=prism(rect(...BT),B,BE+.02);
const helm=hull([...at(rect(...BT),BE),[BC[0],BT[1],BG],[BC[0],BT[3],BG],[BT[0],BC[1],BG],[BT[2],BC[1],BG],[BC[0],BC[1],BTOP]]);
const brickBands=[band(BT,nap(114.2)),band(BT,nap(117.4)),band(BT,BE-.05,.25)];
// Laag stenen bouwdeel voor de toren (BAG u 17,5 .. 23,2, v -14,2 .. -3,85; 3D BAG: schilddak van 52°, nok NAP +114,0, goot +110,4),
// met een dakkapel naar het zuiden.
const HB=[17.5,-14.2,23.2,-3.85],HE=nap(110.4),HK=1.26;
const hipBlock=roofed(rect(...HB),[[HK,0,HE-HK*HB[0]],[-HK,0,HE+HK*HB[2]],[0,HK,HE-HK*HB[1]],[0,-HK,HE+HK*HB[3]]]);
const hipDormer=(()=>{const pts=[],zf=HE+HK*.6;for(const dd of [0,2.0]){const u=HB[2]-.6-dd;for(const s of [-.6,.6])pts.push([u,-9+s,zf-.15],[u,-9+s,zf+1.15]);pts.push([u,-9,zf+1.65])}return hull(pts)})();
const hipCor=[cor([HB[2],HB[1]],[HB[2],HB[3]],N,HE,.25),cor([HB[0],HB[1]],[HB[2],HB[1]],W,HE,.25)];
// Dwarspand (BAG-kopgevels u 7,75 en 22,9; AHN-DSM: nok langs u op v 12,1, NAP +119,65 (3D BAG 119,9), goten +114,9 op v 8,4 en
// 15,8, helling 52°) en koor (AHN-DSM: nok langs v op u 15,3, NAP +119,35, goten +114,9 op u 12,1 en 18,5, helling 54°). Het koor
// loopt van de oude viering tegen het schip (zijn dak snijdt het dakvlak van het schip) tot de ronde apsis.
const TR=[7.75,8.4,22.9,15.8],TV=12.1,TRZ=nap(119.65),TE=nap(114.9),TK=(TRZ-TE)/((TR[3]-TR[1])/2);
const transept=roofed(rect(...TR),[[0,TK,TRZ-TK*TV],[0,-TK,TRZ+TK*TV]]);
const CU=15.3,CW=[12.1,18.5],CR=nap(119.35),CK=(CR-TE)/((CW[1]-CW[0])/2),CV=19.0;
const choir=roofed(rect(CW[0],1.5,CW[1],CV),[[CK,0,CR-CK*CU],[-CK,0,CR+CK*CU]]);
// Koorapsis (BAG halve cirkel om u 15,3, v 19,0, straal 3,2): muur tot NAP +113,6, kegeldak van 55° (3D BAG) tot +118,5.
const KC=[CU,CV],KR=3.2,KE=nap(113.6),KA=nap(118.5);
const choirApse=union([prism(circle(KC,KR,40),B,KE),hull([...ring3(circle(KC,KR,40),KE-.01),[KC[0],KC[1],KA]])]);
const choirApseCor=hull([...ring3(circle(KC,KR-.05,40),KE-.35),...ring3(circle(KC,KR+.25,40),KE-.1),...ring3(circle(KC,KR+.25,40),KE+.05),...ring3(circle(KC,KR-.05,40),KE+.05)]);
const eastCor=[cor([TR[0],TR[1]],[CW[0],TR[1]],W,TE,.25),cor([CW[1],TR[1]],[TR[2],TR[1]],W,TE,.25),cor([TR[0],TR[3]],[CW[0],TR[3]],E,TE,.25),cor([CW[1],TR[3]],[TR[2],TR[3]],E,TE,.25)];
// Dakruiter op de viering (AHN-DSM-piek NAP +127,7, 3D BAG 123,8..127,4; foto's): achtkante schacht met galmgaten tot +123,6 en een
// achtkante naald tot +128,3.
const DC=[CU,TV],DR=.95,DT=nap(123.6);
const turret=union([prism(ngon(DC,DR,8),TRZ-1.5,DT),hull([...ring3(ngon(DC,DR+.2,8),DT-.05),...ring3(ngon(DC,DR+.2,8),DT+.05),...ring3(ngon(DC,DR-.05,8),DT-.3)]),
  hull([...ring3(ngon(DC,DR+.1,8),DT+.05),[DC[0],DC[1],nap(128.3)]])]);
// Lage aanbouwen naast het koor (BAG u 8,1 .. 12,1 en 18,5 .. 22,45, v 15,8 .. 19,15, buitenhoek rond met straal 1,6; 3D BAG:
// schilddaken van 38° tot NAP +114,5 tegen het dwarspand).
const AE2=nap(113.0),AKn=.78;
const arc=(c,r,a0,a1,n=8)=>Array.from({length:n+1},(_,k)=>{const a=(a0+(a1-a0)*k/n)*Math.PI/180;return [c[0]+r*Math.cos(a),c[1]+r*Math.sin(a)]});
const northAnnex=roofed([[8.15,15.7],[CW[0]+.05,15.7],[CW[0]+.05,19.15],...arc([9.75,17.55],1.6,90,180)],[[AKn,0,AE2-AKn*8.15],[-AKn,0,AE2+AKn*CW[0]],[0,-AKn,AE2+AKn*19.15]]);
const southAnnex=roofed([[CW[1]-.05,15.7],[22.45,15.7],...arc([20.85,17.55],1.6,0,90),[CW[1]-.05,19.15]],[[AKn,0,AE2-AKn*CW[1]],[-AKn,0,AE2+AKn*22.45],[0,-AKn,AE2+AKn*19.15]]);
// Steunberen aan de zuidkant van de oostbeuk (BAG 0,65 m).
const buttresses=[[5.23,6.06],[8.22,9.16]].map(([a,b])=>hull([...at(rect(22.9,a,23.6,b),B),...at(rect(22.9,a,23.6,b),nap(108.3)),...at(rect(22.9,a,23.0,b),nap(109.0))]));

let solid=union([nave,westAisle,eastAisle,westGable,apse,apseCor,chimney,...dormers,...cornices,...lisenen,stoneTower,...stoneCor,
  brickShaft,helm,...brickBands,hipBlock,hipDormer,...hipCor,transept,choir,choirApse,choirApseCor,...eastCor,turret,northAnnex,southAnnex,...buttresses]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1; rondboog, rond of recht, met een plafond dat onder 45° de
// muur in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch='round'}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const zc=(z0+z1)/2,hh=(z1-z0)/2;
  const prof=arch==='oval'?Array.from({length:16},(_,k)=>{const a=2*Math.PI*k/16;return [r*Math.cos(a),zc+hh*Math.sin(a),Math.sin(a)>0?1:0]}):arch==='round'?[[-r,z0,0],[r,z0,0],...Array.from({length:9},(_,k)=>{const a=Math.PI*k/8;return [r*Math.cos(a),z1-r+r*Math.sin(a),1]})]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const radial=(c,r,deg)=>{const a=deg*Math.PI/180;return [[c[0]+r*Math.cos(a),c[1]+r*Math.sin(a)],[Math.cos(a),Math.sin(a)]]};
// Boogfries langs de schuine kanten van een topgevel: kleine rondboognissen die met de dakrand meelopen (foto's).
const rake=(u,n,vc,top,k,steps)=>steps.flatMap(s=>[-1,1].map(sg=>opening([u,vc+sg*s],n,.7,top-k*s-1.95,top-k*s-.95)));
const cuts=[];
// Lichtbeuk: twee rondboogvensters per travee aan beide kanten; zijbeuken: twee kleinere per travee (foto van het westen).
for(let k=0;k<7;k++){const uc=bay(k)+2.043;for(const s of [-.65,.65]){
  cuts.push(opening([uc+s,NWv],W,.8,nap(112.4),nap(114.3)),opening([uc+s,NEv],E,.8,nap(112.4),nap(114.3)));
  const wf=uc>-12.82&&uc<-8.05?-10.16:uc>-.65&&uc<4.1?null:WA;if(wf!==null)cuts.push(opening([uc+s,wf],W,.8,nap(107.2),nap(108.9)));
  const ef=(uc>-12.86&&uc<-8.18)||(uc>-.54&&uc<4.12)?10.7:EA;if(uc<7)cuts.push(opening([uc+s,ef],E,.8,nap(107.2),nap(108.9)))}}
for(const s of [-.65,.65])cuts.push(opening([-17.7+s,NEv],E,.8,nap(112.4),nap(114.3)),opening([-17.7+s,EA],E,.8,nap(107.2),nap(108.9)));
// Dwarsgevel in de westbeuk: twee vensters en een oculus.
cuts.push(opening([GU-.75,-10.2],W,.8,nap(107.0),nap(108.9)),opening([GU+.75,-10.2],W,.8,nap(107.0),nap(108.9)),opening([GU,-10.2],W,.9,nap(109.7),nap(110.6),{arch:'oval'}));
// Noordgevel: diep portaal met rondboog, drie hoge vensters (het middelste hoger), boogfries langs de schuine kanten en een deur
// in de oostbeuk (foto 1984).
cuts.push(opening([NU,NC],S,2.4,0,nap(110.4),{depth:.5,out:.2}),opening([NU,NC],S,1.1,nap(112.0),nap(117.2)),
  opening([NU,NC-1.6],S,.95,nap(112.4),nap(116.2)),opening([NU,NC+1.6],S,.95,nap(112.4),nap(116.2)),
  opening([NU,7.3],S,1.4,0,nap(108.9),{arch:'flat',depth:.4}),...rake(NU,S,NC,NR,NK,[1.3,2.4,3.5,4.6]));
// Zuidgevel boven de apsis: boogfries; apsis: vijf rondboogvensters.
cuts.push(...rake(SU,N,NC,NR,NK,[1.4,2.6]));
for(const d of [-60,-30,0,30,60]){const [c,n]=radial(AC,AR,d);cuts.push(opening(c,n,.9,nap(109.3),nap(111.6)))}
// Zadeldaktoren: drie smalle galmgaten bovenin op elke zijde, een spleet halverwege en twee vensters onderin (noord en west).
for(const [c,n,t] of [[[ST[0],SC],S,[0,1]],[[ST[2],SC],N,[0,1]],[[(ST[0]+ST[2])/2,ST[1]],W,[1,0]],[[(ST[0]+ST[2])/2,ST[3]],E,[1,0]]]){
  for(const s of [-.85,0,.85])cuts.push(opening([c[0]+t[0]*s,c[1]+t[1]*s],n,.5,nap(122.4),nap(124.0)));
  if(n!==E)cuts.push(opening(c,n,.5,nap(116.5),nap(119.0)))}
for(const s of [-.4,.4])cuts.push(opening([ST[0],SC+s],S,.45,nap(107.0),nap(108.3)),opening([-18.1+s,ST[1]],W,.45,nap(107.0),nap(108.3)));
// Bakstenen toren: portaal en beeldnis in de westgevel, twee vensters in de noordgevel, drie blinde bogen in de middengeleding
// (niet aan de kant van het schip) en drie galmgaten op elke zijde.
cuts.push(opening([BC[0],BT[1]],W,2.2,0,nap(110.4),{depth:.45,out:.2}),opening([BC[0],BT[1]],W,1.0,nap(111.0),nap(113.6),{depth:.4}));
for(const s of [-1,1])cuts.push(opening([BT[0],BC[1]+s],S,.9,nap(110.8),nap(113.5)));
const bf=[[[BC[0],BT[1]],W,[1,0]],[[BT[0],BC[1]],S,[0,1]],[[BT[2],BC[1]],N,[0,1]],[[BC[0],BT[3]],E,[1,0]]];
for(const [c,n,t] of bf)for(const s of [-1.5,0,1.5]){const q=[c[0]+t[0]*s,c[1]+t[1]*s];cuts.push(opening(q,n,.9,nap(117.9),nap(120.9),{depth:.4}));
  if(n!==E)cuts.push(opening(q,n,.9,nap(114.7),nap(116.9)))}
// Laag bouwdeel: drie vensters in de zuidgevel, twee in de westgevel.
for(const v of [-12.2,-9,-5.8])cuts.push(opening([HB[2],v],N,1.0,nap(107.4),nap(109.4),{arch:'flat'}));
for(const u of [19.0,21.7])cuts.push(opening([u,HB[1]],W,1.0,nap(107.4),nap(109.4),{arch:'flat'}));
// Dwarspand: twee hoge vensters en een oculus in beide kopgevels, boogfries langs de schuine kanten; koorapsis: drie vensters.
for(const [u,n] of [[TR[0],S],[TR[2],N]]){cuts.push(opening([u,TV-1.8],n,1.0,nap(108.2),nap(112.6)),opening([u,TV+1.8],n,1.0,nap(108.2),nap(112.6)),
  opening([u,TV],n,1.4,nap(115.4),nap(116.8),{arch:'oval'}),...rake(u,n,TV,TRZ,TK,[1.2,2.3,3.4]))}
for(const d of [50,90,130]){const [c,n]=radial(KC,KR,d);cuts.push(opening(c,n,.9,nap(109.2),nap(111.9)))}
// Dakruiter: een galmgat op elke tweede zijde.
for(let k=0;k<8;k+=2){const a=(k+.5)*Math.PI/4,n=[Math.cos(a),Math.sin(a)],r=DR*Math.cos(Math.PI/8);cuts.push(opening([DC[0]+n[0]*r,DC[1]+n[1]*r],n,.5,DT-2.1,DT-.9,{depth:.25}))}
// Aanbouwen: een venster in de ronde hoek.
cuts.push(opening(...radial([9.75,17.55],1.6,135),.8,nap(108.6),nap(110.6)),opening(...radial([20.85,17.55],1.6,45),.8,nap(108.6),nap(110.6)));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de noordgevel, de torens, beide zijbeuken, het lage bouwdeel, de apsis, het dwarspand en de
// koorapsis. Het laagste punt is het plein voor de noordgevel (AHN-DTM 105,7); aan de zuidkant ligt de straat 1 m hoger (106,8).
// groundOffsetMetres -0,15: met +0,1 lag het PDOK-maaiveld binnen de muren bij de noordgevel 0,05 m onder z = 0 (mediaan 0,75).
const gp=[[-20.0,NC],[-20.8,SC],[-20.0,7.5],[-12,-10.9],[-4,-9.4],[8,-9.5],[BC[0],-11.1],[20.3,-14.9],[27.9,AC[1]],[23.7,12],[CU,22.9],[7.0,TV],[-4,10.0]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Martinuskerk Heerlen',origin:O,xAxis:axis,groundOffsetMetres:-.15,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0917100000037014'],description:'Rooms-katholieke dubbelkerk in Welten (Heerlen): romaniserende driebeukige basiliek van Kunrader steen (J. Seelen, 1925-1927) met zuidelijke apsis, dakkapellen, dwarsgevel in de westbeuk en een zadeldaktoren naast de noordgevel, dwars op de bakstenen kruiskerk van 1875 (L. Oostwegel) met dwarspand, dakruiter, ronde koorapsis en twee aanbouwen, en de bakstenen toren van 1897 met vier wimpergen en ruitspits; oorsprong op de as van het schip, X-as langs de nok van de noordgevel naar de apsis.',realWorld:{groundNapM:G,naveRidgeNapM:121.7,naveEaveNapM:+(G+NE_).toFixed(2),naveRoofSlopeDeg:52,naveM:[42.2,10.6],aislesM:[3.5,3.8],stoneTowerM:[3.9,4.56],stoneTowerEaveNapM:125.6,stoneTowerRidgeNapM:129.2,brickTowerM:[6.0,6.0],brickTowerEaveNapM:122.0,brickTowerGableNapM:127.6,brickTowerSpireNapM:136.6,transeptRidgeNapM:119.65,choirRidgeNapM:119.35,eastEaveNapM:114.9,crossingTurretNapM:128.3,apseTopNapM:118.0,built:'kruiskerk 1875 (L. Oostwegel), toren 1897 (J. Seelen), basiliek en zadeldaktoren 1925-1927 (J. Seelen), restauratie 1983'},sources:['https://nl.wikipedia.org/wiki/Sint-Martinuskerk_(Welten)','https://www.reliwiki.nl/index.php/Heerlen_(Welten),_Welterkerkstraat_3_-_Martinus','https://commons.wikimedia.org/wiki/Category:Sint-Martinuskerk_(Welten)','https://www.wikidata.org/wiki/Q2428434','https://www.openstreetmap.org/way/278417381','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0917100000037014','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
