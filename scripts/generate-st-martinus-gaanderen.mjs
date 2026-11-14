import {union,hull,prism,rect,circle,ccw,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Martinuskerk in Gaanderen (gemeente Doetinchem), Kerkstraat 70, gemeentelijk monument. Neogotische hallenkerk van
// H. Hoogenkamp, ingewijd in 1914, gebouwd tegen de oudere toren van G. te Riele uit 1892 (Reliwiki); BAG-pand 0222100000593164
// (bouwjaar 1920 in de BAG) omvat ook de pastorie en de lage verbindingsvleugels aan de zuidkant.
// Opbouw (AHN dsm_05m, 3D BAG LoD2.2, BAG-contour, luchtfoto, foto's): drie evenwijdige zadeldaken (middenschip nok NAP +33,35,
// zijbeuken nok +30,85, alle dakvlakken 59,5 graden, goten circa +26,3), een even hoog dwarsschip met driezijdige sluitingen aan
// beide kanten, het koor met een driezijdige sluiting naar het westen, lage aanbouwen met lessenaarsdaken naast het koor, platte
// aanbouwen aan de noordkant en de pastorie met zadeldak en platte vleugels aan de zuidkant. De toren staat aan de oostkant voor
// de zuidelijke zijbeuk, met hoeksteunberen, een achtzijdig traptorentje met kegeldak aan de zuidkant, galmgaten en een
// achtzijdige ingesnoerde naaldspits tot NAP +52,2 (AHN 51,5 op een cel van 0,5 m).
// Gebouwstelsel: u langs de langsgevels naar het oosten (22,6 graden in RD: BAG-gevels 22,58 tot 22,71), v 90 graden linksom
// (noordnoordwest); (u, v) = (0, 0) op RD 221190 / 439390. De oorsprong van het model ligt op de kruising van de nokken,
// (u, v) = (-2,2, 11,6). Hoogtes in NAP; het maaiveld rond de kerk ligt op NAP +15,1 tot 15,4 (AHN dtm_05m), het model staat op
// NAP +15,25.
const slug='st-martinus-gaanderen',deg=22.6,rad=deg*Math.PI/180,G0=15.25,B=G0-.3,U0=-2.2,V0=11.6;
const C0=[221190,439390],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
// Schilddakvlak boven de rand p→q van een linksom doorlopen veelhoek: op de rand hoogte E, naar binnen oplopend met helling K.
const edgePlane=(p,q,E,K)=>{const [dx,dy]=unit([q[0]-p[0],q[1]-p[1]]),ni=[-dy,dx];return [K*ni[0],K*ni[1],E-K*(ni[0]*p[0]+ni[1]*p[1])]};
const hipPlanes=(poly,E,K,which)=>{const P=ccw(poly),out=[];P.forEach((p,i)=>{const q=P[(i+1)%P.length];if(!which||which(p,q))out.push(edgePlane(p,q,E,K))});return out};
const K=1.7,ZR=33.35,ZA=30.85,VC=11.6,VS=4.75,VN=18.45,UC=-2.2;
const ridgeV=(vc,z,dz=0)=>[[0,K,z+dz-K*vc],[0,-K,z+dz+K*vc]],ridgeU=(uc,z,dz=0)=>[[K,0,z+dz-K*uc],[-K,0,z+dz+K*uc]];

// Middenschip (u = -2,2 tot de oostgevel op 24,0) en koor: zadeldak met de nok op NAP +33,35 op v = 11,6 (AHN 33,1-33,3, 3D BAG
// 33,4) en vlakken van 59,5 graden (3D BAG 59-60); muren van het koor op v = 7,35 en 15,85 (goot +26,1). Het koor sluit naar het
// westen driezijdig (BAG: kopvlak op u = -16,3 van v = 9,85 tot 13,35), met schilddakvlakken van dezelfde helling.
const nave=trim(prism(rect(-2.2,6.9,24.0,16.3),B,ZR+1),ridgeV(VC,ZR));
const choirPoly=[[-2.2,7.35],[-2.2,15.85],[-12.7,15.85],[-16.3,13.35],[-16.3,9.85],[-12.7,7.35]];
const EC=ZR-K*(VC-7.35);
const choir=trim(prism(choirPoly,B,ZR+1),[...ridgeV(VC,ZR),...hipPlanes(choirPoly,EC,K,(p,q)=>Math.min(p[0],q[0])<-12.6)]);
// Dwarsschip (u = -6,3 tot 1,9): zadeldak even hoog als het middenschip, nok op u = -2,2; beide armen eindigen in een
// driezijdige sluiting (BAG: kopvlakken op v = -1,3 en 24,7, schuine zijden onder 60 graden) met schilddakvlakken.
const tPoly=[[1.9,2.2],[1.9,21.1],[-0.15,24.65],[-4.25,24.65],[-6.3,21.1],[-6.3,2.2],[-4.25,-1.35],[-0.15,-1.35]];
const ET=ZR-K*4.1;
const transept=trim(prism(tPoly,B,ZR+1),[...ridgeU(UC,ZR),...hipPlanes(tPoly,ET,K,(p,q)=>Math.abs(p[0]-q[0])>.1)]);
// Zijbeuken: elk een eigen zadeldak met de nok op NAP +30,85 (AHN 30,7-30,8, 3D BAG 30,8-30,9) boven het midden van de beuk;
// buitenmuren op v = 2,1 en 21,1 (goot +26,35). De noordbeuk heeft aan de oostkant een afgeschuinde hoek en een schilddak.
const aisleS=trim(prism(rect(1.9,2.1,21.0,7.95),B,ZA+1),ridgeV(VS,ZA));
const nPoly=[[1.9,15.4],[24.0,15.4],[24.0,19.3],[22.2,21.1],[1.9,21.1]];
const aisleN=trim(prism(nPoly,B,ZA+1),[...ridgeV(VN,ZA),...hipPlanes(nPoly,26.3,K,(p,q)=>Math.min(p[0],q[0])>22)]);

// Steunberen: blok van breedte w dat d voor de muur uitsteekt, met een afzaat onder 45 graden tot ztop tegen de muur.
const buttress=([u,v],dir,w,d,ztop)=>{const n=unit(dir),t=[-n[1],n[0]],p=[];
  for(const s of [-w/2,w/2]){for(const [e,z] of [[-.3,B],[d,B],[-.3,ztop],[d,ztop-d-.3]])p.push([u+t[0]*s+n[0]*e,v+t[1]*s+n[1]*e,z])}
  return hull(p)};
// Op de hoekpunten van de sluitingen: in de richting van de deellijn van de twee muren.
const vertexDir=(poly,i)=>{const P=poly,a=P[(i+P.length-1)%P.length],b=P[i],c=P[(i+1)%P.length];
  const n1=unit([b[1]-a[1],a[0]-b[0]]),n2=unit([c[1]-b[1],b[0]-c[0]]);return unit([n1[0]+n2[0],n1[1]+n2[1]])};
// Rechtsom doorlopen: de rechter normaal van elke muur wijst naar buiten.
const vb=(poly,pt)=>{const P=ccw(poly).slice().reverse(),i=P.findIndex(q=>Math.abs(q[0]-pt[0])<1e-6&&Math.abs(q[1]-pt[1])<1e-6);return buttress(pt,vertexDir(P,i),.9,1.0,23.4)};
const buttresses=union([
  // Zijbeuken: één steunbeer tussen de twee traveeën (BAG u = 9,95 tot 11,06, 1,3 m diep), onder de goot.
  buttress([10.5,2.1],[0,-1],1.1,1.3,24.6),buttress([10.5,21.1],[0,1],1.1,1.3,24.6),
  // Hoekpunten van de sluitingen van dwarsschip en koor.
  vb(tPoly,[-0.15,-1.35]),vb(tPoly,[-4.25,-1.35]),vb(tPoly,[-0.15,24.65]),vb(tPoly,[-4.25,24.65]),
  vb(choirPoly,[-16.3,13.35]),vb(choirPoly,[-16.3,9.85]),
]);

// Lage aanbouwen naast het koor met lessenaarsdaken van 19 graden (3D BAG 18,7-18,8): zuid van NAP +24,05 aan de buitenmuur tot
// +25,9 tegen het koor, noord van +25,9 tegen het koor tot +24,15 aan de buitenmuur (met afgeschuinde noordwesthoek).
const leanS=trim(prism(rect(-13.0,1.8,-6.3,7.6),B,26),[[0,.34,24.05-.34*1.8]]);
const leanN=trim(prism([[-12.6,15.6],[-6.3,15.6],[-6.3,21.1],[-10.9,21.1],[-12.6,19.4]],B,26),[[0,-.34,25.9+.34*16.0]]);
// Platte aanbouwen (AHN, 3D BAG): ten zuiden van het koor op NAP +19,5 en +18,2, ten noorden van de noordbeuk op +18,3.
const flats=union([
  prism(rect(-13.2,-2.3,-6.3,1.9),B,19.5),prism(rect(-6.3,-2.3,-4.84,2.6),B,18.2),
  prism([[1.5,21.0],[19.69,21.0],[19.69,22.58],[19.18,22.58],[19.18,23.86],[6.31,23.86],[6.32,25.69],[0.73,25.68],[-0.2,24.6]],B,18.3),
]);
// Pastorie en verbindingsvleugels aan de zuidkant (zelfde BAG-pand): gang en lange vleugel plat op NAP +18,9, een plat blok op
// +20,0, de pastorie onder een zadeldak met de nok langs u op NAP +29,5 (AHN 29,2-29,5), goten +25,0 en topgevels, en een
// erker aan de zuidkant.
const house=trim(prism(rect(-17.7,-18.15,-6.53,-9.5),B,30),[[0,1.05,29.5+1.05*13.85],[0,-1.05,29.5-1.05*13.85]]);
const annex=union([prism(rect(-13.0,-7.33,-9.78,-2.0),B,18.9),prism(rect(-28.05,-9.96,-12.9,-4.64),B,18.9),
  prism(rect(-13.0,-9.6,-6.53,-7.25),B,20.0),house,prism(rect(-10.91,-19.28,-7.37,-18.0),B,18.6)]);

// Toren (1892) voor de zuidbeuk: onderbouw 5,5 bij 5,6 m (BAG) tot NAP +30,0, met een afzaat van 0,25 m onder 45 graden naar de
// klokkenverdieping van 5,0 bij 5,1 m (AHN 34-36 m: 4,7-5,0 m) tot de goot op NAP +36,4 (AHN-rand 36,4-37,0). Daarop een
// achtzijdige naaldspits (doorsnede uit het AHN per meter: 4,6 m op de voet, 3,5 m op +40, 2,3 m op +44) met vier
// overhoekse aanzetten (foto's) en de top op NAP +52,2.
const TC=[21.75,5.0],tw=[[19.0,2.2,24.5,7.8],[19.25,2.45,24.25,7.55]];
const ring=(r,z)=>rect(...r).map(([x,y])=>[x,y,z]);
const grow=([a,b,c,d],e)=>[a-e,b-e,c+e,d+e];
const oct=(c,f)=>circle(c,f/2/Math.cos(Math.PI/8),8,Math.PI/8);
const ring8=(c,f,z)=>oct(c,f).map(([x,y])=>[x,y,z]);
const tower=union([prism(rect(...tw[0]),B,29.75),hull([...ring(tw[0],29.75),...ring(tw[1],30.0)]),prism(rect(...tw[1]),29.9,36.1),
  hull([...ring(tw[1],36.0),...ring(grow(tw[1],.15),36.15)]),prism(rect(...grow(tw[1],.15)),36.1,36.4),
  hull([...ring(grow(tw[1],.15),36.35),...ring8(TC,4.0,38.3)]),hull([...ring8(TC,4.6,36.35),[TC[0],TC[1],52.2]]),
  // Hoeksteunberen schuin op de hoeken (BAG), tot onder de goot van de beuken.
  buttress([24.5,2.2],[1,-1],.9,.9,26.6),buttress([24.5,7.8],[1,1],.9,.9,26.6),buttress([19.0,2.2],[-1,-1],.9,.9,26.6),
  // De noordoostelijke steunbeer raakt de oostgevel van het schip: de hoek ertussen is dicht gemetseld.
  prism(rect(23.9,7.7,24.5,8.4),B,25.0)]);
// Achtzijdig traptorentje aan de zuidkant van de toren (BAG: halve achthoek van 2,33 m), met een kegeldak van NAP +28,0 tot
// +32,2 (foto's).
const TT=[21.82,2.13];
const stair=union([prism(oct(TT,2.33),B,28.0),hull([...ring8(TT,2.33,27.9),...ring8(TT,2.53,28.1)]),
  hull([...ring8(TT,2.53,28.05),[TT[0],TT[1],32.2]])]);

// Topgevel van het middenschip aan de oostkant: deklijst 0,35 m boven het dak en een opzetstuk op de top.
const coping=union([trim(prism(rect(23.4,7.8,24.0,15.85),B,ZR+2),ridgeV(VC,ZR,.35)),prism(rect(23.3,VC-.45,24.05,VC+.45),B,34.6)]);
// Gootlijst op een kraag van 0,3 m onder 45 graden langs de buitenmuren van de zijbeuken.
const corniceAlong=(p0,p1,o,z)=>{const p=[];for(const [u,v] of [p0,p1])for(const [du,dv,dz] of [[0,0,-.6],[o[0]*.3,o[1]*.3,-.3],[o[0]*.3,o[1]*.3,0],[0,0,0]])p.push([u+du-o[0]*.1,v+dv-o[1]*.1,z+dz]);return hull(p)};
const EAS=ZA-K*(VS-2.1);
const cornices=union([corniceAlong([1.9,2.1],[19.0,2.1],[0,-1],EAS),corniceAlong([1.9,21.1],[22.2,21.1],[0,1],EAS)]);

// Vensters en deuren als blinde nissen met een spitsboog; het profiel (s, z boven het maaiveld) op het gevelvlak wordt aan de
// achterkant evenveel verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
const pointed=(w,z0,z1)=>{const r=w/2,h=Math.min(r*1.7,(z1-z0)*.45);return [[-r,z0],[r,z0],[r,z1-h],[0,z1],[-r,z1-h]]};
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],G0+z+dz]);return hull(p)};
const cuts=[];
// Zijbeuken: per travee twee spitsboogvensters (foto zuidzijde); aan de noordkant boven de platte aanbouw.
for(const u of [4.9,6.9,14.0,16.0])cuts.push(niche([u,2.1],[0,-1],pointed(1.3,2.6,9.3)),niche([u,21.1],[0,1],pointed(1.3,3.8,9.3)));
// Sluitingen van het dwarsschip: in elk van de drie vlakken een groot spitsboogvenster.
const s3=Math.sqrt(3)/2;
cuts.push(niche([-2.2,-1.35],[0,-1],pointed(1.6,2.6,9.6)),niche([0.875,0.425],[s3,-.5],pointed(1.4,2.6,9.4)),niche([-5.275,0.425],[-s3,-.5],pointed(1.4,3.6,9.4)));
cuts.push(niche([-2.2,24.65],[0,1],pointed(1.6,3.6,9.6)),niche([0.875,22.875],[s3,.5],pointed(1.4,3.6,9.4)),niche([-5.275,22.875],[-s3,.5],pointed(1.4,3.6,9.4)));
// Koorsluiting: drie hoge vensters (de gebrandschilderde ramen van 1925) boven de aanbouwen.
const an=unit([-2.5,-3.6]);
cuts.push(niche([-16.3,11.6],[-1,0],pointed(1.2,3.5,9.8)),niche([-14.5,8.6],an,pointed(1.2,3.5,9.8)),niche([-14.5,14.6],[an[0],-an[1]],pointed(1.2,3.5,9.8)));
// Oostgevel van het middenschip: groot spitsboogvenster.
cuts.push(niche([24.0,12.0],[1,0],pointed(2.8,4.5,13.0)));
// Toren: hoofdingang met spitsboog en daarboven een hoog venster in de oostgevel; drie galmgaten in elke zijde van de
// klokkenverdieping (NAP +31,0 tot 34,6).
cuts.push(niche([24.5,5.0],[1,0],pointed(1.8,.25,4.2),.45,.3),niche([24.5,5.0],[1,0],pointed(1.5,5.5,11.5)));
for(const [c,n] of [[[24.25,5.0],[1,0]],[[19.25,5.0],[-1,0]],[[21.75,2.45],[0,-1]],[[21.75,7.55],[0,1]]]){const t=[-n[1],n[0]];
  for(const s of [-1.2,0,1.2])cuts.push(niche([c[0]+t[0]*s,c[1]+t[1]*s],n,pointed(.8,31.0-G0,34.6-G0)));}

const solid=union([nave,choir,transept,aisleS,aisleN,buttresses,leanS,leanN,flats,annex,tower,stair,coping,cornices])
  .subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,5-1 m buiten de gevels (modelcoördinaten): langs de zuid- en noordzijde, voor de oostgevel, voor de
// koorsluiting, voor de kopse kanten van het dwarsschip en langs de pastorie.
const gp=[[5,1.2],[15,1.0],[25.3,5],[25.0,12],[12,24.6],[3,26.4],[-17.2,11.6],[-9,21.9],[-2.2,-2.1],[-13.8,0],[-6,-14]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Martinuskerk Gaanderen',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0222100000593164'],
  description:'Sint-Martinuskerk in Gaanderen (neogotische hallenkerk van H. Hoogenkamp, 1913-1914, tegen de toren van 1892): drie evenwijdige zadeldaken van middenschip en zijbeuken, een even hoog dwarsschip met driezijdige sluitingen, het koor met driezijdige sluiting, steunberen en spitsboogvensters als nissen, lage aanbouwen met lessenaarsdaken en platte daken, de pastorie met zadeldak, en de oosttoren met hoeksteunberen, traptorentje, galmgaten en achtzijdige naaldspits. X langs het schip naar het oosten (de straatkant met de toren), Y naar het noordnoordwesten, oorsprong op de kruising van de nokken op het maaiveld (NAP +15,25).',
  realWorld:{groundNapM:G0,naveRidgeNapM:ZR,aisleRidgeNapM:ZA,eavesNapM:+EAS.toFixed(2),roofPitchDeg:59.5,leanToPitchDeg:19,presbyteryRidgeNapM:29.5,
    towerEavesNapM:36.4,spireTopNapM:52.2,stairTurretTopNapM:32.2,towerM:[5.5,5.6],lengthM:40.8,transeptLengthM:26.0,widthM:19.0,
    towerBuilt:1892,consecrated:1914,architects:['G. te Riele (toren)','H. Hoogenkamp (kerk)'],gemeentelijkMonument:true},
  sources:['https://www.reliwiki.nl/index.php/Gaanderen,_Kerkstraat_70_-_Martinus','https://commons.wikimedia.org/wiki/File:Kerkstraat_70_-72_Gaanderen.jpg','https://www.openstreetmap.org/way/54558993','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0222100000593164','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
