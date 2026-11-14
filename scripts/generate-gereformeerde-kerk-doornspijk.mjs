import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Gereformeerde Kerk Doornspijk (Zuiderzeestraatweg 84, gemeente Elburg), 1923, architect H. Onvlee; gemeentelijk monument,
// "karakteristiek voorbeeld van gereformeerde kerkbouw uit het interbellum onder invloed van Tj. Kuipers" (Reliwiki).
// Kruiskerk: een schip en een even hoog dwarsschip onder zadeldaken van 54 graden met topgevels, de hoofdingang met
// rondboogdeur en een trapsgewijze groep van zeven lancetvensters in de zuidoostgevel, een vierkante toren met
// galmgaten, wijzerplaten en een vierzijdige leien spits tegen de oosthoek, lage portalen in de hoeken tussen schip en
// dwarsschip, en achter de kerk lagere bijgebouwen: een aanbouw met schilddak tegen de noordwestgevel, een zaal met
// tentdak en een plat afgedekte strook langs de noordoostkant (Reliwiki-foto's 1985-2011, PDOK-luchtfoto, AHN, 3D BAG,
// BAG). Eén BAG-pand (0230100000000496) voor kerk, toren en bijgebouwen.
// Gebouwstelsel: u langs de nok van het schip naar de ingangsgevel (-42,25 graden in RD, zuidoost; BAG-gevels -42,1 tot
// -42,5 graden, nok in de 3D BAG -42,23), v 90 graden linksom (noordoost); (u, v) = (0, 0) op de kruising van de nokken,
// RD 184268,5 / 492362,9, ook de oorsprong van het model. Alle hoogtes in NAP; het maaiveld ligt voor en naast de kerk op
// NAP +3,4 tot 3,7 en achter de bijgebouwen op +3,0 tot 3,2 (AHN dtm_05m); het model staat op NAP +3,45.
const slug='gereformeerde-kerk-doornspijk',deg=-42.25,rad=deg*Math.PI/180,G0=3.45,B=G0-.3;
const C0=[184268.5,492362.9],ax=[Math.cos(rad),Math.sin(rad)];
const O=[C0[0],C0[1]],axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];

// Schip en dwarsschip: nok op NAP +17,70 (3D BAG 17,65-17,75; AHN 17,4-17,6 op 0,5 m), helling 1,36 (53,7 graden; 3D BAG
// 53,6-53,9 op alle acht vlakken), goten op NAP +10,38 aan de gevels (AHN 10,4-11,0 net binnen de muur). Schip (BAG):
// v = -5,38 tot 5,38, van de noordwestgevel op u = -8,2 (AHN) tot de ingangsgevel op u = 16,37; dwarsschip u = -5,5 tot 5,5,
// van de zuidwestgevel op v = -9,78 tot de noordoostgevel op v = 10,02 (nokeinden in de 3D BAG -9,79 en 10,01).
const RZ=17.7,K=1.36,NW=-8.2,NE=16.37,NV=5.38,TU=5.5,TS=-9.78,TN=10.02,EAVE=+(RZ-K*NV).toFixed(2);
// Bouwdeel met zadeldak: muren tot onder de goot, daarboven langs beide gootzijden een kraag die onder 50 graden 0,25 m
// uitkraagt (witte gootlijst op de foto's); de dakvlakken lopen over de kraag door. Langs de topgevels geen overstek: de
// gevels steken als borstwering 0,3 m boven het dak uit (ezelsrug op de foto's).
const arm=(alongU,a0,a1,h)=>{const r=alongU?(c,d)=>rect(a0,c,a1,d):(c,d)=>rect(c,a0,d,a1),zE=RZ-K*h;
  const planes=alongU?[[0,K,RZ],[0,-K,RZ]]:[[K,0,RZ],[-K,0,RZ]];
  return trim(union([prism(r(-h,h),B,RZ+1),hull([...at(r(-h,h),zE-.85),...at(r(-h-.25,h+.25),zE-.55),...at(r(-h-.25,h+.25),RZ+1)])]),planes)};
const nave=arm(true,NW,NE,NV),transept=arm(false,TS,TN,TU);
const parapet=(poly,alongU)=>trim(prism(poly,B,RZ+2),(alongU?[[0,K,RZ+.3],[0,-K,RZ+.3]]:[[K,0,RZ+.3],[-K,0,RZ+.3]]));
const parapets=union([parapet(rect(NE-.45,-NV-.25,NE,NV+.25),true),parapet(rect(NW,-NV-.25,NW+.45,NV+.25),true),
  parapet(rect(-TU-.25,TS,TU+.25,TS+.45),false),parapet(rect(-TU-.25,TN-.45,TU+.25,TN),false)]);
// Lisenen op de zijmuren van het schip tussen de traveeën (foto's vanuit het zuiden en zuidwesten): 0,6 m breed, 0,3 m
// diep, met een schuine kap onder de gootlijst; de noordoostkant gespiegeld aangenomen.
const lisene=(u,v,n)=>{const p=[];for(const s of [-.3,.3])for(const [o,z] of [[-.2,B],[.3,B],[.3,EAVE-1.3],[-.2,EAVE-.8]])p.push([u+s,v+n*o,z]);return hull(p)};
const lisenen=union([10.7,13.5].flatMap(u=>[lisene(u,-NV,-1),lisene(u,NV,1)]));

// Toren tegen de oosthoek (BAG u = 13,67 tot 17,05, v = 5,15 tot 8,54; 0,68 m voor de ingangsgevel): schacht tot de
// kroonlijst op NAP +22,6, een kraag van 0,25 m onder 50 graden tot de voet van de spits op NAP +23,0 (AHN 22,8-23,1
// rondom), dan een vierzijdige leien spits met iets uitgezwenkte voet (foto's) tot NAP +30,2 (AHN 29,7 op 0,5 m; de dunne
// top valt tussen de rastercellen, geschat).
const T0=[13.67,5.15],T1=[17.05,8.54],TC=[(T0[0]+T1[0])/2,(T0[1]+T1[1])/2],TH=(T1[0]-T0[0])/2,TCOR=22.6,TSET=23.0,TBRK=23.7,TTOP=30.2;
const sq=(h,z)=>at(rect(TC[0]-h,TC[1]-h,TC[0]+h,TC[1]+h),z);
const tower=union([prism(rect(T0[0],T0[1],T1[0],T1[1]),B,TCOR),hull([...sq(TH,TCOR-.3),...sq(TH+.25,TCOR),...sq(TH+.25,TSET)]),
  hull([...sq(TH+.25,TSET-.01),...sq(TH-.05,TBRK)]),hull([...sq(TH-.05,TBRK-.01),[TC[0],TC[1],TTOP]])]);

// Portalen in de hoeken tussen schip en dwarsschip met een schuin afgeschuinde voorgevel (BAG) en plat dak: zuidwest
// NAP +7,15 (3D BAG 7,06-7,19), noordoost NAP +7,0 (AHN 7,0).
const porchSW=prism([[TU-.1,-NV+.1],[TU-.1,-7.17],[7.43,-5.79],[7.94,-5.78],[7.94,-NV+.1]],B,7.15);
const porchNE=prism([[TU-.1,NV-.1],[TU-.1,7.5],[8.14,5.88],[8.14,NV-.1]],B,7.0);

// Aanbouw tegen de noordwestgevel (BAG u = -14,15 tot -8,2, v = -7,04 tot 7,0): schilddak van 27,5 graden (3D BAG
// 26,4-27,3) met de top op NAP +11,48 tegen de gevel van het schip en goten op NAP +8,4 (3D BAG 8,34-8,62, AHN 8,3-8,5).
const AU=-14.15,AS=-7.04,AN=7.0,AZ=11.48,AK=.52;
const annexA=trim(prism(rect(AU,AS,NW+.3,AN),B,AZ+1),[[0,AK,AZ+AK*1.1],[0,-AK,AZ+AK*1.1],[AK,0,AZ+AK*7.9]]);
// Zaal met tentdak (BAG u = -27,27 tot -18,11, v = -0,49 tot 8,64): goten op NAP +6,7 (3D BAG 6,57-6,98), top NAP +11,0
// (3D BAG 11,01) in het midden.
const BU0=-27.27,BU1=-18.11,BV0=-.49,BV1=8.64,BE=6.7,BT=11.0,bc=[(BU0+BU1)/2,(BV0+BV1)/2];
const annexB=union([prism(rect(BU0,BV0,BU1,BV1),B,BE),hull([...at(rect(BU0,BV0,BU1,BV1),BE-.01),[bc[0],bc[1],BT]])]);
// Plat afgedekte strook langs de noordoostkant en de binnenhoek naast de zaal (3D BAG en AHN 6,1-6,2), plus het lage
// dakje in de hoek tussen aanbouw en dwarsschip (3D BAG 6,2-6,8).
const flat=union([prism(rect(-26.99,7.0,-5.4,11.49),B,6.15),prism(rect(-18.11,4.69,AU+.1,8.0),B,6.15),prism(rect(NW,NV-.1,-TU+.1,7.4),B,6.6)]);

// Vensters, galmgaten en deuren als blinde nissen; het profiel (s, z) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let i=0;i<=8;i++){const t=i*Math.PI/8;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const box=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const niche=([u,v],n,prof,depth=.35)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[.1,.1],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
const cuts=[];
// Trapsgewijze groep van zeven lancetten: midden op (u, v), steek p, breedte w, onderkant z0, toppen van buiten (zo) naar
// het midden (zc).
const lancets=([u,v],n,p,w,z0,zo,zc)=>{const t=[-n[1],n[0]];for(let i=-3;i<=3;i++){const z1=zc-(zc-zo)*Math.abs(i)/3;cuts.push(niche([u+t[0]*i*p,v+t[1]*i*p],n,pointed(w,z0,z1)))}};
// Ingangsgevel (u = 16,37; foto's vanuit het zuiden): rondboogdeur van 1,9 m in het midden met een diepere omlijsting,
// links en rechts een drietal kleine rondboogvensters, daarboven zeven lancetten (5 m breed, NAP +9,65 tot 11,25-13,15)
// en een klein venster in de top.
cuts.push(niche([NE,0],E,round(2.6,G0-1,G0+4.6),.25),niche([NE,0],E,round(1.9,G0-1,G0+4.0),.5));
for(const v of [-3.3,3.3])for(const s of [-.55,0,.55])cuts.push(niche([NE,v+s],E,round(.4,G0+1.9,G0+3.3)));
lancets([NE,0],E,.72,.5,G0+6.2,G0+7.8,G0+9.7);cuts.push(niche([NE,0],E,round(.5,15.4,16.4)));
// Dwarsschipgevels (v = -9,78 en 10,02): zeven lancetten van 6,2 m breed (NAP +6,45 tot 9,75-11,95) en een klein venster in
// de top; de noordoostgevel is niet gefotografeerd en gelijk aan de zuidwestgevel aangenomen.
lancets([0,TS],S,.88,.62,G0+3.0,G0+6.3,G0+8.5);lancets([0,TN],N,.88,.62,G0+3.0,G0+6.3,G0+8.5);
cuts.push(niche([0,TS],S,round(.5,13.6,14.6)),niche([0,TN],N,round(.5,13.6,14.6)));
// Zijmuren van het schip: een paar spitsboogvensters in de eerste twee traveeën vanaf het dwarsschip, de travee bij de
// ingangsgevel blind (foto's vanuit het zuiden); noordoost gespiegeld.
for(const u of [9.3,12.1])for(const s of [-.4,.4]){cuts.push(niche([u+s,-NV],S,pointed(.55,G0+2.3,G0+5.3)),niche([u+s,NV],N,pointed(.55,G0+2.3,G0+5.3)))}
// Portalen: deur in de schuine voorgevel.
cuts.push(niche([6.42,-6.48],[1.38,-2.03],box(1.2,G0-1,G0+2.4),.3),niche([6.87,6.69],[1.62,2.54],box(1.2,G0-1,G0+2.3),.3));
// Toren: deur in de zuidoostgevel, een venstertweetal halverwege, per zijde drie galmgaten (NAP +14,8 tot 18,1) en een
// vierkante wijzerplaat onder de kroonlijst (foto's); de zuidwestzijde pas boven het dak van het schip.
cuts.push(niche([T1[0],TC[1]],E,round(1.1,G0-1,G0+3.6),.4));
for(const s of [-.3,.3])cuts.push(niche([T1[0],TC[1]+s],E,pointed(.45,10.5,12.2)),niche([TC[0]+s,T1[1]],N,pointed(.45,10.5,12.2)));
for(const [p,n] of [[[T1[0],TC[1]],E],[[T0[0],TC[1]],W],[[TC[0],T1[1]],N],[[TC[0],T0[1]],S]]){const t=[-n[1],n[0]];
  for(const s of [-.65,0,.65])cuts.push(niche([p[0]+t[0]*s,p[1]+t[1]*s],n,pointed(.45,14.8,18.1),.4));
  cuts.push(niche(p,n,box(1.1,20.2,21.3),.3))}
// Aanbouw: deur en venster in de zuidwestgevel (foto vanuit het westen).
cuts.push(niche([-9.2,AS],S,box(1.2,G0-1,G0+2.4),.3),niche([-12,AS],S,box(1.6,G0+1.0,G0+3.0),.3));

const solid=union([nave,transept,parapets,lisenen,tower,porchSW,porchNE,annexA,annexB,flat]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,9 m buiten de gevels (modelcoördinaten = gebouwstelsel): voor de ingangsgevel en de toren, langs
// beide zijmuren van het schip, voor beide dwarsschipgevels en achter de aanbouw.
const gp=[[17.2,-3],[17.2,2.5],[17.9,6.8],[12,-6.2],[9,-6.2],[-3,-10.6],[3,-10.6],[-3,10.8],[3,10.8],[11,6.6],[15.4,9.3],[-15,1]];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Gereformeerde Kerk Doornspijk',origin:O,xAxis:axis,groundOffsetMetres:-.45,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0230100000000496'],
  description:'Gereformeerde kerk van Doornspijk (1923, H. Onvlee): kruiskerk met even hoog schip en dwarsschip onder zadeldaken van 54 graden met topgevels en lancetgroepen, ingangsgevel met rondboogdeur, vierkante toren met galmgaten, wijzerplaten en vierzijdige spits tegen de oosthoek, hoekportalen en lagere bijgebouwen met schild-, tent- en plat dak achter de kerk; X langs de nok van het schip naar de ingangsgevel (zuidoost), Y naar het noordoosten, oorsprong op de kruising van de nokken op het maaiveld (NAP +3,45).',
  realWorld:{groundNapM:G0,ridgeNapM:RZ,eavesNapM:EAVE,roofPitchDeg:53.7,towerCorniceNapM:TCOR,spireSetNapM:TSET,spireTopNapM:TTOP,towerM:[3.38,3.39],naveM:[+(NE-NW).toFixed(2),2*NV],transeptM:[2*TU,+(TN-TS).toFixed(2)],annexHipTopNapM:AZ,hallTopNapM:BT,flatRoofNapM:6.15,built:1923,architect:'H. Onvlee'},
  sources:['https://reliwiki.nl/index.php/Doornspijk,_Zuiderzeestraatweg_84_-_Gereformeerde_Kerk','https://www.openstreetmap.org/way/282498822','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0230100000000496','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
