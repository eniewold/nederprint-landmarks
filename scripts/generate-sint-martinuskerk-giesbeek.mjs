import {union,hull,prism,rect,ccw,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Martinuskerk in Giesbeek (gemeente Zevenaar), Kerkstraat 39, gemeentelijk monument. Neogotische kruiskerk van Th. Slinger,
// in gebruik genomen in 1909 (Reliwiki); de toren werd in 1945 verwoest en is na 2008 gereconstrueerd, sinds 2024 wordt de kerk
// verbouwd tot appartementen. BAG-pand 0299100000398648 (bouwjaar 1909) omvat kerk, toren, sacristie en aanbouwen.
// Opbouw (AHN dsm_05m, 3D BAG LoD2.2, BAG-contour, luchtfoto, foto's): schip onder één zadeldak (nok NAP +31,23, 53 graden, goten
// +22,8) dat over de viering doorloopt naar het smallere koor met driezijdige sluiting; een lager dwarsschip (nok +29,2, goten
// +21,0) met topgevels; aan de zuidkant van de oostarm een kapel met driezijdige sluiting en eigen kap; platte aanbouwen
// (sacristie, westelijke aanbouw, portalen). Aan de noordkant de vierkante toren met hoeksteunberen aan de voet, galmgaten, een
// boogfries onder de kroonlijst op NAP +41,8 en een vierzijdige spits tot circa NAP +47,0; ernaast aan de westkant een traphuis
// met schilddak.
// Gebouwstelsel: u langs het schip naar de toren (noordnoordwest, -13,4 graden in RD: BAG-gevels en 3D BAG-dakvlakken), v 90 graden
// linksom (westzuidwest); (u, v) = (0, 0) op RD 202028 / 445560. De oorsprong van het model ligt op de kruising van de nokken van
// schip en dwarsschip, (u, v) = (-10,43, 2,45). Hoogtes in NAP; het maaiveld rond de kerk ligt op NAP +11,5 tot 11,85 (AHN dtm_05m),
// het model staat op NAP +11,65. De platte aanbouw van 1957 voor de oostgevel van het dwarsschip (BAG-pand 0299100000413415) zit
// ook in het model.
const slug='sint-martinuskerk-giesbeek',deg=90+13.4,rad=deg*Math.PI/180,G0=11.65,B=G0-.3,U0=-10.43,V0=2.45;
const C0=[202028,445560],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
// Schilddakvlak boven de rand p→q van een linksom doorlopen veelhoek: op de rand hoogte E, naar binnen oplopend met helling K.
const edgePlane=(p,q,E,K)=>{const [dx,dy]=unit([q[0]-p[0],q[1]-p[1]]),ni=[-dy,dx];return [K*ni[0],K*ni[1],E-K*(ni[0]*p[0]+ni[1]*p[1])]};
const hipPlanes=(poly,E,K,which)=>{const P=ccw(poly),out=[];P.forEach((p,i)=>{const q=P[(i+1)%P.length];if(!which||which(p,q))out.push(edgePlane(p,q,E,K))});return out};
const ridgeV=(vc,z,K)=>[[0,K,z-K*vc],[0,-K,z+K*vc]],ridgeU=(uc,z,K)=>[[K,0,z-K*uc],[-K,0,z+K*uc]];
const K=1.33,ZR=31.23,VC=2.45,ZT=29.2,UT=-10.43;

// Schip (u = -16,6 tot de voorgevel op 18,15, v = -3,88 tot 8,78): zadeldak met de nok op NAP +31,23 op v = 2,45 (AHN-vlakken
// 53,0 en 53,2 graden, nok 31,23; 3D BAG 31,23), goten op +22,8. Het dak loopt door de viering door tot het koor.
const nave=trim(prism(rect(-16.6,-3.88,18.15,8.78),B,ZR+1),ridgeV(VC,ZR,K));
// Koor (v = -2,92 tot 7,92, BAG) onder dezelfde dakvlakken (goot +24,0) met een driezijdige sluiting (kopvlak op u = -23,85,
// schuine zijden onder 45 graden); de schilddakvlakken van de sluiting hellen 49 graden (AHN 48,9, 3D BAG 49-50) vanaf +23,5.
const choirPoly=[[-16.6,-2.92],[-20.85,-2.92],[-23.85,-0.05],[-23.85,5.05],[-20.85,7.92],[-16.6,7.92]];
const choir=trim(prism(choirPoly,B,ZR+1),[...ridgeV(VC,ZR,K),...hipPlanes(choirPoly,23.5,1.15,(p,q)=>Math.min(p[0],q[0])<-20.8)]);
// Dwarsschip (u = -16,6 tot -4,25, v = -11,67 tot 16,59): zadeldak met de nok op NAP +29,2 op u = -10,43 (AHN 29,15, 3D BAG
// 29,2-29,3), 53 graden, goten +21,0, topgevels aan beide kopse kanten met een deklijst 0,35 m boven het dak.
const transept=trim(prism(rect(-16.6,-11.67,-4.25,16.59),B,ZT+1),ridgeU(UT,ZT,K));
const coping=union([trim(prism(rect(-16.6,16.24,-4.25,16.59),B,ZT+2),ridgeU(UT,ZT+.35,K)),trim(prism(rect(-16.6,-11.67,-4.25,-11.32),B,ZT+2),ridgeU(UT,ZT+.35,K))]);
// Kapel tegen de zuidkant van de oostarm (3D BAG en AHN): 6,2 m breed, driezijdig gesloten tot u = -19,42, nok op NAP +25,1 op
// v = -7,1 die in het dak van het dwarsschip uitloopt, zijvlakken naar goten op +21,0 en sluitingsvlakken van 58 graden vanaf +20,8.
const chapelPoly=[[-13.0,-4.0],[-17.6,-4.0],[-19.42,-5.82],[-19.42,-8.38],[-17.6,-10.2],[-13.0,-10.2]];
const chapel=trim(prism(chapelPoly,B,26),[...ridgeV(-7.1,25.1,1.32),...hipPlanes(chapelPoly,20.8,1.6,(p,q)=>Math.min(p[0],q[0])<-17.5)]);
// Platte aanbouwen (AHN, 3D BAG): sacristie ten oosten van het koor op NAP +15,45 met een lager hoekje bij de sluiting op +14,75,
// westelijke aanbouw tussen koor en dwarsschip op +15,15, een uitbouw aan de oostgevel van het dwarsschip op +14,85, een portaal
// aan de noordkant van de westarm op +16,0, een portaal met steil lessenaarsdak (18,1 tegen de muur, 14,7 aan de voorkant) aan de
// oostarm, een aanbouw aan de oostkant van het schip bij de toren op +15,6 en een portaal naast de toren op +15,5.
const flats=union([
  prism(rect(-24.35,-11.72,-16.6,-2.92),B,15.45),prism([[-20.85,-2.92],[-23.85,-2.92],[-23.85,-0.05]],B,14.75),
  prism(rect(-20.82,7.92,-16.6,16.56),B,15.15),prism(rect(-12.4,-13.4,-8.2,-11.67),B,14.85),prism(rect(-4.25,10.47,-2.79,13.43),B,16.0),
  trim(prism(rect(-4.25,-8.48,-2.69,-5.49),B,18.2),[[-2.18,0,18.1-4.25*2.18]]),
  // Platte aanbouw voor de oostgevel van het dwarsschip (eigen BAG-pand 0299100000413415, 1957): NAP +14,5 (AHN). PDOK
  // reconstrueert dit pand tot 16 m boven het maaiveld omdat het punten van de kerk meeneemt; het model vervangt het.
  prism([[-19.6,-11.5],[-19.53,-13.7],[-17.16,-15.81],[-12.09,-15.8],[-12.1,-13.4],[-12.4,-13.4],[-12.36,-11.5]],B,14.5),
  prism([[12.76,-3.88],[12.76,-8.6],[16.6,-8.6],[16.6,-5.05],[17.92,-5.05],[17.92,-3.88]],B,15.6),prism(rect(18.15,-3.06,19.8,-0.52),B,15.5),
]);
// Schoorsteen tegen de westmuur van het koor (AHN: top NAP +29,2; foto vanuit het zuidoosten).
const chimney=prism(rect(-20.3,7.8,-19.3,9.0),B,29.2);

// Steunberen: blok van breedte w dat d voor de muur uitsteekt, met een afzaat onder 45 graden tot ztop tegen de muur.
const buttress=([u,v],dir,w,d,ztop)=>{const n=unit(dir),t=[-n[1],n[0]],p=[];
  for(const s of [-w/2,w/2]){for(const [e,z] of [[-.3,B],[d,B],[-.3,ztop],[d,ztop-d-.3]])p.push([u+t[0]*s+n[0]*e,v+t[1]*s+n[1]*e,z])}
  return hull(p)};
const s2=Math.SQRT1_2;
const buttresses=union([
  // Schip: drie steunberen per langsgevel tussen de vier traveeën (BAG 0,87 breed, 1,15 diep), tot NAP +21,0 tegen de muur (3D BAG),
  // en de diepere steunberen op de hoeken bij de voorgevel (1,9 m).
  ...[0.55,6.25,11.88].map(u=>buttress([u,8.78],[0,1],.87,1.15,21.0)),buttress([17.57,8.78],[0,1],.75,1.9,21.0),
  ...[0.6,6.15].map(u=>buttress([u,-3.88],[0,-1],.87,1.15,21.0)),buttress([11.83,-3.88],[0,-1],.76,1.88,21.0),buttress([17.53,-3.88],[0,-1],.76,1.87,21.0),
  // Dwarsschip: steunberen bij de hoeken van de noordgevels (BAG).
  buttress([-4.25,-10.98],[1,0],.64,1.0,19.5),buttress([-4.25,15.9],[1,0],.63,1.0,19.5),
  // Koorsluiting: schuine steunberen op de hoekpunten (BAG 0,65 breed, 1,25 diep).
  buttress([-23.85,5.05],[-s2,s2],.65,1.25,21.5),buttress([-23.85,-0.05],[-s2,-s2],.65,1.25,21.5),buttress([-20.85,7.92],[-s2,s2],.65,1.25,21.5),
]);
// Gootlijst op een kraag van 0,3 m onder 45 graden langs de langsgevels van het schip.
const corniceAlong=(p0,p1,o,z)=>{const p=[];for(const [u,v] of [p0,p1])for(const [du,dv,dz] of [[0,0,-.6],[o[0]*.3,o[1]*.3,-.3],[o[0]*.3,o[1]*.3,0],[0,0,0]])p.push([u+du-o[0]*.1,v+dv-o[1]*.1,z+dz]);return hull(p)};
const EN=+(ZR-K*(8.78-VC)).toFixed(2);
const cornices=union([corniceAlong([-4.25,8.78],[18.15,8.78],[0,1],EN),corniceAlong([-4.25,-3.88],[18.15,-3.88],[0,-1],EN)]);

// Dakkapellen (luchtfoto, foto's): kleine kapellen met een zadeldakje haaks op het dakvlak, 1,1 m breed. Het blok begint aan de
// voorkant net onder het dakvlak en loopt het dak in.
const dormer=([u,v],dir,zroof)=>{const n=unit(dir),t=[-n[1],n[0]],w=.55,L=2.2,z0=zroof-.15,ze=zroof+.95,zr=ze+.55,p=[];
  for(const e of [0,-L]){for(const s of [-w,w])p.push([u+t[0]*s+n[0]*e,v+t[1]*s+n[1]*e,z0],[u+t[0]*s+n[0]*e,v+t[1]*s+n[1]*e,ze]);p.push([u+n[0]*e,v+n[1]*e,zr])}
  return hull(p)};
const zNave=v=>ZR-K*Math.abs(v-VC),zTr=u=>ZT-K*Math.abs(u-UT);
const dormers=union([
  ...[-2.5,8.5].flatMap(u=>[dormer([u,5.6],[0,1],zNave(5.6)),dormer([u,-0.7],[0,-1],zNave(-0.7))]),
  dormer([-7.4,13.0],[1,0],zTr(-7.4)),dormer([-7.4,-5.8],[1,0],zTr(-7.4)),
  dormer([-19.0,6.0],[0,1],zNave(6.0)),dormer([-19.0,-1.1],[0,-1],zNave(-1.1)),
]);

// Toren (gereconstrueerd na 2008): schacht van 5,55 bij 5,96 m (BAG v = -0,52 tot 5,44, achterzijde u = 18,0 boven het schipdak in
// het AHN) tot NAP +40,55, een boogfries onder de kroonlijst als kraag van 0,25 m onder 45 graden en de kroonlijst tot +41,8
// (3D BAG 41,7-41,9). Daarop een vierzijdige spits van 3,4 m tot NAP +47,0 (AHN 46,2 op een cel van 0,5 m naast de top; hoogte en
// voet uit foto's). Aan de voorkant (noord) hoeksteunberen om de hoeken (BAG 1,4 bij 1,37 m) tot 3,0 m met een afzaat onder 45 graden.
const tw=[18.0,-0.52,23.55,5.44],TC=[(tw[0]+tw[2])/2,(tw[1]+tw[3])/2];
const ring=(r,z)=>rect(...r).map(([x,y])=>[x,y,z]);
const grow=([a,b,c,d],e)=>[a-e,b-e,c+e,d+e];
const sq=(c,f,z)=>[[c[0]-f/2,c[1]-f/2,z],[c[0]+f/2,c[1]-f/2,z],[c[0]+f/2,c[1]+f/2,z],[c[0]-f/2,c[1]+f/2,z]];
const cornerButtress=(r,inner,z)=>union([prism(rect(...r),B,z),hull([...ring(r,z-.01),...ring(inner,z+.65)])]);
const tower=union([prism(rect(...tw),B,40.6),hull([...ring(tw,40.5),...ring(grow(tw,.25),40.75)]),prism(rect(...grow(tw,.25)),40.7,41.8),
  hull([...sq(TC,3.4,41.75),[TC[0],TC[1],47.0]]),
  cornerButtress([22.76,-1.17,24.16,0.2],[22.76,-0.52,23.55,0.2],G0+3.0),cornerButtress([22.8,4.7,24.17,6.08],[22.8,4.7,23.55,5.44],G0+3.0)]);
// Traphuis tegen de westkant van de toren (BAG: 3,8 bij 3,3 m met afgeschuinde westhoeken), goot NAP +25,9 (3D BAG) en een
// schilddak van 54 graden tot +28,2 (AHN 28,2).
const stairPoly=[[18.15,5.44],[21.93,5.44],[21.93,7.96],[21.14,8.76],[19.95,8.76],[19.15,7.96],[18.15,7.96]];
const stair=trim(prism(stairPoly,B,29),hipPlanes(stairPoly,25.9,1.4));

// Vensters en deuren als blinde nissen met een spitsboog; het profiel (s, z boven het maaiveld) op het gevelvlak wordt aan de
// achterkant evenveel verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
const pointed=(w,z0,z1)=>{const r=w/2,h=Math.min(r*1.7,(z1-z0)*.45);return [[-r,z0],[r,z0],[r,z1-h],[0,z1],[-r,z1-h]]};
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],G0+z+dz]);return hull(p)};
const cuts=[];
// Schip: in elke travee een groot drielichtsvenster met spitsboog (foto's); aan de oostkant boven de aanbouw bij de toren.
for(const u of [-1.85,3.4,9.07,14.72])cuts.push(niche([u,8.78],[0,1],pointed(2.4,3.0,9.8)));
for(const u of [-1.85,3.38,9.0])cuts.push(niche([u,-3.88],[0,-1],pointed(2.4,3.0,9.8)));
cuts.push(niche([14.67,-3.88],[0,-1],pointed(2.4,4.6,9.8)));
// Topgevels van het dwarsschip: groot maaswerkvenster en drie spitsboognissen in de top (foto's van beide gevels).
for(const [v,n,z0] of [[16.59,[0,1],3.0],[-11.67,[0,-1],4.0]]){cuts.push(niche([UT,v],n,pointed(4.0,z0,11.0)));
  for(const [s,z1] of [[-1.3,14.6],[0,15.8],[1.3,14.6]])cuts.push(niche([UT+s,v],n,pointed(.9,12.0,z1)));}
// Noordgevels en zuidgevel van het dwarsschip: spitsboogvensters boven de portalen en aanbouwen.
cuts.push(niche([-4.25,14.7],[1,0],pointed(1.4,3.5,8.5)),niche([-4.25,-10.0],[1,0],pointed(1.1,3.5,8.5)),niche([-16.6,12.2],[-1,0],pointed(2.0,4.3,8.8)));
// Koor: hoge lancetvensters in de drie vlakken van de sluiting en in de westmuur boven de aanbouw; kapel: venster in het kopvlak.
const d1=unit([-1,1]),d2=unit([-1,-1]);
cuts.push(niche([-23.85,2.5],[-1,0],pointed(1.3,4.5,11.0)),niche([-22.35,6.485],d1,pointed(1.3,4.5,11.0)),niche([-22.35,-1.485],d2,pointed(1.3,4.5,11.0)),
  niche([-18.2,7.92],[0,1],pointed(1.3,5.0,11.0)),niche([-19.42,-7.1],[-1,0],pointed(1.0,4.4,8.0)));
// Toren: hoofdingang en daarboven een hoog venster in de noordgevel; twee galmgaten per zijde (NAP +31,0 tot 34,4, foto's; aan de
// zuidkant boven de nok van het schip).
cuts.push(niche([23.55,TC[1]],[1,0],pointed(1.6,.25,3.6),.45,.3),niche([23.55,TC[1]],[1,0],pointed(1.0,4.8,10.5)));
for(const [c,n,z0] of [[[23.55,TC[1]],[1,0],31.0],[[18.0,TC[1]],[-1,0],31.6],[[TC[0],-0.52],[0,-1],31.0],[[TC[0],5.44],[0,1],31.0]]){const t=[-n[1],n[0]];
  for(const s of [-.85,.85])cuts.push(niche([c[0]+t[0]*s,c[1]+t[1]*s],n,pointed(1.0,z0-G0,34.4-G0)));}

const solid=union([nave,choir,transept,coping,chapel,flats,chimney,buttresses,cornices,dormers,tower,stair])
  .subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,5-1 m buiten de gevels (modelcoördinaten): voor de toren, langs beide langsgevels van het schip, voor beide
// topgevels van het dwarsschip, achter de koorsluiting en langs de sacristie.
const gp=[[25.0,2.5],[24.8,-1.8],[14.7,9.9],[3.4,9.9],[9.0,-4.7],[-1.8,-4.7],[-10.4,17.3],[-24.8,2.5],[-25.0,-6.0],[-21.6,17.2]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Martinuskerk Giesbeek',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0299100000398648','NL.IMBAG.Pand.0299100000413415'],
  description:'Sint-Martinuskerk in Giesbeek (neogotische kruiskerk van Th. Slinger, 1909; toren in 1945 verwoest en na 2008 gereconstrueerd): schip onder één zadeldak dat doorloopt naar het koor met driezijdige sluiting, een lager dwarsschip met topgevels, een kapel met driezijdige sluiting aan de oostarm, steunberen, spitsboogvensters als nissen, dakkapellen, platte aanbouwen (ook de uitbouw van 1957 voor de oostgevel van het dwarsschip) en portalen, en de noordtoren met hoeksteunberen, galmgaten, kroonlijst en vierzijdige spits, met het traphuis ernaast. X langs het schip naar de toren (noordnoordwest), Y naar het westzuidwesten, oorsprong op de kruising van de nokken van schip en dwarsschip op het maaiveld (NAP +11,65).',
  realWorld:{groundNapM:G0,naveRidgeNapM:ZR,naveEavesNapM:EN,roofPitchDeg:53,transeptRidgeNapM:ZT,transeptEavesNapM:21.0,chapelRidgeNapM:25.1,
    towerCorniceNapM:41.8,spireTopNapM:47.0,stairRoofTopNapM:28.2,towerM:[5.55,5.96],lengthM:48.0,transeptLengthM:28.3,naveWidthM:12.66,
    built:1909,towerRebuilt:'na 2008',architect:'Th. Slinger',gemeentelijkMonument:true},
  sources:['https://www.reliwiki.nl/index.php/Giesbeek,_Kerkstraat_39_-_Martinus_(1909_-_2023)','https://commons.wikimedia.org/wiki/File:Giesbeek,_de_Martinuskerk_GM0299-wikinr33_IMG_5344_2020-05-05_17.44.jpg','https://commons.wikimedia.org/wiki/File:Giesbeek,_kerk_foto2_2011-03-02_10.39.jpg','https://www.openstreetmap.org/way/53244236','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0299100000398648','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
