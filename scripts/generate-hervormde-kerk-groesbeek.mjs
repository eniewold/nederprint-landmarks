import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde kerk in Groesbeek (gemeente Berg en Dal), Kerkstraat 18, rijksmonumenten 18171 (kerk) en 18169 (toren). Het hoge
// koor met driezijdige sluiting is het 15e-eeuwse koor van de gotische parochiekerk van Cosmas en Damianus; het lagere schip
// werd bij de restauratie van 1953 nieuw opgetrokken. De bakstenen westtoren (mogelijk 14e eeuw) heeft een slanke ingesnoerde
// naaldspits. Aan de noordkant liggen een platte aanbouw langs het schip en een sacristie met schilddak tegen het koor
// (Reliwiki, rijksmonumentenregister; foto's Commons 2013-2022 en RCE). Eén BAG-pand (0241100000020320) voor alles.
// Gebouwstelsel: u langs de as naar het oosten (4,97 graden in RD: BAG-zuidgevel 4,97 graden, nokken in AHN en 3D BAG
// evenwijdig op v = 4,9-5,1), v 90 graden linksom (noord); (u, v) = (0, 0) op de zuidwesthoek van het schip,
// RD 192519,36 / 421245,68. De oorsprong van het model ligt op (u, v) = (12,3, 4,915). Hoogtes in NAP. Het maaiveld loopt af
// van NAP +34,0 voor de toren via +33,85 langs het schip naar +33,1-33,2 achter de sluiting (AHN dtm_05m); het model staat
// op het laagste punt, NAP +33,15, en de voet loopt aan de westkant tot 1,2 m onder het maaiveld door.
const slug='hervormde-kerk-groesbeek',deg=4.97,rad=deg*Math.PI/180,G0=33.15,B=G0-.3,U0=12.3,V0=4.915;
const C0=[192519.36,421245.68],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(t),cv+r*Math.sin(t),z]});
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
// Dakvlak dat op de lijn door p0 met buitennormaal n op hoogte e begint en met helling k naar binnen oploopt.
const edgePlane=(p0,n,e,k)=>{const [nu,nv]=unit(n);return [-k*nu,-k*nv,e+k*(nu*p0[0]+nv*p0[1])]};
// Schild op de rand p-q dat naar het toppunt (tu, tv, tz) oploopt vanaf de goot op hoogte e.
const facet=(p,q,e,[tu,tv,tz])=>{const n=unit([q[1]-p[1],p[0]-q[0]]),d=n[0]*(p[0]-tu)+n[1]*(p[1]-tv);return edgePlane(p,n,e,(tz-e)/d)};
// Convexe veelhoek (tegen de klok in) d naar buiten verschoven.
const grow=(poly,d)=>poly.map((p,i)=>{const a=poly[(i+poly.length-1)%poly.length],b=poly[(i+1)%poly.length];
  const n1=unit([p[1]-a[1],a[0]-p[0]]),n2=unit([b[1]-p[1],p[0]-b[0]]),m=unit([n1[0]+n2[0],n1[1]+n2[1]]),c=m[0]*n1[0]+m[1]*n1[1];
  return [p[0]+m[0]*d/c,p[1]+m[1]*d/c]});
// Dak met een overstek van 0,3 m: kraag van 45 graden onder de goot, daarboven dezelfde dakvlakken.
const eaves=(poly,over,z0,top,planes)=>trim(hull([...at(poly,z0-.85),...at(over,z0-.55),...at(over,top)]),planes);
const WV=9.83,RV=WV/2;

// Schip (1953; BAG u = 0 tot 15,9 tegen de koorgevel, v = 0 tot 9,83): zadeldak met de goot op NAP +40,9 (AHN 40,85-41,1,
// 3D BAG 40,8) en helling 1,53 (AHN 1,50-1,53, 3D BAG 56,5 graden), nok op NAP +48,42 (AHN 48,2-48,5, 3D BAG 48,55);
// pannendak met een overstek van 0,3 m. Het schip loopt in het westen tegen de toren.
const NU1=16.0,NE=40.9,NK=1.53,NR=NE+NK*RV;
const nPlanes=[[0,NK,NE],[0,-NK,NE+NK*WV]];
const nave=union([trim(prism(rect(0,0,NU1,WV),B,NR+1),nPlanes),eaves(rect(0,0,NU1,WV),rect(0,-.3,NU1,WV+.3),NE,NR+1,nPlanes)]);

// Koor (15e eeuw; BAG u = 15,9 tot 30,55): even breed als het schip maar veel hoger, met een driezijdige sluiting vanaf
// u = 26,85 (BAG: oostzijde u = 30,55 van v = 2,61 tot 7,52, hier symmetrisch op v = 2,46-7,37). Zadeldak met de goot op
// NAP +44,4 (AHN 44,44-44,5, 3D BAG 44,2-44,5) en helling 1,64 (AHN 1,64-1,69, 3D BAG 57,5-58,3 graden), nok op NAP +52,46
// (AHN 52,3-52,5); de nok loopt tot u = 27,2 (AHN 27,0-27,5, 3D BAG 27,4), daarvandaan een steil leien schild op elke zijde
// van de sluiting (3D BAG 62-66 graden). Goot met 0,3 m overstek.
const CU0=15.9,CU1=26.85,EU=30.55,AV=2.46,CE=44.4,CK=1.64,CR=CE+CK*RV,AU=27.2;
const PC=[[CU0,0],[CU1,0],[EU,AV],[EU,WV-AV],[CU1,WV],[CU0,WV]];
const apex=[AU,RV,CR];
const cPlanes=[[0,CK,CE],[0,-CK,CE+CK*WV],facet(PC[1],PC[2],CE,apex),facet(PC[2],PC[3],CE,apex),facet(PC[3],PC[4],CE,apex)];
const cOver=grow(PC,.3);cOver[0][0]=CU0;cOver[5][0]=CU0;
const choir=union([trim(prism(PC,B,CR+1),cPlanes),eaves(PC,cOver,CE,CR+1,cPlanes)]);
// Plint van het koor: 0,3 m voor de gevel tot NAP +35,0 met een afgeschuinde bovenkant (foto's Commons 2015 en RCE 20288870).
const plinth=hull([...at(grow(PC,.3),B),...at(grow(PC,.3),34.7),...at(PC,35.0)]);

// Westgevel van het koor boven het schipdak: topgevel van 0,6 m die 0,3 m boven het koordak staat, met schouderstukken op de
// goot en een schoorsteen op de top (AHN-piek NAP +53,1 op u = 16,5; foto's Commons 2013 en 2022).
const gable=trim(prism(rect(CU0,0,CU0+.6,WV),CE-1,CR+1),[[0,CK,CE+.3],[0,-CK,CE+CK*WV+.3]]);
const shoulder=(v0,v1,o0,o1)=>hull([...at(rect(CU0,v0,CU0+.8,v1),CE-.85),...at(rect(CU0,o0,CU0+.8,o1),CE-.55),...at(rect(CU0,o0,CU0+.8,o1),CE+.6)]);
const shoulders=union([shoulder(0,.9,-.3,.9),shoulder(WV-.9,WV,WV-.9,WV+.3)]);
const chimney=prism(rect(CU0,RV-.45,CU0+.9,RV+.45),CR-1,53.4);

// Dakkapellen (lucarnes) van 1,0 m met een spits schilddakje: op het zuidvlak van het koor op u = 22,0 en midden op de
// oostelijke zijde van de sluiting (ortho, foto's Commons 2013-2015 en RCE 20288870; AHN-piek NAP +47,1 op de sluiting).
const DZ=46.3,DT=47.3,DP=48.2;
const dormerS=(()=>{const u=22.0,v0=(DZ-CE)/CK;return union([prism(rect(u-.5,v0,u+.5,v0+1.6),DZ-1,DT),
  hull([...at(rect(u-.5,v0,u+.5,v0+1.6),DT-.01),[u,v0+.5,DP]])])})();
const dormerE=(()=>{const f=facet(PC[2],PC[3],CE,apex),k=-f[0],u0=EU-(DZ-CE)/k,v=RV;return union([prism(rect(u0-1.4,v-.5,u0,v+.5),DZ-1,DT),
  hull([...at(rect(u0-1.4,v-.5,u0,v+.5),DT-.01),[u0-.5,v,DP]])])})();

// Toren (BAG: u = -5,93 tot 0, v = 1,36 tot 8,31) tot de goot op NAP +50,0 (AHN 50,1-51,2 op de rand met de overstek; 3D BAG
// 49,8-50,4), met een overstek van 0,3 m. Daarop de ingesnoerde spits: een korte uitgezwenkte voet van de rechthoek op de goot
// naar een achtkant met apothema 2,69 m op NAP +53,4, daarboven de achtkante naald tot NAP +69,0 (AHN: apothema 1,16 m op
// NAP +62,1, helling 5,7, hoogste punt 68,05; de top zelf staat niet in het AHN, foto Commons 2022 geeft circa +70).
const TU0=-5.93,TU1=0,TV0=1.36,TV1=8.31,TZ=50.0,TO=53.4,TA=2.69,TT=69.0;
const tRect=rect(TU0,TV0,TU1,TV1),TCU=(TU0+TU1)/2,TCV=(TV0+TV1)/2,tEave=rect(TU0-.3,TV0-.3,TU1+.3,TV1+.3);
const tower=union([prism(rect(TU0,TV0,.15,TV1),B,TZ),hull([...at(tRect,TZ-.4),...at(tEave,TZ-.05),...at(tEave,TZ+.05)]),
  hull([...at(tEave,TZ+.04),...oct(TCU,TCV,TA,TO)]),hull([...oct(TCU,TCV,TA,TO-.01),[TCU,TCV,TT]])]);

// Noordaanbouw langs het schip (BAG: u = -1,89 tot 16,12, v = 9,83 tot 17,53): plat dak op NAP +37,4 (AHN 37,3-37,5, 3D BAG
// 37,34-37,46) met langs het schip een lagere strook op NAP +36,65 (AHN 36,6-36,7, 3D BAG 36,63).
const A=[[-1.24,12.12],[0,WV],[16.12,WV],[16.12,14.58],[12.07,16.74],[-1.89,17.53]];
const AH=[[-1.24,12.12],[-.3,10.3],[.35,10.3],[.3,11.45],[8.9,11.5],[13.6,13.0],[15.1,14.3],[15.1,15.1],[12.07,16.74],[-1.89,17.53]];
const annex=union([prism(A,B,36.65),prism(AH,B,37.4)]);
// Sacristie tegen het koor (BAG: u = 16,12 tot 20,69, v = 9,83 tot 16,89 met afgeschuinde noordhoeken): zadeldak dwars op het
// koor met de nok op u = 18,4 en NAP +41,2 (AHN 41,0-41,1, 3D BAG 41,2) tot v = 14,7 en daar schilden naar de driezijdige
// noordkant; goot op NAP +37,9 (3D BAG 37,7-38,1, 52-55 graden). Schoorsteen op het noordeinde van de nok (AHN NAP +42,6).
const SP=[[16.12,WV-.5],[20.69,WV-.5],[20.69,16.0],[19.65,16.89],[17.27,16.89],[16.12,16.08]];
const SE=37.9,SR=41.2,SA=[18.4,14.7,SR],SK=(SR-SE)/(20.69-18.4);
const sPlanes=[[SK,0,SE-SK*16.12],[-SK,0,SE+SK*20.69],facet(SP[2],SP[3],SE,SA),facet(SP[3],SP[4],SE,SA),facet(SP[4],SP[5],SE,SA)];
const sacristy=union([trim(prism(SP,B,SR+1),sPlanes),prism(rect(17.95,13.75,18.85,14.65),SR-1,42.6)]);

// Steunberen: 0,9 m breed met een schuine kap. Tussen de vensters van het schip (0,6 m diep, kap op NAP +38,0-38,6) en op de
// zuidwesthoek (tot NAP +39,6-40,3); langs het koor tussen de vensters en op de hoeken (0,6 m diep, kap op NAP +43,0-43,6) en
// op de hoeken van de sluiting (0,8 m diep, langs de deellijn) (foto's Commons 2013-2022).
const buttress=([u,v],n,w,d,z1,z2)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [e,z] of [[d,z1],[-.3,z2]])for(const zz of [B,z])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],zz]);return hull(p)};
const bis=(p,q,r)=>{const n1=unit([q[1]-p[1],p[0]-q[0]]),n2=unit([r[1]-q[1],q[0]-r[0]]);return [n1[0]+n2[0],n1[1]+n2[1]]};
const buttresses=union([
  ...[3.95,7.9,11.85].map(u=>buttress([u,0],S,.9,.6,38.0,38.9)),
  buttress([.45,0],S,.9,.7,39.6,40.6),
  buttress([CU0+.5,0],S,.9,.6,42.0,42.9),
  ...[19.8,23.5].map(u=>buttress([u,0],S,.9,.6,43.0,43.9)),
  buttress([23.5,WV],N,.9,.6,43.0,43.9),
  ...[1,2,3,4].map(i=>buttress(PC[i],bis(PC[i-1],PC[i],PC[i+1]),.9,.8,43.0,44.1))]);

// Vensters, deuren en galmgaten als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is (niet onder de onderkant), zodat het plafond onder 45 graden de muur in loopt en zonder steun
// print.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const box=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
const cuts=[];
// Schip: vier spitsboogvensters van 1,2 m (NAP +36,2 tot +39,8) tussen de steunberen aan de zuidkant (foto's Commons 2013-2022).
for(const u of [1.98,5.93,9.88,13.83])cuts.push(niche([u,0],S,pointed(1.2,36.2,39.8)));
// Koor: drie hoge spitsboogvensters van 1,5 m (NAP +36,3 tot +43,2) in de zuidgevel, aan de noordkant een venster en een
// blinde nis boven de sacristie; in de sluiting het brede oostvenster van 2,0 m en blinde spitsboognissen op de schuine zijden
// (foto's Commons 2013-2015, RCE 20288870).
for(const u of [18.0,21.65,25.2])cuts.push(niche([u,0],S,pointed(1.5,36.3,43.2)));
cuts.push(niche([25.2,WV],N,pointed(1.5,36.3,43.2)),niche([21.9,WV],N,pointed(1.5,36.3,43.2)));
cuts.push(niche(mid(PC[2],PC[3]),E,pointed(2.0,36.9,43.6),.4));
for(const i of [1,3]){const p=PC[i],q=PC[i+1];cuts.push(niche(mid(p,q),[q[1]-p[1],p[0]-q[0]],pointed(1.6,36.0,43.4),.3))}
// Toren: spitsboogdeur van 1,2 m met een venster erboven in de westgevel, en per gevel (west, zuid, noord) twee
// rondboogvormige galmgaten van 0,6 m (NAP +46,9 tot +49,1) (foto's Commons 2013 en 2022).
cuts.push(niche([TU0,TCV],W,pointed(1.2,34.1,36.6),.5),niche([TU0,TCV],W,pointed(1.0,37.0,39.4),.35));
for(const [p,n] of [[[TU0,TCV],W],[[TCU,TV0],S],[[TCU,TV1],N]])for(const s of [-.55,.55]){const a=unit(n),t=[-a[1],a[0]];
  cuts.push(niche([p[0]+s*t[0],p[1]+s*t[1]],n,round(.6,46.9,49.1),.35))}
// Noordaanbouw en sacristie: rechthoekige vensters van 1,2 en 0,9 m (foto's Commons 2008 en 2013).
{const p=A[5],q=A[4],L=Math.hypot(q[0]-p[0],q[1]-p[1]),d=[(q[0]-p[0])/L,(q[1]-p[1])/L],n=[d[1],-d[0]].map(x=>-x);
  for(const s of [2.5,5.5,8.5,11.5])cuts.push(niche([p[0]+d[0]*s,p[1]+d[1]*s],n,box(1.2,34.4,36.4),.3))}
for(const v of [11.8,14.3])cuts.push(niche([20.69,v],E,box(.9,34.4,36.2),.3));

const solid=union([nave,choir,plinth,gable,shoulders,chimney,dormerS,dormerE,tower,annex,sacristy,buttresses]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1,0 m buiten de gevels (modelcoördinaten): voor de toren, langs de zuidgevel tussen de steunberen,
// rond de sluiting, langs het koor en de sacristie aan de noordkant, en buiten de noordaanbouw.
const gp=[[-6.7,3],[-6.7,7],[1.98,-1.0],[9.88,-1.0],[18.0,-1.0],[25.2,-1.0],[29.6,.4],[31.4,RV],[29.6,9.4],[24.0,10.7],[-2.6,15],[6,18.2],[18.4,17.7]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Hervormde Kerk Groesbeek',origin:O,xAxis:axis,groundOffsetMetres:-.15,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0241100000020320'],
  description:'Hervormde kerk in Groesbeek: het hoge 15e-eeuwse koor met driezijdige sluiting, steil leien dak met schilden, steunberen, plint, dakkapellen en spitsboogvensters als nissen; het lagere schip van 1953 met pannendak, steunberen en vier spitsboogvensters; de westtoren met galmgaten en een ingesnoerde achtkante naaldspits; aan de noordkant een platte aanbouw en een sacristie met schilddak en schoorsteen; oorsprong in het schip, x-as langs de nok naar het oosten.',
  realWorld:{groundNapM:G0,groundWestNapM:34.0,naveEavesNapM:NE,naveRidgeNapM:+NR.toFixed(2),choirEavesNapM:CE,choirRidgeNapM:+CR.toFixed(2),towerEavesNapM:TZ,spireOctagonNapM:TO,spireTopNapM:TT,annexRoofNapM:37.4,sacristyRidgeNapM:SR,churchM:[EU,WV],towerM:[TU1-TU0,TV1-TV0],built:'toren 14e eeuw, koor 15e eeuw, schip 1953'},
  sources:['https://reliwiki.nl/index.php/Groesbeek,_Kerkstraat_18_-_Protestantse_Kerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/18171','https://monumentenregister.cultureelerfgoed.nl/monumenten/18169','https://www.openstreetmap.org/way/275722121','https://commons.wikimedia.org/wiki/File:Nederlands_Hervormde_kerk,_Groesbeek_P1500513.jpg','https://commons.wikimedia.org/wiki/File:Protestantse_Kerk,_Groesbeek_(7).JPG','https://commons.wikimedia.org/wiki/File:Protestantse_Kerk,_Groesbeek_(3).JPG','https://commons.wikimedia.org/wiki/File:Groesbeek_N.H._kerk.JPG','https://commons.wikimedia.org/wiki/File:Exterieur_OVERZICHT_ZUIDOOST_GEVEL_-_Groesbeek_-_20288870_-_RCE.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0241100000020320','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
