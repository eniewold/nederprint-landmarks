import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Vluchtheuvelkerk in Homoet (gemeente Overbetuwe), Homoetsestraat 19. Kleine neogotische zaalkerk uit 1869 (Reliwiki,
// gemeentelijk monument) op een vluchtheuvel in de uiterwaard: het maaiveld ligt rond de muren op NAP +10,0, de wei eromheen
// op NAP +8,1. Baksteen op een lichte plint onder een zadeldak met een schild aan de westkant (achterzijde); langs de zijgevels
// lisenen tussen vier traveeën met een spitsboogvenster. De oostgevel is de voorgevel: hoekpilasters met een kap, een gevel met
// verhoogde afdekking en in het midden een torentje dat in de gevel staat (schacht met deur, waterlijst, spitsboogvenster en
// een rond venster, kroonlijst) met daarop een houten lantaarn met spitsbogen en een vierzijdige leien spits. Het oorspronkelijke
// torentje is ooit in versoberde vorm vervangen (Reliwiki).
// Gebouwstelsel: u langs de as naar de voorgevel (-26,98 graden in RD, de lange BAG-gevels; de AHN-nok loopt evenwijdig),
// v 90 graden linksom (noordnoordoost); (u, v) = (0, 0) op de zuidwesthoek van de BAG-contour, RD 182762,028 / 438372,780.
// De oorsprong van het model ligt op (u, v) = (7,9, 4,145) midden in het schip. Hoogtes in NAP.
const slug='vluchtheuvelkerk-homoet',deg=-26.98,rad=deg*Math.PI/180,G0=10.0,B=G0-.3,U0=7.9,V0=4.145;
const C0=[182762.028,438372.780],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
const grow=(poly,d)=>poly.map((p,i)=>{const a=poly[(i+poly.length-1)%poly.length],b=poly[(i+1)%poly.length];
  const n1=unit([p[1]-a[1],a[0]-p[0]]),n2=unit([b[1]-p[1],p[0]-b[0]]),m=unit([n1[0]+n2[0],n1[1]+n2[1]]),c=m[0]*n1[0]+m[1]*n1[1];
  return [p[0]+m[0]*d/c,p[1]+m[1]*d/c]});
// Kraag van 45 graden: van de veelhoek op z0 naar de d verder uitgezette veelhoek op z0 + d, en dan recht omhoog tot z1.
const collar=(poly,d,z0,z1)=>hull([...at(poly,z0),...at(grow(poly,d),z0+d),...at(grow(poly,d),z1)]);

// Schip (BAG 15,80 bij 8,29 m). Dak uit het AHN-DSM (vlakken gefit, rms 0,03-0,04 m): zuid helling 0,784, noord 0,797, schild
// aan de westkant 0,791; dus overal 0,79 met de nok op v = 4,145 op NAP +19,48 (fit 19,48; 3D BAG dak_max 20,0 met de toren)
// en de dakvoet op de muur op NAP +16,21. Het schild begint 4,13 m uit de westgevel. Gootlijst: een kraag van 45 graden die
// 0,3 m uitsteekt (aan de voorgevel niet, daar staat de gevel).
const L=15.8,WV=8.29,RV=WV/2,K=.79,RZ=19.48,EZ=RZ-K*RV;
const P=rect(0,0,L,WV);
const roofPlanes=[[0,K,EZ],[0,-K,EZ+K*WV],[K,0,EZ]];
const over=grow(P,.3);over[1][0]=L;over[2][0]=L;
const cornice=trim(hull([...at(P,EZ-.6),...at(over,EZ-.3),...at(over,RZ+1)]),roofPlanes);
const body=union([trim(prism(P,B,RZ+1),roofPlanes),cornice]);
// Voorgevel met verhoogde afdekking: 0,6 m dik en 0,3 m boven het dakvlak (AHN 17,6-17,7 naast de hoekpilasters).
const gable=trim(prism(rect(L-.6,0,L,WV),B,RZ+1),[[0,K,EZ+.3],[0,-K,EZ+.3+K*WV]]);
// Hoekpilasters aan de voorgevel (foto's): 0,9 m in het vierkant, 0,25 m voor beide gevels, tot NAP +17,2 met een kap die
// uitloopt in een lage piramide tot NAP +17,75 (AHN 17,6-17,7).
const pilasters=[];
for(const [v0,v1] of [[-.25,.65],[WV-.65,WV+.25]]){const r=rect(L-.65,v0,L+.25,v1),cu=L-.2,cv=(v0+v1)/2;
  pilasters.push(prism(r,B,17.2),hull([...at(grow(r,.06),17.12),...at(grow(r,.06),17.3),[cu,cv,17.75]]))}
// Lisenen langs de zijgevels (foto's Commons 2 en 8: vier gelijke traveeën, een lisene op elke traveegrens): 0,6 m breed,
// 0,3 m voor de gevel, tot onder de gootlijst met een schuine afdekking van 45 graden. Op de westhoeken een hoekpijler die
// 0,3 m voor beide gevels staat.
const bay=L/4,lis=[];
const lisene=(u,side)=>{const s=side<0?-1:1,v0=side<0?0:WV,f=[[u-.3,v0+s*.3],[u+.3,v0+s*.3]],b=[[u-.3,v0-s*.05],[u+.3,v0-s*.05]];
  return hull([...at([...f,...b],B),...at(f,EZ-.9),...at(b,EZ-.6)])};
for(const k of [1,2,3])lis.push(lisene(k*bay,-1),lisene(k*bay,1));
for(const [v0,v1] of [[-.3,.6],[WV-.6,WV+.3]])lis.push(prism(rect(-.3,v0,.6,v1),B,EZ-.6));

// Torentje in de voorgevel (BAG-sprong u = 15,80-16,68, v = 2,881-5,43; AHN-DSM: schacht van u = 13,95 tot de gevel, kroonlijst
// op NAP +20,0-20,15, lantaarn 21,5-21,8, spits 24,0 op een cel van 0,5 m). Schacht van 2,55 bij 2,73 m tot NAP +19,85 met een
// kroonlijst van 0,3 m tot NAP +20,15; een waterlijst van 0,15 m op NAP +13,6 (onder het spitsboogvenster). Daarop de houten
// lantaarn van 1,9 m tot NAP +21,85 met een kroonlijst van 0,15 m, en de vierzijdige spits tot NAP +24,4 (de top boven de
// AHN-cel en de verhouding lantaarn/spits uit de foto's; bol, kruis en haan weggelaten).
const TU0=13.95,TU1=16.68,TV0=2.881,TV1=5.43,TU=(TU0+TU1)/2,TV=(TV0+TV1)/2,TC=20.15,LZ=21.85,TT=24.4;
const TB=rect(TU0,TV0,TU1,TV1),front=rect(L,TV0,TU1,TV1);
const sq=(cu,cv,h)=>rect(cu-h,cv-h,cu+h,cv+h);
const LB=sq(TU,TV,.95);
const tower=union([prism(TB,B,TC-.3),collar(TB,.3,TC-.3,TC),collar(front,.15,13.45,13.6),
  prism(LB,TC-.05,LZ-.15),collar(LB,.15,LZ-.15,LZ),
  hull([...at(sq(TU,TV,1.1),LZ-.01),[TU,TV,TT]])]);

// Vensters, deur en lantaarnbogen als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const seg=(w,z0,z1,rise=.35)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k/6;p.push([r-2*r*t,z1-rise+rise*Math.sin(Math.PI*t)])}return p};
const disc=(d,zc)=>Array.from({length:12},(_,k)=>{const t=k*Math.PI/6;return [d/2*Math.cos(t),zc+d/2*Math.sin(t)]});
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Zijgevels: per travee een spitsboogvenster van 1,0 m (NAP +12,4 tot +15,3; Commons 2, 7 en 8, geschaald op dakvoet en kroonlijst).
for(let k=0;k<4;k++){const u=(k+.5)*bay;cuts.push(niche([u,0],S,pointed(1.0,12.4,15.3)),niche([u,WV],N,pointed(1.0,12.4,15.3)))}
// Toren: de deur van 1,3 m onder een segmentboog (tot NAP +12,3), het spitsboogvenster van 1,1 m (NAP +13,9 tot +16,6) en het
// ronde venster van 0,8 m (NAP +17,9) in de voorzijde; op elke zijde van de lantaarn een spitsboog van 0,9 m (NAP +20,4 tot +21,5).
cuts.push(niche([TU1,TV],E,seg(1.3,B+.3,12.3),.4),niche([TU1,TV],E,pointed(1.1,13.9,16.6)),niche([TU1,TV],E,disc(.8,17.9),.3));
for(const [p,n] of [[[TU-.95,TV],W],[[TU+.95,TV],E],[[TU,TV-.95],S],[[TU,TV+.95],N]])cuts.push(niche(p,n,pointed(.9,20.4,21.5),.3));

const solid=union([body,gable,...pilasters,...lis,tower]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,8 m buiten de gevels op de vluchtheuvel (AHN 9,9-10,0), in modelcoördinaten.
const gp=[[2,-.8],[6,-.8],[10,-.8],[14,-.8],[2,WV+.8],[6,WV+.8],[10,WV+.8],[14,WV+.8],[-.8,2],[-.8,6.3],[17.4,TV],[16.8,1.3],[16.8,7]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Vluchtheuvelkerk Homoet',origin:O,xAxis:axis,groundOffsetMetres:-.5,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1734101000028395'],
  description:'Vluchtheuvelkerk (1869) aan de Homoetsestraat in Homoet: kleine neogotische zaalkerk op een vluchtheuvel, onder een zadeldak met een schild aan de westkant, lisenen en spitsboogvensters als nissen langs de zijgevels, en een voorgevel met hoekpilasters en een torentje in de gevel met deur, waterlijst, spitsboogvenster, rond venster en kroonlijst, een houten lantaarn met spitsbogen en een vierzijdige spits; oorsprong in het schip, x-as langs de nok naar de voorgevel (oostzuidoost).',
  realWorld:{groundNapM:G0,baseNapM:B,ridgeNapM:RZ,eavesNapM:+EZ.toFixed(2),roofSlope:K,towerCorniceNapM:TC,lanternTopNapM:LZ,spireTopNapM:TT,churchM:[L,WV],towerM:[+(TU1-TU0).toFixed(2),+(TV1-TV0).toFixed(2)],built:1869},
  sources:['https://reliwiki.nl/index.php/Homoet,_Homoetsestraat_19_-_Vluchtheuvelkerk','https://www.openstreetmap.org/way/297043209','https://commons.wikimedia.org/wiki/Category:Homoet','https://commons.wikimedia.org/wiki/File:Homoet-Hervormde_Kerk_(2).jpg','https://commons.wikimedia.org/wiki/File:Homoet-Hervormde_Kerk_(7).jpg','https://commons.wikimedia.org/wiki/File:Homoet,_de_Nederlands_Hervormde_Vluchtelingenkerk_GM1734-0151_IMG_8451_2021-03-24_08.44.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1734101000028395','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
