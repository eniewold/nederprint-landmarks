import {union,hull,prism,rect,box,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Eilandkerk (voorheen Sint-Servaaskerk) aan de Kerklaan in Nederhemert-Zuid (gemeente Zaltbommel); rijksmonument 23626.
// Van de kerk staat alleen het laatgotische koor (omstreeks 1550-1560) nog: toren (14e eeuw) en schip (1633) gingen in 1944
// verloren. Bij de herbouw (1955-1958) kreeg het koor een nieuwe westgevel met een geveltoren en een lage voorbouw met de
// ingang; een lage muur op een verhoogd plateau markeert de omtrek van het verdwenen schip (niet in het model, zie README).
// Het koor heeft een driezijdige sluiting met schilden, steunberen, en spitsboogvensters in diepe spitsboognissen. Eén BAG-pand
// (0297100000000366, bouwjaar 1550).
// Gebouwstelsel: u langs de nok naar het oosten (5,02 graden in RD: de zuidgevel in de BAG; de nok ligt in het AHN van u = 0,5
// tot 8,5 op v = 4,5-4,7), v 90 graden linksom (noord); (u, v) = (0, 0) op de zuidwesthoek van het koor, RD 138404,202 /
// 417906,586. De oorsprong van het model ligt op (u, v) = (5, 4,69), midden in het koor. Hoogtes in NAP; het maaiveld (AHN
// dtm_05m) ligt ten zuiden en oosten van het koor op NAP +4,8 tot +5,0, ten noorden op +5,1 tot +5,6; het plateau van het
// verdwenen schip voor de voorbouw ligt op circa +5,9 (DSM).
const slug='eilandkerk-nederhemert',deg=5.02,rad=deg*Math.PI/180,G0=4.95,B=G0-.3,U0=5,V0=4.69;
const C0=[138404.202,417906.586],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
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
const grow=(poly,d)=>poly.map((p,i)=>{const a=poly[(i+poly.length-1)%poly.length],b=poly[(i+1)%poly.length];
  const n1=unit([p[1]-a[1],a[0]-p[0]]),n2=unit([b[1]-p[1],p[0]-b[0]]),m=unit([n1[0]+n2[0],n1[1]+n2[1]]),c=m[0]*n1[0]+m[1]*n1[1];
  return [p[0]+m[0]*d/c,p[1]+m[1]*d/c]});

// Koor (BAG: zuidgevel v = 0, noordgevel v = 9,38, westgevel u = 0, sluiting vanaf u = 9,43 met de oostzijde op u = 12,39 van
// v = 2,82 tot 6,77). Zadeldak met de nok op v = 4,69 en NAP +18,6 (AHN 18,5-18,7 over de hele lengte, 3D BAG 18,59), helling
// 1,205 aan beide zijden (3D BAG 1,209 en 1,204; AHN 1,17-1,2), dus de goot op NAP +12,95 (3D BAG 13,1 zuid en 12,75 noord).
// Schilden op de sluiting: oostzijde helling 1,59 (3D BAG 57,8 graden), schuine zijden 1,43 (3D BAG 55 graden).
const RV=4.69,RZ=18.6,K=1.205,CE=+(RZ-K*RV).toFixed(2);
const CP=[[0,0],[9.43,0],[12.39,2.82],[12.39,6.77],[9.43,9.38],[0,9.38]];
const choirPlanes=[[0,K,RZ-K*RV],[0,-K,RZ+K*RV],edgePlane(CP[1],outward(CP[1],CP[2]),CE,1.43),edgePlane(CP[2],E,CE,1.59),edgePlane(CP[3],outward(CP[3],CP[4]),CE,1.43)];
const choir=roofed(CP,choirPlanes);
// Westgevel van het koor (1958): de gevelrand van 0,8 m staat 0,3 m boven het dak (foto's 2015-2020 van het noordwesten).
const gable=trim(prism(rect(0,-.02,.8,9.4),B,30),choirPlanes.slice(0,2).map(([a,b,c])=>[a,b,c+.3]));
// Hoekpinakels op de westelijke hoeken van het koor, als schoorstenen gemetseld (foto's: 0,6 m breed, hier 0,9 m voor de print),
// tot NAP +16,3 (AHN-pieken 15,8 zuid en 16,2 noord).
const pinnacles=[[.5,-.05],[.5,9.43]].map(([u,v])=>union([box(u-.45,v-.45,B,u+.45,v+.45,16.05),hull([...at(rect(u-.45,v-.45,u+.45,v+.45),16.04),...at(rect(u-.55,v-.55,u+.55,v+.55),16.15),...at(rect(u-.55,v-.55,u+.55,v+.55),16.3)])]));

// Voorbouw (1958, BAG: u = -3,47 tot 0, v = 0,59 tot 9,22): lessenaarsdak van NAP +8,9 aan de westgevel oplopend met helling
// 0,973 (3D BAG 44 graden; AHN 8,1-9,1 aan de goot, 11,1-11,6 op u = -1) tot NAP +12,27 tegen de koorgevel. De zijmuren lopen als
// borstwering 0,25 m boven het dak door (foto's van het noordwesten en zuidwesten).
const AP=[[-3.47,.59],[.05,.69],[.05,9.22],[-3.47,9.12]],AK=.973,AZ=12.27;
const annex=union([roofed(AP,[[AK,0,AZ]]),...[[.59,.69,1.09,1.19],[8.62,8.72,9.12,9.22]].map(([a,b,c,d])=>trim(prism([[-3.47,a],[.05,b],[.05,d],[-3.47,c]],B,20),[[AK,0,AZ+.25]]))]);

// Geveltoren (1958) op de westgevel (AHN: dak van u = -0,4 tot 1,3 en v = 3,3 tot 6,1 op NAP +21,0-21,3, piek 23,2 bij
// u = 0,5; foto's: schacht 2,4 m breed op de frontale foto van 2017): vierkante schacht die 0,35 m voor de gevel uitsteekt, tot
// de kroonlijst op NAP +20,75 met een overstek van 0,35 m onder 45 graden, en een tentdak met een flauwere voet (klokvorm) tot
// NAP +23,5 (de windhaan erboven weggelaten).
const TP=rect(-.35,3.49,2.05,5.89),TC=[.85,4.69],TE=20.75,TT=23.5;
const tower=union([prism(TP,B,TE-.49),hull([...at(TP,TE-.5),...at(grow(TP,.35),TE-.15),...at(grow(TP,.35),TE)]),
  hull([...at(grow(TP,.35),TE-.01),...at(grow(TP,.1),TE+.35)]),hull([...at(grow(TP,.1),TE+.34),[...TC,TT]])]);

// Steunberen: op volle diepte tot z1, een versnijding van 45 graden naar 55 % van de diepte, door tot z2 en een afdekking van
// 45 graden tegen de muur (foto's 1958 en 2020: de afdekking van de middelste steunbeer reikt tot vlak onder de goot).
const buttress=([cu,cv],n,w,d,z1,z2)=>{const a=unit(n),t=[-a[1],a[0]],pt=(s,e,z)=>[cu+s*t[0]+e*a[0],cv+s*t[1]+e*a[1],z];const d2=d*.55,p=[];
  for(const s of [-w/2,w/2])p.push(pt(s,-.3,B),pt(s,d,B),pt(s,d,z1),pt(s,d2,z1+d-d2),pt(s,d2,z2),pt(s,0,z2+d2),pt(s,-.3,z2+d2));return hull(p)};
const buttresses=[];
// Westelijke hoeken (onder de pinakels), het midden van beide zijgevels en diagonaal op de hoeken van de sluiting.
for(const [v,n] of [[0,S],[9.38,N]])buttresses.push(buttress([.55,v],n,1.0,.9,9.6,11.6),buttress([4.7,v],n,1.0,.9,9.6,11.9));
for(let i=1;i<=4;i++){const p=CP[i],a=CP[i-1],b=CP[i+1];const n1=unit(outward(a,p)),n2=unit(outward(p,b));
  buttresses.push(buttress(p,[n1[0]+n2[0],n1[1]+n2[1]],.9,.9,9.6,11.6))}

// Vensters, deur en nissen als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const arched=(w,z0,z1,n=6)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let i=0;i<=n;i++){const a=Math.PI*i/n;p.push([r*Math.cos(a),z1-r+r*Math.sin(a)])}return p};
const square=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
const cuts=[];
// Koor: per travee een spitsboognis van 2,6 m van NAP +5,7 tot +12,4 (0,25 m diep) met daarin het spitsboogvenster van 1,5 m van
// +7,0 tot +11,2 (foto RCE 20162652 van het zuiden, schaal uit de muurhoogte; de noordzijde gelijk, foto's 2017-2020).
for(const u of [2.4,7.05])for(const [v,n] of [[0,S],[9.38,N]])cuts.push(niche([u,v],n,pointed(2.6,5.7,12.4),.25),niche([u,v],n,pointed(1.5,7.0,11.2),.5));
// Sluiting: op de schuine zijden dezelfde nis met venster, op de oostzijde alleen de nis (blind achter het altaar aangenomen).
for(const [p,q,win] of [[CP[1],CP[2],1],[CP[2],CP[3],0],[CP[3],CP[4],1]]){const m=mid(p,q),n=outward(p,q);
  cuts.push(niche(m,n,pointed(2.4,5.7,12.3),.25));if(win)cuts.push(niche(m,n,pointed(1.4,7.0,11.1),.5))}
// Voorbouw (frontale foto 2017, schaal uit de breedte van 8,5 m): een rondboogdeur van 1,4 m tot NAP +8,4 in een omlijsting van
// 2 m tot de goot, twee vensters van 0,65 m aan de noordzijde en één aan de zuidzijde (NAP +6,9 tot +7,9), en een rond venster
// van 0,8 m in elke zijmuur.
cuts.push(niche([-3.47,4.37],W,square(2.0,8.0,8.75),.15),niche([-3.47,4.37],W,arched(1.4,B,8.4),.4));
for(const v of [7.67,6.73,2.23])cuts.push(niche([-3.47,v],W,arched(.65,6.9,7.9,4),.3));
for(const [v,n] of [[.64,S],[9.17,N]])cuts.push(niche([-1.6,v],n,arched(.8,9.6,10.4,6),.3));
// Geveltoren: in de westzijde een verdiept veld van 1,3 m tussen hoeklisenen (0,25 m diep) van het voorbouwdak tot NAP +18,7
// met twee galmgaten van 0,6 m; de klokkenkamer als nis van 1,3 m en 0,5 m diep op alle vier de zijden (NAP +18,8 tot +20,0,
// rondboog; in het echt open).
cuts.push(niche([-.35,4.69],W,square(1.3,12.2,18.7),.25),niche([-.35,4.69],W,square(.6,15.3,16.3),.45),niche([-.35,4.69],W,square(.6,13.2,14.2),.45));
for(const [p,n] of [[[-.35,4.69],W],[[2.05,4.69],E],[[.85,3.49],S],[[.85,5.89],N]])cuts.push(niche(p,n,arched(1.3,18.8,20.0,6),.5));

const solid=union([choir,gable,...pinnacles,annex,tower,...buttresses]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1 m buiten de gevels (modelcoördinaten): langs de zuid- en noordgevel tussen de steunberen, voor de
// sluiting, naast de voorbouw en voor de westgevel (daar op het plateau van het verdwenen schip, dus hoger).
const gp=[[2.4,-.8],[7.05,-.8],[2.4,10.2],[7.05,10.2],[11.6,.9],[13.2,4.69],[11.6,8.5],[-1.7,-.2],[-1.7,9.9],[-4.2,2.5],[-4.2,6.9]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Eilandkerk Nederhemert',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0297100000000366'],
  description:'Eilandkerk (voorheen Sint-Servaaskerk) in Nederhemert-Zuid: het laatgotische koor van omstreeks 1550 onder een steil zadeldak met een driezijdige sluiting met schilden, steunberen en spitsboogvensters in diepe spitsboognissen, en de westgevel van de herbouw van 1958 met hoekpinakels, een geveltoren met klokkenkamer en tentdak en een lage voorbouw onder een lessenaarsdak met de ingang; oorsprong midden in het koor, x-as langs de nok naar het oosten.',
  realWorld:{groundNapM:G0,baseNapM:B,choirRidgeNapM:RZ,choirEavesNapM:CE,annexEavesNapM:+(AZ-AK*3.47).toFixed(2),towerCorniceNapM:TE,towerTopNapM:TT,pinnacleTopNapM:16.3,choirM:[12.39,9.38],annexM:[3.47,8.53],towerM:[2.4,2.4],built:'koor ca. 1550-1560; toren en schip verwoest 1944; westgevel, geveltoren en voorbouw 1955-1958'},
  sources:['https://nl.wikipedia.org/wiki/Eilandkerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/23626','https://www.wikidata.org/wiki/Q17410276','https://commons.wikimedia.org/wiki/Category:Eilandkerk_(Nederhemert)','https://www.openstreetmap.org/way/270684765','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0297100000000366','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
