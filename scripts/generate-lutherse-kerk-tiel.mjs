import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Lutherse kerk Tiel (Kerkstraat 34, rijksmonument 35577): de Sint-Caeciliakapel, laatgotische eenbeukige kapel van het
// in 1496 gestichte Caeciliaklooster, met een 15e-eeuws schip en een hoger, vroeg-16e-eeuws koor met driezijdige sluiting.
// Lutherse kerk sinds de 18e eeuw, gerestaureerd in 1949. Leien zadeldaken; het noordelijke dakvlak van het schip loopt
// door over een lage aanbouw in de noordwesthoek. Op de koornok een zeshoekige dakruiter, in de noordwesthoek van het
// koor een achtkante traptoren met spits, op het oostelijke sluitingsvlak een dakkapel, steunberen langs schip en koor.
// Stelsel: u langs de nok (west -> koor, -10,0 graden in RD), v haaks daarop naar het noorden; u=0,v=0 is RD
// (158294; 433063). Maten: BAG-pand 0281100000000201 (zuidmuur v=-2,66, noordmuur schip 5,84, koor 5,59, aanbouw 9,53),
// 3D BAG LoD2.2 en AHN dsm_05m: maaiveld NAP 7,1; schip goot 14,8 en nok 20,6 (zuid 54,7, noord 52,4 graden);
// koor goot 16,75 en nok 23,55 (58,8 graden); dakruiter 26,5; traptorenspits 21,3. Vensters, steunberen en
// dakkapel uit foto's (Commons, RCE).
const slug='lutherse-kerk-tiel',B=-.3,O=[158294,433063],axis=[.98481,-.17365];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Vlak z = a u + b v + c door drie punten.
const plane3=(p,q,r)=>{const e=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],f=[r[0]-p[0],r[1]-p[1],r[2]-p[2]];const n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];const a=-n[0]/n[2],b=-n[1]/n[2];return [a,b,p[2]-a*p[0]-b*p[1]]};
const VS=-2.66,VN=5.84,VC=5.59,VA=9.53,RV=1.47;
// Schip met de aanbouw onder het doorgetrokken noordelijke dakvlak.
const NE=7.7,NR=13.5,KS=(NR-NE)/(RV-VS),KN=1.30;
const NAVE=[[-13.15,VS],[5,VS],[5,VN],[-7.9,VN],[-7.9,VA],[-13.07,VA]];
const nave=roofed(NAVE,[[0,KS,NR-KS*RV],[0,-KN,NR+KN*RV]]);
// Koor met driezijdige sluiting; de sluitingsvlakken lopen door de goot naar het eind van de nok.
const CE=9.65,CR=16.46,KC=(CR-CE)/(RV-VS),APEX=[11.0,RV,CR];
const CHOIR=[[4.5,VS],[11.19,VS],[13.55,-.16],[13.56,3.06],[11.09,VC],[4.5,VC]];
const facet=(p,q)=>plane3([...p,CE],[...q,CE],APEX);
const choir=roofed(CHOIR,[[0,KC,CR-KC*RV],[0,-KC,CR+KC*RV],facet(CHOIR[1],CHOIR[2]),facet(CHOIR[2],CHOIR[3]),facet(CHOIR[3],CHOIR[4])]);
// Natuurstenen goot: 0,3 m uit de gevel op een kraag van 45 graden (koor rondom behalve tegen het schip, schip langs de goten).
const offsetPoly=(P,ds)=>P.map((p,i)=>{const k=P.length,a=P[(i-1+k)%k],b=P[(i+1)%k];const n1=[(p[1]-a[1]),-(p[0]-a[0])],n2=[(b[1]-p[1]),-(b[0]-p[0])];const l1=Math.hypot(...n1),l2=Math.hypot(...n2);const d1=ds[(i-1+k)%k],d2=ds[i];
  // snijpunt van de twee verschoven randen
  const A=[a[0]+n1[0]/l1*d1,a[1]+n1[1]/l1*d1],P1=[p[0]+n1[0]/l1*d1,p[1]+n1[1]/l1*d1],P2=[p[0]+n2[0]/l2*d2,p[1]+n2[1]/l2*d2],Bq=[b[0]+n2[0]/l2*d2,b[1]+n2[1]/l2*d2];
  const r=[P1[0]-A[0],P1[1]-A[1]],s=[Bq[0]-P2[0],Bq[1]-P2[1]],den=r[0]*s[1]-r[1]*s[0];if(Math.abs(den)<1e-9)return P1;const t=((P2[0]-A[0])*s[1]-(P2[1]-A[1])*s[0])/den;return [A[0]+r[0]*t,A[1]+r[1]*t]});
const ring=(P,z)=>P.map(([u,v])=>[u,v,z]);
const cOut=offsetPoly(CHOIR,[.3,.3,.3,.3,.3,0]); // randen linksom vanaf de zuidmuur; de westrand (tegen het schip) schuift niet
const choirCornice=hull([...ring(CHOIR,CE-.32),...ring(cOut,CE-.02),...ring(cOut,CE)]);
const eave=(u0,u1,v,dir,z)=>hull([[u0,v-dir*.1,z-.32],[u1,v-dir*.1,z-.32],[u0,v+dir*.3,z-.02],[u1,v+dir*.3,z-.02],[u0,v+dir*.3,z],[u1,v+dir*.3,z],[u0,v-dir*.1,z],[u1,v-dir*.1,z]]);
const naveCornice=union([eave(-13.15,4.5,VS,-1,NE),eave(-7.9,4.5,VN,1,NR-KN*(VN-RV)),eave(-13.07,-7.9,VA,1,NR-KN*(VA-RV))]);
// Portaal voor de zuidingang: schilddak van 49 graden met de nok haaks op het schip.
const PE=2.75,KP=1.15;
const porch=roofed(rect(-2.66,-5.6,.93,VS+.3),[[KP,0,PE+KP*2.66],[-KP,0,PE+KP*.93],[0,KP,PE+KP*5.6]],8);
// Steunberen: voet D1 tot hoogte s, versnijding van 45 graden naar D2, schuine afdekking van 45 graden tot de muur op t.
const buttress=([pu,pv],[nu,nv],w,D1,D2,s,t)=>{const p=[];for(const a of [-w/2,w/2])for(const [d,z] of [[-.4,B],[D1,B],[D1,s],[D2,s+D1-D2],[D2,t-D2],[0,t],[-.4,t]])p.push([pu+nu*d-nv*a,pv+nv*d+nu*a,z]);return hull(p)};
const unit=(x,y)=>{const l=Math.hypot(x,y);return [x/l,y/l]};
const nb=[-9.9,-6.5,-3.15,1.35].map(u=>buttress([u,VS],[0,-1],.9,1.1,.9,2.2,6.6));
const cb=[buttress([4.95,VS],[0,-1],.9,1.2,.95,3.4,8.6),buttress([7.9,VS],[0,-1],.9,1.2,.95,3.4,8.6),
  buttress([11.19,VS],unit(.43,-1),.9,1.2,.95,3.4,8.6),buttress([13.55,-.16],unit(1,-.4),.9,1.2,.95,3.4,8.6),
  buttress([13.56,3.06],unit(1,.41),.9,1.2,.95,3.4,8.6),buttress([11.09,VC],unit(.42,1),.9,1.2,.95,3.4,8.6)];
// Traptoren in de noordwesthoek van het koor: achtkant tot net boven de koorgoot, kraag, achtkante spits.
const TC=[5.9,5.95],oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4;return [TC[0]+r*Math.cos(a),TC[1]+r*Math.sin(a),z]});
const turret=union([hull([...oct(1.05,B),...oct(1.05,10.05)]),hull([...oct(1.05,10.0),...oct(1.22,10.17),...oct(1.22,10.3)]),hull([...oct(1.2,10.25),[TC[0],TC[1],13.7]]),hull([...oct(.13,13.5),[TC[0],TC[1],14.25]])]);
// Dakruiter op de westkant van de koornok: vierkante voet, zeshoekige lantaarn, uitkragende kap en naald.
const DU=5.25,hex=(r,z)=>Array.from({length:6},(_,k)=>{const a=k*Math.PI/3;return [DU+r*Math.cos(a),RV+r*Math.sin(a),z]});
const ruiter=union([prism(rect(DU-.6,RV-.6,DU+.6,RV+.6),15,17.0),hull([...hex(.62,16.9),...hex(.62,18.0)]),hull([...hex(.62,17.95),...hex(.84,18.17),[DU,RV,19.0]]),hull([...hex(.12,18.8),[DU,RV,19.4]])]);
// Dakkapel op het oostelijke sluitingsvlak, boven het middelste venster.
const dormer=union([prism(rect(11.9,.92,13.45,2.02),8.9,10.9),hull([[11.9,.85,10.85],[13.53,.85,10.85],[13.53,2.09,10.85],[11.9,2.09,10.85],[11.9,RV,11.75],[13.0,RV,11.75]])]);
let solid=union([nave,choir,choirCornice,naveCornice,porch,...nb,...cb,turret,ruiter,dormer]);
// Blinde nissen: spitsboogvensters (schip zuid vier, koor zuid twee waarvan de westelijke dichtgezet, sluiting drie),
// oculus boven het portaal, portaaldeur, galmgaten in de traptoren.
const niche=([pu,pv],[nu,nv],w,z0,z1,depth=.35)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-1.7*r],[0,z1],[-r,z1-1.7*r]])for(const d of [-.1,depth])p.push([pu-nv*a-nu*d,pv+nu*a-nv*d,b]);return hull(p)};
const cuts=[];
for(const u of [-11.7,-8.2,-4.8,3.0])cuts.push(niche([u,VS],[0,-1],1.2,2.6,6.6));
for(const u of [6.45,9.6])cuts.push(niche([u,VS],[0,-1],1.5,3.6,8.6));
cuts.push(niche([12.37,-1.41],unit(2.49,-2.36),1.5,3.6,8.6),niche([13.555,1.45],[1,0],1.5,3.6,8.6),niche([12.325,4.325],unit(2.53,2.47),1.5,3.6,8.6));
cuts.push(niche([-.86,-5.6],[0,-1],1.1,.02,2.4,.5));
{const r=.5,zc=5.7,p=[];for(let k=0;k<=8;k++){const a=Math.PI+k*Math.PI/8;for(const d of [-.1,.35])p.push([-.86+r*Math.cos(a),VS+d,zc+r*Math.sin(a)])}for(const d of [-.1,.35])p.push([-.86,VS+d,zc+r*1.4]);cuts.push(hull(p))}
for(const a of [Math.PI/4,Math.PI/2,3*Math.PI/4])cuts.push(niche([TC[0]+.97*Math.cos(a),TC[1]+.97*Math.sin(a)],[Math.cos(a),Math.sin(a)],.4,8.3,9.6,.25));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-1 m buiten de gevels: tuin aan de zuidkant, voor het portaal, Kerkstraat (oost), steeg en tuin in het noorden.
const GS=[[-11.7,-3.4],[-8.2,-3.4],[-4.8,-3.4],[-.86,-6.3],[6.4,-3.6],[9.6,-3.6],[14.3,1.45],[12.5,5.5],[2,6.6],[-3,6.6],[-10.5,10.3]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Lutherse Kerk Tiel',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:GS,replacesBuildings:['NL.IMBAG.Pand.0281100000000201'],description:'Sint-Caeciliakapel: laatgotisch schip met doorgetrokken dakvlak over de noordwestaanbouw, hoger koor met driezijdige sluiting, dakruiter, traptoren, dakkapel, portaal en steunberen; koor aan +X; vensters, steunberen en dakkapel geschat uit foto\'s.',realWorld:{groundNapM:7.1,naveEaveNapM:14.8,naveRidgeNapM:20.6,choirEaveNapM:16.75,choirRidgeNapM:23.55,dakruiterNapM:26.5,turretSpireNapM:21.3,lengthM:26.7,widthM:8.5},sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/35577','https://reliwiki.nl/index.php/Tiel,_Kerkstraat_34_-_St._Caeciliakapel','https://commons.wikimedia.org/wiki/Category:Lutherse_Kerk_(Tiel)','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0281100000000201','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
