import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Suitbertuskerk, Pastoor van Sonsbeeckstraat 22 in Stokkum (gemeente Montferland); gemeentelijk monument, sinds circa
// 2024 sociaal-cultureel centrum. Neogotische kruiskerk van 1914-1915 (J. van Gils en J. van Dongen): een breed schip onder
// een steil zadeldak met een uitgezwenkte (geknikte) dakvoet en een spitsgevel naar de straat, een dwarsschip met wolfseinden
// en dezelfde knik aan de goten, een koor met driezijdige sluiting onder een schilddak, op de kruising een dakruiter (vierkante
// voet met uurwerken, open achtkante lantaarn met wimpergen, achtkante naald met peer). Voor de gevel een laag portaal onder
// een lessenaarsdak en op de westhoek een achtkant traptorentje; in de hoek van schip en oostelijke kruisarm een tweede, smal
// achtkant torentje. Ten noordwesten de sacristie onder een dwars zadeldak, ten westen van de westelijke kruisarm een aanbouw
// onder een lessenaarsdak, ten oosten van het koor een kleine aanbouw onder de doorgezette dakvoet, en tegen de westgevel van
// het schip een schoorsteen. Alles is één BAG-pand (1955100000022476).
// Gebouwstelsel: u langs de as van gevel naar koor (98,65 graden in RD: zijgevels en portaalfront in de BAG 98,65, nok in AHN
// en 3D BAG evenwijdig), u = 0 op het portaalfront (RD 212554,0 / 432632,8 ligt op u = 0, v = 0); y 90 graden linksom (naar
// het westen), y = v + 0,15 zodat y = 0 op de nok ligt. De oorsprong ligt op de kruising (u = 16, y = 0).
// Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt rondom op +18,5 tot +19,0; de modelnul ligt op +18,7.
const slug='sint-suitbertuskerk-stokkum',G0=18.7,B=G0-.3,UO=16,VC=-.15;
const F0=[212554.0,432632.8],A=98.65*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(F0[0]+UO*ax[0]+VC*nx[0]).toFixed(2),+(F0[1]+UO*ax[1]+VC*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b y + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Geknikte dakvoet: het dak is het hoogste van een steil en een flauw vlak per zijde (een holle knik), dus de vereniging van twee
// afgesneden lichamen; `extra` (wolfseinden) snijdt beide.
const flared=(s,steep,shallow,extra=[])=>union([trim(s,[...steep,...extra]),trim(s,[...shallow,...extra])]);
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
// Veelhoek (tegen de klok in) met per zijde i (P[i] -> P[i+1]) een eigen verschuiving naar buiten.
const offset=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t}});
  return L.map((l,i)=>{const k=L[(i+L.length-1)%L.length],den=k.t[0]*l.t[1]-k.t[1]*l.t[0];
    const s=((l.p[0]-k.p[0])*l.t[1]-(l.p[1]-k.p[1])*l.t[0])/den;return [k.p[0]+k.t[0]*s,k.p[1]+k.t[1]*s]})};
const oct=([cu,cv],r,z,ph=Math.PI/8)=>Array.from({length:8},(_,k)=>{const a=ph+k*Math.PI/4,f=r/Math.cos(Math.PI/8);return [cu+f*Math.cos(a),cv+f*Math.sin(a),z]});
// Overstek: wig met een onderkant van 45 graden van de muur (zA) naar de rand, daarboven tot ver boven het dak; daarna met de
// dakvlakken afgesneden (bij een geknikte dakvoet alleen met het flauwe vlak, het steile ligt daar onder de muur).
const eave=(P,d,zA,ov)=>hull([...at(P,zA),...at(offset(P,d.map(x=>x*ov)),zA+ov),...at(offset(P,d.map(x=>x*ov)),45)]);

// Schip (BAG): zijgevels op y = -7,06 en 7,12 (14,2 m breed), van de voorgevel op u = 4,16 tot de kruising. Dak (AHN-dwarsprofiel
// over u = 5 tot 10, 3D BAG): nok op +32,95, steil vlak met helling 1,62 (58 graden; 3D BAG 1,56-1,58) tot de knik 4,9 m uit de
// nok op +25,0, daaronder een flauw vlak met helling 0,6 (31 graden; AHN 0,6-0,85) tot de muur (+23,7) en een overstek van 0,55 m
// (AHN: rand +23,3 op y = -7,5 tot -8,0).
const W=7.1,UF=4.16,R=32.95,K1=1.62,DK=4.9,K2=.6,ZK=R-K1*DK;
const naveSteep=[[0,K1,R],[0,-K1,R]],naveFlat=[[0,K2,ZK+K2*DK],[0,-K2,ZK+K2*DK]];
const navePoly=rect(UF,-W,UO,W);
const nave=flared(prism(navePoly,B,45),naveSteep,naveFlat);
const naveEaves=[-1,1].map(s=>trim(eave(rect(UF,s<0?-W:W-.01,10.75,s<0?-W+.01:W),s<0?[1,0,0,0]:[0,0,1,0],22.5,.55),naveFlat));

// Dwarsschip (BAG): u = 10,75 tot 20,62, y = -8,95 tot 8,95. Nok op +32,9 op u = 16 (AHN 16,0-16,2; 3D BAG 16,1), steil vlak
// 1,6 (AHN-noordhelling 1,55, 3D BAG 1,59) tot de knik 4,25 m uit de nok op +26,1, flauw vlak 0,75 (AHN aan de zuidgoot) tot de
// muren (zuid +25,35, noord +25,6), aan de zuidzijde buiten schip met een overstek van 0,5 m (aan de noordzijde liggen koor,
// sacristie en aanbouw tegen de goot). Wolfseinden aan beide kopgevels: de gevel tot +29,7 en een schild
// met helling 0,95 (44 graden; 3D BAG 0,93-0,95, gevel +29,6-29,8) tot de nok.
const TU0=10.75,TU1=20.62,TW=8.95,TR=32.9,TK1=1.6,TDK=4.25,TK2=.75,TZK=TR-TK1*TDK,ZH=29.7,KH=.95;
const trSteep=[[-TK1,0,TR+TK1*UO],[TK1,0,TR-TK1*UO]],trFlat=[[-TK2,0,TZK+TK2*TDK+TK2*UO],[TK2,0,TZK+TK2*TDK-TK2*UO]];
const hips=[[0,KH,ZH+KH*TW],[0,-KH,ZH+KH*TW]];
const transept=flared(prism(rect(TU0,-TW,TU1,TW),B,45),trSteep,trFlat,hips);
const trEaves=[[TU0,-TW,-W,0],[TU0,W,TW,0]].map(([u,y0,y1,north])=>
  trim(eave(north?rect(u-.01,y0,u,y1):rect(u,y0,u+.01,y1),north?[0,1,0,0]:[0,0,0,1],north?24.6:24.2,.5),[...trFlat,...hips]));

// Koor (BAG): y = -4,45 tot 4,45, driezijdige sluiting (regelmatige achthoek: de schuine zijden onder 45 graden vanaf u = 26,5,
// kopgevel op u = 29,11). Zadeldak met de nok op +31,75 (AHN 31,7-31,8, lager dan de kruising) en helling 1,55 (3D BAG 1,54)
// tot de goot op +24,85; de sluiting onder drie schilden met dezelfde helling; overstek 0,4 m.
const CW=4.45,CA=26.5,CE=CA+CW*(1-Math.tan(Math.PI/8)),CH=CW*Math.tan(Math.PI/8),CR=31.75,CK=1.55,CG=CR-CK*CW;
const choirPoly=[[UO,-CW],[CA,-CW],[CE,-CH],[CE,CH],[CA,CW],[UO,CW]];
const facePlane=(p,q)=>{const t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];return [-CK*n[0],-CK*n[1],CG+CK*(n[0]*p[0]+n[1]*p[1])]};
const choirPlanes=[[0,CK,CR],[0,-CK,CR],facePlane(choirPoly[1],choirPoly[2]),facePlane(choirPoly[2],choirPoly[3]),facePlane(choirPoly[3],choirPoly[4])];
const choir=trim(prism(choirPoly,B,45),choirPlanes);
const choirEave=trim(eave([[TU1,-CW],...choirPoly.slice(1,5),[TU1,CW]],[1,1,1,1,0,0],23.5,.4),choirPlanes);

// Portaal (BAG u = -0,06 tot 4,16, y = -3,81 tot 3,57): lessenaarsdak tegen de voorgevel, helling 0,65 (33 graden; 3D BAG 0,65,
// AHN +21,4 aan de voorkant, +23,5 bij de gevel), goot op +21,2 met een overstek van 0,3 m.
const porchRoof=[[.65,0,21.25]];
const porch=union([trim(prism(rect(-.06,-3.81,UF+.2,3.57),B,40),porchRoof),
  trim(eave(rect(-.06,-3.81,UF+.2,3.57),[0,0,0,1],20.45,.3),porchRoof)]);

// Traptorentje op de westhoek van de voorgevel (BAG: halve achthoek voor de gevel, 2,25 m over de vlakken, hart u = 3,55,
// y = 5,7): muur tot +21,6, achtkante spits tot +24,3 (3D BAG tot +23,6, foto's: top onder de knik van de gevel).
const swT=[3.55,5.7],swTower=union([prism(oct(swT,1.12,0).map(([u,v])=>[u,v]),B,21.6),hull([...oct(swT,1.12,21.45),...oct(swT,1.25,21.6),[swT[0],swT[1],24.3]])]);
// Smal achtkant torentje in de hoek van schip en oostelijke kruisarm (BAG: 1,38 m over de vlakken, hart u = 10,5, y = -8,14):
// muur tot +23,9 (foto's: net boven de goot van het schip), spits tot +25,6 (AHN +25,3 naast de top).
const seT=[10.5,-8.14],seTower=union([prism(oct(seT,.69,0).map(([u,v])=>[u,v]),B,23.9),hull([...oct(seT,.69,23.8),...oct(seT,.8,23.9),[seT[0],seT[1],25.6]])]);
// Schoorsteen tegen de westgevel van het schip (AHN: u = 7,3 tot 8,3, top +26,8; foto van het zuidwesten).
const chimney=prism(rect(7.3,6.55,8.3,7.6),B,26.8);
// Steunberen op de hoeken van de voorgevel (foto's): 0,9 m breed, 0,6 m diep, tot +22,4 met een kap van 45 graden tegen de muur.
const buttress=(P,wall,z)=>hull([...at(P,B),...at(P,z),...wall.map(([u,v])=>[u,v,z+.6])]);
const buttresses=[buttress(rect(3.56,-W,UF,-W+.9),[[UF,-W],[UF,-W+.9]],22.4),buttress(rect(UF,-W-.6,UF+.9,-W),[[UF,-W],[UF+.9,-W]],22.0),
  buttress(rect(UF,W,UF+.9,W+.6),[[UF,W],[UF+.9,W]],22.0)];

// Aanbouw ten oosten van het koor (BAG u = 20,62 tot 22,77, y = -8,4 tot -5,07): de dakvoet van de kruisarm loopt door als
// lessenaarsdak met helling 0,95 (AHN +25,6 aan de kruisarm, +23,5 aan de noordkant).
const eastAnnex=trim(prism(rect(20.5,-8.4,22.77,-CW+.05),B,40),[[-.95,0,25.6+.95*TU1]]);
// Sacristie ten noordwesten (BAG u = 20,62 tot 27,3, tot y = 11,56): zadeldak dwars op de as met de nok op +26,6 op u = 23,96
// (3D BAG en AHN), helling 1,35 (3D BAG 1,39-1,40), goten op +22,1, overstek 0,3 m langs de goten.
const SU=23.96,sacRoof=[[-1.35,0,26.6+1.35*SU],[1.35,0,26.6-1.35*SU]];
const sacristy=union([trim(prism(rect(TU1,CW-.05,27.3,11.56),B,40),sacRoof),trim(eave(rect(TU1,CW-.05,27.3,11.56),[0,1,0,1],21.1,.3),sacRoof)]);
// Aanbouw ten westen van de westelijke kruisarm (BAG u = 13,34 tot 20,62, y = 8,95 tot 11,56): lessenaarsdak met helling 0,42
// van +22,2 tegen de kopgevel naar +21,1 (3D BAG).
const westAnnex=trim(prism(rect(13.34,TW-.05,TU1,11.56),B,40),[[0,-.42,22.2+.42*TW]]);

// Dakruiter op de kruising (AHN: lantaarn tot +36,8 binnen 1,1 m van het hart, hoogste cel +42,9; verhoudingen uit de foto's):
// vierkante voet van 1,5 m tot +35,0 met vier wijzerplaten van 0,9 m, een kraag van 45 graden naar de achtkante lantaarn van
// 2,2 m over de vlakken (+35,35 tot +37,4) met blinde spitsboognissen en acht wimpergen tot +38,3, de achtkante naald tot +42,25
// (bovenaan 0,9 m breed gehouden, zodat de export de naald onder de peer niet hoeft te verdikken) en een peer van 1,1 m tot +43,9
// (kruis en windvaan zijn dunner dan 0,9 m en weggelaten).
const DC=[UO,0],sq=(h,z)=>at(rect(DC[0]-h,DC[1]-h,DC[0]+h,DC[1]+h),z);
const clockDisc=(deg)=>{const a=deg*Math.PI/180,c=[Math.cos(a),Math.sin(a)],t=[-c[1],c[0]],p=[];
  for(let k=0;k<8;k++){const b=k*Math.PI/4+Math.PI/8,r=.45/Math.cos(Math.PI/8);for(const e of [.7,.9])p.push([DC[0]+c[0]*e+t[0]*r*Math.cos(b),DC[1]+c[1]*e+t[1]*r*Math.cos(b),34.45+r*Math.sin(b)])}
  return hull(p)};
const gablet=(k)=>{const a=k*Math.PI/4,c=[Math.cos(a),Math.sin(a)],t=[-c[1],c[0]],p=[],hw=1.1*Math.tan(Math.PI/8);
  for(const e of [.6,1.1]){for(const s of [-hw,hw])p.push([DC[0]+c[0]*e+t[0]*s,DC[1]+c[1]*e+t[1]*s,37.35]);p.push([DC[0]+c[0]*e,DC[1]+c[1]*e,38.3])}
  return hull(p)};
const knob=hull([...oct(DC,.45,42.2),...oct(DC,.56,42.6),...oct(DC,.45,42.95),...oct(DC,.2,43.35),[DC[0],DC[1],43.9]]);
const dakruiter=union([hull([...sq(.75,30),...sq(.75,35.0)]),hull([...sq(.75,34.95),...oct(DC,1.1,35.35)]),
  prism(oct(DC,1.1,0).map(([u,v])=>[u,v]),35.3,37.4),...Array.from({length:8},(_,k)=>gablet(k)),
  hull([...oct(DC,.85,37.3),...oct(DC,.45,42.25)]),knob,...[0,90,180,270].map(clockDisc)]);

// Vensters, deuren en nissen als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt. Maten uit de foto's,
// geschaald op de gevelhoogte en de portaalbreedte.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const square=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1-w/2],[0,z1],[-w/2,z1-w/2]];
const round=(r,zc)=>Array.from({length:8},(_,k)=>{const b=k*Math.PI/4+Math.PI/8,f=r/Math.cos(Math.PI/8);return [f*Math.cos(b),zc+f*Math.sin(b)]});
const niche=([u,v],deg,prof,depth=.35,front=.1)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Voorgevel: twee lancetvensters van 1,05 m (+24,4 tot +27,6), een oculus van 1,25 m op +28,4 en het drielicht in de top.
for(const y of [-.62,.62])cuts.push(niche([UF,y],180,pointed(1.05,24.4,27.6)));
cuts.push(niche([UF,0],180,round(.62,28.4)),niche([UF,0],180,square(1.5,29.5,31.0)));
// Portaal: drie deuren (foto: 0,8, 1,6 en 0,8 m).
for(const [y,w] of [[1.83,.8],[-.12,1.6],[-2.12,.8]])cuts.push(niche([-.06,y],180,square(w,B+.3,20.8),.4));
// Schip: twee spitsboogvensters per zijgevel onder de goot.
for(const u of [7.2,8.9])cuts.push(niche([u,-W],-90,pointed(.9,19.6,22.3)));
for(const u of [6.0,9.4])cuts.push(niche([u,W],90,pointed(.9,19.6,22.3)));
// Kopgevels van het dwarsschip: groot tweelicht (west boven het lessenaarsdak van de aanbouw).
cuts.push(niche([15.7,-TW],-90,pointed(1.8,21.5,27.2)),niche([15.7,TW],90,pointed(1.8,22.8,27.2)));
// Koor: vensters in de drie zijden van de sluiting en in de oostgevel.
cuts.push(niche([CE,0],0,pointed(.9,20.0,23.2)),niche([(CA+CE)/2,-(CW+CH)/2],-45,pointed(.9,20.0,23.2)),niche([(CA+CE)/2,(CW+CH)/2],45,pointed(.9,20.0,23.2)),
  niche([24.7,-CW],-90,pointed(.9,20.0,23.2)));
// Sacristie: twee vensters in de westgevel en twee in de noordgevel.
for(const u of [22.4,25.5])cuts.push(niche([u,11.56],90,square(.9,19.4,21.0)));
for(const y of [6.6,9.6])cuts.push(niche([27.3,y],0,square(.9,19.4,21.0)));
// Dakruiter: blinde spitsboognissen in de acht vlakken van de lantaarn.
for(let k=0;k<8;k++){const a=k*Math.PI/4;cuts.push(niche([DC[0]+1.1*Math.cos(a),DC[1]+1.1*Math.sin(a)],k*45,pointed(.5,35.6,37.1),.25))}

const solid=union([nave,...naveEaves,transept,...trEaves,choir,choirEave,porch,swTower,seTower,chimney,...buttresses,eastAnnex,sacristy,westAnnex,dakruiter])
  .subtract(union(cuts)).translate([-UO,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8 m buiten de gevels (gebouwstelsel, omgerekend naar het model): voor het portaal, langs beide zijgevels van
// het schip, voor beide kopgevels van het dwarsschip, langs de oostgevel van het koor, voor de sluiting en voor de westgevel van
// de sacristie.
const gp=[[-.9,0],[6,-W-.8],[9.5,-W-.8],[6,W+.8],[9.5,W+.8],[13,-TW-.8],[18,-TW-.8],[11.8,TW+.8],[24.7,-CW-.8],[CE+.8,0],[24,12.4],[28.1,7.5]]
  .map(([u,v])=>[+(u-UO).toFixed(2),+v.toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Suitbertuskerk Stokkum',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1955100000022476'],
  description:'Sint-Suitbertuskerk aan de Pastoor van Sonsbeeckstraat in Stokkum: neogotische kruiskerk van 1914-1915 (J. van Gils en J. van Dongen) met een breed schip onder een steil zadeldak met geknikte dakvoet en een spitsgevel naar de straat, een dwarsschip met wolfseinden, een koor met driezijdige sluiting, een dakruiter met lantaarn, wimpergen en naald op de kruising, een portaal onder een lessenaarsdak, twee achtkante torentjes, sacristie en aanbouwen en een schoorsteen; vensters en deuren als blinde nissen; oorsprong op de kruising, x-as langs de as van gevel naar koor (98,65 graden), +y naar het westen.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:R,naveEavesNapM:+(ZK-K2*(W-DK)).toFixed(2),naveRoofKinkNapM:+ZK.toFixed(2),naveRoofSlopesDeg:[58,31],transeptRidgeNapM:TR,transeptHipNapM:ZH,choirRidgeNapM:CR,choirEavesNapM:+CG.toFixed(2),dakruiterLanternTopNapM:37.4,dakruiterTopNapM:43.9,naveM:[TU0-UF,2*W],transeptM:[TU1-TU0,2*TW],lengthM:+(CE+.06).toFixed(2),built:'1914-1915'},
  sources:['https://nl.wikipedia.org/wiki/Sint-Suitbertuskerk_(Stokkum)','https://commons.wikimedia.org/wiki/File:Exterieur_OVERZICHT_ZUIDWESTGEVEL_-_Stokkum_-_20339559_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Stokkum,_RK_kerk_Sint_Suitbertus_GM1955-88_foto5_2015-05-14_16.56.jpg','https://commons.wikimedia.org/wiki/File:Stokkum_St._Suitbertus_PM19-01.jpg','https://commons.wikimedia.org/wiki/File:Montferland_stokkum_-_Pastoor_van_Sonsbeeckstraat_22_(monument).jpg','https://www.openstreetmap.org/way/275851825','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1955100000022476','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
