import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Heldringkerk in Hoenderloo (gemeente Apeldoorn), Heldringsweg 10. Neogotische zaalkerk uit 1857-1858 naar ontwerp van
// W. de Waal (Arnhem), gebouwd door W. Lensink in opdracht van ds. O.G. Heldring; rijksmonument 514555. Gepleisterd en wit
// geschilderd, één hoge bouwlaag onder een zadeldak met Hollandse pannen. Aan de voorzijde (zuidwest) een trapgevel met een
// ingebouwde vierkante toren: een schacht met per zijde een terugliggend veld met twee galmgaten en een wijzerplaat, een
// kroonlijst en een ingesnoerde achtkante koperen naaldspits (kruis in een bloemkelk weggelaten). Steunberen met één
// verjonging langs alle gevels, vier traveeën met gietijzeren spitsboogvensters per zijgevel; de achtergevel heeft twee
// spitsboogvensters, een blinde nis, een deur, een rond venster in de top en een schoorsteen. Tegen de zuidoostgevel staat
// een vierkante consistoriekamer met hoeksteunberen, een tentdak met een gootlijst op klossen en een schoorsteen.
// Gebouwstelsel: u langs de as van de voorgevel naar achteren (59,56 graden in RD, BAG-zijgevels evenwijdig, AHN-nok
// evenwijdig), v 90 graden linksom (noordwest); (u, v) = (0, 0) op de noordwestelijke voorhoek van het BAG-pand,
// RD 188700,43 / 459199,85; de zuidoostgevel ligt op v = -10,8 en de achtergevel op u = 20,65. De oorsprong van het model
// ligt op (u, v) = (10,3, -5,4) in het schip. Hoogtes in NAP; het maaiveld (AHN dtm_05m, 3D BAG 57,05) ligt rondom op
// NAP +57,1 tot +57,3.
const slug='heldringkerk-hoenderloo',deg=59.56,rad=deg*Math.PI/180,G0=57.2,B=G0-.3,U0=10.3,V0=-5.4;
const C0=[188700.43,459199.85],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const NW=[0,1],SE=[0,-1],SW=[-1,0],NE=[1,0];
const grow=([[u0,v0],,[u1,v1]],d)=>rect(u0-d,v0-d,u1+d,v1+d);
// Kraag van 45 graden: van de rechthoek op z0 naar de d verder uitgezette rechthoek op z0 + d, en dan recht omhoog tot z1.
const collar=(r,d,z0,z1)=>hull([...at(r,z0),...at(grow(r,d),z0+d),...at(grow(r,d),z1)]);

// Schip (BAG 20,65 bij 10,8 m). Zadeldak uit het AHN-DSM: beide vlakken helling 0,66 (33,4 graden, 3D BAG 33,4-33,6), dakvoet
// op de muur NAP +63,66, nok NAP +67,22 (3D BAG 67,22-67,25) op v = -5,4. De goot steekt 0,4 m uit op een kraag van 45 graden.
const L=20.65,W=10.8,K=.66,EZ=63.66,RV=-W/2,RZ=EZ+K*W/2;
const roofPlanes=[[0,-K,EZ],[0,K,EZ+K*W]];
const nave=prism(rect(0,-W,L,0),B,RZ+1);
const eaves=hull([...at(rect(0,-W,L,0),EZ-.95),...at(rect(0,-W-.4,L,.4),EZ-.55),...at(rect(0,-W-.4,L,.4),RZ+1)]);
// Achtergevel met een opstaande rand van 0,3 m boven het dak (foto's 2017).
const rearVerge=prism(rect(L-.45,-W,L,0),B,RZ+1.3);
const body=union([trim(union([nave,eaves]),roofPlanes),trim(rearVerge,roofPlanes.map(([a,b,c])=>[a,b,c+.3]))]);

// Trapgevel aan de voorzijde (0,7 m dik): vier treden van 0,96 m per kant tussen de hoek en de toren, elke trede 0,25 m boven
// het dak aan de binnenkant (in werkelijkheid zeven smallere treden; samengevoegd tot ≥ 0,9 m).
const TV0=-3.85,TV1=-7.05,TU1=3.2,TC=(TV0+TV1)/2;
const steps=[];
for(let i=0;i<4;i++){const v0=-i*.9625,v1=-(i+1)*.9625,top=EZ+K*(-v1)+.25;
  steps.push(prism(rect(0,v1,.7,v0),B,top),prism(rect(0,-W-v0,.7,-W-v1),B,top))}

// Toren in de voorgevel (AHN-DSM: kroonlijst en voet van de spits van u = 0,6 tot 4,3 en v = -3,7 tot -7,45, de BAG-voorgevel
// ligt in het AHN 0,4 m verder naar achteren): schacht van 3,2 m vlak met de voorgevel tot NAP +70,6, een kroonlijst van
// 0,3 m tot NAP +70,9 (3D BAG 70,1-70,9), een ingesnoerde voet tot NAP +71,85 en de achtkante naald tot NAP +77,0 (AHN-piek
// 76,5 op een cel van 0,5 m; verhouding uit de foto 'Hoenderloo Heldringkerk R03.jpg', top boven de bloemkelk geschat).
const TB=rect(0,TV1,TU1,TV0),TCu=TU1/2,TOP=70.9,TT=77.0;
const tower=union([prism(TB,B,70.6),collar(TB,.3,70.6,TOP)]);
const oct=(r,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,R=r/Math.cos(Math.PI/8);return [TCu+R*Math.cos(t),TC+R*Math.sin(t),z]});
const spire=union([hull([...at(grow(TB,.3),TOP-.01),...oct(.8,71.85)]),hull([...oct(.8,71.84),[TCu,TC,TT]])]);

// Steunberen (0,9 m breed): onder 0,6 m diep tot NAP +60,3 met een afzaat van 45 graden, boven 0,35 m diep met een schuine
// afdekking tegen de muur. Langs de zijgevels op de travee-grenzen, op de hoeken in beide richtingen (foto's RCE 1960-1970
// en Commons 2016-2017); de hoeksteunberen van de voorgevel lopen tot NAP +64,0, de rest tot NAP +63,25.
const buttress=([u,v],n,top=63.25,s=[.6,.35,60.3,62.9],w=.9)=>{const a=unit(n),t=[-a[1],a[0]],[d0,d1,z0,z1]=s;
  const P=(e,d,z)=>[u+e*t[0]+d*a[0],v+e*t[1]+d*a[1],z],H=w/2,lo=[],up=[];
  for(const e of [-H,H]){lo.push(P(e,-.1,B),P(e,d0,B),P(e,d0,z0),P(e,d1,z0+d0-d1),P(e,-.1,z0+d0-d1));up.push(P(e,-.1,z0),P(e,d1,z0),P(e,d1,z1),P(e,0,top),P(e,-.1,top))}
  return union([hull(lo),hull(up)])};
const bayU=[0,5.1625,10.325,15.4875,L];
const buttresses=[];
for(const u of bayU.slice(1,4)){buttresses.push(buttress([u,0],NW),buttress([u,-W],SE))}
for(const [u,v,nu] of [[0,0,SW],[0,-W,SW],[L,0,NE],[L,-W,NE]]){const front=u===0,top=front?64.0:63.25,sh=front?[.6,.35,60.3,63.6]:undefined;
  buttresses.push(buttress([u,v+(v===0?-.45:.45)],nu,top,sh),buttress([u+(u===0?.45:-.45),v],v===0?NW:SE,top,sh))}

// Rookkanaal op de achtergevel (AHN-piek NAP +67,64 op u = 20,7, v = -6,8; foto 2017): 0,9 m vierkant tot NAP +68,2.
const chimney=prism(rect(L-.95,-7.25,L-.05,-6.35),65.5,68.2);

// Consistoriekamer (BAG: u = 0,21 tot 6,03 en v = -10,8 tot -15,59): muren tot NAP +59,75, een gootlijst op een kraag van
// 45 graden die 0,35 m uitsteekt tot NAP +60,4 (3D BAG dakvoet 60,4-60,6) en een tentdak tot NAP +63,1 (AHN 62,9 naast de
// schoorsteen, 3D BAG 63,2). Schoorsteen op de top tot NAP +63,9 (AHN-piek 63,49). Hoeksteunberen tot onder de gootlijst.
// De rechthoek loopt 0,3 m het schip in, zodat de gootlijst niet samenvalt met de zuidoostgevel.
const CP=rect(.21,-15.59,6.03,-10.5),CU=(.21+6.03)/2,CV=(-15.59-10.8)/2;
const consistory=union([prism(CP,B,59.75),hull([...at(CP,59.75),...at(grow(CP,.35),60.1),...at(grow(CP,.35),60.4)]),
  hull([...at(grow(CP,.35),60.39),[CU,CV,63.1]]),prism(rect(CU-.45,CV-.4,CU+.45,CV+.5),62,63.9)]);
const cs=[.5,.3,58.6,59.3];
for(const [u,v,nu,nv] of [[.21,-15.59,SW,SE],[6.03,-15.59,NE,SE]]){
  buttresses.push(buttress([u,v+.45],nu,59.6,cs),buttress([u+(u<1?.45:-.45),v],nv,59.6,cs))}

// Vensters, deuren, galmgaten en wijzerplaten als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de
// achterkant evenveel verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const disc=(d,zc)=>Array.from({length:12},(_,k)=>{const t=k*Math.PI/6;return [d/2*Math.cos(t),zc+d/2*Math.sin(t)]});
const box=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Zijgevels: per travee een spitsboogvenster van 1,4 m (NAP +58,4 tot +62,3, foto 2017); in de eerste travee van de
// zuidoostgevel begint het venster boven het dak van de consistoriekamer (NAP +61,05).
for(let i=0;i<4;i++){const u=(bayU[i]+bayU[i+1])/2;
  cuts.push(niche([u,0],NW,pointed(1.4,58.4,62.3)),niche([u,-W],SE,pointed(1.4,i===0?61.05:58.4,62.3)))}
// Voorgevel: deur van 1,5 m met spitsboogbovenlicht (tot NAP +60,6), ernaast twee blinde spitsboognissen van 1,3 m (NAP +58,3
// tot +62,4) en boven de deur het ronde venster van 1,3 m (NAP +65,2). Achtergevel: twee spitsboogvensters, een blinde nis van
// 1,2 m in het midden, een deur van 1,0 m tussen het noordwestelijke venster en de nis, en een rond venster van 1,2 m in de top.
cuts.push(niche([0,TC],SW,pointed(1.5,B+.3,60.6),.4),niche([0,-2.4],SW,pointed(1.3,58.3,62.4)),niche([0,-8.4],SW,pointed(1.3,58.3,62.4)),niche([0,TC],SW,disc(1.3,65.2),.3));
cuts.push(niche([L,-2.3],NE,pointed(1.4,58.4,62.3)),niche([L,-8.5],NE,pointed(1.4,58.4,62.3)),niche([L,RV],NE,pointed(1.2,58.4,62.3)),
  niche([L,-3.9],NE,box(1.0,B+.3,59.6),.3),niche([L,RV],NE,disc(1.2,65.0),.3));
// Toren: per zijde de twee galmgaten samen als één rondboognis van 1,2 m (NAP +67,9 tot +69,2) en daarboven de wijzerplaat
// van 1,0 m (NAP +69,75); de achterzijde staat boven de nok.
for(const [p,n] of [[[0,TC],SW],[[TU1,TC],NE],[[TCu,TV0],NW],[[TCu,TV1],SE]]){cuts.push(niche(p,n,round(1.2,67.9,69.2),.35),niche(p,n,disc(1.0,69.75),.3))}
// Consistoriekamer: twee spitsboogvensters van 1,1 m (NAP +58,0 tot +59,6) in de voor- en achtergevel, een deur van 1,0 m in de
// zuidoostgevel.
for(const v of [-12.35,-14.0])cuts.push(niche([.21,v],SW,pointed(1.1,58.0,59.6)),niche([6.03,v],NE,pointed(1.1,58.0,59.6)));
cuts.push(niche([3.7,-15.59],SE,box(1.0,B+.3,59.4),.3));

const solid=union([body,...steps,tower,spire,...buttresses,chimney,consistory]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,9 m buiten de gevels (modelcoördinaten): langs beide zijgevels tussen de steunberen, voor de voorgevel,
// achter de achtergevel en rond de consistoriekamer.
const gp=[[2.6,.9],[7.7,.9],[12.9,.9],[18.1,.9],[7.7,-11.7],[12.9,-11.7],[18.1,-11.7],[-.9,-1.6],[-.9,-9.2],[21.6,-2.5],[21.6,-8.3],[3.1,-16.4]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Heldringkerk Hoenderloo',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0200100000800179'],
  description:'Heldringkerk (1857-1858) aan de Heldringsweg in Hoenderloo: gepleisterde neogotische zaalkerk onder een zadeldak met steunberen en spitsboogvensters als nissen in vier traveeën, een trapgevel aan de voorzijde met een ingebouwde toren met galmgaten, wijzerplaten, kroonlijst en een ingesnoerde achtkante naaldspits, een achtergevel met rond venster en schoorsteen, en tegen de zuidoostgevel de consistoriekamer met tentdak en schoorsteen; oorsprong in het schip, x-as langs de nok van de voorgevel naar achteren (noordoost).',
  realWorld:{groundNapM:G0,baseNapM:B,ridgeNapM:+RZ.toFixed(2),eavesNapM:EZ,towerShaftNapM:70.6,towerCorniceNapM:TOP,spireTopNapM:TT,consistoryEavesNapM:60.4,consistoryApexNapM:63.1,churchM:[L,W],towerM:[TU1,+(TV0-TV1).toFixed(2)],consistoryM:[5.82,4.79],built:1858},
  sources:['https://nl.wikipedia.org/wiki/Heldringkerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/514555','https://reliwiki.nl/index.php/Hoenderloo,_Heldringsweg_10_-_Heldringkerk','https://www.openstreetmap.org/way/268393808','https://commons.wikimedia.org/wiki/File:20160926_Heldringkerk1_in_Hoenderloo.jpg','https://commons.wikimedia.org/wiki/File:20171013_Heldringkerk1_in_Hoenderloo.jpg','https://commons.wikimedia.org/wiki/File:20171013_Heldringkerk2_in_Hoenderloo.jpg','https://commons.wikimedia.org/wiki/File:Hoenderloo_Heldringkerk_R03.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_noordwestgevel_-_Hoenderloo_-_20359675_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_kerkgebouw_met_consistoriekamer_-_Hoenderloo_-_20397142_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_kerkgebouw_met_consistoriekamer_-_Hoenderloo_-_20397143_-_RCE.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0200100000800179','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
