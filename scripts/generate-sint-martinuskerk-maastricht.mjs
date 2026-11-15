// Sint-Martinuskerk, Wyck (Maastricht).
// Neogotische kruisbasiliek van Pierre Cuypers (1857-1858), niet geöriënteerd: de 70 m hoge toren
// staat midden in de oostgevel aan de Rechtstraat, het koor met driezijdige sluiting wijst naar de Maas
// (west). Schip, dwarsschip en koor even hoog onder leien zadeldaken met kleine dakkapellen;
// zijbeuken met lessenaarsdak, steunberen met pinakels en luchtbogen; sacristie en pastorie (Boosten,
// 1923) en een voormalige kas (nu garage) aan de koorzijde.
// Bouwstelsel (u, v): u langs de kerkas naar de toren (oost, 7,9 graden rechtsom van RD-oost, gemeten
// aan de nokken en gevels), v naar het noorden; oorsprong in de viering op maaiveld NAP +47,75 m.
// Maten uit BAG (contour), AHN dsm_05m (nokken, goten, toren en spits) en foto's (vensters, portalen,
// pinakels, dakkapellen). De 3D BAG heeft dit pand niet.
import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='sint-martinuskerk-maastricht',B=-.3;
const TH=-7.9*Math.PI/180,EX=[Math.cos(TH),Math.sin(TH)];
const O=[176897.3,317914.27];
// z <= a u + b v + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z=70)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// blinde spitsboognis in een gevel: c op het geveloppervlak, n buitennormaal
const niche=([cu,cv],[nu,nv],w,z0,z1,depth=.4)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const r=w/2,t=[-nv,nu],p=[];for(const [a,z] of [[-r,z0],[r,z0],[r,z1-1.1*r],[-r,z1-1.1*r],[0,z1]])for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
const sq=(cu,cv,h,z)=>[[cu-h,cv-h,z],[cu+h,cv-h,z],[cu+h,cv+h,z],[cu-h,cv+h,z]];
// pinakel: vierkante schacht met vierzijdig spitsje
const pinnacle=(cu,cv,h,z0,z1,top)=>union([prism(rect(cu-h,cv-h,cu+h,cv+h),z0,z1),hull([...sq(cu,cv,h,z1-.01),[cu,cv,top]])]);
// achthoek met platte zijden langs u en v, apothema a
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,k)=>{const ang=(22.5+45*k)*Math.PI/180,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(ang),cv+r*Math.sin(ang),z]});

// Hoofdbeuk: schip en koor even breed (muren v ±4,9), goot 19,0 m, nok 24,3 m (47 graden).
// Koor met driezijdige sluiting (3/8 achthoek, middelpunt u -16,5) en dakschilden op dezelfde helling.
const RIDGE=24.3,SL=1.08,W=4.9,AC=-16.5;
const apseFaces=[180,135,225].map(d=>[Math.cos(d*Math.PI/180),Math.sin(d*Math.PI/180)]);
const apsePoly=[[AC,-W],[AC-2.03,-W],[AC-W,-2.03],[AC-W,2.03],[AC-2.03,W],[AC,W]];
const vessel=roofed([[22.2,-W],[22.2,W],...apsePoly.slice().reverse()],[[0,-SL,RIDGE],[0,SL,RIDGE],...apseFaces.map(([a,b])=>[-SL*a,-SL*b,RIDGE+SL*(a*AC)])]);
// Dwarsschip: muren u ±4,85, kopgevels v ±14,65, zelfde nok en helling.
const transept=roofed(rect(-4.85,-14.65,4.85,14.65),[[-SL,0,RIDGE],[SL,0,RIDGE]]);
// Zijbeuken langs schip (tot de oostgevel u 28,2) en de eerste koortravee: lessenaarsdak 12,7 -> 10,6 m.
const lean=(u0,u1,side)=>roofed(side>0?rect(u0,3.9,u1,10.05):rect(u0,-10.05,u1,-3.9),[[0,-.425*side,12.55+.425*5.3]]);
const aisles=[lean(4.8,28.2,1),lean(4.8,28.2,-1),lean(-9.5,-4.8,1),lean(-9.5,-4.8,-1)];
// Steunberen van de zijbeuken met pinakel, en luchtbogen als dichte schoren boven het zijbeukdak.
const bays=[8.75,13.25,17.75,22.4];
const buttresses=[];
for(const s of [1,-1]){
  for(const u of [...bays,28.0,-9.5]){
    const v0=s*10.0,v1=s*10.85;
    buttresses.push(hull([[u-.45,v0,B],[u+.45,v0,B],[u-.45,v1,B],[u+.45,v1,B],[u-.45,v0,11.2],[u+.45,v0,11.2],[u-.45,v1,10.2],[u+.45,v1,10.2]]));
    buttresses.push(pinnacle(u,s*10.3,.45,10.0,13.2,15.0));
  }
  for(const u of bays.slice(0,3)){
    const p=[];for(const du of [-.45,.45])p.push([u+du,s*4.8,12.2],[u+du,s*4.8,16.2],[u+du,s*9.9,10.2],[u+du,s*9.9,13.4]);
    buttresses.push(hull(p));
  }
  // steunberen op de hoeken van het dwarsschip met torentjes en spitsje (zie foto vanaf de Maas)
  for(const u of [-4.85,4.85])buttresses.push(pinnacle(u+.35*Math.sign(u),s*14.95,.7,B,21.0,24.8));
}
// Koor: steunberen op de hoeken van de sluiting en langs de koormuren.
const choirButtresses=[];
for(const [cu,cv,ang] of [[AC-2.03,W,112.5],[AC-W,2.03,157.5],[AC-W,-2.03,202.5],[AC-2.03,-W,247.5],[-13,W,90],[-13,-W,270]]){
  const a=ang*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const w of [-.45,.45])for(const [d,z] of [[-.3,B],[1.1,B],[1.1,13.5],[-.3,16.2]])p.push([cu+w*t[0]+d*n[0],cv+w*t[1]+d*n[1],z]);
  choirButtresses.push(hull(p));
}
// Lage aanbouwen langs het koor: zuid lessenaarsdak 6,0 -> 4,9 m, noord plat 4,55 m.
const annexS=roofed(rect(-19,-10.2,-9.5,-4.8),[[0,.21,6.0+.21*4.8]]);
const annexN=prism(rect(-18.5,4.8,-9.5,9.4),B,4.55);
// Sacristie en pastorie (Boosten, 1923): zadeldak met nok langs u op v 14,85 (16,05 m), 54 graden,
// en een plat verbindingsdeel naar het noordtransept.
const sacristy=roofed(rect(-18.55,9.35,-7.4,19.35),[[0,-1.4,16.05+1.4*14.85],[0,1.4,16.05-1.4*14.85]]);
const link=prism(rect(-7.5,9.3,-4.8,14.65),B,11.85);
// Voormalige kas, nu garage: lessenaarsdak naar het zuiden, plat bovenvlak 5,95 m.
const garage=union([roofed(rect(-29.2,5.75,-18.5,12.85),[[0,.85,3.0-.85*5.75]],5.95),prism(rect(-21.3,12.8,-18.5,14.8),B,5.95)]);
// Lage aanbouw tegen het zuidtransept met lessenaarsdak 6,35 -> 3,55 m.
const annexT=roofed(rect(-2.4,-20.65,4.3,-14.6),[[0,.47,6.35+.47*14.65]]);
// Noordportaal in het dwarsschip met wimperg.
const portalN=union([prism(rect(-2.6,14.6,2.3,15.7),B,6.2),hull([[-2.6,14.6,6.1],[2.3,14.6,6.1],[-2.6,15.7,6.1],[2.3,15.7,6.1],[-.15,14.6,9.0],[-.15,15.7,9.0]])]);
// Zij-ingangen in de oostgevels van de zijbeuken met wimperg.
const sidePortals=[1,-1].map(s=>union([prism(rect(28.1,s>0?6.3:-8.7,28.9,s>0?8.7:-6.3),B,4.8),hull([[28.1,s*6.3,4.75],[28.9,s*6.3,4.75],[28.1,s*8.7,4.75],[28.9,s*8.7,4.75],[28.1,s*7.5,6.9],[28.9,s*7.5,6.9]])]));

// Toren: schacht 8,0 x 8,0 m (hart u 26,15) met hoeksteunberen tot de omgang op 26,65 m en pinakels;
// klokkenverdieping 6,8 x 6,8 m tot 37,65 m met hoekpinakels; ingesnoerde achtkante naaldspits
// (voet 37,65 m, uitlopend tot 40,3 m) met vier dakkapelletjes, top 65,0 m (AHN 62,95 m op de
// hoogste 0,5 m-cel; Wikipedia noemt 70 m met kruis).
const TC=[26.15,0],TH2=4.0,BH=3.4,BELL=37.65;
let tower=prism(rect(TC[0]-TH2,-TH2,TC[0]+TH2,TH2),B,26.65);
const tparts=[];
for(const su of [1,-1])for(const sv of [1,-1]){
  const cu=TC[0]+su*(TH2-.35),cv=sv*(TH2-.35);
  tparts.push(prism(rect(cu-.8,cv-.8,cu+.8,cv+.8),B,12));
  tparts.push(hull([...sq(cu,cv,.8,11.99),...sq(cu,cv,.62,12.6)]));
  tparts.push(prism(rect(cu-.62,cv-.62,cu+.62,cv+.62),12.5,25.2));
  tparts.push(pinnacle(cu,cv,.62,25.1,29.4,31.6));
  tparts.push(pinnacle(TC[0]+su*(BH-.45),sv*(BH-.45),.45,BELL-2.6,BELL+1.4,BELL+3.6));
}
const belfry=prism(rect(TC[0]-BH,-BH,TC[0]+BH,BH),26.5,BELL);
const spire=union([hull([...oct(TC[0],0,BH,BELL-.05),...oct(TC[0],0,3.05,40.3)]),hull([...oct(TC[0],0,3.05,40.25),[TC[0],0,65.0]])]);
// dakkapelletjes in de spits op de vier hoofdzijden (onderkant schuin onder 45 graden)
const apo=z=>3.05*(65-z)/(65-40.3);
for(const [nu,nv] of [[1,0],[-1,0],[0,1],[0,-1]]){
  const t=[-nv,nu],p=[];
  for(const w of [-.5,.5]){
    const P=(d,z)=>[TC[0]+w*t[0]+d*nu,w*t[1]+d*nv,z];
    p.push(P(apo(43.4)+.7,42.2),P(apo(43.4)+.7,43.5),P(apo(41.4)-.4,41.4),P(apo(44.6)-.4,43.5));
  }
  p.push([TC[0]+(apo(44.2)+.7)*nu,(apo(44.2)+.7)*nv,44.3],[TC[0]+(apo(45.5)-.4)*nu,(apo(45.5)-.4)*nv,44.3]);
  tparts.push(hull(p));
}
// hoofdportaal met wimperg aan de Rechtstraat
const portal=union([prism(rect(TC[0]+TH2-.1,-3,31.0,3),B,9.4),hull([[TC[0]+TH2-.1,-3,9.3],[31,-3,9.3],[TC[0]+TH2-.1,3,9.3],[31,3,9.3],[TC[0]+TH2-.1,0,13.6],[31,0,13.6]])]);
tower=union([tower,belfry,spire,portal,...tparts]);

let solid=union([vessel,transept,...aisles,...buttresses,...choirButtresses,annexS,annexN,sacristy,link,garage,annexT,portalN,...sidePortals,tower]);

// Dakkapellen: twee op elk dakvlak van schip en koor.
const dormers=[];
for(const u of [7.0,15.5,-7.5,-14.0])for(const s of [1,-1]){
  const p=[];for(const v of [s*2.9,s*1.0])p.push([u-.55,v,21.0],[u+.55,v,21.0],[u-.55,v,22.3],[u+.55,v,22.3],[u,v,22.95]);
  dormers.push(hull(p));
}
solid=union([solid,...dormers]);

const cuts=[];
// zijbeuken: spitsboogvensters tussen de steunberen; lichtbeuk: vensters boven het zijbeukdak
for(const s of [1,-1]){
  for(const u of [6.8,11.0,15.5,20.05,25.3])cuts.push(niche([u,s*10.05],[0,s],1.7,2.6,8.8));
  for(const u of [6.8,11.0,15.5,20.0])cuts.push(niche([u,s*4.9],[0,s],1.7,13.4,18.1,.35));
  if(s<0)cuts.push(niche([-7.2,s*10.05],[0,s],1.7,2.6,8.8));
  cuts.push(niche([-7.2,s*4.9],[0,s],1.7,13.4,18.1,.35));
  // koor boven de lage aanbouwen
  for(const u of [-11.3,-14.8])cuts.push(niche([u,s*4.9],[0,s],1.7,7.2,17.8,.35));
  // dwarsschip: venster in de oostmuur van beide armen, grote vensters in de kopgevels
  cuts.push(niche([4.85,s*12.4],[1,0],1.8,3,17));
  cuts.push(niche([0,s*14.65],[0,s],5.0,s>0?9.6:7.4,18.2,.45));
  // aanzetten van de oostgevels van de zijbeuken: venster boven de zij-ingang
  cuts.push(niche([28.2,s*7.5],[1,0],1.4,7.6,10.4,.35));
  // torenschacht: vensters in de zijkanten boven het zijbeukdak
  cuts.push(niche([TC[0],s*TH2],[0,s],1.7,16,23));
}
cuts.push(niche([-4.85,-12.4],[-1,0],1.8,7,17));
// sluiting van het koor: drie hoge vensters
for(const [a,b] of apseFaces)cuts.push(niche([AC+W*a,W*b*1.0+0],[a,b],1.7,6.5,17.5,.35));
// noordportaal en de deur van het zuidelijke aanbouwtje
cuts.push(niche([-.15,15.7],[0,1],2.0,B,4.8,.5));
// sacristie: vensters in de noordgevel en de westgevel
for(const u of [-16.2,-12.9,-9.6])cuts.push(niche([u,19.35],[0,1],1.2,2.2,5.2,.3));
cuts.push(niche([-18.55,14.85],[-1,0],1.4,6.5,10.8,.3));
// toren: hoofdingang, groot venster erboven, galmgaten op vier zijden
cuts.push(niche([31.0,0],[1,0],3.2,B,7.6,.6),niche([TC[0]+TH2,0],[1,0],2.6,14.5,22.6));
for(const [nu,nv] of [[1,0],[-1,0],[0,1],[0,-1]])cuts.push(niche([TC[0]+BH*nu,BH*nv],[nu,nv],1.9,28.3,36.2));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Martinuskerk Maastricht',origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.3,
  groundSamplePoints:[[7,11.4],[19,11.4],[7,-11.4],[19,-11.4],[31.7,5.5],[31.7,-5.5],[3.6,16.2],[0,-21.4],[-22.2,0],[-14,-11],[-12,20.2],[-30,9]],
  replacesBuildings:['NL.IMBAG.Pand.0935100000022541'],
  description:'Neogotische kruisbasiliek van Cuypers (1857-1858) in Wyck met toren en naaldspits in de oostgevel, zijbeuken met luchtbogen en driezijdig gesloten koor; oorsprong in de viering op maaiveld, +X langs de as naar de toren (oost).',
  realWorld:{groundNapM:47.75,naveRidgeNapM:72.05,naveEavesNapM:66.75,aisleEavesNapM:58.35,towerGalleryNapM:74.4,belfryTopNapM:85.4,spireTopNapM:112.75,lengthM:52.4,widthTranseptM:29.3},
  sources:['https://nl.wikipedia.org/wiki/Sint-Martinuskerk_(Maastricht)','https://www.wikidata.org/wiki/Q2301723','https://www.openstreetmap.org/way/276399387','https://commons.wikimedia.org/wiki/Category:Sint-Martinuskerk_(Maastricht)','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
