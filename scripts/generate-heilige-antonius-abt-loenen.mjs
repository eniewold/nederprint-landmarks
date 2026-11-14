import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Heilige Antonius Abt in Loenen (gemeente Apeldoorn), Hoofdweg 51: neoclassicistische waterstaatskerk van E. Kroon,
// ingewijd 8 september 1849; de toren (tweede kwart 19e eeuw) is rijksmonument 8183. In 1927 kreeg de kerk twee lage
// zijbeuken. Eén BAG-pand (0200100000710701, bouwjaar 1849) voor kerk, toren, zijbeuken en sacristie.
// Het schip heeft één leien zadeldak van 44 graden (AHN-vlakfit, rms 0,07-0,12 m) dat aan de voorkant met een steil schild
// achter de toren afloopt en aan de achterkant over een driezijdige koorsluiting; onder de goot een witte kroonlijst. De
// zijbeuken hebben platte daken met tussen de traveeën schoorwanden die met een smal zadeldakje van de schipmuur naar de
// buitenmuur aflopen. De toren (3,2 m in het vierkant) staat in de voorgevel met een gebosseerd ingangsrisaliet en een
// rondboogdeur, een beeldnis en een rondboogvenster, en draagt boven een kroonlijst twee houten achtkante geledingen met
// galmgaten, elk met een kroonlijst, onder een achtzijdige naaldspits (register; foto's RCE en Commons 2010-2018).
// Gebouwstelsel: u langs de nok van de toren naar het koor (55,75 graden in RD, evenwijdig aan de BAG-gevels en de
// AHN-nok), v 90 graden linksom (naar het noordwesten); (0, 0) op RD 198472,5 / 459488,0 midden in het schip. Hoogtes in
// NAP; het maaiveld ligt rondom op NAP +21,8 tot +22,1 (AHN dtm_05m); het model staat op +22,0.
const slug='heilige-antonius-abt-loenen',G0=22.0,B=G0-.3,O=[198472.5,459488.0],deg=55.75,rad=deg*Math.PI/180;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
// Dakvlak z = a u + b v + c; trim snijdt alles erboven weg.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top=60)=>trim(prism(poly,B,top),planes);
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
// Dakvlak dat met helling k oploopt vanaf een goot op hoogte e langs de rand p-q, naar de kant van het punt inside.
const edgePlane=(p,q,e,k,inside)=>{const d=unit([q[0]-p[0],q[1]-p[1]]);let n=[-d[1],d[0]];
  if((inside[0]-p[0])*n[0]+(inside[1]-p[1])*n[1]<0)n=[-n[0],-n[1]];return [k*n[0],k*n[1],e-k*(p[0]*n[0]+p[1]*n[1])]};
const outN=(p,q,inside)=>{const [a,b]=edgePlane(p,q,0,1,inside);return [-a,-b]};
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
// Blinde nissen: het profiel (s, z) op het gevelvlak loopt aan de achterkant evenveel omlaag als de nis diep is, zodat het
// plafond onder 45 graden de muur in loopt. Rondboog als halve twaalfhoek.
const arched=(w,z0,z1)=>{const r=w/2,zc=z1-r,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const a=k*Math.PI/6;p.push([r*Math.cos(a),zc+r*Math.sin(a)])}return p};
const niche=([u,v],n,prof,depth=.35,front=.15)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
// Steunbeer op de muurlijn (u, v) met buitennormaal n: breedte w, uitsprong d, tot z1 aan de muur en z2 aan de voorkant.
const buttress=([u,v],n,w,d,z1,z2)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [e,z] of [[-.3,z1],[d,z2]])for(const zz of [B,z])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],zz]);return hull(p)};
// Kroonlijst langs de muur p-q: een kraag van dep m onder 45 graden met de bovenkant op z.
const band=(p,q,z,inside,dep=.3,h=.6)=>{const n=outN(p,q,inside),pts=[];for(const r of [p,q])for(const [e,zz] of [[-.3,z-h],[0,z-h],[dep,z-h+dep],[dep,z],[-.3,z]])pts.push([r[0]+n[0]*e,r[1]+n[1]*e,zz]);return hull(pts)};
// Kraag en plaat rond een veelhoek (toren, geledingen): van r0 op z0 onder 45 graden naar buiten tot r0+d, dan recht tot z1.
const grow=(poly,c,d)=>poly.map(([u,v])=>{const dx=u-c[0],dy=v-c[1],l=Math.hypot(dx,dy);return [u+dx/l*d*Math.SQRT2,v+dy/l*d*Math.SQRT2]});
const growOct=(c,r)=>circle(c,r/Math.cos(Math.PI/8),8,Math.PI/8);

// ---------------- Schip met voorschild en driezijdige koorsluiting ----------------
// BAG: muren op v = -5,96 en 5,5 (de voorste travee, tot u = -9,4, op -5,6), voorgevel op u = -13,85, koorsluiting tot
// u = 16,18 met schuine zijden naar v = -3,05 en 2,59. Zadeldak (AHN-vlakfit over 20 m): z = 34,40 - 0,956 v en
// z = 35,08 + 0,955 v, nok op v = -0,36 en NAP +34,74, goten op NAP +29,1 tot +29,4. Voorschild met helling 1,5 (56 graden)
// vanaf de goot op NAP +29,25 (AHN), koorsluiting met helling 1,0 vanaf NAP +29,4 (AHN: de nok eindigt op u = 11).
const NV0=-5.96,NV1=5.5,NF=-13.85,IN=[0,-.2];
const naveRoof=[[0,-.956,34.40],[0,.955,35.08]];
const apse=[[12.74,NV0],[16.18,-3.05],[16.18,2.59],[12.74,NV1]];
const bodyPoly=[[NF,-5.6],[-9.4,-5.6],[-9.4,NV0],...apse,[NF,NV1]];
const frontPlane=edgePlane([NF,-5.6],[NF,NV1],29.25,1.5,IN);
const apsePlanes=apse.slice(0,-1).map((p,i)=>edgePlane(p,apse[i+1],29.4,1.0,IN));
const nave=roofed(bodyPoly,[...naveRoof,frontPlane,...apsePlanes]);
// Witte kroonlijst onder de goot rondom (foto's), 0,3 m uitspringend.
const ez=(v)=>Math.min(34.40-.956*v,35.08+.955*v);
const eaves=union([band([NF,-5.6],[NF,NV1],29.25,IN),band([NF,NV1],apse[3],ez(NV1),IN),band([NF,-5.6],[-9.4,-5.6],ez(-5.6),IN),
  band([-9.1,NV0],apse[0],ez(NV0),IN),...apse.slice(0,-1).map((p,i)=>band(p,apse[i+1],29.4,IN))]);
// Steunberen op de hoeken van de koorsluiting, langs de bissectrice (BAG: 0,8 m breed), met een versnijding (geschat).
const bis=(a,b)=>unit([a[0]+b[0],a[1]+b[1]]);
const c1=outN(apse[0],apse[1],IN),c3=outN(apse[2],apse[3],IN);
const apseButt=union([[apse[0],bis(S,c1)],[apse[1],bis(c1,E)],[apse[2],bis(E,c3)],[apse[3],bis(c3,N)]]
  .map(([p,n])=>union([buttress(p,n,.8,.75,G0+2.6,G0+1.9),buttress(p,n,.8,.45,G0+5.6,G0+5.2)])));
// Voorste travee (het oude schip naast de toren): op de voorgevel per kant een rondboogvenster boven en onder, op de
// zijgevels een drielicht boven en een venster onder (foto's RCE).
const bodyCuts=[];
for(const v of [3.59,-3.56])bodyCuts.push(niche([NF,v],W,arched(.9,G0+1.95,G0+3.5)),niche([NF,v],W,arched(.9,G0+4.25,G0+5.75)));
for(const [v,n] of [[NV1,N],[-5.6,S]]){bodyCuts.push(niche([-11.6,v],n,arched(.9,G0+1.95,G0+3.45)));
  for(const s of [-.75,0,.75])bodyCuts.push(niche([-11.6+s,v],n,arched(.55,G0+4.6,G0+6.0),.3));}

// ---------------- Zijbeuken (1927) ----------------
// BAG: noordwestbeuk u = -9,4 tot 8,63 tot v = 9,31, zuidoostbeuk u = -9,78 tot 8,14 tot v = -9,6. Platte daken op
// NAP +26,3 (AHN) met een kroonlijst; per travee een rondboogvenster.
const AZ=26.3,aisleN=[-9.4,NV1-.2,8.63,9.31],aisleS=[-9.78,-9.6,8.14,NV0+.2];
const aisles=union([prism(rect(...aisleN),B,AZ),prism(rect(...aisleS),B,AZ),
  band([aisleN[0],9.31],[aisleN[2],9.31],AZ,[0,0],.2,.45),band([aisleS[0],-9.6],[aisleS[2],-9.6],AZ,[0,0],.2,.45),
  band([aisleN[0],9.31],[aisleN[0],NV1],AZ,[0,7],.2,.45),band([aisleS[0],-9.6],[aisleS[0],NV0],AZ,[0,-7],.2,.45)]);
// Schoorwanden op de BAG-steunberen (0,8 m breed, 0,6 m uitspringend): een wand van 1,0 m met een zadeldakje waarvan de
// nok van NAP +29,3 aan de schipmuur naar +27,3 op de beer afloopt (AHN 29,1-29,5 en 27,3-27,4).
const crossN=[-7.97,-2.17,2.52,8.2],crossS=[-8.48,-2.65,1.96,7.76];
const crossWall=(u,v0,v1)=>{const w=.5,p=[];for(const [v,zr] of [[v0,29.3],[v1,27.3]]){p.push([u,v,zr]);for(const s of [-w,w])p.push([u+s,v,zr-w],[u+s,v,B])}return hull(p)};
const cross=union([...crossN.map(u=>crossWall(u,NV1-.3,9.31+.6)),...crossS.map(u=>crossWall(u,NV0+.3,-9.6-.6))]);
const bays=(us)=>us.slice(0,-1).map((u,i)=>(u+us[i+1])/2);
const aisleCuts=[...bays(crossN).map(u=>niche([u,9.31],N,arched(.9,G0+1.8,G0+3.3))),...bays(crossS).map(u=>niche([u,-9.6],S,arched(.9,G0+1.8,G0+3.3)))];
// Sacristie aan de noordwestkant van het koor: BAG u = 8,6 tot 13,4, v tot 7,05; plat dak op NAP +24,6 (AHN).
const sacristy=prism(rect(8.6,NV1-.2,13.4,7.05),B,24.6);

// ---------------- Toren ----------------
// BAG: ingangsrisaliet u = -14,55 tot -13,85, v = -1,44 tot 1,61; de romp (3,2 m, foto's) staat daarop in de voorgevel en
// steekt tot u = -11,35 in het schip. Hoogtes uit de RCE-foto's (verticaal gecorrigeerd, geschaald op de kroonlijst van de
// voorgevel op NAP +29,0): risaliet tot NAP +26,6, kroonlijst van de romp tot NAP +34,75, onderste achtkante geleding
// (2,5 m over de vlakken) tot +37,8, bovenste (1,7 m) tot +40,0 en de naaldspits tot NAP +44,6 (AHN-top 45,1 met kruis).
const TC=[-12.95,.08],TH=1.6,TU0=TC[0]-TH,TV0=TC[1]-TH,TV1=TC[1]+TH,TTOP=34.3;
const tRect=(h)=>rect(TC[0]-h,TC[1]-h,TC[0]+h,TC[1]+h);
const shaft=prism(tRect(TH),B,TTOP);
const risCorn=union([hull([...at(rect(TU0,TV0,-13.0,TV1),26.15),...at(rect(TU0-.25,TV0-.25,-13.0,TV1+.25),26.4)]),prism(rect(TU0-.25,TV0-.25,-13.0,TV1+.25),26.39,26.65)]);
const cornice=union([hull([...at(tRect(TH),TTOP-.45),...at(tRect(TH+.45),TTOP)]),prism(tRect(TH+.45),TTOP-.01,34.75)]);
const tCuts=[niche([TU0,TC[1]],W,arched(1.6,G0+.35,G0+3.9),.45),niche([TU0,TC[1]],W,arched(.9,G0+4.9,G0+6.5)),
  niche([TU0,TC[1]],W,arched(.8,G0+8.6,G0+10.2))];
for(const [v,n] of [[TV0,S],[TV1,N]])tCuts.push(niche([TC[0],v],n,arched(.8,G0+8.9,G0+10.5)));
const L1=1.25,L1T=37.3,L2=.85,L2T=39.6,SPT=44.6;
const oct=(r,z)=>at(growOct(TC,r),z);
const lower=hull([...oct(L1,34.74),...oct(L1,L1T)]);
const lowerCorn=union([hull([...oct(L1,L1T-.35),...oct(L1+.35,L1T)]),hull([...oct(L1+.35,L1T-.01),...oct(L1+.35,37.8)])]);
const upper=hull([...oct(L2,37.79),...oct(L2,L2T)]);
const upperCorn=union([hull([...oct(L2,L2T-.3),...oct(L2+.3,L2T)]),hull([...oct(L2+.3,L2T-.01),...oct(L2+.3,40.0)])]);
const spire=hull([...oct(L2,39.99),[TC[0],TC[1],SPT]]);
// Galmgaten: rondboognissen op alle acht zijden van beide geledingen.
const lCuts=[];for(let k=0;k<8;k++){const a=k*Math.PI/4,n=[Math.cos(a),Math.sin(a)];
  lCuts.push(niche([TC[0]+n[0]*L1,TC[1]+n[1]*L1],n,arched(.7,35.2,36.7),.3),niche([TC[0]+n[0]*L2,TC[1]+n[1]*L2],n,arched(.45,38.1,39.05),.2));}
const tower=union([shaft.subtract(union(tCuts)),risCorn,cornice,union([lower,upper]).subtract(union(lCuts)),lowerCorn,upperCorn,spire]);

const church=union([nave,eaves,apseButt]).subtract(union(bodyCuts));
const side=union([aisles,cross]).subtract(union(aisleCuts));
const solid=union([church,side,sacristy,tower]).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1,0 m buiten de gevels (modelcoördinaten): voor de toren en de voorgevel, langs beide zijbeuken
// tussen de schoorwanden, voor de sacristie en de koorsluiting.
const gp=[[-15.3,TC[1]],[-14.6,-3.6],[-14.6,3.6],[-5.1,10.1],[.2,10.1],[5.4,10.1],[11,7.9],[-5.6,-10.4],[-.3,-10.4],[4.9,-10.4],[10.5,-6.8],[17,-.2]];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Heilige Antonius Abt Loenen',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0200100000710701'],
  description:'Heilige Antonius Abt in Loenen (E. Kroon, 1849; zijbeuken 1927): neoclassicistische waterstaatskerk onder één leien zadeldak met steil voorschild en driezijdige koorsluiting, witte kroonlijst, lage zijbeuken met platte daken en schoorwanden met zadeldakjes, sacristie, en een toren in de voorgevel met ingangsrisaliet, rondboogdeur, beeldnis, kroonlijst, twee achtkante houten geledingen met galmgaten en een achtzijdige naaldspits; oorsprong midden in het schip, x-as langs de nok naar het koor.',
  realWorld:{groundNapM:G0,groundNapRangeM:[21.8,22.1],naveRidgeNapM:34.74,naveEavesNapM:[29.1,29.4],naveRoofPitchDeg:43.7,aisleRoofNapM:AZ,sacristyRoofNapM:24.6,towerCorniceNapM:34.75,lowerLanternTopNapM:37.8,upperLanternTopNapM:40.0,spireTopNapM:SPT,towerM:[3.2,3.2],naveWidthM:+(NV1-NV0).toFixed(2),widthWithAislesM:18.91,lengthM:+(16.18-TU0).toFixed(2),built:'1846-1849, zijbeuken 1927',architect:'E. Kroon (Waterstaat)'},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/8183','https://reliwiki.nl/index.php/Loenen,_Hoofdweg_51_-_Antonius_Abt','https://www.wikidata.org/wiki/Q17613419','https://www.openstreetmap.org/way/268428308','https://commons.wikimedia.org/wiki/Category:Roman_Catholic_Church_(Loenen)','https://commons.wikimedia.org/wiki/File:Overzicht_noordwestgevel_met_kerktoren_-_Loenen_-_20359678_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Hoofdstraat,_aanzicht,_exterieur_-_Loenen_-_20141285_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Loenen,_de_katholieke_kerk_RM8183_IMG_3243_2018-05-09_11.44.jpg','https://commons.wikimedia.org/wiki/File:RKLoenen8183.JPG','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0200100000710701','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
