import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Gereformeerde Kerk (Anna Tsjerke) Winsum, Spannumerdyk 5 (gemeente Waadhoeke): zaalkerk uit 1890-1891 van W. Th. Nauta
// (Hijlaard), in 1971 verbouwd en gemoderniseerd. Sindsdien: geen toren meer maar een vlakke westgevel met een iets
// vooruitspringend middendeel, een groot wit kruis en op de top een gemetselde (nu rood beklede) klokkenstoel met een open wit
// stalen frame; zadeldak van 44,5° met een schild aan de oostkant, een driehoekig dakkapelletje op elk dakvlak, rondboogvensters
// in de zuidgevel. Rondom aan de west- en noordkant platte aanbouwen uit 1971 (twee hoogtes) met witte boeiboorden, met een
// ingangsportaal met donkere luifel midden voor de westgevel. Alles is BAG-pand 0140100000167649 plus het afgesplitste deel
// 1949100011084492 (platte aanbouw aan de noordkant, zelfde dak).
// Stelsel: u langs de nok naar het oosten (RD -25,0° vanaf oost, uit de BAG-gevels en de nok in de 3D BAG), v haaks naar het
// noorden; (u, v) = (0, 0) op RD 171235,97 / 573506,38 (BAG-hoek: zuidgevel van de kerkzaal tegen de zuidwestaanbouw).
// De oorsprong van het model ligt midden in de kerkzaal op (u, v) = (4,85, 4,18); z boven NAP +0,62 (laagste AHN-DTM rondom:
// 0,58 aan de zuidkant, 0,66..0,86 aan de oostkant, 1,0 op het plein aan de westkant).
const slug='gereformeerde-kerk-winsum',B=-.3,G=.62,U0=4.85,V0=4.18,O=[171242.132,573508.119],axis=[.906308,-.422618];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-G;

// Kerkzaal (BAG/3D BAG): u -3,3 (westgevel) .. 13,0 (oostgevel), v 0 .. 8,36. Nok op v 4,18, NAP +10,45 (AHN-DSM 10,2..10,5,
// 3D BAG 10,51), van de westgevel tot u 9,7 (3D BAG); helling 0,98 per m (44,4°, AHN en 3D BAG 44,5°), goot NAP +6,35.
// Oostschild van 51° (3D BAG 51,6°) van de nok op u 9,7 naar de oostgevel.
const S=.98,R=nap(10.45),VC=4.18,UW=-3.3,UE=13,VS=0,VN=8.36,UH=9.7,E=R-S*VC,SH=(R-E)/(UE-UH);
const sideP=(d=0)=>[[0,S,R+d-S*VC],[0,-S,R+d+S*VC]];
const hipP=(d=0)=>[[-SH,0,R+d+SH*UH]];
const nave=roofed(rect(UW,VS,UE,VN),[...sideP(),...hipP()]);
// Westgevel steekt 0,2 m boven de pannen uit (foto's 2013-2023: gemetselde gevelrand), met een middendeel van 3,4 m breed dat
// 0,25 m voor de gevel ligt (verticale schaduwlijnen op de foto's van 2017 en 2023).
const gableRim=roofed(rect(UW,VS,UW+.5,VN),sideP(.2));
const RW=1.7,risalit=roofed(rect(UW-.25,VC-RW,UW+.3,VC+RW),sideP(.2));
// Klokkenstoel op de top: blok van 2,2 x 1,6 m tot NAP +13,0 (3D BAG 13,1..13,3, AHN-DSM 12,9; foto's: 2,2 m boven de top,
// zo breed als een kwart van de gevel). Het open stalen frame erop (staanders < 0,2 m) is weggelaten.
const belfry=prism(rect(UW-.25,VC-1.1,UW+1.6,VC+1.1),nap(9),nap(13.0));
// Bakgoten met witte boeiboord langs de langsgevels en het oostschild: kraag van 47° tot 0,3 m buiten de muur.
const gut=([a0,a1],[b0,b1],n)=>{const p=[];for(const [x,y] of [[a0,a1],[b0,b1]])for(const [d,z] of [[-.3,E-.85],[.3,E-.2],[.3,E+.1],[-.3,E+.1]])p.push([x+n[0]*d,y+n[1]*d,z]);return hull(p)};
const gutters=[gut([UW+.5,VS],[UE,VS],[0,-1]),gut([UW+.5,VN],[UE,VN],[0,1]),gut([UE,VS],[UE,VN],[1,0])];
// Driehoekige dakkapelletjes, een op elk dakvlak bij de westgevel (foto 2017 zuidkant, ansichtkaart jaren 70 noordkant):
// 1,2 m breed, top 0,8 m boven het dakvlak, voorkant 2,2 m binnen de goot.
const dormer=(u,side)=>{const vf=VC+side*(VC-2.0),zf=R-S*Math.abs(vf-VC),zt=zf+.8,vb=VC+side*(R-zt)/S;
  return hull([[u-.6,vf,zf-.6],[u+.6,vf,zf-.6],[u-.6,vf,zf],[u+.6,vf,zf],[u,vf,zt],[u,vb,zt],[u,vb,zt-.8]])};
const dormers=[dormer(1.0,-1),dormer(1.0,1)];

// Platte aanbouwen uit 1971 (3D BAG, AHN-DSM): dak NAP +4,0 rondom de west- en noordkant (zuidwestblok, strook voor de
// westgevel, strook langs het hoge blok, noordstrook met het afgesplitste pand), en een hoger blok NAP +5,3 tegen de
// noordgevel van de kerkzaal (AHN 5,2..5,3, 3D BAG 5,22).
const A=nap(4.0),BH=nap(5.3);
const lowRects=[[-5.58,-4.43,-.35,0],[-5.58,0,UW+.1,VN+.1],[-5.58,VN,-1.2,20.84],[-2.54,17.85,UE,24.37]];
const low=union(lowRects.map(([a,b,c,d])=>prism(rect(a,b,c,d),B,A)));
const high=prism(rect(-1.2,VN-.1,UE,17.85),B,BH);
// Ingangsportaal midden voor de westgevel (BAG u -7,32..-5,55, v 2,71..5,62) onder een donkere luifel.
const porch=prism(rect(-7.32,2.71,-5.5,5.62),B,A);
// Witte boeiboorden (donker bij het portaal): 0,25 m buiten de gevel op een kraag van 45°.
const edge=([x0,y0,x1,y1],z,o=.25)=>hull([...rect(x0,y0,x1,y1).map(([x,y])=>[x,y,z-.6]),...rect(x0-o,y0-o,x1+o,y1+o).flatMap(([x,y])=>[[x,y,z-o-.1],[x,y,z]])]);
const edges=[...lowRects.map(r=>edge(r,A)),edge([-1.2,VN,UE,17.85],BH),edge([-7.32,2.71,-5.5,5.62],A,.35)];

let solid=union([nave,gableRim,risalit,belfry,...gutters,...dormers,low,high,porch,...edges]);

// Wit kruis op het middendeel (foto's 2017, 2023): staander 3,35 m van NAP +5,05 tot +8,4, armen 1,8 m breed op NAP +7,35..7,75;
// balken 0,4 m breed (in het echt ca. 0,3 m), 0,2 m voor de gevel met een ondervlak van 45°.
const XF=UW-.25,bar=(v0,v1,z0,z1)=>hull([[XF+.05,v0,z0],[XF+.05,v1,z0],[XF+.05,v0,z1],[XF+.05,v1,z1],[XF-.2,v0,z0+.2],[XF-.2,v1,z0+.2],[XF-.2,v0,z1],[XF-.2,v1,z1]]);
solid=union([solid,bar(VC-.2,VC+.2,nap(5.05),nap(8.4)),bar(VC-.9,VC+.9,nap(7.35),nap(7.75))]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP; boog als spitse top (50°), rechthoekig venster
// met een bovenkant onder 50° naar binnen, zodat de nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const win=(c,n,w,z0,z1,depth=.3)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const [dd,zt] of [[-.3,z1+.36],[depth,z1-1.2*depth]])for(const [s,z] of [[-r,z0],[r,z0],[r,zt],[-r,zt]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const N_=[0,1],S_=[0,-1],E_=[1,0],W_=[-1,0],cuts=[];
// Zuidgevel: vijf rondboogvensters op 2,8 m, toppen 0,8 m onder de goot (foto's 2013, 2017, 2023).
for(const u of [.6,3.4,6.2,9.0,11.8])cuts.push(niche([u,VS],S_,1.3,2.0,5.55));
// Oostgevel: twee rondboogvensters (geschat, geen foto van de oostkant).
for(const v of [2.3,6.06])cuts.push(niche([UE,v],E_,1.3,2.0,5.55));
// Ingangsportaal: dubbele deur met glas in de westgevel, glazen zijlichten in de korte zijgevels (foto 2013).
cuts.push(win([-7.32,4.165],W_,1.6,.75,2.95),win([-6.4,2.71],S_,.9,.75,2.95),win([-6.4,5.62],N_,.9,.75,2.95));
// Westgevel van de aanbouwen: groot raam in het zuidwestblok, drie kleine vensters en een deur ten noorden van het portaal
// (foto's 2017, 2023), raam in de zuidgevel van het zuidwestblok.
cuts.push(win([-5.58,-.4],W_,2.6,1.4,3.3),win([-5.58,7.7],W_,.6,2.3,2.9),win([-5.58,8.9],W_,.6,2.3,2.9),win([-5.58,10.1],W_,.6,2.3,2.9),
  win([-5.58,13.0],W_,1.0,.75,2.95),win([-2.9,-4.43],S_,2.4,1.4,3.3));
solid=solid.subtract(union(cuts)).translate([-U0,-V0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels rondom (plein aan de west- en noordkant, gras aan de zuid- en oostkant).
const gp=[[-8.0,4.2],[-6.3,-2],[-6.3,12],[-6.3,18],[-3,-5.1],[3,-.9],[9,-.8],[13.8,2],[13.8,12],[13.8,21],[5,25.1],[-4,21.6]].map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Gereformeerde Kerk Winsum',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0140100000167649','NL.IMBAG.Pand.1949100011084492'],description:'Zaalkerk uit 1891 (W. Th. Nauta), in 1971 verbouwd: zadeldak van 44,5° met oostschild, vlakke westgevel met middendeel, wit kruis en klokkenstoel op de top, rondboogvensters in de zuidgevel, platte aanbouwen in twee hoogtes rondom de west- en noordkant met ingangsportaal; oorsprong midden in de kerkzaal, X-as oostzuidoost langs de nok.',realWorld:{groundNapM:G,eaveNapM:+(E+G).toFixed(2),ridgeNapM:10.45,roofPitchDeg:44.4,hipPitchDeg:+(Math.atan(SH)*180/Math.PI).toFixed(1),belfryTopNapM:13.0,annexRoofNapM:[4.0,5.3],naveM:[16.3,8.36],built:1891,rebuilt:1971,architect:'W. Th. Nauta'},sources:['https://reliwiki.nl/index.php/Winsum,_Spannumerdyk_5_-_Gereformeerde_Kerk','https://commons.wikimedia.org/wiki/File:2023_Winsum,_grifformearde_Anna_Tsjerke.jpg','https://commons.wikimedia.org/wiki/File:Winsum,_Annatsjerke_(Spannumerdyk).jpg','https://www.openstreetmap.org/way/292903979','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0140100000167649','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1949100011084492','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
