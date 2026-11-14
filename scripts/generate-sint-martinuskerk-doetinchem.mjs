import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Martinuskerk in Wijnbergen (gemeente Doetinchem, Doetinchemseweg 9), rijksmonument 468529 om het Derdack-orgel van
// 1872: een rooms-katholieke schuurkerk van 1776-1777
// (eenbeukig zaalschip onder een zadeldak), in 1910 aan de westkant verbouwd met een neogotische voorgevel en een smalle
// geveltoren met naaldspits. De voorgevel heeft hoeklisenen en een middenrisaliet dat boven de topgevel uitsteekt; boven de
// schouders van dat risaliet staat de vierkante klokkenkamer met galmgaten en een achtkante leien spits. In het risaliet de
// deur en een spitsboognis met twee lancetten en een roosvenster, ernaast twee spitsboogvensters. Het schip heeft zes
// spitsboogvensters per zijde met lisenen ertussen, kleine driehoekige dakkapellen op beide dakschilden en een rechte
// oostgevel (Wikipedia, Commons-foto's 2010-2025, AHN, 3D BAG, BAG). In 2021 aan de eredienst onttrokken.
// Gebouwstelsel: u langs de langsgevels naar het oosten (14,95 graden boven oost in RD: BAG-gevels 14,9-15,3 graden, nok in
// de 3D BAG 14,6), v 90 graden linksom (noord); (u, v) = (0, 0) op de zuidwesthoek van het schip achter de hoeklisene,
// RD 216768,84 / 440941,74. De oorsprong van het model ligt op (u, v) = (14,1, 5,78) op de as van het schip. Hoogtes in NAP;
// het maaiveld rond de kerk ligt op NAP +12,9 tot 13,3 (AHN dtm_05m; 3D BAG 12,9), het model staat op NAP +13,05.
const slug='sint-martinuskerk-doetinchem',deg=14.95,rad=deg*Math.PI/180,G0=13.05,B=G0-.3,U0=14.1,V0=5.78;
const C0=[216768.84,440941.74],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const grow=(r,d)=>rect(r[0][0]-d,r[0][1]-d,r[2][0]+d,r[2][1]+d);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];

// Schip (BAG: u = -0,68 tot 28,95 met de voorgevel op u = -0,68, v = 0 tot 11,44-11,68): zadeldak met de nok op v = 5,78 en
// NAP +24,5 (3D BAG 24,43-24,59; AHN 24,4-24,6), helling 0,943 (43 graden; AHN 20,8-21,1 op v = 2 en 21,0 op v = 9,5, 3D BAG
// goot 19,0-19,1 op de muren). Daaronder een gootlijst die onder 50 graden 0,25 m uitkraagt; het dak loopt erover door, ook
// als kleine overstek langs de topgevels.
const RV=5.78,RZ=24.5,K=.943,NW=-.68,NE=28.95,NS=0,NN=11.55;
const roofZ=v=>RZ-K*Math.abs(v-RV);
const ridgePlanes=[[0,K,RZ-K*RV],[0,-K,RZ+K*RV]];
const eave=+roofZ(NS).toFixed(2);
const navePoly=rect(NW,NS,NE,NN),naveOff=grow(navePoly,.25);
const nave=trim(union([prism(navePoly,B,RZ+1),hull([...at(navePoly,eave-.7),...at(naveOff,eave-.4),...at(naveOff,RZ+1)])]),ridgePlanes);

// Hoeklisenen van de voorgevel (BAG: 0,35 m voor de gevel en 0,3 m opzij, samen circa 1 x 1 m), tot net boven de goot met
// een stenen kap (foto vanuit het westen).
const cornerPier=(r)=>union([prism(r,B,eave+.3),hull([...at(r,eave+.29),...at(grow(r,-.3),eave+.6)])]);
const piers=union([cornerPier(rect(-1.04,-.3,0,.7)),cornerPier(rect(-1.04,10.85,0,11.9))]);

// Middenrisaliet (BAG u = -1,22, v = 4,08 tot 7,53, 0,54 m voor de gevel) tot NAP +23,8, daarboven schouders die schuin
// oplopen tot de schacht van de toren op NAP +25,5 (foto vanuit het westen, geschaald op goot en nok). De schacht van 2,3 m
// (foto: tweederde van de risalietbreedte; AHN-top van de spits op u = -0,5 tot 0) staat in het vlak van het risaliet en
// loopt tot onder de spits op NAP +28,0; daar een kraag van 0,2 m onder 45 graden met de spitsvoet op +28,3. De achtkante
// spits met apothema 1,3 m reikt tot NAP +32,4 (AHN 31,8 op 0,5 m vlak naast de top; foto 32,2-32,6 zonder haan en kruis).
const RF=-1.22,RB=1.08,RS=4.08,RN=7.53,R1=23.8,SH=25.5,TS=4.65,TN=6.95,T1=28.0,TE=28.3,TT=32.4;
const TU=(RF+RB)/2,TV=(TS+TN)/2,TA=1.3;
const risPoly=rect(RF,RS,RB,RN),shaftPoly=rect(RF,TS,RB,TN),eavePoly=grow(shaftPoly,.2);
const oct=(a,z)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4,r=a/Math.cos(Math.PI/8);return [TU+r*Math.cos(t),TV+r*Math.sin(t),z]});
const tower=union([
  prism(risPoly,B,R1),hull([...at(risPoly,R1-.01),...at(shaftPoly,SH)]),prism(shaftPoly,R1,T1),
  hull([...at(shaftPoly,T1-.01),...at(eavePoly,T1+.2),...at(eavePoly,TE)]),
  hull([...oct(TA,TE-.01),[TU,TV,TT]])]);

// Lisenen tussen de traveeën van het schip (foto's vanuit het noordwesten en zuidwesten): 0,9 m breed, onderaan 0,4 m diep
// met een versprong op NAP +15,6, daarboven 0,2 m tot een schuine kap onder de goot.
const BAY=(NE-NW)/6,WIN=Array.from({length:6},(_,i)=>+(NW+BAY*(i+.5)).toFixed(2)),PIL=WIN.slice(0,-1).map(u=>+(u+BAY/2).toFixed(2));
const lisene=(u,v,n,w=.9)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [o,z] of [[-.3,B],[.4,B],[.4,15.6],[.2,15.8],[.2,eave-.9],[0,eave-.7],[-.3,eave-.4]])p.push([u+t[0]*s+a[0]*o,v+t[1]*s+a[1]*o,z]);return hull(p)};
const lisenes=union(PIL.flatMap(u=>[lisene(u,NS,S),lisene(u,NN,N)]));

// Driehoekige dakkapellen (uilenborden) op beide dakschilden, 1,1 m breed en 0,9 m hoog (foto's vanuit het noordwesten:
// drie op het noordschild; vanuit het zuidwesten: een op het zuidschild bij de toren, de andere twee gespiegeld aangenomen).
const dormer=(u,vf,dir)=>{const z0=roofZ(vf),h=.9,vb=vf-dir*h/K,w=.55;
  return hull([[u-w,vf,z0],[u+w,vf,z0],[u,vf,z0+h],[u,vb,z0+h],[u-w,vf,z0-.4],[u+w,vf,z0-.4],[u-w,vb,z0-.4],[u+w,vb,z0-.4]])};
const dormers=union([6.5,14.1,21.7].flatMap(u=>[dormer(u,9.0,1),dormer(u,RV-(9.0-RV),-1)]));

// Vensters en deuren als blinde nissen; het profiel (s, z) op het gevelvlak wordt aan de achterkant evenveel verlaagd als de
// nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const roundel=(d,zc)=>Array.from({length:8},(_,i)=>{const t=Math.PI/8+i*Math.PI/4;return [d/2*Math.cos(t),zc+d/2*Math.sin(t)]});
const niche=([u,v],n,prof,depth=.35)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[.1,.1],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
const cuts=[];
// Schip: zes spitsboogvensters per zijde, 1,1 m breed van NAP +14,4 tot +18,0.
for(const u of WIN)cuts.push(niche([u,NS],S,pointed(1.1,14.4,18.0)),niche([u,NN],N,pointed(1.1,14.4,18.0)));
// Voorgevel naast het risaliet: spitsboogvenster 1,2 m breed van +15,0 tot +17,9 met een oculus van 0,9 m eronder.
for(const v of [2.0,9.55])cuts.push(niche([NW,v],W,pointed(1.2,15.0,17.9)),niche([NW,v],W,roundel(.9,14.25),.3));
// Risaliet: rondboogdeur, daarboven de spitsboognis van 2,2 m tot NAP +22,1 met daarin de lancetten (als één nis van 1,5 m)
// en het roosvenster (achtkant van 1,5 m) dieper.
cuts.push(niche([RF,TV],W,pointed(1.6,G0-.3,16.1),.45),niche([RF,TV],W,pointed(2.2,16.4,22.1),.25),
  niche([RF,TV],W,pointed(1.5,16.6,18.5),.5),niche([RF,TV],W,roundel(1.5,20.1),.5));
// Schacht: oculus tussen de schouders en een galmgat van 0,7 m per zijde in de klokkenkamer.
cuts.push(niche([RF,TV],W,roundel(.9,24.9),.3));
for(const [[u,v],n] of [[[RF,TV],W],[[RB,TV],E],[[TU,TS],S],[[TU,TN],N]])cuts.push(niche([u,v],n,pointed(.7,25.9,27.6),.45));

const solid=union([nave,piers,tower,lisenes,dormers]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-1,0 m buiten de gevels (modelcoördinaten): voor de voorgevel, langs beide langsgevels tussen de
// lisenen (aan de zuidkant niet bij de gang naar het parochiehuis op u = 9,3-11,1) en voor de oostgevel.
const gp=[[-2.0,2.0],[-2.0,5.8],[-2.0,9.5],[3.0,-.9],[15.0,-.9],[24.0,-.9],[3.0,12.4],[14.0,12.4],[25.0,12.4],[29.8,3.0],[29.8,8.5]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Martinuskerk Doetinchem',origin:O,xAxis:axis,groundOffsetMetres:-.35,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0222100000601792'],
  description:'Sint-Martinuskerk in Wijnbergen (Doetinchem): schuurkerk van 1776-1777 onder een zadeldak van 43 graden met spitsboogvensters, lisenen en driehoekige dakkapellen, en de voorgevel van 1910 met hoeklisenen, een middenrisaliet met schouders, de smalle klokkenkamer met galmgaten en een achtkante naaldspits; X langs de langsgevels naar het oosten, Y naar het noorden, oorsprong op de as van het schip op het maaiveld (NAP +13,05).',
  realWorld:{groundNapM:G0,ridgeNapM:RZ,eavesNapM:eave,roofPitchDeg:43,risalitNapM:R1,shoulderNapM:SH,spireSetNapM:TE,spireTopNapM:TT,shaftM:[+(RB-RF).toFixed(2),+(TN-TS).toFixed(2)],naveM:[+(NE-NW).toFixed(2),NN-NS],churchLengthM:+(NE-RF).toFixed(2),built:'1776-1777, voorgevel en toren 1910'},
  sources:['https://nl.wikipedia.org/wiki/Sint-Martinuskerk_(Wijnbergen)','https://monumentenregister.cultureelerfgoed.nl/monumenten/468529','https://commons.wikimedia.org/wiki/Category:Sint-Martinuskerk,_Wijnbergen','https://commons.wikimedia.org/wiki/File:Wijnbergen,_de_Sint-Martinuskerk_RM468529_IMG_4857_2020-04-19_16.02.jpg','https://commons.wikimedia.org/wiki/File:Sint-Martinuskerk_Wijnbergen_PM20-02.jpg','https://commons.wikimedia.org/wiki/File:Sint-Martinuskerk_Wijnbergen_PM25-02-01_002.jpg','https://commons.wikimedia.org/wiki/File:Sint_Martinuskerk_Wijnbergen.jpg','https://commons.wikimedia.org/wiki/File:Wijnbergen,_Sint_Martinuskerk_foto2_2010-04-12_13.26.JPG','https://www.openstreetmap.org/way/261375837','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0222100000601792','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
