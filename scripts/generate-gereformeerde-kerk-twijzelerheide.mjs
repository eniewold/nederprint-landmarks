import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Gereformeerde Kerk Twijzelerheide (Bjirkewei 86): neoromaanse kerk uit 1911 (eerste steen 29 augustus 1911, gedenksteen),
// in 2007 gerestaureerd en sindsdien met een dakruiter op de voorgevel (op de foto's van 1990 staat daar nog een
// schoorsteenpinakel met kruis). Plattegrond als een T: het schip met de voorgevel naar de Bjirkewei (zuidzuidwest), daarachter
// een even hoog dwarsschip onder een zadeldak met topgevels, een lagere noordvleugel met de nok dwars, en aan de oostkant een
// plat tussenlid en een zalenbouw met plat dak. Alles is één BAG-pand: 0059100000836856.
// Stelsel: u noordnoordoost langs de nok van het schip (RD 70,62° vanaf oost, uit de BAG-langsgevels), v westnoordwest,
// u = 0 / v = 0 op RD 198895,052 / 584189,588 (midden van de voorgevel); z boven maaiveld NAP +1,45 m (AHN-DTM 1,4..1,5).
const slug='gereformeerde-kerk-twijzelerheide',B=-.3,NAP=1.45,O=[198895.052,584189.588],axis=[.331819,.943343];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-NAP;

// Schip en dwarsschip: zadeldaken van 44,7° (3D BAG 0,983..1,012 per m), beide nokken NAP +11,78 (3D BAG 11,75..11,82,
// AHN 11,6..11,8). Schip v ±4,35 (BAG), nok op v 0; dwarsschip u 11,96..20,65 (BAG), nok op u 16,27, topgevels op v 8,25 en
// v -8,32 (3D BAG). Het noordelijke dakvlak van het dwarsschip loopt tussen v -2,5 en 6,65 door tot u 21,77 (goot NAP +6,2).
const S=.99,R=nap(11.78),UT=16.27,VW=4.35;
const nave=roofed(rect(0,-VW,UT,VW),[[0,S,R],[0,-S,R]]);
const transept=roofed([[11.96,-8.32],[20.65,-8.32],[20.65,-2.5],[21.77,-2.5],[21.77,6.65],[20.58,6.65],[20.58,8.25],[11.96,8.25]],[[S,0,R-S*UT],[-S,0,R+S*UT]]);
const eaveV=v=>R-S*Math.abs(v),eaveU=u=>R-S*Math.abs(u-UT);
// Overstek van het schipdak over de voorgevel (witte windveren op de foto's): 0,3 m, dakplaat 0,45 m dik.
const verge=roofed(rect(-.3,-VW-.15,.05,VW+.15),[[0,S,R],[0,-S,R]]).subtract(roofed(rect(-.4,-VW-.3,.1,VW+.3),[[0,S,R-.45*Math.hypot(S,1)],[0,-S,R-.45*Math.hypot(S,1)]]));
// Bakgoten langs de langsgevels (foto's: witte goten): kraag van 47° tot 0,3 m buiten de muur.
const gutU=(u0,u1,v,d)=>{const E=eaveV(v),p=[];for(const u of [u0,u1])for(const [dv,z] of [[-.3,E-.85],[.3,E-.2],[.3,E+.1],[-.3,E+.1]])p.push([u,v+d*dv,z]);return hull(p)};
const gutV=(v0,v1,u,d)=>{const E=eaveU(u),p=[];for(const v of [v0,v1])for(const [du,z] of [[-.3,E-.85],[.3,E-.2],[.3,E+.1],[-.3,E+.1]])p.push([u+d*du,v,z]);return hull(p)};
const gutters=[gutU(0,11.96,VW,1),gutU(0,11.96,-VW,-1),gutV(VW,8.25,11.96,-1),gutV(-VW,-8.32,11.96,-1),gutV(6.65,8.25,20.58,1),gutV(-2.5,6.65,21.77,1),gutV(-8.32,-2.5,20.65,1)];

// Dakruiter (2007) op de nok achter de voorgevel: vierkant leien huis van 1,9 m (AHN: u 0,25..2,15), kroonlijst NAP +13,5
// (AHN-DSM 13,3..13,7 op de rand) met een kraag van 45°, en een achtkante koperen spits met uitgezwenkte voet tot NAP +17,2
// (AHN-DSM 16,6 op 0,5 m van de top; foto's: spits ongeveer 1,7 keer zo hoog als de kroonlijst breed is).
const DU=1.2,DH=.95,DC=nap(13.5),DTOP=nap(17.2);
const sq=(r,z)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[DU+a*r,b*r,z]);
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const t=Math.PI/8+k*Math.PI/4;return [DU+r*Math.cos(t),r*Math.sin(t),z]});
const turret=prism(rect(DU-DH,-DH,DU+DH,DH),R-1.6,DC-.5);
const cornice=hull([...sq(DH,DC-.55),...sq(DH+.25,DC-.3),...sq(DH+.25,DC)]);
const flare=hull([...sq(DH+.25,DC-.05),...oct(.92,DC+.45)]);
const spire=hull([...oct(.92,DC+.4),[DU,0,DTOP]]);

// Ingangsportaal voor de voorgevel (foto's 2010-2013, AHN): 3,0 m breed, 1,75 m diep, goot 2,3 m, nok 3,85 m.
const porch=roofed(rect(-1.75,-1.5,.05,1.5),[[0,1.033,3.85],[0,-1.033,3.85]]);
const porchVerge=roofed(rect(-1.95,-1.65,-1.7,1.65),[[0,1.033,3.85],[0,-1.033,3.85]]).subtract(roofed(rect(-2,-1.8,-1.6,1.8),[[0,1.033,3.45],[0,-1.033,3.45]]));

// Noordvleugel (BAG u 20,58..28,33, v -4,88..6,65): zadeldak met de nok dwars op u 25,2, NAP +7,9 (3D BAG 7,87..7,91),
// helling 1,05 (3D BAG 1,03..1,07), noordgoot NAP +4,6.
const NR=nap(7.9),NS=1.05,NU=25.2;
const north=roofed(rect(20.5,-4.88,28.33,6.65),[[NS,0,NR-NS*NU],[-NS,0,NR+NS*NU]]);
// Plat tussenlid tussen dwarsschip, noordvleugel en zalenbouw (3D BAG NAP +4,25), u 11,87..28,33, v -10,9..-4,88.
const link=prism([[11.87,-11],[28.33,-11],[28.33,-4.7],[20.6,-4.7],[20.6,-8.2],[11.87,-8.2]],B,nap(4.25));
// Zalenbouw met plat dak (3D BAG NAP +5,25, AHN 5,2..5,3): u 11,33..29,24, v -19,62..-11,08.
const hall=prism(rect(11.33,-19.62,29.24,-10.95),B,nap(5.25));

let solid=union([nave,transept,verge,...gutters,turret,cornice,flare,spire,porch,porchVerge,north,link,hall]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 hoogte, top van 50°.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
// Rechthoekig venster: bovenkant onder 50° naar binnen, zodat de nis zonder steun print.
const win=(c,n,w,z0,z1,depth=.3)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const [dd,zt] of [[-.3,z1],[depth,z1-.25]])for(const [s,z] of [[-r,z0],[r,z0],[r,zt],[-r,zt]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const S_=[-1,0],N_=[1,0],W_=[0,1],E_=[0,-1],cuts=[];
// Voorgevel (frontale foto 2013): hoog rondboogvenster in de top (1,05 m, 5,8..8,5 m), twee rondboogvensters ernaast op v ±2,55
// (1,0 m, 3,7..6,3 m), twee lage rechthoekige vensters (1,6 m, 1,6..2,5 m); deur in het portaal (1,4 m, 2,2 m).
cuts.push(niche([0,0],S_,1.05,5.8,8.5));
for(const d of [1,-1])cuts.push(niche([0,d*2.55],S_,1.0,3.7,6.3),win([0,d*2.45],S_,1.6,1.6,2.5));
cuts.push(win([-1.75,0],S_,1.4,0,2.2));
// Dakruiter: wijzerplaat als ondiepe nis op de voorkant en de zijkanten.
for(const [c,n] of [[[DU-DH,0],S_],[[DU,DH],W_],[[DU,-DH],E_]])cuts.push(win(c,n,.9,DC-1.55,DC-.7,.15));
// Langsgevels van het schip (foto's 1990 en 2013): voorste travee een klein rondboogvenster hoog (0,6 m, 4,4..5,4 m) boven
// een rechthoekig venster (1,0 m, 1,6..2,5 m), daarna drie hoge smalle rondboogvensters (0,6 m, 2,1..5,0 m).
for(const d of [1,-1]){const n=d>0?W_:E_;
  cuts.push(niche([1.3,d*VW],n,.6,4.4,5.4),win([1.3,d*VW],n,1.0,1.6,2.5));
  for(const u of [4.6,7.4,10.2])cuts.push(niche([u,d*VW],n,.6,2.1,5.0));
// Zuidgevels van het dwarsschip naast het schip: halfrond venster hoog (1,1 m, 4,5..5,2 m) boven een breed venster (1,6 m).
  cuts.push(niche([11.96,d*6.3],S_,1.1,4.5,5.25),win([11.96,d*6.3],S_,1.6,1.6,2.6))}
// Westelijke topgevel van het dwarsschip (foto 2013): twee hoge rondboogvensters en een klein venster in de top.
for(const u of [14.6,17.9])cuts.push(niche([u,8.25],W_,.6,2.1,5.0));
cuts.push(niche([UT,8.25],W_,.6,6.4,7.7));
cuts.push(niche([UT,-8.32],E_,.6,6.4,7.7));
// Tussenlid en zalenbouw: deur in het tussenlid, vensters in de zuid- en oostgevel van de zalenbouw.
cuts.push(win([11.87,-9.6],S_,1.6,0,2.2));
for(const v of [-13.5,-17])cuts.push(win([11.33,v],S_,1.6,1.0,2.6));
for(const u of [14,18,22,26])cuts.push(win([u,-19.62],E_,1.6,1.0,2.6));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels (voorkant naast het portaal, langs schip, dwarsschip, tussenlid, zalenbouw en
// noordvleugel); niet verder naar het noorden, daar ligt op u 32 een sloot (AHN-DTM NAP +0,5).
const gp=[[-2.4,-2.6],[-2.4,2.6],[6,5.1],[6,-5.1],[11.2,6.3],[16,9],[24.5,7.4],[29.1,1],[29.9,-15],[20,-20.4],[10.6,-15],[11.1,-6.5]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Gereformeerde Kerk Twijzelerheide',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0059100000836856'],description:'Neoromaanse kerk uit 1911 met T-vormige plattegrond: schip en even hoog dwarsschip onder zadeldaken van 45°, dakruiter met achtkante spits (2007) op de voorgevel, ingangsportaal, lagere noordvleugel met dwarse nok, plat tussenlid en zalenbouw; oorsprong midden op de voorgevel, X-as noordnoordoost langs de nok van het schip.',realWorld:{groundNapM:NAP,eaveNapM:+(eaveV(VW)+NAP).toFixed(2),ridgeNapM:11.78,turretCorniceNapM:13.5,spireTopNapM:17.2,northWingRidgeNapM:7.9,linkRoofNapM:4.25,hallRoofNapM:5.25,naveM:[16.27,8.7],transeptM:[8.62,16.57],lengthM:29.3,built:1911,restored:2007},sources:['https://reliwiki.nl/index.php/Twijzelerheide,_Bjirkewei_86_-_Gereformeerde_Kerk','https://commons.wikimedia.org/wiki/File:Twizelerheide,_Grifformearde_tsjerke.jpg','https://commons.wikimedia.org/wiki/File:Twizelerheide,_grifformearde_tsjerke.jpg','https://commons.wikimedia.org/wiki/File:Gereformeerde_Kerk_in_Twijzelerheide_-_Religieus_Erfgoed,_02-11-1990,_signatuur_73171.jpg','https://commons.wikimedia.org/wiki/File:Twizelerheide,_Grifformearde_tsjerke,_gevelstien.jpg','https://www.openstreetmap.org/way/275030810','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0059100000836856','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
