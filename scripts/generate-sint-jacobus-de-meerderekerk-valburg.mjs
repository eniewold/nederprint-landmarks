import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Jacobus de Meerderekerk, Kerkstraat 18 in Valburg (gemeente Overbetuwe); rooms-katholieke kerk van 1888 naar ontwerp
// van Alfred Tepe, gemeentelijk monument. Neogotische pseudobasiliek: een middenschip onder een steil zadeldak dat aan de
// koorzijde overgaat in een driezijdig gesloten apsis onder drie schilden, twee zijbeuken onder lessenaarsdaken met schuin
// afgesneden hoeken en schilden aan beide einden, en een vierkante voorgevel-toren met hoeksteunberen, galmgaten en een
// achtkante naaldspits op een laag schilddakje. Tegen de zuidoostelijke zijbeuk een lage, platte uitbouw; ten noordwesten
// van koor en zijbeuk een platte aanbouw (sacristie en verbinding met de pastorie, schuin op de kerk). Alles is één BAG-pand
// (1734101000006377).
// Gebouwstelsel: u langs de as van toren naar apsis (43,4 graden in RD: zijgevels in de BAG en de nok in AHN en 3D BAG
// evenwijdig), v 90 graden linksom (naar het noordwesten); u = 0, v = 0 op RD 182603,2 / 435918,7. De as van het middenschip
// (nok in het AHN) ligt op v = -0,07. De oorsprong van het model ligt midden in het schip (u = 12, v = -0,07).
// Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt rondom op +9,7 tot +10,2; de modelnul ligt op +9,85.
const slug='sint-jacobus-de-meerderekerk-valburg',G0=9.85,B=G0-.3,UO=12,VC=-.07;
const F0=[182603.2,435918.7],A=43.4*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(F0[0]+UO*ax[0]+VC*nx[0]).toFixed(2),+(F0[1]+UO*ax[1]+VC*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
const area=(P)=>P.reduce((s,[x0,y0],i)=>{const [x1,y1]=P[(i+1)%P.length];return s+x0*y1-x1*y0},0)/2;
const ccwP=(P)=>area(P)>0?P:[...P].reverse();
// Dakvlak dat vanaf de muurlijn p -> q (veelhoek tegen de klok in, binnenkant links) met helling k oploopt vanaf goothoogte e.
const facePlane=(p,q,k,e)=>{const t=unit([q[0]-p[0],q[1]-p[1]]),n=[-t[1],t[0]];return [k*n[0],k*n[1],e-k*(n[0]*p[0]+n[1]*p[1])]};
// Veelhoek met per zijde dezelfde verschuiving d naar buiten (convexe veelhoek tegen de klok in).
const offset=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  return {p:[p[0]+n[0]*d,p[1]+n[1]*d],t}});
  return L.map((l,i)=>{const k=L[(i+L.length-1)%L.length],den=k.t[0]*l.t[1]-k.t[1]*l.t[0];
    const s=((l.p[0]-k.p[0])*l.t[1]-(l.p[1]-k.p[1])*l.t[0])/den;return [k.p[0]+k.t[0]*s,k.p[1]+k.t[1]*s]})};
const oct=([cu,cv],r,z,ph=Math.PI/8)=>Array.from({length:8},(_,k)=>{const a=ph+k*Math.PI/4,f=r/Math.cos(Math.PI/8);return [cu+f*Math.cos(a),cv+f*Math.sin(a),z]});
// Goot- of kroonlijst rond een convexe veelhoek: onderkant 45 graden van de muur (zA) naar de rand (ov naar buiten), vlak tot zTop.
const cornice=(P,zA,ov,zTop)=>hull([...at(P,zA),...at(offset(P,ov),zA+ov),...at(offset(P,ov),zTop),...at(P,zTop)]);
// Spiegel een veelhoek (u, w) met w = afstand tot de as naar de zuidoostelijke (s = -1) of noordwestelijke (s = 1) zijde.
const side=(P,s)=>ccwP(P.map(([u,w])=>[u,VC+s*w]));

// Middenschip en apsis (BAG): muren op 3,12 m van de as, voorgevel op u = -0,9 (achter de toren), koormuren tot u = 22,0,
// dan twee schuine zijden naar de kopgevel op u = 24,85 (2,4 m breed). Zadeldak met de nok op +22,38 en helling 1,46
// (56 graden; AHN-dwarsprofiel over u = 4 tot 17, 3D BAG 56 graden), goot op +17,82 aan de muur; de apsis onder drie schilden
// met helling 1,66 (59 graden, 3D BAG), zodat de nok eindigt op u = 22,1 zoals in de 3D BAG. Kroonlijst met bakgoot: 0,3 m
// overstek, bovenkant +18,15 (AHN: vlak +18,1 tot +18,2 tussen 2,75 en 3,45 m van de as).
const NW=3.12,NR=22.38,NK=1.46,NE=NR-NK*NW,CA=22.0,CE=24.85,CH=1.2,AK=1.66;
const navePoly=side([[-0.9,-NW],[CA,-NW],[CE,-CH],[CE,CH],[CA,NW],[-0.9,NW]],1);
const navePlanes=[[0,NK,NR-NK*VC],[0,-NK,NR+NK*VC]];
for(let i=1;i<=3;i++)navePlanes.push(facePlane(navePoly[i],navePoly[i+1],AK,NE));
const nave=union([trim(prism(navePoly,B,40),navePlanes),cornice(navePoly,17.6,.3,18.15)]);

// Zijbeuken (BAG): buitenmuren op 6,08 m van de as, van de voorkant (u = -0,9, schuine hoek van (-0,9; 4,88) naar (0,3; 6,08))
// tot het oosteinde met twee schuine zijden ((18,4; 6,08) - (19,3; 4,4) - (19,3; 3,9) - (18,8; 3,12)). Lessenaarsdak met helling
// 0,82 (39 graden; AHN +16,9 op 3,5 m en +15,3 op 5,5 m van de as, 3D BAG 35-40 graden) van +17,38 tegen het middenschip naar
// de goot op +14,95, met schilden in dezelfde helling boven de schuine zijden en de kopse kanten; bakgoot met bovenkant +15,15
// (AHN zuidoost: vlak +15,15 van 5,4 tot 6,3 m) en 0,27 m overstek.
const AW=6.08,AE=14.95,AKK=.82;
const AI=NW-.1,aisleUW=[[-0.9,AI],[-0.9,4.88],[0.3,AW],[18.4,AW],[19.3,4.4],[19.3,3.9],[18.74,AI]];
const aisle=(s)=>{const P=side(aisleUW,s),planes=[];
  for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];if(Math.abs(Math.abs(p[1]-VC)-AI)<1e-6&&Math.abs(Math.abs(q[1]-VC)-AI)<1e-6)continue;planes.push(facePlane(p,q,AKK,AE))}
  return union([trim(prism(P,B,40),planes),cornice(P,14.6,.27,15.15)])};

// Toren (BAG): u = -2,12 tot 2,52, 4,54 m breed, muren tot +24,1. Hoeksteunberen aan de voorkant (0,8 m breed, 0,33 m diep, BAG)
// tot +20,5 met een kap van 45 graden (foto's: tot onder de ronde vensters). Een laag schilddakje met 0,3 m overstek (goot +24,4;
// AHN +24,6 op de rand) gaat over in de achtkante naald (vlakken naar de gevels): voet 3,4 m over de vlakken op +25,6, top op
// +35,3 (AHN +34,0 in de cel van de top; de flanken +30,2 op 1,05 m en +26,4 op 1,45 m van het hart; foto's: naald circa
// 0,65 maal de torenromp). Kruis en haan zijn dunner dan 0,9 m en weggelaten.
const TU0=-2.12,TU1=2.52,TH=2.27,TC=[(TU0+TU1)/2,VC],TT=24.1;
const towerPoly=rect(TU0,VC-TH,TU1,VC+TH);
const sq=(h,z)=>at(rect(TC[0]-(TU1-TU0)/2-h,TC[1]-TH-h,TC[0]+(TU1-TU0)/2+h,TC[1]+TH+h),z);
const tower=union([prism(towerPoly,B,TT),hull([...sq(0,TT-.3),...sq(.3,TT),...sq(.3,24.4)]),
  hull([...sq(.3,24.35),...oct(TC,1.7,25.6)]),hull([...oct(TC,1.7,25.55),[TC[0],TC[1],35.3]])]);
const buttress=(P,wall,z)=>hull([...at(P,B),...at(P,z),...wall.map(([u,v])=>[u,v,z+.4])]);
const towerButtresses=[-1,1].flatMap(s=>[
  buttress(side([[TU0-.33,1.4],[TU0+.1,1.4],[TU0+.1,2.2],[TU0-.33,2.2]],s),side([[TU0,1.4],[TU0,2.2]],s),20.5),
  buttress(side([[-2.11,TH-.1],[-1.34,TH-.1],[-1.34,TH+.33],[-2.11,TH+.33]],s),side([[-2.11,TH],[-1.34,TH]],s),20.5)]);
// Steunberen tussen de traveeën van de zijbeuken (BAG: 0,56 m breed; foto's: tot onder de goot), 0,6 m breed en 0,3 m diep tot
// +14,3 met een kap van 45 graden, en op de hoeken van de schuine voorkant.
const aisleButtresses=[-1,1].flatMap(s=>[2.2,6.1,10.1,18.1].map(u=>buttress(side([[u-.3,AW-.1],[u+.3,AW-.1],[u+.3,AW+.3],[u-.3,AW+.3]],s),side([[u-.3,AW],[u+.3,AW]],s),14.3)));
const canted=unit([1.2,1.2]);
for(const s of [-1,1]){const c=[-0.9+.35*canted[0],4.88+.35*canted[1]],t=canted,n=[-t[1],t[0]];
  const P=[[c[0]-t[0]*.3-n[0]*.1,c[1]-t[1]*.3-n[1]*.1],[c[0]+t[0]*.3-n[0]*.1,c[1]+t[1]*.3-n[1]*.1],[c[0]+t[0]*.3+n[0]*.3,c[1]+t[1]*.3+n[1]*.3],[c[0]-t[0]*.3+n[0]*.3,c[1]-t[1]*.3+n[1]*.3]];
  aisleButtresses.push(buttress(side(P,s),side([P[0],P[1]],s),14.3))}
// Steunberen op de hoeken van de apsis (BAG: 0,5 m diep), 0,6 m breed, langs de deellijn van de hoek, tot +16,8.
const apseButtresses=[[CA,NW,[1,1]],[CE,CH,[1,.4]]].flatMap(([u,w,d])=>[-1,1].map(s=>{const dir=unit([d[0],d[1]*s]),p=[u,VC+s*w],n=[-dir[1],dir[0]];
  const P=[[p[0]+n[0]*.3-dir[0]*.4,p[1]+n[1]*.3-dir[1]*.4],[p[0]-n[0]*.3-dir[0]*.4,p[1]-n[1]*.3-dir[1]*.4],[p[0]-n[0]*.3+dir[0]*.55,p[1]-n[1]*.3+dir[1]*.55],[p[0]+n[0]*.3+dir[0]*.55,p[1]+n[1]*.3+dir[1]*.55]];
  return buttress(ccwP(P),[P[0],P[1]],16.8)}));

// Lage uitbouw tegen de zuidoostelijke zijbeuk (BAG u = 14,07 tot 16,61, tot 7,42 m van de as; AHN en foto's: plat, +12,6).
const seBlock=prism(side([[14.07,AW-.05],[16.61,AW-.05],[16.61,7.42],[14.07,7.42]],-1),B,12.6);
// Aanbouw ten noordwesten van zijbeuk en koor (BAG, schuin op de kerk, vast aan de pastorie): plat dak op +13,5 (AHN), langs de
// zijbeuk (u < 18,6, tot v = 7,7) en tussen zijbeuk en koor (u = 18,6 tot 21,4, tot v = 5,6) lager op +12,7 (AHN +12,6-12,8).
const annexPoly=ccwP([[14.3,5.9],[15.92,7.65],[14.96,8.69],[17.54,11.05],[18.49,10.01],[23.37,14.48],[27.43,10.05],[25.26,8.05],[25.6,7.7],[21.8,3.98],[22.3,3.0],[14.3,3.0]]);
const annex=prism(annexPoly,B,13.5).subtract(union([prism(rect(14,5.8,18.6,7.7),12.7,14),prism(rect(18.6,2.9,21.4,5.6),12.7,14)]));

// Vensters, deuren en galmgaten als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt. Maten uit de foto's,
// geschaald op de torenhoogte (AHN) en de travee-breedte (BAG).
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const niche=([u,v],deg,prof,depth=.35,front=.1)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
const deg=(n)=>Math.atan2(n[1],n[0])*180/Math.PI;
// Zijbeuken: spitsboogvensters van 0,7 m (+11,85 tot +13,7), één in de schuine hoek en de voorkant, één in de eerste travee,
// twee in de volgende drie; de vijfde travee zit achter de uitbouw (zuidoost) en de aanbouw (noordwest).
const W=pointed(.7,11.85,13.7);
for(const s of [-1,1]){
  for(const u of [1.1,3.4,4.9,7.35,8.85,11.35,12.85])cuts.push(niche([u,VC+s*AW],s*90,W));
  cuts.push(niche([-0.9,VC+s*4.0],180,W));
  cuts.push(niche([-0.3,VC+s*5.48],deg([-canted[0],s*canted[1]]),W));
  // Koormuren tussen zijbeuk en apsis en de drie zijden van de apsis: hoge spitsboogvensters (+13,7 tot +17,1).
  cuts.push(niche([20.6,VC+s*NW],s*90,pointed(.9,13.7,17.1)));
  const d=unit([CE-CA,(CH-NW)*s]);cuts.push(niche([(CA+CE)/2,VC+s*(NW+CH)/2],deg([-s*d[1],s*d[0]]),pointed(.9,13.7,17.1)));
}
cuts.push(niche([CE,VC],0,pointed(.9,13.7,17.1)));
// Toren: deur (1,3 m, tot +12,6) en groot spitsboogvenster (1,6 m, +13,5 tot +17,6) in de voorgevel; op drie zijden twee kleine
// vensters (+19,2 tot +20,1) en twee galmgaten (0,75 m, +20,6 tot +23,6); aan de achterkant de galmgaten boven het schipdak.
cuts.push(niche([TU0,VC],180,pointed(1.3,B+.3,12.6),.4),niche([TU0,VC],180,pointed(1.6,13.5,17.6)));
for(const o of [-.6,.6]){
  cuts.push(niche([TU0,VC+o],180,pointed(.6,19.2,20.1),.3),niche([TU0,VC+o],180,pointed(.75,20.6,23.6)));
  for(const s of [-1,1])cuts.push(niche([TC[0]+o,VC+s*TH],s*90,pointed(.6,19.2,20.1),.3),niche([TC[0]+o,VC+s*TH],s*90,pointed(.75,20.6,23.6)));
  cuts.push(niche([TU1,VC+o],0,pointed(.75,21.9,23.6)));
}
// Aanbouw: vensters van 0,9 m (+10,7 tot +12,4) in de buitengevels.
const inside=(P,[x,y])=>{let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [xi,yi]=P[i],[xj,yj]=P[j];if((yi>y)!==(yj>y)&&x<(xj-xi)*(y-yi)/(yj-yi)+xi)c=!c}return c};
for(const [p,q,ts] of [[[14.3,5.9],[15.92,7.65],[.5]],[[14.96,8.69],[17.54,11.05],[.5]],[[18.49,10.01],[23.37,14.48],[.3,.7]]]){
  for(const t of ts){const m=[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t],tt=unit([q[0]-p[0],q[1]-p[1]]);let n=[tt[1],-tt[0]];
    if(inside(annexPoly,[m[0]+n[0]*.3,m[1]+n[1]*.3]))n=[-n[0],-n[1]];cuts.push(niche(m,deg(n),pointed(.9,10.7,12.4)))}}

const solid=union([nave,aisle(-1),aisle(1),tower,...towerButtresses,...aisleButtresses,...apseButtresses,seBlock,annex])
  .subtract(union(cuts)).translate([-UO,-VC,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,9 m buiten de gevels (gebouwstelsel, omgerekend naar het model): voor de toren, voor beide zijbeuken,
// langs beide zijgevels, langs het koor, voor de apsis en langs de buitengevels van de aanbouw.
const gp=[[-3.0,VC],[-1.7,VC-4.0],[-1.7,VC+4.0],[4,VC-6.9],[11,VC-6.9],[17.6,VC-6.9],[4,VC+6.9],[11,VC+6.9],[20.6,VC-3.95],[25.7,VC],[14.2,9.3],[20.5,12.6]]
  .map(([u,v])=>[+(u-UO).toFixed(2),+(v-VC).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Jacobus de Meerderekerk Valburg',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1734101000006377'],
  description:'Sint-Jacobus de Meerderekerk aan de Kerkstraat in Valburg: neogotische pseudobasiliek van 1888 (Alfred Tepe) met een middenschip onder een steil zadeldak en een driezijdige apsis, zijbeuken onder lessenaarsdaken met schuine hoeken en schilden, een voorgevel-toren met hoeksteunberen, galmgaten en een achtkante naald, steunberen, een lage uitbouw en een platte aanbouw naar de pastorie; vensters en deuren als blinde nissen; oorsprong midden in het schip, x-as langs de as van toren naar apsis (43,4 graden), +y naar het noordwesten.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:NR,naveEavesNapM:+NE.toFixed(2),aisleEavesNapM:AE,aisleTopNapM:+(AE+AKK*(AW-NW)).toFixed(2),towerEavesNapM:24.4,spireTopNapM:35.3,annexRoofNapM:13.5,naveWidthM:2*NW,widthM:2*AW,lengthM:+(CE-TU0).toFixed(2),built:1888,architect:'Alfred Tepe'},
  sources:['https://reliwiki.nl/index.php/Valburg,_Kerkstraat_18_-_Jacobus_de_Meerdere','https://commons.wikimedia.org/wiki/Category:Jacobus_de_Meerderekerk_(Valburg)','https://commons.wikimedia.org/wiki/File:Exterieur_(1888)_-_Valburg_-_20237931_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Valburg_(Overbetuwe)_RK_kerk.JPG','https://commons.wikimedia.org/wiki/File:Valburg,_andere_kerk_2008-03-23_08.37.JPG','https://commons.wikimedia.org/wiki/File:Valburg,_kerk2_foto2_2011-05-02_10.35.jpg','https://www.openstreetmap.org/way/297045424','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1734101000006377','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
