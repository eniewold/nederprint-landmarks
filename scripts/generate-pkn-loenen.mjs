import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Nederlandse Hervormde Kerk (PKN) in Loenen (gemeente Apeldoorn), Beekbergerweg 7; rijksmonument 8180.
// De oude dorpskerk met haar romaanse/gotische westtoren werd in 1831 naar het oosten verlengd en kreeg in 1861 twee
// dwarsarmen, zodat een kruiskerk ontstond (register). Vier armen onder pannen zadeldaken met gelijke nokhoogte en kilgoten in
// de kruising, de drie kopgevels met hoeklisenen die boven de goot uitsteken, een verhoogde gevelrand, een hoog rondboogvenster
// en een oculus. Aan de westkant een vierkante bakstenen toren van drie geledingen met galmgaten en een geknikte leien
// naaldspits; tegen de noordzijde van de toren een veelhoekig traptorentje onder een leien schild en ten oosten daarvan een
// lage aanbouw met een plat dak tegen de noordgevel van het schip. Eén BAG-pand (0200100000700586) voor alles.
// Gebouwstelsel: u langs de nok naar het oosten (13,5 graden in RD: de lange BAG-gevels 13,5 en 103,5 graden, de nokken in het
// AHN evenwijdig), v 90 graden linksom (noord); (u, v) = (0, 0) op de zuidwesthoek van de toren (BAG-hoekpunt RD 198160,707 /
// 458988,429). De oorsprong van het model ligt op de kruising van de nokken. Hoogtes in NAP; het maaiveld (AHN dtm_05m) loopt
// van NAP +29,5 aan de westkant naar +28,95 aan de oostkant.
const slug='pkn-loenen',deg=13.5,rad=deg*Math.PI/180,G0=29.0,B=G0-.3;
const C0=[198160.707,458988.429],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top=60)=>trim(prism(poly,B,top),planes);
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const S=[0,-1],N=[0,1],W=[-1,0],E=[1,0];
const box2=(cu,cv,hu,hv)=>rect(cu-hu,cv-hv,cu+hu,cv+hv);
// Overstek met een onderkant van 45 graden: wig die alles weghaalt wat buiten de muurlijn w (in richting dir) onder de lijn
// ligt die bij de dakrand e op hoogte zs ligt en naar de muur toe onder 45 graden zakt.
const eaveCut=(axisU,w,e,zs,dir,lo,hi)=>{const far=w+dir*6,zw=zs-Math.abs(e-w),zf=zs+Math.abs(far-e);
  const p=[];for(const t of [lo,hi])for(const [k,z] of [[w,B-1],[w,zw],[far,zf],[far,B-1]])p.push(axisU?[k,t,z]:[t,k,z]);return hull(p)};

// Kruisarmen (BAG; AHN dsm_05m). Schip en oostarm: muren v = -2,03 en v = 5,70, westgevel u = 3,06 (achter de toren),
// oostgevel u = 22,18. Dwarsarmen: muren u = 9,94 en u = 17,80, kopgevels v = -5,19 (zuid) en v = 9,10 (noord).
// Nokken: beide op NAP +39,70 (AHN-maxima 39,57-39,67 langs beide nokken; snijlijn van de gefitte vlakken 39,74), de lange nok
// op v = 1,835 (midden tussen de muren; AHN 1,5-2,0), de dwarse op u = 13,87 (AHN 13,75-14,0).
// Hellingen: schip en oostarm 0,96 (AHN-vlakfit 0,963 en 0,955, rms 0,05 m), dwarsarmen 0,89 (AHN 0,861-0,896).
// Goten 0,35 m overstek met een gootlijst van 0,3 m en een onderkant van 45 graden.
const ZR=39.70,VR=1.835,UR=13.87,VS=-2.03,VN=5.70,UW=3.06,UE=22.18,TW=9.94,TE=17.80,TS=-5.19,TN=9.10,OV=.35,KN=.96,KT=.89;
const nS=[0,KN,ZR-KN*VR],nN=[0,-KN,ZR+KN*VR],tW=[KT,0,ZR-KT*UR],tE=[-KT,0,ZR+KT*UR];
const up=(pl,d)=>pl.map(([a,b,c])=>[a,b,c+d]);
const naveEdge=ZR-KN*(VR-VS+OV),transEdge=ZR-KT*(UR-TW+OV);
const nave=roofed(rect(UW,VS-OV,UE,VN+OV),[nS,nN]).subtract(union([
  eaveCut(false,VS,VS-OV,naveEdge-.3,-1,UW-1,UE+1),eaveCut(false,VN,VN+OV,naveEdge-.3,1,UW-1,UE+1)]));
const transept=roofed(rect(TW-OV,TS,TE+OV,TN),[tW,tE]).subtract(union([
  eaveCut(true,TW,TW-OV,transEdge-.3,-1,TS-1,TN+1),eaveCut(true,TE,TE+OV,transEdge-.3,1,TS-1,TN+1)]));
// Kopgevels: de gevelrand (muurdikte 0,4 m) staat 0,25 m boven de pannen (foto's RCE 20141280, 20424254, 20424257).
const copings=[roofed(rect(UE-.4,VS,UE,VN),up([nS,nN],.25)),roofed(rect(TW,TS,TE,TS+.4),up([tW,tE],.25)),
  roofed(rect(TW,TN-.4,TE,TN),up([tW,tE],.25))];
// Hoeklisenen van 0,9 m aan de kopgevels, 0,2 m voor beide muren, tot 0,5 m boven de goot (RCE 20141280: de lisenen met
// afdekking steken als blokjes boven de gootlijst uit).
const naveEaves=ZR-KN*(VR-VS),transEaves=ZR-KT*(UR-TW);
const lisene=(cu,cv,su,sv,z)=>prism(rect(Math.min(cu+su*.2,cu-su*.7),Math.min(cv+sv*.2,cv-sv*.7),Math.max(cu+su*.2,cu-su*.7),Math.max(cv+sv*.2,cv-sv*.7)),B,z);
const lisenes=[lisene(UE,VS,1,-1,naveEaves+.5),lisene(UE,VN,1,1,naveEaves+.5),lisene(TW,TS,-1,-1,transEaves+.5),
  lisene(TE,TS,1,-1,transEaves+.5),lisene(TW,TN,-1,1,transEaves+.5),lisene(TE,TN,1,1,transEaves+.5)];

// Toren (BAG: u = 0 tot 3,06 aan de zuidkant, v = 0 tot 3,75; de oostmuur zit in het schip, het AHN ziet de dakrand tot
// u = 3,7). Onderste geleding tot NAP +32,6 met een versnijding van 0,2 m (foto's 2011-2017: band op ongeveer een kwart van
// de hoogte), daarboven de schacht tot de kroonlijst op NAP +41,05; een getande lijst van 0,15 m; de spits begint met een
// geknikte voet over 0,35 m overstek (dakrand AHN 41,5-42,1 boven het schip) tot een achtzijdige naald op NAP +43,0 en loopt
// door tot NAP +49,6 (AHN-piek 47,26 op 0,3 m naast de as; haan, bol en kruis weggelaten).
const TU=1.70,TV=1.875,TC=41.05,TT=49.6;
const T1=box2(TU,TV,1.7,1.875),T2=box2(TU,TV,1.5,1.675),T3=box2(TU,TV,1.65,1.825),TEV=box2(TU,TV,1.85,2.025);
const octo=(r,z)=>{const R=r/Math.cos(Math.PI/8),p=[];for(let k=0;k<8;k++){const t=Math.PI/8+k*Math.PI/4;p.push([TU+R*Math.cos(t),TV+R*Math.sin(t),z])}return p};
const tower=union([prism(T1,B,32.6),hull([...at(T1,32.59),...at(T2,32.8)]),prism(T2,32.79,TC),
  hull([...at(T2,TC-.15),...at(T3,TC),...at(T3,TC+.25)]),
  hull([...at(T3,TC+.2),...at(TEV,TC+.4),...at(TEV,TC+.55),...octo(1.05,43.0)]),hull([...octo(1.05,42.99),[TU,TV,TT]])]);

// Traptorentje (BAG: hoekpunten (2,19, 5,31), (3,16, 6,17), (4,19, 5,78)): veelhoek tegen de noordmuur van de toren, muren tot
// de goothoogte van het schip, een leien schild dat tegen de toren oploopt tot NAP +39,0 (AHN 38,9 op v = 4,0; 36,1 op v = 5,0).
const turretPoly=[[2.25,3.5],[2.19,5.31],[3.16,6.17],[4.19,5.78],[4.25,3.5]];
const turret=union([prism(turretPoly,B,36.0),hull([...at(turretPoly,35.99),[2.6,3.5,39.0],[3.25,3.5,39.0]])]);

// Aanbouw tegen de noordgevel (BAG: u = 4,23 tot 9,94, v = 5,70 tot 9,17): plat dak dat van NAP +32,95 naar +32,4 afloopt
// (AHN-vlakfit 33,90 - 0,158 v, rms 0,01 m).
const annex=roofed(rect(4.2,VN-.1,TW+.01,9.17),[[0,-.158,33.90]]);

// Vensters, deuren en oculi als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const square=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const disc=(d,zc)=>{const p=[];for(let k=0;k<8;k++){const t=Math.PI/8+k*Math.PI/4;p.push([d/2*Math.cos(t),zc+d/2*Math.sin(t)])}return p};
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Kopgevels (oost, zuid, noord): een hoog rondboogvenster van 1,3 m van NAP +31,2 tot +34,8 en een oculus van 0,9 m in de top.
cuts.push(niche([UE,VR],E,round(1.3,31.2,34.8)),niche([UE,VR],E,disc(.9,37.0),.3));
cuts.push(niche([UR,TS],S,round(1.3,31.2,34.8)),niche([UR,TS],S,disc(.9,37.2),.3));
cuts.push(niche([UR,TN],N,round(1.3,31.2,34.8)),niche([UR,TN],N,disc(.9,37.2),.3));
// Oostarm: noordmuur de rondboogdeur met bovenlicht (1,4 m, tot NAP +32,3; RCE 20141280), zuidmuur een venster.
cuts.push(niche([20.0,VN],N,round(1.4,G0,32.3),.4),niche([20.0,VS],S,round(1.3,31.2,34.8)));
// Zijmuren van de dwarsarmen: een venster in de oostmuren en in de westmuur van de zuidarm (de noordarm heeft daar de aanbouw).
cuts.push(niche([TE,7.4],E,round(1.2,31.4,34.6)),niche([TE,-3.6],E,round(1.2,31.4,34.6)),niche([TW,-3.6],W,round(1.2,31.4,34.6)));
// Schip: zuidmuur de zuidelijke ingang en een venster, noordmuur boven de aanbouw een rondboogvenster en een klein venster.
cuts.push(niche([5.2,VS],S,round(1.3,G0,32.0),.4),niche([7.9,VS],S,round(1.3,31.6,34.8)));
cuts.push(niche([6.3,VN],N,round(1.0,33.4,35.1)),niche([8.4,VN],N,square(.7,33.8,34.8)));
// Aanbouw: westmuur een rondboogvenster, noordmuur venster-deur-venster.
cuts.push(niche([4.2,7.5],W,round(1.4,30.3,32.0)),niche([7.0,9.17],N,round(.8,30.2,31.8)),niche([8.0,9.17],N,square(.9,G0,31.3)),niche([9.0,9.17],N,round(.8,30.2,31.8)));
// Toren: westkant het rondboogportaal (1,2 m tot NAP +31,6) in de onderste geleding en het spitsboogvenster (1,3 m van +33,3 tot
// +36,2) in de schacht; galmgaten: twee rondboognissen van 0,6 m van +38,9 tot +40,3 op de west-, noord- en zuidkant.
cuts.push(niche([TU-1.7,TV],W,round(1.2,G0,31.6),.45),niche([TU-1.5,TV],W,pointed(1.3,33.3,36.2)));
for(const d of [-.6,.6])cuts.push(niche([TU-1.5,TV+d],W,round(.6,38.9,40.3),.3),niche([TU+d,TV-1.675],S,round(.6,38.9,40.3),.3),niche([TU+d,TV+1.675],N,round(.6,38.9,40.3),.3));

const U0=UR,V0=VR;
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
const solid=union([nave,transept,...copings,...lisenes,tower,turret,annex]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,5-1,0 m buiten de muren (modelcoördinaten): voor de toren, langs de zuid- en noordgevels, voor de drie
// kopgevels en langs de aanbouw.
const gp=[[-.8,TV],[-.8,4.6],[TU,-.8],[5.5,VS-.8],[UR,TS-.8],[TE+.8,-4.0],[20.0,VS-.8],[UE+.8,VR],[20.0,VN+.8],[UR,TN+.8],[7.0,9.17+.8],[3.2,6.17+.8]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'PKN Loenen',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0200100000700586'],
  description:'Nederlandse Hervormde Kerk (PKN) aan de Beekbergerweg in Loenen: kruiskerk (oude dorpskerk, in 1831 naar het oosten verlengd, in 1861 dwarsarmen) onder vier pannen zadeldaken met kilgoten, kopgevels met hoeklisenen, verhoogde gevelrand, rondboogvenster en oculus, een westtoren van drie geledingen met spitsboogvenster, portaal en galmgaten onder een geknikte achtzijdige naaldspits, een veelhoekig traptorentje en een platte aanbouw aan de noordkant; oorsprong op de kruising van de nokken, x-as langs de lange nok naar het oosten.',
  realWorld:{groundNapM:G0,groundNapWestM:29.5,baseNapM:B,ridgeNapM:ZR,naveEavesNapM:+naveEaves.toFixed(2),transeptEavesNapM:+transEaves.toFixed(2),towerCorniceNapM:TC,spireTopNapM:TT,turretTopNapM:39.0,annexRoofNapM:[32.95,32.45],naveM:[UE-UW,VN-VS],transeptM:[TE-TW,TN-TS],towerM:[3.4,3.75],built:'toren middeleeuws, schip verlengd 1831, dwarsarmen 1861'},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/8180','https://www.wikidata.org/wiki/Q17613413','https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Loenen)','https://www.openstreetmap.org/way/51024645','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0200100000700586','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
