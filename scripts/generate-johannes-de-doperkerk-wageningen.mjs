import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Johannes de Doperkerk (Bergstraatkerk), Bergstraat 17 in Wageningen; rooms-katholieke centraalbouw van 1924-1925 naar
// ontwerp van H.J. van der Heijden, na de opblazing van de hoge toren in april 1945 in 1949-1950 herbouwd door Jan van Dongen jr.,
// gemeentelijk monument. Een vierkante kern onder een steile piramide met vier korte kruisarmen onder zadeldaken met dezelfde
// helling, de zuidelijke arm (voorgevel aan de Bergstraat) verlengd tot het schip, een halfronde apsis met kegeldak aan de
// noordelijke arm, twee lage aanbouwen met schilddak naast de apsis, een laag blok met tentdak in de zuidwestelijke oksel, de lage
// vierkante toren (de oude toren van 64 m is niet herbouwd) met borstwering en steile tentspits in de zuidoostelijke oksel, een
// plat aanbouwblok, en de pastorie met zadeldak aan de straat. Alles is één BAG-pand (0289100000002618).
// Gebouwstelsel: u langs de as van voorgevel naar apsis (100,95 graden in RD: gevels in de BAG, dakvlakken in de 3D BAG op 79 graden
// azimut), v 90 graden linksom (naar het westen); u = 0, v = 0 op RD 174202,0 / 442207,0. Kruisarmen en piramide liggen op de assen
// u = -0,88 en v = -0,37 (BAG-gevels en de top van de piramide in het AHN); daar ligt de oorsprong van het model.
// Hoogtes in NAP. Het maaiveld loopt af van de Bergstraat (+12,25 voor de voorgevel) naar de tuin aan de noordkant (+10,2 tot +10,7,
// AHN dtm_05m); de modelnul ligt op het laagste punt, +10,25 bij de noordwestelijke aanbouw.
const slug='johannes-de-doperkerk-wageningen',G0=10.25,B=G0-.3;
const F0=[174202.0,442207.0],A=100.95*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const UO=-.88,VO=-.37;
const O=[+(F0[0]+UO*ax[0]+VO*nx[0]).toFixed(2),+(F0[1]+UO*ax[1]+VO*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
const area=(P)=>P.reduce((s,[x0,y0],i)=>{const [x1,y1]=P[(i+1)%P.length];return s+x0*y1-x1*y0},0)/2;
const ccwP=(P)=>area(P)>0?P:[...P].reverse();
// Dakvlak dat vanaf de muurlijn p -> q (veelhoek tegen de klok in, binnenkant links) met helling k oploopt vanaf goothoogte e.
const facePlane=(p,q,k,e)=>{const t=unit([q[0]-p[0],q[1]-p[1]]),n=[-t[1],t[0]];return [k*n[0],k*n[1],e-k*(n[0]*p[0]+n[1]*p[1])]};
// Zadeldak langs u (nok op v = vc) of langs v (nok op u = uc): twee vlakken met helling k tot nokhoogte r.
const ridgeU=(vc,k,r)=>[[0,-k,r+k*vc],[0,k,r-k*vc]];
const ridgeV=(uc,k,r)=>[[-k,0,r+k*uc],[k,0,r-k*uc]];

// Kern en kruisarmen (BAG, AHN, 3D BAG): alle grote dakvlakken hebben helling 1,40 (54,5 graden; 3D BAG 53,5-54,8 graden, AHN-
// dwarsprofielen). De kern is een vierkant van 27,8 m (muren op 13,9 m van de assen: u = -14,78 tot 13,02, v = -14,27 tot 13,53)
// onder een piramide met de top op +42,1 (AHN +42,5 in de cel van de top met het kruis, 3D BAG +42,05). De armen zijn 16,9 m breed
// (muren op 8,45 m van de as) met de nok op +42,1 - 7,6 = +34,5 (AHN langs alle vier de nokken +34,4 tot +34,5); zo komen piramide en
// armen aan de muren op dezelfde goothoogte +22,65. Kopgevels: zuid (voorgevel) u = -25,45, noord u = 16,45, west v = 16,97,
// oost v = -17,6 (BAG).
const K=1.4,RIDGE=34.5,APEX=42.1,HW=8.45,CH=13.9;
const US=-25.45,UN=16.45,VW=16.97,VE=-17.6;
const core=trim(prism(rect(UO-CH,VO-CH,UO+CH,VO+CH),B,50),[...ridgeV(UO,K,APEX),...ridgeU(VO,K,APEX)]);
const armNS=trim(prism(rect(US,VO-HW,UN,VO+HW),B,50),ridgeU(VO,K,RIDGE));
const armWE=trim(prism(rect(UO-HW,VE,UO+HW,VW),B,50),ridgeV(UO,K,RIDGE));
// Kopgevels als borstwering langs de dakranden: 0,5 m boven het dakvlak en 0,7 m de muur in; de oost-, west- en noordgevel met de
// overstekende tandlijst (0,3 m voor de gevel en 0,25 m langs de zijmuren, onderkant in de dakhelling, 35 graden van de muur), de
// voorgevel met een vlakke afdekking (0,1 m). Op de hoeken een hoekpijler van 0,8 m tot +23,3 met een kap van 45 graden, op de
// top een sokkel van 1,0 bij 0,9 m tot 2,0 m boven de nok (kruisen zijn dunner dan 0,9 m en weggelaten). De noordgevel heeft
// geen hoekpijlers: daar sluiten de aanbouwen aan.
const band=(slab,planes)=>trim(prism(slab,B,50),planes.map(([a,b,c])=>[a,b,c+.5])).subtract(trim(prism(slab,B,50),planes.map(([a,b,c])=>[a,b,c-1.0])));
const gables=[],piers=[],finials=[];
const pier=(cu,cv)=>union([prism(rect(cu-.4,cv-.4,cu+.4,cv+.4),B,23.3),hull([...at(rect(cu-.4,cv-.4,cu+.4,cv+.4),23.3),[cu,cv,23.7]])]);
for(const [uE,s,proj] of [[US,-1,.1],[UN,1,.3]]){
  const w=HW+(proj>.2?.25:0),u0=uE-s*.7,u1=uE+s*proj;
  gables.push(band(rect(Math.min(u0,u1),VO-w,Math.max(u0,u1),VO+w),ridgeU(VO,K,RIDGE)));
  if(s<0)for(const t of [-1,1])piers.push(pier(uE+s*.1,VO+t*(HW+.1)));
  finials.push(prism(rect(uE-.45,VO-.5,uE+.45,VO+.5),RIDGE-1,RIDGE+2));
}
for(const [vE,s] of [[VW,1],[VE,-1]]){
  const w=HW+.25,v0=vE-s*.7,v1=vE+s*.3;
  gables.push(band(rect(UO-w,Math.min(v0,v1),UO+w,Math.max(v0,v1)),ridgeV(UO,K,RIDGE)));
  for(const t of [-1,1])piers.push(pier(UO+t*(HW+.1),vE+s*.1));
  finials.push(prism(rect(UO-.5,vE-.45,UO+.5,vE+.45),RIDGE-1,RIDGE+2));
}

// Apsis (BAG): halve zestienhoek met straal 5,6 m op de noordgevel (u = 16,45 tot 22,05), muren tot +21,0 (AHN +21,0 op de rand),
// kegeldak met zestien vlakken tot +28,9 tegen de gevel (AHN +27,4 op 1,5 m en +23,1 op 4,5 m van het hart; helling 1,41).
const AR=5.6,AE=21.0,AT=28.9;
const half=Array.from({length:9},(_,k)=>{const a=-Math.PI/2+k*Math.PI/8;return [UN+AR*Math.cos(a),VO+AR*Math.sin(a)]});
const apse=union([prism(half,B,AE),hull([...at(half,AE-.01),[UN,VO,AT]])]);

// Aanbouwen naast de apsis (BAG: u = 13,0 tot 20,75, v = 8,08 tot 13,53 en -14,29 tot -8,87): zadeldak langs u met de nok op +20,4
// en helling 1,1 (AHN-dwarsprofiel: nok +20,9 in cellen van 1 m, goot circa +17,4), schild aan de noordkant (foto: pannen
// driehoek naast de apsis). Ten oosten van de oostelijke aanbouw een plat blok tot de kop van de oostarm (BAG u = 7,6 tot 16,96,
// v = -17,42 tot -14,2; AHN plat +17,3).
const annex=(v0,v1)=>{const vc=(v0+v1)/2;return trim(prism(rect(12.9,v0,20.75,v1),B,30),[...ridgeU(vc,1.1,20.4),[-1.1,0,20.4+1.1*18.0]])};
const annexes=union([annex(8.0,13.53),annex(-14.29,-8.87),prism(rect(7.5,-17.42,16.96,-14.2),B,17.3)]);

// Laag blok in de zuidwestelijke oksel (BAG u = -20,17 tot -14,78, v = 8,13 tot 13,4): tentdak van goot +18,9 naar de top +21,8
// (AHN: rand +18,8 tot +19,0, top +22,3 in cellen van 0,5 m; helling 1,1).
const swPoly=rect(-20.17,8.0,-14.6,13.4);
const swBlock=trim(prism(swPoly,B,30),swPoly.map((p,i)=>facePlane(p,swPoly[(i+1)%4],1.1,18.9)));

// Toren in de zuidoostelijke oksel (AHN: rand plat +29,7 tot +29,8 van u = -20,4 tot -13,7 en v = -14,5 tot -7,6): 6,8 m in het
// vierkant, muren tot +28,6 met een kroonlijst onder 45 graden en een borstwering tot +29,8; daarbinnen een tentspits van 4,5 m
// breed tot +35,5 (AHN helling 2,5 ofwel 68 graden over de flanken, 3D BAG 70 graden; foto: spits circa 2/3 van de torenbreedte).
// Hoekbollen, dakkapelletje en kruis zijn kleiner dan 0,9 m en weggelaten. Voor de zuidzijde een lessenaarsdak van +22,0 tegen de
// toren naar +20,0 aan de straatkant (AHN), tussen de voorarm en de oostkant van de toren.
const TC=[-17.05,-11.05],TH=3.4,TP=2.25;
const sq=(h,z,c=TC)=>at(rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h),z);
const tower=union([prism(rect(TC[0]-TH,TC[1]-TH,TC[0]+TH,TC[1]+TH),B,28.6),hull([...sq(TH,28.6),...sq(TH+.25,28.85),...sq(TH+.25,29.8),...sq(TH,29.8)]),
  hull([...sq(TP,29.75),[TC[0],TC[1],35.5]])]);
const leanTo=trim(prism(rect(-22.45,-14.45,TC[0]-TH+.05,VO-HW+.05),B,30),[[1.0,0,22.0-1.0*(TC[0]-TH)]]);

// Plat aanbouwblok ten oosten van toren en voorarm tot de oostarm (BAG u = -22,43 tot -7,3, v = -23,96 tot -14,27; AHN plat +16,4),
// tussenlid naar de pastorie (AHN plat +15,0) met een trappenhuis tegen de noordgevel van de pastorie (AHN +18,0), en het
// lessenaarsdak voor de oostgevel (BAG u = 1,13 tot 6,41, tot v = -21,22; AHN +16,9 tegen de gevel, +14,55 aan de rand).
const flat=union([prism(rect(-22.43,-23.96,-7.3,-14.27),B,16.4),prism(rect(-24.6,-32.5,-19.0,-21.62),B,15.0),prism(rect(-24.65,-29.6,-22.6,-25.4),B,18.0),
  trim(prism(rect(1.13,-21.22,6.41,VE+.05),B,20),[[0,.65,16.9+.65*(-VE)]])]);

// Pastorie (BAG, 2,6 graden gedraaid ten opzichte van de kerk): zadeldak met de nok op +24,8 en helling 1,2 (AHN), puntgevels aan de
// straat (u = -43) en tegen het tussenlid (u = -24,6); schoorsteen op de straatgevel (foto) en een op de nok (AHN +26,0). Aan de
// oostkant de smalle aanbouw met garagedeur (BAG), voorste deel plat op +19,6, achterste deel op +15,2 (AHN).
const pastPoly=[[-43.14,-22.39],[-24.6,-21.64],[-24.6,-32.65],[-42.55,-33.46]];
const rv=(u)=>-27.9+.0408*(u+43);
const pastorie=union([trim(prism(pastPoly,B,40),[[.0408*1.2,-1.2,24.8+1.2*(-27.9+.0408*43)],[-.0408*1.2,1.2,24.8-1.2*(-27.9+.0408*43)]]),
  prism(rect(-42.85,rv(-43)-.5,-42.05,rv(-43)+.5),20,26.4),prism(rect(-34.8,rv(-34.3)-.45,-33.8,rv(-34.3)+.45),22,26.0),
  prism([[-41.89,-33.4],[-41.7,-36.63],[-38.2,-36.47],[-38.2,-33.2]],B,19.6),prism([[-38.3,-33.2],[-38.3,-36.47],[-34.66,-36.31],[-34.81,-33.1]],B,15.2)]);

// Dakkapellen. Zes kleine zinken kapellen op de armen (luchtfoto; AHN-pieken 1,2-1,8 m boven het dakvlak, top +29,0 tot +29,4):
// op de noordarm aan weerszijden bij u = 11,4, op de west- en oostarm aan weerszijden van de nok bij u = 4,0 en -5,5. Kap 1,2 m
// breed en 1,6 m diep met een zadeldakje tot +29,4, de voorkant verticaal boven het dakvlak. Op de pastorie drie kapellen in de
// westgevel (AHN +21,0 tot +22,2 op de muurlijn) en een aan de oostkant (AHN +20,5).
const dormer=([u,v],dir,w,d,z0,z1,z2)=>{const n=[Math.cos(dir*Math.PI/180),Math.sin(dir*Math.PI/180)],t=[-n[1],n[0]];
  const P=(s,e)=>[u+t[0]*s+n[0]*e,v+t[1]*s+n[1]*e];const box=[P(-w/2,-d/2),P(w/2,-d/2),P(w/2,d/2),P(-w/2,d/2)];
  return hull([...at(box,z0),...at(box,z1),[...P(0,-d/2),z2],[...P(0,d/2),z2]])};
const dormers=union([dormer([11.4,4.6],90,1.2,1.6,26,28.9,29.4),dormer([11.4,-5.2],-90,1.2,1.6,26,28.9,29.4),
  ...[[4.0,0],[-5.5,180]].flatMap(([u,dir])=>[dormer([u,12.3],dir,1.2,1.6,26,28.9,29.4),dormer([u,-13.3],dir,1.2,1.6,26,28.9,29.4)]),
  ...[[-30.0,21.2,21.8],[-34.4,21.6,22.2],[-38.7,21.2,21.8]].map(([u,z1,z2])=>dormer([u,-22.39+(u+43.14)*.0405-1.0],92.3,2.0,2.0,16.5,z1,z2)),
  dormer([-40.0,-33.37+1.0],-87.7,1.8,2.0,16.5,20.0,20.5)]);

// Vensters, deuren, galmgaten en roosvensters als blinde nissen: het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant
// evenveel verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt. Maten van de
// foto's, geschaald op de gevelbreedte (BAG) en de nokhoogte (AHN).
const roundTop=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=8;k++){const a=k*Math.PI/8;p.push([r*Math.cos(a),z1-r+r*Math.sin(a)])}return p};
const square=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const disc=(r,zc)=>Array.from({length:16},(_,k)=>{const a=k*Math.PI/8;return [r*Math.cos(a),zc+r*Math.sin(a)]});
const niche=([u,v],deg,prof,depth=.35,front=.1)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Voorgevel (maaiveld +12,25): groot rondboogvenster 4,7 m breed van +18,45 tot +24,75, portaal met timpaan 3,0 m breed tot +17,85,
// twee zijdeuren van 1,5 m op 5,3 m uit het midden, een smal venster in de top.
const GS=12.25;
cuts.push(niche([US,VO],180,roundTop(4.7,GS+6.2,GS+12.5),.4),niche([US,VO],180,roundTop(3.0,GS-.1,GS+5.6),.45));
for(const s of [-1,1])cuts.push(niche([US,VO+s*5.3],180,square(1.5,GS-.1,GS+2.8)));
cuts.push(niche([US,VO],180,square(.7,GS+15.9,GS+17.6),.3));
// West- en oostgevel van het dwarsschip: roosvenster van 4,6 m met het hart op +22,4.
cuts.push(niche([UO,VW],90,disc(2.3,22.4),.4),niche([UO,VE],-90,disc(2.3,22.4),.4));
// Okselmuren van de kern: hoge rondboogvensters in de westmuren en de oostmuur boven het platte blok, drie oculi van 1,1 m in de
// oostmuur boven het aanbouwblok bij de toren (foto), een rondboogvenster in de westmuur van de voorarm.
cuts.push(niche([10.3,VO+CH],90,roundTop(1.6,17.0,21.0)),niche([-12.04,VO+CH],90,roundTop(1.6,16.0,21.0)),niche([10.3,VO-CH],-90,roundTop(1.6,18.0,21.3)));
for(const u of [-13.5,-12.0,-10.5])cuts.push(niche([u,VO-CH],-90,disc(.55,19.0),.3));
cuts.push(niche([-22.8,VO+HW],90,roundTop(1.4,15.5,20.5)));
// Apsis: acht kleine rondboogvensters onder de goot, één per zijde.
for(let k=0;k<8;k++){const a=-Math.PI/2+(k+.5)*Math.PI/8,r=AR*Math.cos(Math.PI/16);cuts.push(niche([UN+r*Math.cos(a),VO+r*Math.sin(a)],a*180/Math.PI,roundTop(.7,18.6,20.2),.3))}
// Toren: drie rondboogvormige galmgaten van 0,85 m (+23,9 tot +26,2) in elke zijde.
for(const [p,deg] of [[[TC[0]-TH,TC[1]],180],[[TC[0]+TH,TC[1]],0],[[TC[0],TC[1]+TH],90],[[TC[0],TC[1]-TH],-90]]){
  const a=deg*Math.PI/180,t=[-Math.sin(a),Math.cos(a)];
  for(const o of [-1.2,0,1.2])cuts.push(niche([p[0]+t[0]*o,p[1]+t[1]*o],deg,roundTop(.85,23.9,26.2)));
}
// Aanbouwen naast de apsis: drie vensters in de noordgevel, in de oostelijke de dubbele garagedeur (foto).
for(const vc of [10.8,-11.58])for(const o of [-1.3,0,1.3])cuts.push(niche([20.75,vc+o],0,roundTop(.75,13.4,15.6)));
cuts.push(niche([20.75,-11.58],0,square(3.2,10.5,13.0),.35));
// Plat blok: drie bogen aan de oostkant (foto).
for(const u of [-16.5,-15.0,-13.5])cuts.push(niche([u,-23.96],-90,roundTop(1.1,11.8,14.6)));
// Pastorie: straatgevel met vier vensters op de begane grond en de verdieping, twee op zolder en een in de top, voordeur;
// westgevel met vensters op twee verdiepingen.
const pf=[[-43.14,-22.39],[-42.55,-33.46]],pt=unit([pf[1][0]-pf[0][0],pf[1][1]-pf[0][1]]),pdeg=Math.atan2(-pt[0],pt[1])*180/Math.PI;
const onFront=(f)=>[pf[0][0]+(pf[1][0]-pf[0][0])*f,pf[0][1]+(pf[1][1]-pf[0][1])*f];
for(const f of [.14,.3,.7,.86])cuts.push(niche(onFront(f),pdeg,square(.95,12.6,14.3),.3),niche(onFront(f),pdeg,square(.95,15.3,17.0),.3));
for(const f of [.38,.62])cuts.push(niche(onFront(f),pdeg,square(.9,18.5,19.9),.3));
cuts.push(niche(onFront(.5),pdeg,square(.7,21.2,22.3),.3),niche(onFront(.5),pdeg,roundTop(1.1,11.85,14.4),.35));
for(const u of [-40.5,-37.5,-31.0,-28.0]){const v=-22.39+(u+43.14)*(.75/18.54);cuts.push(niche([u,v],92.3,square(.95,12.6,14.3),.3),niche([u,v],92.3,square(.95,15.3,17.0),.3))}

const solid=union([core,armNS,armWE,...gables,...piers,...finials,apse,annexes,swBlock,tower,leanTo,flat,pastorie,dormers])
  .subtract(union(cuts)).translate([-UO,-VO,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,9 m buiten de gevels (gebouwstelsel, omgerekend naar het model): voor de apsis en de twee aanbouwen aan de
// noordkant, voor de west- en oostgevel en de okselmuren, voor de voorgevel, langs het platte blok en voor de pastorie.
const gp=[[23.0,VO],[21.6,11.0],[21.6,-11.6],[UO,17.8],[10.0,14.3],[-12.0,14.3],[-26.3,VO],[-26.2,6.0],[UO,-18.4],[12.0,-18.2],[-15.0,-24.8],[-44.0,-28.0]]
  .map(([u,v])=>[+(u-UO).toFixed(2),+(v-VO).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Johannes de Doperkerk Wageningen',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0289100000002618'],
  description:'Sint-Johannes de Doperkerk (Bergstraatkerk) aan de Bergstraat in Wageningen: rooms-katholieke centraalbouw van 1925 (H.J. van der Heijden), na 1945 herbouwd zonder de hoge toren; vierkante kern onder een steile piramide, vier kruisarmen met puntgevels en tandlijsten, de verlengde voorarm met rondboogvenster en portaal, halfronde apsis met kegeldak, lage aanbouwen, de lage toren met borstwering en tentspits, en de pastorie met zadeldak; vensters, deuren en roosvensters als blinde nissen; oorsprong midden onder de piramide, x-as van de voorgevel naar de apsis (100,95 graden in RD), +y naar het westen.',
  realWorld:{groundNapM:G0,baseNapM:B,frontGroundNapM:GS,pyramidApexNapM:APEX,armRidgeNapM:RIDGE,eavesNapM:+(RIDGE-K*HW).toFixed(2),roofSlope:K,coreSideM:2*CH,armWidthM:2*HW,lengthM:+(UN+AR-US).toFixed(2),widthM:+(VW-VE).toFixed(2),apseRidgeNapM:AT,towerParapetNapM:29.8,towerSpireNapM:35.5,pastorieRidgeNapM:24.8,built:1925,rebuilt:1950,architect:'H.J. van der Heijden; herbouw Jan van Dongen jr.'},
  sources:['https://nl.wikipedia.org/wiki/Sint-Johannes_de_Doperkerk_(Wageningen)','https://reliwiki.nl/index.php/Wageningen,_Bergstraat_17_-_Johannes_de_Doper','https://www.wikidata.org/wiki/Q52160789','https://commons.wikimedia.org/wiki/Category:Katholieke_kerk,_Wageningen','https://commons.wikimedia.org/wiki/File:Westgevel_van_de_kerk_-_Wageningen_-_20400169_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Oostgevel_van_de_kerk,_met_auto%27s_ervoor_-_Wageningen_-_20400172_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_kerk_noordoostzijde,_met_huizen_en_parkeerplaats_-_Wageningen_-_20400171_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Gedeelte_van_de_zuidgevel_van_de_kerk_(kerktoren)_-_Wageningen_-_20400173_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Zuidertransept_-_Wageningen_-_20400175_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Zuidgevel_van_de_kerk_-_Wageningen_-_20400174_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Voorgevel_van_de_pastorie_-_Wageningen_-_20400168_-_RCE.jpg','https://www.openstreetmap.org/way/297533694','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0289100000002618','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
