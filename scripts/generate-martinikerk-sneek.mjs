import {union,hull,prism,rect,writeLandmark,scale,downFaces,Manifold,CrossSection} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Grote of Martinikerk Sneek: laatgotische kerk (koor en schip 1498, westdeel herbouwd na de instorting van het westfront
// in 1681) op de terp in het centrum. Middendeel driebeukig met lage zijbeuken onder lessenaarsdaken, een korte lichtbeuk
// en één hoog schilddak van 56° over het hele middenschip; het westdeel en het oostkoor hebben volle hoogte en een
// driezijdige sluiting met hoeksteunberen. Op de nok de achtkante klokkenkoepel van 1771 (carillon), aan de noordzijde het
// classicistische noorderportaal met fronton, oost- (1652), west- en zuidportaal, de 16e-eeuwse consistoriekamer met
// trapgevel aan de zuidzijde, een traptoren tegen het koor en de aanbouwen aan de zuidoostkant (mansardpand, platte
// aanbouw en de ovale aanbouw van 2023). Eén BAG-pand 0091100000012083 (bouwjaar 1919 in de BAG is een administratieve
// waarde). Het losse houten klokhuis ten zuiden is een ander pand.
// Stelsel: u langs de nok (RD 4,7° boven oost, uit de nok in het AHN-DSM 4,8° en de 3D BAG-dakvlakken 4,4..5,0°), v 90°
// linksom; u = 0 / v = 0 op RD 173195,0 / 560584,5. z boven maaiveld NAP +2,6 m (AHN-DTM 2,5..3,0 rond de kerk).
const slug='martinikerk-sneek',B=-.5,NAP=2.6,O=[173195.0,560584.5],axis=[.996637,.081939];
const nap=z=>z-NAP,deg=Math.PI/180;
const roofed=(poly,planes,z0=B,z1=60)=>{let s=prism(poly,z0,z1);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak boven een gevel met uitwendige normaal n op afstand d (n·p = d), goot op hoogte E, helling s: z = E + s (d - n·p).
const face=([nx,ny],d,E,s)=>[-s*nx,-s*ny,E+s*d];
const norm=([x,y])=>{const l=Math.hypot(x,y);return [x/l,y/l]};
// Gevels van een convexe veelhoek (linksom): per zijde de uitwendige normaal en d.
const edges=poly=>poly.map((p,i)=>{const q=poly[(i+1)%poly.length],n=norm([q[1]-p[1],p[0]-q[0]]);return {p,q,n,d:n[0]*p[0]+n[1]*p[1]}});
// Convexe veelhoek evenwijdig naar buiten verschoven.
const offset=(poly,o)=>{const E=edges(poly);return E.map((e,i)=>{const f=E[(i+E.length-1)%E.length],[a1,b1]=f.n,c1=f.d+o,[a2,b2]=e.n,c2=e.d+o,det=a1*b2-a2*b1;return [(c1*b2-c2*b1)/det,(a1*c2-a2*c1)/det]})};
const ring=(poly,z)=>poly.map(([u,v])=>[u,v,z]);

// ---------- hoofdvolume: middenschip met west- en oostsluiting ----------
// Gevels uit de BAG (zonder steunberen): noordgevel v 6,6, zuidgevel v -6,8 (westdeel 6,47 / -6,88, oostkoor 6,7 / -7,6
// achter de aanbouwen). Westsluiting: westzijde u -29,2 (6,6 m) en twee schuine zijden onder ~32° met de as (BAG-zijden
// (-28,58 3,27)-(-24,18 6,06) en (-28,57 -4,08)-(-23,96 -6,75)). Oostsluiting: oostzijde u 27,7 (5,1 m; het BAG-vlak op
// u 28,8 is de achterkant van het oostportaal) en twee schuine zijden van ~46°.
const VN=6.6,VS=-6.8;
const MAIN=[[-23.7,VS],[24.0,VS],[27.7,-2.3],[27.7,2.8],[24.0,VN],[-23.4,VN],[-29.2,2.9],[-29.2,-3.7]];
// Kappen (AHN-DSM loodrecht op elke gevel, 3D BAG LoD2.2): goot NAP +19,85 m rondom; langszijden 56° (1,48 per m, 3D BAG
// 55,9..56,8°), nok NAP +29,77 (DSM 29,6..30,0, 3D BAG 29,8..30,5); westsluiting 60° (DSM 1,6..1,9 per m, 3D BAG 58,6..60,4°);
// schuine oostzijden 55° (1,42, 3D BAG 54,9..56,5°); oostzijde 52° (1,3: het DSM ligt daar 1 m lager dan een vlak van 55°).
const E=nap(19.85),SL=1.48;
const slopeOf=({n:[nx,ny]})=>Math.abs(ny)>.999?SL:nx<0?1.75:nx>.99?1.3:1.42;
const ME=edges(MAIN),mainPlanes=ME.map(e=>face(e.n,e.d,E,slopeOf(e)));
const ZR=E+SL*(VN-VS)/2,VR=(VN+VS)/2;
const walls=prism(MAIN,B,E-.9);
// Kroonlijst (foto's: brede gele lijst rondom): kraag van 45° tot 0,4 m buiten de gevel.
const cornice=hull([...ring(MAIN,E-1.0),...ring(offset(MAIN,.4),E-.6),...ring(offset(MAIN,.4),E-.35)]);
const roof=roofed(offset(MAIN,.4),mainPlanes,E-.6);

// ---------- zijbeuken ----------
// Middendeel u -17,8..9,3 (BAG; DSM: lessenaarsdaken tussen die u-waarden); buitenmuren v ±13,2 (BAG 13,0..13,4).
// Lessenaarsdak 37° (DSM 0,75 per m: NAP 16,8 op v ±8, 3D BAG 36,4..37,6°): goot NAP 12,9 op de buitenmuur, aansluiting
// op de lichtbeuk op NAP 17,85, zodat er 2 m lichtbeukmuur tot de hoofdgoot overblijft (foto's van het zuiden).
const AU0=-17.8,AU1=9.3,AV=13.2,aisleZ=v=>nap(16.8-.75*(Math.abs(v)-8));
const aisleN=roofed(rect(AU0,VN-.2,AU1,AV),[[0,-.75,nap(16.8+.75*8)]]);
const aisleS=roofed(rect(AU0,-AV,AU1,VS+.2),[[0,.75,nap(16.8+.75*8)]]);
// Bakgoot langs de buitenmuren: kraag van 45°, 0,3 m uit de gevel.
const aisleGutters=[1,-1].map(s=>{const pts=[];for(const u of [AU0,AU1])for(const [dv,z] of [[-.4,aisleZ(AV)-.75],[.3,aisleZ(AV)-.1],[.3,aisleZ(AV)+.15],[-.4,aisleZ(AV)+.15]])pts.push([u,s*(AV+dv),z]);return hull(pts)});

// ---------- noorderportaal ----------
// Classicistisch portaal (foto's, BAG u -9,3..0,1, v 13,2..18,95): gevel met reuzenpilasters en hoofdgestel tot NAP 13,0,
// fronton en kap met nok noord-zuid op NAP 15,5 (DSM) en helling 27° (DSM 0,5 per m), doorlopend tot in het zijbeukdak.
const PU0=-9.3,PU1=.1,PUC=(PU0+PU1)/2,PV=18.95,PE=nap(13.0),PR=nap(15.5),PS=.5;
const porchN=roofed(rect(PU0,AV-.5,PU1,PV),[[PS,0,PR-PS*PUC],[-PS,0,PR+PS*PUC]]);
const porchNbody=prism(rect(PU0,AV-.5,PU1,PV),B,PE);
// Hoofdgestel en frontonlijst 0,25 m voor de gevel op een kraag.
const entab=hull([[PU0-.15,PV-.2,PE-1.0],[PU1+.15,PV-.2,PE-1.0],[PU0-.15,PV+.25,PE-.55],[PU1+.15,PV+.25,PE-.55],[PU0-.15,PV+.25,PE],[PU1+.15,PV+.25,PE],[PU0-.15,PV-.2,PE],[PU1+.15,PV-.2,PE]]);
const pediment=hull([[PU0-.15,PV-.2,PE-.05],[PU1+.15,PV-.2,PE-.05],[PU0-.15,PV+.25,PE-.05],[PU1+.15,PV+.25,PE-.05],[PUC,PV-.2,PR+.1],[PUC,PV+.25,PR+.1]]);
// Twee paar pilasters (0,8 m breed, 0,25 m voor de gevel) op een plint van NAP 4,5.
const pilasters=[-8.75,-7.35,-1.85,-.45].map(u=>prism(rect(u-.4,PV-.1,u+.4,PV+.25),B,PE-.95));
const plinth=prism(rect(PU0-.1,PV-.1,PU1+.1,PV+.35),B,nap(4.6));

// ---------- west-, oost- en zuidportaal ----------
// Westportaal (foto's van het westen): ingangspartij met fronton voor de westzijde, 3,6 m breed, 0,8 m diep, gevel tot
// 5,5 m, fronton tot 7,0 m boven maaiveld (geschat).
const WPV=-.4,porchW=union([prism(rect(-30.0,WPV-1.8,-29.0,WPV+1.8),B,5.5),hull([[-30.05,WPV-1.85,5.4],[-30.05,WPV+1.85,5.4],[-29.0,WPV-1.85,5.4],[-29.0,WPV+1.85,5.4],[-30.05,WPV,7.0],[-29.0,WPV,7.0]])]);
// Oostportaal (poort van 1652, BAG u 27,7..31,4, v -1,55..2,79): muren tot NAP 8,3, schilddak met nok langs de as tot
// NAP 10,2 (DSM 9..10), fronton aan de oostkant onder het schild (foto van het oosten).
const EPV0=-1.55,EPV1=2.79,EPC=(EPV0+EPV1)/2,EPE=nap(8.3),EPR=nap(10.2);
const porchE=union([prism(rect(27.4,EPV0,31.4,EPV1),B,EPE),hull([...ring(rect(27.4,EPV0-.15,31.55,EPV1+.15),EPE-.15),...ring(rect(27.4,EPV0-.15,31.55,EPV1+.15),EPE),[27.4,EPC,EPR],[30.0,EPC,EPR]])]);
// Zuidportaal (houten ingang, BAG u -6,0..-2,9; DSM NAP 7,5 tot 1,5 m voor de muur): zadeldakje met nok noord-zuid.
const porchS=union([prism(rect(-6.0,-15.6,-2.9,-AV+.3),B,nap(6.4)),hull([[-6.1,-15.7,nap(6.3)],[-2.8,-15.7,nap(6.3)],[-6.1,-AV+.3,nap(6.3)],[-2.8,-AV+.3,nap(6.3)],[-4.45,-15.7,nap(8.0)],[-4.45,-AV+.3,nap(8.0)]])]);

// ---------- consistoriekamer (sacristie, 16e eeuw) ----------
// BAG u 1,6..9,4, v -21,0..-13,2; kap met nok noord-zuid op NAP 15,6 (DSM 15..16) en 56° (goot NAP 9,8, DSM 10..11);
// trapgevel aan de zuidkant (foto's van het zuiden) met vier treden van 1,45 m en een topstuk.
const CU0=1.6,CU1=9.4,CUC=(CU0+CU1)/2,CV0=-21.0,CR=nap(15.6),CE=nap(9.8),CS=(CR-CE)/((CU1-CU0)/2);
const consist=roofed(rect(CU0,CV0,CU1,-AV+.3),[[CS,0,CR-CS*CUC],[-CS,0,CR+CS*CUC]]);
const steps=[];for(let k=0;k<4;k++){const zb=CE+k*1.45,w=(CR-zb)/CS;steps.push(prism(rect(CUC-w,CV0-.1,CUC+w,CV0+.5),B,zb+1.45+.35))}
steps.push(prism(rect(CUC-.5,CV0-.1,CUC+.5,CV0+.5),B,CR+1.2));

// ---------- aanbouwen aan de zuidoostkant ----------
// Platte aanbouw tegen het koor (DSM NAP 6,1, zonnepanelen op de luchtfoto), u 9,3..19,8, v -13,2..-6,8.
const flatS=prism(rect(AU1-.1,-13.2,19.8,VS+.2),B,nap(6.2));
// Lage aanbouw naast de consistoriekamer (DSM NAP 7,2), u 9,3..13,0, v -20,9..-13,2.
const flatC=prism(rect(CU1-.1,-20.9,13.0,-13.2),B,nap(7.25));
// Mansardpand voor het koor (foto's van het zuidoosten en oosten; DSM goot ~NAP 9, nok NAP 11,2 op u 23): u 20,0..26,0,
// v -13,4..-6,7, muren tot NAP 7,4, steil ondervlak tot NAP 9,9, nok NAP 11,2.
const mansard=hull([-13.4,-6.7].flatMap(v=>[[20.0,v,B],[26.0,v,B],[20.0,v,nap(7.4)],[26.0,v,nap(7.4)],[20.9,v,nap(9.9)],[25.1,v,nap(9.9)],[23.0,v,nap(11.2)]]));
// Ovale aanbouw van 2023 (nieuwer dan het AHN; vorm uit de luchtfoto en de BAG-boog, hoogte uit foto's: glazen
// onderbouw ~3,5 m en een groene band ~3,7 m): ellips om u 18,0 / v -18,4 met halve assen 6,8 en 4,9 m, plat dak op
// 7,3 m boven maaiveld.
const ell=(cu,cv,a,b,n=48)=>Array.from({length:n},(_,k)=>[cu+a*Math.cos(2*Math.PI*k/n),cv+b*Math.sin(2*Math.PI*k/n)]);
const oval=union([prism(ell(18.0,-18.4,6.6,4.7),B,3.4),hull([...ring(ell(18.0,-18.4,6.6,4.7),3.4),...ring(ell(18.0,-18.4,6.8,4.9),3.6),...ring(ell(18.0,-18.4,6.8,4.9),7.3)])]);

// ---------- traptoren en klokkenkoepel ----------
// Traptoren in de hoek van de noorderzijbeuk en het koor (luchtfoto: rond, ~2,5 m; DSM NAP 23,2): achtkant met
// apothema 1,25 m tot NAP 22,0 en een achtkant dakje tot NAP 23,3.
const oct=(c,ap,z,ph=22.5)=>{const r=ap/Math.cos(22.5*deg);return Array.from({length:8},(_,k)=>[c[0]+r*Math.cos((ph+45*k)*deg),c[1]+r*Math.sin((ph+45*k)*deg),z])};
const TC=[10.0,7.6];
const stair=union([hull([...oct(TC,1.25,B),...oct(TC,1.25,nap(22.0))]),hull([...oct(TC,1.25,nap(21.95)),[TC[0],TC[1],nap(23.3)]])]);
// Klokkenkoepel van 1771 (foto's; DSM: hart u 10,0 / v 0,1, breedte 3,6..4,0 m tussen NAP 32 en 36, kap vanaf ~NAP 37,3,
// top 39,5, bekroning tot ~41): achtkante leien onderbouw (apothema 1,8) vanaf het dak tot NAP 34,0; lijst met
// balustrade (apothema 2,05) op een kraag; open klokkenverdieping (apothema 1,85) als achtkant met blinde galmgaten tot
// NAP 37,0; kroonlijst op een kraag; klokvormige achtkante kap tot NAP 39,6 en een bekroning van 0,9 m tot NAP 41,0.
const KC=[10.0,.1];
const kShaft=hull([...oct(KC,1.8,nap(26.5)),...oct(KC,1.8,nap(34.0))]);
const kLedge=hull([...oct(KC,1.8,nap(33.75)),...oct(KC,2.05,nap(34.0)),...oct(KC,2.05,nap(34.8))]);
const kBelfry=hull([...oct(KC,1.85,nap(34.75)),...oct(KC,1.85,nap(37.05))]);
const kCornice=hull([...oct(KC,1.85,nap(36.85)),...oct(KC,2.1,nap(37.1)),...oct(KC,2.1,nap(37.4))]);
const bell=[[2.1,37.4],[1.95,37.75],[1.6,38.4],[1.1,39.0],[.6,39.4],[.3,39.6]];
const kCap=hull(bell.flatMap(([a,z])=>oct(KC,a,nap(z))));
const kCrown=union([hull([...oct(KC,.45,nap(39.4)),...oct(KC,.45,nap(40.3))]),hull([...oct(KC,.45,nap(40.25)),[KC[0],KC[1],nap(41.0)]])]);

// ---------- steunberen ----------
// Hoeksteunberen op de sluitingen (BAG-uitsprongen 0,6..1,7 m, foto's: tot net onder de kroonlijst met een schuine
// afdekking), steunberen langs het koor (BAG u 14,5 en 20,5, 2 m diep) en langs de zijbeuken (BAG u -17,2, -11,1 en 1,3,
// 1,2 m diep, tot onder de goot).
const buttress=(c,n,w,dep,z1,inset=.6)=>{const t=[-n[1],n[0]],pts=[];for(const s of [-w/2,w/2]){const b=[c[0]+t[0]*s,c[1]+t[1]*s];for(const [d,z] of [[-inset,B],[dep,B],[dep,z1-dep*1.2],[-inset,z1]])pts.push([b[0]+n[0]*d,b[1]+n[1]*d,z])}return hull(pts)};
const bis=(a,b)=>norm([a[0]+b[0],a[1]+b[1]]);
const butt=[];
for(let i=0;i<ME.length;i++){const e=ME[i],f=ME[(i+ME.length-1)%ME.length];if(Math.abs(e.n[1])>.999&&Math.abs(f.n[1])>.999)continue;butt.push(buttress(e.p,bis(e.n,f.n),1.0,1.1,E-1.6))}
for(const u of [14.5,20.5])for(const s of [1,-1])butt.push(buttress([u,s>0?VN:VS],[0,s],1.1,1.9,E-2.2));
for(const u of [-17.2,-11.1,1.3])for(const s of [1,-1]){if(s<0&&u===1.3)continue;butt.push(buttress([u,s*AV],[0,s],.85,1.15,aisleZ(AV)-.6))}
butt.push(buttress([AU0,AV-.5],[-1,0],.9,.9,aisleZ(AV)-.6));
butt.push(buttress([AU0,-AV+.5],[-1,0],.9,.9,aisleZ(AV)-.6));

// ---------- dakkapellen ----------
// West- en oostschild (foto's en DSM-plateaus NAP 22,0 / 22,4 net boven de goot), twee op het zuiderdak (foto's van het
// zuiden, onder en oostelijk van de koepel) en twee op het zuiderzijbeukdak.
const dormer=(c,n,w,zf,zr,back,len=3)=>{const t=[-n[1],n[0]],pts=[];for(const d of [0,-len]){const b=[c[0]+n[0]*d,c[1]+n[1]*d];for(const s of [-w/2,w/2])pts.push([b[0]+t[0]*s,b[1]+t[1]*s,back],[b[0]+t[0]*s,b[1]+t[1]*s,zf]);pts.push([b[0],b[1],zr])}return hull(pts)};
const dormers=[dormer([-28.6,-.4],[-1,0],1.7,nap(21.9),nap(22.7),E-.5,2.6),dormer([27.0,.25],[1,0],1.8,nap(22.0),nap(22.8),E-.5,2.6),
  ...[11.6,18.0].map(u=>dormer([u,-4.6],[0,-1],1.2,nap(24.4),nap(25.1),nap(22.5),2.6)),
  ...[-9.0,-2.0].map(u=>dormer([u,-10.6],[0,-1],1.2,nap(15.9),nap(16.5),nap(14.0),2.2))];

let solid=union([walls,cornice,roof,aisleN,aisleS,...aisleGutters,porchN,porchNbody,entab,pediment,...pilasters,plinth,porchW,porchE,porchS,consist,...steps,flatS,flatC,mansard,oval,stair,kShaft,kLedge,kBelfry,kCornice,kCap,kCrown,...butt,...dormers]);

// ---------- blinde nissen ----------
// Rondboogvensters als nissen van 0,3 m met een spitse top van 50°: twee hoge vensters per zijde van de sluitingen en in
// de volle-hoogtegevels van west- en oostdeel, één venster per travee in de zijbeuken, deur in het noorderportaal,
// galmgaten in de klokkenverdieping.
const niche=(c,n,w,z0,z1,depth=.3)=>{const t=[-n[1],n[0]],r=w/2,pts=[];for(const [a,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])for(const d of [-depth,.3])pts.push([c[0]+t[0]*a+n[0]*d,c[1]+t[1]*a+n[1]*d,z]);return hull(pts)};
const mid=e=>[(e.p[0]+e.q[0])/2,(e.p[1]+e.q[1])/2];
const cuts=[];
for(const e of ME){const L=Math.hypot(e.q[0]-e.p[0],e.q[1]-e.p[1]);if(L>12)continue;const m=mid(e);
  if(e.n[0]<-.99){cuts.push(niche(m,e.n,2.0,8.0,15.2));continue}   // westzijde: venster boven het portaal
  if(e.n[0]>.99){cuts.push(niche(m,e.n,1.8,8.5,14.4));continue}    // oostzijde: venster boven het oostportaal
  cuts.push(niche(m,e.n,2.4,3.0,15.0))}
for(const s of [1,-1]){const v=s>0?VN:VS,n=[0,s];cuts.push(niche([-20.6,v],n,2.4,3.0,15.0));
  for(const u of [11.9,17.5])cuts.push(niche([u,v],n,2.2,s>0?3.0:4.4,15.0))}
for(const u of [-14.15,5.3])cuts.push(niche([u,AV],[0,1],2.0,1.6,8.4));
for(const u of [-14.0,-8.3,-1.0])cuts.push(niche([u,-AV],[0,-1],2.0,1.6,8.4));
cuts.push(niche([PUC,PV+.25],[0,1],1.9,.0,5.6,.35));
cuts.push(niche([-30.0,WPV],[-1,0],1.4,0,3.4,.3),niche([31.4,EPC],[1,0],1.8,0,3.8,.35),niche([-4.45,-15.6],[0,-1],1.3,0,3.0,.3));
// Consistoriekamer: twee vensters in de trapgevel, oost- en westvensters.
cuts.push(niche([CUC-1.6,CV0-.1],[0,-1],1.0,2.2,4.6),niche([CUC+1.6,CV0-.1],[0,-1],1.0,2.2,4.6),niche([CUC,CV0-.1],[0,-1],1.0,5.6,7.6));
for(const v of [-15.4,-18.6])cuts.push(niche([CU0,v],[-1,0],1.0,2.4,5.0));
// Galmgaten: op elke zijde van de klokkenverdieping.
for(let k=0;k<8;k++){const a=(45*k)*deg,n=[Math.cos(a),Math.sin(a)];cuts.push(niche([KC[0]+n[0]*1.85,KC[1]+n[1]*1.85],n,.9,nap(35.0),nap(36.75),.3))}
solid=solid.subtract(union(cuts));

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.3)));
// Maaiveldpunten 0,7 m buiten de gevels: langs beide zijbeuken, het noorderportaal, de west- en oostsluiting, de
// consistoriekamer en de ovale aanbouw.
const gp=[[-14,13.9],[4.5,13.9],[-4.6,19.7],[-25,7.3],[-30.7,1.6],[-25,-7.5],[-14,-13.9],[-1,-13.9],[5.5,-21.7],[18,-24.0],[29.4,4.0],[32.1,.6],[17,7.4]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Martinikerk Sneek',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0091100000012083'],description:'Grote of Martinikerk op de terp: laatgotisch middenschip met lage zijbeuken onder lessenaarsdaken en één hoog schilddak van 56° met driezijdige west- en oostsluiting, hoeksteunberen, achtkante klokkenkoepel van 1771 op de nok, noorderportaal met fronton, west-, oost- en zuidportaal, consistoriekamer met trapgevel, traptoren, mansardpand, platte aanbouwen en de ovale aanbouw van 2023; oorsprong op de nok, X-as oost langs de nok (4,7° boven oost).',realWorld:{groundNapM:NAP,ridgeNapM:+(ZR+NAP).toFixed(2),mainEaveNapM:19.85,mainRoofPitchDeg:56,aisleEaveNapM:12.9,aislePitchDeg:37,belfryCapTopNapM:39.6,belfryFinialNapM:41.0,lengthM:[-29.2,31.4],widthM:2*AV,built:1498,belfry:1771},sources:['https://nl.wikipedia.org/wiki/Martinikerk_(Sneek)','https://commons.wikimedia.org/wiki/Category:Martinikerk_(Sneek)','https://www.openstreetmap.org/way/285830618','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0091100000012083','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
