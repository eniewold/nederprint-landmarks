import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint Maartenskerk, Molenstraat 17 in Ophemert (gemeente West Betuwe); rijksmonumenten 30352 (kerk) en 30353 (toren).
// Hervormde dorpskerk: een laatgotisch veelhoekig gesloten koor met steunberen (natuursteenblokken) uit de vroege 16e eeuw,
// een zaalschip dat in 1858 werd vernieuwd en in 1955 opnieuw, in een aan het koor aangepaste trant, en een laatgotische
// westtoren van tufsteen met bakstenen banden (eerste helft 16e eeuw, in 1940 en 1944-1945 beschadigd en hersteld). De toren
// heeft drie geledingen met spaarvelden (rondboognissen), een galmgeleding met drie nissen per zijde, en een ingesnoerde
// achtkante naaldspits van leien op een vierkante voet met overstek. Schip en koor liggen onder één doorlopend leien zadeldak
// met een opgelichte goot langs het schip; het smallere koor heeft hogere muren en een schild over de driezijdige sluiting.
// Kerk en toren zijn samen één BAG-pand (0304100000000378, bouwjaar 1856).
// Gebouwstelsel: u langs de zijgevels van het schip (22,1 graden in RD, de richting van beide BAG-langsgevels), van de
// westgevel van het schip (u = 0) naar het koor; y 90 graden linksom, y = 0 op de nok (RD-hoek van het schip 155221,45 /
// 428560,71 ligt op u = 0, y = -7,45). De nok ligt in het AHN en de 3D BAG op 7,45-7,55 m van de zuidgevel, iets noordelijker
// dan het midden van de BAG-contour; het AHN-dak loopt ook aan de noordkant 0,5-1 m verder door. Het model is symmetrisch
// om de nok gebouwd met de BAG-breedtes van schip en koor. De oorsprong ligt op de as bij u = 10,5.
// Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt rondom op +6,2 tot +6,6; de modelnul ligt op +6,35.
const slug='sint-maartenskerk-ophemert',G0=6.35,B=G0-.3,UO=10.5,VC=7.45;
const C0=[155221.45,428560.71],A=22.1*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+UO*ax[0]+VC*nx[0]).toFixed(2),+(C0[1]+UO*ax[1]+VC*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b y + c voor elk vlak [a, b, c]; trimUp houdt juist wat erboven ligt (onderkant van een overstek).
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const trimUp=(s,[a,b,c])=>{const n=Math.hypot(a,b,1);return s.trimByPlane([-a/n,-b/n,1/n],c/n)};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
const sq=(c,h,z)=>at(rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h),z);
// Veelhoek (tegen de klok in) met per zijde i (P[i] -> P[i+1]) een eigen verschuiving naar buiten.
const offset=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t}});
  return L.map((l,i)=>{const k=L[(i+L.length-1)%L.length],den=k.t[0]*l.t[1]-k.t[1]*l.t[0];
    const s=((l.p[0]-k.p[0])*l.t[1]-(l.p[1]-k.p[1])*l.t[0])/den;return [k.p[0]+k.t[0]*s,k.p[1]+k.t[1]*s]})};

// Dak van schip en koor: twee vlakken met helling 1,47 (55,8 graden; AHN 1,45-1,5 aan beide kanten, 3D BAG 54,8 en 55,8
// graden) tot de nok op NAP +22,8 (3D BAG 22,80; AHN 22,5 op 0,25 m naast de nok).
const R=22.8,K=1.47,mains=[[0,K,R],[0,-K,R]];
// Schip (BAG): u = 0 tot 16,37, 14,2 m breed. Langs beide gevels een opgelichte goot: de muur eindigt op +13,8 (3D BAG
// 13,51 zuid en 14,11 noord) en het dak loopt daar 2,1 m lang met helling 0,77 (38 graden; 3D BAG 38,2 en 37 graden; AHN
// 14,4 op 0,65 m en 14,9-15,1 op 1,65 m binnen de gevel) tot het in het hoofdvlak overgaat. Overstek 0,3 m met een
// onderkant van 45 graden.
const NU1=16.37,WN=7.1,E=13.8,KK=.77,KZ=2.2;
const kicks=[[0,KK,E+KK*WN],[0,-KK,E+KK*WN]];
// Dak van het schip boven de rechthoek (u0..u1, y0..y1), dz hoger: hoofdvlakken plus de opgelichte gootstroken.
const naveRoof=(u0,y0,u1,y1,dz=0)=>{const up=p=>[p[0],p[1],p[2]+dz],parts=[trim(prism(rect(u0,y0,u1,y1),B,40),mains.map(up))];
  for(const [s,k] of [[-1,kicks[0]],[1,kicks[1]]]){const a=s<0?Math.max(y0,-WN-.3):Math.max(y0,WN-KZ),b=s<0?Math.min(y1,-WN+KZ):Math.min(y1,WN+.3);
    if(b>a)parts.push(trim(prism(rect(u0,a,u1,b),B,40),[up(k),...mains.map(up)]))}
  return union(parts)};
const nave=naveRoof(0,-WN,NU1,WN);
const naveEaves=[trimUp(trim(prism(rect(0,-WN-.3,NU1,-WN+.5),B,40),[kicks[0]]),[0,-1,E-.9-WN]),
  trimUp(trim(prism(rect(0,WN-.5,NU1,WN+.3),B,40),[kicks[1]]),[0,1,E-.9-WN])];
// Topgevelstukken: de westgevel naast de toren en de oostgevel naast het koor steken met een afdekking 0,45 m boven het dak
// uit (RCE-foto en foto 2015). Muurdikte 0,6 m.
const WT=3.3,WC=3.96;
const copings=[naveRoof(0,-WN,.6,-WT,.45),naveRoof(0,WT,.6,WN,.45),naveRoof(NU1-.6,-WN,NU1,-WC,.45),naveRoof(NU1-.6,WC,NU1,WN,.45)];

// Koor (BAG): 7,92 m breed, recht tot u = 24,15 en dan een driezijdige sluiting tot de oostgevel op u = 28,2 (4,0 m breed;
// BAG 3,6 m, AHN 4-5 m met de overstek). Het hoofddak loopt door, dus de koorgoot ligt op +16,98 (3D BAG 16,35 zuid en 17,68
// noord). De drie schilden van de sluiting komen in één top op de nok bij u = 24,85 (3D BAG 24,77); de oostzijde is daardoor
// 60 graden (3D BAG 60,1). Overstek 0,3 m met een onderkant van 45 graden.
const CU0=16.0,CS=24.15,CE=28.2,CW2=2.0,UA=24.85,EC=R-K*WC;
const CP=[[CU0,-WC],[CS,-WC],[CE,-CW2],[CE,CW2],[CS,WC],[CU0,WC]];
const apse=[];
for(const i of [1,2,3]){const p=CP[i],q=CP[i+1],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  const d=(p[0]-UA)*n[0]+p[1]*n[1],s=(R-EC)/d;apse.push([-s*n[0],-s*n[1],R+s*UA*n[0]])}
const choir=trim(prism(CP,B,40),[...mains,...apse]);
const choirEaves=trim(hull([...at(CP,EC-1.0),...at(offset(CP,[.3,.3,.3,.3,.3,0]),EC-.7),...at(offset(CP,[.3,.3,.3,.3,.3,0]),EC+8)]),[...mains,...apse]);
// Plint van natuursteen langs het koor (foto 2015): 0,25 m vooruit tot 1,8 m boven het maaiveld, met een schuine afdekking.
const plinth=hull([...at(offset(CP,[.25,.25,.25,.25,.25,0]),B),...at(offset(CP,[.25,.25,.25,.25,.25,0]),G0+1.8),...at(CP,G0+2.05)]);
// Verbinding tussen schip en toren (BAG: de toren staat 0,5 m westelijker dan de westgevel van het schip).
const link=trim(prism(rect(-.7,-WT,.2,WT),B,40),mains);

// Toren (BAG u = -7,27 tot -0,5, 6,5-6,8 m; AHN met overstek u = -7,2 tot 0 en y = -3,5 tot 3,5): drie geledingen. Onderste
// 6,7 m breed tot +19,4, middelste 6,3 m tot +26,4, galmgeleding 6,0 m tot +30,6, met versnijdingen van 45 graden (foto's
// 2015 en 2018: banden op 1/2 en 3/4 van de romp). Kroonlijst als kraag van 45 graden naar een overstek van 0,4 m op +31,0
// (AHN 31,0-31,4 aan de rand, 3D BAG 30,05-31,4). Daarop de vierkante voet van de spits, die in 2 m naar een achtkant van
// 4,2 m over de vlakken loopt (foto 2018: de achtkant begint 1,8 m boven de goot, met de schuine vlakken als hoekstukken naar
// de hoeken van de voet), en de achtkante naald tot +46,0 (AHN 44,1 op 0,45 m en 41,6 op 0,9 m van de as; foto 2018: 14 m
// boven de goot tot de bol). Kruis en haan (AHN +47,9) zijn dunner dan 0,9 m en weggelaten.
const TC=[-3.85,0],T1=3.35,T2=3.15,T3=3.0,Z1=19.4,Z2=26.4,Z3=30.5,ZE=31.0,TO=3.4,ZO=33.0,RO=2.1,ZA=46.0;
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=k*Math.PI/4+Math.PI/8,f=r/Math.cos(Math.PI/8);return [TC[0]+f*Math.cos(a),TC[1]+f*Math.sin(a),z]});
const tower=union([hull([...sq(TC,T1,B),...sq(TC,T1,Z1-(T1-T2)),...sq(TC,T2,Z1)]),hull([...sq(TC,T2,Z1-.05),...sq(TC,T2,Z2-(T2-T3)),...sq(TC,T3,Z2)]),
  prism(rect(TC[0]-T3,-T3,TC[0]+T3,T3),Z2-.05,Z3),hull([...sq(TC,T3,Z3-.05),...sq(TC,TO,ZE-.05),...sq(TC,TO,ZE)]),
  hull([...sq(TC,TO,ZE-.02),...oct(RO,ZO)]),hull([...oct(RO,ZO-.02),[TC[0],TC[1],ZA]])]);

// Steunberen van het koor (BAG en foto's 2015): 1,0 m breed en 1,3 m diep aan de voet, met twee versnijdingen van 45 graden
// en een afdekking tegen de muur onder de goot. Op de zijgevels zuid u = 20,75, noord u = 17,2 en 20,95; schuin (radiaal)
// op de vier hoeken van de sluiting.
const buttress=([u,v],deg,steps,w=1.0)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],parts=[];
  const pt=(e,s,z)=>[u+e*n[0]+s*t[0],v+e*n[1]+s*t[1],z];
  steps.forEach(([D,z],k)=>{const Dn=k+1<steps.length?steps[k+1][0]:0,zt=z+(D-Dn),z0=k?steps[k-1][1]:B,p=[];
    for(const s of [-w/2,w/2])p.push(pt(-.6,s,z0),pt(D,s,z0),pt(D,s,z),pt(Dn,s,zt),pt(-.6,s,zt));parts.push(hull(p))});
  return union(parts)};
const BS=[[1.3,G0+2.3],[1.0,G0+6.5],[.65,EC-1.3]];
const buttresses=[buttress([20.75,-WC],-90,BS),buttress([17.2,WC],90,BS),buttress([20.95,WC],90,BS)];
const normalDeg=i=>{const p=CP[i],q=CP[(i+1)%CP.length],t=unit([q[0]-p[0],q[1]-p[1]]);return Math.atan2(-t[0],t[1])*180/Math.PI};
for(const i of [1,2,3,4]){let a=normalDeg(i-1),b=normalDeg(i);if(b-a>180)b-=360;if(a-b>180)a-=360;buttresses.push(buttress(CP[i],(a+b)/2,BS))}

// Vensters en deuren als blinde nissen van 0,35 m; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant
// evenveel verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt. Maten uit de
// RCE-foto's en de foto's van 2015 en 2018, geschaald op de goot en de torenbreedte.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const a=k*Math.PI/6;p.push([r*Math.cos(a),z1-r+r*Math.sin(a)])}return p};
const niche=([u,v],deg,prof,depth=.35,front=.1)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Schip: vijf spitsboogvensters van 1,3 m per zijgevel op gelijke afstand (RCE-foto en foto 2015).
for(let k=0;k<5;k++){const u=NU1/10*(2*k+1);cuts.push(niche([u,-WN],-90,pointed(1.3,G0+2.8,G0+6.2)),niche([u,WN],90,pointed(1.3,G0+2.8,G0+6.2)))}
// Koor: hoge spitsboogvensters van 1,9 m in de zuidgevel (de rest van die gevel draagt een uurwerk), twee in de noordgevel, in
// de schuine zijden en in de oostzijde.
const KW=pointed(1.9,G0+2.4,G0+8.9);
cuts.push(niche([22.7,-WC],-90,KW),niche([19.05,WC],90,KW),niche([22.75,WC],90,KW));
for(const i of [1,2,3]){const p=CP[i],q=CP[i+1];cuts.push(niche([(p[0]+q[0])/2,(p[1]+q[1])/2],normalDeg(i),KW))}
// Toren, onderste geleding: in de westgevel de rondboogingang (RCE-foto van de westgevel) met een venster erboven, in de zuid- en
// noordgevel een hoog spitsboogspaarveld van 2,4 m tot onder de band.
const TW=TC[0]-T1;
cuts.push(niche([TW,0],180,round(1.8,B+.3,G0+3.8),.4),niche([TW,0],180,round(1.2,G0+7.0,G0+9.4)));
for(const s of [-1,1])cuts.push(niche([TC[0],s*T1],s*90,pointed(2.4,G0+3.5,Z1-.5)));
// Middelste geleding: twee rondboogspaarvelden van 1,5 m per vrije zijde; galmgeleding: drie rondboognissen van 1,3 m per
// zijde (de middelste met de galmgaten), ook aan de oostkant boven het dak.
for(const [deg,c,h] of [[180,[TC[0]-T2,0],1],[-90,[TC[0],-T2],0],[90,[TC[0],T2],0]])for(const o of [-1.45,1.45])
  cuts.push(niche(h?[c[0],c[1]+o]:[c[0]+o,c[1]],deg,round(1.5,Z1+.5,Z2-.5)));
for(const [deg,c,h] of [[180,[TC[0]-T3,0],1],[0,[TC[0]+T3,0],1],[-90,[TC[0],-T3],0],[90,[TC[0],T3],0]])for(const o of [-1.9,0,1.9])
  cuts.push(niche(h?[c[0],c[1]+o]:[c[0]+o,c[1]],deg,round(1.3,Z2+.4,Z3-.4),.3));

const solid=union([nave,...naveEaves,...copings,choir,choirEaves,plinth,link,tower,...buttresses])
  .subtract(union(cuts)).translate([-UO,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8 m buiten de gevels (gebouwstelsel, omgerekend naar het model): langs beide zijgevels van het schip, voor
// de westgevel van de toren, langs beide zijgevels van het koor en voor de oostzijde.
const gp=[[2,-WN-.8],[8.2,-WN-.8],[14.4,-WN-.8],[2,WN+.8],[8.2,WN+.8],[14.4,WN+.8],[TW-.8,-2],[TW-.8,2],[22.7,-WC-.8],[22.7,WC+.8],[CE+.8,0]]
  .map(([u,v])=>[+(u-UO).toFixed(2),+v.toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint Maartenskerk Ophemert',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0304100000000378'],
  description:'Sint Maartenskerk (hervormde kerk) aan de Molenstraat in Ophemert: laatgotisch veelhoekig gesloten koor met steunberen en plint, zaalschip van 1858/1955 onder één doorlopend leien zadeldak met opgelichte goten en topgevelstukken, en een laatgotische westtoren in drie geledingen met spaarvelden, galmgeleding en een ingesnoerde achtkante naaldspits op een vierkante voet; vensters, deuren en spaarvelden als blinde nissen; oorsprong op de nok bij u = 10,5, x-as langs de zijgevels (22,1 graden), +y naar het noorden.',
  realWorld:{groundNapM:G0,baseNapM:B,ridgeNapM:R,naveEavesNapM:E,choirEavesNapM:+EC.toFixed(2),roofSlopeDeg:55.8,towerBandsNapM:[Z1,Z2],towerCorniceNapM:ZE,spireOctagonBaseNapM:ZO,spireTopNapM:ZA,naveM:[NU1,2*WN],choirM:[CE-NU1,2*WC],towerSideM:2*T1,built:'koor en toren eerste helft 16e eeuw, schip 1858 en 1955'},
  sources:['https://reliwiki.nl/index.php/Ophemert,_Molenstraat_17_-_Sint_Maartenskerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/30352','https://monumentenregister.cultureelerfgoed.nl/monumenten/30353','https://commons.wikimedia.org/wiki/Category:Sint_Maartenkerk_(Ophemert)','https://www.openstreetmap.org/way/273758134','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0304100000000378','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
