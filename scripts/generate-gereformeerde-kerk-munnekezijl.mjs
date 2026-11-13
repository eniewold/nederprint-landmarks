import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Gereformeerde kerk Munnekezijl (Methardusstraat 19): zaalkerk uit 1913 van L. Reitsma (Reliwiki), sinds de fusie de
// Protestantse Kerk van Munnekezijl-Lauwerzijl. Bakstenen zaal onder een zadeldak van 44° met een vierkante toren die uit
// de voorgevel op het zuidoosten oprijst (vierzijdige spits met een uitgezwenkte voet), een ingangsportaal met gebogen
// topgevel en twee lessenaarsdaken ernaast, verspringende langsgevels (drie traveeën met lisenen, een uitgebouwde travee
// met lagere goot en een achterste travee met hogere goot), een wolfseind boven de achtergevel met oculus, en achter de
// kerk een zalenbouw onder een dwars zadeldak met portaal en een plat tussenlid. Alles is één BAG-pand: 0079100000357918.
// Stelsel: u zuidoost langs de nok (RD -33,13° vanaf oost, uit de BAG-langsgevels en de 3D BAG-dakvlakken), v noordoost,
// u = 0 / v = 0 op RD 214043,807 / 591157,846 (voorgevel van de zaal op de nokas); z boven maaiveld NAP +0,85 m
// (AHN-DTM 0,8..1,1; 3D BAG 0,76).
const slug='gereformeerde-kerk-munnekezijl',B=-.3,NAP=.85,O=[214043.807,591157.846],axis=[.837439,-.546531];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};

// Zaal: zadeldak 44° (3D BAG 0,973 per m aan beide kanten), nok NAP +13,45 op v 0 (3D BAG 13,43..13,48, AHN 13,3..13,4).
// Wolfseind boven de achtergevel: 3D BAG-vlak 1,011 per m vanaf het nokeinde op u -18,7 tot NAP +10,7 op de achtergevel.
const S=.973,RN=13.45-NAP,HIP=1.011,UH=-18.7,UR=-21.4;
const nap=z=>z-NAP,eave=v=>RN-S*Math.abs(v);
const planes=[[0,-S,RN],[0,S,RN],[HIP,0,RN-HIP*UH]];
// Plattegrond (BAG): voorste deel u -12,75..0 tussen v ±6,44; uitgebouwde travee u -17,25..-12,75 tot v ±7,48 (goot NAP
// +6,13..6,21); achterste deel u -21,4..-17,25 met de noordoostgevel 0,73 m ingesprongen (goot NAP +7,89).
const VF=6.44,VB=7.48,VR=5.71,U1=-12.75,U2=-17.25;
const nave=roofed([[0,-VF],[0,VF],[U1,VF],[U1,VB],[U2,VB],[U2,VR],[UR,VR],[UR,-VF],[U2,-VF],[U2,-VB],[U1,-VB],[U1,-VF]],planes);
// Bakgoot langs de langsgevels (foto's: witte goot): kraag van 47° tot 0,3 m buiten de muur.
const gutter=(u0,u1,v,d)=>{const E=eave(v),p=[];for(const u of [u0,u1])for(const [dv,z] of [[-.3,E-.85],[.3,E-.2],[.3,E+.1],[-.3,E+.1]])p.push([u,v+d*dv,z]);return hull(p)};
const gutters=[gutter(U1,0,VF,1),gutter(U1,0,-VF,-1),gutter(U2,U1,VB,1),gutter(U2,U1,-VB,-1),gutter(UR,U2,VR,1),gutter(UR,U2,-VF,-1)];
// Lisenen tussen de drie traveeën van het voorste deel en op de hoeken (foto's): 0,6 m breed, 0,3 m uit de muur.
const lis=[];for(const u of [-.3,-4.25,-8.5,U1+.3])lis.push(prism(rect(u-.3,VF-.05,u+.3,VF+.3),B,eave(VF)-.2),prism(rect(u-.3,-VF-.3,u+.3,-VF+.05),B,eave(VF)-.2));

// Toren: vierkant van 3,26 m (BAG-portaalbreedte, AHN), midden op u 0,05 (AHN: spitstop op u 0..0,5), 1,7 m voor de
// voorgevel. Kroonlijst NAP +15,4 (AHN-DSM 15,2..15,7 op de torenrand, foto's) met een kraag van 45°; vierzijdige spits
// met uitgezwenkte voet tot NAP +20,8 (AHN-DSM 19,0 op 0,5 m en 17,0..17,6 op 1 m van de as; de pixel van 22,6 is de
// windwijzer).
const TU=.05,TH=1.63,TC=15.4-NAP,TOP=20.8-NAP;
const tower=prism(rect(TU-TH,-TH,TU+TH,TH),B,TC-.3);
const sq=(r,z)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[TU+a*r,b*r,z]);
const cornice=hull([...sq(TH,TC-.75),...sq(TH+.3,TC-.45),...sq(TH+.3,TC)]);
const flare=hull([...sq(TH+.3,TC-.05),...sq(TH+.3,TC+.1),...sq(1.42,TC+.75)]);
const spire=hull([...sq(1.42,TC+.7),[TU,0,TOP]]);

// Ingangsportaal voor de toren (foto's): 3,8 m breed, gebogen topgevel van 4,2 tot 5,0 m, voorvlak op de BAG-lijn u 1,79.
const arch=[];for(let k=0;k<=8;k++){const t=-1+k/4;arch.push([t*1.9,4.2+.8*(1-t*t)])}
const portal=hull([[1.85,-1.9,B],[1.85,1.9,B],[TU+TH-.1,-1.9,B],[TU+TH-.1,1.9,B],...arch.flatMap(([v,z])=>[[1.85,v,z],[TU+TH-.1,v,z]])]);
// Lessenaarsdaken naast het portaal (BAG u 0..1,5, v ±1,6..3,34): 3,6 m tegen de gevel, 2,6 m aan de voorkant.
const leanto=d=>roofed(rect(-.1,d>0?1.5:-3.34,1.5,d>0?3.34:-1.5),[[-.667,0,3.6]]);

// Achteruitbouw midden tegen de achtergevel (BAG u -22,22..-21,4, v -2,26..2,22; 3D BAG plat dak NAP +5,83).
const rear=prism(rect(-22.22,-2.26,UR+.1,2.22),B,4.95);
// Plat tussenlid op de zuidwesthoek (3D BAG en AHN NAP +4,8): u -23,65..-17,25, v -12,33..-4,77.
const link=prism(rect(-23.7,-12.33,-17.25+.05,-4.77),B,nap(4.8));
// Zalenbouw: zadeldak met de nok dwars op de kerk (u -27,4, NAP +7,8; hellingen 0,96..0,97), u -31,08..-23,65, v -7,96..4,5.
const AU=-27.4,AR=nap(7.8),AS=.965;
const hall=roofed(rect(-31.08,-7.96,-23.65,4.5),[[AS,0,AR-AS*AU],[-AS,0,AR+AS*AU]]);
// Portaal op de noordoostgevel van de zalenbouw (3D BAG): u -28,96..-25,72, v 4,5..6,01, nok NAP +5,56, helling 1,13.
const porch=roofed(rect(-28.96,4.4,-25.72,6.01),[[1.13,0,nap(5.56)+1.13*27.34],[-1.13,0,nap(5.56)-1.13*27.34]]);
// Schoorsteen op de top van de noordoostgevel van de zalenbouw (foto 1990): 0,9 × 0,9 m tot circa 1 m boven de nok.
const chimney=prism(rect(AU-.45,3.4,AU+.45,4.3),5,AR+1.0);

let solid=union([nave,...gutters,...lis,tower,cornice,flare,spire,portal,leanto(1),leanto(-1),rear,link,hall,porch,chimney]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 hoogte, top van 50°.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const SE=[1,0],NW=[-1,0],NE=[0,1],SW=[0,-1],cuts=[];
// Voorgevel (frontale foto's op Commons, 1990 en later): hoge rondboogvensters naast de toren (0,95 m, 4,6..8,2 m), twee lage vensters
// per kant (0,6 m, 1,3..2,7 m), in de lessenaars twee kleine vensters; in het portaal de deur met bovenlicht (1,8 m, 3,3 m).
for(const d of [1,-1]){cuts.push(niche([0,d*3.05],SE,.95,4.6,8.2),niche([0,d*4.35],SE,.6,1.3,2.7),niche([0,d*5.3],SE,.6,1.3,2.7));
  cuts.push(niche([1.5,d*2.15],SE,.45,1.5,2.2,.3),niche([1.5,d*2.8],SE,.45,1.5,2.2,.3))}
cuts.push(niche([1.85,0],SE,1.8,0,3.3,.3));
// Toren: hoog smal venster en twee kleine vensters in het voorvlak, uurwerk daarboven, twee galmgaten per zijvlak.
const TF=TU+TH;
cuts.push(niche([TF,0],SE,.55,8.6,11.6,.3),niche([TF,-.35],SE,.45,6.2,6.9,.3),niche([TF,.35],SE,.45,6.7,7.4,.3));
cuts.push(niche([TF,0],SE,.9,12.4,13.3,.25));
for(const d of [1,-1])for(const s of [-.45,.45])cuts.push(niche([TU+s,d*TH],d>0?NE:SW,.4,12.1,13.6,.3));
// Langsgevels: per travee van het voorste deel drie hoge rondboogvensters (0,5 m, 1,8..5,0 m), in de uitgebouwde travee
// drie lage (0,6 m, 1,8..3,6 m), in het achterste deel drie hoog geplaatste (0,6 m, 4,6..6,2 m).
for(const d of [1,-1]){const n=d>0?NE:SW;
  for(const uc of [-2.12,-6.37,-10.62])for(const s of [-.9,0,.9])cuts.push(niche([uc+s,d*VF],n,.5,1.8,5.0));
  for(const s of [-1.2,0,1.2])cuts.push(niche([-15+s,d*VB],n,.6,1.8,3.6));
  for(const s of [-1.1,0,1.1])cuts.push(niche([-19.3+s,d>0?VR:-VF],n,.6,4.6,6.2))}
// Achtergevel: oculus van 2,2 m boven de achteruitbouw, bovenaan spits (50°) zodat hij zonder steun print.
cuts.push(hull([UR-.3,UR+.35].flatMap(u=>[[1.1,6.6],[.78,5.82],[0,5.5],[-.78,5.82],[-1.1,6.6],[0,7.92]].map(([v,z])=>[u,v,z]))));
// Zalenbouw: vijf hoge vensters in de noordwestgevel (foto 1990), deur met zijlichten in het portaal.
for(const v of [-6.2,-3.6,-1,1.6,3.6])cuts.push(niche([-31.08,v],NW,.7,.9,2.9));
cuts.push(niche([-27.34,6.01],NE,1.6,0,2.4,.3));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels (voorkant, beide langsgevels, tussenlid, zalenbouw en het binnenplaatsje).
const gp=[[2.4,-2.6],[2.4,2.6],[-6,7.3],[-15,8.3],[-6,-7.3],[-15,-8.3],[-20,-13.1],[-22.9,3],[-32,-3],[-32,2.5],[-27,-8.8],[-24.3,5.3]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Gereformeerde kerk Munnekezijl',origin:O,xAxis:axis,groundOffsetMetres:-.45,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0079100000357918'],description:'Zaalkerk uit 1913 (L. Reitsma) onder een zadeldak van 44° met wolfseind, een vierkante toren met vierzijdige spits die uit de voorgevel op het zuidoosten oprijst, ingangsportaal met lessenaarsdaken, verspringende langsgevels met lisenen, en daarachter een zalenbouw onder een dwars zadeldak met plat tussenlid; oorsprong midden op de voorgevel van de zaal, X-as zuidoost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:+(eave(VF)+NAP).toFixed(2),ridgeNapM:13.45,rearHipNapM:10.72,towerCorniceNapM:15.4,spireTopNapM:20.8,hallRidgeNapM:7.8,linkRoofNapM:4.8,naveM:[21.4,12.88],towerM:3.26,lengthM:33.0,built:1913},sources:['https://reliwiki.nl/index.php/Munnekezijl,_Methardusstraat_19_-_Protestantse_Kerk','https://commons.wikimedia.org/wiki/File:Kerk_in_Munnekezijl.JPG','https://commons.wikimedia.org/wiki/File:Grifformearde_tsjerke,_Muntsjesyl.jpg','https://commons.wikimedia.org/wiki/File:Religieus_erfgoed_Gereformeerde_Kerk_in_Munnekezijl,_11-04-1990,_signatuur_67210.jpg','https://commons.wikimedia.org/wiki/File:Gereformeerde_Kerk_in_Munnekezijl_Religieus_Erfgoed,_11-04-1990,_signatuur_67211.jpg','https://www.openstreetmap.org/way/275244903','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0079100000357918','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
