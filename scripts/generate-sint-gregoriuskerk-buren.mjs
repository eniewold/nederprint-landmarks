import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Gregoriuskerk in Buren (Gelderland), Kornedijk 3: rooms-katholieke kerk van G. te Riele Wzn (1886-1887, geconsacreerd
// 1 juni 1887), rijksmonument 523119 samen met de pastorie en het toegangshek. Volgens het register een "driebeukige
// pseudobasiliek" met een koor met 5/8-sluiting, een zadeldak met driezijdige sluiting, zijbeuken onder lessenaarsdaken, een
// toren met ingesnoerde spits en rechts daarvan een traptoren met 5/8-sluiting; achter de rechter zijbeuk de sacristie met
// een zadeldak met eindschild, tegen de achterste travee van die beuk een uitgebouwde biechtstoel. De kerk is niet
// geörienteerd: de voorgevel wijst naar het zuidwesten. Pastorie en verbindingsgang (BAG 0214100000003328) en het
// parochiezaaltje (0214100000003363) zijn eigen panden en blijven PDOK.
// Gebouwstelsel: u langs de nok van de toren naar het koor (55,0 graden boven oost in RD: de lange gevels in de BAG en de
// nok in het AHN, die over u = -7 tot 6 constant op v = 1,3 ligt), v 90 graden linksom (noordwest); (u, v) = (0, 0) op
// RD 150925,0 / 435822,0. De oorsprong van het model ligt op (u, v) = (0, 1,3) in het schip. Alle hoogtes in NAP; het
// maaiveld rond de kerk ligt op NAP +4,45 tot 4,8 (AHN dtm_05m), het model staat op NAP +4,6.
const slug='sint-gregoriuskerk-buren',deg=55.0,rad=deg*Math.PI/180,G0=4.6,B=G0-.8,U0=0,V0=1.3;
const C0=[150925.0,435822.0],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top)=>trim(prism(poly,B,top),planes);
// Dakvlak dat op de lijn door p0 de hoogte z0 heeft en met helling k stijgt tegen de buitennormaal n in.
const edgePlane=(p0,n,k,z0)=>{const l=Math.hypot(n[0],n[1]),a=n[0]/l,b=n[1]/l;return [-k*a,-k*b,z0+k*(a*p0[0]+b*p0[1])]};
// Regelmatige achthoek met apothema a rond (cu, cv) op hoogte z, zijden evenwijdig aan de u- en v-as.
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(t),cv+r*Math.sin(t),z]});
const sq=(cu,cv,h,z)=>[[cu-h,cv-h,z],[cu+h,cv-h,z],[cu+h,cv+h,z],[cu-h,cv+h,z]];
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];

// Schip met zijbeuken (BAG: voorgevel u = -8,6, zuidoostmuur v = -4,3, noordwestmuur v = 6,85; achterkant van de
// noordwestbeuk u = 6,55). Pseudobasiliek onder één kap: het zadeldak van het middenschip (AHN-dwarsprofiel over u = -6 tot 5:
// helling 1,63 = 58,5 graden, 3D BAG 57,3 en 58,0) met de nok op v = 1,3 en NAP +19,0 knikt 3,5 m naast de nok (NAP +13,3)
// naar de lessenaarsdaken van de zijbeuken met helling 0,8 (38,7 graden; 3D BAG 37,7 en 43,4) en goten op NAP +11,6.
// Het dakprofiel is het maximum van beide vlakken: AHN-residu over het hele schip binnen 0,3 m.
const RV=1.3,RZ=19.0,K=1.63,KD=3.5,KZ=RZ-K*KD,KA=.8,FU=-8.6,AU=6.55,SW=-4.3,NW=6.85;
const roofZ=v=>Math.max(RZ-K*Math.abs(v-RV),KZ-KA*(Math.abs(v-RV)-KD));
const naveRoof=[[0,K,RZ-K*RV],[0,-K,RZ+K*RV]];
const nave=roofed(rect(FU,SW,AU,NW),naveRoof,RZ+1);
const aisles=roofed(rect(FU,SW,AU,NW),[[0,KA,KZ+KA*KD-KA*RV],[0,-KA,KZ+KA*KD+KA*RV]],RZ+1);
const aisleEave=+(KZ-KA*(NW-RV-KD)).toFixed(2);
// Koor (BAG): rechte muren op v = -1,68 en 4,28 tot u = 10,2, 5/8-sluiting met het voorvlak op u = 13,1 van v = -0,4 tot 3,0.
// Het dak van het schip loopt door; de schilden van de sluiting hebben dezelfde helling en de goot van de koormuren
// (NAP +14,14), zodat de nok op u = 10,1 eindigt (AHN: 18,1 op u = 10,5, 14,9 op 12,5).
const CS=10.2,CA=13.1,CF=1.7,CW=2.98,CZ=+(RZ-K*CW).toFixed(2);
const choirPoly=[[AU-.2,RV-CW],[CS,RV-CW],[CA,RV-CF],[CA,RV+CF],[CS,RV+CW],[AU-.2,RV+CW]];
const choir=roofed(choirPoly,[...naveRoof,edgePlane([CA,RV],E,K,CZ),edgePlane([CS,RV-CW],[CA-CS,-(CW-CF)],K,CZ),edgePlane([CS,RV+CW],[CA-CS,CW-CF],K,CZ)],RZ+1);
// Sacristie haaks op de zuidoostmuur van het koor (BAG u = 6,21 tot 10,33, v = -9,6 tot -1,68): zadeldak met de nok langs v
// op NAP +11,35 (AHN 11,1-11,4; 3D BAG 11,43), helling 1,1 (48 graden, 3D BAG 47-48) en goten op NAP +9,1; eindschild van
// 1,54 (57 graden; 3D BAG 60,7, AHN 10,2 op 0,6 m van de gevel) aan de kant van de gang naar de pastorie.
const XU0=6.21,XU1=10.33,XV0=-9.6,XZ=9.1;
const sacristy=roofed(rect(XU0,XV0,XU1,RV-CW+.1),[edgePlane([XU0,0],W,1.1,XZ),edgePlane([XU1,0],E,1.1,XZ),edgePlane([0,XV0],S,1.54,XZ)],13);
// Biechtstoel tegen de achterste travee van de zuidoostbeuk (BAG u = 2,4 tot 6,21, uitsprong tot v = -5,41): lessenaarsdak van
// 47 graden van NAP +8,4 tegen de beukmuur tot de goot op +7,2 (AHN 7,4-8,4).
const confess=roofed(rect(2.4,-5.41,6.21,SW+.1),[edgePlane([0,-5.41],S,1.08,7.2)],9);

// Toren (BAG: voorgevel u = -12,45 van v = -0,8 tot 3,4; vierkant van 4,2 m, het achterste deel in het schip; spitstop in het
// AHN op u = -10,2, v = 1,1): muren tot NAP +19,8, een kraag van 45 graden tot de dakvoet van de spits op +20,0 (AHN-rand van
// het spitsvoetstuk 19,9). Ingesnoerde spits: een steile vierkante voet (3D BAG 69 graden) tot NAP +21,9, waar hij overgaat in
// een achtzijdige naald met apothema 1,5 tot NAP +31,0 (AHN 30,7 in de toppixel; 27,8 op 0,5 m en 25,5 op 1,0 m van de as).
const TU0=-12.45,TU1=-8.25,TH=2.1,TU=(TU0+TU1)/2,TV=RV,TG=19.8,TE=20.0,TS=21.9,TT=31.0,TA=1.5;
const tower=union([
  prism(rect(TU0,TV-TH,TU1,TV+TH),B,TG),
  hull([...sq(TU,TV,TH,TG-.01),...sq(TU,TV,TH+.15,TE)]),
  hull([...sq(TU,TV,TH+.15,TE-.01),...oct(TU,TV,TA,TS)]),
  hull([...oct(TU,TV,TA,TS-.01),[TU,TV,TT]])]);
// Traptoren rechts van de toren (BAG: 5/8-sluiting, u = -10,8 tot -8,6, tot v = -2,25): muren tot NAP +15,0 en een
// veelhoekig dakje tot +17,0 (AHN 15,8 midden op het dakje; foto's vanuit het zuiden: de top net onder de galmgaten).
const stairPoly=[[-10.8,TV-TH+.05],[-10.8,-1.55],[-10.1,-2.25],[-9.3,-2.25],[-8.6,-1.55],[-8.6,TV-TH+.05]];
const stair=union([prism(stairPoly,B,15.0),hull([...stairPoly.map(([u,v])=>[u,v,14.99]),[-9.7,-1.3,17.0]])]);

// Dakkapellen (foto's vanuit het zuiden en zuidwesten: twee op elk dakvlak van het middenschip, in de eerste en derde travee,
// en een op elk lessenaarsdak in de middelste travee; AHN-residuen van 0,7-1,2 m op u = -5,5 en 3,5 en op u = -1): 1,1 m
// breed, voorkant 1,0 m boven het dak, zadeldakje van 45 graden haaks op de goot.
const dormer=(cu,cv,n,w,hf,len=2.4)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],zf=roofZ(cv),p=[];
  for(const d of [0,-len])for(const [s,z] of [[-w/2,zf-2],[w/2,zf-2],[w/2,zf+hf],[0,zf+hf+w/2],[-w/2,zf+hf]])p.push([cu+t[0]*s+a[0]*d,cv+t[1]*s+a[1]*d,z]);return hull(p)};
const dormers=union([...[-5.5,3.5].flatMap(u=>[dormer(u,RV-2.3,S,1.1,1.0),dormer(u,RV+2.3,N,1.1,1.0)]),
  dormer(-1.05,RV-4.6,S,1.1,1.0),dormer(-1.05,RV+4.6,N,1.1,1.0)]);

// Steunberen (register: versneden beren op de traveescheidingen en overhoeks op de hoeken van de zijbeuken, de koorsluiting en
// de voorhoeken van de toren; 0,9 m breed gemodelleerd): zijbeuken drie traveeën van 5,05 m, beren op u = -3,57 en 1,47.
const buttress=(u,v,n,w=.9,d0=.6,d1=.35,zs=G0+3.9,zt=G0+5.8)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [o,z] of [[-.3,B],[d0,B],[d0,zs],[d1,zt-d1],[-.3,zt+.3]])p.push([u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,z]);return hull(p)};
const nNW=[CA-CS,CW-CF],nSE=[CA-CS,-(CW-CF)],unit=n=>{const l=Math.hypot(...n);return [n[0]/l,n[1]/l]};
const add=(a,b)=>[unit(a)[0]+unit(b)[0],unit(a)[1]+unit(b)[1]];
const buttresses=union([
  ...[-3.57,1.47].flatMap(u=>[buttress(u,SW,S),buttress(u,NW,N)]),
  buttress(FU,SW,[-1,-1],1.0,.7,.4),buttress(FU,NW,[-1,1],1.0,.7,.4),buttress(AU,NW,[1,1],1.0,.7,.4),
  buttress(CS,RV+CW,add(N,nNW),.9,.7,.4,G0+6.0,G0+8.0),buttress(CA,RV+CF,add(nNW,E),.9,.7,.4,G0+6.0,G0+8.0),buttress(CA,RV-CF,add(E,nSE),.9,.7,.4,G0+6.0,G0+8.0),
  buttress(TU0,TV+TH,[-1,1],1.0,.8,.4,G0+7.0,G0+9.6),buttress(TU0,TV-TH,[-1,-1],1.0,.8,.4,G0+7.0,G0+9.6)]);

// Vensters, galmgaten en deuren als blinde nissen van 0,35 m. Het profiel (s, z) op het gevelvlak wordt aan de achterkant
// evenveel verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
// c = [u, v] op het gevelvlak, n = buitenwaartse normaal.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const rectP=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const niche=([u,v],n,prof,depth=.35)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[.1,.1],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
const g=h=>G0+h,cuts=[];
// Zijbeuken: twee lancetvensters per travee (register; foto's vanuit het zuiden). In de achterste travee van de zuidoostbeuk
// staan ze boven de biechtstoel en zijn ze korter.
for(const uc of [-6.09,-1.05,3.97])for(const s of [-.75,.75]){
  cuts.push(niche([uc+s,NW],N,pointed(.8,g(2.2),g(5.9))));
  cuts.push(uc>2?niche([uc+s,SW],S,pointed(.8,g(4.3),g(6.4))):niche([uc+s,SW],S,pointed(.8,g(2.2),g(5.9))));}
// Voorgevels van de zijbeuken: één lancetvenster elk.
cuts.push(niche([FU,5.1],W,pointed(.9,g(2.2),g(6.0))),niche([FU,-3.3],W,pointed(.9,g(2.2),g(6.0))));
// Koor: een lancetvenster in elk vlak van de sluiting en in de vrije noordwestmuur.
cuts.push(niche([CA,RV],E,pointed(1.0,g(2.5),g(8.0))),niche([(CS+CA)/2,RV-(CW+CF)/2],nSE,pointed(1.0,g(2.5),g(8.0))),
  niche([(CS+CA)/2,RV+(CW+CF)/2],nNW,pointed(1.0,g(2.5),g(8.0))),niche([8.4,RV+CW],N,pointed(1.0,g(2.5),g(8.0))));
// Sacristie: twee spitsboogvensters in de achtergevel (register).
for(const v of [-3.6,-6.2])cuts.push(niche([XU1,v],E,pointed(.9,g(1.4),g(3.8))));
// Toren: deur met segmentboog en daarboven het grote driedelige spitsboogvenster in de voorgevel; in de tweede geleding aan
// drie zijden twee galmgaten (register; foto's vanuit het westen en zuiden).
cuts.push(niche([TU0,TV],W,rectP(1.6,g(-.1),g(3.0)),.5),niche([TU0,TV],W,pointed(1.8,g(4.0),g(8.8))));
for(const s of [-.8,.8]){
  cuts.push(niche([TU0,TV+s],W,pointed(.8,g(11.0),g(14.5))),niche([TU+s,TV+TH],N,pointed(.8,g(11.0),g(14.5))));
  cuts.push(niche([TU+s,TV-TH],S,pointed(.8,g(11.0),g(14.5))));}

const solid=union([nave,aisles,choir,sacristy,confess,tower,stair,dormers,buttresses])
  .subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,9 m buiten de gevels (modelcoördinaten): langs de noordwestbeuk, achter het koor, langs de
// zuidoostbeuk en de biechtstoel, voor de toren en de beuken, naast de sacristie.
const gp=[[-6.0,7.6],[-1.0,7.6],[5.0,7.6],[11.3,5.3],[13.9,RV],[11.1,-4.5],[4.3,-6.2],[-1.0,-5.1],[-7.0,-5.1],[-9.3,-3.3],[-13.2,RV],[-9.3,5.1]].map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Gregoriuskerk Buren',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0214100000003340'],
  description:'Sint-Gregoriuskerk (1886-1887, G. te Riele Wzn) in Buren, Kornedijk 3: neogotische pseudobasiliek met het steile zadeldak van het middenschip dat in een knik overgaat in de lessenaarsdaken van de zijbeuken, dakkapellen, steunberen en lancetvensters als nissen, het koor met 5/8-sluiting onder doorlopende nok, de sacristie met eindschild, de uitgebouwde biechtstoel, en de westtoren met overhoekse steunberen, galmgaten, traptoren met 5/8-sluiting en ingesnoerde naaldspits; X langs de nok van de toren naar het koor (noordoost), Y naar het noordwesten, oorsprong in het schip op het maaiveld (NAP +4,6).',
  realWorld:{groundNapM:G0,naveRidgeNapM:RZ,naveRoofPitchDeg:58.5,naveKneeNapM:+KZ.toFixed(2),aisleEavesNapM:aisleEave,aisleRoofPitchDeg:38.7,choirEavesNapM:CZ,sacristyEavesNapM:XZ,sacristyRidgeNapM:11.35,towerEavesNapM:TE,spireSetNapM:TS,spireTopNapM:TT,stairTurretTopNapM:17.0,churchM:[+(CA-TU0).toFixed(2),+(NW-SW).toFixed(2)],built:'1886-1887',architect:'G. te Riele Wzn',rijksmonument:523119},
  sources:['https://reliwiki.nl/index.php/Buren,_Kornedijk_3_-_Gregorius','https://monumentenregister.cultureelerfgoed.nl/monumenten/523119','https://commons.wikimedia.org/wiki/Category:Sint-Gregoriuskerk_(Buren,_Gelderland)','https://www.openstreetmap.org/way/277279009','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0214100000003340','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
