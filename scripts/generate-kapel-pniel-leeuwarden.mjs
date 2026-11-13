import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Kapel Pniël Leeuwarden (Carel Fabritiusstraat 31): Nederlands Hervormde kapel van Hero Feddema & Zn. uit 1925 in een
// sobere Amsterdamse-Schoolstijl, sinds 2016 deel van de Johan Willem Frisoschool. Zaal onder een steil zadeldak met de
// voorgevel (getrapte reeks hoge smalle vensters, ingangsportaal) naar het noorden, halverwege een dwarskap aan beide
// zijden met eigen topgevel, aan de straatzijde (west) een laag portaal, en aan de zuidkant een woonhuis-achtige aanbouw
// met schilddak, platte delen en een dwars schilddakje. Alles is één BAG-pand: 0080100000371571 (BAG-bouwjaar 1916).
// Stelsel: u noord langs de nok (RD 8,6° oost van noord, nokrichting uit de 3D BAG-dakvlakken; de langsgevels in de BAG
// lopen 8,4..9,1°), v west, u = 0 / v = 0 op RD 182299,94 / 578518,00 (op de nok, midden tussen de dwarskappen);
// z boven maaiveld NAP +0,8 m (AHN-DTM rond de kapel 0,7..0,95).
const slug='kapel-pniel-leeuwarden',B=-.3,NAP=.8,O=[182299.94,578518.0],axis=[.149535,.988756];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlakken uit de 3D BAG (LoD2.2) in het eigen stelsel, z = a u + b v + c in NAP, omgerekend naar maaiveld.
const nap=([a,b,c])=>[a,b,c-NAP];

// Zaal: oostgevel v -6,45, westgevel v 6,35, zuidgevel u -16,5, voorgevel u 15,85 (BAG). Zadeldak 47,3° (3D BAG
// 1,079 en 1,089 per m) met de nok op NAP +13,09 (AHN-DSM 13,0..13,1), goot NAP +6,15.
const U0=-16.5,U1=15.85,VE=-6.45,VW=6.35,VC=-.05,SN=1.084,RN=13.09-NAP,E=RN-SN*(VW-VC);
const nave=roofed(rect(U0,VE,U1,VW),[[0,-SN,RN+SN*VC],[0,SN,RN-SN*VC]]);
// Bakgoot langs beide langsgevels (voorgevelfoto 2010: witte bakgoot die 0,3..0,4 m uitsteekt; tekening 1925): kraag
// van 50° tot 0,4 m buiten de muur, onderbroken door de dwarskappen.
const gutter=(u0,u1,v,d)=>{const p=[];for(const u of [u0,u1])for(const [dv,z] of [[-.3,E-1.15],[.4,E-.3],[.4,E+.1],[-.3,E+.1]])p.push([u,v+d*dv,z]);return hull(p)};
const gutters=[gutter(U0,-3.86,VW,1),gutter(2.31,U1,VW,1),gutter(U0,-3.65,VE,-1),gutter(2.75,U1,VE,-1)];
// Schoorsteen op de top van de voorgevel (foto 2010, tekening 1925): 0,9 m breed, 0,6 m boven de nok.
const frontChimney=prism(rect(14.95,VC-.45,U1,VC+.45),RN-2.5,RN+.6);
// Ingangsportaal voor de voorgevel (BAG u 15,85..17,28, v -2,54..2,53; plat dak NAP +3,7, foto: luifel op circa 3 m).
const porch=prism(rect(U1-.1,-2.53,17.25,2.5),B,3.7-NAP);

// Dwarskappen (3D BAG): oost u -3,65..2,75 met de gevel 0,4 m voor de oostgevel (v -6,85), nok NAP +11,27; west
// u -3,86..2,31 met de gevel op v 6,61, nok NAP +11,29; beide 59° (1,64..1,68 per m), goot NAP +6,0..6,2.
const cross=(u0,u1,v0,v1,ridge,s)=>{const c=(u0+u1)/2,r=ridge-NAP;return roofed(rect(u0,v0,u1,v1),[[s,0,r-s*c],[-s,0,r+s*c]])};
const CE=(-3.65+2.75)/2,CW=(-3.86+2.31)/2,VXE=-6.85,VXW=6.61;
const crossEast=cross(-3.65,2.75,VXE,-1.0,11.27,1.65),crossWest=cross(-3.86,2.31,1.0,VXW,11.29,1.66);
// Laag portaal aan de straatzijde voor de westelijke dwarskap (BAG tot v 8,12; dak NAP +3,6 aflopend naar 3,45).
const sidePorch=roofed([[-3.74,VW-.05],[2.29,VW-.05],[2.29,6.64],[1.51,6.64],[1.51,8.12],[-2.97,8.12],[-2.97,6.64],[-3.74,6.64]],[nap([0,-.103,4.274])]);

// Zuidelijke aanbouw (BAG u -29,8..-16,5; 3D BAG): hoofdvolume v -1,3..6,77 onder een zadeldak 37,5° met de nok op
// NAP +11,44 (v 2,94) en een schild aan de zuidkant (45,7°); daar oostelijk van een plat deel op NAP +7,83, een plat
// deel op NAP +4,0 en een dwars schilddakje met de nok op NAP +10,13 dat naar het oosten afschildt.
const annex=roofed(rect(-29.8,-1.3,-16.45,6.77),[nap([0,-.775,13.698]),nap([0,.759,9.189]),nap([1.024,0,38.801])]);
const flatHigh=prism(rect(-20.5,-6.8,-16.45,-1.2),B,7.83-NAP);
const flatLow=prism(rect(-25.7,-6.86,-20.44,-1.2),B,4.0-NAP);
const wing=roofed(rect(-24.84,-4.3,-20.54,1.2),[nap([-1.09,0,-14.633]),nap([1.055,0,34.057]),nap([0,.86,11.566])]);
// Schoorsteen in de westhoek tussen aanbouw en zaal (BAG-uitsprong u -16,48..-15,56, v tot 7,24; 3D BAG en AHN-DSM
// NAP +13,8), vergroot tot 0,95 × 0,94 m.
const chimney=prism(rect(-16.45,VW-.05,-15.5,7.24),B,13.81-NAP);

let solid=union([nave,...gutters,frontChimney,porch,crossEast,crossWest,sidePorch,annex,flatHigh,flatLow,wing,chimney]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 hoogte, top van 50° (Kootstertille).
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const N=[1,0],S=[-1,0],W=[0,1],Ea=[0,-1],cuts=[];
// Voorgevel (foto 2010, tekening 1925): getrapte reeks van negen hoge vensters van 0,4 m op 0,6 m steek, onderkant
// 5,0 m, toppen 10,0 / 9,3 / 8,7 / 8,1 / 7,4 m van het midden naar buiten; naast het portaal aan beide kanten een rij
// van vijf lage vensters (1,85..2,95 m).
const tops=[10.0,9.3,8.7,8.1,7.4];
for(let k=-4;k<=4;k++)cuts.push(niche([U1,VC+k*.6],N,.4,5.0,tops[Math.abs(k)],.3));
for(const sgn of [-1,1])for(let k=0;k<5;k++)cuts.push(niche([U1,sgn*(2.85+k*.47)],N,.38,1.85,2.95,.3));
// Portaal: dubbele deur in de voorzijde.
for(const v of [-.45,.45])cuts.push(niche([17.25,v],N,.85,0,2.55,.3));
// Dwarskappen: getrapte vensterreeks van zeven (tekening 1925; maten geschat), boven het zijportaal (west) en boven de
// lage aansluiting op de school (oost).
const ctops=[8.6,8.05,7.5,6.95];
for(let k=-3;k<=3;k++){cuts.push(niche([CW+k*.6,VXW],W,.4,3.2,ctops[Math.abs(k)],.3));cuts.push(niche([CE+k*.6,VXE],Ea,.4,4.5,ctops[Math.abs(k)],.3))}
// Zijportaal: dubbele deur naar de straat.
for(const u of [-1.18,-.28])cuts.push(niche([u,8.12],W,.85,0,2.2,.3));
// Westgevel van de zaal (straatzijde): drie vensters per vak (geschat; de oostgevel zit achter de school).
for(const u of [-13.7,-10.1,-6.5,5.0,8.6,12.2])cuts.push(niche([u,VW],W,1.0,1.2,4.4));
// Aanbouw: vensters op begane grond en verdieping in de westgevel en de zuidgevel (geschat, woonhuisindeling).
for(const u of [-27.6,-24.0,-20.4])cuts.push(niche([u,6.77],W,1.0,.9,2.6),niche([u,6.77],W,1.0,4.0,5.9));
for(const v of [.6,4.6])cuts.push(niche([-29.8,v],S,1.0,.9,2.6),niche([-29.8,v],S,1.0,4.0,5.9));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,7..1 m buiten de gevels (west, oost, voor het portaal, voor de zuidgevel).
const gp=[[-10,VW+.8],[10,VW+.8],[0,8.9],[-23,7.6],[-10,VE-.8],[10,VE-.8],[-23,-7.6],[18,0],[16.6,-4],[16.6,4],[-30.6,2.7],[-30.6,-.5]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Kapel Pniël Leeuwarden',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0080100000371571'],description:'Zaalkapel onder een steil zadeldak met getrapte vensterreeks in de noordgevel, ingangsportaal, dwarskappen aan beide zijden, zijportaal en een zuidelijke aanbouw met schilddak; oorsprong op de nok tussen de dwarskappen, X-as noord langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:+(E+NAP).toFixed(2),ridgeNapM:13.09,crossRidgeNapM:[11.27,11.29],annexRidgeNapM:11.44,chimneyNapM:13.81,lengthM:+(17.28+29.8).toFixed(2),naveWidthM:+(VW-VE).toFixed(2),built:1925},sources:['https://nl.wikipedia.org/wiki/Kapel_Pni%C3%ABl_(Leeuwarden)','https://commons.wikimedia.org/wiki/File:Kapel_Pni%C3%ABl_Leeuwarden_kerk_Carel_Fabritiusstraat.jpg','https://commons.wikimedia.org/wiki/File:Herinnering_aan_Pni%C3%ABl_Nederlands_Hervormde_Kapel,_1925,_archiefnr_2086.jpg','https://www.openstreetmap.org/way/302214753','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0080100000371571','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
