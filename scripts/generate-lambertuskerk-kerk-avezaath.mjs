import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Lambertuskerk in Kerk-Avezaath (gemeente Buren), Daver 15; rijksmonumenten 11446 (kerk) en 11447 (toren).
// Eenbeukige dorpskerk: een laatgotisch koor (16e eeuw) met een driezijdige sluiting, steunberen en spitsboogvensters, een
// schip uit 1861 (J. van der Toom) met lisenen, spitsboogvensters en een bakstenen noordportaal met topgevel, oculus en
// pinakel, en een gepleisterde westtoren: de onderste geleding (romaans, tufsteen) staat in de westgevel van het schip met
// twee zware, naar onder verbredende bakstenen steunberen; de bovengeleding van 1640 met galmgaten draagt een ingesnoerde
// naaldspits. Schip en hoger koor liggen onder één zadeldak; op het noordvlak staan twee dakkapelletjes. Eén BAG-pand
// (0214100000000921, bouwjaar 1100).
// Gebouwstelsel: u langs de nok naar het oosten (18,5 graden in RD: zuidgevel 18,6, noordgevel 18,5 graden), v 90 graden
// linksom (noord); (u, v) = (0, 0) op de zuidwesthoek van het schip in de BAG, RD 154727,7 / 434186,3. De oorsprong van het
// model ligt op (u, v) = (16, 5,6) in het schip. Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt op NAP +6,0 tot +6,2 rond
// schip en toren en zakt naar +5,5 voor de sluiting; z = 0 van het model is NAP +5,5.
const slug='lambertuskerk-kerk-avezaath',deg=18.5,rad=deg*Math.PI/180,G0=5.5,B=G0-.3,U0=16,V0=5.6;
const C0=[154727.7,434186.3],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top=40)=>trim(prism(poly,B,top),planes);
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
const outward=(p,q)=>[q[1]-p[1],p[0]-q[0]];
// Dakvlak dat op de lijn door p0 met buitennormaal n op hoogte e begint en met helling k naar binnen oploopt.
const edgePlane=(p0,n,e,k)=>{const [nu,nv]=unit(n);return [-k*nu,-k*nv,e+k*(nu*p0[0]+nv*p0[1])]};
// Convexe veelhoek (tegen de klok in) d naar buiten verschoven.
const grow=(poly,d)=>poly.map((p,i)=>{const a=poly[(i+poly.length-1)%poly.length],b=poly[(i+1)%poly.length];
  const n1=unit([p[1]-a[1],a[0]-p[0]]),n2=unit([b[1]-p[1],p[0]-b[0]]),m=unit([n1[0]+n2[0],n1[1]+n2[1]]),c=m[0]*n1[0]+m[1]*n1[1];
  return [p[0]+m[0]*d/c,p[1]+m[1]*d/c]});
// Kraag van 45 graden: van de veelhoek op z0 naar de d verder uitgezette veelhoek op z0 + d, en dan recht omhoog tot z1.
const collar=(poly,d,z0,z1)=>hull([...at(poly,z0),...at(grow(poly,d),z0+d),...at(grow(poly,d),z1)]);

// Schip (1861; BAG: zuidgevel v = 0, noordgevel v = 11,07, westgevel u = 0, het AHN-dtm geeft u = -0,3) en koor (BAG: v = 1,25
// tot 10,0, vanaf u = 21,35; de sluiting begint op u = 31,9 en heeft een oostzijde van v = 3,28 tot 7,71): één zadeldak met
// de nok op v = 5,6 en NAP +20,93 (AHN-nok 20,85-20,95 van u = 6 tot 32) en helling 1,245 (AHN zuidvlak 51,2 graden, 3D BAG
// 51,2-52,1 graden). Het smallere koor heeft daardoor hogere muren: goot schip NAP +14,0 (AHN-bakgoot 13,9), koor +15,5
// (AHN-bakgoot 15,7). De sluiting heeft schilden met helling 1,43 (3D BAG 54,3-55,6 graden) vanaf de goot van het koor; de
// oostzijde staat op u = 35,7 (AHN-dtm; BAG 35,9 is de buitenkant van de verzwaarde voet).
const RV=5.6,RZ=20.93,K=1.245,KA=1.43,UJ=21.35;
const roof=[[0,K,RZ-K*RV],[0,-K,RZ+K*RV]],eave=v=>RZ-K*Math.abs(v-RV);
const NS=0,NN=11.07,CS=1.25,CN=10.0,EZC=eave(CS);
const nave=roofed(rect(-.3,NS,UJ+.1,NN),roof);
const CP=[[UJ,CS],[31.9,CS],[35.7,3.28],[35.7,7.71],[31.85,CN],[UJ,CN]];
const choirPlanes=[...roof,edgePlane(CP[1],outward(CP[1],CP[2]),EZC,KA),edgePlane(CP[2],E,EZC,KA),edgePlane(CP[3],outward(CP[3],CP[4]),EZC,KA)];
const choir=roofed(CP,choirPlanes);
// Bakgoot langs de lange gevels en rond de sluiting: 0,35 m uit de muur, onderkant onder 45 graden, bovenkant 0,1 m boven de
// dakvoet (AHN: vlakke band op NAP +13,9 langs het schip en +15,7 langs het koor tot 0,4-0,5 m buiten de gevel).
const gutterSide=(u0,u1,vw,dir,ez)=>hull([u0,u1].flatMap(u=>[[u,vw-dir*.3,ez-.65],[u,vw,ez-.65],[u,vw+dir*.35,ez-.3],[u,vw+dir*.35,ez+.1],[u,vw-dir*.3,ez+.1]]));
const gutters=[gutterSide(-.3,UJ,NS,-1,eave(NS)),gutterSide(-.3,16.65,NN,1,eave(NN)),gutterSide(20.85,UJ,NN,1,eave(NN)),
  hull([...at(CP,EZC-.65),...at(grow(CP,.35),EZC-.3),...at(grow(CP,.35),EZC+.1)]).intersect(prism(rect(UJ,-3,40,14),0,30))];

// Toren: bovengeleding uit het AHN-dsm (rand op NAP +22,7-23,5 van u = -0,6 tot 5,1 en v = 2,8 tot 8,7), kroonlijst NAP +23,0
// met een overstek van 0,3 m. De onderste geleding zit in de westgevel van het schip; tegen de westzijde staan twee zware
// steunberen die naar onder breder worden en uitsteken tot u = -1,6 (AHN-dtm: gebouw tot u = -1,5 tussen v = 2,5 en 8,0; foto's
// 2010 en 1954), met daartussen een terugliggende middentravee. Waterlijst onder de bovengeleding op NAP +16,5 (foto: net onder
// de plek waar het dak van het schip tegen de toren loopt). Ingesnoerde naaldspits: een korte, flauwere voet van het vierkant
// op de kroonlijst naar een achtkant van 2,15 m straal op NAP +24,2 (AHN 24,3-24,9 op 2 m van het hart) en een achtkante
// naald tot NAP +33,8 (AHN-piek 33,1 op 0,14 m van het hart). Het kruis met de haan is weggelaten.
const T=rect(-.6,2.8,5.1,8.7),TC=[2.25,5.75],TE=23.0,TS=24.2,TT=33.8;
const oct=circle(TC,2.15,8,Math.PI/8);
const tower=union([prism(T,B,TE),collar(T,.15,16.3,16.5),collar(T,.3,TE-.3,TE),
  hull([...at(grow(T,.3),TE-.01),...at(oct,TS)]),hull([...at(oct,TS-.01),[...TC,TT]])]);
const twb=(v0,v1,w0,w1)=>hull([...at(rect(-1.6,v0,-.5,v1),B),...at(rect(-.85,w0,-.5,w1),16.3)]);
const towerButtresses=[twb(2.4,4.7,2.8,4.1),twb(6.8,9.1,7.4,8.7)];

// Noordportaal (1861; BAG: u = 16,65 tot 20,85, tot v = 13,52): muren tot NAP +14,3 (3D BAG 14,2-14,9), zadeldak met de nok
// dwars op het schip, doorlopend tot in het dak van het schip, en helling 1,65 tot NAP +17,8 (AHN 17,4-17,8, 3D BAG 17,83). Topgevel aan de voorkant 0,4 m dik en
// 0,35 m boven het dak, met hoekpijlers van 0,9 m tot NAP +16,3 en een tentdakje en een pinakel tot NAP +19,8 (foto's 1938, 1954 en 2010).
const PU0=16.65,PU1=20.85,PV=13.52,PE=14.3,PK=1.65,PM=(PU0+PU1)/2,PR=PE+PK*(PM-PU0);
const pPlanes=d=>[[PK,0,PE+d-PK*PU0],[-PK,0,PE+d+PK*PU1]];
const porch=union([roofed(rect(PU0,8.0,PU1,PV),pPlanes(0)),roofed(rect(PU0,PV-.4,PU1,PV),pPlanes(.35)),
  ...[PU0,PU1-.9].map(u=>hull([...at(rect(u,PV-.4,u+.9,PV),B),...at(rect(u,PV-.4,u+.9,PV),16.3),[u+.45,PV-.2,16.75]])),
  hull([[PM-.2,PV-.4,PR+.2],[PM+.2,PV-.4,PR+.2],[PM-.2,PV,PR+.2],[PM+.2,PV,PR+.2],...at(rect(PM-.45,PV-.65,PM+.45,PV+.25),PR+.7),...at(rect(PM-.45,PV-.65,PM+.45,PV+.25),PR+1.2)]),
  hull([...at(rect(PM-.45,PV-.65,PM+.45,PV+.25),PR+1.19),[PM,PV-.2,PR+2.05]])]);

// Dakkapelletjes op het noordvlak (foto's 1938 en 1954): een boven het schip tussen portaal en toren, een boven het koor;
// 1,0 m breed met een zadeldakje, voorkant op v = 9,2.
const dormer=u=>{const vf=9.2,zf=eave(vf),zt=zf+1.0;return roofed(rect(u-.5,7.0,u+.5,vf),[[1.0,0,zt+.5-1.0*u],[-1.0,0,zt+.5+1.0*u]])};
const dormers=[dormer(9.0),dormer(26.6)];

// Steunberen van het koor: aan beide zijden op u = 21,9, 25,0 en 28,7 (AHN-dtm: voeten op u = 24,8 en 28,7, AHN-dsm 11-12 m
// net buiten de zuidgevel) en diagonaal op de vier hoekpunten van de sluiting. Op volle diepte (1,0 m) tot NAP +11,0, dan een
// versnijding van 45 graden naar 55 % van de diepte, door tot NAP +14,6 en een afdekking van 45 graden tegen de muur (foto's:
// tot vlak onder de goot).
const buttress=([cu,cv],n,w,d,z1,z2)=>{const a=unit(n),t=[-a[1],a[0]],pt=(s,e,z)=>[cu+s*t[0]+e*a[0],cv+s*t[1]+e*a[1],z];const d2=d*.55,p=[];
  for(const s of [-w/2,w/2])p.push(pt(s,-.3,B),pt(s,d,B),pt(s,d,z1),pt(s,d2,z1+d-d2),pt(s,d2,z2),pt(s,0,z2+d2),pt(s,-.3,z2+d2));return hull(p)};
const buttresses=[];
for(const u of [21.9,25.0,28.7])buttresses.push(buttress([u,CS],S,.9,1.0,11.0,14.6),buttress([u,CN],N,.9,1.0,11.0,14.6));
for(const i of [1,2,3,4]){const p=CP[i],a=CP[i-1],b=CP[i+1];const n1=unit(outward(a,p)),n2=unit(outward(p,b));
  buttresses.push(buttress(p,[n1[0]+n2[0],n1[1]+n2[1]],.9,1.0,11.0,14.6))}
// Lisenen langs het schip (foto's 2010): 0,9 m breed en 0,3 m uit de gevel, tot onder de bakgoot.
const lis=(u,vw,dir)=>prism(rect(u-.45,dir<0?vw-.3:vw-.1,u+.45,dir<0?vw+.1:vw+.3),B,eave(vw)-.6);
const lisenes=[];
for(const u of [5.6,9.0,12.45,15.9,19.3])lisenes.push(lis(u,NS,-1));
for(const u of [5.6,9.0,12.45,15.9])lisenes.push(lis(u,NN,1));
// Verzwaarde voet van de sluiting (RCE 20124485, 'detail oostgevel'): 0,35 m dik tot NAP +8,4 met een afzaat van 45 graden.
const CL=CP.slice(1,5);
const plinth=hull([...at(grow(CL,.35),B),...at(grow(CL,.35),8.4),...at(CL,8.75)]).intersect(prism(rect(32.2,-3,40,14),0,30));

// Vensters, deuren en nissen als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const disc=(d,zc)=>Array.from({length:12},(_,k)=>[d/2*Math.cos(k*Math.PI/6),zc+d/2*Math.sin(k*Math.PI/6)]);
const square=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
const cuts=[];
// Schip: spitsboogvensters van 1,3 m van NAP +9,0 tot +12,9, vier aan de zuidkant en drie aan de noordkant tussen toren en
// portaal (foto's 1938, 1954, 2010); in de westelijke travee aan de zuidkant de deur en het zesruitsvenster van de consistorie,
// aan de noordkant een deur.
for(const u of [7.3,10.75,14.2,17.6])cuts.push(niche([u,NS],S,pointed(1.3,9.0,12.9)));
for(const u of [7.3,10.75,14.2])cuts.push(niche([u,NN],N,pointed(1.3,9.0,12.9)));
cuts.push(niche([1.9,NS],S,square(1.3,7.0,9.4)),niche([4.0,NS],S,pointed(1.1,B+.3,8.7)),niche([3.2,NN],N,pointed(1.1,B+.3,8.7)));
// Koor: spitsboogvensters van 1,6 m van NAP +9,0 tot +14,4, drie per zijde tussen de steunberen en één in elke zijde van de
// sluiting (boven de verzwaarde voet vanaf NAP +9,4); in de oostzijde de rondboogdeur in de voet.
for(const u of [23.45,26.85,30.3])cuts.push(niche([u,CS],S,pointed(1.6,9.0,14.4)),niche([u,CN],N,pointed(1.6,9.0,14.4)));
for(const [p,q] of [[CP[1],CP[2]],[CP[2],CP[3]],[CP[3],CP[4]]])cuts.push(niche(mid(p,q),outward(p,q),pointed(1.6,9.4,14.4)));
cuts.push(niche([36.05,5.5],E,round(1.4,B+.3,8.1),.4,.3));
// Portaal: deur van 1,6 m tot NAP +9,0, spitsboogvenster van 1,6 m van +9,8 tot +13,6 en een oculus van 1,2 m op +15,4.
cuts.push(niche([PM,PV],N,pointed(1.6,B+.3,9.0),.4),niche([PM,PV],N,pointed(1.6,9.8,13.6)),niche([PM,PV],N,disc(1.2,15.4),.3));
// Toren: westzijde onderin een rondboognis van 1,3 m tussen de steunberen (NAP +7,0 tot +12,5); bovengeleding per zijde twee
// rondboogvormige galmgaten van 0,9 m (NAP +20,4 tot +22,4; oostzijde boven de nok vanaf +21,1) en aan de westzijde twee hoge
// paneelnissen van 1,0 m (NAP +17,3 tot +20,0) naast een venstertje van 0,9 m (NAP +18,2 tot +19,6).
cuts.push(niche([-.6,5.75],W,round(1.3,7.0,12.5),.35));
const tf=[[[-.6,8.7],[-.6,2.8],W],[[-.6,2.8],[5.1,2.8],S],[[5.1,8.7],[-.6,8.7],N],[[5.1,2.8],[5.1,8.7],E]];
for(const [[a,b],[c,d],n] of tf){const L=Math.hypot(c-a,d-b),P=s=>[a+(c-a)*s/L,b+(d-b)*s/L],m=L/2,z0=n===E?21.1:20.4;
  for(const s of [m-.95,m+.95])cuts.push(niche(P(s),n,round(.9,z0,22.4),.3));
  if(n===W)cuts.push(niche(P(m-1.85),n,square(1.0,17.3,20.0),.3),niche(P(m+1.85),n,square(1.0,17.3,20.0),.3),niche(P(m),n,round(.9,18.2,19.6),.3))}

const solid=union([nave,choir,...gutters,tower,...towerButtresses,porch,...dormers,...buttresses,...lisenes,plinth]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1,2 m buiten de gevels (modelcoördinaten): voor de toren, langs de zuidgevel, voor de sluiting (AHN
// NAP +5,5, het laagste punt), langs de noordgevel en naast het portaal.
const gp=[[-2.4,5.7],[-1.2,1.0],[-1.2,10.4],[4,-.9],[10.75,-.9],[17.6,-.9],[26.85,.2],[33.6,.9],[36.8,5.5],[33.6,10.4],[26.85,11.1],[14.2,12.0],[22,12.0]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Lambertuskerk Kerk-Avezaath',origin:O,xAxis:axis,groundOffsetMetres:-.2,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0214100000000921'],
  description:'Lambertuskerk (koor 16e eeuw, schip 1861, toren romaans met bovengeleding van 1640) aan de Daver in Kerk-Avezaath: eenbeukige kerk onder één zadeldak over schip en hoger koor, een driezijdige sluiting met schilden, steunberen en een verzwaarde voet, lisenen en spitsboogvensters als nissen, een noordportaal met topgevel, oculus en pinakel, twee dakkapelletjes, en een westtoren met zware steunberen, galmgaten en een ingesnoerde achtkante naaldspits; oorsprong in het schip, x-as langs de nok naar het oosten.',
  realWorld:{groundNapM:G0,baseNapM:B,ridgeNapM:RZ,roofSlope:K,naveEavesNapM:+eave(NS).toFixed(2),choirEavesNapM:+EZC.toFixed(2),towerCorniceNapM:TE,spireTopNapM:TT,porchRidgeNapM:+PR.toFixed(2),churchM:[36.0,NN],towerM:[5.7,5.9],built:'toren onderin romaans, koor 16e eeuw, toren verhoogd 1640, schip 1861'},
  sources:['https://reliwiki.nl/index.php/Kerk-Avezaath,_Daver_17_-_Lambertus','https://nl.wikipedia.org/wiki/Kerk-Avezaath','https://monumentenregister.cultureelerfgoed.nl/monumenten/11446','https://monumentenregister.cultureelerfgoed.nl/monumenten/11447','https://commons.wikimedia.org/wiki/File:Kerk_en_toren_vanuit_het_noorden_-_Kerk-Avezaath_-_20124471_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Detail_oostgevel_-_Kerk-Avezaath_-_20124485_-_RCE.jpg','https://www.openstreetmap.org/way/277254183','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0214100000000921','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
