import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Kluizenarij Onze Lieve Vrouw van de Besloten Tuin in Warfhuizen (gemeente Het Hogeland), rijksmonument 24010: neoclassicistische
// zaalkerk uit 1858 van vijf traveeën met driezijdige sluiting naar het oosten, op de plek van de gesloopte middeleeuwse
// Liudgerkerk op de wierde; de bakstenen westtoren is van 1798. Sinds 2001 kluiskapel en sinds 2003 Mariabedevaartsoord.
// Stelsel: x langs de nok naar het oosten (RD 13,1° vanaf oost, uit de BAG-langsgevels; de nok in het AHN loopt evenwijdig,
// dz/du 0,003), y haaks naar het noorden; (0, 0) op RD 224102,9 / 595650,15, midden op de westgevel van het schip, waar de toren
// tegenaan staat. z boven NAP +4,9 (AHN-DTM langs de noordgevel en naast de toren 4,8..5,0; langs de zuidgevel 5,3..5,6).
const slug='kluizenarij-olv-van-de-besloten-tuin-warfhuizen',B=-.6,G=4.9,O=[224102.9,595650.15],ANG=13.1*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};

// Schip met driezijdige sluiting (BAG: x 0 .. 20,66, y -4,62 .. 4,62; de schuine zijden onder 45° naar een oostgevel van 3,8 m
// op x 23,36). Eén schilddak over alle zes de dakvlakken met dezelfde helling 0,953 (43,6°; AHN-vlakken zuid 0,933 en noord
// 0,973, rms 0,05..0,07 m): nok NAP +15,08 (AHN), goot NAP +10,68 op de muren; de nok eindigt op x 18,74 in de schilden.
const K=.953,E=nap(10.68),HW=4.62,XE=23.36,XD=20.66,DY=1.91;
const P=[[0,-HW],[XD,-HW],[XE,-DY],[XE,DY],[XD,HW],[0,HW]];
const edges=P.map((p,i)=>{const q=P[(i+1)%P.length],L=Math.hypot(q[0]-p[0],q[1]-p[1]),t=[(q[0]-p[0])/L,(q[1]-p[1])/L];return {p,q,t,m:[t[1],-t[0]],L}}); // m: buitennormaal
const roofEdges=edges.filter(e=>!(e.p[0]===0&&e.q[0]===0)); // de westgevel is een topgevel zonder overstek
// Overstek met goot 0,35 m buiten de muren: bovenkant in het dakvlak, onderkant onder 45° tegen de muur (DSM: goot NAP +10,8..10,9
// op 0,4 m buiten de noordgevel).
const OV=.35;
const offsetPoly=(()=>{const lines=edges.map(e=>{const d=roofEdges.includes(e)?OV:0;return {p:[e.p[0]+e.m[0]*d,e.p[1]+e.m[1]*d],t:e.t}});
  return lines.map((l,i)=>{const k=lines[(i+lines.length-1)%lines.length],den=k.t[0]*l.t[1]-k.t[1]*l.t[0];const s=((l.p[0]-k.p[0])*l.t[1]-(l.p[1]-k.p[1])*l.t[0])/den;return [k.p[0]+k.t[0]*s,k.p[1]+k.t[1]*s]})})();
let roof=prism(offsetPoly,B,40);
for(const e of roofEdges){const mp=e.m[0]*e.p[0]+e.m[1]*e.p[1];
  let L=Math.hypot(K*e.m[0],K*e.m[1],1);roof=roof.trimByPlane([-K*e.m[0]/L,-K*e.m[1]/L,-1/L],-(E+K*mp)/L); // z <= E + K * afstand binnen de muur
  L=Math.hypot(e.m[0],e.m[1],1);roof=roof.trimByPlane([-e.m[0]/L,-e.m[1]/L,1/L],(E-.93-mp)/L)} // z >= E - 0,93 + afstand buiten de muur
const walls=prism(P,B,E);
// Lisenen van 0,6 m breed en 0,3 m diep tussen de vijf traveeën van 4,13 m en op de hoeken (foto's van de RCE uit alle
// richtingen), tot onder het overstek.
const TR=XD/5,LT=E-.6,lis=[];
for(const s of [-1,1])for(const x of [.3,TR,2*TR,3*TR,4*TR])lis.push(prism(rect(x-.3,s<0?-HW-.3:HW-.1,x+.3,s<0?-HW+.1:HW+.3),B,LT));
for(let i=0;i<P.length;i++){const a=edges[(i+P.length-1)%P.length],b=edges[i],c=b.p;if(c[0]===0)continue;const pts=[];
  for(const e of [a,b])for(const s of [-.3,.3])pts.push([c[0]+e.m[0]*.3+e.t[0]*s,c[1]+e.m[1]*.3+e.t[1]*s]);pts.push([c[0]-(a.m[0]+b.m[0])*.3,c[1]-(a.m[1]+b.m[1])*.3]);
  lis.push(hull([...pts.map(([x,y])=>[x,y,B]),...pts.map(([x,y])=>[x,y,LT-.2])]))}
// Ingangsportaal midden in de oostgevel: gepleisterde omlijsting van 2,1 m breed en 0,3 m diep tot NAP +8,65, bovenkant onder 45°.
const portal=hull([[XE-.1,-1.05,B],[XE-.1,1.05,B],[XE+.3,-1.05,B],[XE+.3,1.05,B],[XE+.3,-1.05,nap(8.35)],[XE+.3,1.05,nap(8.35)],[XE-.1,-1.05,nap(8.65)],[XE-.1,1.05,nap(8.65)]]);

// Toren van 1798 (BAG x -2,96 .. 0, y -1,64 .. 1,56): muren tot de kroonlijst op NAP +17,0 (AHN: torendak 17..18 boven de
// muren), daarop een vlakke vierkante voet met overstek en een achtkante ingesnoerde spits tot NAP +23,8 (AHN-DSM 22,8 op 0,5 m;
// foto vanuit het zuidoosten geschaald op de goot van het schip), en op elke zijde een wimberg (driehoekig geveltje).
const TX=[-2.96,0],TY=[-1.64,1.56],TT=nap(17.0),TC=[(TX[0]+TX[1])/2,(TY[0]+TY[1])/2];
const tbody=prism(rect(TX[0],TY[0],TX[1]+.2,TY[1]),B,TT);
const rz=(r,z)=>r.map(([x,y])=>[x,y,z]);
const skirt=hull([...rz(rect(TX[0],TY[0],TX[1],TY[1]),TT-.3),...rz(rect(TX[0]-.3,TY[0]-.3,TX[1]+.3,TY[1]+.3),TT),...rz(rect(TX[0]-.3,TY[0]-.3,TX[1]+.3,TY[1]+.3),TT+.1),...rz(rect(TC[0]-1.15,TC[1]-1.15,TC[0]+1.15,TC[1]+1.15),TT+.75)]);
const R8=1.38,oct=Array.from({length:8},(_,k)=>[TC[0]+R8*Math.cos(Math.PI/8+k*Math.PI/4),TC[1]+R8*Math.sin(Math.PI/8+k*Math.PI/4),TT+.2]);
const spire=hull([...oct,[TC[0],TC[1],nap(23.8)]]);
const wimberg=(c,n)=>{const t=[-n[1],n[0]],pts=[];for(const d of [.15,-1.1]){const q=[c[0]+n[0]*d,c[1]+n[1]*d];for(const s of [-.65,.65])pts.push([q[0]+t[0]*s,q[1]+t[1]*s,TT+.05]);pts.push([q[0],q[1],TT+1.45])}return hull(pts)};
const wimbergen=[wimberg([TX[0],TC[1]],[-1,0]),wimberg([TX[1],TC[1]],[1,0]),wimberg([TC[0],TY[0]],[0,-1]),wimberg([TC[0],TY[1]],[0,1])];
const tower=union([tbody,skirt,spire,...wimbergen]);

let solid=union([walls,roof,...lis,portal,tower]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP; rondboog met de punt onder 45°, plafond onder 45°
// de muur in, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{arch='round',depth=.3,out=.4}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  const prof=arch==='flat'?[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]]:[[-r,z0,0],[r,z0,0],[r,z1-r,1],[0,z1,1],[-r,z1-r,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const cuts=[];
// Langsgevels: per travee een rondboogvenster van 1,5 m, NAP +6,85 .. +9,75 (RCE-foto's van de zuid- en noordgevel).
for(let i=0;i<5;i++){const x=TR*(i+.5);cuts.push(opening([x,-HW],[0,-1],1.5,6.85,9.75),opening([x,HW],[0,1],1.5,6.85,9.75))}
// Schuine zijden van de sluiting: grotere rondboogvensters van 1,8 m, NAP +6,9 .. +9,95.
for(const s of [-1,1]){const e=edges[s<0?1:3];cuts.push(opening([(e.p[0]+e.q[0])/2,(e.p[1]+e.q[1])/2],e.m,1.8,6.9,9.95))}
// Oostgevel: rondboogdeur van 1,2 m in het portaal (NAP +5,15 .. +7,75) en een lunet van 1,3 m erboven (NAP +8,95 .. +9,7).
cuts.push(opening([XE+.3,0],[1,0],1.2,5.15,7.75,{depth:.6}),opening([XE,0],[1,0],1.3,8.95,9.7,{out:.1}));
// Toren: galmgaten van 0,9 m op het zuiden, westen en noorden (NAP +14,2 .. +16,0; het oosten zit achter het schipdak) en de
// rondboogdeur van 1,0 m in de westgevel (NAP +4,85 .. +7,3).
cuts.push(opening([TC[0],TY[0]],[0,-1],.9,14.2,16.0),opening([TC[0],TY[1]],[0,1],.9,14.2,16.0),opening([TX[0],TC[1]],[-1,0],.9,14.2,16.0),
  opening([TX[0],TC[1]],[-1,0],1.0,4.85,7.3,{depth:.4}));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,7 m buiten de langsgevels, voor de oostgevel en naast de toren (AHN-DTM 4,8..5,6, zie boven).
const gp=[[3,-5.3],[9,-5.3],[15,-5.3],[20,-5.3],[3,5.3],[9,5.3],[15,5.3],[20,5.3],[24.1,-1.2],[24.1,1.2],[-1.5,-2.35],[-1.5,2.25]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Kluizenarij OLV van de Besloten Tuin',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.1663100000004566'],description:'Neoclassicistische zaalkerk uit 1858 op de wierde van Warfhuizen, sinds 2001 kluiskapel: vijf traveeën met lisenen en rondboogvensters, driezijdige sluiting onder een schilddak met het ingangsportaal en een lunet in de oostgevel, en een bakstenen westtoren uit 1798 met wimbergen en een achtkante ingesnoerde spits; oorsprong midden op de westgevel van het schip, X-as langs de nok naar het oosten (de toren staat naar -X, west).',realWorld:{groundNapM:G,ridgeNapM:15.08,eaveNapM:10.68,roofPitchDeg:43.6,towerCorniceNapM:17.0,spireNapM:23.8,naveM:[23.36,9.24],towerM:[2.96,3.2],built:1858,towerBuilt:1798,rijksmonument:24010},sources:['https://nl.wikipedia.org/wiki/Warfhuizen','https://commons.wikimedia.org/wiki/Category:Voormalige_Hervormde_Kerk_(Warfhuizen)','https://www.openstreetmap.org/way/276680152','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1663100000004566','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
