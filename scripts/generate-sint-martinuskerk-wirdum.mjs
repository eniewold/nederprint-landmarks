import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Martinuskerk Wirdum (Hôf 14, gemeente Leeuwarden), rijksmonument 18256. Eenbeukige kerk uit de 13e/14e eeuw met een
// veelzijdig gesloten koor (drie steunberen), aan de noordkant de Oenema- of Kammingakapel met een eigen zadeldak en een
// topgevel met spaarvelden, aan de zuidkant de toren van 1806 (bakstenen romp met twee banden, kroonlijst, omgang en een
// achtzijdige naaldspits) op de plaats van de vroegere zuidkapel, en aan de westkant de driezijdige vergroting van 1716 met
// een omlijst portaal in de westwand. Tussen koor en kapel staat een lage aanbouw. Alles is één BAG-pand: 0080100000346308.
// Stelsel: u oost langs de nok van het schip (RD -2,72°, uit de snijlijn van beide schipdakvlakken in de 3D BAG), v noord,
// u = 0 / v = 0 op RD 182905,00 / 573771,90 (op de noklijn); z boven NAP +3,9, het laagste maaiveld rond de kerk (AHN-DTM:
// noord- en oostkant 3,9..4,0, westkant en zuidkant 4,3..4,5), waarop de maaiveldpunten de kerk zetten.
const slug='sint-martinuskerk-wirdum',B=-.3,NAP=3.9,O=[182905.0,573771.9],axis=[.99887,-.04745];
const nap=z=>z-NAP;
// Dakvlakken als z_NAP <= a u + b v + c.
const roofed=(poly,planes,z=50)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-(c-NAP)/n)}return s};
const pin=(u,v,z0,z1,r=.45)=>prism(rect(u-r,v-r,u+r,v+r),z0,z1);

// Schip met koor en westsluiting (BAG, linksom): zuidmuur van de westsluiting op u -11,2 tot het koor op u 8,9 (v -5,5..-5,85),
// koor vijfzijdig gesloten (oostwand op u 16,3..16,35), noordmuur v 6,1..5,75 (de langsmuren lopen 0,7 m uit elkaar naar het
// oosten), westsluiting driezijdig met een westwand van 5,4 m op u -16,0. Nok NAP +21,38 (3D BAG 21,31..21,43, AHN 21),
// goot rondom NAP +12,5 (3D BAG noord 12,3..12,9, zuid 12,0..12,4, oost 12,7, west 12,0..12,9). Het dak is de omhullende van
// de goot en de twee nokeinden, zodat elk dakvlak plat is en de goot overal even hoog: noord 56°, zuid 57,5° (3D BAG 55,7 en
// 58,4°), koorvlakken 57..60° rond het nokeind op u 10,7 (3D BAG 56..57°), westvlakken 61° rond u -11,1 (3D BAG 61,7°).
const R=nap(21.38),E=nap(12.5),AE=[10.7,0],AW=[-11.1,0];
const W1=[-11.2,-5.5],S1=[8.9,-5.85],S2=[13.45,-5.0],S3=[16.2,-1.95],N3=[16.35,2.35],N2=[14.2,4.95],N1=[11.2,6.1],W4=[-11.23,5.75],W3=[-16.1,2.66],W2=[-15.95,-2.75];
const NAVE=[W1,S1,S2,S3,N3,N2,N1,W4,W3,W2];
const nave=hull([...NAVE.map(([u,v])=>[u,v,B]),...NAVE.map(([u,v])=>[u,v,E]),[...AE,R],[...AW,R]]);

// Toren (BAG u -3,31..4,43, v -13,32..-5,53; 1,2° gedraaid t.o.v. het schip, hier haaks gezet): drie geledingen die bij de
// banden op NAP +11,2 en +19,6 (foto's) 0,15 m terugspringen, kroonlijst op een kraag van 45° tot NAP +27,7 (AHN 27,6..27,7,
// 3D BAG 27,65; de kroonlijst steekt in het AHN 0,2 m buiten de BAG-muren), daarop een achtzijdige naaldspits (luchtfoto: acht
// graten) van 4,7 m breed tot NAP +47,8 (AHN-DSM: 37,3 op 1,25 m van het hart, top 48,06 met de bol).
const TU0=-3.3,TU1=4.4,TV0=-13.25,TV1=-5.6,TC=[(TU0+TU1)/2,(TV0+TV1)/2];
const trect=d=>rect(TU0+d,TV0+d,TU1-d,TV1-d);
const tband=(z,d0,d1)=>hull([...trect(d0).map(([u,v])=>[u,v,z]),...trect(d1).map(([u,v])=>[u,v,z+.15])]);
const tower=union([prism(trect(0),B,nap(11.2)),tband(nap(11.2),0,.15),prism(trect(.15),nap(11.3),nap(19.6)),tband(nap(19.6),.15,.3),
  prism(trect(.3),nap(19.7),nap(26.3)),hull([...trect(.3).map(([u,v])=>[u,v,nap(26.2)]),...trect(-.2).map(([u,v])=>[u,v,nap(26.7)])]),prism(trect(-.2),nap(26.7),nap(27.7))]);
const SR=2.35/Math.cos(Math.PI/8),spireBase=[];for(let k=0;k<8;k++){const a=Math.PI/8+k*Math.PI/4;spireBase.push([TC[0]+SR*Math.cos(a),TC[1]+SR*Math.sin(a),nap(27.6)])}
const spire=hull([...spireBase,[TC[0],TC[1],nap(47.8)]]);

// Restant van de zuidkapel tussen toren en schip (3D BAG): dwars zadeldak met de nok noord-zuid op u 0,54, NAP +17,35, vlakken
// van 51° en 50°, van de torenwand tot hij in het zuidelijke schipdak verdwijnt.
const southChapel=roofed(rect(TU0,TV1-.2,TU1,-1.5),[[1.254,0,16.67],[-1.18,0,17.99]]);

// Noordkapel (Oenemakapel, BAG u -3,1..4,4, v ..13,1): zadeldak met de nok noord-zuid op u 0,93, NAP +18,05 (3D BAG 18,07..18,14,
// AHN 18), westvlak 54,7° en oostvlak 55,6° (3D BAG), goten NAP +12,35 en +12,97. Noordelijke topgevel met een rand 0,3 m boven
// het dak, schouderstukken op de goot en een topstuk (foto's 1960..2023 uit het noorden).
const CU0=-3.1,CU1=4.4,CV1=13.1,CR=nap(18.05),CRu=.93,CW=1.413,CE=1.46;
const cPlanes=(d=0)=>[[CW,0,18.05+d-CW*CRu],[-CE,0,18.05+d+CE*CRu]];
const chapel=roofed(rect(CU0,5.6,CU1,CV1),cPlanes());
const chapelGable=roofed(rect(CU0,CV1-.5,CU1,CV1),cPlanes(.3));
const chapelPins=[pin(CRu,CV1-.3,CR-.7,CR+.9),pin(CU0+.45,CV1-.3,nap(12.35)-.6,nap(12.35)+.7),pin(CU1-.45,CV1-.3,nap(12.97)-.6,nap(12.97)+.7)];

// Lage aanbouw tussen koor en kapel (BAG u 4,43..10,97 tot v 8,79): lessenaarsdak van NAP +6,8 tegen de muur tot +5,75 (3D BAG
// 6,44 op v 7,0 en 5,74..5,80 op de buitengevel, 20°).
const leanTo=roofed(rect(4.43,5.6,10.97,8.79),[[0,-.376,9.07]]);

// Drie steunberen om het koor (BAG, 0,9..1,0 m), tot NAP +10,6 met een afzaat van 45° naar buiten.
const buttress=(poly,n)=>{const top=nap(10.6),os=poly.map(([u,v])=>u*n[0]+v*n[1]),mx=Math.max(...os);return hull([...poly.map(([u,v])=>[u,v,B]),...poly.map(([u,v],k)=>[u,v,top+mx-os[k]])])};
const buttresses=[buttress([[16.15,-1.98],[17.0,-2.38],[17.37,-1.59],[16.43,-1.14]],[.86,-.5]),buttress([[16.48,1.6],[17.37,1.91],[17.11,2.67],[16.2,2.36]],[.86,.5]),
  buttress([[14.56,4.63],[15.08,5.41],[14.41,5.86],[13.88,5.06]],[.77,.64])];

// Goten van 0,3 m op een kraag (steiler dan 45°) langs schip en kapel.
const gut=([a0,a1],[b0,b1],z,ext=.3)=>{const d=[b0-a0,b1-a1],L=Math.hypot(...d),t=[d[0]/L*ext,d[1]/L*ext],n=[d[1]/L,-d[0]/L],p=[];
  for(const [x,y] of [[a0-t[0],a1-t[1]],[b0+t[0],b1+t[1]]])for(const [o,zz] of [[-.3,z-.85],[.3,z-.2],[.3,z+.1],[-.3,z+.1]])p.push([x+n[0]*o,y+n[1]*o,zz]);return hull(p)};
const gutters=NAVE.map((p,i)=>gut(p,NAVE[(i+1)%NAVE.length],E));
gutters.push(gut([CU0,CV1],[CU0,5.75],nap(12.35)),gut([CU1,5.9],[CU1,CV1],nap(12.97)));

// Westportaal (1716): omlijsting van 2,4 m breed en 0,35 m diep met een fronton tot NAP +8,8 midden op de westwand (foto's).
const edge=(P,Q,f=.5)=>{const d=[Q[0]-P[0],Q[1]-P[1]],L=Math.hypot(...d);return {c:[P[0]+d[0]*f,P[1]+d[1]*f],n:[d[1]/L,-d[0]/L],t:[d[0]/L,d[1]/L]}};
const WF=edge(W3,W2),portal=(()=>{const p=[];for(const s of [-1.2,1.2])for(const dd of [-.4,.35])for(const z of [B,nap(8.0)])p.push([WF.c[0]+WF.t[0]*s+WF.n[0]*dd,WF.c[1]+WF.t[1]*s+WF.n[1]*dd,z]);
  for(const dd of [-.4,.35])p.push([WF.c[0]+WF.n[0]*dd,WF.c[1]+WF.n[1]*dd,nap(8.8)]);return hull(p)})();

let solid=union([nave,tower,spire,southChapel,chapel,chapelGable,...chapelPins,leanTo,...buttresses,...gutters,portal]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP, spitse top (rondbogen als spitse nis).
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const dd of [-.5,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const at=(P,Q,f,...a)=>{const e=edge(P,Q,f);return niche(e.c,e.n,...a)};
const cuts=[];
// Westsluiting (1716): rondboogvenster in de zuidwestwand, deur in het portaal (foto's uit het zuidwesten, 1930..2023).
cuts.push(at(W2,W1,.5,1.7,6.3,10.5));
cuts.push(niche([WF.c[0]+WF.n[0]*.35,WF.c[1]+WF.n[1]*.35],WF.n,1.3,4.4,7.0,.7));
// Schip: twee rondboogvensters per langsgevel tussen westsluiting en toren of kapel.
for(const u of [-8.4,-5.4]){const fS=(u-W1[0])/(S1[0]-W1[0]),fN=(N1[0]-u)/(N1[0]-W4[0]);cuts.push(at(W1,S1,fS,1.6,6.3,10.5),at(N1,W4,fN,1.6,6.3,10.5))}
// Koor: spitsboogvensters in de zuidmuur, de schuine wanden en de oostwand; in de noordmuur boven de aanbouw (foto's 1950..1980
// uit het noordoosten; de zuidkant van het koor is niet gefotografeerd en gespiegeld).
cuts.push(at(W1,S1,(6.7-W1[0])/(S1[0]-W1[0]),1.5,6.3,10.5),at(S2,S3,.5,1.5,6.5,10.8),at(S3,N3,.5,1.4,6.5,10.8),at(N3,N2,.5,1.5,6.5,10.8),at(N1,W4,(N1[0]-8.4)/(N1[0]-W4[0]),1.3,7.1,10.6));
// Toren: zuiddeur, oculus (als spitse nis) en per gevel twee galmgaten.
cuts.push(niche([TC[0],TV0],[0,-1],1.3,4.3,7.0),niche([TC[0],TV0+.15],[0,-1],1.3,14.9,16.3));
for(const s of [-1.1,1.1])cuts.push(niche([TC[0]+s,TV0+.3],[0,-1],1.0,22.8,25.0),niche([TC[0]+s,TV1-.3],[0,1],1.0,22.8,25.0),
  niche([TU0+.3,TC[1]+s],[-1,0],1.0,22.8,25.0),niche([TU1-.3,TC[1]+s],[1,0],1.0,22.8,25.0));
// Noordkapel: drie spaarvelden in de topgevel, deur in het middelste, venstertje in de top; zijvensters (rond in de westwand,
// spits in de oostwand); deur in de aanbouw.
for(const u of [CRu-2.25,CRu,CRu+2.25])cuts.push(niche([u,CV1],[0,1],1.8,7.4,12.6,.3));
cuts.push(niche([CRu,CV1],[0,1],1.3,3.9,6.5,.6),niche([CRu,CV1],[0,1],.6,15.4,16.5,.3));
cuts.push(niche([CU0,10.2],[-1,0],1.4,5.3,8.6),niche([CU1,10.8],[1,0],1.3,6.0,10.4),niche([7.6,8.79],[0,1],1.0,3.9,5.6,.3));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());

// Maaiveldpunten 0,6..0,9 m buiten de muren: langs beide langsgevels, voor de kapel, de aanbouw, de toren, de west- en oostwand.
const groundSamplePoints=[[-9,-6.3],[-5,-6.3],[7,-6.6],[12,-5.9],[-9,6.5],[-5.5,6.6],[-1,13.9],[3,13.9],[8,9.5],[0.5,-14.0],[17.0,0],[-16.8,0]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Martinuskerk Wirdum',origin:O,xAxis:axis,groundOffsetMetres:-.25,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0080100000346308'],
  description:'Sint-Martinuskerk (13e/14e eeuw, westelijke vergroting 1716, toren 1806) in Wirdum, Hôf 14: eenbeukige kerk onder een schilddak met vijfzijdig koor en driezijdige westsluiting, steunberen om het koor, noordkapel met topgevel en spaarvelden, lage aanbouw, westportaal, vensters als nissen; toren met banden, kroonlijst en achtzijdige naaldspits; X langs de nok naar het koor (oost), Y naar het noorden, oorsprong op RD 182905,00, 573771,90 op de noklijn, z = 0 op NAP +3,9.',
  realWorld:{groundNapM:NAP,naveRidgeNapM:21.38,naveEavesNapM:12.5,chapelRidgeNapM:18.05,southChapelRidgeNapM:17.35,leanToNapM:[5.75,6.8],towerCorniceNapM:27.7,spirePeakNapM:47.8,
    churchM:[32.4,11.9],towerM:[7.7,7.65],spireWidthM:4.7,built:'kern en noordkapel 13e/14e eeuw, westelijke vergroting 1716, toren 1806',bagBouwjaar:1275,rijksmonument:18256},
  sources:['https://nl.wikipedia.org/wiki/Sint-Martinuskerk_(Wirdum)','https://fy.wikipedia.org/wiki/Sint-Martinustsjerke_(Wurdum)','https://www.reliwiki.nl/index.php/Wirdum,_Hof_14_-_Sint_Martinuskerk',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/18256','https://commons.wikimedia.org/wiki/Category:Sint-Martinuskerk,_Wirdum','https://www.openstreetmap.org/way/291955185',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0080100000346308','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
