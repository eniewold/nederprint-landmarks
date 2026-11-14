import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde kerk in Gelselaar (gemeente Berkelland), gemeentelijk monument. Waterstaatskerk uit 1841 op de plaats van een kapel
// van circa 1440: een eenbeukige zaalkerk van baksteen onder een zadeldak met een driezijdige sluiting aan de oostkant, lisenen
// langs de langsgevels, spitsboogvensters, een portaal met fronton aan de zuidkant en een westgevel met middenrisaliet waarop de
// kleine toren staat, met een ingesnoerde naaldspits (Wikipedia, Reliwiki; foto's Commons 2013, RCE 20076881 en Reliwiki).
// Eén BAG-pand (1859100000803134) voor alles.
// Gebouwstelsel: u langs de as naar het oosten (-0,1 graden in RD: BAG-langsgevels -0,10 en -0,11 graden, AHN-nok evenwijdig),
// v 90 graden linksom (noord); (u, v) = (0, 0) op de zuidwesthoek, RD 232782,98 / 465132,36. De oorsprong van het model ligt
// op (u, v) = (9,7, 4,97) in het schip. Hoogtes in NAP; het maaiveld ligt op NAP +15,30 voor de westgevel, +15,36 langs de
// zuidgevel, +15,37 langs de noordgevel en +15,41 achter de sluiting (AHN dtm_05m); het model staat op NAP +15,36.
const slug='hervormde-kerk-gelselaar',deg=-0.1,rad=deg*Math.PI/180,G0=15.36,B=G0-.3,U0=9.7,V0=4.97;
const C0=[232782.98,465132.36],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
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
// Convexe veelhoek (tegen de klok in) d naar buiten verschoven.
const grow=(poly,d)=>poly.map((p,i)=>{const a=poly[(i+poly.length-1)%poly.length],b=poly[(i+1)%poly.length];
  const n1=unit([p[1]-a[1],a[0]-p[0]]),n2=unit([b[1]-p[1],p[0]-b[0]]),m=unit([n1[0]+n2[0],n1[1]+n2[1]]),c=m[0]*n1[0]+m[1]*n1[1];
  return [p[0]+m[0]*d/c,p[1]+m[1]*d/c]});
// Dak met een overstek van 0,3 m: kraag van 45 graden onder de goot, daarboven dezelfde dakvlakken.
const eaves=(poly,over,z0,top,planes)=>trim(hull([...at(poly,z0-.85),...at(over,z0-.55),...at(over,top)]),planes);

// Kerk (BAG: u = 0 tot 19,42, v = 0 tot 9,94): rechthoekig schip met een driezijdige sluiting vanaf u = 16,57 (BAG-hoeken
// 2,82-2,90 m schuin, oostzijde u = 19,42 van v = 2,88 tot 7,09). Zadeldak met de nok op v = 4,97 en NAP +27,25 (AHN: vlakken
// met helling 0,99 zuid en 0,97 noord, nok 27,2-27,3; 3D BAG: helling 0,99-1,01, nok 27,27-27,31); hier helling 0,98 en goot op
// NAP +22,38 (AHN-vlakken 22,31 en 22,52 op de muren) met een overstek van 0,3 m (gootlijst). De nok eindigt op u = 16,5
// (AHN 16,5-17,0, 3D BAG 16,3); vanaf daar een schild op elke zijde van de sluiting (3D BAG 54-58 graden).
const WV=9.94,CU=16.57,EU=19.42,CH=2.85,RV=WV/2,RZ=27.25,K=.98,EZ=RZ-K*RV,AU=16.5;
const P=[[0,0],[CU,0],[EU,CH],[EU,WV-CH],[CU,WV],[0,WV]];
const facet=(p,q)=>{const n=unit([q[1]-p[1],p[0]-q[0]]),d=n[0]*(p[0]-AU)+n[1]*(p[1]-RV);return edgePlane(p,n,EZ,(RZ-EZ)/d)};
const roofPlanes=[[0,K,EZ],[0,-K,EZ+K*WV],facet(P[1],P[2]),facet(P[2],P[3]),facet(P[3],P[4])];
const over=grow(P,.3);over[0][0]=0;over[5][0]=0;
const body=union([trim(prism(P,B,RZ+1),roofPlanes),eaves(P,over,EZ,RZ+1,roofPlanes)]);

// Westgevel: de topgevel staat 0,35 m boven het dak en 0,6 m dik; op de hoeken schouderstukken van 0,8 m tot 0,6 m boven de
// goot (foto's Commons 2013 en Reliwiki). In het midden een risaliet van 0,25 m zo breed als de toren, van het maaiveld tot
// in de toren (foto's Reliwiki en ansichtkaart).
const gable=trim(prism(rect(0,0,.6,WV),EZ-1,RZ+1),[[0,K,EZ+.35],[0,-K,EZ+K*WV+.35]]);
const shoulder=(v0,v1,o0,o1)=>hull([...at(rect(0,v0,.8,v1),EZ-.85),...at(rect(0,o0,.8,o1),EZ-.55),...at(rect(0,o0,.8,o1),EZ+.6)]);
const shoulders=union([shoulder(0,.9,-.3,.9),shoulder(WV-.9,WV,WV-.9,WV+.3)]);

// Toren (AHN-DSM: u = 0 tot 3,0, v = 3,4 tot 6,6; 3D BAG u tot 2,9) op de westgevel, 3,2 m breed en met het risaliet 3,25 m
// diep, tot de goot op NAP +29,45 (AHN 29,6-29,9 op de rand met de overstek; ansichtkaart: 14,2 m boven het maaiveld). Daarop
// de ingesnoerde naaldspits: een vierkante voet die 0,3 m overkraagt en naar een achtkant met apothema 0,55 m op NAP +31,0
// loopt, daarboven de achtkante naald tot NAP +35,5 (3D BAG 35,82 met de top van het kruis; de leien naald staat grotendeels
// niet in het AHN, verhoudingen van ansichtkaart en foto Reliwiki; de windhaan en de ster zijn te dun om te printen).
const TU0=-.25,TU1=3.0,TV0=RV-1.6,TV1=RV+1.6,TZ=29.45,TO=31.0,TA=.55,TT=35.5;
const tRect=rect(TU0,TV0,TU1,TV1),TCU=(TU0+TU1)/2,TCV=RV,tEave=rect(TU0-.3,TV0-.3,TU1+.3,TV1+.3);
const tower=union([prism(tRect,B,TZ),hull([...at(tRect,TZ-.3),...at(tEave,TZ-.05),...at(tEave,TZ+.05)]),
  hull([...at(tEave,TZ+.04),...oct(TCU,TCV,TA,TO)]),hull([...oct(TCU,TCV,TA,TO-.01),[TCU,TCV,TT]])]);

// Zuidportaal (BAG: u = 9,13 tot 11,88, tot v = -1,73): zadeldak dwars op het schip met een fronton naar het zuiden, nok op
// u = 10,5 en NAP +19,05 (AHN 19,0-19,1), goot op NAP +18,2 (AHN 17,9-18,3; foto Commons 2013).
const PU0=9.13,PU1=11.88,PV0=-1.73,PC=(PU0+PU1)/2,PZ=19.05,PE=18.2,PK=(PZ-PE)/(PC-PU0);
const porch=trim(prism(rect(PU0,PV0,PU1,.3),B,PZ+1),[[PK,0,PE-PK*PU0],[-PK,0,PE+PK*PU1]]);

// Lisenen (foto's RCE 20076881 en Commons 2013, perspectief teruggerekend op de BAG-gevel): een paar om elk venster op
// u = 2,4/4,8, 7,25/9,65 en 12,1/14,5, en op de westhoeken; 0,7 m breed en 0,25 m voor de gevel tot in de gootkraag.
const lis=(u,side)=>prism(side<0?rect(u-.35,-.25,u+.35,.1):rect(u-.35,WV-.1,u+.35,WV+.25),B,EZ-.6);
const pilasters=union([...[.35,2.4,4.8,7.25,9.65,12.1,14.5].flatMap(u=>[lis(u,-1),lis(u,1)])]);

// Vensters, deuren en galmgaten als blinde nissen; het profiel (s, z boven het maaiveld) op het gevelvlak wordt aan de
// achterkant evenveel verlaagd als de nis diep is (niet onder de onderkant), zodat het plafond onder 45 graden de muur in loopt
// en zonder steun print.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const disc=(d,zc)=>Array.from({length:12},(_,k)=>{const t=k*Math.PI/6;return [d/2*Math.cos(t),zc+d/2*Math.sin(t)]});
const box=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(G0+z+dz,B+.05)]);return hull(p)};
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
const cuts=[];
// Langsgevels: drie spitsboogvensters van 1,3 m (2,0-6,1 m) per kant (foto RCE 20076881; de noordkant gelijk genomen).
for(const u of [3.6,8.45,13.3]){cuts.push(niche([u,0],S,pointed(1.3,2.0,6.1)),niche([u,WV],N,pointed(1.3,2.0,6.1)))}
// Sluiting: een groot spitsboogvenster van 1,6 m op elke schuine zijde, een blind venster van 1,4 m in de oostzijde.
for(const i of [1,3]){const p=P[i],q=P[i+1];cuts.push(niche(mid(p,q),[q[1]-p[1],p[0]-q[0]],pointed(1.6,2.0,6.2)))}
cuts.push(niche(mid(P[2],P[3]),E,pointed(1.4,2.2,6.0),.3));
// Westgevel: spitsboogvensters van 1,3 m naast het risaliet, de rondboogdeur van 1,6 m met bovenlicht en het oculus van 0,9 m
// in het risaliet (foto Reliwiki).
for(const v of [1.69,8.25])cuts.push(niche([0,v],W,pointed(1.3,2.0,6.1)));
cuts.push(niche([TU0,RV],W,round(1.6,.1,3.4),.55),niche([TU0,RV],W,disc(.9,8.6),.4));
// Portaal: deur van 1,3 m tot 2,5 m in de voorgevel.
cuts.push(niche([PC,PV0],S,box(1.3,.1,2.5),.3));
// Toren: galmgaten van 1,0 m (NAP +27,4 tot +28,6) op alle vier zijden (foto's Commons 2013 en Reliwiki).
for(const [p,n] of [[[TU0,TCV],W],[[TCU,TV0],S],[[TCU,TV1],N],[[TU1,TCV],E]])cuts.push(niche(p,n,box(1.0,27.4-G0,28.6-G0),.35));

const solid=union([body,gable,shoulders,tower,porch,pilasters]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,9 m buiten de gevels (modelcoördinaten): voor de westgevel, langs de zuidgevel en voor het portaal,
// achter de sluiting en langs de noordgevel.
const gp=[[-1.0,1.7],[-1.0,8.2],[3.6,-.9],[13.3,-.9],[10.5,-2.5],[17.6,.6],[20.2,4.97],[17.6,9.3],[3.6,10.85],[8.45,10.85],[13.3,10.85]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Hervormde kerk Gelselaar',origin:O,xAxis:axis,groundOffsetMetres:-.45,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1859100000803134'],
  description:'Hervormde kerk (waterstaatskerk, 1841) in Gelselaar: eenbeukige zaalkerk onder een zadeldak met gootlijst en een driezijdige sluiting met schilden, lisenen en spitsboogvensters als nissen, het zuidportaal met fronton, en de westgevel met topgevel, schouderstukken en middenrisaliet met deur en oculus, waarop de kleine toren met galmgaten en een ingesnoerde achtkante naaldspits staat; oorsprong in het schip, x-as langs de nok naar het oosten.',
  realWorld:{groundNapM:G0,ridgeNapM:RZ,eavesNapM:+EZ.toFixed(2),porchRidgeNapM:PZ,towerEavesNapM:TZ,spireOctagonNapM:TO,spireTopNapM:TT,churchM:[EU,WV],towerM:[TU1-TU0,TV1-TV0],porchM:[+(PU1-PU0).toFixed(2),-PV0],built:1841},
  sources:['https://nl.wikipedia.org/wiki/Hervormde_kerk_(Gelselaar)','https://reliwiki.nl/index.php/Gelselaar,_Driessenweg_10_-_Protestantse_Kerk','https://www.openstreetmap.org/way/269272147','https://commons.wikimedia.org/wiki/File:Gelselaar,_de_Hervormde_kerk_foto3_2013-04-22_10.37.jpg','https://commons.wikimedia.org/wiki/File:Kerk,_exterieur_-_Gelselaar_-_20076881_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Kerk_church_Gelselaar.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1859100000803134','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
