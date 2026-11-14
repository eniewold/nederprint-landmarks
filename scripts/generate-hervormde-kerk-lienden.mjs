import {union,hull,prism,rect,box,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde Kerk (Maagd Maria) in Lienden (gemeente Buren), Papestraat 1; rijksmonumenten 25836 (kerk) en 25837 (toren).
// Laatgotische dorpskerk: het koor met de sacristie van omstreeks 1400, in de eerste helft van de 15e eeuw een driebeukig,
// pseudobasilicaal schip onder één groot zadeldak en een rijzige westtoren van drie geledingen (de onderste met tufsteen
// bekleed), met een traptoren tegen de zuidzijde en een korte, ingesnoerde naaldspits. Het smallere koor heeft een
// driezijdige sluiting met schilden en hogere muren dan het schip; het noordvlak van het koordak loopt door over de sacristie.
// Schip en koor zijn witgepleisterd en hebben steunberen. Het hele complex is één BAG-pand (0214100000007097, bouwjaar 1650
// is een registratiejaar).
// Gebouwstelsel: u langs de nok naar het oosten (14,5 graden in RD: de nok van het schip ligt in het AHN van u = 11 tot 33 op
// v = 4,75-5,0, de nok van het koor ook; 3D BAG-dakvlakken 14,2-14,5 graden), v 90 graden linksom (noord); (u, v) = (0, 0)
// op de zuidwesthoek van de toren, RD 164077,5 / 440110,1. De oorsprong van het model ligt op (u, v) = (22, 4,85) in het
// schip. Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt rondom op NAP +8,40 tot +8,48.
const slug='hervormde-kerk-lienden',deg=14.5,rad=deg*Math.PI/180,G0=8.42,B=G0-.3,U0=22,V0=4.85;
const C0=[164077.5,440110.1],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top=60)=>trim(prism(poly,B,top),planes);
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
const outward=(p,q)=>[q[1]-p[1],p[0]-q[0]];
// Dakvlak dat op de lijn door p0 met buitennormaal n op hoogte e begint en met helling k naar binnen oploopt.
const edgePlane=(p0,n,e,k)=>{const [nu,nv]=unit(n);return [-k*nu,-k*nv,e+k*(nu*p0[0]+nv*p0[1])]};
// Convexe veelhoek (tegen de klok in) d naar buiten verschoven.
const grow=(poly,d)=>poly.map((p,i)=>{const a=poly[(i+poly.length-1)%poly.length],b=poly[(i+1)%poly.length];
  const n1=unit([p[1]-a[1],a[0]-p[0]]),n2=unit([b[1]-p[1],p[0]-b[0]]),m=unit([n1[0]+n2[0],n1[1]+n2[1]]),c=m[0]*n1[0]+m[1]*n1[1];
  return [p[0]+m[0]*d/c,p[1]+m[1]*d/c]});
// Kraag van 45 graden: van de veelhoek op z0 naar de d verder uitgezette veelhoek op z0 + d, en dan recht omhoog tot z1.
const collar=(poly,d,z0,z1)=>hull([...at(poly,z0),...at(grow(poly,d),z0+d),...at(grow(poly,d),z1)]);

// Schip (BAG: zuidgevel v = -4,28 tot -4,44, noordgevel v = 13,6 tot 14,0, westgevels van de zijbeuken u = 10,4, oostgevel
// u = 33,9): één zadeldak over de drie beuken met de nok op v = 4,85 en NAP +27,15 (AHN 27,0-27,15 over de hele lengte; de
// lijnen door beide dakvlakken snijden op 27,0-27,5) en helling 1,37 aan beide zijden (AHN noordvlak 1,39, zuidvlak 1,35;
// 3D BAG 53,6 en 53,9 graden). Goot zuid NAP +14,55, noord +14,9 (AHN 14-15 aan de dakvoet).
const RV=4.85,RZ=27.15,K=1.37,VS=-4.35,VN=13.8,UE=33.9;
const navePlanes=[[0,K,RZ-K*RV],[0,-K,RZ+K*RV]];
const nave=roofed([[10.4,VS],[UE,VS],[UE,VN],[10.4,VN],[10.4,9.4],[9.9,9.4],[9.9,.1],[10.4,.1]],navePlanes);
// Oostgevel van het schip boven het koordak: een gevelrand van 0,9 m die 0,3 m boven het dak uitsteekt, met op de top een
// schoorsteen van 1 m tot NAP +28,5 (foto's RCE 20139662 en 2009; AHN-piek 27,7 op u = 34).
const gable=trim(prism(rect(UE-.9,VS-.05,UE,VN+.05),B,40),navePlanes.map(([a,b,c])=>[a,b,c+.3]));
const chimney=box(UE-.75,RV-.5,25,UE+.25,RV+.5,28.5);

// Koor (BAG: zuidgevel v = 0,33, sluiting vanaf u = 41,2 met de oostzijde op u = 44,0): 9 m breed, symmetrisch om v = 4,85,
// driezijdige sluiting met gelijke zijden. Zadeldak met de nok op NAP +22,6 (AHN 22,3-22,5, lijnen door de vlakken 22,6-22,65);
// zuidvlak helling 1,18 (3D BAG 49,0 graden, AHN 1,17) tot de goot op NAP +17,3, noordvlak 1,135 (3D BAG 48,6 graden, AHN
// 1,135) dat over de sacristie doorloopt tot NAP +14,3 op v = 12,2 (3D BAG: één vlak van 13,2 tot 22,5). Schilden op de
// sluiting: oostzijde helling 1,7 (3D BAG 59,7 graden; AHN langs de nok 1,6-1,7), schuine zijden 1,47 (3D BAG 55,4-56,1).
const CZ=22.6,CS=1.18,CN=1.135,CE=17.3,CV0=.35,CV1=9.35,UC=44.0,CD=(CV1-CV0)/(1+Math.SQRT2)/Math.SQRT2;
const CP=[[UE-.2,CV0],[UC-CD,CV0],[UC,CV0+CD],[UC,CV1-CD],[UC-CD,CV1],[UE-.2,CV1]];
const choirSouth=[0,CS,CZ-CS*RV],choirNorth=[0,-CN,CZ+CN*RV];
const choirPlanes=[choirSouth,choirNorth,edgePlane(CP[1],outward(CP[1],CP[2]),CE,1.47),edgePlane(CP[2],E,CE,1.7),edgePlane(CP[3],outward(CP[3],CP[4]),CE+.15,1.47)];
const choir=roofed(CP,choirPlanes);
// Sacristie tegen de noordzijde van het koor (BAG: oostgevel u = 41,8, afgeschuinde noordoosthoek, noordgevel v = 12,2 tot
// u = 38,05 en daarwesten een travee tot v = 13,6): onder het doorlopende noordvlak van het koor, met schilden van helling 1,47
// boven de oostgevel en de afgeschuinde hoek op de gootlijn NAP +14,3.
const SP=[[UE-.2,8.5],[41.8,8.5],[41.8,11.2],[40.9,12.2],[38.05,12.2],[38.05,13.6],[UE-.2,13.6]];
const sacristy=roofed(SP,[choirNorth,edgePlane(SP[1],E,14.3,1.47),edgePlane(SP[2],outward(SP[2],SP[3]),14.3,1.47)]);

// Toren (BAG: westgevel u = -0,1, zuidgevel v = 0, noordgevel v = 9,5; AHN: dakrand u = 0,3 tot 10,0 en v = 0,0 tot 9,4,
// gootlijn NAP +39,6-39,9). Onderste geleding van tufsteen tot NAP +19,4 met een versnijding van 45 graden, middengeleding met
// een waterlijst op NAP +30,6, klokkenverdieping tot de kroonlijst op NAP +39,6 (verhoudingen van de frontale foto van de
// westgevel uit 2019, geschaald op de AHN-goot). Ingesnoerde naaldspits: een vierkante voet met overstek die van de goot met
// 47 graden (midden van de zijden) en 27 graden (hoeken; 3D BAG 30 graden) oploopt naar een achtkant op NAP +41,4 (AHN: rand
// 41-41,5 op 3,3 m van het hart), daarboven een achtkante naald met 70 graden (3D BAG 70-72; AHN: halve breedte 2,25 m op 44 m,
// 1,6 op 46, 0,75 op 48) tot NAP +50,4 (3D BAG 50,26; de AHN-piek 52,2 is het kruis met de windvaan, weggelaten).
const L=rect(-.1,-.1,10.0,9.55),T=rect(.2,.05,10.0,9.45),TC=[5.1,4.75],TE=39.6,TT=50.4,SB=41.4,SA=3.3;
const oct=(r,z)=>at(circle(TC,r/Math.cos(Math.PI/8),8,Math.PI/8),z);
const tower=union([prism(L,B,19.1),hull([...at(L,19.1),...at(T,19.4)]),prism(T,19.3,TE),collar(T,.15,30.45,30.6),collar(T,.3,TE-.3,TE),
  hull([...at(grow(T,.3),TE-.01),...oct(SA,SB)]),hull([...oct(SA,SB-.01),[...TC,TT]])]);
// Luiken in de naald boven het midden van elke torenzijde (RCE 20139662): dakkapelletjes van 1 m breed tot NAP +42,9.
const dormers=[0,90,180,270].map(a=>{const r=a*Math.PI/180,c=Math.cos(r),s=Math.sin(r),p=[];
  for(const [d,z] of [[SA+.15,SB-.2],[SA+.15,42.4],[SA-1.2,SB-.2],[SA-1.2,42.4]])for(const w of [-.5,.5])p.push([TC[0]+d*c-w*s,TC[1]+d*s+w*c,z]);
  for(const d of [SA+.15,SA-1.2])p.push([TC[0]+d*c,TC[1]+d*s,42.9]);return hull(p)});
// Traptoren tegen de zuidzijde (BAG: halve achtkant van u = 5,65 tot 8,56, tot 1,5 m voor de toren): muren tot NAP +35,4 en
// een spits dakje tot NAP +37,5 (3D BAG-dakvlakken 34,9-37,4, AHN 35,7-36,4 naast de top; foto 2019: tot in de klokkenverdieping).
const ST=[[5.65,.3],[5.65,-.55],[6.65,-1.5],[7.65,-1.5],[8.56,-.75],[8.56,.3]];
const stair=union([prism(ST,B,35.4),hull([...at(ST,35.39),[7.1,-.6,37.5]])]);

// Steunberen (BAG-uitsprongen): op volle diepte tot z1, een versnijding van 45 graden naar 55 % van de diepte, door tot z2 en
// een afdekking van 45 graden tegen de muur (foto's: de afdekkingen van het schip reiken tot de goot; op de luchtfoto steken
// de witte afdekkingen aan de noordzijde net boven de goot uit). Diagonaal op de hoeken van de sluiting en van de sacristie.
const buttress=([cu,cv],n,w,d,z1,z2)=>{const a=unit(n),t=[-a[1],a[0]],pt=(s,e,z)=>[cu+s*t[0]+e*a[0],cv+s*t[1]+e*a[1],z];const d2=d*.55,p=[];
  for(const s of [-w/2,w/2])p.push(pt(s,-.3,B),pt(s,d,B),pt(s,d,z1),pt(s,d2,z1+d-d2),pt(s,d2,z2),pt(s,0,z2+d2),pt(s,-.3,z2+d2));return hull(p)};
const buttresses=[];
for(const [u0,u1] of [[10.41,11.14],[15.21,16.16],[19.64,20.35],[23.84,24.48],[28.09,28.82],[32.94,33.67]])
  buttresses.push(buttress([(u0+u1)/2,VS],S,Math.max(u1-u0,.8),1.2,11.6,13.6));
for(const [u0,u1] of [[10.45,11.18],[15.5,16.22],[19.79,20.59],[24.18,24.81],[28.43,29.06],[33.59,34.22]])
  buttresses.push(buttress([(u0+u1)/2,VN],N,Math.max(u1-u0,.8),1.05,11.8,14.1));
buttresses.push(buttress([37.4,CV0],S,.8,1.1,13.6,16.4),buttress([41.55,CV0+.15],[.35,-1],.8,1.1,13.6,16.4));
for(const i of [2,3]){const p=CP[i],a=CP[i-1],b=CP[i+1];const n1=unit(outward(a,p)),n2=unit(outward(p,b));
  buttresses.push(buttress(p,[n1[0]+n2[0],n1[1]+n2[1]],.85,1.1,13.6,16.4))}
buttresses.push(buttress([41.45,11.6],[1,.9],.8,1.2,11.0,13.2));

// Vensters, deuren en nissen als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
const cuts=[];
// Schip: een spitsboogvenster van 1,3 m per travee, van NAP +10,4 tot +13,7 (foto's 2009-2019 van de zuidzijde; de noordzijde
// gelijk aangenomen); in de oostgevel boven het koordak een spitsboogvenster van 1,2 m (RCE 20139662).
for(const u of [13.2,17.9,22.1,26.3,30.9])cuts.push(niche([u,VS],S,pointed(1.3,10.4,13.7)));
for(const u of [13.3,18.0,22.4,26.6,31.2])cuts.push(niche([u,VN],N,pointed(1.3,10.4,13.9)));
cuts.push(niche([UE,RV],E,pointed(1.2,23.0,25.6)));
// Koor: hoge spitsboogvensters van 1,6 m van NAP +11,6 tot +16,6, twee in de zuidgevel en één in elke zijde van de sluiting.
for(const u of [35.6,39.4])cuts.push(niche([u,CV0],S,pointed(1.6,11.6,16.6)));
for(const [p,q] of [[CP[1],CP[2]],[CP[2],CP[3]],[CP[3],CP[4]]])cuts.push(niche(mid(p,q),outward(p,q),pointed(1.6,11.6,16.6)));
// Toren: westportaal met een spitsboogdeur van 1,6 m tot NAP +11,6 en daarboven een spitsboogvenster van 1,8 m van +12,4 tot
// +17,6; in de middengeleding drie hoge spitsboognissen van 1,4 m per zijde (NAP +20,0 tot +29,8; zuidzijde twee naast de
// traptoren), in de klokkenverdieping drie nissen van 1,3 m (NAP +31,2 tot +38,6), de middelste onder de wijzerplaat tot +36,0
// (foto's 2019 en RCE 20139683). De oostzijde van de middengeleding staat grotendeels achter het schip en heeft geen nissen.
cuts.push(niche([-.1,4.75],W,pointed(1.6,B+.3,11.6),.45),niche([-.1,4.75],W,pointed(1.8,12.4,17.6),.4));
const tf=[[[.2,9.45],[.2,.05],W],[[10.0,9.45],[.2,9.45],N],[[.2,.05],[10.0,.05],S],[[10.0,.05],[10.0,9.45],E]];
for(const [[a,b],[c,d],n] of tf){const Ln=Math.hypot(c-a,d-b),P=s=>[a+(c-a)*s/Ln,b+(d-b)*s/Ln],m=Ln/2;
  const st=n===S?[1.9,4.2]:[m-2.6,m,m+2.6];
  if(n!==E)for(const s of st)cuts.push(niche(P(s),n,pointed(1.4,20.0,29.8),.35));
  for(const s of st)cuts.push(niche(P(s),n,pointed(1.3,31.2,s===m?36.0:38.6),.35))}

const solid=union([nave,gable,chimney,choir,sacristy,tower,...dormers,stair,...buttresses]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1,5 m buiten de gevels (modelcoördinaten): voor de toren, langs de zuidgevel tussen de steunberen, voor
// het koor en de sluiting, langs de sacristie en de noordgevel. groundOffsetMetres is -0,5: met -0,3 lag het PDOK-maaiveld in de
// controle-export binnen de muren maar mediaan 0,36 m boven de voet (min 0,30), ondieper dan bij de andere kerken.
const gp=[[-.9,4.75],[2,-.9],[4.5,10.3],[13.2,-5.8],[22.1,-5.8],[30.9,-5.8],[35.6,-.5],[44.9,4.85],[42.8,9.5],[36,14.4],[22.4,14.9],[13.3,14.9]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Hervormde Kerk Lienden',origin:O,xAxis:axis,groundOffsetMetres:-.5,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0214100000007097'],
  description:'Hervormde Kerk (Maagd Maria, koor en sacristie omstreeks 1400, schip en toren eerste helft 15e eeuw) aan de Papestraat in Lienden: driebeukig pseudobasilicaal schip onder één steil zadeldak met steunberen en spitsboogvensters als nissen, een oostgevel met schoorsteen boven het smallere koor, het koor met hogere muren, een driezijdige sluiting met schilden en een noordvlak dat over de sacristie doorloopt, en een westtoren van drie geledingen met spitsboognissen, een traptoren tegen de zuidzijde en een ingesnoerde achtkante naaldspits met luiken; oorsprong in het schip, x-as langs de nok naar het oosten.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:RZ,naveEavesNapM:[+(RZ-K*(RV-VS)).toFixed(2),+(RZ-K*(VN-RV)).toFixed(2)],choirRidgeNapM:CZ,choirEavesNapM:CE,towerCorniceNapM:TE,spireTopNapM:TT,stairTurretTopNapM:37.5,naveM:[UE-10.4,VN-VS],choirM:[UC-UE,CV1-CV0],towerM:[10.0,9.4],built:'koor en sacristie ca. 1400, schip en toren eerste helft 15e eeuw; gerestaureerd 1978-1982'},
  sources:['https://reliwiki.nl/index.php/Lienden,_Papestraat_1_-_Hervormde_Kerk','https://nl.wikipedia.org/wiki/Hervormde_kerk_(Lienden)','https://monumentenregister.cultureelerfgoed.nl/monumenten/25836','https://monumentenregister.cultureelerfgoed.nl/monumenten/25837','https://www.wikidata.org/wiki/Q17415599','https://commons.wikimedia.org/wiki/Category:Maagd_Maria,_Lienden','https://www.openstreetmap.org/way/276580051','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0214100000007097','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
