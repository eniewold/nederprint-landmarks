import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Rehoboth Mitselwier (Balthasar Bekkerstrjitte 27): gereformeerde zaalkerk uit 1912 (architect Booyenga, Reliwiki),
// sinds 2010 van de Protestantse Gemeente Metslawier-Niawier. Zaal onder een zadeldak met de voorgevel op het noordoosten
// (hoekpilasters, twee rondboogvensters naast de ingang, een hoog venster erboven, oculus "GEREF KERK"), een vierkante
// houten dakruiter op de nok tegen de voorgevel met een achtkante leien spits, rondboogvensters tussen lisenen in de
// langsgevels en een zijdeur in de noordwestgevel. Achter de kerk het zalencentrum De Schakel: een plat tussenlid en een
// laag gebouw onder een afgeknot schilddak (steile dakvlakken om een plat dak). Alles is één BAG-pand: 0058100000206140.
// Stelsel: u noordoost langs de nok (RD 49,8° vanaf oost, uit de BAG-langsgevels en de 3D BAG-dakvlakken), v noordwest,
// u = 0 / v = 0 op RD 200593,385 / 597260,17 (midden van de voorgevel); z boven maaiveld NAP +0,55 m (AHN-DTM 0,4..0,7).
const slug='rehoboth-mitselwier',B=-.3,NAP=.55,O=[200593.385,597260.17],axis=[.645475,.763781];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlakken z = a u + b v + c in NAP, omgerekend naar maaiveld.
const nap=([a,b,c])=>[a,b,c-NAP];

// Zaal: BAG u -22,1..0, v -5,2..5,2. Zadeldak 37° (3D BAG 0,75 per m aan beide kanten, AHN-DSM 8,1/8,5 op v ∓2) met de
// nok op NAP +9,84 (3D BAG en AHN 9,8) op v 0,2; goot NAP +5,79 (zuidoost) en +6,09 (noordwest).
const U0=-22.1,U1=0,VS=-5.2,VN=5.2,VC=.2,S=.75,RN=9.84-NAP,ES=RN-S*(VC-VS),EN=RN-S*(VN-VC);
const nave=roofed(rect(U0,VS,U1,VN),[[0,-S,RN+S*VC],[0,S,RN-S*VC]]);
// Bakgoot langs beide langsgevels (foto's: witte goot op klossen): kraag van 47° tot 0,3 m buiten de muur.
const gutter=(u0,u1,v,d,E)=>{const p=[];for(const u of [u0,u1])for(const [dv,z] of [[-.3,E-.85],[.3,E-.2],[.3,E+.1],[-.3,E+.1]])p.push([u,v+d*dv,z]);return hull(p)};
const gutters=[gutter(U0,U1,VN,1,EN),gutter(U0,U1,VS,-1,ES)];
// Hoekpilasters van de voorgevel (foto's Reliwiki 2012): 0,9 m breed, 0,3 m voor beide gevels, met een witte kap
// 0,35 m boven de goot.
const corner=(v0,v1,E)=>prism(rect(-.6,v0,.3,v1),B,E+.35);
const corners=[corner(VN-.6,VN+.3,EN),corner(VS-.3,VS+.6,ES)];
// Lisenen tussen de vijf traveeën van de langsgevels en op de achterhoeken (foto's): 0,6 m breed, 0,3 m uit de muur,
// tot onder de bakgoot.
const lis=[];for(const u of [-4.42,-8.84,-13.26,-17.68,U0+.3]){lis.push(prism(rect(u-.3,VN-.05,u+.3,VN+.3),B,EN-.2),prism(rect(u-.3,VS-.3,u+.3,VS+.05),B,ES-.2))}

// Dakruiter op de nok tegen de voorgevel (3D BAG-dakvlak u -2,6..0, AHN-DSM 11,6..12,0): vierkant 2,65 m, kroonlijst op
// NAP +11,8 met een kraag van 45°, daarop een achtkante spits met een ingesnoerde voet tot NAP +15,75 (AHN 15,6 op de
// spitspixel; voorgevelfoto: spits 3,8 m boven de kroonlijst).
const TU=-1.325,TV=VC,TH=1.325,TC=11.8-NAP;
const turret=prism(rect(TU-TH,TV-TH,TU+TH,TV+TH),7.6,TC-.3);
const cornice=hull([[TU-TH,TV-TH,TC-.3],[TU+TH,TV-TH,TC-.3],[TU+TH,TV+TH,TC-.3],[TU-TH,TV+TH,TC-.3],
  ...[[-1,-1],[1,-1],[1,1],[-1,1]].flatMap(([a,b])=>[[TU+a*(TH+.2),TV+b*(TH+.2),TC-.1],[TU+a*(TH+.2),TV+b*(TH+.2),TC+.1]])]);
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const t=Math.PI/8+k*Math.PI/4;return [TU+r*Math.cos(t),TV+r*Math.sin(t),z]});
const spireFoot=hull([...oct(1.15,TC+.05),...oct(.8,TC+.75)]);
const spire=hull([...oct(.8,TC+.7),[TU,TV,15.75-NAP]]);

// Schoorsteen tegen de achtergevel aan de zuidoostkant (AHN-DSM NAP +7,1..7,5 op u -22,3, v -4,3; foto 2023).
const chimney=prism(rect(-22.75,-4.75,-21.8,-3.8),B,7.5-NAP);

// Tussenlid naar De Schakel (3D BAG plat dak NAP +3,3, AHN 3,3): u -26,35..-22,0, v -6,45..9,12, en een strook langs de
// noordwestgevel van de zaal tot u -19,8.
const link=prism([[-26.35,-6.45],[-22.45,-6.45],[-22.45,-5],[-21.9,-5],[-21.9,5],[-19.8,5],[-19.8,9.12],[-26.35,9.12]],B,3.3-NAP);
// De Schakel: afgeknot schilddak, steile vlakken van 63° (3D BAG 1,95 per m) om een plat dak op NAP +5,3 (u -34,06..-27,3,
// v -5,4..9,25); muren u -35,27..-26,35 en v -6,45..9,85, aan de zuidoostkant een uitbouw tot v -6,86 (u -31,8..-28,2)
// waar de goot tot NAP +2,5 zakt.
const M=1.95;
const annex=roofed([[-35.27,-6.45],[-31.8,-6.45],[-31.8,-6.86],[-28.2,-6.86],[-28.2,-6.45],[-26.3,-6.45],[-26.3,9.85],[-35.27,9.85]],
  [nap([0,0,5.3]),nap([M,0,5.3+M*34.06]),nap([-M,0,5.3-M*27.3]),nap([0,M,5.3+M*5.4]),nap([0,-M,5.3+M*9.25])]);
// Lichtkoepels op de platte daken (luchtfoto: vijf vierkante koepels van circa 1 m).
const sky=(u,v,z)=>prism(rect(u-.5,v-.5,u+.5,v+.5),z-.2,z+.4);
const skylights=[sky(-24.6,2.9,3.3-NAP),sky(-24.9,-1.8,3.3-NAP),sky(-32.1,6.8,5.3-NAP),sky(-32,1,5.3-NAP),sky(-32.2,-3.7,5.3-NAP)];

let solid=union([nave,...gutters,...corners,...lis,turret,cornice,spireFoot,spire,chimney,link,annex,...skylights]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 hoogte, top van 50°.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const NE=[1,0],SW=[-1,0],NW=[0,1],SE=[0,-1],cuts=[];
// Voorgevel (frontale foto's Reliwiki 2012): ingang 1,3 m breed tot 2,6 m, daarboven een rondboogvenster van 1,4 m
// (3,7..6,4 m), ernaast twee rondboogvensters van 1,45 m (1,9..4,6 m) op 2,95 m uit het midden, en de oculus als ruit van 0,9 m.
cuts.push(niche([U1,VC],NE,1.3,0,2.6,.3),niche([U1,VC],NE,1.4,3.7,6.4),niche([U1,VC-2.95],NE,1.45,1.9,4.6),niche([U1,VC+2.95],NE,1.45,1.9,4.6));
cuts.push(hull([[0,0],[.5,.45],[0,.9],[-.5,.45]].flatMap(([s,z])=>[[U1+.3,VC+s,6.75+z],[U1-.3,VC+s,6.75+z]])));
// Langsgevels: vijf rondboogvensters van 1,2 m (1,4..4,5 m) midden in de traveeën; noordwest in de voorste travee een
// zijdeur (foto 2012) in plaats van een venster.
for(const k of [0,1,2,3,4]){const u=-2.21-4.42*k;cuts.push(niche([u,VS],SE,1.2,1.4,4.5));if(k)cuts.push(niche([u,VN],NW,1.2,1.4,4.5));else cuts.push(niche([u,VN],NW,1.0,0,2.4))}
// Dakruiter: rondboogvormig galmgat in elk vlak.
cuts.push(niche([TU+TH,TV],NE,.8,TC-2.0,TC-.6,.3),niche([TU-TH,TV],SW,.8,TC-1.9,TC-.6,.3),niche([TU,TV+TH],NW,.8,TC-1.9,TC-.6,.3),niche([TU,TV-TH],SE,.8,TC-1.9,TC-.6,.3));
// De Schakel (foto 2023, geschat): zuidoostgevel met een brede glaspui aan de zuidwestkant, vensters in de uitbouw en
// naast het tussenlid; zuidwestgevel drie vensters; noordwestgevel dubbele deur (foto 2012) en twee vensters.
cuts.push(niche([-33.9,-6.45],SE,1.6,.3,2.3),niche([-30,-6.86],SE,1.6,.6,2.0),niche([-27.4,-6.45],SE,.9,.9,2.3));
for(const v of [-3,1.5,6])cuts.push(niche([-35.27,v],SW,1.2,.8,2.4));
cuts.push(niche([-30.6,9.85],NW,1.6,0,2.4),niche([-33.6,9.85],NW,1.2,.8,2.6),niche([-28,9.85],NW,1.2,.8,2.6));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,7..1 m buiten de gevels (voorgevel, beide langsgevels, De Schakel rondom); de sloot ligt verder
// naar het zuidoosten (v < -8,5).
const gp=[[.9,-3],[.9,3.4],[-6,6.1],[-16,6.1],[-6,-6.1],[-16,-6.1],[-24,10],[-30,10.7],[-36.1,-3],[-36.1,5],[-33.5,-7.3],[-24.3,-7.3]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Rehoboth Mitselwier',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0058100000206140'],description:'Gereformeerde zaalkerk uit 1912 onder een zadeldak met hoekpilasters en rondboogvensters, dakruiter met achtkante spits tegen de voorgevel op het noordoosten, en daarachter zalencentrum De Schakel met plat tussenlid en afgeknot schilddak; oorsprong midden voor de voorgevel, X-as noordoost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:[+(ES+NAP).toFixed(2),+(EN+NAP).toFixed(2)],ridgeNapM:9.84,turretCorniceNapM:11.8,spireTopNapM:15.75,annexTopNapM:5.3,linkRoofNapM:3.3,chimneyNapM:7.5,naveM:[22.1,10.4],lengthM:35.27,built:1912},sources:['https://reliwiki.nl/index.php/Mitselwier,_Balthasar_Bekkerstrjitte_27_-_Rehoboth','https://commons.wikimedia.org/wiki/File:Mitselwier,_PKN-tsjerke_Rehoboth.jpg','https://commons.wikimedia.org/wiki/File:2023_Mitselwier,_eardere_grifformearde_tsjerke_(no_PKN).jpg','https://www.openstreetmap.org/way/45076519','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0058100000206140','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
