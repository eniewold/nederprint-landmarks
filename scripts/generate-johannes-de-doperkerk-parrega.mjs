import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Johannes de Doperkerk Parrega (Kerkbuurt 3, rijksmonument 39421): middeleeuwse kerk (circa 1300, tuf en baksteen) op een
// omgracht kerkhof. Bakstenen schip onder een zadeldak met een vijfzijdige oostsluiting (vijf zijden van een tienhoek, met
// lisenen op de hoeken) en een zware westtoren met een rechtopgaand zadeldak: topgevels west en oost met een blokje op de
// top, galmgaten (drie in de lange zijden, twee in de topgevelzijden) en in de westgevel een spitsboognis met venster.
// Tegen de noordkant van de toren een laag portaal met lessenaarsdak. De BAG noemt bouwjaar 1921; Reliwiki en het register
// noemen de kerk middeleeuws. Alles is één BAG-pand: 0710100000155604.
// Stelsel: u oost langs de nok van het schip (RD -9,2° vanaf oost, uit de BAG-gevels, de nokken van schip en toren in de 3D BAG
// en het AHN-DSM), v noord; u = 0 / v = 0 op RD 161059,02 / 559082,93 (hart van het schip, 0,93 m west van de westgevel van
// het schip, dus in de toren); z boven maaiveld NAP +1,5 m (AHN-DTM 1,5..1,8 langs het schip, 1,0..1,3 rond de toren).
const slug='johannes-de-doperkerk-parrega',B=-.6,NAP=1.5,O=[161059.02,559082.93],axis=[.987136,-.159881];
const roofed=(poly,planes,z=40,s=null)=>{s=s??prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-NAP;

// Schip (BAG): langsgevels v -5,965 / 5,965, westgevel u 0,93. Dak (AHN-DSM, vlakfit over u 4..19): helling 1,30 en 1,35 per m
// (53°), nok NAP +14,75 m; 3D BAG 52..53°.
const W=5.965,UW=.93,S=1.33,RN=nap(14.75),EN=RN-S*W;
// Oostsluiting: vijf zijden van een tienhoek (normalen 72, 36, 0, -36, -72° op de as; luchtfoto en de drie dakvlakken in de
// 3D BAG), middelpunt u 21,25 (cirkel door de BAG-boog), apothema 5,95 m: oostgevel u 27,2 (BAG 27,21, AHN 27,0..27,5).
// Het dak van de sluiting heeft dezelfde helling als het schip vanuit het eind van de nok (AHN: 14,3 bij u 21,5, 7,9 bij u 26,5).
const CU=21.25,A=5.95,FAC=[72,36,0,-36,-72].map(d=>[Math.cos(d*Math.PI/180),Math.sin(d*Math.PI/180)]);
let body=prism(rect(UW,-W,CU+A+1,W),B,40);
for(const [nx,ny] of FAC)body=body.trimByPlane([-nx,-ny,0],-(A+nx*CU));
const naveRoof=[[0,-S,RN],[0,S,RN],...FAC.map(([nx,ny])=>[-S*nx,-S*ny,RN+S*nx*CU])];
const nave=roofed(null,naveRoof,40,body);
// Hoekpunten van de sluiting (snijpunten van opeenvolgende wanden: langsgevel, vijf zijden, langsgevel).
const lines=[[0,1,W],...FAC.map(([nx,ny])=>[nx,ny,A+nx*CU]),[0,-1,W]];
const meet=([a1,b1,c1],[a2,b2,c2])=>{const d=a1*b2-a2*b1;return [(c1*b2-c2*b1)/d,(a1*c2-a2*c1)/d]};
const apseV=lines.slice(1).map((l,k)=>meet(lines[k],l));

// Toren (BAG en AHN): u -5,5..1,95 (oostgevel in het AHN tussen 1,8 en 2,0, boven het schipdak), v -3,7..3,7. Zadeldak
// oost-west, helling 1,71 per m (60°, AHN-vlakfit; 3D BAG 59..60°), nok NAP +28,87, goot NAP +22,5 (3D BAG 22,4..22,9).
const TW=-5.5,TE=1.95,TV=3.7,ST=1.71,RT=nap(28.87),ET=RT-ST*TV,TC=(TW+TE)/2;
const tower=roofed(rect(TW,-TV,TE,TV),[[0,-ST,RT],[0,ST,RT]]);
// Topgevels met een opstaande rand (foto's) en een blokje op de top (AHN NAP +29,3 boven beide topgevels).
const gable=(face,inward)=>{const pts=[];for(const t of [face,face-inward*.45])for(const [s,z] of [[-TV,ET-.5],[-TV,ET+.25],[0,RT+.25],[TV,ET+.25],[TV,ET-.5]])pts.push([t,s,z]);return hull(pts)};
const apexBlock=(face,inward)=>prism(rect(Math.min(face,face-inward*.9),-.45,Math.max(face,face-inward*.9),.45),RT-1.2,nap(29.4));

// Portaal tegen de noordkant van de toren (BAG u -3,78..0,93, v tot 5,92; 3D BAG lessenaarsdak NAP +4,1 aan de toren,
// +3,3 aan de buitenkant): deur in de westgevel.
const PV=5.785,porch=roofed(rect(-3.78,TV-.1,UW+.05,PV),[[0,-(4.12-3.26)/(PV-TV),nap(4.12)+(4.12-3.26)/(PV-TV)*TV]]);

// Bakgoten (foto's: witte goot die circa 0,3 m uitsteekt): kraag van 47° langs elke goot van schip, sluiting en toren.
const gutter=(P,Q,n,E,e0=.3,e1=.3)=>{const d=[Q[0]-P[0],Q[1]-P[1]],L=Math.hypot(...d),t=[d[0]/L,d[1]/L],pts=[];
  for(const [e,p] of [[-e0,P],[e1,Q]]){const b=[p[0]+t[0]*e,p[1]+t[1]*e];for(const [dn,z] of [[-.3,E-.85],[.3,E-.2],[.3,E+.1],[-.3,E+.1]])pts.push([b[0]+n[0]*dn,b[1]+n[1]*dn,z])}
  return hull(pts)};
const EA=RN-S*A,gutters=[gutter([UW,W],apseV[0],[0,1],EN,0),gutter([UW,-W],apseV[5],[0,-1],EN,0)];
for(let k=0;k<5;k++)gutters.push(gutter(apseV[k],apseV[k+1],FAC[k],EA));
gutters.push(gutter([TW,TV],[TE,TV],[0,1],ET),gutter([TW,-TV],[TE,-TV],[0,-1],ET));
// Lisenen op de hoeken van de sluiting en de overgang naar het schip (foto's: 0,7 m breed, circa 0,3 m voor de gevel).
const lisene=(p,n)=>{const t=[-n[1],n[0]],pts=[];for(const s of [-.35,.35])for(const dn of [-.3,.3])for(const z of [B,EA-.9])pts.push([p[0]+t[0]*s+n[0]*dn,p[1]+t[1]*s+n[1]*dn,z]);return hull(pts)};
const lisenes=[];for(let k=0;k<6;k++){const a=k===0?[0,1]:FAC[k-1],b=k===5?[0,-1]:FAC[k],m=[a[0]+b[0],a[1]+b[1]],l=Math.hypot(...m);lisenes.push(lisene(apseV[k],[m[0]/l,m[1]/l]))}

let solid=union([nave,tower,gable(TW,-1),gable(TE,1),apexBlock(TW,-1),apexBlock(TE,1),porch,...gutters,...lisenes]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1. Spitse top (50°) of rechte bovenkant met een
// plafond van 45° naar binnen, zodat elke nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35,pointed=false)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.3,0,depth]){const prof=pointed?[[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]]:[[-r,z0],[r,z0],[r,z1-Math.max(0,dd)],[-r,z1-Math.max(0,dd)]];
    for(const [s,z] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z])}return hull(pts)};
const E_=[1,0],W_=[-1,0],N_=[0,1],S_=[0,-1],cuts=[];
// Toren: galmgaten (foto's: rondbogen van circa 0,8 × 2,4 m op 15..17,4 m), drie in de noord- en zuidgevel, twee in de west-
// en oostgevel; de oostgevel alleen boven het schipdak.
for(const [v,n] of [[TV,N_],[-TV,S_]])for(const k of [-1,0,1])cuts.push(niche([TC+k*1.05,v],n,.8,15,17.4,.35,true));
for(const [u,n] of [[TW,W_],[TE,E_]])for(const k of [-.6,.6])cuts.push(niche([u,k],n,.8,15,17.4,.35,true));
// Westgevel: venster in de topgevel, twee vensters op 11 en 7,5 m en een spitsboognis met venster (circa 2,7..6,1 m).
cuts.push(niche([TW,0],W_,.6,22.2,23.6,.35,true),niche([TW,0],W_,.6,10.4,11.8,.35,true),niche([TW,0],W_,.6,6.9,8.5,.35,true));
cuts.push(niche([TW,0],W_,1.4,2.7,6.1,.3,true),niche([TW,0],W_,.6,3.2,4.7,.65,true));
// Noordgevel van de toren: venster op 11 m (foto's); zuidgevel: wijzerplaat boven de galmgaten blijft vlak.
cuts.push(niche([TC,TV],N_,.6,10.4,11.8,.35,true));
// Schip: vier hoge rondboogvensters in de zuidgevel, drie in de noordgevel (foto's, circa 0,9 × 3 m), de deur met een venster
// erboven in de zuidgevel naast de toren.
for(const u of [8,11.8,15.6,19.4])cuts.push(niche([u,-W],S_,.9,1.6,4.6,.35,true));
for(const u of [7,11.5,16])cuts.push(niche([u,W],N_,.9,1.6,4.6,.35,true));
cuts.push(niche([3.8,-W],S_,1.3,0,2.6,.35),niche([3.8,-W],S_,.7,3.2,4.4,.35,true));
// Sluiting: grote rondboogvensters (circa 1,3 × 3,4 m) in de vier schuine zijden, de oostzijde blind.
for(const k of [0,1,3,4]){const [nx,ny]=FAC[k];cuts.push(niche([CU+A*nx,A*ny],[nx,ny],1.3,1.3,4.7,.35,true))}
// Portaal: deur in de westgevel.
cuts.push(niche([-3.78,4.75],W_,.9,0,2.1,.3));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels langs beide langsgevels, de sluiting, de toren en het portaal.
const gp=[[3,-6.8],[10,-6.8],[17,-6.8],[3,6.8],[10,6.8],[17,6.8],[24.5,-5],[27.9,0],[24.5,5],[-2,-4.5],[-6.3,0],[-1.5,6.5]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Johannes de Doperkerk Parrega',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0710100000155604'],description:'Middeleeuwse dorpskerk met een schip onder een zadeldak van 53° en een vijfzijdige oostsluiting met lisenen, rondboogvensters en bakgoten, en een westtoren met een rechtopgaand zadeldak van 60°, topgevels met opstaande rand, galmgaten, een spitsboognis in de westgevel en een portaal aan de noordkant; oorsprong op de as van het schip in de toren, X-as oost langs de nok.',realWorld:{groundNapM:NAP,naveRidgeNapM:14.75,naveEaveNapM:+(EN+NAP).toFixed(2),naveRoofPitchDeg:53,towerRidgeNapM:28.87,towerEaveNapM:+(ET+NAP).toFixed(2),towerTopNapM:29.4,towerRoofPitchDeg:60,naveM:[+(CU+A-UW).toFixed(2),2*W],towerM:[TE-TW,2*TV],built:'circa 1300'},sources:['https://reliwiki.nl/index.php/Parrega,_Kerkbuurt_3_-_Johannes_de_Doperkerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/39421','https://commons.wikimedia.org/wiki/Category:Johannes_de_Doperkerk,_Parrega','https://www.openstreetmap.org/way/293329567','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0710100000155604','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
