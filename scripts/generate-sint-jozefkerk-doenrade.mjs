import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Jozefkerk Doenrade (Kerkstraat 42, gemeente Beekdaelen): rooms-katholieke neogotische kerk uit 1871-1873 naar een
// ontwerp van A.C. Bolsius, gemeentelijk monument. Eenbeukig schip van vier traveeën onder een steil zadeldak met
// steunberen en per travee twee lancetvensters, een smaller driezijdig gesloten koor met een dakkapel, aan de straatkant
// (noordwest) een vierkante toren in drie geledingen met hoeksteunberen, spitsboogportaal, galmgaten, een vierzijdige
// leien naaldspits met vier wijzergeveltjes, een achtkant traptorentje in de zuidwestelijke hoek en een aanbouw onder
// een lessenaarsdak in de noordoostelijke hoek. Langs de laatste twee traveeën lage aanbouwen onder lessenaarsdaken,
// om het koor een plat afgedekte uitbouw (sacristie en nevenruimtes).
// Stelsel: u langs de nok van de toren (noordwest) naar het koor (zuidoost), -49,2° vanaf oost (BAG-langsgevels -49,2 en
// -49,23°, 3D BAG-dakvlakken op azimut 49 en -131); v haaks naar het noordoosten; (0, 0) op RD 191577,886 / 331089,902
// in de nok van het schip, 1,6 m voor de oostgevel. z boven NAP +105,75 (AHN-DTM voor de toren +105,73..+105,78, achter
// het koor +106,2).
const slug='sint-jozefkerk-doenrade',B=-.45,G=105.75,O=[191577.886,331089.902],ANG=-49.2*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const oct=(c,r,ph=Math.PI/8)=>Array.from({length:8},(_,k)=>[c[0]+r*Math.cos(ph+k*Math.PI/4),c[1]+r*Math.sin(ph+k*Math.PI/4)]);
// Convexe veelhoek (linksom) d meter naar buiten verschoven.
const offsetConvex=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return [[p[0]+n[0]*d,p[1]+n[1]*d],[dx,dy]]});
  return L.map((l,i)=>{const [p1,d1]=L[(i+L.length-1)%L.length],[p2,d2]=l,den=d1[0]*d2[1]-d1[1]*d2[0],t=((p2[0]-p1[0])*d2[1]-(p2[1]-p1[1])*d2[0])/den;return [p1[0]+d1[0]*t,p1[1]+d1[1]*t]})};
// Steunbeer op gevelpunt c met uitwendige normaal n: w breed, d diep, tot z1 en daarboven onder 45° tegen de muur.
const buttress=(c,n,w,d,z1,z0=B)=>{const t=[-n[1],n[0]],p=[];for(const s of [-w/2,w/2])for(const dd of [-.3,d])for(const z of [z0,z1])p.push([c[0]+t[0]*s+n[0]*dd,c[1]+t[1]*s+n[1]*dd,z]);
  for(const s of [-w/2,w/2])p.push([c[0]+t[0]*s-n[0]*.3,c[1]+t[1]*s-n[1]*.3,z1+d+.3]);return hull(p)};

// Schip (BAG: gevels v -5,2 en 5,2, voorgevel u -16,6 achter de toren, oostgevel u 1,6): zadeldak met de nok op NAP +121,45
// (3D BAG 121,50, AHN 121,3..121,4), helling 1,29 per m (3D BAG 52,1° en 52,3°), goot daardoor op NAP +114,74.
const NR=nap(121.45),K=1.29,NW=5.2,NE=NR-K*NW,NU=[-16.6,1.6];
const sides=[[0,K,NR],[0,-K,NR]];
const nave=roofed(rect(NU[0],-NW,NU[1],NW),sides);
// Topgevels met een afdekking die 0,45 m boven het dak uitsteekt.
const gables=[NU[0],NU[1]-.9].map(u=>roofed(rect(u,-NW,u+.9,NW),[[0,K,NR+.45],[0,-K,NR+.45]],40,NE-1));
// Goten langs de langsgevels: bovenkant 0,1 m boven de dakrand, 0,3 m uit de muur, onderkant onder 45° terug.
const gutter=(s,u0,u1,w,E)=>{const i=w-s*.05,o=w+s*.3;return hull([[u0,i,E-.45],[u1,i,E-.45],[u0,w,E-.45],[u1,w,E-.45],[u0,o,E-.15],[u1,o,E-.15],[u0,o,E+.1],[u1,o,E+.1],[u0,i,E+.1],[u1,i,E+.1]])};
const naveGutters=[gutter(1,NU[0],NU[1],NW,NE),gutter(-1,NU[0],NU[1],-NW,NE)];
// Vier traveeën van 4,55 m (foto's van de zuidwest- en noordoostkant): steunberen van 0,9 m breed en 0,6 m diep tot 6,4 m
// met een schuine kop, ook op de hoeken van het schip.
const BU=[-12.05,-7.5,-2.95],naveButtresses=[];
for(const s of [1,-1]){for(const u of BU)naveButtresses.push(buttress([u,s*NW],[0,s],.9,.6,6.4));
  for(const u of [NU[0]+.45,NU[1]-.45])naveButtresses.push(buttress([u,s*NW],[0,s],.9,.6,6.4))}

// Toren (BAG: voorgevel u -19,5, v -2,8 .. 2,15; achtergevel uit het AHN op u -14,55): 4,95 m in het vierkant, kroonlijst op
// NAP +127,0 (AHN rond de spitsvoet 126,9..128,6 met de wijzergeveltjes), vierzijdige leien naaldspits tot NAP +139,4
// (AHN-DSM 139,38, zonder kruis en haan).
const TU=[-19.5,-14.55],TV=[-2.8,2.15],TC=[(TU[0]+TU[1])/2,(TV[0]+TV[1])/2],TH=2.475,TE=nap(127.0),TT=nap(139.4);
const shaft=prism(rect(TU[0],TV[0],TU[1],TV[1]),B,TE);
const towerCor=hull([...at(rect(TU[0],TV[0],TU[1],TV[1]),TE-.3),...at(rect(TU[0]-.25,TV[0]-.25,TU[1]+.25,TV[1]+.25),TE-.05),...at(rect(TU[0]-.25,TV[0]-.25,TU[1]+.25,TV[1]+.25),TE+.15)]);
const SH=TH+.25,spire=hull([...at(rect(TC[0]-SH,TC[1]-SH,TC[0]+SH,TC[1]+SH),TE+.1),[TC[0],TC[1],TT]]);
// Wijzergeveltjes aan de voet van de spits (foto's): 1,6 m breed, gevel tot 2,3 m boven de kroonlijst, nok de spits in.
const dormers=[[1,0],[-1,0],[0,1],[0,-1]].map(n=>{const t=[-n[1],n[0]],p=[];for(const d of [SH,TH-1.6])for(const [s,z] of [[-.8,TE],[.8,TE],[.8,TE+1.3],[0,TE+2.3],[-.8,TE+1.3]])p.push([TC[0]+n[0]*d+t[0]*s,TC[1]+n[1]*d+t[1]*s,z]);return hull(p)});
// Hoeksteunberen aan de voorkant: naar voren 0,6 m diep tot 6,5 m en 0,35 m tot 14,0 m; opzij 0,45 m tot 14,0 m (foto's).
const towerButtresses=[];
for(const v of [TV[0]+.45,TV[1]-.45]){towerButtresses.push(buttress([TU[0],v],[-1,0],.9,.6,6.5),buttress([TU[0],v],[-1,0],.9,.35,14.0))}
towerButtresses.push(buttress([TU[0]+.65,TV[1]],[0,1],1.3,.45,14.0),buttress([TU[0]+.75,TV[0]],[0,-1],1.5,.45,14.0));
// Portaal: spitsboogomlijsting van 2,8 m breed, 0,35 m uit de toren, tot 4,4 m met een punt tot 5,6 m.
const portal=hull([[TU[0]-.35,TC[1]-1.4,B],[TU[0],TC[1]-1.4,B],[TU[0]-.35,TC[1]+1.4,B],[TU[0],TC[1]+1.4,B],[TU[0]-.35,TC[1]-1.4,4.4],[TU[0],TC[1]-1.4,4.4],[TU[0]-.35,TC[1]+1.4,4.4],[TU[0],TC[1]+1.4,4.4],[TU[0]-.35,TC[1],5.6],[TU[0],TC[1],5.95]]);

// Traptorentje in de zuidwestelijke hoek van toren en schip (BAG: voorkant u -18,24, zijkant v -4,15, afgeschuinde hoek):
// achtkant met 1,85 m over de vlakken, kraag op NAP +121,55 en een achtkant spitsje tot NAP +123,9 (AHN 123,3 op 0,5 m).
const ST=[-17.32,-3.23],SR=1.0,STE=nap(121.55),STT=nap(123.9);
const stair=union([prism(oct(ST,SR),B,STE),hull([...at(oct(ST,SR),STE-.2),...at(oct(ST,SR+.2),STE),...at(oct(ST,SR+.2),STE+.15)]),hull([...at(oct(ST,SR+.2),STE+.15),[ST[0],ST[1],STT]])]);
// Aanbouw in de noordoostelijke hoek (BAG u -18,67 .. -16,6, v 2,15 .. 5,2): lessenaarsdak van NAP +110,2 aan de voorkant
// naar +112,6 tegen de voorgevel van het schip (AHN), 1,16 per m.
const LA=1.16,annex=roofed(rect(-18.67,TV[1]-.05,NU[0]+.1,NW),[[LA,0,nap(110.2)+LA*18.67]]);

// Aanbouwen langs de laatste twee traveeën (BAG u -7,3 .. 1,46, tot v 7,42 en -7,12): lessenaarsdaken van NAP +109,65 tegen
// het schip naar +108,4 aan de buitenmuur (3D BAG 29,6° en 28,5°, 0,57 per m).
const LT=nap(109.65),KL=.57;
const leanNE=roofed(rect(-7.29,NW-.1,1.6,7.42),[[0,-KL,LT+KL*NW]],10);
const leanSW=roofed(rect(-7.2,-7.12,1.6,-NW+.1),[[0,KL,LT+KL*NW]],10);

// Koor (AHN en 3D BAG): 8,4 m breed, driezijdig gesloten met de sluitwand op u 10,8 en schuine zijden onder 45°; nok op
// NAP +119,4 (3D BAG 119,45, AHN 119,2..119,3), dakvlakken van 1,25 per m (51,4°), goot op NAP +114,15; de drie
// sluitingsvlakken als schilden van 1,33 per m (3D BAG 52,1° en 53,1°).
const CW=4.2,CR=nap(119.4),KC=1.25,CE=CR-KC*CW,KA=1.33,CU=10.8,CF=CW*Math.tan(Math.PI/8);
const choirPoly=[[NU[1]-.5,-CW],[CU-(CW-CF),-CW],[CU,-CF],[CU,CF],[CU-(CW-CF),CW],[NU[1]-.5,CW]];
const hip=(p,q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return [-KA*n[0],-KA*n[1],CE+KA*(p[0]*n[0]+p[1]*n[1])]};
const choir=roofed(choirPoly,[[0,KC,CR],[0,-KC,CR],hip(choirPoly[1],choirPoly[2]),hip(choirPoly[2],choirPoly[3]),hip(choirPoly[3],choirPoly[4])]);
const choirCor=hull([...at(choirPoly,CE-.45),...at(offsetConvex(choirPoly,.3),CE-.15),...at(offsetConvex(choirPoly,.3),CE+.1)]).intersect(prism(rect(NU[1],-6,13,6),0,20));
// Steunberen op de vier hoeken van de sluiting, langs de deellijn (foto vanaf het zuiden).
const choirButtresses=[1,2,3,4].map(i=>{const p=choirPoly[i],a=choirPoly[i-1],b=choirPoly[i+1],n1=[p[1]-a[1],-(p[0]-a[0])],n2=[b[1]-p[1],-(b[0]-p[0])],l1=Math.hypot(...n1),l2=Math.hypot(...n2),m=[n1[0]/l1+n2[0]/l2,n1[1]/l1+n2[1]/l2],lm=Math.hypot(...m);return buttress(p,[m[0]/lm,m[1]/lm],.9,.6,6.6)});
// Dakkapel op het schild boven de sluitwand (foto vanaf het zuiden): 1,0 m breed, gevel tot 10,9 m.
const dormer=hull([8.6,10.05].flatMap(u=>[[-.5,9.0],[.5,9.0],[.5,10.3],[0,10.9],[-.5,10.3]].map(([v,z])=>[u,v,z])));

// Platte uitbouw om het koor (BAG: u 1,46 .. 8,39 over v -11,02 .. 11,17 en u 8,39 .. 14,15 over v -7,89 .. 8,25): dak op
// NAP +109,8 (AHN 109,8, 3D BAG 109,79..109,83).
const FE=nap(109.8);
const flat=union([prism(rect(1.46,-11.02,8.39,11.17),B,FE),prism(rect(8.3,-7.89,14.15,8.25),B,FE)]);

let solid=union([nave,...gables,...naveGutters,...naveButtresses,shaft,towerCor,spire,...dormers,...towerButtresses,portal,annex,leanNE,leanSW,choir,choirCor,...choirButtresses,dormer,flat]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het model-nul; spitsboog met een top van
// 60° (of recht met arch:false) en een plafond dat onder 45° de muur in loopt, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch=true}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=arch?[[-r,z0,0],[r,z0,0],[r,z1-r*1.2,1],[0,z1,1],[-r,z1-r*1.2,1]]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const roundWindow=(c,n,r,zc,depth=.3)=>{const t=[-n[1],n[0]],pts=[];for(let k=0;k<16;k++){const a=2*Math.PI*k/16;for(const [dd,rr] of [[-.1,r+.1],[depth,r-depth]])pts.push([c[0]+t[0]*rr*Math.cos(a)-n[0]*dd,c[1]+t[1]*rr*Math.cos(a)-n[1]*dd,zc+rr*Math.sin(a)])}return hull(pts)};
const NE_=[0,1],SW=[0,-1],NWd=[-1,0],SE=[1,0],cuts=[];
// Schip: per travee twee lancetten van 0,7 m (foto's: 2,8 tot 7,6 m; boven de aanbouwen vanaf 4,6 m).
for(const s of [1,-1])for(const [uc,z0] of [[-14.33,2.8],[-9.78,2.8],[-5.23,4.6],[-.68,4.6]])for(const du of [-.6,.6])cuts.push(opening([uc+du,s*NW],[0,s],.7,z0,7.6));
// Toren voor: deur van 1,7 m in het portaal (tot 3,9 m), twee lancetten van 0,75 m (8,0 tot 12,2 m) met een roosvenster
// erboven (rond, 1,2 m), galmgaten: twee lancetten van 0,7 m per zijde (15,3 tot 19,6 m; achter boven de schipnok).
cuts.push(opening([TU[0]-.35,TC[1]],NWd,1.7,.1,3.9,{depth:.6}));
for(const dv of [-.6,.6])cuts.push(opening([TU[0],TC[1]+dv],NWd,.75,8.0,12.2));
cuts.push(roundWindow([TU[0],TC[1]],NWd,.6,13.4));
for(const dv of [-.65,.65]){cuts.push(opening([TU[0],TC[1]+dv],NWd,.7,15.3,19.6),opening([TU[1],TC[1]+dv],SE,.7,16.8,19.6),opening([TC[0]+dv,TV[1]],NE_,.7,15.3,19.6),opening([TC[0]+dv,TV[0]],SW,.7,15.3,19.6))}
// Aanbouw noordoost: lancet in de voorgevel.
cuts.push(opening([-18.67,3.7],NWd,.7,1.0,3.2));
// Koor: spitsboogvensters van 1,1 m in beide zijwanden en de drie sluitingsvlakken boven de platte uitbouw (4,7 tot 7,6 m).
for(const s of [1,-1])cuts.push(opening([5.2,s*CW],[0,s],1.1,4.7,7.6));
for(let i=1;i<4;i++){const p=choirPoly[i],q=choirPoly[i+1],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);cuts.push(opening([(p[0]+q[0])/2,(p[1]+q[1])/2],[dy/l,-dx/l],1.1,4.7,7.6))}
// Platte uitbouw: drie rondboogvenstertjes en twee vensters aan de zuidwestkant, twee aan de zuidoostkant (foto vanaf het
// zuiden, geschat).
for(const u of [3.4,4.2,5.0])cuts.push(opening([u,-11.02],SW,.55,1.2,3.0));
for(const u of [10.2,12.6])cuts.push(opening([u,-7.89],SW,1.1,1.0,3.0,{arch:false}));
for(const v of [-3.5,3.5])cuts.push(opening([14.15,v],SE,1.1,1.0,3.0,{arch:false}));
solid=solid.subtract(union(cuts));
// Het traptorentje komt na de nissen van de toren, zodat zijn dak voor de onderkant van de galmgaten blijft staan; twee
// smalle vensters van 0,4 m aan de zuidwestkant.
solid=union([solid,stair.subtract(union([6,10].map(z=>opening([ST[0],ST[1]-SR*Math.cos(Math.PI/8)],SW,.4,z,z+1.2,{depth:.2}))))]);
// Het dak van het traptorentje laat in het onderste galmgat aan de zuidwestkant een splinter van een paar cm staan; weg.
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de toren, de aanbouw, het traptorentje, beide langsgevels, de platte uitbouw en het
// koor (AHN-DTM +105,73 voor de toren tot +106,26 achter het koor).
const gp=[[-20.7,TC[1]],[-20.6,-2.3],[-19.4,4.0],[-19.0,-4.6],[-17.3,-6.0],[-12,-6.6],[-4,-7.9],[5,-11.8],[15,-4],[15,4],[5,11.9],[-12,6.6]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Jozefkerk Doenrade',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0962100000208834'],description:'Neogotische eenbeukige kerk uit 1871-1873 (A.C. Bolsius) met steunberen en paarsgewijze lancetvensters onder een steil zadeldak, een smaller driezijdig gesloten koor met dakkapel, een vierkante toren met hoeksteunberen, portaal en vierzijdige naaldspits met wijzergeveltjes, een achtkant traptorentje, aanbouwen onder lessenaarsdaken en een platte uitbouw om het koor; oorsprong in de nok van het schip, X-as langs de nok van de toren naar het koor (zuidoost).',realWorld:{groundNapM:G,naveRidgeNapM:121.45,naveEaveNapM:+(G+NE).toFixed(2),naveRoofSlopeDeg:52.2,naveM:[18.2,10.4],choirRidgeNapM:119.4,choirEaveNapM:+(G+CE).toFixed(2),choirWidthM:2*CW,towerM:[4.95,4.95],towerCorniceNapM:127.0,spireTopNapM:139.4,stairTurretTopNapM:123.9,leanToNapM:[108.4,109.65],flatAnnexRoofNapM:109.8,built:'1871-1873'},sources:['https://nl.wikipedia.org/wiki/Sint-Jozefkerk_(Doenrade)','https://reliwiki.nl/index.php/Doenrade,_Kerkstraat_42_-_Jozef','https://commons.wikimedia.org/wiki/Category:Sint-Jozefkerk_(Doenrade)','https://www.wikidata.org/wiki/Q2588447','https://www.openstreetmap.org/way/271496356','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0962100000208834','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
