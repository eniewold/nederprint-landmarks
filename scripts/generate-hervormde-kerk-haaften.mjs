import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde Kerk in Haaften (gemeente West Betuwe), gemeentelijk monument. Vroeg-neogotische dorpskerk uit 1851 naar ontwerp
// van A.M.A. Gulden, op de kruin van de Waalbandijk (Waalbandijk 291): een zaalkerk van baksteen onder een zadeldak met een
// driezijdige sluiting aan de westkant, steunberen met torentjes en spitse pinakels langs de gevels, en aan de oostkant een
// voorgevel met een middentoren: een onderbouw met hoekberen en pinakels, een klokverdieping met galmgaten en wijzerplaten,
// een kantelen-borstwering met hoekpinakels en een achtkante naaldspits (Reliwiki; foto's Commons/RCE 20095002, 20095004,
// 20095005, 20095006 en 'Haaften NH Kerk.jpg'). Aan de westkant een lager consistoriegebouw met schilddak, met de kerk
// verbonden door een platte tussenbouw, en aan de noordkant een klein portaal. Eén BAG-pand (0304100000004931) voor alles.
// Gebouwstelsel: u langs de as naar het oosten (-2,04 graden in RD: BAG-langsgevels -2,03 en -2,04 graden, AHN-nok evenwijdig),
// v 90 graden linksom (noord); (u, v) = (0, 0) op de zuidgevel, RD 143091,99 / 424867,58. De oorsprong van het model ligt op
// (u, v) = (5, 6,925) in het schip. Hoogtes in NAP. De kerk staat op de dijk: het maaiveld (AHN dtm_05m) ligt op NAP +7,9 tot
// +8,1 langs de zuid- en oostgevel, +7,5 op het terras aan de noordkant, +7,2 tot +7,4 rond het consistoriegebouw en loopt bij de
// noordwesthoek af tot +6,6 (en voor het noordportaal tot +5,6). Het model staat op NAP +7,3 (laagste maaiveldpunt) en de voet
// loopt door tot NAP +6,0, zodat ook de lage noordwestkant op het maaiveld staat.
const slug='hervormde-kerk-haaften',deg=-2.04,rad=deg*Math.PI/180,G0=7.3,B=6.0,U0=5,V0=6.925;
const C0=[143091.99,424867.58],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
// Dakvlak dat op de lijn door p0 met buitennormaal n op hoogte e begint en met helling k naar binnen oploopt.
const edgePlane=(p0,n,e,k)=>{const [nu,nv]=unit(n);return [-k*nu,-k*nv,e+k*(nu*p0[0]+nv*p0[1])]};
// Convexe veelhoek (tegen de klok in) d naar buiten verschoven.
const grow=(poly,d)=>poly.map((p,i)=>{const a=poly[(i+poly.length-1)%poly.length],b=poly[(i+1)%poly.length];
  const n1=unit([p[1]-a[1],a[0]-p[0]]),n2=unit([b[1]-p[1],p[0]-b[0]]),m=unit([n1[0]+n2[0],n1[1]+n2[1]]),c=m[0]*n1[0]+m[1]*n1[1];
  return [p[0]+m[0]*d/c,p[1]+m[1]*d/c]});
const sq=(cu,cv,h)=>rect(cu-h,cv-h,cu+h,cv+h);
// Dak met een overstek: kraag van 45 graden onder de goot, daarboven dezelfde dakvlakken.
const eaves=(poly,over,z0,top,planes,d=.3)=>trim(hull([...at(poly,z0-d-.3),...at(over,z0-.3),...at(over,top)]),planes);
// Vierkant torentje (steunbeer of hoekbeer) van w breed, gedraaid over ang, tot zt met een achtkante pinakel tot zp.
const turret=([cu,cv],ang,w,zt,zp)=>{const c=Math.cos(ang),s=Math.sin(ang),h=w/2;
  const corners=[[-h,-h],[h,-h],[h,h],[-h,h]].map(([a,b])=>[cu+a*c-b*s,cv+a*s+b*c]);
  const oct=Array.from({length:8},(_,i)=>{const t=ang+Math.PI/8+i*Math.PI/4,r=h/Math.cos(Math.PI/8)*.999;return [cu+r*Math.cos(t),cv+r*Math.sin(t),zt-.01]});
  return union([prism(corners,B,zt),hull([...oct,[cu,cv,zp]])])};

// Schip met driezijdige sluiting (BAG: zuidgevel v = 0, noordgevel v = 13,85, oostgevel u = 14,36; de sluiting begint op
// u = -3,88 en heeft een westzijde op u = -7,89 van v = 3,88 tot 9,97 met schuine zijden van 5,6 m). Zadeldak met de nok op
// v = 6,925 en NAP +23,61 (AHN-vlak noord: helling 0,825, op de muur NAP +17,83; nok AHN 23,6-23,7, 3D BAG 23,69-23,74); goot
// op NAP +17,9 met een gootlijst van 0,3 m. De sluiting heeft schilden: west helling 0,9 (AHN 19,8 op u = -6, 21,6 op u = -4,
// nok bereikt rond u = -1,6), schuine zijden 0,87 (AHN-vlak zuidwest 0,866). Aan de oostkant een topgevel.
const WV=13.85,CU=-3.88,WU=-7.89,EU=14.36,DV=3.88,RV=WV/2,K=.825,EZ=17.9,RZ=EZ+K*RV;
const P=[[CU,0],[EU,0],[EU,WV],[CU,WV],[WU,WV-DV],[WU,DV]];
const roofPlanes=[[0,K,EZ],[0,-K,EZ+K*WV],edgePlane(P[3],[P[4][1]-P[3][1],P[3][0]-P[4][0]],EZ,.87),edgePlane(P[4],W,EZ,.9),edgePlane(P[5],[P[0][1]-P[5][1],P[5][0]-P[0][0]],EZ,.87)];
const over=grow(P,.3);over[1][0]=EU;over[2][0]=EU;
const body=union([trim(prism(P,B,RZ+1),roofPlanes),eaves(P,over,EZ,RZ+1,roofPlanes)]);
// Oostgevel: de topgevel staat 0,35 m boven het dak en is 0,6 m dik (foto's RCE 20095004 en 'Haaften NH Kerk.jpg').
const gable=trim(prism(rect(EU-.6,0,EU,WV),EZ-1,RZ+1),[[0,K,EZ+.35],[0,-K,EZ+K*WV+.35]]);

// Toren (BAG: voor de oostgevel uit tot u = 15,33, van v = 4,52 tot 9,32; AHN-DSM: borstwering NAP +29,8-30,7 over
// u = 11,1-15,0, pinakels van de onderbouw NAP +25-27 op de hoeken van het BAG-vierkant, spits tot boven NAP +37,5 bij
// u = 12,9). Onderbouw van 4,8 m met hoekberen tot NAP +24,9, met een spitsboogfries als kraag; de hoekberen gaan als torentjes
// van 0,9 m door tot NAP +25,7 met pinakels tot NAP +27,6. Daarboven een waterlijst van 45 graden naar de klokverdieping van
// 3,9 m tot NAP +29,35, de kraag van de borstwering (0,3 m), de kantelen (ring van 0,9 m tot NAP +30,3, kantelen en
// tussenruimtes 0,9 m, loopvlak NAP +29,75), hoekpinakels tot NAP +31,9 en de achtkante naaldspits tot NAP +38,8
// (verhoudingen uit RCE 20095002 en 20095006; de top van de leien naald staat niet in het AHN).
const TU=12.93,TV=RV,TL=24.9,TZ=29.35,TW=29.75,TP=30.3,TT=38.8;
const lower=rect(TU-2.4,TV-2.4,EU+.97,TV+2.4),upper=sq(TU,TV,1.95),top=sq(TU,TV,2.25);
const frieze=hull([...at(lower,TL-.6),...at(grow(lower,.2),TL-.4),...at(grow(lower,.2),TL)]);
const tower=union([prism(lower,B,TL),frieze,hull([...at(grow(lower,.2),TL-.01),...at(upper,TL+.65)]),prism(upper,TL,TZ),
  hull([...at(upper,TZ-.3),...at(top,TZ),...at(top,TP)])]);
const inner=sq(TU,TV,1.35);
let parapet=tower.subtract(prism(inner,TW,40));
const crenels=[];for(const s of [-.9,.9]){crenels.push(prism(rect(TU+s-.45,TV-2.4,TU+s+.45,TV+2.4),TW,40),prism(rect(TU-2.4,TV+s-.45,TU+2.4,TV+s+.45),TW,40))}
parapet=parapet.subtract(union(crenels));
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(t),cv+r*Math.sin(t),z]});
const spire=hull([...oct(TU,TV,1.45,TW-.01),[TU,TV,TT]]);
const towerTurrets=[];
for(const [du,dv] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
  towerTurrets.push(turret([du<0?TU-2.4+.45:EU+.97-.45,TV+dv*(2.4-.45)],0,.9,25.7,27.6));
  towerTurrets.push(turret([TU+du*(2.25-.45),TV+dv*(2.25-.45)],0,.9,30.75,31.9))}

// Steunberen met torentjes (orthofoto: pinakels op u = 1,2, 5,6 en 9,9; foto's RCE 20095005 en 'Haaften NH Kerk.jpg'):
// 0,9 m breed, 0,6 m voor de gevel, tot NAP +19,4 en pinakels tot NAP +21,0. Hoekberen van 1,0 m op de hoeken van de
// voorgevel en de sluiting, gedraaid langs de bissectrice.
const buttresses=[];
for(const u of [1.2,5.6,9.9]){buttresses.push(turret([u,-.15],0,.9,19.4,21.0),turret([u,WV+.15],0,.9,19.4,21.0))}
for(let i=0;i<6;i++){const p=P[i],a=P[(i+5)%6],b=P[(i+1)%6];
  const n1=unit([p[1]-a[1],a[0]-p[0]]),n2=unit([b[1]-p[1],p[0]-b[0]]),m=unit([n1[0]+n2[0],n1[1]+n2[1]]);
  buttresses.push(turret([p[0]+m[0]*.2,p[1]+m[1]*.2],Math.atan2(m[1],m[0])+Math.PI/4,1.0,19.5,21.3))}

// Consistoriegebouw (BAG: u = -20,22 tot -12,57, v = -0,27 tot 5,58): schilddak met de nok op NAP +13,45 (AHN 13,4,
// 3D BAG 13,49), lange zijden helling 0,84 vanaf de goot op NAP +11,0, steile schilden (helling 1,5; 3D BAG 57 graden), en
// een overstek van 0,3 m. Tussenbouw (BAG: u = -12,57 tot -4,62, v = -0,27 tot 4,53) met een plat dak op NAP +10,55 (AHN
// 10,5-10,6). Noordportaal (BAG: u = -2,95 tot 0,05, v tot 16,72) met een plat dak op NAP +10,5 (3D BAG 10,44-10,58).
const A=rect(-20.22,-.27,-12.57,5.58),AC=(-.27+5.58)/2,AE=11.0,AK=.84,AH=1.5;
const annexPlanes=[[0,AK,AE-AK*-.27],[0,-AK,AE+AK*5.58],[AH,0,AE-AH*-20.22],[-AH,0,AE+AH*-12.57]];
const annex=union([trim(prism(A,B,15),annexPlanes),eaves(A,grow(A,.3),AE,15,annexPlanes)]);
const link=prism(rect(-12.57,-.27,-4.62,4.53),B,10.55);
const PR=rect(-2.95,WV-.2,.05,16.72);
const porch=union([prism(PR,B,10.2),hull([...at(PR,10.0),...at(grow(PR,.2),10.2),...at(grow(PR,.2),10.5)])]);

// Vensters, deuren, galmgaten en wijzerplaten als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de
// achterkant evenveel verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const disc=(d,zc)=>Array.from({length:12},(_,k)=>{const t=k*Math.PI/6;return [d/2*Math.cos(t),zc+d/2*Math.sin(t)]});
const box=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
const cuts=[];
// Langsgevels: vier spitsboogvensters van 1,6 m per kant tussen de steunberen, NAP +9,7 tot +15,5 (foto's RCE 20095005 en
// 20095006); boven het noordportaal begint het venster boven het portaaldak.
for(const u of [-1.34,3.4,7.75,12.1]){cuts.push(niche([u,0],S,pointed(1.6,9.7,15.5)),niche([u,WV],N,pointed(1.6,u<0?10.9:9.7,15.5)))}
// Sluiting: een spitsboogvenster van 2,0 m in de westzijde en van 1,8 m in de schuine zijden (zuidwest boven de tussenbouw).
cuts.push(niche([WU,RV],W,pointed(2.0,9.5,15.6)));
cuts.push(niche(mid(P[3],P[4]),[P[4][1]-P[3][1],P[3][0]-P[4][0]],pointed(1.8,9.7,15.5)));
cuts.push(niche(mid(P[5],P[0]),[P[0][1]-P[5][1],P[5][0]-P[0][0]],pointed(1.8,11.0,15.5)));
// Voorgevel: spitsboogvensters van 1,5 m naast de toren (NAP +9,7 tot +15,5); in de toren de spitsboognis van 2,2 m tot
// NAP +14,7 met daarin de deur van 1,4 m tot NAP +11,4, het oculus van 1,5 m op NAP +19,6, en hoger op elke zijde een
// galmgat van 1,0 m (NAP +25,8 tot +27,4) en een wijzerplaat van 1,3 m op NAP +28,3.
for(const v of [2.6,WV-2.6])cuts.push(niche([EU,v],E,pointed(1.5,9.7,15.5)));
const TF=EU+.97;
cuts.push(niche([TF,TV],E,pointed(2.2,7.9,14.7),.4),niche([TF-.4,TV],E,pointed(1.4,7.9,11.4),.4),niche([TF,TV],E,disc(1.5,19.6),.4));
for(const [p,n] of [[[TU-1.95,TV],W],[[TU+1.95,TV],E],[[TU,TV-1.95],S],[[TU,TV+1.95],N]]){cuts.push(niche(p,n,pointed(1.0,25.8,27.4),.35),niche(p,n,disc(1.3,28.3),.3))}
// Consistoriegebouw: vijf vensters van 0,9 m (NAP +8,3 tot +9,9) in de lange gevels; tussenbouw: twee vensters van 0,9 m en
// de dubbele deur van 1,4 m in de zuidgevel (foto RCE 20095005); noordportaal: rondboogdeur van 1,3 m.
for(const u of [-19.4,-17.9,-16.4,-14.9,-13.4]){cuts.push(niche([u,-.27],S,box(.9,8.3,9.9)),niche([u,5.58],N,box(.9,8.3,9.9)))}
for(const u of [-11.0,-9.6])cuts.push(niche([u,-.27],S,box(.9,8.8,9.7)));
cuts.push(niche([-7.0,-.27],S,box(1.4,7.6,9.9)),niche([-1.45,16.72],N,round(1.3,7.6,9.9)));

const solid=union([body,gable,parapet,spire,...towerTurrets,...buttresses,annex,link,porch]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1,0 m buiten de gevels (modelcoördinaten): langs de zuidgevel, voor de toren en de voorgevel, op het
// noordterras, en voor het consistoriegebouw en de tussenbouw.
const gp=[[2,-.9],[8,-.9],[13,-1],[16.3,2],[16.3,11.5],[3,14.8],[8,14.8],[12.5,14.8],[-21,2.6],[-16.5,-1.0],[-10,-1.0]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Hervormde Kerk Haaften',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0304100000004931'],
  description:'Hervormde Kerk (1851, A.M.A. Gulden) op de Waalbandijk in Haaften: neogotische zaalkerk onder een zadeldak met gootlijst en een driezijdige sluiting met schilden aan de westkant, steunberen met torentjes en pinakels, spitsboogvensters als nissen, en een middentoren in de oostgevel met hoekberen, klokverdieping, kantelen met hoekpinakels en een achtkante naaldspits; daarachter het consistoriegebouw met schilddak, de platte tussenbouw en het noordportaal; oorsprong in het schip, x-as langs de nok naar het oosten.',
  realWorld:{groundNapM:G0,baseNapM:B,ridgeNapM:+RZ.toFixed(2),eavesNapM:EZ,towerLowerNapM:TL,towerEavesNapM:TZ,parapetNapM:TP,spireTopNapM:TT,annexRidgeNapM:13.45,churchM:[+(EU-WU).toFixed(2),WV],towerM:[+(TF-TU+2.4).toFixed(2),4.8],built:1851},
  sources:['https://reliwiki.nl/index.php/Haaften,_Waalbandijk_291_-_Hervormde_Kerk','https://www.openstreetmap.org/way/273659967','https://commons.wikimedia.org/wiki/File:Haaften_NH_Kerk.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_noord-oost_zijde_-_Haaften_-_20095005_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_zuid-oost_zijde_-_Haaften_-_20095006_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_west_zijde_-_Haaften_-_20095004_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur,_anno_1851_-_Haaften_-_20095002_-_RCE.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0304100000004931','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
