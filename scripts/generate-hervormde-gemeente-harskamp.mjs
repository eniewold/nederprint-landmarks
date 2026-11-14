import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde kerk 'Rehoboth' van de Hervormde gemeente Harskamp (gemeente Ede), Edeseweg 143. Zaalkerk met dakruiter uit
// 1928 (BAG-bouwjaar 1923) naar ontwerp van J.J. van Egmond: een steil zadeldak (53 graden) op lage gevels met een
// bakgoot, de dakruiter met klokkenstoel en vierzijdige spits op de nok achter de oostgevel, gemetselde steunberen tussen
// de vensterparen en twee platte portalen halverwege de langsgevels. In 1991 kwam er aan de straatkant (oost) een
// voorbouw met een eigen, lagere topgevel (uurwerk, drie hoge vensters, luifel boven de deur) en in 2003 aan de westkant
// het verenigingsgebouw 't Anker: een lage zaal met een mansardrand van 60 graden rond een plat dak, een dwarse
// topgevel op de zuidkant en een dakkapel op de westkant, met een zwart betimmerde tussenbouw naar de kerk (Reliwiki;
// foto's Commons 2010 en 2016, ansichtkaarten Reliwiki). Alles is één BAG-pand (0228100000051235).
// Gebouwstelsel van de kerk: u langs de nok naar het oosten (-7,85 graden in RD: BAG-langsgevels -7,77 tot -8,2 graden,
// AHN-nok evenwijdig), v 90 graden linksom (noord); (u, v) = (0, 0) op de zuidwesthoek van het schip, RD 179855,482 /
// 460448,649. 't Anker staat 17,45 graden gedraaid (eigen stelsel s, t: BAG-gevels +9,5 tot +9,8 graden in RD) met (s, t)
// = (0, 0) op zijn zuidwesthoek, in het kerkstelsel (-25,53, -6,88). De oorsprong van het model ligt op (u, v) =
// (12,0, 5,725) midden in het schip. Hoogtes in NAP; het maaiveld ligt op NAP +23,85 langs het schip, +23,7 tot +23,9
// rond 't Anker en +24,05 voor de voorbouw (AHN dtm_05m); het model staat op NAP +23,85.
const slug='hervormde-gemeente-harskamp',deg=-7.85,rad=deg*Math.PI/180,G0=23.85,B=G0-.3,U0=12.0,V0=5.725;
const C0=[179855.482,460448.649],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0];
// 't Anker-stelsel (s, t) naar het kerkstelsel (u, v).
const DA=17.45,AO=[-25.53,-6.88],dr=DA*Math.PI/180;
const A2C=([s,t])=>[AO[0]+s*Math.cos(dr)-t*Math.sin(dr),AO[1]+s*Math.sin(dr)+t*Math.cos(dr)];
const anker=(m)=>m.rotate([0,0,DA]).translate([AO[0],AO[1],0]);
// Bakgoot: vlakke goot van `d` m voor de gevel met een rand van 0,3 m en een kraag van 45 graden terug naar de muur.
const gutter=(u0,u1,v0,v1,top,d,side)=>{const w=side<0?rect(u0,v0,u1,v0+.01):rect(u0,v1-.01,u1,v1),
  o=side<0?rect(u0,v0-d,u1,v0+.01):rect(u0,v1-.01,u1,v1+d);return hull([...at(w,top-.3-d),...at(o,top-.3),...at(o,top)])};

// Schip (BAG: u = 0 tot 24,19, v = 0 tot 11,45): zadeldak met de nok op v = 5,725 en NAP +35,45 (AHN 35,3-35,5 over
// de hele lengte; 3D BAG 35,6), helling 1,325 (AHN-doorsneden 1,32-1,33 aan beide kanten, 3D BAG 53,3-53,9 graden); de
// goot ligt dan op NAP +27,86 op de muren, 4,0 m boven het maaiveld. Langs beide langsgevels een bakgoot van 0,5 m
// (zwarte goot met witte boeiboord op de foto's; AHN 26,8-27,7 net buiten de muren).
const NL=24.19,WV=11.45,RV=5.725,RZ=35.45,K=1.325,EZ=RZ-K*RV,GT=EZ+.1;
const nave=union([trim(prism(rect(0,0,NL,WV),B,RZ+1),[[0,K,EZ-K*0],[0,-K,EZ+K*WV]]),
  gutter(0,NL,0,WV,GT,.5,-1),gutter(0,NL,0,WV,GT,.5,1)]);

// Dakruiter op de nok (AHN-DSM: top NAP +39,65 op u = 18,5-19,0; 3D BAG 39,96): een vierkante, met leien beklede schacht van
// 1,4 m, de klokkenstoel met een galmgat per zijde, een kraag van 45 graden naar de overstekende voet van 2,3 m en de
// vierzijdige spits tot NAP +40,0 (verhoudingen van de foto's Commons 2016 en de ansichtkaarten; de windhaan is te dun).
const DU=18.85,DS=.7,DO=1.15,DZ=37.3,DT=40.0;
const dShaft=prism(rect(DU-DS,RV-DS,DU+DS,RV+DS),RZ-1.5,DZ),dEave=rect(DU-DO,RV-DO,DU+DO,RV+DO);
const ruiter=union([dShaft,hull([...at(rect(DU-DS,RV-DS,DU+DS,RV+DS),DZ-.05),...at(dEave,DZ+.45),...at(dEave,DZ+.6)]),
  hull([...at(dEave,DZ+.59),[DU,RV,DT]])]);

// Voorbouw van 1991 (BAG: u = 24,19 tot 27,88, v = 1,0 tot 10,4): eigen zadeldak in dezelfde richting met de nok op
// v = 5,7 en NAP +33,6 (AHN 33,5-33,67; 3D BAG 33,77), helling 1,37 (AHN 1,37-1,40, 3D BAG 53,7 graden), goot op NAP +27,16
// met een bakgoot van 0,4 m langs beide zijden. De topgevel van het schip blijft erboven zichtbaar.
const FU0=24.0,FU1=27.88,FV0=1.0,FV1=10.4,FVR=5.7,FZ=33.6,FK=1.37,FE=FZ-FK*(FVR-FV0);
const front=union([trim(prism(rect(FU0,FV0,FU1,FV1),B,FZ+1),[[0,FK,FZ-FK*FVR],[0,-FK,FZ+FK*FVR]]),
  gutter(NL,FU1,FV0,FV1,FE+.1,.4,-1),gutter(NL,FU1,FV0,FV1,FE+.1,.4,1)]);
// Luifel boven de dubbele deur in de oostgevel (foto Commons 2016): bovenkant NAP +26,95, 0,7 m uit de gevel, van v = 1,8
// tot 7,3; de onderkant loopt onder 45 graden terug naar de gevel.
const luifel=(u,v0,v1,top,d)=>hull([[u-.01,v0,top],[u+d,v0,top],[u+d,v0,top-.25],[u-.01,v0,top-.25-d],[u-.01,v1,top],[u+d,v1,top],[u+d,v1,top-.25],[u-.01,v1,top-.25-d]]);
const frontCanopy=luifel(FU1,1.8,7.3,26.95,.7);

// Portalen halverwege de langsgevels (BAG: u = 10,94 tot 13,82, 1,38 m diep aan de zuidkant en 1,63 m aan de noordkant),
// plat gedekt op NAP +26,6 en +26,5 (AHN 26,2-26,6 en 25,8-26,3; foto Commons 2016). Aan de zuidkant loopt de luifel van het
// portaal 1,8 m door langs de gevel, 0,9 m diep (foto's Commons 2010 en 2016).
const porchS=prism(rect(10.94,-1.38,13.82,.1),B,26.6),porchN=prism(rect(10.97,WV-.1,13.83,WV+1.63),B,26.5);
const canopyS=hull([...[13.7,15.6].flatMap(u=>[[u,.01,26.6],[u,-.9,26.6],[u,-.9,26.35],[u,.01,25.45]])]);

// Steunberen tussen de vensterparen (foto's Commons 2016): 0,6 m breed, aan de voet 0,45 m en onder de goot 0,15 m uit de
// gevel, op u = 4,6, 7,9, 19,5 en 22,3 aan beide kanten.
const pier=(u,side)=>{const v=side<0?0:WV,s=side;return hull([...at(rect(u-.3,v,u+.3,v+.45*s).map(p=>p),B),...at(rect(u-.3,v,u+.3,v+.15*s),GT-.75)])};
const piers=union([4.6,7.9,19.5,22.3].flatMap(u=>[pier(u,-1),pier(u,1)]));

// 't Anker (2003, BAG in eigen stelsel: s = 0 tot 23,95, t = 0 tot 20,0 met een inham ten noordoosten van s = 17,3,
// t = 16,3): lage gevels tot NAP +27,75 en een mansardrand van 60 graden (3D BAG 59-61 graden, 1,8 m breed) tot het platte
// dak op NAP +30,85 (AHN 30,8-30,9). De L-vorm is de vereniging van twee rechthoeken met elk een volledige mansardrand, zodat
// de binnenhoek een kil krijgt.
const AE=27.75,AF=30.85,AM=(AF-AE)/1.8;
const mansard=(s0,t0,s1,t1)=>trim(prism(rect(s0,t0,s1,t1),B,AF),[[AM,0,AE-AM*s0],[-AM,0,AE+AM*s1],[0,AM,AE-AM*t0],[0,-AM,AE+AM*t1]]);
// Dwarse topgevel op de zuidkant (BAG-uitbouw s = 9,36 tot 14,74, 0,45 m voor de gevel; 3D BAG: nok op s = 12,0 tot t = 5,3,
// vlakken van 59 graden; AHN 32,0-32,5): nok NAP +32,6, dezelfde helling als de mansard.
const AGS=12.05,AGZ=32.6;
const ankerGable=trim(prism(rect(9.36,-.45,14.74,5.3),B,AGZ+1),[[AM,0,AGZ-AM*AGS],[-AM,0,AGZ+AM*AGS]]);
// Dakkapel op de westelijke mansard (luchtfoto: lichte strook van t = 7,8 tot 13,6; AHN 29,7-30,1 tegen 28-29 ernaast):
// voorgevel op s = 0,3, plat dak op NAP +30,0 dat in de mansard verdwijnt.
const dormer=prism(rect(.3,7.8,1.4,13.6),B,30.0);
const ankerAll=anker(union([mansard(0,0,17.3,20.0),mansard(0,0,23.95,16.3),ankerGable,dormer]));

// Tussenbouw (BAG): laag en plat op NAP +27,2 tussen de oostgevel van 't Anker en de westgevel van het schip (AHN 27,1-27,4,
// 3D BAG 27,13-27,19), met daarin het zwart betimmerde volume van v = 3,3 tot 9,2 tot NAP +30,55 (AHN 30,4-30,5; foto's
// Commons 2010 en 2016), dat aansluit op het platte dak van 't Anker.
const link=prism([A2C([22,0]),[-.02,1.14],[.3,1.14],[.3,WV-.02],[-6.25,11.42],A2C([22,11.67])],B,27.2);
const linkHigh=prism([[-10,3.3],[.3,3.3],[.3,9.2],[-10,9.2]],B,30.55);

// Vensters, deuren en galmgaten als blinde nissen; het profiel (s, z boven het maaiveld) op het gevelvlak wordt aan de
// achterkant evenveel verlaagd als de nis diep is (niet onder de onderkant), zodat het plafond onder 45 graden de muur in loopt.
const box=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(G0+z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Langsgevels: vensters van 1,0 m breed, 1,45-3,15 m boven het maaiveld, in paren tussen de steunberen (foto's Commons 2010
// en 2016, perspectivisch teruggerekend op de BAG-gevel); de noordkant gelijk genomen, met een venster op de plaats van de
// zijdeur.
const win=[.95,2.25,5.85,7.0,9.05,10.15,16.1,17.6,18.6,20.4,21.4,23.3];
for(const u of win){cuts.push(niche([u,0],S,box(1.0,1.45,3.15)),niche([u,WV],N,box(1.0,1.45,3.15)))}
cuts.push(niche([3.5,0],S,box(1.0,.1,2.3)),niche([3.5,WV],N,box(1.0,1.45,3.15)));
// Portaaldeuren.
cuts.push(niche([12.38,-1.38],S,box(1.0,.1,2.3)),niche([12.4,WV+1.63],N,box(1.0,.1,2.3)));
// Voorbouw: de dubbele deur onder de luifel, drie hoge vensters (midden 0,7 m, zijkant 0,5 m) en een deur met twee smalle
// vensters in de noordgevel (foto Commons 2016; de voorbouw staat 0,2 m hoger).
cuts.push(niche([FU1,5.7],E,box(1.6,.3,2.1)),niche([FU1,5.7],E,box(.7,3.6,5.85)),niche([FU1,4.8],E,box(.5,3.7,5.4)),niche([FU1,6.6],E,box(.5,3.7,5.4)));
cuts.push(niche([24.9,FV1],N,box(.9,.1,2.3)),niche([26.1,FV1],N,box(.4,1.5,3.0)),niche([26.8,FV1],N,box(.4,1.5,3.0)));
// Dakruiter: een galmgat van 0,8 m per zijde in de klokkenstoel.
for(const [p,n] of [[[DU-DS,RV],W],[[DU+DS,RV],E],[[DU,RV-DS],S],[[DU,RV+DS],N]])cuts.push(niche(p,n,box(.8,36.55-G0,37.15-G0),.3));

const solid=union([nave,ruiter,front,frontCanopy,porchS,porchN,canopyS,piers,ankerAll,link,linkHigh]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,9 m buiten de gevels (modelcoördinaten): langs beide langsgevels van het schip, voor de voorbouw, en
// langs de west-, zuid- en noordgevel van 't Anker.
const gp=[[5.2,-.8],[17.0,-.8],[5.2,12.3],[17.0,12.3],[28.6,3.0],[28.6,8.5],A2C([-.8,5]),A2C([-.8,15]),A2C([5,-.8]),A2C([20,-.8]),A2C([8,20.8])]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Hervormde kerk Rehoboth Harskamp',origin:O,xAxis:axis,groundOffsetMetres:-.45,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0228100000051235'],
  description:"Hervormde kerk Rehoboth (1928) in Harskamp: zaalkerk onder een steil zadeldak met bakgoten, dakruiter met klokkenstoel en vierzijdige spits, steunberen en vensterparen als nissen en twee platte portalen, de voorbouw van 1991 met eigen topgevel en luifel aan de oostkant, en aan de westkant de tussenbouw en het verenigingsgebouw 't Anker (2003) met mansardrand, dwarse topgevel en dakkapel; oorsprong in het schip, x-as langs de nok naar het oosten.",
  realWorld:{groundNapM:G0,ridgeNapM:RZ,eavesNapM:+EZ.toFixed(2),turretTopNapM:DT,frontRidgeNapM:FZ,ankerRoofNapM:AF,ankerEavesNapM:AE,naveM:[NL,WV],frontM:[+(FU1-NL).toFixed(2),+(FV1-FV0).toFixed(2)],ankerM:[23.95,20.0],built:1928},
  sources:['https://reliwiki.nl/index.php/Harskamp,_Edeseweg_143_-_Rehoboth','https://www.openstreetmap.org/way/271889558','https://commons.wikimedia.org/wiki/File:Harskamp,_kerk_foto5_2010-04-18_16.55.JPG','https://commons.wikimedia.org/wiki/File:20161031_protestantse_kerk1_Harskamp.jpg','https://commons.wikimedia.org/wiki/File:20161031_protestantse_kerk2_Harskamp.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0228100000051235','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
