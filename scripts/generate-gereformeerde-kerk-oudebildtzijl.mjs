import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Gereformeerde kerk Oudebildtzijl (Van Albadaweg 61): kruisvormige interbellumkerk van J. Bosma (Drachten), in gebruik
// genomen in 1932 (Reliwiki; de BAG noemt 1904, het bouwjaar van de voorganger die in 1930 werd gesloopt), buiten gebruik
// sinds 2016 en daarna verbouwd tot woning. Vier kruisarmen onder steile zadeldaken van 55° met één nokhoogte, zodat de
// kilgoten diagonaal uit de kruising lopen; topgevels met een opstaande rand naar de straat (oost, ingang met getrapte
// rondboog, gemetselde plantenbakken en een hoog venster van zeven lichten), noord en zuid (hoge vensters van zeven lichten)
// en west (schoorsteen). In de westelijke hoeken en achter de kerk platte aanbouwen. Alles is één BAG-pand: 0063100000007199.
// Stelsel: u oost langs de nok van de lange arm (RD +4,5° vanaf oost, uit de 3D BAG-dakvlakken en de BAG-gevels), v noord,
// u = 0 / v = 0 op RD 177081,87 / 590837,74 (kruising van de nokken); z boven maaiveld NAP +0,95 m (AHN-DTM 0,9..1,1).
const slug='gereformeerde-kerk-oudebildtzijl',B=-.3,NAP=.95,O=[177081.87,590837.74],axis=[.996917,.078459];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-NAP;

// Daken: 3D BAG LoD2.2 geeft acht dakvlakken met helling 1,408..1,433 per m (55°) en de kruising van de nokken op NAP
// +12,67; AHN-DSM nok 12,5..12,6 over de hele lengte van beide armen.
const S=1.42,RN=nap(12.65),eave=d=>RN-S*d;
const EW=[[0,-S,RN],[0,S,RN]],NS=[[-S,0,RN],[S,0,RN]];
// Lange arm (BAG): oostgevel u 11,0, westgevel u -10,19 (AHN: gevelrand tussen -10,0 en -10,5), langsgevels v -4,95 / 4,85.
const UE=11.0,UW=-10.19,VS=-4.95,VN=4.85;
// Dwarsarm (BAG): u -4,9..4,9, noordgevel v 7,33, zuidgevel v -7,37.
const UT=4.9,VTN=7.33,VTS=-7.37;
const arm=roofed(rect(UW,VS,UE,VN),EW);
const transept=roofed(rect(-UT,VTS,UT,VTN),NS);

// Platte aanbouwen (BAG, 3D BAG en AHN): westvleugel en de strook ten noorden van de westarm op NAP +5,0, de lage
// noordwestvleugel en het aanbouwtje in de zuidwesthoek op NAP +3,9.
const west=prism(rect(-15.9,-4.89,UW+.1,7.26),B,nap(5.0));
const strip=prism(rect(UW-.05,VN-.15,-UT+.05,7.24),B,nap(5.0));
const nwing=prism([[-15.82,7.2],[-7.61,7.2],[-7.62,9.65],[-6.35,9.65],[-6.36,12.66],[-15.82,12.61]],B,nap(3.9));
const annex=prism(rect(-7.67,-7.17,-UT+.05,VS+.05),B,nap(3.9));

// Bakgoten langs de lage gevels (foto's: groene goot van circa 0,35 m die 0,3..0,5 m uitsteekt): kraag van 47°.
const gu=(u0,u1,v,d)=>{const E=eave(Math.abs(v)),p=[];for(const u of [u0,u1])for(const [dv,z] of [[-.3,E-.85],[.3,E-.2],[.3,E+.1],[-.3,E+.1]])p.push([u,v+d*dv,z]);return hull(p)};
const gv=(v0,v1,u,d)=>{const E=eave(Math.abs(u)),p=[];for(const v of [v0,v1])for(const [du,z] of [[-.3,E-.85],[.3,E-.2],[.3,E+.1],[-.3,E+.1]])p.push([u+d*du,v,z]);return hull(p)};
const gutters=[gu(UT,UE,VN,1),gu(UT,UE,VS,-1),gu(UW,-UT,VS,-1),gv(VN,VTN,UT,1),gv(VTS,VS,UT,1),gv(VTS,VS,-UT,-1)];

// Topgevels met een opstaande rand (foto's: gemetselde rand met rode afdekking, circa 0,25 m boven de pannen).
const gable=(axisU,face,inward,W)=>{const E=eave(W),pts=[];for(const t of [face,face-inward*.45])for(const [s,z] of [[-W,E-.5],[-W,E+.25],[0,RN+.25],[W,E+.25],[W,E-.5]])pts.push(axisU?[t,s,z]:[s,t,z]);return hull(pts)};
const gables=[gable(true,UE,1,4.9),gable(true,UW,-1,4.9),gable(false,VTN,1,UT),gable(false,VTS,-1,UT)];

// Schoorsteen op de westgevel (foto 1989 vanuit het zuidoosten; AHN-DSM NAP +13,0 op de nok bij u -9,5).
const chimney=prism(rect(UW,-.15,UW+.9,.75),8,nap(13.1));

// Ingangspartij in de oostgevel (BAG: 0,1 m voor de gevel tussen v -2,31 en 2,21; foto's): risaliet tot 4,4 m met een
// schuine bovenkant, gemetselde plantenbakken van 1,1 m hoog naast de stoep.
const PU=UE+.2;
const portal=hull([[UE-.1,-2.25,B],[UE-.1,2.25,B],[PU,-2.25,B],[PU,2.25,B],[UE-.1,-2.25,4.4],[UE-.1,2.25,4.4],[PU,-2.25,4.2],[PU,2.25,4.2]]);
const planters=[1,-1].map(d=>prism(rect(PU-.05,d>0?.95:-2.3,UE+1.5,d>0?2.3:-.95),B,1.1));

let solid=union([arm,transept,west,strip,nwing,annex,...gutters,...gables,chimney,portal,...planters]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1. Spitse top (50°) of rechte bovenkant met een
// plafond van 45° naar binnen, zodat elke nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35,pointed=false)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.3,0,depth]){const prof=pointed?[[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]]:[[-r,z0],[r,z0],[r,z1-Math.max(0,dd)],[-r,z1-Math.max(0,dd)]];
    for(const [s,z] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z])}return hull(pts)};
const E_=[1,0],W_=[-1,0],N_=[0,1],S_=[0,-1],cuts=[];
// Hoog venster van zeven lichten (foto's: oostgevel 3,5 m breed van 4,6 tot 7,5 m; noord- en zuidgevel gelijk).
const seven=(c,n,z0,z1)=>{const t=[-n[1],n[0]];for(let k=-3;k<=3;k++)cuts.push(niche([c[0]+t[0]*k*.5,c[1]+t[1]*k*.5],n,.32,z0,z1,.3))};
seven([UE,0],E_,4.6,7.5);seven([0,VTN],N_,4.6,7.5);seven([0,VTS],S_,4.6,7.5);
// Ingang: getrapte rondboog (buitenste ring 2,7 m, deur 1,4 m tot 3,1 m), drie smalle lichten aan weerszijden.
cuts.push(niche([PU,0],E_,2.7,.3,3.7,.2,true),niche([PU,0],E_,1.6,0,3.1,.5,true));
for(const d of [1,-1])for(const s of [-.45,0,.45])cuts.push(niche([UE,d*3.25+s],E_,.3,1.8,2.9,.3));
// Langsgevels van de oostarm: band van drie vensters (foto's, circa 2 m breed op 2,2..3,0 m).
for(const [v,n] of [[VN,N_],[VS,S_]])for(const s of [-.75,0,.75])cuts.push(niche([8.2+s,v],n,.6,2.2,3.0,.3));
// Noordgevel: drie lage vensters onder het hoge venster (foto Reliwiki); zuidgevel idem (achter het buurhuis, geschat).
for(const [v,n] of [[VTN,N_],[VTS,S_]])for(const u of [-2.6,0,2.6])cuts.push(niche([u,v],n,.7,2.2,3.0,.3));
// Noordwestvleugel: glazen deur in de oostgevel (foto Reliwiki).
cuts.push(niche([-6.36,11.0],E_,1.2,0,2.3,.3));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels (oost naast de plantenbakken, beide langsgevels, kopgevels, westvleugel).
const gp=[[11.8,-3.6],[11.8,3.6],[8,5.7],[8,-5.8],[2.5,8.1],[-2.5,8.1],[2.5,-8.0],[-2.5,-8.0],[-6.3,-8.0],[-12.5,-5.7],[-16.7,1],[-11,13.4]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Gereformeerde kerk Oudebildtzijl',origin:O,xAxis:axis,groundOffsetMetres:-.45,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0063100000007199'],description:'Kruisvormige interbellumkerk uit 1932 (J. Bosma) met vier armen onder zadeldaken van 55° en één nokhoogte, topgevels met opstaande rand, een ingang met getrapte rondboog en plantenbakken in de oostgevel, hoge vensters van zeven lichten, schoorsteen op de westgevel en platte aanbouwen aan de westkant; oorsprong op de kruising van de nokken, X-as oost langs de lange arm.',realWorld:{groundNapM:NAP,ridgeNapM:12.65,eaveNapM:+(eave(VN)+NAP).toFixed(2),roofPitchDeg:55,chimneyNapM:13.1,flatWingNapM:[5.0,3.9],armM:[UE-UW,VN-VS],transeptM:[VTN-VTS,2*UT],built:1932},sources:['https://reliwiki.nl/index.php/Oudebildtzijl,_Van_Albadaweg_61_-_Gereformeerde_Kerk_(1932_-_2016)','https://commons.wikimedia.org/wiki/File:Gereformeerde_Kerk_in_Oude_Bildtzijl,_14-10-1989,_signatuur_69216.jpg','https://commons.wikimedia.org/wiki/File:Gereformeerde_Kerk_in_Oude_Bildtzijl,_14-10-1989,_signatuur_69217.jpg','https://www.openstreetmap.org/way/49030672','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0063100000007199','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
