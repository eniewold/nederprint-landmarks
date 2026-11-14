import {union,hull,prism,rect,writeLandmark,scale,CrossSection,Manifold,ccw} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Nederlands Hervormde kerk in Heerewaarden (gemeente Maasdriel), Hogestraat 20. Vroeg-neogotische zaalkerk uit 1849-1850 die
// een kerk uit 1608 verving (Reliwiki; rijksmonument 21200 voor het interieur). Baksteen onder een zadeldak met een witte
// gootlijst op consoles, aan de westkant een driezijdige sluiting met schilden; langs de zijgevels lisenen met een schuine
// afdekking tussen vijf traveeën met spitsboogvensters, en in de eerste travee een oculus. De oostgevel is de voorgevel: brede
// hoekpilasters, daartussen een gevel met holle, gebogen schouders die opklimmen naar de middentoren. De toren staat in de
// gevel: een schacht met de ingang in een witte omlijsting en een hoog spitsboogvenster, een klokverdieping met galmgaten en
// wijzerplaten, een kroonlijst met een hekwerk (weggelaten) en een achtkante leien naaldspits. Aan de noordkant hoort bij
// hetzelfde BAG-pand (0263100000016689) een huis met zadeldak ('De Gaarde') met een platte tussenbouw naar de kerk.
// Gebouwstelsel: u langs de as naar het oosten (3,1 graden in RD: BAG-zuidgevel 3,06, noordgevel 3,16 graden, AHN-nok
// evenwijdig), v 90 graden linksom (noord); (u, v) = (0, 0) op de zuidwesthoek van het schip waar de sluiting begint, RD
// 155512,121 / 425437,773. De oorsprong van het model ligt op (u, v) = (10,75, 5,4) in het schip. Hoogtes in NAP; het
// maaiveld (AHN dtm_05m) ligt rondom op NAP +8,0 tot +8,3.
const slug='nederlands-hervormde-kerk-heerewaarden',deg=3.1,rad=deg*Math.PI/180,G0=8.1,B=G0-.3,U0=10.75,V0=5.4;
const C0=[155512.121,425437.773],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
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
const sq=(cu,cv,h)=>rect(cu-h,cv-h,cu+h,cv+h);
// Kraag van 45 graden: van de veelhoek op z0 naar de d verder uitgezette veelhoek op z0 + d, en dan recht omhoog tot z1.
const collar=(poly,d,z0,z1)=>hull([...at(poly,z0),...at(grow(poly,d),z0+d),...at(grow(poly,d),z1)]);

// Schip met driezijdige sluiting (BAG: zuidgevel v = 0, noordgevel v = 10,75, voorgevel u = 21,4-21,7; de sluiting begint op
// u = 0 en heeft een westzijde op u = -2,73 van v = 2,57 tot 8,0). Hier symmetrisch om de nok op v = 5,4 (breedte 10,8).
// Zadeldak: AHN-vlakken zuid helling 0,854, noord 0,864, nok NAP +21,68 (3D BAG 21,68); dus helling 0,86 en de dakvoet op de
// muur op NAP +17,04. Schilden boven de sluiting: westzijde helling 1,0 (AHN: van NAP +17,6 op u = -2 tot de nok op u = 1,9),
// schuine zijden 0,86 (AHN 0,83 en 0,85). Gootlijst: een kraag van 45 graden die 0,45 m uitsteekt.
const WV=10.8,RV=WV/2,FU=21.5,DU=-2.73,DV=2.6,K=.86,EZ=17.04,RZ=EZ+K*RV;
const P=[[0,0],[FU,0],[FU,WV],[0,WV],[DU,WV-DV],[DU,DV]];
const roofPlanes=[[0,K,EZ],[0,-K,EZ+K*WV],edgePlane(P[3],outward(P[3],P[4]),EZ,K),edgePlane(P[4],W,EZ,1.0),edgePlane(P[5],outward(P[5],P[0]),EZ,K)];
const over=grow(P,.45);over[1][0]=FU;over[2][0]=FU;
const cornice=trim(hull([...at(P,EZ-1.0),...at(over,EZ-.55),...at(over,RZ+1)]),roofPlanes);
const body=union([trim(prism(P,B,RZ+1),roofPlanes),cornice]);

// Voorgevel (oostgevel, 0,5 m dik, gevelvlak u = 21,5): tussen de hoekpilasters lopen de holle schouders als een kwart ellips
// van NAP +18,4 bij de pilaster (v = 0,95) naar NAP +23,0 tegen de toren (v = 3,75), en nergens minder dan 0,35 m boven het dak
// (foto's Commons 'Heerewaarden NH Kerk.jpg', 'N-H Hervormde-Kerk Heerewaarden.jpg', Reliwiki Sonneveld 1994 en luchtfoto 2023).
const TV0=3.75,TV1=WV-TV0,GT=23.0;
const shoulder=[];for(let k=0;k<=16;k++){const t=k/16,v=.95+t*(TV0-.95);const e=GT-(GT-18.4)*Math.sqrt(Math.max(0,1-t*t));shoulder.push([v,Math.max(e,EZ+K*v+.35)])}
const gableProfile=[[0,B],[WV,B],[WV,EZ],...shoulder.map(([v,z])=>[WV-v,z]),...[...shoulder].reverse(),[0,EZ]];
// Profiel (v, z) als doorsnede, 0,5 m dik geëxtrudeerd en gedraaid naar (u, v, z).
const gable=Manifold.extrude(new CrossSection([ccw(gableProfile)]),.5).rotate([90,0,90]).translate([FU-.5,0,0]);
// Hoekpilasters van 1,05 bij 1,05 m tot NAP +18,8 met een lage piramidekap tot NAP +19,15 (AHN 18,5-18,6 op de pilasters).
const pilasters=[];
for(const [v0,v1] of [[-.2,.85],[WV-.85,WV+.2]]){const r=rect(FU-.8,v0,FU+.25,v1);
  pilasters.push(prism(r,B,18.8),hull([...at(grow(r,.08),18.72),...at(grow(r,.08),18.85),[FU-.275,(v0+v1)/2,19.15]]))}

// Toren in de gevel (AHN-DSM: schacht van v = 3,8 tot 7,1 en u = 18,3 tot de gevel, kroonlijst NAP +25,7-25,9; BAG-sprong van
// v = 3,95 tot 7,06 in de voorgevel): schacht van 3,3 m tot NAP +23,0, een waterlijst van 0,15 m, de klokverdieping tot NAP +25,4
// en een kroonlijst van 0,25 m tot NAP +25,85. Daarop de achtkante naaldspits (Reliwiki 2012, Commons): een uitlopende voet van
// 2,3 m tot NAP +26,3 en de naald tot NAP +32,2 (AHN-piek 31,6 op een cel van 0,5 m; de top met bol en kruis is geschat).
const TU0=18.3,TU1=21.65,TU=(TU0+TU1)/2,TB=rect(TU0,TV0,TU1,TV1),TOP=25.85,TT=32.2;
const tower=union([prism(TB,B,GT),collar(TB,.15,GT-.15,GT+.15),prism(TB,GT,25.6),collar(TB,.25,25.4,TOP)]);
const oct=(r,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,R=r/Math.cos(Math.PI/8);return [TU+R*Math.cos(t),RV+R*Math.sin(t),z]});
const spire=union([hull([...oct(1.15,TOP-.01),...oct(.92,26.3)]),hull([...oct(.92,26.29),[TU,RV,TT]])]);

// Lisenen langs de zijgevels (foto's: vijf traveeën tussen de sluiting en de voorgevel, ansichtkaart noordgevel en Reliwiki
// 2012): 0,9 m breed en 0,35 m voor de gevel, tot NAP +15,9 met een schuine afdekking onder de gootlijst. Op de hoeken van de
// sluiting staan ze gedraaid langs de bissectrice.
const bayU=[0,4.14,8.28,12.42,16.56,20.7];
const lisene=([cu,cv],ang)=>{const c=Math.cos(ang),s=Math.sin(ang),pt=(a,b)=>[cu+a*c-b*s,cv+a*s+b*c];
  const f=[pt(.35,-.45),pt(.35,.45)],b=[pt(-.1,-.45),pt(-.1,.45)];
  return hull([...at([...b,...f],B),...at(f,15.9),...at(b,16.35)])};
const lisenes=[];
for(const u of bayU.slice(1,5)){lisenes.push(lisene([u,0],-Math.PI/2),lisene([u,WV],Math.PI/2))}
for(let i of [0,3,4,5]){const p=P[i],a=P[(i+5)%6],b=P[(i+1)%6];
  const n1=unit(outward(a,p)),n2=unit(outward(p,b)),m=unit([n1[0]+n2[0],n1[1]+n2[1]]);
  lisenes.push(lisene(p,Math.atan2(m[1],m[0])))}

// Huis 'De Gaarde' (BAG: u = -7,1 tot 7,05, v = 15,77 tot 23,5): zadeldak met de nok langs u op NAP +15,45 (AHN 15,3-15,5),
// hellingen 1,03 en 1,05 (AHN) dus dakvoet NAP +11,45; schoorstenen op de westgevel (AHN 16,3) en de oostgevel (AHN 15,8,
// ansichtkaart). Platte tussenbouw naar de noordgevel van de kerk op NAP +10,86 (AHN 10,80-10,91).
const H=rect(-7.1,15.77,7.05,23.5),HV=(15.77+23.5)/2,HK=1.04,HR=15.45;
const house=union([trim(prism(H,B,HR+1),[[0,HK,HR-HK*HV],[0,-HK,HR+HK*HV]]),prism(rect(-7.0,19.2,-6.1,20.1),14,16.3),prism(rect(5.75,19.2,6.65,20.1),14,16.0)]);
const link=prism([[-4.96,11.72],[.21,11.72],[.21,WV-.05],[5.1,WV-.05],[5.1,12.99],[5.84,15.82],[-4.96,15.82]],B,10.86);

// Vensters, deuren, galmgaten en wijzerplaten als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de
// achterkant evenveel verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const disc=(d,zc)=>Array.from({length:12},(_,k)=>{const t=k*Math.PI/6;return [d/2*Math.cos(t),zc+d/2*Math.sin(t)]});
const box=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
const cuts=[];
// Zijgevels: per travee een spitsboogvenster van 1,5 m (NAP +12,0 tot +15,0); in de eerste travee bij de voorgevel ook een
// oculus van 0,8 m (NAP +15,65) en onder de waterlijst een rechthoekig venster van 1,0 m (NAP +9,2 tot +10,4). Aan de noordkant
// begint het venster boven de tussenbouw waar die tegen de gevel staat.
for(let i=0;i<5;i++){const u=(bayU[i]+bayU[i+1])/2;
  cuts.push(niche([u,0],S,pointed(1.5,12.0,15.0)),niche([u,WV],N,pointed(1.5,u<5.5?11.2:12.0,15.0)));
  if(i===4){for(const [v,n] of [[0,S],[WV,N]])cuts.push(niche([u,v],n,disc(.8,15.65),.3),niche([u,v],n,box(1.0,9.2,10.4)))}}
// Sluiting: een spitsboogvenster van 1,5 m in de schuine zijden, de westzijde is dicht (Reliwiki 2012).
cuts.push(niche(mid(P[3],P[4]),outward(P[3],P[4]),pointed(1.5,12.0,15.0)),niche(mid(P[5],P[0]),outward(P[5],P[0]),pointed(1.5,12.0,15.0)));
// Voorgevel: blinde spitsboognissen van 1,4 m (NAP +13,2 tot +16,7) in de buitenvakken; in de toren de deur van 1,5 m in de witte
// omlijsting (tot NAP +11,8), het hoge venster van 1,0 m (NAP +17,3 tot +21,0), en op elke zijde van de klokverdieping een
// galmgat van 0,8 m (NAP +23,3 tot +24,2) en een wijzerplaat van 1,0 m (NAP +24,85).
for(const v of [1.95,WV-1.95])cuts.push(niche([FU,v],E,pointed(1.4,13.2,16.7)));
cuts.push(niche([TU1,RV],E,pointed(1.5,B+.3,11.8),.4),niche([TU1,RV],E,pointed(1.0,17.3,21.0),.35));
for(const [p,n] of [[[TU0,RV],W],[[TU1,RV],E],[[TU,TV0],S],[[TU,TV1],N]]){cuts.push(niche(p,n,round(.8,23.3,24.2),.35),niche(p,n,disc(1.0,24.85),.3))}
// Huis: drie vensters van 1,0 m (NAP +8,9 tot +10,4) en een ovaal venster van 1,0 m in de oostgevel (ansichtkaart).
for(const v of [17.4,19.6,21.8])cuts.push(niche([7.05,v],E,box(1.0,8.9,10.4)));
cuts.push(niche([7.05,HV],E,disc(1.0,13.2),.3));

const solid=union([body,gable,...pilasters,tower,spire,...lisenes,house,link]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1,0 m buiten de gevels (modelcoördinaten): langs de zuidgevel, voor de voorgevel, langs de noordgevel
// oostelijk van de tussenbouw, voor de sluiting en rond het huis.
const gp=[[2,-.9],[8,-.9],[14,-.9],[19,-.9],[22.4,1.5],[22.4,9.3],[10,11.7],[17,11.7],[-3.6,5.4],[-7.9,19.6],[7.8,18],[0,24.3]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Nederlands Hervormde kerk Heerewaarden',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0263100000016689'],
  description:'Nederlands Hervormde kerk (1849-1850) aan de Hogestraat in Heerewaarden: vroeg-neogotische zaalkerk onder een zadeldak met gootlijst en een driezijdige sluiting met schilden aan de westkant, lisenen en spitsboogvensters als nissen langs de zijgevels, en een voorgevel met hoekpilasters en holle schouders rond de middentoren met klokverdieping, wijzerplaten en een achtkante naaldspits; aan de noordkant het huis De Gaarde met zadeldak en een platte tussenbouw; oorsprong in het schip, x-as langs de nok naar het oosten.',
  realWorld:{groundNapM:G0,baseNapM:B,ridgeNapM:+RZ.toFixed(2),eavesNapM:EZ,towerShaftNapM:GT,towerCorniceNapM:TOP,spireTopNapM:TT,houseRidgeNapM:HR,linkRoofNapM:10.86,churchM:[+(FU-DU).toFixed(2),WV],towerM:[+(TU1-TU0).toFixed(2),+(TV1-TV0).toFixed(2)],built:1850},
  sources:['https://reliwiki.nl/index.php/Heerewaarden,_Hogestraat_20_-_Protestantse_Kerk','https://www.openstreetmap.org/way/271259503','https://commons.wikimedia.org/wiki/File:Heerewaarden_NH_Kerk.jpg','https://commons.wikimedia.org/wiki/File:Heerewaarden_-_Hogestraat_20_-_Hervormde_kerk.JPG','https://commons.wikimedia.org/wiki/File:N-H_Hervormde-Kerk_Heerewaarden.jpg','https://commons.wikimedia.org/wiki/File:Exterieur,_Anno_1845._-_Heerewaarden_-_20106105_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_OVERZICHT_VOORGEVEL_-_Heerewaarden_-_20313010_-_RCE.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0263100000016689','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
