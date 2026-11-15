// Johannes de Doperkerk (Sint-Jan Baptistkerk), Limmel, Maastricht.
// Neogotische kruisbasiliek van Carl Weber (1863-1864), toren vernieuwd 1867,
// in 1913 door Auguste Taurel vergroot met zijbeuken, transept, koor en sacristieën.
// Bouwstelsel (u, v): u langs de as naar het koor (oost, 9,8 graden linksom van RD-oost),
// v naar het noorden; hoogtes t.o.v. maaiveld NAP +46,2 m. Maten uit BAG, 3D BAG (LoD2.2,
// dakvlakken als planvergelijkingen) en AHN dsm_05m; spits en vensters uit Commons-foto's.
import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='johannes-de-doperkerk-maastricht',B=-.3;
const TH=9.8*Math.PI/180,EX=[Math.cos(TH),Math.sin(TH)],EY=[-Math.sin(TH),Math.cos(TH)];
const U0=17,V0=2.1,P0=[177380,319570];
const O=[+(P0[0]+U0*EX[0]+V0*EY[0]).toFixed(2),+(P0[1]+U0*EX[1]+V0*EY[1]).toFixed(2)];
// z <= a u + b v + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// hellend vlak dat vanaf een gevellijn (p0, binnennormaal n) met helling k oploopt vanaf goothoogte e
const eave=(p0,n,k,e)=>{const l=Math.hypot(...n),m=[n[0]/l,n[1]/l];return [k*m[0],k*m[1],e-k*(m[0]*p0[0]+m[1]*p0[1])]};
// blinde spitsboognis in een gevel: c op het geveloppervlak, n buitennormaal
const niche=([cu,cv],[nu,nv],w,z0,z1,depth=.4)=>{const r=w/2,t=[-nv,nu],p=[];for(const [a,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[-r,z1-1.2*r],[0,z1]])for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// steunbeer met afzaat onder 45 graden
const buttress=([cu,cv],[nu,nv],w,p,h)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const r=w/2,t=[-nv,nu],q=[];for(const a of [-r,r]){const s=[cu+a*t[0],cv+a*t[1]];q.push([s[0]-.3*nu,s[1]-.3*nv,B],[s[0]-.3*nu,s[1]-.3*nv,h],[s[0]+p*nu,s[1]+p*nv,B],[s[0]+p*nu,s[1]+p*nv,h-p])}return hull(q)};
const ring=(c,r,n,z,ph=0)=>Array.from({length:n},(_,i)=>{const a=ph+2*Math.PI*i/n;return [c[0]+r*Math.cos(a),c[1]+r*Math.sin(a),z]});

// Middenschip u 3,0..30,0, muren v -3,0 en 7,2, nok 15,8 m, dakhelling 0,96 (44 graden).
const nave=roofed(rect(3,-3,30,7.2),[[0,.96,15.8-.96*V0],[0,-.96,15.8+.96*V0]]);
// Zijbeuken met lessenaarsdak 7,5 -> 5,2 m (helling 0,47).
const aisleN=roofed(rect(3,6.9,22.4,12.1),[[0,-.47,7.5+.47*7.2]]);
const aisleS=roofed(rect(3,-8,22.4,-2.7),[[0,.47,7.5-.47*3]]);
// Transept u 22,3..29,8, nok dwars op de as op 10,7 m (helling 0,87), topgevels op v 12,1 en -8,0.
const transept=roofed(rect(22.3,-8,29.8,12.1),[[.87,0,10.7-.87*26.05],[-.87,0,10.7+.87*26.05]]);
// Koor met driezijdige sluiting (3/8), goot 10,9 m, nok 14,7 m, schilddak op elke zijde.
const choirPoly=[[29.9,-1.9],[35,-1.9],[37.34,.44],[37.34,3.76],[35,6.1],[29.9,6.1]];
const choir=roofed(choirPoly,[eave([0,-1.9],[0,1],.95,10.9),eave([0,6.1],[0,-1],.95,10.9),eave([37.34,0],[-1,0],.95,10.9),eave([35,-1.9],[-1,1],.95,10.9),eave([35,6.1],[-1,-1],.95,10.9)]);
// Sacristieën naast het koor, lessenaarsdaken uit de 3D BAG.
const sacN=roofed([[29.8,6],[35,6],[31.36,10.47],[29.8,10.47]],[[-.69,-.7,32.25]]);
const sacS=roofed([[29.8,-1.8],[35,-1.8],[34.8,-4.85],[32,-9.5],[29.4,-9.5],[29.4,-7.9],[29.8,-7.9]],[[-.5,.34,22.83]]);
// Aanbouw in de zuidwesthoek: lessenaar tegen de toren en een plat bijgebouw van 2,4 m.
const corner=roofed(rect(-.8,-3.2,3.1,.4),[[0,1.05,8.19],[.78,0,5.86]]);
const annex=prism([[-.8,-3.1],[1.4,-7.1],[1.9,-7.8],[2.9,-8],[3.1,-8],[3.1,-3]],B,2.4);

// Toren: kern 4,0 x 4,0 m, hart (1,2; 2,1), muren tot 22,0 m, hoeksteunberen tot 11,5 m,
// kroonlijst onder 45 graden, ingesnoerde spits: vierkante voet tot 24,6 m, achtkante naald tot 30,4 m.
const TC=[1.2,V0],TH2=2,TOP=22;
let tower=prism(rect(TC[0]-TH2,TC[1]-TH2,TC[0]+TH2,TC[1]+TH2),B,TOP);
const tcuts=[];
for(const [su,sv] of [[-1,-1],[-1,1],[1,-1],[1,1]]){
  if(su>0)continue; // oostelijke hoeken zitten in het schip
  const cu=TC[0]+su*TH2,cv=TC[1]+sv*TH2,o=.45,i=.85;
  const sq=(dz,shr)=>{const u0=Math.min(cu-su*i,cu+su*(o-shr)),u1=Math.max(cu-su*i,cu+su*(o-shr)),v0=Math.min(cv-sv*i,cv+sv*(o-shr)),v1=Math.max(cv-sv*i,cv+sv*(o-shr));return [[u0,v0,dz],[u1,v0,dz],[u1,v1,dz],[u0,v1,dz]]};
  tower=tower.add(hull([...sq(B,0),...sq(11,0),...sq(11.45,.45)]));
}
const sq=(h,z)=>[[TC[0]-h,TC[1]-h,z],[TC[0]+h,TC[1]-h,z],[TC[0]+h,TC[1]+h,z],[TC[0]-h,TC[1]+h,z]];
const cornice=hull([...sq(TH2,TOP-.1),...sq(2.25,TOP+.15),...sq(2.25,TOP+.45)]);
const spire=union([hull([...sq(2.25,TOP+.45),...ring(TC,1.05/Math.cos(Math.PI/8),8,24.6,Math.PI/8)]),hull([...ring(TC,1.05/Math.cos(Math.PI/8),8,24.6,Math.PI/8),[TC[0],TC[1],30.4]])]);
// galmgaten (twee per zijde), westportaal met venster, blinde boog op de noordgevel
for(const [c,n] of [[[TC[0],TC[1]+TH2],[0,1]],[[TC[0],TC[1]-TH2],[0,-1]],[[TC[0]-TH2,TC[1]],[-1,0]],[[TC[0]+TH2,TC[1]],[1,0]]]){const t=[-n[1],n[0]];for(const s of [-.55,.55])tcuts.push(niche([c[0]+s*t[0],c[1]+s*t[1]],n,.8,16.2,20,.35))}
tcuts.push(niche([TC[0]-TH2,TC[1]],[-1,0],1.4,B,3.5,.5),niche([TC[0]-TH2,TC[1]],[-1,0],.9,5.4,10,.35),niche([TC[0],TC[1]+TH2],[0,1],1.8,1,10.4,.35));
tower=union([tower.subtract(union(tcuts)),cornice,spire]);

// Steunberen: zijbeuken tussen de traveeën, topgevels transept, koorsluiting.
const bay=(22.4-3)/5,bays=[0,1,2,3,4].map(i=>3+bay*(i+.5));
const parts=[];
for(let i=1;i<5;i++)parts.push(buttress([3+bay*i,12.1],[0,1],.9,.5,4.7),buttress([3+bay*i,-8],[0,-1],.9,.5,4.7));
for(const u of [3.45,21.95])parts.push(buttress([u,12.1],[0,1],.9,.5,4.7),buttress([u,-8],[0,-1],.9,.5,4.7));
for(const u of [22.75,29.35])parts.push(buttress([u,12.1],[0,1],.9,.6,6.2),buttress([u,-8],[0,-1],.9,.6,6.2));
for(const [p,n] of [[[35,-1.9],[.38,-.92]],[[37.34,.44],[.92,-.38]],[[37.34,3.76],[.92,.38]],[[35,6.1],[.38,.92]]])parts.push(buttress(p,n,.9,.8,8.6));
// zijingang in de westelijke travee van de noordbeuk: omlijsting met frontonnetje
const porch=hull([[4.93-1.1,11.8,B],[4.93+1.1,11.8,B],[4.93-1.1,12.5,B],[4.93+1.1,12.5,B],[4.93-1.1,11.8,3.1],[4.93+1.1,11.8,3.1],[4.93-1.1,12.5,3.1],[4.93+1.1,12.5,3.1],[4.93,11.8,3.9],[4.93,12.5,3.9]]);

let solid=union([nave,aisleN,aisleS,transept,choir,sacN,sacS,corner,annex,tower,porch,...parts]);
const cuts=[];
bays.forEach((u,i)=>{cuts.push(niche([u,-3],[0,-1],1,8.1,10.2,.35),niche([u,7.2],[0,1],1,8.1,10.2,.35),niche([u,-8],[0,-1],1.3,1.6,4.4));if(i>0)cuts.push(niche([u,12.1],[0,1],1.3,1.6,4.4))});
cuts.push(niche([4.93,12.5],[0,1],1.2,B,2.7,.9));
for(const v of [12.1,-8])cuts.push(niche([26.05,v],[0,Math.sign(v)],2.6,1.8,8.8,.4));
cuts.push(niche([37.34,V0],[1,0],1.5,3,9.6),niche([36.17,-.73],[1,-1],1.5,3,9.6),niche([36.17,4.93],[1,1],1.5,3,9.6));
cuts.push(niche([32.5,6.1],[0,1],1.2,6.4,10.2,.35),niche([32.5,-1.9],[0,-1],1.2,6.7,10.2,.35));
cuts.push(niche([33.2,8.3],[.76,.65],.9,.8,2.6,.35),niche([33.4,-7.2],[.857,-.516],.9,.8,2.6,.35));
solid=solid.subtract(union(cuts)).translate([-U0,-V0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
const S=(u,v)=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Johannes de Doperkerk Maastricht',origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.3,
  groundSamplePoints:[S(6,12.9),S(14,12.9),S(20,12.9),S(6,-8.8),S(14,-8.8),S(20,-8.8),S(-2,V0),S(2.2,10),S(38.1,V0),S(26,12.9),S(26,-8.8),S(34.1,-7.6)],
  replacesBuildings:['NL.IMBAG.Pand.0935100000103191'],
  description:'Neogotische kruisbasiliek in Limmel (Weber 1864, vergroot door Taurel 1913) met westtoren en ingesnoerde spits; oorsprong midden schip op maaiveld, +X langs de as naar het koor (oost).',
  realWorld:{groundNapM:46.2,naveRidgeNapM:62.0,choirRidgeNapM:60.9,transeptRidgeNapM:56.9,aisleEavesNapM:51.4,towerCorniceNapM:68.2,spireTopNapM:76.6,lengthM:38.5,widthM:20.1},
  sources:['https://nl.wikipedia.org/wiki/Johannes_de_Doperkerk_(Limmel)','https://commons.wikimedia.org/wiki/Category:Sint-Jan-de-Doperkerk_(Limmel,_Maastricht)','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000103191','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
