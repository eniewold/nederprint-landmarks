import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Onze-Lieve-Vrouw-van-het-Heilig-Hartkapel Panheel (Thornerweg 2, gemeente Maasgouw, Limburg), hulpkerk van Heel. De eerste
// kapel van 1875 werd eind 1944 vrijwel geheel verwoest; de huidige kapel is in 1947 naar ontwerp van Pierre Weegels herbouwd
// met de stenen van de oude kapel (BAG noemt nog 1875). Eenbeukige bakstenen zaal met neoromaanse kenmerken: steunberen,
// rondboogvensters, rondboogfries onder de goot, driezijdig gesloten koor onder drie schilden en een torenachtig risaliet in
// de westgevel waarvan de top als clocher-arcade (klokkengevel met één galmgat per zijde) is uitgevoerd; aan de noordzijde
// een sacristie onder een zadeldak dwars op de kapel.
// Stelsel: u langs de nok naar het koor (oost, -9,05° vanaf oost; BAG-langsgevels -9,2 en -8,9°, 3D BAG-dakvlakken -10 en -9°), v haaks
// naar het noorden; (0, 0) op RD 188880,97 / 354208,81, midden tussen de langsgevels. z boven NAP +26,00 (AHN-DTM 0,7 m buiten
// de muren: zuidzijde 25,97..26,10, noordzijde 26,72..26,74, west 26,36..26,54, oost 26,11; 3D BAG-maaiveld 25,36 op straat).
const slug='onze-lieve-vrouw-van-het-heilig-hartkapel-heel',B=-.3,G=26.00,O=[188880.97,354208.81],ANG=-9.05*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);

// Zaal en koorsluiting (BAG, muurvlakken zonder de steunberen): westgevel u -6,67, langsgevels v ±3,46 (6,92 m breed) tot
// u 7,45, schuine koorwanden naar de oostwand op u 10,22 (3,56 m breed, BAG v -1,77 en +1,80; symmetrisch gemaakt).
const W=3.46,UW=-6.67,UD=7.45,UE=10.22,HE=1.78;
const P=[[UW,-W],[UD,-W],[UE,-HE],[UE,HE],[UD,W],[UW,W]];
// Dak: goot NAP +31,55 (3D BAG 31,57 zuid en 31,71 noord op de muurlijn; AHN-dakvlakken 32,25 op 0,75 m binnen de noordmuur en
// 32,6 op 1,15 m binnen de zuidmuur), nok NAP +34,75 (3D BAG 34,84; AHN 34,4..34,7), dus 42,8° (3D BAG 42,5 en 42,7°). De drie
// schilden boven de koorsluiting beginnen op dezelfde goot en komen samen in het oosteinde van de nok op u 7,3 (3D BAG u 7,2..7,7):
// oostschild 47,7°, schuine schilden 46,6° (3D BAG 47,3 en 44,5°).
const EV=nap(31.55),R=nap(34.75),K=(R-EV)/W,UR=7.3,KE=(R-EV)/(UE-UR);
const dl=Math.hypot(UE-UD,W-HE),NX=(W-HE)/dl,NY=(UE-UD)/dl,D0=UD*NX+W*NY,KD=(R-EV)/(D0-UR*NX);
const nave=roofed(P,[[0,-K,R],[0,K,R],[-KE,0,EV+KE*UE],[-KD*NX,-KD*NY,EV+KD*D0],[-KD*NX,KD*NY,EV+KD*D0]]);
// Bakgoot langs de langsgevels en de koorsluiting: 0,2 m overstek, bovenkant op de goothoogte, kraag van 45° eronder.
const gu=.2,QX=(D0+gu-(W+gu)*NY)/NX,QY=(D0+gu-(UE+gu)*NX)/NY;
const Q=[[UW,-W-gu],[QX,-W-gu],[UE+gu,-QY],[UE+gu,QY],[QX,W+gu],[UW,W+gu]];
const gutter=hull([...at(P,EV-.25),...at(Q,EV-.05),...at(Q,EV)]);

// Sacristie tegen de noordgevel van de oostelijke travee (BAG u 3,62..7,51/7,28, v tot 6,77): zadeldak met de nok haaks op de
// kapel op u 5,51, goot NAP +29,10 en nok +30,84 (3D BAG 29,07..29,27 en 30,82..30,84; AHN 30,4 op de nok), 42,6°; topgevel
// naar het noorden.
const US=5.51,ES=nap(29.1),RS=nap(30.84),KS=(RS-ES)/(US-3.62);
const sacristy=roofed([[3.62,W-.5],[7.5,W-.5],[7.28,6.77],[3.62,6.77]],[[-KS,0,RS+KS*US],[KS,0,RS-KS*US]]);

// Steunberen (BAG 0,44 m breed en 0,87 m diep; foto's van het zuidwesten en het zuidoosten): 0,5 m breed, onderste deel 0,87 m
// diep tot 2,2 m, via een schuine afdekking naar 0,55 m, tot 4,1 m en dan met een afdekking van 45° tegen de muur.
// n = uitwendige normaal van de muur in (u, v), c = punt op het muurvlak; steps = [[diepte, hoogte], ...].
const buttress=(cu,cv,nu,nv,w=.5,steps=[[.87,2.2],[.55,4.1]])=>{const tu=-nv,tv=nu,parts=[];let z0=B;
  steps.forEach(([d,z],i)=>{const dn=i+1<steps.length?steps[i+1][0]:0,zt=z+(d-dn),p=[];
    for(const s of [-1,1]){const a=[cu+tu*s*w/2,cv+tv*s*w/2],o=dd=>[a[0]+nu*dd,a[1]+nv*dd];
      for(const [dd,zz] of [[-.1,z0],[d,z0],[d,z],[dn,zt],[-.1,zt]])p.push([...o(dd),zz])}
    parts.push(hull(p));z0=z});return union(parts)};
const bis=(ax,ay,bx,by)=>{const l=Math.hypot(ax+bx,ay+by);return [(ax+bx)/l,(ay+by)/l]};
const [DX,DY]=bis(-1,0,0,1);
const buttresses=[...[-3.15,.28,3.73,7.17].map(u=>buttress(u,-W,0,-1)),...[-3.21,.21].map(u=>buttress(u,W,0,1)),
  // oostwand: twee steunberen recht naar het oosten tegen de hoeken (BAG v -1,55 en +1,52)
  buttress(UE,-1.53,1,0),buttress(UE,1.53,1,0),
  // hoeken van de westgevel: schuin, op de bissectrice (BAG)
  buttress(UW,-W,DX,-DY),buttress(UW,W,DX,DY)];

// Risaliet in de westgevel (BAG u -8,20..-6,67, v ±1,51): onderbouw over de volle breedte van 3,02 m tot 4,85 m met een
// afgeschuinde bovenkant op de zijvleugels; hoekpilasters van 0,46 m die 0,45 m vóór het middendeel (u -7,75) uitsteken tot
// 3,15 m (lage dekstenen op de foto uit het zuidwesten). Daarboven de schacht van 2,2 m breed en 1,55 m diep (u -7,75..-6,2;
// 3D BAG reikt tot u -6,16) tot NAP +34,90, net boven de nok (dekstenen op de schouders), een uitlopende klokvorm naar de
// top van 1,8 bij 1,4 m (u -7,6..-6,2) met een galmgat op elke zijde, een dekplaat met kraag en een lage piramide tot NAP +37,50 (3D BAG
// 37,75; AHN-piek 37,33 op u -7,0).
const RU0=-7.75,RU1=-6.2,RV=1.1,TV=.9,TU0=-7.6,TU1=-6.2,ZS=nap(34.9),ZT=ZS+.5,ZC=nap(37.0),ZTOP=nap(37.5);
const wings=[-1,1].map(s=>hull([...at(rect(RU0,s*RV,UW+.1,s*1.51),B),...at(rect(RU0,s*RV,UW+.1,s*1.51),4.85),...at(rect(RU0,s*(RV-.01),UW+.1,s*RV),4.85+.41)]));
const pilasters=[-1,1].map(s=>buttress(RU0,s*1.28,-1,0,.46,[[.45,3.15]]));
const shaft=prism(rect(RU0,-RV,RU1,RV),B,ZS);
const bell=hull([...at(rect(RU0,-RV,RU1,RV),ZS-.01),...at(rect(TU0,-TV,TU1,TV),ZT)]);
const top=prism(rect(TU0,-TV,TU1,TV),ZT-.01,ZC);
const cap=union([hull([...at(rect(TU0,-TV,TU1,TV),ZC-.13),...at(rect(TU0-.12,-TV-.12,TU1+.12,TV+.12),ZC-.01),...at(rect(TU0-.12,-TV-.12,TU1+.12,TV+.12),ZC+.06)]),
  hull([...at(rect(TU0-.12,-TV-.12,TU1+.12,TV+.12),ZC+.05),[(TU0+TU1)/2,0,ZTOP]])]);
// Luifel boven de ingang (foto uit het zuidwesten): leien afdakje van 1,9 m breed dat 0,6 m vóór het middendeel uitsteekt,
// van 4,05 m aan de muur naar 3,8 m aan de voorkant, met een kraag van 45° eronder.
const canopy=hull([[RU0+.05,-.95,2.95],[RU0+.05,.95,2.95],[RU0+.05,-.95,4.05],[RU0+.05,.95,4.05],[RU0-.6,-.95,3.55],[RU0-.6,.95,3.55],[RU0-.6,-.95,3.8],[RU0-.6,.95,3.8]]);
let solid=union([nave,gutter,sacristy,...buttresses,...wings,...pilasters,shaft,bell,top,cap,canopy]);

// Blinde nissen met een spitse top: n = uitwendige normaal van de muur in (u, v), c = punt op het muurvlak.
const niche=(cu,cv,nu,nv,w,z0,z1,depth=.35)=>{const r=w/2,tu=-nv,tv=nu,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])for(const d of [.7,-depth])p.push([cu+tu*a+nu*d,cv+tv*a+nv*d,b]);return hull(p)};
// Ronde vensters als nis: cirkel met een punt erboven op 1,45 r, zodat het plafond nergens vlakker dan 45° is.
const oculus=(cu,cv,nu,nv,r,zc,depth=.35)=>{const tu=-nv,tv=nu,p=[];const pts=[...Array.from({length:16},(_,k)=>[r*Math.cos(k*Math.PI/8),r*Math.sin(k*Math.PI/8)]),[0,1.45*r]];
  for(const [a,b] of pts)for(const d of [.7,-depth])p.push([cu+tu*a+nu*d,cv+tv*a+nv*d,zc+b]);return hull(p)};
const cuts=[];
// Zuidgevel (foto's uit het zuidwesten en het zuidoosten): een rond venster van 0,6 m in de westelijke travee, rondboogvensters
// van 0,65 m van 2,1 tot 4,9 m in de andere drie. Noordgevel (niet gefotografeerd): gespiegeld voor de twee travees naast de
// sacristie.
cuts.push(oculus(-4.9,-W,0,-1,.3,4.1),oculus(-4.95,W,0,1,.3,4.1));
for(const u of [-1.43,2.0,5.45])cuts.push(niche(u,-W,0,-1,.65,2.1,4.9));
for(const u of [-1.5,1.9])cuts.push(niche(u,W,0,1,.65,2.1,4.9));
// Koorsluiting: groot rond venster van 1,6 m (middelpunt 3,6 m) in de zuidoostelijke schuine wand (foto uit het zuidoosten),
// gespiegeld in de noordoostelijke.
const MU=(UD+UE)/2,MV=(W+HE)/2;
cuts.push(oculus(MU,-MV,NX,-NY,.8,3.6),oculus(MU,MV,NX,NY,.8,3.6));
// Risaliet: rondboogdeur van 1,2 m tot 2,85 m (0,4 m diep), rond venster van 1,1 m (middelpunt 5,45 m) erboven, galmgaten van
// 0,6 m (west en oost) en 0,55 m (noord en zuid) van 9,75 tot 10,75 m in de top, 0,3 m diep zodat de kern 0,8 m dik blijft.
cuts.push(niche(RU0,0,-1,0,1.2,.45,2.85,.4),oculus(RU0,0,-1,0,.55,5.45));
cuts.push(niche(TU0,0,-1,0,.6,ZT+.25,ZT+1.25,.3),niche(TU1,0,1,0,.6,ZT+.25,ZT+1.25,.3));
for(const s of [-1,1])cuts.push(niche((TU0+TU1)/2,s*TV,0,s,.55,ZT+.25,ZT+1.25,.3));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(downFaces(solid,B));

// Maaiveldpunten 0,7..0,8 m buiten de muren: langs beide langsgevels tussen de steunberen, voor de westgevel naast het risaliet,
// ten noorden van de sacristie en rond de koorsluiting.
const groundSamplePoints=[[-5.0,-4.2],[-1.43,-4.2],[2.0,-4.2],[5.45,-4.2],[-5.0,4.2],[-1.5,4.2],[1.9,4.2],[5.5,7.5],[-8.9,-2.2],[-8.9,2.2],[11.0,0],[9.3,-3.2]];
await writeLandmark({slug,base:B,nodes:[['building:kapel',solid]],catalog:{name:'Onze-Lieve-Vrouw-van-het-Heilig-Hartkapel Panheel',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.1641100001085942'],
  description:'Hulpkerk van 1947 (Pierre Weegels) op de plaats van de kapel van 1875: bakstenen zaal met steunberen, driezijdig gesloten koor onder drie schilden, sacristie aan de noordzijde en een torenachtig risaliet met clocher-arcade in de westgevel; oorsprong midden in de zaal, X-as langs de nok naar het koor (oost), z boven NAP +26,00.',
  realWorld:{groundNapM:G,eavesNapM:31.55,ridgeNapM:34.75,roofPitchDeg:42.8,lengthM:16.89,widthM:6.92,risalitTopNapM:37.5,sacristyRidgeNapM:30.84,built:'1875, herbouwd 1947'},
  sources:['https://nl.wikipedia.org/wiki/Onze-Lieve-Vrouw-van-het-Heilig-Hartkapel_(Panheel)','https://www.wikidata.org/wiki/Q26708581','https://commons.wikimedia.org/wiki/Category:Onze-Lieve-Vrouw-van-het-Heilig-Hartkapel_(Panheel)','https://www.openstreetmap.org/way/277009724','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1641100001085942','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
