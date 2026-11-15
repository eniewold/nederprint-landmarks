import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Onze-Lieve-Vrouw Hulp der Christenenkerk, Nieuwenhagen (Landgraaf, Heigank 1): neoromaanse kruisbasiliek van J.H.H. van
// Groenendael, gebouwd 1916-1917 (de BAG noemt 1896), rijksmonument 521659. Middenschip, koor en kruisarmen even hoog onder
// leien zadeldaken; lagere zijbeuken; halfronde absis met kegeldak; vierkante klokkentoren van vijf bouwlagen met tentdak
// rechts van de westgevel, met de halfronde Mariakapel tegen zijn zuidzijde; links een kleine klokkentoren met tentdak;
// portalen voor beide kruisarmen en de linkerzijbeuk; een halfronde kapel aan de oostkant van de zuidelijke koorzijbeuk; een
// sacristie met schilddak tegen de noordkant van het koor en de lage dagkapel van 1966 met plat dak daarachter.
// Stelsel: u langs de nok van schip en koor (azimut 62°, van de westgevel naar de absis), v haaks erop naar het noordnoordwesten;
// (u, v) = (0, 0) ligt op RD 201060 / 324144. Het model zet (0, 0) op de viering (u 2,05, v -2,25).
// z boven NAP +148,7 (AHN-DTM langs de zuidkant; de noordkant ligt op +149,6).
const slug='onze-lieve-vrouw-hulp-der-christenenkerk-landgraaf',B=-.3,G=148.7;
const ANG=28*Math.PI/180,A=[Math.cos(ANG),Math.sin(ANG)],N_=[-A[1],A[0]],R0=[201060,324144],UC=2.05,VC=-2.25;
const O=[+(R0[0]+UC*A[0]+VC*N_[0]).toFixed(2),+(R0[1]+UC*A[1]+VC*N_[1]).toFixed(2)];
const axis=[+A[0].toFixed(6),+A[1].toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const P=(u,v)=>[u-UC,v-VC];
const poly=pts=>pts.map(([u,v])=>P(u,v));
// Dakvlak z <= a u + b v + c in het (u, v)-stelsel.
const roofed=(pl,planes,z=45,z0=B)=>{let s=prism(poly(pl),z0,z);for(const [a,b,c0] of planes){const c=c0+a*UC+b*VC,n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const gableV=(R,k,vr)=>[[0,-k,R+k*vr],[0,k,R-k*vr]];   // nok langs u op v = vr
const gableU=(R,k,ur)=>[[-k,0,R+k*ur],[k,0,R-k*ur]];   // nok langs v op u = ur
const ring=(c,r,n=24,ph=0)=>Array.from({length:n},(_,i)=>[c[0]+r*Math.cos(ph+2*Math.PI*i/n),c[1]+r*Math.sin(ph+2*Math.PI*i/n)]);
// Ronde uitbouw met kegeldak: muur tot de goot, kegel tot de top boven het middelpunt.
const roundel=(c,r,eave,top,n=24)=>union([prism(poly(ring(c,r,n,Math.PI/n)),B,eave),hull([...poly(ring(c,r,n,Math.PI/n)).map(([x,y])=>[x,y,eave-.01]),[...P(...c),top]])]);
// Tentdak: piramide op een rechthoek.
const tent=(u0,v0,u1,v1,eave,top)=>hull([...poly(rect(u0,v0,u1,v1)).map(([x,y])=>[x,y,eave-.01]),[...P((u0+u1)/2,(v0+v1)/2),top]]);

// ---------- Hoofdvolumes (3D BAG LoD2.2 en AHN-DSM) ----------
// Schip en koor: v -8,4 .. 3,9 (goten NAP +162,85, 3D BAG 162,4-162,9), nok op v -2,25 op NAP +168,15 (AHN-DSM 168,1-168,2),
// helling 40,8° (3D BAG 40,0-40,6°); van de westgevel (u -21,4) tot de koorsluiting (u 17,65). Kruisarmen even hoog en breed:
// u -4,15 .. 8,25, nok op u 2,05, van de zuidgevel (v -16,0) tot de noordgevel (v 11,1).
const RIDGE=nap(168.15),K=.862;
const nave=roofed(rect(-21.4,-8.4,17.65,3.9),gableV(RIDGE,K,-2.25));
const transept=roofed(rect(-4.15,-16.0,8.25,11.1),gableU(RIDGE,K,2.05));
// Zijbeuken: lessenaarsdak van de goot (NAP +156,8) op tot NAP +159,5, daarboven een plat stuk tot de lichtbeukmuur (3D BAG
// 159,4-159,6, AHN-DSM). Zuid: u -16,0 .. -4,15, v -15,1 .. -8,4; noord: u -15,9 .. -4,15 tot v 9,8, met een schild naar het
// westen (3D BAG 33°) en een strook tot de kleine toren; koorzijbeuk zuid: u 8,25 .. 13,9, v -15,0 .. -8,4.
const AT=nap(159.5),AE=nap(156.8);
const aisleS=roofed(rect(-16.0,-15.1,-4.15,-8.4),[[0,0,AT],[0,.71,AE+.71*15.1]]);
const aisleN=roofed([[-19.5,3.9],[-4.15,3.9],[-4.15,9.8],[-15.9,9.8],[-15.9,5.0],[-19.5,5.0]],[[0,0,AT],[0,-.82,AE+.82*9.8],[.64,0,AT+.05+.64*12.1]]);
const choirAisle=roofed(rect(8.25,-15.0,13.9,-8.4),[[0,0,AT],[0,.71,AE+.71*15.0]]);

// ---------- Torens ----------
// Klokkentoren: BAG u -22,15 .. -16,0, v -14,6 .. -8,3; muren tot NAP +180,5 (3D BAG-goot 180,5, AHN-DSM 180,7-181,2), tentdak
// tot NAP +187,4 (3D BAG; het AHN-DSM ziet het kruis tot 190,0).
const TE=nap(180.5),TT=nap(187.4);
const tower=prism(poly(rect(-22.15,-14.6,-16.0,-8.3)),B,TE);
const towerRoof=tent(-22.15,-14.6,-16.0,-8.3,TE,TT);
// Kleine klokkentoren links van de westgevel: BAG u -22,3 .. -19,45, v 2,3 .. 5,0; tentdak tot NAP +170,1 (AHN-DSM 170,0),
// goot NAP +166,6 (3D BAG-helling 68°).
const ST=nap(170.1),SE=nap(166.6);
const small=prism(poly(rect(-22.3,2.3,-19.45,5.0)),B,SE);
const smallRoof=tent(-22.3,2.3,-19.45,5.0,SE,ST);

// ---------- Ronde uitbouwen ----------
// Absis: middelpunt (17,2, -2,65), straal 4,93 (BAG-boog), goot NAP +159,5, kegel tot NAP +163,6 (3D BAG 163,3 tegen de gevel).
const apse=roundel([17.2,-2.65],4.93,nap(159.5),nap(163.6),32);
// Mariakapel tegen de zuidkant van de toren: middelpunt (-18,15, -14,3), straal 2,6, goot NAP +154,0, kegel tot +156,7.
const maria=roundel([-18.15,-14.3],2.6,nap(154.0),nap(156.7),20);
// Kapel aan de oostkant van de zuidelijke koorzijbeuk: middelpunt (14,0, -11,6), straal 2,8, goot +154,1, kegel tot +157,5.
const chapel=roundel([14.0,-11.6],2.8,nap(154.1),nap(157.5),20);

// ---------- Portalen, sacristie en dagkapel ----------
// Zuidportaal over de hele breedte van de zuidelijke kruisarm: lessenaarsdak van NAP +153,3 tot +155,6; het middendeel
// (u 0,4 .. 3,7) springt iets voor en heeft een eigen zadeldak met de nok op u 2,05 op NAP +156,2.
const porchS=roofed(rect(-2.95,-18.2,8.3,-15.9),[[0,1.05,nap(153.3)+1.05*18.2]]);
const porchSMid=roofed(rect(.4,-18.45,3.7,-15.9),gableU(nap(156.2),.85,2.05));
// Noordelijke uitbouw voor de noordelijke kruisarm: lessenaarsdak van NAP +156,0 tot +154,2 (3D BAG).
const porchN=roofed(rect(-3.6,11.0,8.05,12.9),[[0,-1.0,nap(154.2)+12.9]]);
// Portaal van de linkerzijbeuk: u -19,5 .. -15,9, v 5,0 .. 8,3, zadeldak met de nok langs u op NAP +155,9.
const porchNW=roofed(rect(-19.5,5.0,-15.9,8.3),gableV(nap(155.9),.85,6.65));
// Sacristie: twee bouwlagen onder een schilddak (u 15,0 .. 21,75, v 2,73 .. 13,4; goot NAP +156,2, helling 0,92, nok +159,3)
// met de verbinding naar de noordelijke kruisarm (plat op NAP +159,65, lessenaar tot +157,0 op v 10,4).
const SG=nap(156.2);
const sacristy=roofed(rect(15.0,2.73,21.75,13.4),[[.92,0,SG-.92*15.0],[-.92,0,SG+.92*21.75],[0,.92,SG-.92*2.73],[0,-.92,SG+.92*13.4]]);
const sacLink=roofed(rect(8.25,3.9,15.05,10.4),[[0,0,nap(159.65)],[0,-.62,nap(157.0)+.62*10.4]]);
// Dagkapel (1966, niet beschermd) met plat dak op NAP +152,7 (3D BAG).
const dayChapel=prism(poly([[2.95,12.9],[8.05,12.9],[8.05,10.4],[15.0,10.4],[15.0,13.4],[21.4,13.4],[21.4,16.0],[3.3,18.8]]),B,nap(152.7));
// Hoekpijlers van de kruisarmgevels: bakstenen kolommen met hardstenen afdeksteen boven de goot (foto's).
const pier=(u,v)=>union([prism(poly(rect(u-.5,v-.5,u+.5,v+.5)),B,nap(164.4)),hull([...poly(rect(u-.5,v-.5,u+.5,v+.5)).map(([x,y])=>[x,y,nap(164.39)]),[...P(u,v),nap(165.0)]])]);
const piers=[[-3.95,-15.8],[8.05,-15.8],[-3.95,10.9],[8.05,10.9]].map(([u,v])=>pier(u,v));

let solid=union([nave,transept,aisleS,aisleN,choirAisle,tower,towerRoof,small,smallRoof,apse,maria,chapel,porchS,porchSMid,porchN,porchNW,sacristy,sacLink,dayChapel,...piers]);

// ---------- Nissen (vensters, galmgaten, portaal) ----------
// Blinde nis in een muur: c (u, v) op het muurvlak, n de uitwendige normaal; vorm als lijst (s, z) in het muurvlak.
const cutShape=(c,n,shape,depth=.35)=>{const t=[-n[1],n[0]],pts=[];for(const [s,z] of shape)for(const d of [-.15,depth])pts.push([...P(c[0]+t[0]*s-n[0]*d,c[1]+t[1]*s-n[1]*d),z]);return hull(pts)};
// Rondboogvenster: rechte stijlen met een spitse (45°) bovenkant, zodat het plafond zonder steun print.
const arch=(c,n,w,z0,z1,depth)=>{const r=w/2;return cutShape(c,n,[[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]],depth)};
// Rond venster met een spitse top onder 45°.
const rose=(c,n,d,zc,depth)=>{const r=d/2,sh=[];for(let k=0;k<=12;k++){const a=Math.PI*3/4+k*Math.PI*1.5/12;sh.push([r*Math.cos(a),zc+r*Math.sin(a)])}sh.push([0,zc+r*Math.SQRT2]);return cutShape(c,n,sh,depth)};
const on=(c,n,s)=>[c[0]-n[1]*s,c[1]+n[0]*s];   // punt op afstand s langs de muur
const W=[-1,0],E=[1,0],S=[0,-1],Nn=[0,1];
const cuts=[];
// Westgevel van het schip: drie ronde vensters met vierpas, drie hoge rondboogvensters en het rozet in de topgevel.
for(const s of [-2.9,0,2.9]){cuts.push(rose(on([-21.4,-2.25],W,s),W,1.3,3.4),arch(on([-21.4,-2.25],W,s),W,1.1,6.0,10.6))}
cuts.push(rose([-21.4,-2.25],W,2.6,15.3));
// Klokkentoren: hoofdingang in de westgevel; per gevel drie smalle vensters (derde bouwlaag), een rond uurwerk (vierde) en
// drie hoge galmgaten (vijfde); in de westgevel ook het venster van de tweede bouwlaag.
const TC=[-19.075,-11.45];
cuts.push(arch([-22.15,TC[1]],W,2.4,0,4.9,.5),arch([-22.15,TC[1]],W,.8,9.0,11.8));
for(const [c,n] of [[[-22.15,TC[1]],W],[[TC[0],-14.6],S],[[-16.0,TC[1]],E],[[TC[0],-8.3],Nn]]){
  for(const s of [-1.0,0,1.0])cuts.push(arch(on(c,n,s),n,.65,15.6,17.9,.3));
  cuts.push(rose(c,n,1.7,22.4,.3));
  for(const s of [-1.15,0,1.15])cuts.push(arch(on(c,n,s),n,.75,25.6,30.4,.4));
}
// Kleine klokkentoren: venster in de tweede bouwlaag (west en noord) en dubbele galmgaten (als één nis) in elke gevel.
const SC=[-20.875,3.65];
for(const [c,n] of [[[-22.3,SC[1]],W],[[SC[0],5.0],Nn]])cuts.push(arch(c,n,.7,9.2,11.4,.3));
for(const [c,n] of [[[-22.3,SC[1]],W],[[SC[0],5.0],Nn],[[-19.45,SC[1]],E]])cuts.push(arch(c,n,1.0,14.6,17.0,.3));
// Zijbeuken: per travee drie gekoppelde rondboogvensters; lichtbeuken: een rozetvenster per travee.
for(const u of [-12.8,-8.0]){
  for(const s of [-.95,0,.95]){cuts.push(arch([u+s,-15.1],S,.6,2.0,5.6,.3),arch([u+s,9.8],Nn,.6,2.0,5.6,.3))}
  cuts.push(rose([u,-8.4],S,1.6,12.2,.3),rose([u,3.9],Nn,1.6,12.2,.3));
}
for(const s of [-.95,0,.95])cuts.push(arch([11.0+s,-15.0],S,.6,2.0,5.6,.3));
for(const u of [10.3,13.6])cuts.push(rose([u,-8.4],S,1.6,12.2,.3));
// Kruisarmgevels: groot rozetvenster en drie gekoppelde vensters in de topgevel.
for(const [v,n] of [[-16.0,S],[11.1,Nn]]){
  cuts.push(rose([2.05,v],n,3.4,10.0,.4));
  for(const [s,z1] of [[-1.0,16.7],[0,17.3],[1.0,16.7]])cuts.push(arch(on([2.05,v],n,s),n,.65,14.1,z1,.35));
}
// Zuidportaal: tweede hoofdingang in het middendeel.
cuts.push(arch([2.05,-18.45],S,1.7,0,3.6,.4));
// Portaal van de linkerzijbeuk: deur in de westgevel.
cuts.push(arch([-19.5,6.65],W,1.3,0,3.0,.35));
// Absis: vijf rondboogvensters; Mariakapel en de oostelijke kapel: drie vensters.
const radial=(c,r,deg,w,z0,z1)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)];return arch([c[0]+n[0]*r,c[1]+n[1]*r],n,w,z0,z1,.35)};
for(const d of [-60,-30,0,30,60])cuts.push(radial([17.2,-2.65],4.93,d,.9,5.0,8.6));
for(const d of [-140,-90,-40])cuts.push(radial([-18.15,-14.3],2.6,d,.7,1.6,3.9));
for(const d of [-50,0,50])cuts.push(radial([14.0,-11.6],2.8,d,.7,1.8,4.4));
// Sacristie (oostgevel): onder twee kruiskozijnen, boven twee keer drie gekoppelde rondboogvensters.
for(const v of [5.8,10.3]){cuts.push(arch([21.75,v],E,1.2,1.0,3.0,.3));for(const s of [-.85,0,.85])cuts.push(arch(on([21.75,v],E,s),E,.55,4.2,6.4,.3))}
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,8 m buiten de toren, de westgevel, de kleine toren, de Mariakapel, de zuidgevels, de absis, de sacristie,
// de dagkapel, de noordelijke zijbeuk en het portaal (AHN-DTM +148,7 langs de zuidkant tot +149,6 aan de noordkant).
const gp=[[-23.0,-11.45],[-22.2,-3.0],[-23.1,3.65],[-18.15,-17.7],[-10.0,-15.9],[2.05,-19.25],[11.0,-15.8],[22.8,-2.65],[22.55,8.0],[12.5,18.3],[-10.0,10.6],[-17.7,9.1]].map(([u,v])=>P(u,v).map(x=>+x.toFixed(2)));
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Onze-Lieve-Vrouw Hulp der Christenenkerk Landgraaf',origin:O,xAxis:axis,groundOffsetMetres:-.15,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0882100000018366'],description:'Neoromaanse kruisbasiliek in Nieuwenhagen (J.H.H. van Groenendael, 1916-1917): schip, koor en kruisarmen even hoog onder zadeldaken, lagere zijbeuken met lessenaarsdaken, halfronde absis, vierkante klokkentoren met tentdak en halfronde Mariakapel, kleine klokkentoren, portalen, oostelijke kapel, sacristie met schilddak en de lage dagkapel; oorsprong op de viering, X-as langs de nok van schip en koor naar de absis (oost), de westgevel wijst naar -X.',realWorld:{groundNapM:G,ridgeNapM:168.15,eaveNapM:162.85,aisleNapM:[156.8,159.5],towerEaveNapM:180.5,towerPeakNapM:187.4,smallTowerPeakNapM:170.1,apseNapM:[159.5,163.6],lengthM:43.4,transeptM:[12.4,27.1],built:'1916-1917 (architect J.H.H. van Groenendael), rijksmonument 521659'},sources:['https://www.reliwiki.nl/index.php/Landgraaf,_Heigank_1_-_O.L._Vrouw_Hulp_der_Christenen','https://monumentenregister.cultureelerfgoed.nl/monumenten/521659','https://commons.wikimedia.org/wiki/Category:Onze-Lieve-Vrouw_Hulp_der_Christenenkerk_(Nieuwenhagen)','https://www.openstreetmap.org/way/284539127','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0882100000018366','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
