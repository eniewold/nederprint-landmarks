// Sint-Corneliuskerk (voorheen Sint-Martinuskerk), Borgharen (Maastricht).
// Neogotische eenbeukige kruiskerk van Johannes Kayser (1887-1888): westtoren met hoekgedeelde
// steunberen, traptorentje en achtzijdige naaldspits op een ingesnoerde voet met vier lucarnes,
// schip van drie traveeën, dwarsschip met driezijdig gesloten armen, trapgevel boven de oostwand
// van de kruising, driezijdig gesloten koor, en een lage platte sacristie rond het koor.
// Bouwstelsel (u, v): u langs de as naar het koor (22 graden linksom van RD-oost), v naar het
// noordnoordwesten; hoogtes t.o.v. maaiveld NAP +45,45 m. Maten uit BAG, 3D BAG (LoD2.2,
// dakhellingen) en AHN dsm_05m; vensters, dakkapellen, steunberen en torendetails uit foto's.
import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='sint-corneliuskerk-maastricht',B=-.3;
const TH=22*Math.PI/180,EX=[Math.cos(TH),Math.sin(TH)],EY=[-Math.sin(TH),Math.cos(TH)];
const P0=[176213.12,320867.22],U0=21,V0=0;
const O=[+(P0[0]+U0*EX[0]+V0*EY[0]).toFixed(2),+(P0[1]+U0*EX[1]+V0*EY[1]).toFixed(2)];
// z <= a u + b v + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z0=B,z1=45)=>{let s=prism(poly,z0,z1);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak per gevelzijde van een convexe veelhoek (linksom): goot zE op de muur, helling s; skip = zijden zonder dakvlak.
const edgePlanes=(poly,zE,s,skip=[])=>poly.flatMap((p,i)=>{if(skip.includes(i))return[];const q=poly[(i+1)%poly.length],l=Math.hypot(q[0]-p[0],q[1]-p[1]),nu=(q[1]-p[1])/l,nv=-(q[0]-p[0])/l,d=nu*p[0]+nv*p[1];return[[-s*nu,-s*nv,zE+s*d]]});
// Convexe veelhoek naar buiten verschoven over d (alleen de zijden in 'edges', standaard alle).
const grow=(poly,d,edges=null)=>{const N=poly.length,nrm=poly.map((p,i)=>{const q=poly[(i+1)%N],l=Math.hypot(q[0]-p[0],q[1]-p[1]);const on=!edges||edges.includes(i);return on?[(q[1]-p[1])/l,-(q[0]-p[0])/l]:[0,0]});
  return poly.map((p,i)=>{const a=nrm[(i+N-1)%N],b=nrm[i];const k=1+a[0]*b[0]+a[1]*b[1];if(Math.hypot(...a)===0)return[p[0]+b[0]*d,p[1]+b[1]*d];if(Math.hypot(...b)===0)return[p[0]+a[0]*d,p[1]+a[1]*d];return[p[0]+(a[0]+b[0])/k*d,p[1]+(a[1]+b[1])/k*d]})};
// Bouwdeel met dak en overstekende goot (0,3 m) op een kraag van 45 graden.
const OV=.3;
const roofedWing=(poly,zE,s,skip=[])=>{const planes=edgePlanes(poly,zE,s,skip),eaves=poly.map((_,i)=>i).filter(i=>!skip.includes(i)),big=grow(poly,OV,eaves),zk=zE-s*OV;
  return union([roofed(poly,planes),roofed(big,planes,zk),hull([...poly.map(([u,v])=>[u,v,zk-OV]),...big.map(([u,v])=>[u,v,zk+.01])])])};
// blinde spitsboognis in een gevel: c op het geveloppervlak, n buitennormaal
const niche=([cu,cv],[nu,nv],w,z0,z1,depth=.4)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const r=w/2,t=[-nv,nu],p=[];for(const [a,z] of [[-r,z0],[r,z0],[r,z1-1.1*r],[-r,z1-1.1*r],[0,z1]])for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// rechthoekige nis (vensters van de sacristie)
const boxNiche=([cu,cv],[nu,nv],w,z0,z1,depth=.3)=>{const t=[-nv,nu],p=[];for(const a of [-w/2,w/2])for(const z of [z0,z1])for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// steunbeer tegen een gevel: voet c op de muur, n buitennormaal, breedte w; tiers [[uitsprong, top]] met afzaat van 45 graden
const buttress=([cu,cv],[nu,nv],w,tiers)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const t=[-nv,nu];return union(tiers.map(([p,zt])=>{const q=[];for(const a of [-w/2,w/2]){for(const [d,z] of [[-.3,B],[p,B],[-.3,zt],[p,zt-p]])q.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z])}return hull(q)}))};
// dakkapel met zadeldakje: front op c (op het dakvlak), n buitennormaal, terug tot 'back' m de kap in
const dormer=([cu,cv],[nu,nv],w,zb,ze,zt,back)=>{const t=[-nv,nu],p=[];for(const d of [0,-back]){for(const a of [-w/2,w/2])for(const z of [zb,ze])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);p.push([cu+d*nu,cv+d*nv,zt])}return hull(p)};
const ring=(c,r,n,z,ph=0)=>circle(c,r,n,ph).map(([x,y])=>[x,y,z]);
const D=Math.SQRT1_2;

// Schip: muren v = ±5,15 van u 4,4 (toren) tot de kruising; zadeldak 51,8 graden (3D BAG), nok 16,0 m, goot 9,46 m.
const NW=5.15,NR=16,NS=1.27;
const navePoly=[[4.2,-NW],[25,-NW],[25,NW],[4.2,NW]];
const nave=roofedWing(navePoly,NR-NS*NW,NS,[1,3]);
// Dwarsschip: muren u 17-25 (as u 21), driezijdig gesloten armen tot v = ±10,24; schilddaken 57 graden, nok 16,0 m.
const TA=21,TW=4,TS=1.55,TE=NR-TS*TW,TF=10.24,DP=TW*(1-Math.tan(Math.PI/8)),TK=TF-DP;
const tp=[[TA-TW,-TK],[TA-TW+DP,-TF],[TA+TW-DP,-TF],[TA+TW,-TK],[TA+TW,TK],[TA+TW-DP,TF],[TA-TW+DP,TF],[TA-TW,TK]];
const transept=roofedWing(tp,TE,TS);
// Trapgevel boven de oostwand van de kruising (u 24,5-25,5): vier treden van 1 m en een topstuk tot 16,8 m.
const gable=union([...[0,1,2,3].map(k=>prism(rect(24.5,-(NW-k),25.5,NW-k),B,NR-NS*(NW-k-1)+.4)),prism(rect(24.5,-1.15,25.5,1.15),B,16.8)]);
// Koor: muren v = ±4,0, driezijdige sluiting tot u 33,5; schilddak 51 graden, nok 14,2 m tegen de trapgevel.
const CW=4,CF=33.5,CK=CF-DP,CS=1.25,CE=14.2-CS*CW;
const cp=[[25,-CW],[CK,-CW],[CF,-(CW-DP)],[CF,CW-DP],[CK,CW],[25,CW]];
const choir=roofedWing(cp,CE,CS,[5]);
// Lage platte sacristie rond het koor (3,7 m) en lage aanbouw aan de zuidzijde van het schip (2,6 m).
const sacristy=prism([[24.95,-11.3],[31,-11.3],[31,-7.55],[35.8,-7.55],[35.8,7.55],[31,7.55],[31,11.3],[24.95,11.3]],B,3.7);
const southAnnex=prism(rect(8.2,-7.55,16.3,-NW+.1),B,2.6);

// Westtoren 6,0 x 6,0 m (hart u 1,4), muren tot 24,2 m, kraag naar een voet van 6,6 m op 24,5 m,
// achtzijdige naaldspits tot 38,6 m met ingesnoerde voet (hoekschilden) en vier lucarnes.
const TC=[1.4,0],TH2=3.0,TTOP=24.2,SB=24.5,ST=38.6,SA=2.9;
const sq=(h,z)=>[[TC[0]-h,TC[1]-h,z],[TC[0]+h,TC[1]-h,z],[TC[0]+h,TC[1]+h,z],[TC[0]-h,TC[1]+h,z]];
const oct=(a,z)=>ring(TC,a/Math.cos(Math.PI/8),8,z,Math.PI/8);
const apo=z=>SA*(ST-z)/(ST-SB);
let tower=union([prism(rect(TC[0]-TH2,-TH2,TC[0]+TH2,TH2),B,TTOP),hull([...sq(TH2,TTOP-.01),...sq(3.3,SB)]),prism(rect(TC[0]-3.3,-3.3,TC[0]+3.3,3.3),SB-.01,SB+.2)]);
const spire=union([hull([...sq(3.3,SB+.2),...oct(apo(28.5),28.5)]),hull([...oct(SA,SB+.2),[TC[0],TC[1],ST]])]);
// lucarnes op de vier hoofdvlakken
const lucarnes=[[1,0],[-1,0],[0,1],[0,-1]].map(n=>dormer([TC[0]+2.95*n[0],TC[1]+2.95*n[1]],n,1.0,25.4,28.4,29.6,1.5));
// hoeksteunberen: twee per hoek, met afzaten op 9 en 16 m en een schuine kop op 22,5 m
const tb=[];const tiers=[[.8,9],[.6,16],[.4,22.5]];
for(const sv of [-1,1]){
  tb.push(buttress([TC[0]-TH2,sv*(TH2-.45)],[-1,0],.9,tiers));             // westgevel, bij de hoek
  tb.push(buttress([TC[0]-TH2+.45,sv*TH2],[0,sv],.9,tiers));               // zijgevel, westhoek
  tb.push(buttress([TC[0]+TH2-.45,sv*TH2],[0,sv],.9,tiers));               // zijgevel, oosthoek
}
// traptorentje in de noordwesthoek: achtkant tot 11,5 m met spits tot 13,5 m
const SC=[-1.4,3.1];
const stair=union([prism(circle(SC,.95,8,Math.PI/8),B,11.5),hull([...ring(SC,.95,8,11.49,Math.PI/8),[SC[0],SC[1],13.5]])]);
tower=union([tower,spire,...lucarnes,...tb,stair]);
const tcuts=[];
// westportaal en het grote westvenster met roos
tcuts.push(niche([TC[0]-TH2,0],[-1,0],2.6,B,5.4,.6),niche([TC[0]-TH2,0],[-1,0],2.4,7,13.6,.4));
// blindnissen en galmgaten: drie per gevel op 14,3-18 m (niet in de oostgevel onder het dak), galmgat en twee nissen op 19-23 m
for(const [n,t] of [[[-1,0],[0,1]],[[0,1],[1,0]],[[0,-1],[1,0]],[[1,0],[0,1]]]){
  const c=[TC[0]+TH2*n[0],TC[1]+TH2*n[1]];
  for(const o of [-1.3,0,1.3]){if(n[0]<1)tcuts.push(niche([c[0]+o*t[0],c[1]+o*t[1]],n,.9,14.3,18,.35));tcuts.push(niche([c[0]+o*t[0],c[1]+o*t[1]],n,o?.9:1.2,19,23.2,.35))}
}
tower=tower.subtract(union(tcuts));

// Steunberen van schip, dwarsschip en koor.
const bs=[];
for(const sv of [-1,1]){
  for(const u of [4.85,8.8,13])bs.push(buttress([u,sv*NW],[0,sv],.9,[[.9,4],[.5,8.6]]));
  for(const [p,n] of [[[TA+TW-DP,sv*TF],[.383,sv*.924]],[[TA-TW+DP,sv*TF],[-.383,sv*.924]],[[TA+TW,sv*TK],[.924,sv*.383]],[[TA-TW,sv*TK],[-.924,sv*.383]]])bs.push(buttress(p,n,.9,[[.6,4.5],[.4,8.8]]));
  for(const [p,n] of [[[CK,sv*CW],[.383,sv*.924]],[[CF,sv*(CW-DP)],[.924,sv*.383]]])bs.push(buttress(p,n,.9,[[.6,5.5],[.4,8.3]]));
}
// Dakkapellen: twee per schipzijde, één op elke dwarsarm, drie op het koor.
const dk=[];
for(const sv of [-1,1]){
  for(const u of [6.6,15])dk.push(dormer([u,sv*3.6],[0,sv],1.3,NR-NS*3.6-.15,12.6,13.4,1.8));
  dk.push(dormer([TA,sv*8.4],[0,sv],1.3,TE+TS*(TF-8.4)-.15,13.6,14.5,1.6));
  dk.push(dormer([27.2,sv*2.6],[0,sv],1.2,CE+CS*(CW-2.6)-.15,12,12.8,1.6));
}
dk.push(dormer([31.9,0],[1,0],1.2,CE+CS*(CF-31.9)-.15,12.2,13,1.7));

let solid=union([nave,transept,gable,choir,sacristy,southAnnex,tower,...bs,...dk]);
const cuts=[];
// schip: drie spitsboogvensters per zijde
for(const sv of [-1,1])for(const u of [6.6,10.9,15])cuts.push(niche([u,sv*NW],[0,sv],1.4,3.6,8.4));
// dwarsarmen: vensters in de drie sluitingsvlakken en in de west- en oostwand
for(const sv of [-1,1]){
  cuts.push(niche([TA,sv*TF],[0,sv],1.3,3.2,8.4));
  for(const su of [-1,1])cuts.push(niche([TA+su*(TW-DP/2),sv*(TF+TK)/2],[su*D,sv*D],1.1,3.4,8.2));
  cuts.push(niche([TA-TW,sv*6.6],[-1,0],1.1,3.4,8.2),niche([TA+TW,sv*6.6],[1,0],1.1,4.6,8.2));
}
// koor: vensters boven de sacristie
cuts.push(niche([CF,0],[1,0],1.1,4.6,8.4));
for(const sv of [-1,1])cuts.push(niche([(CK+CF)/2,sv*(CW+CW-DP)/2],[D,sv*D],1.1,4.6,8.4),niche([28.1,sv*CW],[0,sv],1.1,4.6,8.4));
// sacristie: rechthoekige vensters
for(const sv of [-1,1])cuts.push(boxNiche([35.8,sv*4],[1,0],1.6,1,2.8),boxNiche([28,sv*11.3],[0,sv],2,1,2.8));
solid=solid.subtract(union(cuts)).translate([-U0,-V0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
const S=(u,v)=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Corneliuskerk Maastricht',origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.3,
  groundSamplePoints:[S(-3.2,1.2),S(-3.2,-1.5),S(1.4,-4.1),S(6.6,6),S(10.9,6),S(6.2,-6),S(12,-8.3),S(21,11),S(21,-11),S(28,12.1),S(28,-12.1),S(36.6,0)],
  replacesBuildings:['NL.IMBAG.Pand.0935100000017768'],
  description:'Sint-Corneliuskerk in Borgharen (Kayser, 1887-1888): westtoren met achtzijdige naaldspits en lucarnes, schip van drie traveeën, dwarsschip met driezijdige armen, trapgevel boven de kruising, driezijdig koor en platte sacristie; oorsprong in de kruising op maaiveld, +X langs de as naar het koor (oostnoordoost).',
  realWorld:{groundNapM:45.45,naveRidgeNapM:61.45,naveEavesNapM:54.91,transeptRidgeNapM:61.45,choirRidgeNapM:59.65,stepGableTopNapM:62.25,towerEavesNapM:69.95,spireTopNapM:84.05,sacristyRoofNapM:49.15,lengthM:38.1,widthM:22.6},
  sources:['https://nl.wikipedia.org/wiki/Sint-Corneliuskerk_(Borgharen)','https://commons.wikimedia.org/wiki/Category:Sint-Corneliuskerk_(Borgharen)','https://www.openstreetmap.org/way/276323479','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000017768','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
