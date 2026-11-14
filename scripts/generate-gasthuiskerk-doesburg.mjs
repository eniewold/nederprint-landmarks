import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Gasthuiskerk (Antoniuskapel) in Doesburg (Gelderland), Gasthuisstraat 41: bakstenen zaalkerk uit de 14e-15e eeuw (vanaf
// circa 1380; BAG-bouwjaar 1337), rijksmonument 12955. Volgens het register drie vierkante traveeën met een rechte
// koorsluiting en een kleine toren met nissenarchitectuur en ingesnoerde naaldspits tegen de zuidelijke helft van de westgevel;
// de noordelijke zijbeuk is lang geleden gesloopt. Op de plek van die beuk staan nu een glazen foyer (theater sinds 2014) en,
// naast het koor, een restant met een lessenaarsdak; tegen de koorgevel een laag huis met schilddak en glazen paviljoen en
// tegen de westgevel een laag portaal. Alles hoort bij één BAG-pand (0221100000311877).
// Gebouwstelsel: u langs de nok van west naar oost (36,1 graden boven oost in RD: de zuidmuur en de beren in de BAG, en de
// nok in het AHN, die over u = -12 tot 13 constant op v = -2,9 ligt), v 90 graden linksom (noordwest); (u, v) = (0, 0) op
// RD 206385,0 / 447730,0. De oorsprong van het model ligt op (u, v) = (0, -2,9) op de nok. Alle hoogtes in NAP; het maaiveld
// rond de kerk ligt op NAP +12,8 (zuidzijde) tot 13,3 (noordzijde) (AHN dtm_05m), het model staat op NAP +13,0.
const slug='gasthuiskerk-doesburg',deg=36.1,rad=deg*Math.PI/180,G0=13.0,B=G0-.8,U0=0,V0=-2.9;
const C0=[206385.0,447730.0],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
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

// Schip (BAG: zuidmuur v = -7,32, noordmuur v = 1,73 boven foyer en beukrestant; AHN: westgevel u = -12,75, koorgevel
// u = 13,68). Zadeldak met de nok op v = -2,9 en NAP +28,4 (3D BAG 28,38) en helling 1,3 (52 graden) aan beide kanten:
// AHN-residu over het hele dak binnen 0,3 m. Goten op NAP +22,7 (zuid) en +22,4 (noord).
const RV=-2.9,RZ=28.4,K=1.3,WU=-12.75,EU=13.68,SV=-7.32,NV=1.73;
const roofZ=v=>RZ-K*Math.abs(v-RV);
const naveRoof=[[0,K,RZ-K*RV],[0,-K,RZ+K*RV]];
const nave=roofed(rect(WU,SV,EU,NV),naveRoof,RZ+1);
// Topstuk op de koorgevel (foto's vanuit het oosten en zuidoosten; AHN 29,3 op de gevel): gemetselde pijler van 1 m
// tot 1,5 m boven de nok. Het kruis erop is weggelaten.
const pier=prism(rect(EU-1.0,RV-.5,EU,RV+.5),RZ-1,RZ+1.5);
// Portaal tegen de noordelijke helft van de westgevel (BAG: schuine westgevel van u = -15,68 op v = -3,11 tot u = -14,7 op
// v = 1,73): lessenaarsdak dat van NAP +15,7 aan de westkant oploopt tot +17,4 tegen de gevel (AHN 15,9-17,4).
const porchPoly=[[WU+.1,-3.11],[-15.68,-3.11],[-14.7,NV],[WU+.1,NV]];
const porch=roofed(porchPoly,[[.62,0,17.4+.62*13.0]],18);
// Glazen foyer op de plek van de gesloopte noordbeuk (BAG u = -12,0 tot 3,44, v = 1,73 tot 6,58): plat dak op NAP +17,45
// (AHN 17,3-17,5).
const foyer=prism(rect(-12.0,NV-.1,3.44,6.58),B,17.45);
// Restant van de noordbeuk naast het koor (BAG u = 3,44 tot 13,68, v tot 6,98): lessenaarsdak van NAP +22,0 tegen de
// noordmuur van het schip tot de goot op +18,1 (AHN 21,7-22,1 op v = 2, 18,9 op v = 6; helling 0,74 = 36 graden). Het huis
// tegen de koorgevel begint op u = 13,2 (AHN).
const AZ=22.0,AK=.74,AV=6.98;
const aisle=roofed(rect(3.44,NV-.1,13.3,AV),[[0,-AK,AZ+AK*NV]],AZ+.5);
// Huis tegen de noordelijke helft van de koorgevel (BAG v = 1,03 tot 6,97, oostkant schuin): schilddak met goten op NAP
// +17,4, helling 0,84 (40 graden) en nok op NAP +19,9 langs u (AHN 19,7-19,8), met een schild tegen de schuine oostgevel
// (AHN 19,3 op 2,2 m van de gevel) en een schoorsteen (AHN 20,8). Ervoor een glazen paviljoen met plat dak op NAP +16,9
// (BAG v = -1,78 tot 1,03; AHN 16,6-16,9).
const HZ=17.4,HK=.84,H0=1.03,H1=6.97,hp0=[18.06,H0],hp1=[20.74,6.81];
const house=roofed([[13.2,H0],hp0,hp1,[19.94,H1],[13.2,H1]],[edgePlane([0,H0],S,HK,HZ),edgePlane([0,H1],N,HK,HZ),
  edgePlane(hp0,[hp1[1]-hp0[1],-(hp1[0]-hp0[0])],HK,HZ)],21);
const chimney=prism(rect(15.8,3.3,16.7,4.2),19,21.0);
const pavilion=prism([[EU-.1,-1.78],[15.89,-1.78],[17.5,H0+.05],[EU-.1,H0+.05]],B,16.9);

// Toren (BAG: u = -16,74 tot -11,96, v = -7,86 tot -3,11; vierkant van 4,77 m dat 0,8 m in het schip staat): drie
// geledingen met lijsten op NAP +19,9 en +26,4 (foto's vanuit het noorden en zuidoosten; de onderste lijst onder de goot, de
// tweede onder de nok) en een terugsprong van 0,12 m per lijst op een kraag van 45 graden; muren tot NAP +32,9 (AHN
// 32,7-33,0 langs de rand). Ingesnoerde naaldspits: een steile vierkante voet tot NAP +36,3 (AHN 36,5 op 1-1,5 m van de as),
// waar hij overgaat in een achtzijdige naald met apothema 1,15 tot NAP +44,0 (AHN 43,5 in de toppixel, 40,1 op 0,5-1 m).
const TU=(-16.74-11.96)/2,TV=(-7.86-3.11)/2,TH=2.385,TL1=19.9,TL2=26.4,TG=32.9,TS=36.3,TT=44.0,TA=1.15,TR=.12;
const ledge=(h,z)=>hull([...sq(TU,TV,h,z-.01),...sq(TU,TV,h-TR,z+TR)]);
const tower=union([
  prism(rect(TU-TH,TV-TH,TU+TH,TV+TH),B,TL1),ledge(TH,TL1),
  prism(rect(TU-TH+TR,TV-TH+TR,TU+TH-TR,TV+TH-TR),TL1,TL2),ledge(TH-TR,TL2),
  prism(rect(TU-TH+2*TR,TV-TH+2*TR,TU+TH-2*TR,TV+TH-2*TR),TL2,TG),
  hull([...sq(TU,TV,TH-2*TR,TG-.01),...oct(TU,TV,TA,TS)]),
  hull([...oct(TU,TV,TA,TS-.01),[TU,TV,TT]])]);

// Dakkapellen op het zuidelijke dakvlak (foto's vanuit het zuidoosten: twee, net boven de goot, in de eerste en tweede
// travee; AHN-residuen van 0,9-1,5 m op u = -5 en 3): 1,2 m breed, voorkant 1,2 m boven het dak, zadeldakje van 45 graden.
const dormer=(cu,cv,n,w,hf,len=2.2)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],zf=roofZ(cv),p=[];
  for(const d of [0,-len])for(const [s,z] of [[-w/2,zf-2],[w/2,zf-2],[w/2,zf+hf],[0,zf+hf+w/2],[-w/2,zf+hf]])p.push([cu+t[0]*s+a[0]*d,cv+t[1]*s+a[1]*d,z]);return hull(p)};
const dormers=union([dormer(-5.0,-6.5,S,1.2,1.2),dormer(3.0,-6.5,S,1.2,1.2)]);

// Steunberen van de zuidmuur (BAG: u = -11,97 tot -10,38, -4,69 tot -3,18 en 3,45 tot 5,01, 1,45-1,67 m uitspringend):
// voorkant tot 6 m boven het maaiveld, schuine afdekking tot 8,7 m tegen de muur (foto's). Overhoekse beer op de zuidoosthoek
// (BAG: vierkant van 1,4 m onder 45 graden) tot 7,5 m met afdekking tot 9,4 m.
const buttress=(u,v,n,w,d0,zs=G0+6.0,zt=G0+8.7)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [o,z] of [[-.3,B],[d0,B],[d0,zs],[-.3,zt]])p.push([u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,z]);return hull(p)};
const buttresses=union([buttress(-11.175,SV,S,1.6,1.47),buttress(-3.935,SV,S,1.5,1.57),buttress(4.23,SV,S,1.56,1.67),
  buttress(EU-.4,SV+.3,[1,-1],1.4,1.6,G0+7.5,G0+9.4)]);

// Vensters en deuren als blinde nissen van 0,35 m. Het profiel (s, z) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
// c = [u, v] op het gevelvlak, n = buitenwaartse normaal.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const niche=([u,v],n,prof,depth=.35)=>{const l=Math.hypot(n[0],n[1]),a=[n[0]/l,n[1]/l],t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[.1,.1],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
const g=h=>G0+h,cuts=[];
// Zuidmuur (foto's vanuit het zuidoosten): in de eerste travee een smal lancetvenster met daaronder een deur, in de tweede
// een tweelichtvenster, in de derde het grote vierlichtvenster.
cuts.push(niche([-7.4,SV],S,pointed(1.2,g(3.4),g(8.0))),niche([-7.9,SV],S,pointed(1.2,g(-.1),g(2.6)),.4),
  niche([.1,SV],S,pointed(1.8,g(3.0),g(8.1))),niche([8.4,SV],S,pointed(2.8,g(2.8),g(8.4))));
// Koorgevel (foto's vanuit het oosten): het grote spitsboogvenster in de zuidelijke helft, een deurtje bij de zuidhoek en
// een hoge nis in de top.
cuts.push(niche([EU,-4.3],E,pointed(2.2,g(3.0),g(9.6))),niche([EU,-5.7],E,pointed(1.0,g(-.1),g(2.4)),.4),
  niche([EU,RV],E,pointed(1.6,g(10.6),g(14.0))));
// Beukrestant: twee spitsboognissen in de noordmuur (oude foto vanuit het gasthuishofje).
for(const u of [6.0,10.4])cuts.push(niche([u,AV],N,pointed(1.4,g(1.0),g(4.3))));
// Portaal: deur in de westgevel.
const pw=[-14.7-(-15.68),NV-(-3.11)];
cuts.push(niche([-15.68+pw[0]*.5,-3.11+pw[1]*.5],[-pw[1],pw[0]],pointed(1.4,g(-.1),g(2.4)),.4));
// Toren: in de bovenste geleding aan elke zijde twee hoge spitsboognissen met de galmgaten (register: nissenarchitectuur;
// foto's van alle kanten).
const TF=TH-2*TR;
for(const s of [-.8,.8]){
  cuts.push(niche([TU-TF,TV+s],W,pointed(.9,TL2+.8,TG-.6)),niche([TU+TF,TV+s],E,pointed(.9,TL2+.8,TG-.6)));
  cuts.push(niche([TU+s,TV-TF],S,pointed(.9,TL2+.8,TG-.6)),niche([TU+s,TV+TF],N,pointed(.9,TL2+.8,TG-.6)));}

const solid=union([nave,pier,porch,foyer,aisle,house,chimney,pavilion,tower,dormers,buttresses])
  .subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1,0 m buiten de gevels (modelcoördinaten): langs de zuidmuur tussen de beren, voor de toren, het
// portaal, de foyer, het beukrestant, het huis en de koorgevel.
const gp=[[-7.5,-8.2],[0.2,-8.2],[8.5,-8.2],[-14.3,-8.7],[-17.5,-5.5],[-16.2,-.6],[-6.0,7.3],[1.0,7.3],[8.5,7.7],[16.5,7.7],[20.4,3.4],[14.6,-4.0]].map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Gasthuiskerk Doesburg',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0221100000311877'],
  description:'Gasthuiskerk (Antoniuskapel, vanaf circa 1380) in Doesburg, Gasthuisstraat 41: bakstenen zaalkerk van drie traveeën onder een zadeldak van 52 graden met dakkapellen, steunberen en spitsboogvensters als nissen, de rechte koorgevel met topstuk, de toren met drie geledingen, nissen en ingesnoerde naaldspits tegen de zuidelijke helft van de westgevel, het portaal, de glazen foyer en het beukrestant op de plek van de gesloopte noordbeuk, en het huis met schilddak en glazen paviljoen tegen de koorgevel; X langs de nok van west naar oost (noordoost), Y naar het noordwesten, oorsprong op de nok op het maaiveld (NAP +13,0).',
  realWorld:{groundNapM:G0,naveRidgeNapM:RZ,naveRoofPitchDeg:52.4,naveEavesNapM:+roofZ(SV).toFixed(2),aisleEavesNapM:+(AZ-AK*(AV-NV)).toFixed(2),foyerRoofNapM:17.45,houseRidgeNapM:+(HZ+HK*(H1-H0)/2).toFixed(2),towerLedgesNapM:[TL1,TL2],towerEavesNapM:TG,spireSetNapM:TS,spireTopNapM:TT,churchM:[+(EU+16.74).toFixed(2),+(NV-SV).toFixed(2)],built:'circa 1380-15e eeuw',rijksmonument:12955},
  sources:['https://nl.wikipedia.org/wiki/Gasthuiskerk_(Doesburg)','https://monumentenregister.cultureelerfgoed.nl/monumenten/12955','https://commons.wikimedia.org/wiki/Category:Gasthuiskerk,_Doesburg','https://www.openstreetmap.org/way/267793208','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0221100000311877','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
