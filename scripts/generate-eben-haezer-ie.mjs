import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Gereformeerde kerk Eben Haëzer in Ie (Ee), 1919: kruiskerk met zadeldak over schip en een lager
// dwarsschip met schilden, een topgevel met middenrisaliet, roosvenster en houten dakruiter
// (vierkante groene kast, achtkante lantaarn, koperen koepel), een hoge driezijdig afgeschuinde
// achterbouw onder schilddaken met schoorsteen, lage portalen in de hoeken van schip en dwarsschip
// en een later zalencomplex (lage tussenbouw met plat dak en een zaal onder een zadeldak).
// Stelsel: u langs de nok naar de voorgevel (noordoost), v naar het noordwesten,
// z boven het maaiveld rond de kerk (NAP +0,6 m, AHN-DTM).
const slug='eben-haezer-ie',B=-.3,O=[202616.0,593805.0],axis=[0.71691,0.69717],GROUND=0.6;
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Schip: muren v=-5,66 en +7,34 (BAG 0058100000204705), dakvlakken uit het AHN-DSM (rms 0,16 m):
// helling 1,095 aan beide zijden, nok op v=+0,79 op 12,98 m (NAP +13,58), goot circa 5,85 m.
const S=1.095,RIDGE_V=0.79,RIDGE_Z=12.98;
const naveN=[0,-S,RIDGE_Z+S*RIDGE_V],naveS=[0,S,RIDGE_Z-S*RIDGE_V];
const NV0=-5.66,NV1=7.34,FRONT=14.11,REAR=-9.9;
// Achterbouw: smaller (v -3,35..4,93), muren tot 8,45 m waar de schipvlakken ze snijden, drie
// schildvlakken met dezelfde helling vanaf de achtergevel en de twee afgeschuinde hoeken.
const RE=8.45,R0=[-9.9,4.93],R1=[-10.98,4.93],R2=[-12.73,3.2],R3=[-12.73,-1.56],R4=[-10.98,-3.35],R5=[-9.9,-3.35];
const hip=([px,py],[qx,qy],eave,s)=>{const l=Math.hypot(qx-px,qy-py),nx=(qy-py)/l,ny=-(qx-px)/l;return [-s*nx,-s*ny,eave+s*(nx*px+ny*py)]};
const body=roofed([[FRONT,NV0],[FRONT,NV1],[REAR,NV1],R0,R1,R2,R3,R4,R5,[REAR,NV0]],[naveN,naveS,hip(R1,R2,RE,S),hip(R2,R3,RE,S),hip(R3,R4,RE,S)]);
// Dwarsschip u -6,43..2,25 tot v=10,06 en -8,41: zijvlakken helling 1,05 (nok 10,41 m op u=-2,09),
// schilden aan de koppen helling 1,10 vanaf de goot op 5,85 m.
const TU0=-6.43,TU1=2.25,TV0=-8.41,TV1=10.06,EAVE=5.85,TS=1.05,TH=1.10;
const transept=roofed(rect(TU0,TV0,TU1,TV1),[[TS,0,EAVE-TS*TU0],[-TS,0,EAVE+TS*TU1],[0,-TH,EAVE+TH*TV1],[0,TH,EAVE-TH*TV0]]);
// Portalen in de hoeken voor het dwarsschip: lessenaarsdak tegen het dwarsschip, 3,7 m aflopend naar 2,5 m.
const porchRoof=[[-.55,0,3.7+.55*TU1]];
const porchNW=roofed(rect(TU1-.2,NV1-.2,4.42,TV1),porchRoof),porchSE=roofed(rect(TU1-.2,TV0,4.48,NV0+.2),porchRoof);
// Middenrisaliet van de voorgevel (0,55 m voor de gevel, 7,76 m breed) met een rand 0,45 m boven het dak.
const risalit=roofed(rect(FRONT-.3,-3.04,14.66,4.72),[[0,-S,naveN[2]+.45],[0,S,naveS[2]+.45]]);
// Dakruiter (foto's): vierkante kast 2,66 m tot 14,6 m, kraag onder 45 graden naar een overstek van
// 0,4 m, laag schilddakje, achtkante lantaarn, kroonlijst, achtkante koepel en piek (DSM-top 18,45 m).
const DC=[13.33,0.84],K=1.33;
const sq=(h,z)=>[[DC[0]-h,DC[1]-h,z],[DC[0]+h,DC[1]-h,z],[DC[0]+h,DC[1]+h,z],[DC[0]-h,DC[1]+h,z]];
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4;return [DC[0]+r*Math.cos(a),DC[1]+r*Math.sin(a),z]});
const kast=prism(rect(DC[0]-K,DC[1]-K,14.66,DC[1]+K),10,14.6);
const kraag=hull([...sq(K,14.6),...sq(K+.4,15.0),...sq(K+.4,15.15)]);
const kastdak=hull([...sq(K+.4,15.15),...oct(1.0,15.5)]);
const lantaarn=hull([...oct(1.0,15.3),...oct(1.0,16.95)]);
const kroon=hull([...oct(1.0,16.95),...oct(1.25,17.2),...oct(1.25,17.3)]);
const koepel=hull([...oct(.95,17.3),...oct(.9,17.65),...oct(.7,18.0),...oct(.35,18.3),...oct(.12,18.45),[DC[0],DC[1],19.3]]);
// Schoorsteen bij de achterbouw (DSM 12,5 m, foto boven de nok uit).
const chimney=prism(rect(-10.3,3.9,-9.3,4.9),8,13.0);
// Zalencomplex: zaal u -11,95..-3,1 met zadeldak (nok 6,45 m op u=-7,52, goot 4,0 m), tussenbouw en
// berging met plat dak op 2,9 m.
const ZS=(6.45-4.0)/4.43;
const zaal=roofed(rect(-11.95,-29.9,-3.1,-9.3),[[ZS,0,6.45+ZS*7.52],[-ZS,0,6.45-ZS*7.52]]);
const tussen=union([prism(rect(-14.0,-9.6,-3.1,NV0+.2),B,2.9),prism(rect(-14.0,-14.7,-11.7,-9.4),B,2.9),prism(rect(-3.3,-14.6,-1.67,-11.2),B,2.9)]);
let solid=union([body,transept,porchNW,porchSE,risalit,kast,kraag,kastdak,lantaarn,kroon,koepel,chimney,zaal,tussen]);
// Blinde vensters: convexe vorm [a,z] langs de muurlijn p→q (tegen de klok in, normaal naar binnen) op afstand s.
const cut=(p,q,s,shape,d=.4)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),t=[(q[0]-p[0])/l,(q[1]-p[1])/l],n=[-t[1],t[0]],pts=[];
  for(const [a,z] of shape)for(const dd of [-.15,d])pts.push([p[0]+t[0]*(s+a)+n[0]*dd,p[1]+t[1]*(s+a)+n[1]*dd,z]);return hull(pts)};
const arch=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]]};
const rose=(r,zc)=>[...Array.from({length:13},(_,k)=>{const a=Math.PI+k*Math.PI/12;return [r*Math.cos(a),zc+r*Math.sin(a)]}),[0,zc+1.556*r]];
const at=(p,q,c)=>Math.hypot(c[0]-p[0],c[1]-p[1]);
const cuts=[];
const pair=(p,q,s,w,z0,z1,gap=.3)=>{cuts.push(cut(p,q,s-(w+gap)/2,arch(w,z0,z1)),cut(p,q,s+(w+gap)/2,arch(w,z0,z1)))};
const triple=(p,q,s,w,z0,z1,gap=.3)=>{for(const k of [-1,0,1])cuts.push(cut(p,q,s+k*(w+gap),arch(w,z0,z1)))};
// Voorgevel: rondboogportaal en roosvenster in het risaliet, een hoog venster in elk zijdeel.
const fA=[14.66,-3.04],fB=[14.66,4.72];
cuts.push(cut(fA,fB,at(fA,fB,[14.66,.84]),arch(2.4,0,3.9),.45),cut(fA,fB,at(fA,fB,[14.66,.84]),rose(1.4,7.4),.4));
const sA=[FRONT,NV0],sB=[FRONT,NV1];
for(const v of [-4.35,6.03])cuts.push(cut(sA,sB,v-NV0,arch(.8,1.5,4.6)));
// Zijgevels van het schip: twee paar vensters tussen voorgevel en portaal, een klein paar boven het portaaldak.
const nwA=[FRONT,NV1],nwB=[TU1,NV1],seA=[TU1,NV0],seB=[FRONT,NV0];
for(const u of [7.0,10.5]){pair(nwA,nwB,FRONT-u,.7,1.5,4.9);pair(seA,seB,u-TU1,.7,1.5,4.9)}
// Koppen van het dwarsschip: twee groepen van drie vensters (foto zuidoost- en noordwestzijde).
const tnA=[TU1,TV1],tnB=[TU0,TV1],tsA=[TU0,TV0],tsB=[TU1,TV0];
for(const u of [-4.3,-.1]){triple(tnA,tnB,TU1-u,.6,1.4,4.8);triple(tsA,tsB,u-TU0,.6,1.4,4.8)}
// Portalen: deur in de buitenzijde.
cuts.push(cut([4.42,TV1],[TU1,TV1],1.1,arch(1.2,0,2.3),.35),cut([TU1,TV0],[4.48,TV0],1.1,arch(1.2,0,2.3),.35));
// Achterste travee van het schip (noordwest): deur en een venster erboven.
const rnA=[TU0,NV1],rnB=[REAR,NV1];
cuts.push(cut(rnA,rnB,1.7,arch(1.0,0,2.3),.35),cut(rnA,rnB,1.7,arch(.8,3.4,5.1)));
// Achterbouw: spitsboogvensters in de achtergevel en beide schuine zijden, vensters op de verdieping.
for(const [p,q] of [[R1,R2],[R2,R3],[R3,R4]]){const l=Math.hypot(q[0]-p[0],q[1]-p[1]);cuts.push(cut(p,q,l/2,arch(1.3,1.4,5.2)),cut(p,q,l/2,arch(.9,5.9,7.6)))}
// Zaal: vensters in de lange gevels (geschat).
const zA=[-3.1,-29.9],zB=[-3.1,-9.3],zC=[-11.95,-9.3],zD=[-11.95,-29.9];
for(const s of [2.5,6.5,10.5,14]){cuts.push(cut(zA,zB,s,arch(1.2,.9,2.9),.35),cut(zC,zD,s+4.5,arch(1.2,.9,2.9),.35))}
// Lantaarn: blinde boogopeningen in alle acht zijden; kast: een nis in elke zichtbare zijde.
const lo=Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4;return [DC[0]+Math.cos(a),DC[1]+Math.sin(a)]});
for(let k=0;k<8;k++)cuts.push(cut(lo[k],lo[(k+1)%8],at(lo[k],lo[(k+1)%8],lo[(k+1)%8])/2,arch(.5,15.6,16.75),.25));
const kq=[[DC[0]-K,DC[1]-K],[14.66,DC[1]-K],[14.66,DC[1]+K],[DC[0]-K,DC[1]+K]];
for(const i of [0,1,2])cuts.push(cut(kq[i],kq[i+1],at(kq[i],kq[i+1],kq[i+1])/2,arch(.9,13.4,14.4),.25));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Eben Haëzer Ie',origin:O,xAxis:axis,groundOffsetMetres:-.3,replacesBuildings:['NL.IMBAG.Pand.0058100000204705'],description:'Gereformeerde kruiskerk uit 1919 met topgevel, roosvenster en houten dakruiter, hoge afgeschuinde achterbouw en later zalencomplex; oorsprong op de as van het schip 2,1 m voor het midden van het dwarsschip, x langs de nok naar de voorgevel (noordoost).',realWorld:{groundNapM:GROUND,eaveNapM:6.45,naveRidgeNapM:13.58,roofSlope:1.095,transeptRidgeNapM:11.0,rearEaveNapM:9.05,turretBoxTopNapM:15.2,turretDomeTopNapM:19.05,turretTipNapM:19.9,lengthM:27.4,naveWidthM:13.0,transeptWidthM:18.5},sources:['https://www.reliwiki.nl/index.php/Ee,_Stienfeksterwei_15_-_Eben_Ha%C3%ABzer','https://commons.wikimedia.org/wiki/File:Eben_Ha%C3%ABzer_Kerk_Religieus_Erfgoed_in_Frysl%C3%A2n,_17-08-1989,_signatuur_57423.jpg','https://www.openstreetmap.org/way/273662935','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0058100000204705','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
