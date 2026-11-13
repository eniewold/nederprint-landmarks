import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Mauritiuskerk IJlst: zaalkerk uit 1830 (J. Ankringa) met driezijdige sluiting aan de westzijde, in 1868 uitgebreid
// met een dwarsarm aan de zuidzijde, en een ongelede toren half in de oostgevel met een ingesnoerde achtkante naaldspits.
// Stelsel: u oost langs de nok (RD 28,5°), v noord, u = 0 / v = 0 op het westeinde van de schipnok
// (RD 170866,94 / 557941,87, 3D BAG); z boven maaiveld NAP +0,9 m (AHN-DTM 0,7 west tot 1,1 bij de toren).
// Aan het eind verschoven naar het midden van het schip (u 10, v 0).
// groundSamplePoints liggen net buiten de west-, noord- en oostgevel en de dwarsarm (DTM 0,7..1,1), zodat het model
// niet zakt naar de lage tuin ten zuidwesten (NAP +0,3..0,5); de voet zakt 0,45 m in (groundOffsetMetres), omdat het
// PDOK-maaiveld binnen de muren hoger ligt dan op die punten.
const slug='mauritiuskerk-ijlst',B=-.3,NAP=.9,ANG=Math.atan2(8.22,15.14),U0=10;
const O=[+(170866.94+U0*Math.cos(ANG)).toFixed(3),+(557941.87+U0*Math.sin(ANG)).toFixed(3)],axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const roofed=(poly,planes,z=45)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op de goot E langs de muur p→q ligt (veelhoek linksom) en door het punt top gaat: z = a u + b v + c.
const hipPlane=(p,q,E,top)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l],d=(top[0]-p[0])*-n[0]+(top[1]-p[1])*-n[1],K=(top[2]-E)/d;
  return [-K*n[0],-K*n[1],E+K*(n[0]*p[0]+n[1]*p[1])]};
// Verschuif elke zijde van een convexe veelhoek (linksom) met d[i] naar buiten en snijd de nieuwe zijden.
const offset=(poly,d)=>{const m=poly.length,L=poly.map((p,i)=>{const q=poly[(i+1)%m],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t:[dx/l,dy/l]}});
  return poly.map((_,i)=>{const a=L[(i+m-1)%m],b=L[i],den=a.t[0]*b.t[1]-a.t[1]*b.t[0],s=((b.p[0]-a.p[0])*b.t[1]-(b.p[1]-a.p[1])*b.t[0])/den;return [a.p[0]+a.t[0]*s,a.p[1]+a.t[1]*s]})};
const ring=(poly,z)=>poly.map(([x,y])=>[x,y,z]);
// Gootlijst: kraag van 45° tot 0,3 m buiten de muren met d = 1, bovenkant 0,15 m boven de goot.
const cornice=(poly,d,E)=>{const lip=offset(poly,d.map(k=>.3*k));return hull([...ring(poly,E-.7),...ring(lip,E-.4),...ring(lip,E+.15),...ring(poly,E+.15)])};

// Schip: muren v -5,85 en 6,0 (BAG, de zuidgevel loopt 0,3 m scheef; gemiddeld), oostgevel u 20,8, driezijdige
// sluiting met de westzijde op u -3,9 tussen v -2,4 en 2,45. Nok NAP +16,7 (3D BAG 16,69, AHN-DSM 16,6..16,7),
// goot NAP +9,75 (DSM op 0,5 m binnen de muren 10,3), helling 1,17 (49,5°). De drie schilden van de sluiting
// gaan door het westeinde van de nok op u -0,2 (3D BAG) en zijn daardoor steiler (DSM: 2 m per m).
const VS=-5.85,VN=6,VC=(VS+VN)/2,UE=20.8,E=9.75-NAP,R=16.7-NAP,S=(R-E)/((VN-VS)/2);
const nave=[[-.55,VS],[UE,VS],[UE,VN],[-.55,VN],[-3.9,2.45],[-3.9,-2.4]];
const naveTop=[-.2,VC,R];
const body=roofed(nave,[[0,S,R-S*VC],[0,-S,R+S*VC],hipPlane(nave[3],nave[4],E,naveTop),hipPlane(nave[4],nave[5],E,naveTop),hipPlane(nave[5],nave[0],E,naveTop)]);

// Dwarsarm (1868) aan de zuidzijde: muren u 3,35 en 13,25 (BAG), driezijdige sluiting met de zuidzijde op v -14,38
// tussen u 6,15 en 10,45. Nok NAP +16,65 op het midden u 8,3 (3D BAG 16,63 op u 8,0), goot gelijk aan het schip,
// helling 1,4 (54°); de schilden van de sluiting gaan door het einde van de nok op v -11,47 (3D BAG, DSM 2,4 per m).
const TU0=3.35,TU1=13.25,TUC=(TU0+TU1)/2,TR=16.65-NAP,TS=(TR-E)/((TU1-TU0)/2);
const arm=[[TU0,0],[TU0,-11.6],[6.15,-14.38],[10.45,-14.38],[TU1,-11.6],[TU1,0]];
const armTop=[TUC,-11.47,TR];
const transept=roofed(arm,[[TS,0,TR-TS*TUC],[-TS,0,TR+TS*TUC],hipPlane(arm[1],arm[2],E,armTop),hipPlane(arm[2],arm[3],E,armTop),hipPlane(arm[3],arm[4],E,armTop)]);

// Gootlijsten langs het schip (niet langs de oostgevel) en de dwarsarm (niet langs de aansluiting op het schip).
const cornices=[cornice(nave,[1,0,1,1,1,1],E),cornice(arm,[1,1,1,1,1,0],E)];

// Lage aanbouw met plat dak tussen schip en dwarsarm aan de westzijde: u -0,45..3,35, v -11,2..-5,85 (BAG),
// dak NAP +3,65 (3D BAG en DSM 3,6..3,7). Lessenaar tegen de oostzijde van de dwarsarm: u 13,25..15,45,
// v -8,2..-5,85 (BAG), dak van NAP +4,3 tegen de arm naar +3,6 (3D BAG).
const annexW=prism(rect(-.45,-11.2,TU0+.1,VS+.1),B,3.65-NAP);
const annexE=roofed(rect(TU1-.1,-8.2,15.45,VS+.1),[[-.7/2.2,0,4.3-NAP+.7/2.2*TU1]]);

// Toren: 6,1 x 6,05 m (BAG oostzijde u 23,35, noord v 3,05, zuid v -3,0; westzijde uit het DSM op u 17,25), muren
// tot NAP +19,1 met een kraaglijst tot +19,3 (DSM rond de toren 19,5..20,8). Daarboven de ingesnoerde spits: een
// vierkante voet van 0,35 m buiten de muren die in 1,85 m (56°) insnoert tot een achtkant van 4,3 m over de vlakken,
// en een achtkante naald tot NAP +39,5 (AHN-DSM 38,4 op 0,5 m van de as; het kruis en de haan zijn weggelaten).
const XU=20.3,XV=.025,XH=3.05,XW=19.1-NAP,square=(h)=>rect(XU-h,XV-h,XU+h,XV+h);
const tower=prism(square(XH),B,XW);
const towerCornice=hull([...ring(square(XH),XW-.35),...ring(square(XH+.35),XW),...ring(square(XH+.35),XW+.2)]);
const SB=XW+.2,ST=SB+1.85,SA=2.15,TIP=39.5-NAP,oct=circle([XU,XV],SA/Math.cos(Math.PI/8),8,Math.PI/8);
const skirt=hull([...ring(square(XH+.35),SB),...ring(oct,ST)]);
const needle=hull([...ring(oct,ST),[XU,XV,TIP]]);
// Ingangsomlijsting (eclectisch) aan de oostzijde van de toren: 2,8 m breed, 0,3 m voor de gevel, 4,2 m hoog met een
// lage fronton.
const portal=hull([[XU+XH-.1,XV-1.4,B],[XU+XH+.3,XV-1.4,B],[XU+XH-.1,XV+1.4,B],[XU+XH+.3,XV+1.4,B],
  [XU+XH-.1,XV-1.4,3.7],[XU+XH+.3,XV-1.4,3.7],[XU+XH-.1,XV+1.4,3.7],[XU+XH+.3,XV+1.4,3.7],[XU+XH-.1,XV,4.3],[XU+XH+.3,XV,4.3]]);

let solid=union([body,transept,...cornices,annexW,annexE,tower,towerCornice,skirt,needle,portal]);

// Blinde nis met een spitse kop (51°): c is het midden op de gevel, n de uitwendige normaal, w de breedte,
// z0..z1 de hoogte en depth de diepte de muur in.
const niche=(c,n,w,z0,z1,depth=.35,pointed=true)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=pointed?[[-r,z0],[r,z0],[r,z1-1.25*r],[0,z1],[-r,z1-1.25*r]]:[[-r,z0],[r,z0],[r,z1],[-r,z1]];
  for(const dd of [-.3,depth])for(const [s,z] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const wallNormal=(p,q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);return [dy/l,-dx/l]};
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
const N=[0,1],Sd=[0,-1],W=[-1,0],Ea=[1,0],WZ0=2.4,WZ1=E-1.1,cuts=[];
// Spitsboogvensters (2,0 m breed) in het schip: vier in de noordgevel, één in elk vlak van de westsluiting, één
// in de zuidgevel tussen dwarsarm en toren (boven het buurpand) en één aan weerszijden van de toren in de oostgevel.
for(const u of [2,6.6,11.2,15.8])cuts.push(niche([u,VN],N,2,WZ0,WZ1));
for(const k of [3,4,5])cuts.push(niche(mid(nave[k],nave[(k+1)%6]),wallNormal(nave[k],nave[(k+1)%6]),k===4?2:1.8,WZ0,WZ1));
for(const v of [-4.45,4.5])cuts.push(niche([UE,v],Ea,1.9,WZ0,WZ1));
cuts.push(niche([18.2,VS],Sd,1.9,3.4,WZ1));
// Dwarsarm: vensters in de drie vlakken van de sluiting en één boven het platte dak in de westgevel; de oostgevel
// gaat schuil achter het buurpand (BAG 0683100000124761).
for(const k of [1,2,3])cuts.push(niche(mid(arm[k],arm[k+1]),wallNormal(arm[k],arm[k+1]),k===2?2:1.8,WZ0,WZ1));
cuts.push(niche([TU0,-8.5],W,1.8,4,WZ1));
// Toren: deur in de omlijsting, rondboogvenster erboven (als spitse nis), twee galmgaten op elke zijde.
cuts.push(niche([XU+XH+.3,XV],Ea,1.7,0,3.1,.4,false),niche([XU+XH,XV],Ea,1.2,5.6,8.4));
for(const [c,n,t] of [[[XU+XH,XV],Ea,[0,1]],[[XU-XH,XV],W,[0,1]],[[XU,XV+XH],N,[1,0]],[[XU,XV-XH],Sd,[1,0]]])
  for(const s of [-.95,.95])cuts.push(niche([c[0]+t[0]*s,c[1]+t[1]*s],n,1,14.9,17.3,.4));
solid=solid.subtract(union(cuts)).translate([-U0,0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Mauritiuskerk IJlst',origin:O,xAxis:axis,groundOffsetMetres:-.45,groundSamplePoints:[[-14.7,0],[-10,6.8],[-2,6.8],[6,6.8],[14.2,-4.5],[14.2,4.5],[-1.7,-15.1]],replacesBuildings:['NL.IMBAG.Pand.0683100000288425'],description:'Zaalkerk uit 1830 met driezijdige westsluiting, dwarsarm met driezijdige sluiting (1868) aan de zuidzijde en toren met ingesnoerde achtkante naaldspits in de oostgevel; oorsprong midden in het schip, X-as oost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:9.75,naveRidgeNapM:16.7,transeptRidgeNapM:16.65,towerCorniceNapM:19.65,spireTipNapM:39.5,lengthM:+(XU+XH+3.9).toFixed(2),naveWidthM:+(VN-VS).toFixed(2),towerM:[2*XH,2*XH]},sources:['https://nl.wikipedia.org/wiki/Mauritiuskerk_(IJlst)','https://www.reliwiki.nl/index.php/IJlst,_Eegracht_48_-_Mauritiuskerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/39860','https://commons.wikimedia.org/w/index.php?search=Mauritiuskerk+IJlst&title=Special:MediaSearch&type=image','https://www.openstreetmap.org/way/293049629','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0683100000288425','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
