// Lutherse kerk (Evangelisch-Lutherse of Duitse kerk), Hondstraat, Maastricht.
// Sobere bakstenen zaalkerk uit 1684 (schuilkerk zonder toren) met steil zadeldak; de
// puntgevel aan de Hondstraat kwam pas bij de straatverbreding van 1930 in zicht.
// Bouwstelsel (u, v): u langs de nok naar de voorgevel (oost, 11,1 graden linksom van RD-oost),
// v naar het noorden; hoogtes t.o.v. maaiveld NAP +49,0 m (voorplein aan de Hondstraat).
// Contour uit de BAG, dakvlakken uit AHN dsm_05m (helling 1,317 = 52,8 graden, nok NAP +66,97 m,
// RMSE 0,07 m) en de 3D BAG (LoD2.2); gevelindeling en paviljoen aan de westgevel uit Commons-foto's.
import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='lutherse-kerk-maastricht',B=-.3;
const P0=[176399.78,317534.95],TH=Math.atan2(317539.13-317534.95,176421.0-176399.78);
const EX=[Math.cos(TH),Math.sin(TH)],EY=[-Math.sin(TH),Math.cos(TH)];
const U0=10.8,V0=0;
const O=[+(P0[0]+U0*EX[0]+V0*EY[0]).toFixed(2),+(P0[1]+U0*EX[1]+V0*EY[1]).toFixed(2)];
// z <= a u + b v + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// blinde nis in een gevel: c = punt op het geveloppervlak, n = buitennormaal; top met stijging k*r (k=1: 45 graden)
const niche=([cu,cv],[nu,nv],w,z0,z1,k=1,depth=.35)=>{const r=w/2,t=[-nv,nu],p=[];for(const [a,z] of [[-r,z0],[r,z0],[r,z1-k*r],[-r,z1-k*r],[0,z1]])for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// rond venster (oculus) als nis: onderste helft rond, bovenkant spits onder 50 graden
const oculus=([cu,cv],[nu,nv],r,zc,depth=.35)=>{const t=[-nv,nu],q=[];for(let i=0;i<=8;i++){const a=Math.PI+Math.PI*i/8;q.push([r*Math.cos(a),zc+r*Math.sin(a)])}q.push([0,zc+1.2*r]);const p=[];for(const [a,z] of q)for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};

// Schip: BAG-contour (licht scheef, noordmuur 7,41 -> 7,02), zadeldak met nok op v = 0 op 17,97 m.
const RIDGE=17.97,K=1.317;
const hall=[[-.1,-7.07],[18.66,-7.18],[21.63,-7.37],[21.62,7.02],[15.77,7.29],[.11,7.41]];
const nave=roofed(hall,[[0,-K,RIDGE],[0,K,RIDGE]]);
// Voorgevel (oost, u = 21,63): kroonlijst op goothoogte met schuine kraag, middenrisaliet in de
// topgevel tot onder de dakrand, hardstenen plint en stoep voor de ingang.
const FU=21.63;
const cornice=hull([[FU-.05,-7,7.95],[FU-.05,6.7,7.95],[FU+.3,-7,8.3],[FU+.3,6.7,8.3],[FU+.3,-7,8.5],[FU+.3,6.7,8.5],[FU-.05,-7,8.5],[FU-.05,6.7,8.5]]);
const risalit=roofed([[FU-.05,-2.95],[FU+.3,-2.95],[FU+.3,2.95],[FU-.05,2.95]],[[0,-K,RIDGE-.15],[0,K,RIDGE-.15]]).trimByPlane([0,0,1],8.45);
const plinth=hull([[FU-.05,-7,B],[FU-.05,6.7,B],[FU+.25,-7,B],[FU+.25,6.7,B],[FU+.25,-7,.8],[FU+.25,6.7,.8],[FU-.05,-7,1.05],[FU-.05,6.7,1.05]]);
const stoep=prism([[FU,-1.8],[FU+1.3,-1.8],[FU+1.3,1.8],[FU,1.8]],B,.45);
// Paviljoen tegen de westgevel (zuidelijke helft): halve achthoek met leien schilddak en plat topje.
const PAV=[[.05,-1.3],[-2,-1.3],[-3,-2.3],[-3,-4.1],[-2,-5.1],[.05,-5.1]];
const pavInset=[[.05,-2.4],[-1,-2.4],[-1.55,-2.95],[-1.55,-3.45],[-1,-4],[.05,-4]];
const pavilion=union([prism(PAV,B,3.6),hull([...PAV.map(([u,v])=>[u,v,3.55]),...pavInset.map(([u,v])=>[u,v,4.95])])]);

let solid=union([nave,cornice,risalit,plinth,stoep,pavilion]);
const cuts=[];
// voorgevel: ingang met blokwerkomlijsting, twee rondboogvensters, rond venster en ovale galmopening in de top
cuts.push(niche([FU+.25,0],[1,0],1.8,.45,4.1,1,.6));
for(const v of [-4.45,4.45])cuts.push(niche([FU,v],[1,0],2.4,3.3,7.7,1));
cuts.push(oculus([FU+.3,0],[1,0],.9,10.6,.6),oculus([FU+.3,0],[1,0],.65,13.8,.6));
// zijgevels: vijf segmentboogvensters aan de tuinzijde (zuid), drie aan de noordkant boven de lage
// aanbouwen (verder oost zit het buurpand uit 1940 tegen de muur)
const south=u=>u<18.66?-7.07-(u+.1)/18.76*.11:-7.18-(u-18.66)/2.97*.19;
const north=u=>7.41-(u-.11)/15.66*.12;
for(const u of [1.9,5.7,9.5,13.3,17.1])cuts.push(niche([u,south(u)],[0,-1],1.8,3.3,7.4,1));
for(const u of [1.9,5.7,9.5])cuts.push(niche([u,north(u)],[0,1],1.8,3.6,7.4,1));
// westgevel: ronde ventilatieopening in de top; paviljoen: tuindeur en twee schuine vensters
cuts.push(oculus([0,1],[-1,0],.55,14.4));
cuts.push(niche([-3,-3.2],[-1,0],1.2,.7,3.1,1,.3));
for(const [c,n] of [[[-2.5,-1.8],[-.707,.707]],[[-2.5,-4.6],[-.707,-.707]]])cuts.push(niche(c,n,.9,1.4,3.1,1,.3));
solid=solid.subtract(union(cuts)).translate([-U0,-V0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
const S=(u,v)=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Lutherse kerk Maastricht',origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.3,
  groundSamplePoints:[S(3,-7.9),S(9,-7.9),S(15,-7.9),S(2,8.1),S(6,8.1),S(-3.8,1),S(-3.8,-3.2),S(-1,-6),S(23.5,-4.5),S(23.5,4.5)],
  replacesBuildings:['NL.IMBAG.Pand.0935100000019831'],
  description:'Sobere bakstenen zaalkerk uit 1684 aan de Hondstraat met steil zadeldak, puntgevel met kroonlijst en oculi en een paviljoen tegen de westgevel; oorsprong midden in de kerk op maaiveld, +X langs de nok naar de voorgevel (oost).',
  realWorld:{groundNapM:49.0,ridgeNapM:66.97,eavesNapM:57.5,roofPitchDeg:52.8,lengthM:21.7,widthM:14.4},
  sources:['https://nl.wikipedia.org/wiki/Lutherse_kerk_(Maastricht)','https://monumentenregister.cultureelerfgoed.nl/monumenten/27116','https://commons.wikimedia.org/wiki/Category:Lutherse_Kerk_(Maastricht)','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000019831','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
