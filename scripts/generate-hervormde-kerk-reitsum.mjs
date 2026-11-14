import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde kerk Reitsum (Flieterpen, rijksmonument 15640): driezijdig gesloten zaalkerk uit 1738 op een terp, in 1874
// voorzien van een houten geveltoren op de westgevel (vierkante lantaarn met klokken en galmgaten onder een kroonlijst,
// achtkante ingesnoerde spits) en in 1881 van een noordelijke aanbouw onder een schilddak waarvan de nok op de nok van
// het schip aansluit. In de hoek tussen westgevel en aanbouw een laag portaal met lessenaarsdak. Alles is één BAG-pand:
// 1722100000002689.
// Stelsel: u oost langs de nok van het schip (RD 5,55° vanaf oost, uit de BAG-gevels en de nok in het AHN-DSM), v noord;
// u = 0 / v = 0 op RD 188507,0 / 592906,5; z boven maaiveld NAP +3,9 m (AHN-DTM 4,0..4,3 langs west-, zuid- en noordzijde,
// 3,8 aan de oostkant).
// De BAG-contour legt de noordgevel van het schip op v 3,16 en de aanbouw tussen u -4,03 en 2,97 tot v 10,15; het AHN-DSM
// (nokken, dakvlakken en dakranden) en de luchtfoto leggen het schip en de aanbouw circa 0,8 m verder naar het noorden en
// de aanbouw circa 0,4 m verder naar het westen. Het model volgt de metingen: noordgevel schip v 4,0, nok v 0,275.
const slug='hervormde-kerk-reitsum',B=-.6,NAP=3.9,O=[188507.0,592906.5],axis=[.995312,.096714];
const nap=z=>z-NAP;
const roofed=(poly,planes,z=40,s=null)=>{s=s??prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak boven een gevel met uitwendige normaal n op afstand d (n·p = d), goot op hoogte E, helling s: z = E + s (d - n·p).
const face=([nx,ny],d,E,s)=>[-s*nx,-s*ny,E+s*d];

// Schip: zuidgevel v -3,45 (BAG), noordgevel v 4,0 (AHN), westgevel u -8,35 (BAG). Dak (AHN-DSM, dakvlakken u -4..5,5):
// helling 1,36 per m (53,7°), nok NAP +13,3 m op v 0,275, goot NAP +8,23 (3D BAG 8,22..8,26 aan de zuidkant).
const UW=-8.35,VS=-3.45,VN=4.0,C=(VS+VN)/2,W=(VN-VS)/2,S=1.36,ZR=nap(13.3),E=ZR-S*W;
// Driezijdige oostsluiting (BAG): oostzijde u 8,96, 2,4 m breed, twee schuine zijden onder 45°. Schilden vanuit het eind
// van de nok op u 6,0 (3D BAG 6,0..6,3; AHN-vlakfit van het oostschild 58°).
const UE=8.96,H=1.2,UD=UE-(W-H),R=[6.0,C],R2=Math.SQRT1_2;
const FAC=[[[R2,-R2],R2*(UE-(C-H))],[[1,0],UE],[[R2,R2],R2*(UE+(C+H))]];
const slopeTo=([nx,ny],d)=>(ZR-E)/(d-(nx*R[0]+ny*R[1]));
let body=prism(rect(UW,VS,UE,VN),B,40);
for(const [[nx,ny],d] of [FAC[0],FAC[2]])body=body.trimByPlane([-nx,-ny,0],-d);
const nave=roofed(null,[face([0,-1],-VS,E,S),face([0,1],VN,E,S),...FAC.map(([n,d])=>face(n,d,E,slopeTo(n,d)))],40,body);
const apseV=[[UD,VS],[UE,C-H],[UE,C+H],[UD,VN]];

// Aanbouw van 1881 (AHN-DSM en luchtfoto): u -4,4..2,97, noordgevel v 10,85, schilddak met de nok op u -0,9 tot het schip
// (NAP +13,3, gelijk aan de nok van het schip) en een schild naar het noorden; goten circa NAP +9,0 (vlakfit 9,2 west,
// 8,7 oost, 9,0 noord), hellingen 51°, 48° en 52° (AHN 50°, 49° en 52°).
const AW=-4.4,AE=2.97,AN=10.85,AU=-.9,ARN=7.5,EA=nap(9.0);
const annex=roofed(rect(AW,1,AE,AN),[face([-1,0],-AW,EA,(ZR-EA)/(AU-AW)),face([1,0],AE,EA,(ZR-EA)/(AE-AU)),face([0,1],AN,EA,(ZR-EA)/(AN-ARN))]);

// Portaal in de hoek tussen westgevel en aanbouw (BAG v tot 4,75, AHN dakrand tot circa 5,3): lessenaarsdak van NAP +6,6
// aan het schip naar +6,0 aan de buitenkant, deur in de westgevel.
const PN=5.0,porch=roofed(rect(UW,VN-.1,AW+.05,PN),[[0,-.6,nap(6.6)+.6*VN]]);

// Westgevel met opstaande rand (foto's): rollaag 0,4 m boven het dak, 0,4 m dik, aan de top vlak onder de lantaarn, en
// schouderstukken op de hoeken tot circa 1,2 m boven de goot.
const gableEdge=(()=>{const pts=[],t=(ZR-E-.4)/S;for(const u of [UW,UW+.4])for(const [v,z] of [[VS,B],[VS,E+.4],[C-W+t,ZR],[C+W-t,ZR],[VN,E+.4],[VN,B]])pts.push([u,v,z]);return hull(pts)})();
const shoulders=[prism(rect(UW-.1,VS-.1,UW+.5,VS+.8),B,E+1.2),prism(rect(UW-.1,VN-.8,UW+.5,VN+.1),B,E+1.2)];

// Geveltoren (1874): houten lantaarn op de nok direct achter de westgevel (AHN: u -8,25..-6,0, v -0,75..1,75 tot NAP
// +15,0), lijst met een onderkant van 45°, achtkante spits met vier hoekschilden (foto's), top NAP +18,25 (uit foto's
// geschat: spits 1,4 maal de breedte van de lantaarn; windvaan en makelaar weggelaten).
const LU0=-8.2,LU1=-6.0,LC=(LU0+LU1)/2,LH=1.1,LT=nap(14.75),LK=nap(15.05),ST=nap(18.25);
const lantern=prism(rect(LU0,C-LH,LU1,C+LH),6,LT);
const cornice=hull([...rect(LU0-.25,C-LH-.25,LU1+.25,C+LH+.25).flatMap(([u,v])=>[[u,v,LT],[u,v,LK]]),...rect(LU0,C-LH,LU1,C+LH).map(([u,v])=>[u,v,LT-.25])]);
const oct=Array.from({length:8},(_,k)=>{const a=(k+.5)*Math.PI/4,r=.75/Math.cos(Math.PI/8);return [LC+r*Math.cos(a),C+r*Math.sin(a),LK+.5]});
const spire=hull([...rect(LC-.9,C-.9,LC+.9,C+.9).map(([u,v])=>[u,v,LK]),...oct,[LC,C,ST]]);

// Bakgoten (foto's: witte goot op klossen, circa 0,3 m uit de gevel): kraag van 47° langs elke goot.
const gutter=(P,Q,n,E,e0=.3,e1=.3)=>{const d=[Q[0]-P[0],Q[1]-P[1]],L=Math.hypot(...d),t=[d[0]/L,d[1]/L],pts=[];
  for(const [e,p] of [[-e0,P],[e1,Q]]){const b=[p[0]+t[0]*e,p[1]+t[1]*e];for(const [dn,z] of [[-.3,E-.85],[.3,E-.2],[.3,E+.1],[-.3,E+.1]])pts.push([b[0]+n[0]*dn,b[1]+n[1]*dn,z])}
  return hull(pts)};
const gutters=[gutter([UW,VS],apseV[0],[0,-1],E,0),gutter([AE,VN],apseV[3],[0,1],E,0),gutter([UW+.4,VN],[AW,VN],[0,1],E,0,0)];
for(let k=0;k<3;k++)gutters.push(gutter(apseV[k],apseV[k+1],FAC[k][0],E));
gutters.push(gutter([AW,VN],[AW,AN],[-1,0],EA,0),gutter([AE,VN],[AE,AN],[1,0],EA,0),gutter([AW,AN],[AE,AN],[0,1],EA));

let solid=union([nave,annex,porch,gableEdge,...shoulders,lantern,cornice,spire,...gutters]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1. Spitse top (50°) of rechte bovenkant met een
// plafond van 45° naar binnen, zodat elke nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35,pointed=true)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.3,0,depth]){const prof=pointed?[[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]]:[[-r,z0],[r,z0],[r,z1-Math.max(0,dd)],[-r,z1-Math.max(0,dd)]];
    for(const [s,z] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z])}return hull(pts)};
const E_=[1,0],W_=[-1,0],N_=[0,1],S_=[0,-1],cuts=[];
// Westgevel (foto's): twee grote spitsboogvensters (circa 1,5 × 3,1 m), rondboogdeur in het midden en een halfrond venster
// in de top.
for(const v of [C-2.1,C+2.1])cuts.push(niche([UW,v],W_,1.5,1.3,4.4));
cuts.push(niche([UW,C],W_,1.1,0,2.5),niche([UW,C],W_,1.5,5.6,6.6));
// Zuidgevel: twee smalle spitsboogvensters in het westdeel, twee bredere in het oostdeel (foto's).
for(const u of [-5.6,-2.6])cuts.push(niche([u,VS],S_,.9,1.7,4.0));
for(const u of [.6,4.0])cuts.push(niche([u,VS],S_,1.3,1.4,4.1));
// Noordgevel tussen aanbouw en sluiting, en een venster in elke zijde van de sluiting.
cuts.push(niche([4.7,VN],N_,1.2,1.4,4.0));
for(let k=0;k<3;k++){const [P,Q]=[apseV[k],apseV[k+1]];cuts.push(niche([(P[0]+Q[0])/2,(P[1]+Q[1])/2],FAC[k][0],k===1?1.1:1.3,1.4,4.1))}
// Aanbouw: west groot spitsboogvenster en deur, oost een hoog venster bij het schip en twee hoge vensters, noord twee
// vensters (noordgevel geschat).
cuts.push(niche([AW,7.3],W_,1.6,1.2,4.6),niche([AW,9.6],W_,1.0,0,2.3));
cuts.push(niche([AE,5.0],E_,1.2,1.0,4.6));for(const v of [7.6,9.6])cuts.push(niche([AE,v],E_,1.2,3.2,4.7));
for(const u of [-2.6,1.2])cuts.push(niche([u,AN],N_,1.2,1.4,4.4));
// Portaal: deur in de westgevel.
cuts.push(niche([UW,(VN+PN)/2+.05],W_,.7,0,1.9,.3,false));
// Lantaarn: galmgat met wijzerplaat eronder op de west-, zuid- en noordzijde, alleen een galmgat aan de oostzijde.
for(const [c,n] of [[[LU0,C],W_],[[LC,C-LH],S_],[[LC,C+LH],N_],[[LU1,C],E_]]){cuts.push(niche(c,n,.6,nap(14.0),nap(14.6),.25));if(n!==E_)cuts.push(niche(c,n,.7,nap(13.35),nap(13.95),.2,false))}
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels langs beide langsgevels, de sluiting, de aanbouw en de westgevel.
const gp=[[-6,-4.3],[-1,-4.3],[4,-4.3],[8.4,-2.9],[9.8,C],[8.4,3.5],[4.7,4.8],[3.8,7.5],[-.7,11.7],[-5.2,8],[-6.3,5.8],[-9.2,-1.5],[-9.2,2]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Hervormde kerk Reitsum',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.1722100000002689'],description:'Driezijdig gesloten zaalkerk uit 1738 onder een zadeldak van 54° met schilden boven de sluiting, bakgoten en spitsboogvensters, een westgevel met opstaande rand en schouderstukken, een houten geveltoren uit 1874 (lantaarn met lijst, galmgaten en wijzerplaten, achtkante spits), een noordelijke aanbouw uit 1881 onder een schilddak en een portaal in de hoek; oorsprong op de as van het schip, X-as oost langs de nok.',realWorld:{groundNapM:NAP,naveRidgeNapM:13.3,naveEaveNapM:+(E+NAP).toFixed(2),naveRoofPitchDeg:53.7,annexRidgeNapM:13.3,annexEaveNapM:9.0,lanternCorniceNapM:15.05,spireTopNapM:18.25,naveM:[UE-UW,VN-VS],annexM:[AE-AW,AN-VN],lanternM:[LU1-LU0,2*LH],built:1738,tower:1874,annex:1881},sources:['https://nl.wikipedia.org/wiki/Hervormde_kerk_(Reitsum)','https://www.wikidata.org/wiki/Q1845432','https://monumentenregister.cultureelerfgoed.nl/monumenten/15640','https://commons.wikimedia.org/wiki/Category:Hervormde_kerk,_Reitsum','https://www.openstreetmap.org/way/302057720','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1722100000002689','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
