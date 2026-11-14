import {union,hull,prism,rect,ring3,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Antoniuskerk van Paesens (Peazens), rijksmonument 31593: een laatromaans bakstenen kerkje van omstreeks 1200 met een
// halfrond gesloten koor dat vrijwel zonder inspringing in het schip overgaat (register). In 1792 is de zadeldaktoren
// afgebroken en de kerk naar het westen verlengd; sindsdien staat op de nok bij de westgevel een vierkant, met leien bekleed
// daktorentje met galmgaten, een uurwerk en een ingesnoerde naaldspits, dat in de westgevel op een gemetselde schacht rust.
// Gebouwstelsel: u langs de nok naar het oosten (-5,3 graden in RD: de nok in het AHN en de dakvlakken van de 3D BAG), v naar
// het noorden; de oorsprong ligt op de nok halverwege de kerk, RD 201423,5, 601960,6, op NAP +2,9: het maaiveld van het
// kerkhof op de terp (AHN dtm_05m langs de langsgevels 2,8-3,1, voor de westgevel 3,0-3,1, achter het koor 2,5-2,7).
// Het schip loopt taps toe: de langsgevels van BAG-pand 0058100000204554 staan op -3,15 (zuid) en -6,92 graden (noord),
// 8,5 m breed bij de westgevel en 7,2 m bij het koor.
const slug='sint-antoniuskerk-peazens',B=-.3,deg=-5.3,rad=deg*Math.PI/180,C_=Math.cos(rad),S_=Math.sin(rad);
const O=[201423.5,601960.6],G0=2.9,nap=z=>z-G0;
const axis=[+C_.toFixed(5),+S_.toFixed(5)];
const L=([x,y])=>{const dx=x-O[0],dy=y-O[1];return [dx*C_+dy*S_,-dx*S_+dy*C_]};
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak uit een RD-gradiënt (z = gx (X - 201420) + gy (Y - 601960) + c0, NAP) naar het gebouwstelsel, geschaald op helling k.
const rdPlane=(gx,gy,c0,k)=>{const f=k/Math.hypot(gx,gy);gx*=f;gy*=f;
  return [gx*C_+gy*S_,-gx*S_+gy*C_,gx*(O[0]-201420)+gy*(O[1]-601960)+c0-G0]};
const zAt=([a,b,c],[u,v])=>a*u+b*v+c;

// Plattegrond uit de BAG: westgevel, zuid- en noordgevel tot het koor, en het koor als halve cirkel met straal 3,6 m om
// RD 201432,0, 601959,94 (de BAG-punten van de koorwand liggen 3,59-3,60 m van dat middelpunt).
const SW=L([201411.08,601957.49]),NW=L([201411.89,601965.99]),SE=L([201431.78,601956.35]),NE=L([201432.16,601963.53]);
const CC=L([201432.0,601959.94]),R=3.6,uC=CC[0];
const a0=Math.atan2(SE[1]-CC[1],SE[0]-CC[0]),a1=Math.atan2(NE[1]-CC[1],NE[0]-CC[0]);
const arc=(r,n=24)=>Array.from({length:n+1},(_,k)=>{const t=a0+(a1-a0)*k/n;return [CC[0]+r*Math.cos(t),CC[1]+r*Math.sin(t)]});
const plan=[SW,SE,...arc(R).slice(1,-1),NE,NW];
// Dakvlakken: kleinste-kwadratenvlakken door het AHN-DSM (dsm_05m) op het schip tussen u = 4,5 en 19 m vanaf de westgevel,
// rmse 0,06 m: zuid helling 1,355 met de goot op -4,9 graden, noord 1,345 op -6,4 graden; beide op 1,35 (53,5 graden) gezet.
// De twee vlakken lopen niet evenwijdig aan hun gevels, zodat de nok van NAP +13,1 bij de westgevel naar +12,75 bij het koor
// zakt (3D BAG 13,0 en 12,62) en de zuidgoot naar het oosten oploopt (DSM: 0,5 m op 1 m binnen de gevel).
const K=1.35,PS=rdPlane(.116,1.3498,11.71,K),PN=rdPlane(-.1494,-1.3363,14.16,K),planes=[PS,PN];
// Koor: halve kegel met de top op de nok boven het middelpunt (NAP +12,73) en helling 1,4 (DSM tussen r = 1 en 3 m: 11,2
// naar 8,4); dakvoet op r = 3,9 m, 0,3 m buiten de muur (NAP +7,27).
const APEX=nap(12.73),KC=1.4,coneZ=r=>APEX-KC*r;
const cone=hull([[CC[0],CC[1],APEX],...ring3(circle(CC,(APEX-B)/KC,48),B)]);
const body=prism(plan,B,30);
const naveBody=trim(body.trimByPlane([-1,0,0],-uC),planes);
const apseBody=body.trimByPlane([1,0,0],uC-.05).intersect(cone);
// Goten: 0,3 m overstek met een dakplaat van 0,35 m op een kraag van 45 graden (witte bakgoot op de foto's), langs de
// langsgevels de dakvlakken volgend, rond het koor als ring onder de kegel.
const wallSlab=(A,Bp,plane,out)=>{const l=Math.hypot(Bp[0]-A[0],Bp[1]-A[1]),d=[(Bp[0]-A[0])/l,(Bp[1]-A[1])/l],n=out>0?[d[1],-d[0]]:[-d[1],d[0]],p=[];
  for(const P of [A,Bp]){const pi=[P[0]-n[0]*.1,P[1]-n[1]*.1],po=[P[0]+n[0]*.3,P[1]+n[1]*.3],zo=zAt(plane,po);
    p.push([...pi,zAt(plane,pi)],[...po,zo],[...po,zo-.35],[...pi,zo-.75])}return hull(p)};
const slabs=[wallSlab(SW,SE,PS,1),wallSlab(NW,NE,PN,-1)];
const apseRoof=hull([[CC[0],CC[1],APEX],...ring3(circle(CC,R+.3,48),coneZ(R+.3))]).trimByPlane([1,0,0],uC-.05);
const apseKraag=hull([...ring3(circle(CC,R+.3,48),coneZ(R+.3)),...ring3(circle(CC,R-.1,48),coneZ(R+.3)-.4)]).trimByPlane([1,0,0],uC-.05);

// Daktoren (AHN-DSM: top van de spits NAP +21,9 boven het hart op u = 1,25 m vanaf de westgevel, v op de nok; randpixels van
// de kroonlijst 15,4-15,7; de spits op r = 0,5 / 0,7 / 1,0 / 1,25 m op 19,7 / 18,6 / 17,8 / 16,4). Een gemetselde schacht van
// 2,8 m breed staat 0,2 m voor de westgevel (foto's van de westgevel: twee verticale randen van de grond tot boven de
// dakschilden) en loopt tot NAP +12,3; daarop het leien torenlichaam van 2,7 m tot een kroonlijst van 15,6-15,85 met 0,2 m
// overstek op een kraag van 45 graden, en een ingesnoerde spits: vierkante voet van 2,5 m, schuine hoekvlakken naar een
// achtkant met straal 1,0 m op NAP +17,6, en een leien naald tot NAP +21,9 (bol, kruis en haan niet).
const uW=L([201411.48,601961.74])[0],TC=[uW-.2+1.4,L([201411.48,601961.74])[1]+.12];
const sq=(h,z)=>ring3(rect(TC[0]-h,TC[1]-h,TC[0]+h,TC[1]+h),z);
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const t=(k+.5)*Math.PI/4;return [TC[0]+r*Math.cos(t),TC[1]+r*Math.sin(t),z]});
const T0=nap(12.3),T1=nap(15.6),T2=nap(15.85),TB=nap(17.6),TT=nap(21.9);
const tower=union([
  prism(rect(TC[0]-1.4,TC[1]-1.4,TC[0]+1.4,TC[1]+1.4),B,T0),
  prism(rect(TC[0]-1.35,TC[1]-1.35,TC[0]+1.35,TC[1]+1.35),T0-.1,T1),
  hull([...sq(1.35,T1-.2),...sq(1.55,T1)]),prism(rect(TC[0]-1.55,TC[1]-1.55,TC[0]+1.55,TC[1]+1.55),T1,T2),
  hull([...sq(1.25,T2-.05),...oct(1.0,TB)]),hull([...oct(1.0,TB-.05),[TC[0],TC[1],TT]]),
]);

// Vensters en deuren als blinde nissen met een top van 45 graden (rondbogen benaderd). niche: breedte langs de gevel,
// diepte naar binnen vanaf 0,1 m buiten de gevel, n = buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
const oculus=(x,y,dia,zc,n,depth=.35)=>{const r=dia/2,p=[];const q=Array.from({length:8},(_,k)=>{const t=(k+.5)*Math.PI/4;return [r*Math.cos(t),r*Math.sin(t)]}).filter(([,b])=>b<.9*r);
  q.push([0,r*Math.sin(3*Math.PI/8)+r*Math.cos(3*Math.PI/8)]);for(const [a,b] of q)for(const d of [0,depth])p.push([a,d,zc+b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
// Punt op een gevel op afstand t vanaf A, met de buitennormaal.
const onWall=(A,Bp,t,out)=>{const l=Math.hypot(Bp[0]-A[0],Bp[1]-A[1]),d=[(Bp[0]-A[0])/l,(Bp[1]-A[1])/l];
  return {p:[A[0]+d[0]*t,A[1]+d[1]*t],n:out>0?[d[1],-d[0]]:[-d[1],d[0]],d}};
const cuts=[],adds=[],g=h=>h+B+.3; // g: hoogte boven het maaiveld in het modelstelsel
// Zuidgevel (foto's van het zuiden, 2011-2023; afstanden vanaf de zuidwesthoek geschat): rondboogdeur van 1,0 m in een
// gemetselde omlijsting met pilasters van 2,0 m breed en 0,25 m diep tot 2,8 m (1792), een klein venster daarboven links,
// vijf rondboogvensters van 0,85 m van 1,3 tot 3,3 m boven het maaiveld, een klein hoog venster en de rechthoekige
// oostdeur met bovenlicht.
{const W=t=>onWall(SW,SE,t,1);
  const pd=W(2.45),pr=[[-1,-.1],[1,-.1],[1,.25],[-1,.25]].map(([a,b])=>[pd.p[0]+pd.d[0]*a+pd.n[0]*b,pd.p[1]+pd.d[1]*a+pd.n[1]*b]);
  const pin=[[-.85,-.1],[.85,-.1],[.85,.1],[-.85,.1]].map(([a,b])=>[pd.p[0]+pd.d[0]*a+pd.n[0]*b,pd.p[1]+pd.d[1]*a+pd.n[1]*b]);
  adds.push(prism(pr,B,g(2.55)),hull([...ring3(pr,g(2.55)),...ring3(pin,g(2.7))]));
  cuts.push(niche(pd.p[0]+pd.n[0]*.25,pd.p[1]+pd.n[1]*.25,1.0,.05,g(2.35),pd.n,.6));
  {const w=W(1.85);cuts.push(niche(w.p[0],w.p[1],.6,g(2.85),g(3.6),w.n,.3))}
  for(const t of [4.0,7.85,10.4,12.6,16.6]){const w=W(t);cuts.push(niche(w.p[0],w.p[1],.85,g(1.3),g(3.3),w.n))}
  {const w=W(14.7);cuts.push(niche(w.p[0],w.p[1],.6,g(2.6),g(3.5),w.n,.3))}
  {const w=W(18.4);cuts.push(niche(w.p[0],w.p[1],1.0,.05,g(2.9),w.n,.4))}}
// Noordgevel (RCE-foto 20181479 en foto's uit het noordwesten): een klein rondboogvenster bij de westgevel, een smal en een
// middelgroot venster en een groot rechthoekig venster bij het koor.
{const W=t=>onWall(NW,NE,t,-1);
  for(const [t,w,z0,z1] of [[2.5,.6,2.3,3.3],[5.5,.6,1.5,3.2],[10,.9,1.3,3.3],[15.5,1.2,1.2,3.3]]){const q=W(t);cuts.push(niche(q.p[0],q.p[1],w,g(z0),g(z1),q.n))}}
// Koor (RCE-foto's 20181480 en 20181477): een dichtgemetselde rondboog van 1,3 m in het zuidoosten en twee kleine
// rondboogvensters van 0,6 m.
for(const [az,w,z0,z1] of [[-30,1.3,1.2,3.4],[45,.6,1.9,3.0],[-72,.6,1.9,3.0]]){const t=az*Math.PI/180,n=[Math.cos(t),Math.sin(t)];
  cuts.push(niche(CC[0]+R*n[0],CC[1]+R*n[1],w,g(z0),g(z1),n,.35))}
// Westgevel: een oculus van 0,7 m op de schacht (foto 2023 uit het zuidwesten).
cuts.push(oculus(uW-.2,TC[1],.7,nap(5.6),[-1,0],.35));
// Daktoren: per zijde een galmgat van 0,6 m van NAP +14,0 tot 15,3 en op de zuid- en westzijde een wijzerplaat van 0,7 m
// op NAP +13,2 (foto's; de wijzerplaat op het westen is geschat).
const tcuts=[],tf=1.35;
for(const [n,cx,cy] of [[[-1,0],TC[0]-tf,TC[1]],[[1,0],TC[0]+tf,TC[1]],[[0,-1],TC[0],TC[1]-tf],[[0,1],TC[0],TC[1]+tf]])tcuts.push(niche(cx,cy,.6,nap(14.0),nap(15.3),n,.3));
tcuts.push(oculus(TC[0],TC[1]-tf,.7,nap(13.2),[0,-1],.3),oculus(TC[0]-tf,TC[1],.7,nap(13.2),[-1,0],.3));

const solid=union([union([naveBody,apseBody,...slabs,apseRoof,apseKraag,...adds]).subtract(union(cuts)),tower.subtract(union(tcuts))]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--info'))console.log({SW,NW,SE,NE,CC,uW,TC,ridge:[uW,0,uC].map(u=>{const v=((PN[0]-PS[0])*u+PN[2]-PS[2])/(PS[1]-PN[1]);return [+u.toFixed(2),+v.toFixed(2),+(zAt(PS,[u,v])+G0).toFixed(2)]}),eaves:[zAt(PS,SW),zAt(PS,SE),zAt(PN,NW),zAt(PN,NE)].map(z=>+(z+G0).toFixed(2))});
// Maaiveldpunten 0,8 m buiten de gevels: langs beide langsgevels, voor de westgevel en achter het koor.
const gsp=[];
for(const t of [3,10,17]){const s=onWall(SW,SE,t,1),n=onWall(NW,NE,t,-1);gsp.push([s.p[0]+s.n[0]*.8,s.p[1]+s.n[1]*.8],[n.p[0]+n.n[0]*.8,n.p[1]+n.n[1]*.8])}
gsp.push([uW-1.0,TC[1]-2.8],[uW-1.0,TC[1]+2.8]);
for(const az of [-40,0,40]){const t=az*Math.PI/180;gsp.push([CC[0]+(R+.8)*Math.cos(t),CC[1]+(R+.8)*Math.sin(t)])}
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Antoniuskerk Peazens',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gsp.map(p=>p.map(c=>+c.toFixed(2))),
  replacesBuildings:['NL.IMBAG.Pand.0058100000204554'],
  description:'Sint-Antoniuskerk van Paesens (omstreeks 1200, westelijk verlengd in 1792): taps toelopend bakstenen schip onder een zadeldak van 53,5 graden met een halfrond koor onder een halve kegel, rondboogvensters, een deuromlijsting en een leien daktorentje met galmgaten, wijzerplaten en ingesnoerde naaldspits op een gemetselde schacht in de westgevel; X langs de nok naar het oosten, Y naar het noorden, oorsprong op de nok halverwege de kerk op het maaiveld.',
  realWorld:{groundNapM:G0,ridgeNapM:[13.1,12.75],roofPitchDeg:53.5,eavesNapM:[7.3,8.15],naveM:[20.7,[8.5,7.2]],apseRadiusM:R,apseApexNapM:12.73,churchLengthM:24.5,towerM:[2.7,2.7],towerCorniceNapM:15.85,spireTopNapM:21.9,rijksmonument:31593},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/31593','https://nl.wikipedia.org/wiki/Sint-Antoniuskerk_(Paesens)','https://commons.wikimedia.org/wiki/Category:Sint-Antoniuskerk_(Peazens)','https://commons.wikimedia.org/wiki/File:2023_Peazens,_Sint-Antoniustsjerke.jpg','https://commons.wikimedia.org/wiki/File:2023_Peazens,_Antoniustsjerke.jpg','https://commons.wikimedia.org/wiki/File:Sint-Antoniuskerk_Paesens.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_noordzijde,_kerk_-_Paesens_-_20181479_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Oostzijde_exterieur_-_Paesens_-_20181480_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_naar_het_zuid-westen,_Kerk_-_Paesens_-_20181477_-_RCE.jpg','https://www.openstreetmap.org/way/44925362','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0058100000204554','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
