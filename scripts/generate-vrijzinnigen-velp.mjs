import {union,hull,prism,writeLandmark,scale,CrossSection,ccw} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Kerk van de Nederlandse Protestantenbond (later De Sprang - Vrijzinnigen Velp) aan de Dr. Fabiusstraat 12 in Velp (gemeente
// Rheden). Zaalkerk zonder toren uit 1905 naar ontwerp van A.J.G. Jansen, gemeentelijk monument, sinds 2022 buiten gebruik en in
// 2024 overgedragen aan BOEi. Bakstenen schip onder één zadeldak (nok noord-zuid); aan de straatkant (oost) twee dwarse topgevels
// met witte gepleisterde banden en toppinakels, een schoorsteen, een ingangstravee met het tegeltableau 'Anno 1905
// Protestantenbond' boven de deur en hoge rondboogvensters; in het zuiden een gepleisterde topgevel met een driezijdige apsis onder
// een leien schilddak, in het noorden een bakstenen topgevel met een waaiervenster en twee lage aanbouwen met platte daken.
// Alles is één BAG-pand (0275100000003710).
// Gebouwstelsel: u langs de nok (90,6 graden in RD: nok in de 3D BAG 90,6, oostgevel 90,8, westgevel 90,3), v 90 graden linksom
// (naar het westen); (0, 0) ligt op RD 194983,94 / 445241,00, op de nok bij de zuidgevel. De oorsprong ligt op de nok bij u = 10,35
// (midden van het schip). Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt rondom op +16,3 tot +16,65; de modelnul ligt op +16,40.
const slug='vrijzinnigen-velp',G0=16.40,B=G0-.3,UO=10.35;
const C0=[194983.94,445241.00],A=90.6*Math.PI/180,ax=[Math.cos(A),Math.sin(A)];
const O=[+(C0[0]+UO*ax[0]).toFixed(2),+(C0[1]+UO*ax[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
const pyramid=(u0,v0,u1,v1,z0,z1)=>hull([...at(rect(u0,v0,u1,v1),z0),[(u0+u1)/2,(v0+v1)/2,z1]]);

// Schip (BAG): westgevel op v = 6,1, oostgevel op v = -5,9, noordgevel op u = 20,7. De zuidgevel staat scheef: van u = 0,0 aan de
// westkant tot u = 0,62 aan de oostkant (BAG en de dakrand in de 3D BAG en het AHN). Zadeldak met de nok op NAP +28,62 boven v = 0
// (AHN 28,6-28,65, 3D BAG 28,66-28,73); westvlak helling 0,80 (38,7 graden), oostvlak 0,78 (AHN-residuen; 3D BAG 38,9 graden), zodat
// de goten op +23,74 (west) en +24,02 (oost) liggen (3D BAG 23,7 en 24,0).
const VW=6.1,VE=-5.9,UN=20.7,R=28.62,KW=.80,KE=.78,EW=R-KW*VW,EE=R+KE*VE;
const us=(v)=>.0515*(VW-v); // zuidgevel
const roof=(dz=0)=>[[0,-KW,R+dz],[0,KE,R+dz]];
const nave=trim(prism([[us(VW),VW],[us(VE),VE],[UN,VE],[UN,VW]],B,40),roof());
// Lage strook voor de zuidwestelijke gevel (BAG tot u = -0,44, 3D BAG plat dak op +19,8).
const swStrip=prism(rect(-.44,2.74,.3,VW),B,19.8);
// Overstekende dakranden langs beide topgevels (foto's: witte windveren, ca. 0,3 m overstek): plaat in het dakvlak met een
// onderkant onder 45 graden naar de gevel toe.
const verge=(uWall,dir)=>{const parts=[];for(const s of [-1,1]){const vEnd=s<0?VE-.45:VW+.45,K=s<0?KE:KW,z=(v)=>R-K*Math.abs(v),pts=[];
  for(const v of [0,vEnd]){const uw=uWall(v);pts.push([uw-dir*.1,v,z(v)+.01],[uw+dir*.3,v,z(v)+.01],[uw-dir*.1,v,z(v)-.75],[uw+dir*.3,v,z(v)-.35])}
  parts.push(hull(pts))}return union(parts)};
const verges=[verge(()=>UN,1),verge(us,-1)];
// Gootlijsten (foto's: witte bakgoot met klossen): 0,4 m overstek met een onderkant van 45 graden, bovenkant in het dakvlak.
const eave=(u0,u1,v,s,E)=>{const w=(d)=>[[u0,v+s*d],[u1,v+s*d]];
  return trim(hull([...at(w(-.6),E-1.7),...at(w(0),E-1.0),...at(w(.4),E-.6),...at(w(.4),E+3),...at(w(-.6),E+3)]),roof())};
const eaves=[eave(-.3,UN+.3,VW,1,EW),eave(.3,5.9,VE,-1,EE),eave(15.1,UN+.3,VE,-1,EE)];

// Twee dwarse topgevels aan de oostkant (3D BAG en AHN): 4,6 m breed tussen u = 5,9-10,5 en 10,5-15,1, nok op +26,72 (AHN 26,7),
// dakhelling 1,17 (49,5 graden; 3D BAG 49,7-50,3), goten op +24,0 gelijk met het schip. De gevelfronten staan in het vlak van de
// oostgevel en steken 0,35 m boven hun dak uit, met een toppinakel van 0,9 m tot +27,85 (foto's).
const XR=26.72,XK=1.17,crossC=[8.2,12.8],XH=2.3;
const crossRoof=(uc,dz=0)=>[[-XK,0,XR+dz+XK*uc],[XK,0,XR+dz-XK*uc]];
const cross=crossC.map(uc=>trim(prism(rect(uc-XH,VE,uc+XH,-1),B,40),crossRoof(uc)));
const fronts=crossC.map(uc=>union([trim(prism(rect(uc-XH,VE,uc+XH,VE+.45),B,40),crossRoof(uc,.35)),
  prism(rect(uc-.45,VE,uc+.45,VE+.9),XR,27.5),pyramid(uc-.45,VE,uc+.45,VE+.9,27.49,27.85)]));
// Penanten tussen de travees van de oostgevel (foto's): 0,9 m breed en 0,25 m voor de gevel; op de schouders van de topgevels
// lopen ze door als postje tot +24,95 met een pyramidedakje, op de zuidelijke schouder als schoorsteen tot +26,8.
const pilE=[[.62,1.3,EE-1.05],[20.0,UN,EE-1.05]].map(([u0,u1,z])=>prism(rect(u0,VE-.25,u1,VE+.1),B,z));
const posts=[10.5,15.1].map(u=>union([prism(rect(u-.45,VE-.25,u+.45,VE+.65),B,24.95),pyramid(u-.45,VE-.25,u+.45,VE+.65,24.94,25.35)]));
const chimney=prism(rect(5.0,VE-.25,5.9,VE+.9),B,26.8);
// Twee kleine driehoekige dakkapellen (ventilatie) op het oostvlak bij u = 2,2 en 17,0 (foto's en luchtfoto): 1,2 m breed.
const dormers=[2.2,17.0].map(u=>hull([[u-.6,-3.6,25.55],[u+.6,-3.6,25.55],[u,-3.6,26.45],[u-.6,-1.6,25.55],[u+.6,-1.6,25.55],[u,-1.6,26.45]]));

// Apsis voor de zuidgevel (BAG): driezijdig, 5,5 m breed en 1,65 m diep, goot op +20,15 met een gootlijst van 0,3 m, leien
// schilddak met helling 1,42 (55 graden; 3D BAG 53,8-54,5) tot +23,5 tegen de gevel.
const apsePts=[[-.31,-2.8],[-1.95,-1.23],[-1.96,.98],[-.28,2.74]];
const apsePoly=[...apsePts,[.6,2.74],[.6,-2.8]];
const AE=20.15,AK=1.42,AO=.3;
const apsePlanes=[];for(let i=0;i<apsePts.length-1;i++){const [p,q]=[apsePts[i],apsePts[i+1]],d=[q[0]-p[0],q[1]-p[1]],L=Math.hypot(...d);
  let n=[-d[1]/L,d[0]/L];if(n[0]*(-.8-p[0])+n[1]*(0-p[1])<0)n=[-n[0],-n[1]];
  apsePlanes.push([AK*n[0],AK*n[1],AE+AK*AO-AK*(n[0]*p[0]+n[1]*p[1])])}
const apseOut=new CrossSection([ccw(apsePoly)]).offset(AO,'Miter').toPolygons()[0].map(p=>[p[0],p[1]]);
const apse=union([prism(apsePoly,B,AE-.4),hull([...at(apsePoly,AE-.41),...at(apseOut,AE-.11)]),trim(prism(apseOut,AE-.12,30),apsePlanes)]);

// Aanbouwen aan de noordkant (BAG, AHN, 3D BAG): oost 1,85 bij 4,7 m met een plat dak op +19,3 en een witte daklijst
// (foto's), west tegen de westgevel en de buurwoning met een plat dak op +20,2.
const NE=rect(20.6,-4.84,22.55,-.12),NEo=rect(20.6,-5.14,22.85,-.12);
const neAnnex=union([prism(NE,B,19.0),hull([...at(NE,18.99),...at(NEo,19.29)]),prism(NEo,19.28,19.3)]);
const nwAnnex=prism([[14.72,6.0],[20.68,6.0],[20.68,5.02],[23.51,5.27],[23.11,8.12],[23.09,8.29],[20.72,8.3],[14.74,8.34]],B,20.2);

// Vensters, deuren en nissen als blinde nissen (profiel s, z in NAP); de achterkant zakt evenveel als de nis diep is, zodat het
// plafond onder 45 graden de muur in loopt. Maten uit de foto's, geschaald op goot, travee en maaiveld.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],...Array.from({length:7},(_,k)=>[r*Math.cos(k*Math.PI/6),z1-r+r*Math.sin(k*Math.PI/6)]),[-r,z0]]};
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const g=(h)=>G0+h,Eo=[0,-1],W=[0,1],N=[1,0],sl=Math.hypot(1,.0515),S=[-1/sl,-.0515/sl],cuts=[];
// Oostgevel: breed rondboogvenster in de zuidelijke travee, onder elke dwarsgevel een rondboogvenster, in de ingangstravee de
// rondboogopening met deur en zijlichten (3,2 m) en daarboven een rondboogvenster; kleine vensters in de witte gevelbanden.
cuts.push(niche([3.25,VE],Eo,round(2.3,g(3.4),g(7.0))));
for(const uc of crossC)cuts.push(niche([uc,VE],Eo,round(1.8,g(3.4),g(6.4))),niche([uc,VE],Eo,pointed(.6,g(8.4),g(9.4)),.3));
cuts.push(niche([17.9,VE],Eo,round(3.2,B+.3,g(3.6)),.4),niche([17.9,VE],Eo,round(2.0,g(5.1),g(7.1))));
// Westgevel (geen foto; binnenfoto's tonen vensters aan beide kanten): gespiegeld, boven de aanbouw één venster.
cuts.push(niche([3.25,VW],W,round(2.3,g(3.4),g(7.0))));
for(const uc of crossC)cuts.push(niche([uc,VW],W,round(1.8,g(3.4),g(6.4))));
cuts.push(niche([17.9,VW],W,round(2.0,g(5.1),g(7.1))));
// Noordgevel: waaiervenster van 3,0 m boven de oostelijke aanbouw en een smal venster onder de top.
cuts.push(niche([UN,0],N,round(3.0,g(4.6),g(7.0))),niche([UN,0],N,pointed(.9,g(7.4),g(8.8)),.3));
// Zuidgevel: hoog spitsboogvenster boven de apsis, deur aan de oostkant; lancetten in de drie vlakken van de apsis.
cuts.push(niche([us(0),0],S,pointed(1.0,g(7.9),g(10.2)),.3),niche([us(-4.4),-4.4],S,round(1.2,B+.3,g(2.6)),.35));
for(let i=0;i<apsePts.length-1;i++){const [p,q]=[apsePts[i],apsePts[i+1]],c=[(p[0]+q[0])/2,(p[1]+q[1])/2],d=[q[0]-p[0],q[1]-p[1]],L=Math.hypot(...d);
  let n=[-d[1]/L,d[0]/L];if(n[0]*(-.8-c[0])+n[1]*(0-c[1])>0)n=[-n[0],-n[1]];cuts.push(niche(c,n,pointed(.6,g(2.2),g(3.4)),.3))}
// Lisenen naast de apsis in de zuidgevel (foto's): 0,9 m breed, 0,25 m voor de gevel, tot onder de windveer.
const pilS=[3.3,-3.3].map(v=>{const u=us(v);return trim(prism([[u-.25,v-.45],[u+.1,v-.45],[u+.1,v+.45],[u-.25,v+.45]],B,40),roof(-.8))});

const solid=union([nave,swStrip,...verges,...eaves,...cross,...fronts,...pilE,...posts,chimney,...dormers,apse,neAnnex,nwAnnex,...pilS])
  .subtract(union(cuts)).translate([-UO,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8-0,9 m buiten de gevels (gebouwstelsel, omgerekend naar het model): drie langs de oostgevel (stoep), twee langs
// de westgevel en één buiten de westelijke aanbouw, drie voor de zuidkant (apsis en beide gevelhoeken), twee aan de noordkant.
const gp=[[3,VE-.9],[10.5,VE-.9],[18,VE-.9],[3,VW+.9],[10.5,VW+.9],[17,9.2],[-2.85,0],[-1.25,4.5],[-.3,-4.5],[23.4,-2.5],[21.6,2.5]]
  .map(([u,v])=>[+(u-UO).toFixed(2),+v.toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Vrijzinnigen Velp',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0275100000003710'],
  description:'Kerk van de Nederlandse Protestantenbond (De Sprang - Vrijzinnigen Velp) aan de Dr. Fabiusstraat 12 in Velp: zaalkerk zonder toren uit 1905 (A.J.G. Jansen) onder één zadeldak met windveren en gootlijsten, aan de straatkant twee dwarse topgevels met toppinakels, penanten met postjes, een schoorsteen, twee kleine dakkapellen en de ingangstravee met rondboogdeur, in het zuiden een driezijdige apsis met leien schilddak en lisenen, in het noorden een topgevel met waaiervenster en twee lage aanbouwen; vensters en deuren als blinde nissen; oorsprong op de nok in het midden van het schip, x-as langs de nok naar het noorden (90,6 graden), +y naar het westen.',
  realWorld:{groundNapM:G0,baseNapM:B,ridgeNapM:R,eavesNapM:[+EW.toFixed(2),+EE.toFixed(2)],roofSlopeDeg:[38.7,38.0],naveM:[UN,VW-VE],crossGablesRidgeNapM:XR,crossGablePinnaclesNapM:27.85,chimneyNapM:26.8,apseRidgeNapM:23.5,annexesNapM:[19.3,20.2],built:'1905'},
  sources:['https://reliwiki.nl/index.php/Velp,_Doctor_Fabiusstraat_12_-_Nederlandse_Protestanten_Bond','https://www.openstreetmap.org/way/281958481','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0275100000003710','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
