import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Vrije Evangelische Gemeente Oudebildtzijl (Van Albadaweg 39): bakstenen zaalkerk zonder toren in neogotische tot
// Bellotiaanse vormen (Reliwiki; BAG-bouwjaar 1910, Reliwiki noemt ingebruikname 1918), in 2014 gerenoveerd met nieuwe
// dakbedekking, ramen en deuren. Zaal onder een zadeldak van 44° met de topgevel naar de straat (oost): opstaande
// gevelrand, schouderstukken op hoeklisenen, een penant met kap op de top, lisenen langs de middentravee, een hoog
// spitsboogvenster boven de ingang met luifel, links een laag en rechts een hoog paar spitsboogvensters. Langsgevels met
// vijf rondboogvensters, in de zuidgevel een brede deur bij de oosthoek. Aan de westkant een lagere vleugel waarvan het
// noordelijke dakvlak doorloopt in dat van de zaal, met een schoorsteen tegen de westgevel van de zaal, en platte
// aanbouwen in het noordwesten en zuidwesten. Alles is één BAG-pand: 0063100000007159.
// Stelsel: u oost langs de nok (RD -1,6° vanaf oost, uit de BAG-gevels en de 3D BAG-nok), v noord; u = 0 / v = 0 op
// RD 177083,11 / 590755,70 (midden van de nok van de zaal); z boven maaiveld NAP +0,95 m (AHN-DTM 0,9..1,1).
const slug='vrije-evangelische-gemeente-oudebildtzijl',B=-.3,NAP=.95,O=[177083.11,590755.70],axis=[.99961,-.027922];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-NAP;

// Zaal (BAG): u -10,41..10,41, v -5,0..5,0. Dak: 3D BAG LoD2.2 helling 43,5..43,7° (0,956 per m), nok NAP +10,55..10,57
// en goot NAP +5,76..5,79; AHN-DSM nok 10,5 over de hele lengte, dakvlakken 1,0 m daling per m.
const S=.956,RN=nap(10.55),eave=d=>RN-S*d;
const UE=10.41,UW=-10.41,VS=-5.0,VN=5.0;
const hall=roofed(rect(UW,VS,UE,VN),[[0,-S,RN],[0,S,RN]]);
// Westvleugel (BAG u -20,92..-8,11, v -1,95..5,64): het noordvlak loopt door in dat van de zaal tot NAP +5,13 (3D BAG),
// het zuidvlak (0,95 per m, AHN 7,3 / 6,4 / 5,5 per meter) komt op de nok NAP +8,65 bij v 1,99 (3D BAG en AHN 8,3..8,5).
const SW=.95,west=roofed(rect(-20.92,-1.95,-8.11,5.64),[[0,-S,RN],[0,SW,nap(8.65)-SW*1.99]]);
// Platte aanbouwen (BAG, 3D BAG en AHN): noordvleugel op NAP +5,1 (met de inham bij u -8,11..-6,18), zuidwestvleugel op +4,83.
const north=prism([[-21.2,5.29],[-20.92,5.29],[-20.92,5.5],[-8.11,5.5],[-8.11,7.54],[-6.18,7.54],[-6.18,12.98],[-21.2,12.98]],B,nap(5.1));
const southwest=prism([[-19.56,-6.04],[-12.61,-6.04],[-12.61,VS],[UW+.05,VS],[UW+.05,-1.8],[-19.56,-1.8]],B,nap(4.83));
// Schoorsteen tegen de westgevel van de zaal (ortho en AHN-DSM NAP +9,3 bij u -11,9 / v 1,7; foto Reliwiki: afvoer met kap).
const chimney=prism(rect(-11.95,1.0,UW+.05,1.95),5,nap(9.35));

// Bakgoten langs de zaal (foto's: witte goot die circa 0,3 m uitsteekt): kraag van 47°.
const gu=(u0,u1,v,d)=>{const E=eave(Math.abs(v)),p=[];for(const u of [u0,u1])for(const [dv,z] of [[-.3,E-.85],[.3,E-.2],[.3,E+.1],[-.3,E+.1]])p.push([u,v+d*dv,z]);return hull(p)};
const gutters=[gu(UW,UE-.1,VN,1),gu(UW,UE-.1,VS,-1)];

// Topgevel aan de straat met een opstaande witte rand (foto 2022: circa 0,25 m boven de pannen; vroeger met tandlijst).
const gable=(face,inward,W)=>{const E=eave(W),pts=[];for(const t of [face,face-inward*.45])for(const [s,z] of [[-W,E-.5],[-W,E+.25],[0,RN+.25],[W,E+.25],[W,E-.5]])pts.push([t,s,z]);return hull(pts)};
const coping=gable(UE,1,VN);
// Penant met kap op de top van de topgevel (foto's: circa 0,55 m breed en 1 m boven de rand; verbreed tot 0,9 m).
const pier=union([prism(rect(UE-.85,-.45,UE+.05,.45),RN-1.2,RN+1.0),hull([[UE-.85,-.45,RN+1.0],[UE+.05,-.45,RN+1.0],[UE+.05,.45,RN+1.0],[UE-.85,.45,RN+1.0],[UE-.4,0,RN+1.35]])]);
// Hoeklisenen met schouderstukken aan beide oosthoeken (foto 2022: lichte hoekpenanten met witte blokken op gootniveau),
// 0,25 m voor de langsgevel en de topgevel.
const kneel=d=>prism(d>0?rect(UE-.55,VN-.55,UE+.25,VN+.25):rect(UE-.55,VS-.25,UE+.25,VS+.55),B,eave(4.45)-.05);
// Lisenen langs de middentravee (oude foto: van de plint tot onder de gevelrand), 0,3 m voor de gevel.
const lisene=d=>roofed(rect(UE-.05,d>0?1.3:-1.8,UE+.3,d>0?1.8:-1.3),[[0,-S,RN+.15],[0,S,RN+.15]]);
// Luifel boven de ingang (foto's: witte plaat tussen de lisenen): 0,45 m diep, voorkant 0,3 m dik, onderkant 45°.
const canopy=hull([[UE-.05,-1.25,2.2],[UE-.05,1.25,2.2],[UE-.05,-1.25,3.0],[UE-.05,1.25,3.0],[UE+.45,-1.25,2.7],[UE+.45,1.25,2.7],[UE+.45,-1.25,3.0],[UE+.45,1.25,3.0]]);

let solid=union([hall,west,north,southwest,chimney,...gutters,coping,pier,kneel(1),kneel(-1),lisene(1),lisene(-1),canopy]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1. Spitse top (50°) of rechte bovenkant met een
// plafond van 45° naar binnen, zodat elke nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35,pointed=false)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.4,0,depth]){const prof=pointed?[[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]]:[[-r,z0],[r,z0],[r,z1-Math.max(0,dd)],[-r,z1-Math.max(0,dd)]];
    for(const [s,z] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z])}return hull(pts)};
const E_=[1,0],N_=[0,1],S_=[0,-1],cuts=[];
// Oostgevel (foto's Reliwiki en 2022): ingang 1,7 m breed onder de luifel, hoog spitsboogvenster van drie lichten
// (1,6 m breed, 3,15..8,5 m), links (zuid) een paar spitsboogvensters van 1,1..3,4 m, rechts (noord) een paar van 3,5..5,0 m.
cuts.push(niche([UE,0],E_,1.7,0,2.25,.35));
cuts.push(niche([UE,0],E_,1.6,3.15,8.5,.35,true));
for(const v of [-3.7,-2.7])cuts.push(niche([UE,v],E_,.75,1.1,3.4,.35,true));
for(const v of [2.6,3.6])cuts.push(niche([UE,v],E_,.7,3.5,5.0,.35,true));
// Langsgevels: vijf rondboogvensters op 2,62 m (ortho: vensters in de noordgevel op u -7,2..3,3, 1,1..1,25 m breed;
// foto 2022: zuidgevel gelijk), 1,5..4,2 m; zuidgevel brede deur bij de oosthoek (foto 2022, circa 2 m breed en 2,8 m hoog).
for(let k=0;k<5;k++){const u=-7.2+2.62*k;cuts.push(niche([u,VS],S_,1.0,1.5,4.2,.35,true),niche([u,VN],N_,1.0,1.5,4.2,.35,true))}
cuts.push(niche([8.0,VS],S_,2.0,0,2.8,.35));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels (straatkant, beide langsgevels, westkant en de noordvleugel).
const gp=[[11.4,-3.2],[11.4,3.2],[6,-5.9],[-1,-5.9],[-8,-5.9],[-16,-6.8],[-21.9,0],[-22,9],[-16,13.8],[-4,8],[3,5.9],[9,5.9]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Vrije Evangelische Gemeente Oudebildtzijl',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0063100000007159'],description:'Bakstenen zaalkerk zonder toren (1910/1918) onder een zadeldak van 44° met de topgevel naar de Van Albadaweg: opstaande gevelrand, penant op de top, hoeklisenen met schouderstukken, lisenen en luifel bij de ingang, hoog spitsboogvenster en twee paar spitsboogvensters; vijf rondboogvensters per langsgevel, een lagere westvleugel met schoorsteen en platte aanbouwen; oorsprong midden op de nok, X-as oost langs de nok.',realWorld:{groundNapM:NAP,ridgeNapM:10.55,eaveNapM:+(eave(VN)+NAP).toFixed(2),roofPitchDeg:43.7,westWingRidgeNapM:8.65,flatWingNapM:[5.1,4.83],chimneyNapM:9.35,hallM:[UE-UW,VN-VS],built:1910},sources:['https://reliwiki.nl/index.php/Oudebildtzijl,_van_Albadaweg_39_-_Vrije_Evangelische_Gemeente','https://reliwiki.nl/index.php/Bestand:Kerkoudebil5576.jpg','https://www.bondveg.nl/vrije-evangelische-gemeente-te-oude-bildtzijl/','https://www.openstreetmap.org/way/302679628','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0063100000007159','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
