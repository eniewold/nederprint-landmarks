import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Rooms-katholieke Sint-Martinuskerk aan de Kerkweg 8 in Oud-Zevenaar (gemeente Zevenaar, Gelderland), rijksmonument 40435.
// De oude moederkerk van Zevenaar (eerst genoemd 1276) staat op een terp aan de bandijk. Schip, toren, noordbeuk en koor zijn
// uit de tweede helft van de vijftiende eeuw, zwaar hersteld na de brand van 1572 (de gotische spits viel op de kerk) en in de
// negentiende eeuw; in 1863 kreeg de noordzijde van het schip een basilicale vorm. De zuidbeuk is in 1909 neogotisch herbouwd
// op de fundamenten van de zestiende-eeuwse Mariakerk, met een eigen zadeldak, driezijdige sluiting en een traptorentje.
// De toren is een strakke Nederrijnse toren met ingesnoerde spits: een onderbouw van tufsteen met diagonale hoeksteunberen,
// een geleding met blinde nissen en een bakstenen klokkenverdieping met drie spitsboogopeningen per zijde.
// Gebouwstelsel: u langs de as van schip en koor (-4,4 graden in RD, de richting van de nokken in het AHN en van de BAG-
// langsgevels), van de toren (west) naar het koor (oost); v 90 graden linksom (noord). RD 202890 / 436306 ligt op u = 0, v = 0;
// de nok van het schip ligt op v = 2,22. De oorsprong ligt op u = 0 op de nok; het model staat in x = u, y = v - 2,22.
// Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt op +14,0 aan de west- en noordkant en loopt op tot +14,6 aan de oostkant
// (de bandijk ten zuidoosten stijgt daarna naar +16,4). De modelnul ligt op +14,0.
const slug='sint-martinuskerk-zevenaar',G0=14.0,B=G0-.4,U0=0,V0=2.22;
const C0=[202890,436306],A=-4.4*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
const box=(u0,v0,u1,v1,z0,z1)=>prism(rect(u0,v0,u1,v1),z0,z1);
// Veelhoek (tegen de klok in) met per zijde i (P[i] -> P[i+1]) een eigen verschuiving naar buiten.
const offset=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t}});
  return L.map((l,i)=>{const k=L[(i+L.length-1)%L.length],den=k.t[0]*l.t[1]-k.t[1]*l.t[0];
    const s=((l.p[0]-k.p[0])*l.t[1]-(l.p[1]-k.p[1])*l.t[0])/den;return [k.p[0]+k.t[0]*s,k.p[1]+k.t[1]*s]})};
// Overstek langs de goot E met een onderkant van 45 graden, afgesneden door de dakvlakken.
const eaves=(P,d,E,roofs)=>{const o=offset(P,d);return trim(hull([...at(P,E-.9),...at(o,E-.6),...at(o,E+40)]),roofs)};
const ridgeV=(K,R,vc)=>[[0,K,R-K*vc],[0,-K,R+K*vc]];   // nok langs u op v = vc
// Dakvlak per zijde van een veelhoek (tegen de klok in): goot E op de zijde, helling k naar binnen.
const edgePlanes=(P,idx,E,k)=>idx.map(i=>{const p=P[i],q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]),nI=[-t[1],t[0]];
  return [k*nI[0],k*nI[1],E-k*(p[0]*nI[0]+p[1]*nI[1])]});
const roofed=(poly,planes)=>trim(prism(poly,B,60),planes);

// Schip en koor (BAG, AHN): van de toren (u = -11,7) tot de driezijdige sluiting (oostgevel u = 19,24), v = -2,68 tot 7,25.
// Zadeldak met de nok op +34,13 op v = 2,22 (AHN 34,1-34,2; 3D BAG 34,1) en helling 1,585 (57,8 graden; AHN 1,62 zuid,
// 1,55 noord); goten +26,2 tot +26,4. De sluiting heeft steilere schilden van 2,35 (67 graden; AHN langs de nok 2,3-2,4).
const K=1.585,R=34.13,VC=2.22,EC=26.25;
const NC=[[-12,-2.68],[16.33,-2.68],[19.24,.35],[19.24,4.35],[16.21,7.25],[-12,7.25]];
const ncRoofs=[...ridgeV(K,R,VC),...edgePlanes(NC,[1,2,3],EC,2.35)];
const CH=[[8.64,-2.68],[16.33,-2.68],[19.24,.35],[19.24,4.35],[16.21,7.25],[8.64,7.25]];
const nave=union([roofed(NC,ncRoofs),eaves(CH,[0,.3,.3,.3,.3,0],EC,ncRoofs)]);

// Noordbeuk (BAG, AHN): u = -17,65 tot 8,64, v = 6,9 tot 11,55, onder een lessenaarsdak in het verlengde van het schip maar
// iets lager (helling 1,269, 51,8 graden; AHN; de nok van het schip loopt door tot v = 7,25, daaronder 0,3 m lager het dak van de
// beuk, de basilicale aanpassing van 1863); goot +20,6 met 0,3 m overstek.
const NA=rect(-17.65,6.9,8.64,11.55),naRoofs=[[0,-1.269,35.26]];
const northAisle=union([roofed(NA,naRoofs),eaves(NA,[0,0,.3,0],35.26-1.269*11.55,naRoofs)]);

// Zuidbeuk van 1909 (BAG, AHN): u = -17,23 tot de driezijdige sluiting (oostgevel u = 15,15), v = -10,12 tot -2,6. Eigen
// zadeldak met de nok op +32,70 op v = -6,11 (AHN 32,5-32,7; 3D BAG 32,6-32,7), helling 1,68 (59 graden; AHN 1,66 en 1,70),
// goot +25,96; kilgoot met het schip op v = -2,44 (+26,6). Schild boven de sluiting met dezelfde helling (nok eindigt op
// u = 11,1, 3D BAG 11,1) en aan de westkant een schild van 1,57 (3D BAG 1,571).
const KS=1.68,RS=32.70,VS=-6.11,ES=RS-KS*(VS+10.12);
const SA=[[-17.23,-10.12],[12.38,-10.1],[15.15,-7.45],[15.15,-4.1],[14.06,-2.4],[-17.23,-2.4]];
const saRoofs=[...ridgeV(KS,RS,VS),...edgePlanes(SA,[1,2,3],ES,KS),...edgePlanes(SA,[5],ES,1.57)];
const southAisle=union([roofed(SA,saRoofs),eaves(SA,[.3,.3,.3,0,0,.3],ES,saRoofs)]);

// Dakkapellen (foto's 2008-2017, luchtfoto): twee op het zuidschild van de zuidbeuk, een op het noordschild van het schip en een
// op het oostschild van de koorsluiting; 1,1 m breed, 1,3 m hoge wangen en een puntdakje van 45 graden.
// pc: punt op de gootlijn, d: richting naar buiten (eenheidsvector), E en k: goot en helling van het dakvlak, z0: onderkant.
const dormer=(pc,d,E,k,z0,w=1.1)=>{const t=[-d[1],d[0]],p=[];
  for(const s of [(z0-E)/k,(z0+1.85-E)/k]){const c=[pc[0]-d[0]*s,pc[1]-d[1]*s];
    for(const [a,z] of [[-w/2,z0],[w/2,z0],[-w/2,z0+1.3],[w/2,z0+1.3],[0,z0+1.3+w/2]])p.push([c[0]+t[0]*a,c[1]+t[1]*a,z])}
  return hull(p)};
const dormers=[dormer([-12.3,-10.12],[0,-1],ES,KS,28.0),dormer([4.6,-10.12],[0,-1],ES,KS,28.0),
  dormer([-4.5,7.25],[0,1],R-K*(7.25-VC),K,28.6),dormer([19.24,2.35],[1,0],EC,2.35,28.6)];

// Steunberen (BAG): breedte en diepte uit de contour; twee versnijdingen met een schuine kap. Algemeen: voet c op de gevel,
// n naar buiten; D tot z1, D2 tot z2, dan een kap van 50 graden terug naar de gevel.
const butt=(c,n,w,D,z1,D2,z2)=>{const t=[-n[1],n[0]],q=(e,s)=>[c[0]+n[0]*e+t[0]*s,c[1]+n[1]*e+t[1]*s];
  const lo=[],hi=[];for(const s of [-w/2,w/2]){lo.push([...q(-.15,s),B],[...q(D,s),B],[...q(D,s),z1],[...q(-.15,s),z1+.6],[...q(D2,s),z1+(D-D2)*1.2]);
    hi.push([...q(-.15,s),z1],[...q(D2,s),z1],[...q(D2,s),z2],[...q(-.15,s),z2+(D2+.15)*1.2])}
  return union([hull(lo),hull(hi)])};
const s2=Math.SQRT1_2,dv=(a,b)=>unit([a,b]);
const butts=[];
// Noordbeuk: tussen de traveeën en op de hoeken; tot +17,6 en +19,6 (AHN: toppen 19-20).
for(const u of [-17.32,-11.2,-6.1,-1.25,3.87])butts.push(butt([u,11.55],[0,1],.75,1.15,17.6,.6,19.6));
butts.push(butt([-17.65,11.17],[-1,0],.77,1.1,17.6,.6,19.6),butt([8.64,11.55],dv(.67,.74),.85,.9,17.6,.55,19.6));
// Zuidbeuk: 0,94 m breed, 0,85 m uit de gevel; tot +21,0 en +23,9 (AHN: toppen 24-25); ook op de hoeken van de sluiting.
for(const u of [-10.72,-5.36,0,5.37])butts.push(butt([u,-10.12],[0,-1],.94,.85,21.0,.5,23.9));
butts.push(butt([-17.23,-10.12],[-s2,-s2],.9,.95,21.0,.5,23.9),butt([12.6,-10.1],dv(.3,-1),.85,.95,21.0,.5,23.9),
  butt([15.15,-7.45],dv(.87,-.5),.8,.8,21.0,.45,23.9),butt([15.15,-4.56],[1,0],.94,.75,21.0,.45,23.9));
// Koor: steunbeer op de noordgevel en diagonale steunberen op de hoeken van de sluiting (AHN: toppen 23-26).
butts.push(butt([12.28,7.25],[0,1],.8,1.35,22.0,.8,25.0),butt([16.21,7.25],dv(.44,.9),.8,1.05,21.0,.6,24.0),
  butt([19.24,.35],dv(.95,-.3),.85,1.2,21.0,.7,24.4),butt([19.24,4.35],dv(.89,.46),.85,1.15,21.0,.7,24.4),
  butt([16.33,-2.68],dv(.59,-.81),.8,.95,20.0,.5,23.0));

// Toren (BAG, AHN, foto's 2008-2017): onderbouw van tufsteen u = -20,62 tot -11,7, v = -2,5 tot 7,12, tot +27,2 met een
// versnijding van 0,3 m naar de bovenbouw van 8,6 m in het vierkant (AHN: dakrand u = -20,6 tot -11,4, v = -2,35 tot 6,85
// met 0,3 m overstek). Blinde geleding tot +32,8, klokkenverdieping tot +42,1. Ingesnoerde spits: een rok met helling 1,15
// (49 graden) van de goot op +42,4 naar +43,9, dan een vierzijdige naald met helling 2,53 (68 graden) tot +52,0 (AHN-DSM 51,7
// op 0,5 m; zonder kruis en haan).
const TU=-16.0,TV=2.25,TH=4.3,TZ=42.1,TE=42.4,TS=43.9,TA=52.0,LZ=27.2;
const sq=(h,z)=>at(rect(TU-h,TV-h,TU+h,TV+h),z);
const lower=box(-20.62,-2.5,-11.7,7.12,B,LZ);
const setback=hull([...at(rect(-20.62,-2.5,-11.7,7.12),LZ-.05),...sq(TH,LZ+.35)]);
const upper=prism(rect(TU-TH,TV-TH,TU+TH,TV+TH),LZ,TZ);
const cornice=hull([...sq(TH,TZ-.3),...sq(TH+.3,TE),...sq(TH+.3,TE+.05)]);
const skirt=hull([...sq(TH+.3,TE),...sq(3.2,TS),...sq(TH,TE)]);
const needle=hull([...sq(3.2,TS-.05),[TU,TV,TA]]);
// Diagonale hoeksteunberen aan de westkant (BAG): 1,3 m breed, 1,6 m uit de hoek, tot +24,0 en +26,6 met een schuine kap.
const diag=(c,d,w,proj,z0,z1)=>{const t=[-d[1],d[0]],p=[];
  for(const s of [-w/2,w/2]){const q=(e)=>[c[0]+d[0]*e+t[0]*s,c[1]+d[1]*e+t[1]*s];
    p.push([...q(-.6),z0],[...q(proj),z0],[...q(-.6),z1],[...q(proj),z1-(proj+.6)*1.2])}return hull(p)};
const towerButts=[];
for(const [c,d] of [[[-20.62,7.12],[-s2,s2]],[[-20.62,-2.5],[-s2,-s2]]])towerButts.push(diag(c,d,1.3,1.6,B,24.0+2.6),diag(c,d,1.0,1.0,B,26.6+1.9));
// Traptoren tussen toren en zuidbeuk (BAG; AHN 30,9-33,0; foto 2008): u = -20,65 tot -17,2, v = -4,65 tot -2,5, met een
// afgeschuinde zuidwesthoek; muren tot +30,5 en een schilddak van 2,2 (66 graden) dat tegen de toren tot +34,3 oploopt.
const ST=[[-20.65,-1.9],[-20.65,-3.42],[-19.44,-4.65],[-17.0,-4.65],[-17.0,-1.9]];
const stRoofs=edgePlanes([[-20.65,-2.5],[-20.65,-3.42],[-19.44,-4.65],[-17.2,-4.65],[-17.2,-2.5]],[0,1,2,3],30.5,2.2);
const stairBlock=roofed(ST,stRoofs);
const tower=union([lower,setback,upper,cornice,skirt,needle,...towerButts,stairBlock]);

// Traptorentje aan de oostkant van de zuidbeuk (BAG, AHN 28,4-29,6; foto 2017): driezijdig uitgebouwd, muren tot +25,0 en een
// veelhoekig spits dakje tot +29,6.
const TT=[[7.57,-10.0],[7.54,-11.69],[8.29,-12.65],[9.62,-12.67],[10.47,-11.6],[10.46,-10.0]];
const TTo=offset(TT,[.15,.15,.15,.15,.15,0]);
const turret=union([prism(TT,B,25.0),hull([...at(TT,24.7),...at(TTo,24.85),[9.0,-11.3,29.6]])]);

// Lage aanbouw ten zuiden van de zuidbeuk (3D BAG, AHN, luchtfoto 2025; niet in de huidige BAG-contour): u = -9,6 tot 2,9,
// v = -14,06 tot de zuidgevel; schilddak met de nok op +19,34 op v = -12,13 (AHN 19,1-19,3; helling 1,33), schilden van 1,8.
const AN=rect(-9.6,-14.06,2.9,-9.9),EA=19.34-1.33*1.93;
const anRoofs=[...ridgeV(1.33,19.34,-12.13),[1.8,0,EA+1.8*9.6],[-1.8,0,EA+1.8*2.9]];
const annex=union([roofed(AN,anRoofs),eaves(AN,[.25,.25,0,.25],EA,anRoofs)]);

// Vensters, portaal, galmgaten en blinde nissen als nissen van 0,35 tot 0,6 m; het profiel (s, z in NAP) op het gevelvlak wordt
// aan de achterkant evenveel verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const niche=([u,v],deg,prof,depth=.35,front=.15)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const faceDeg=(p,q)=>{const t=unit([q[0]-p[0],q[1]-p[1]]);return Math.atan2(-t[0],t[1])*180/Math.PI};
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
const cuts=[];
// Toren: portaal met hoog venster in de westgevel; twee blinde nissen per zijde in de middengeleding; drie galmgaten per zijde.
cuts.push(niche([-20.62,TV],180,pointed(2.6,14.1,26.0),.6));
// Op de zuidzijde staat de westelijke nis achter de traptoren en is weggelaten; op de oostzijde beginnen de galmgaten boven de nok.
for(const d of [-1.6,1.6])cuts.push(niche([TU-TH,TV+d],180,pointed(1.1,28.0,32.3),.35),niche([TU+d,TV+TH],90,pointed(1.1,28.0,32.3),.35));
cuts.push(niche([TU+1.6,TV-TH],-90,pointed(1.1,28.0,32.3),.35));
for(const d of [-2.3,0,2.3])for(const [c,deg,z0] of [[[TU-TH,TV+d],180,33.4],[[TU+TH,TV+d],0,34.6],[[TU+d,TV+TH],90,33.4],[[TU+d,TV-TH],-90,33.4]])cuts.push(niche(c,deg,pointed(1.2,z0,39.8),.4));
// Zuidbeuk: een groot spitsboogvenster per travee, twee in de westgevel en een in elke zijde van de sluiting.
for(const u of [-13.95,-8.04,-2.68,2.68])cuts.push(niche([u,-10.12],-90,pointed(2.2,17.4,24.4)));
cuts.push(niche([-17.23,-7.6],180,pointed(2.0,16.5,24.0)),niche([-17.23,-5.35],180,pointed(.95,17.5,23.4)));
cuts.push(niche(mid(SA[1],SA[2]),faceDeg(SA[1],SA[2]),pointed(1.9,16.5,24.0)),niche([15.15,-6.0],0,pointed(1.6,16.5,24.0)));
// Noordbeuk: een lager spitsboogvenster per travee.
for(const u of [-14.25,-8.65,-3.68,1.31,6.26])cuts.push(niche([u,11.55],90,pointed(1.6,15.6,19.4)));
// Koor: twee vensters in de noordgevel en een in elke zijde van de sluiting.
for(const u of [10.3,14.3])cuts.push(niche([u,7.25],90,pointed(1.8,16.0,24.0)));
for(const i of [1,2,3])cuts.push(niche(mid(NC[i],NC[i+1]),faceDeg(NC[i],NC[i+1]),pointed(1.8,16.0,24.2)));

const solid=union([nave,northAisle,southAisle,...dormers,...butts,tower,turret,annex])
  .subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,9 m buiten de gevels (gebouwstelsel, omgerekend naar het model): voor de westgevel van de toren, langs de
// noordbeuk, voor de koorsluiting, langs de zuidbeuk en de aanbouw en voor de westgevel van de zuidbeuk.
const gp=[[-21.4,2.3],[-14.3,12.4],[-3.7,12.4],[6.3,12.4],[10.3,8.1],[20.1,2.35],[16.6,-3.9],[15.9,-6.0],[11.5,-11.0],[-0.5,-14.8],[-13.9,-10.9],[-18.0,-7.6]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Martinuskerk Zevenaar',origin:O,xAxis:axis,groundOffsetMetres:-.15,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0299100000419507'],
  description:'Rooms-katholieke Sint-Martinuskerk aan de Kerkweg in Oud-Zevenaar: vijftiende-eeuws schip met koor onder één zadeldak met steile schilden boven de driezijdige sluiting, de noordbeuk onder een lager lessenaarsdak, de neogotische zuidbeuk van 1909 met eigen zadeldak, driezijdige sluiting en traptorentje, de lage aanbouw aan de zuidkant, en de Nederrijnse toren met diagonale hoeksteunberen, traptoren, blinde nissen, klokkenverdieping met drie galmgaten per zijde en ingesnoerde vierzijdige spits; steunberen, dakkapellen en vensters als blinde nissen; oorsprong op de nok van het schip boven RD 202890,17 / 436308,21, x-as langs de as naar het koor (-4,4 graden in RD, oost), +y naar het noorden.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:R,naveEavesNapM:EC,naveRoofSlopeDeg:57.8,southAisleRidgeNapM:RS,southAisleEavesNapM:+ES.toFixed(2),northAisleEavesNapM:20.6,towerCorniceNapM:TZ,spireTopNapM:TA,lengthM:+(20.6+19.24+.3).toFixed(2),widthM:+(11.55+10.12).toFixed(2),built:'tweede helft 15e eeuw (schip, toren, noordbeuk, koor), herbouw na 1583, 1863 (noordzijde schip), 1909 (zuidbeuk)'},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/40435','https://nl.wikipedia.org/wiki/Oud-Zevenaar','https://commons.wikimedia.org/wiki/Category:Sint_Martinuskerk_(Oud-Zevenaar)','https://www.openstreetmap.org/way/271384648','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0299100000419507','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
