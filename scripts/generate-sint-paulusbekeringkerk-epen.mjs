import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Paulusbekeringkerk Epen (gemeente Gulpen-Wittem, rijksmonument 39150): rooms-katholieke waterstaatskerk uit
// 1841-1842 naar plannen van J.H.J. Dumoulin, toren 1847-1848 (Lintzen). Eenbeukig schip onder een zadeldak met
// rondboogvensters, een smaller koor met een halfronde sluiting onder een halve kegel met een vierkante dakruiter, oostelijk
// daarvan de sacristie met een topgevel (beeldnis), een halfingebouwde westtoren met een ingesnoerde achtzijdige naaldspits,
// ten noorden daarvan een lagere natuurstenen toren met tentdak en een onderdoorgang, en aan de westkant een lage platte
// narthex van natuursteen met een vooruitspringend ingangsportaal.
// Stelsel: u naar het oosten (gevels van de BAG lopen op -0,2 tot +0,03 graden van oost), v naar het noorden; (0, 0) op RD
// 192024 / 309787,85 in de nok van het schip. z boven NAP +141,5 (AHN-DTM langs de noordgevel en voor de narthex
// +141,5..+141,75; aan de zuidkant ligt het kerkhof hoger, +142,2..+142,4, en oostelijk naar de weg lager, +141,1).
const slug='sint-paulusbekeringkerk-epen',B=-.7,G=141.5,O=[192024,309787.85];
const axis=[1,0];
const nap=z=>z-G;
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);
const oct=(c,r,ph=0)=>Array.from({length:8},(_,k)=>[c[0]+r*Math.cos(ph+k*Math.PI/4),c[1]+r*Math.sin(ph+k*Math.PI/4)]);
const circ=(c,r,n=48)=>Array.from({length:n},(_,k)=>[c[0]+r*Math.cos(2*Math.PI*k/n),c[1]+r*Math.sin(2*Math.PI*k/n)]);
// Goot/kroonlijst langs een langsgevel op v = w (s = +1 noord, -1 zuid): bovenkant 0,1 m boven de dakrand, 0,3 m uit de
// muur, onderkant onder 49 graden terug de muur in.
const gutter=(s,u0,u1,w,E)=>{const i=w-s*.05,o=w+s*.3;return hull([[u0,i,E-.45],[u1,i,E-.45],[u0,w,E-.45],[u1,w,E-.45],[u0,o,E-.1],[u1,o,E-.1],[u0,o,E+.1],[u1,o,E+.1],[u0,i,E+.1],[u1,i,E+.1]])};
// Kroonlijst rond een rechthoekige romp [u0,v0,u1,v1] op hoogte E, d m uit de muur, onderkant 1,5 d hoog (ook op de hoeken
// steiler dan 45 graden).
const cornice=(r,E,d=.25)=>hull([...at(rect(...r),E-1.5*d-.1),...at(grow(r,d),E-.1),...at(grow(r,d),E+.05)]);

// Schip (BAG: langsgevels op v -6,30 en +6,3, oostgevel op u 10,1; westgevel boven de narthex uit het AHN op u -11,8):
// zadeldak met de nok op NAP +154,55 (AHN 154,5..154,6, 3D BAG 154,60), helling 0,78 per m (AHN; 3D BAG 37,6 en 37,8
// graden), goot daardoor op NAP +149,64 (3D BAG 149,5).
const NU=[-11.8,10.05],NW=6.3,K=.78,NR=nap(154.55),NE=NR-K*NW;
const nave=roofed(rect(NU[0],-NW,NU[1],NW),[[0,K,NR],[0,-K,NR]]);
// Topgevels met een afdekking die 0,3 m boven het dak uitsteekt; de oostelijke staat boven het lagere koordak uit.
const naveGables=[NU[0],NU[1]-.6].map(u=>roofed(rect(u,-NW,u+.6,NW),[[0,K,NR+.3],[0,-K,NR+.3]],40,NE-1));
const naveGutters=[gutter(1,NU[0],NU[1],NW,NE),gutter(-1,NU[0],NU[1],-NW,NE)];
// Noordgevel: zijingang in het midden (BAG: risaliet u -1,13 .. 1,57, 0,3 m diep), tot 4,6 m met een schuine kop.
const sideDoor=hull([[-1.13,NW-.2,B],[1.57,NW-.2,B],[-1.13,NW+.3,B],[1.57,NW+.3,B],[-1.13,NW-.2,4.9],[1.57,NW-.2,4.9],[-1.13,NW+.3,4.4],[1.57,NW+.3,4.4]]);

// Koor (BAG: v -4,76 .. 4,99, recht deel tot u 14,87, halfronde sluiting met straal 4,88): zadeldak met de nok op NAP
// +153,95 (AHN 153,9..154,0, 3D BAG 153,94..154,18), 0,80 per m (AHN; 3D BAG 39..40 graden), goot op NAP +150,05;
// de sluiting als halve kegel met dezelfde helling en de top op de nok in het middelpunt.
const CW=4.88,CR=nap(153.95),KC=.8,CE=CR-KC*CW,CC=[14.87,0],CU0=NU[1]-.4;
const choir=roofed(rect(CU0,-CW,CC[0],CW),[[0,KC,CR],[0,-KC,CR]]);
const halfU=(m,u0)=>m.intersect(prism(rect(u0,-20,u0+30,20),B-1,60));
const apse=halfU(hull([...at(circ(CC,CW),B),...at(circ(CC,CW),CE),[CC[0],CC[1],CR]]),CC[0]-.01);
const choirGutters=[gutter(1,CU0,CC[0],CW,CE),gutter(-1,CU0,CC[0],-CW,CE)];
const apseCor=halfU(hull([...at(circ(CC,CW),CE-.45),...at(circ(CC,CW+.3),CE-.15),...at(circ(CC,CW+.3),CE+.1)]),CC[0]);
// Dakruiter op de nok net voor het middelpunt (AHN 155,5..155,95 op u 13,2 .. 15,1): vierkante lantaarn van 1,4 m tot
// NAP +155,2 met een kroonlijst en een tentdakje tot NAP +156,0 (foto's; kruis weggelaten).
const LC=[14.15,0],LH=.7,LB=[LC[0]-LH,LC[1]-LH,LC[0]+LH,LC[1]+LH],LE=nap(155.2);
const lantern=union([prism(rect(...LB),nap(153.0),LE),cornice(LB,LE,.15),hull([...at(grow(LB,.15),LE+.05),[LC[0],LC[1],nap(156.0)]])]);

// Sacristie (BAG: u tot 23,7, v -3,05 .. 2,96): zadeldak in de lengte, nok op NAP +149,45 (AHN 149,45, 3D BAG 149,59),
// 0,645 per m (3D BAG 32,8 graden), goot op NAP +147,5 (3D BAG 147,53); oostgevel als fronton met afdekking.
const SU=[18.4,23.7],SW=3.0,SR=nap(149.45),KS=.645,SE=SR-KS*SW;
const sacristy=roofed(rect(SU[0],-SW,SU[1],SW),[[0,KS,SR],[0,-KS,SR]]);
const sacGable=roofed(rect(SU[1]-.45,-SW,SU[1],SW),[[0,KS,SR+.3],[0,-KS,SR+.3]],40,SE-1);
const sacGutters=[gutter(1,SU[0],SU[1],SW,SE),gutter(-1,SU[0],SU[1],-SW,SE)];
// Horizontale lijst van het fronton over de oostgevel (foto's), 0,25 m uit de muur met een onderkant van 45 graden,
// onderbroken door de beeldnis.
const sacCor=[[-SW,-.6],[.6,SW]].map(([a,b])=>hull([[SU[1],a,SE-.35],[SU[1],b,SE-.35],[SU[1]+.25,a,SE-.1],[SU[1]+.25,b,SE-.1],[SU[1]+.25,a,SE+.1],[SU[1]+.25,b,SE+.1],[SU[1]-.1,a,SE+.1],[SU[1]-.1,b,SE+.1]]));

// Westtoren (AHN: u -12,3 .. -7,1, v -2,6 .. 2,6; halfingebouwd, de voorkant staat 0,5 m voor de westgevel van het schip):
// kroonlijst op NAP +159,0 (AHN 158,95..159,05), daarop een vierzijdige voet die insnoert tot een achtkant van 3 m over
// de hoeken op NAP +160,2 en een achtzijdige leien naaldspits tot NAP +169,4 (AHN-DSM 169,55 op 0,5 m met bol en kruis;
// foto vanuit het westen: naald ongeveer drie keer zo hoog als breed, een graat naar voren).
const TB=[-12.3,-2.6,-7.1,2.6],TC=[-9.7,0],TE=nap(159.0),TS=nap(160.2),TT=nap(169.4);
const shaft=prism(rect(...TB),B,TE);
const towerCor=cornice(TB,TE,.25);
const skirt=hull([...at(grow(TB,.25),TE+.05),...at(oct(TC,1.5),TS)]);
const needle=hull([...at(oct(TC,1.5),TS-.05),[TC[0],TC[1],TT]]);

// Lagere toren ten noorden van de westtoren (BAG en AHN: u -13,3 .. -9,27, v 5,6 .. 9,95, natuursteen): goot op NAP
// +150,65 (AHN 150,6..150,75, 3D BAG 150,1), tentdak tot NAP +153,1 (3D BAG 153,15, AHN 152,75).
const LTB=[-13.3,5.6,-9.27,9.95],LTC=[(LTB[0]+LTB[2])/2,(LTB[1]+LTB[3])/2],LTE=nap(150.65);
const lowTower=union([prism(rect(...LTB),B,LTE),cornice(LTB,LTE,.2),hull([...at(grow(LTB,.2),LTE+.05),[LTC[0],LTC[1],nap(153.1)]])]);
// Lage aanbouw ten noorden daarvan (BAG u -13,08 .. -9,27, v tot 11,93), plat op NAP +144,5 (AHN 144,3..144,55).
const northAnnex=prism(rect(-13.1,9.8,-9.27,11.93),B,nap(144.5));

// Narthex (BAG: u -15,26 .. -11,2 over v -7,85 .. 9,78 en u tot -9,63 over v 2,58 .. 9,78): plat dak op NAP +146,4
// (AHN 146,35, 3D BAG 146,36..146,44) met een afdekking; ingangsportaal (BAG u -15,95, v -2,47 .. 2,57) tot NAP +146,85.
const XE=nap(146.4);
const narthex=union([prism(rect(-15.25,-7.85,-11.0,9.78),B,XE),prism(rect(-15.25,2.58,-9.5,9.78),B,XE),cornice([-15.25,-7.85,-11.2,9.78],XE,.15),prism(rect(-15.95,-2.47,-15.0,2.57),B,nap(146.85)),cornice([-15.95,-2.47,-15.2,2.57],nap(146.85),.15)]);

let solid=union([nave,...naveGables,...naveGutters,sideDoor,choir,apse,...choirGutters,apseCor,lantern,sacristy,sacGable,...sacGutters,...sacCor,shaft,towerCor,skirt,needle,lowTower,northAnnex,narthex]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het model-nul; boog met een top van 60
// graden (of recht met arch:false) en een plafond dat onder 45 graden de muur in loopt, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch=true}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=arch?[[-r,z0,0],[r,z0,0],[r,z1-r*1.2,1],[0,z1,1],[-r,z1-r*1.2,1]]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const roundWindow=(c,n,r,zc,depth=.3)=>{const t=[-n[1],n[0]],pts=[];for(let k=0;k<16;k++){const a=2*Math.PI*k/16;for(const [dd,rr] of [[-.1,r+.1],[depth,r-depth]])pts.push([c[0]+t[0]*rr*Math.cos(a)-n[0]*dd,c[1]+t[1]*rr*Math.cos(a)-n[1]*dd,zc+rr*Math.sin(a)])}return hull(pts)};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0],cuts=[];
// Schip: vijf traveeën van 4,3 m met rondboogvensters van 1,5 m (foto's vanaf het zuidoosten: 3,4 tot 7,3 m); aan de
// noordkant in het middelste travee de zijingang (deur 1,4 m tot 3,4 m).
const bays=[-8.4,-4.1,.22,4.5,8.8];
for(const u of bays){cuts.push(opening([u,-NW],S,1.5,3.4,7.3));if(u!==.22)cuts.push(opening([u,NW],N,1.5,3.4,7.3))}
cuts.push(opening([.22,NW+.3],N,1.4,0,3.4,{depth:.5}));
// Westgevel van het schip boven de narthex: een rondboogvenster van 1,4 m aan weerszijden van de toren (foto vanuit het
// westen, 6,35 tot 9,15 m), een derde in de toren zelf.
for(const v of [-4.15,4.15])cuts.push(opening([NU[0],v],W,1.4,6.35,9.15));
cuts.push(opening([TB[0],TC[1]],W,1.4,6.35,9.15));
// Koor: in beide zijwanden een rondboogvenster van 1,5 m; de halfronde sluiting is aan de buitenkant blind.
for(const s of [1,-1])cuts.push(opening([12.45,s*CW],[0,s],1.5,3.6,7.6));
// Toren: oculus van 0,9 m in de westgevel (12,85 m), galmgaten van 0,9 m aan vier kanten (14,9 tot 16,5 m).
cuts.push(roundWindow([TB[0],TC[1]],W,.45,12.85));
cuts.push(opening([TB[0],TC[1]],W,.9,14.9,16.5),opening([TB[2],TC[1]],E,.9,14.9,16.5),opening([TC[0],TB[3]],N,.9,14.9,16.5),opening([TC[0],TB[1]],S,.9,14.9,16.5));
// Lagere toren: twee rondboogvensters van 0,6 m in de west- en noordgevel boven de narthex (5,6 tot 7,6 m); de
// onderdoorgang van het voetpad als diepe nis van 2,4 m breed tot 3,4 m aan de west- en oostkant.
for(const d of [-.55,.55]){cuts.push(opening([LTB[0],LTC[1]+d],W,.6,5.6,7.6),opening([LTC[0]+d,LTB[3]],N,.6,5.6,7.6))}
cuts.push(opening([-15.25,7.75],W,2.4,0,3.4,{depth:.8}),opening([LTB[2],7.75],E,2.4,0,3.4,{depth:.8}));
// Narthex (foto vanuit het westen): deur van 1,6 m in het portaal tot 3,3 m, links ervan twee smalle vensters, rechts een
// smal venster en twee kleine vensters.
cuts.push(opening([-15.95,.05],W,1.6,0,3.3,{depth:.5}));
for(const v of [3.75,4.85])cuts.push(opening([-15.25,v],W,.6,1.2,3.6));
cuts.push(opening([-15.25,-3.7],W,.7,1.2,3.6));
for(const v of [-5.4,-6.4])cuts.push(opening([-15.25,v],W,.55,2.4,3.6));
// Sacristie: beeldnis van 1,0 m in de oostgevel (4,2 tot 6,6 m), daaronder een rechthoekig venster; in de zijgevels een
// rondboogvenster boven een klein rechthoekig venster (foto's vanaf het zuidoosten en noordoosten).
cuts.push(opening([SU[1],0],E,1.0,4.2,6.6,{depth:.4}),opening([SU[1],0],E,.9,1.6,3.4,{arch:false}));
for(const s of [1,-1])cuts.push(opening([21.3,s*SW],[0,s],.8,3.3,5.1),opening([21.3,s*SW],[0,s],.8,.9,2.1,{arch:false}));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de narthex, het portaal, beide langsgevels, het koor en de sacristie (AHN-DTM
// +141,5..+141,75 aan de noord- en westkant, +142,0..+142,4 aan de zuidkant). De lagere strook oostelijk van de sacristie
// (+141,15, naar de keermuur aan de weg) en het lagere terrein ten noorden van de lage toren vallen er bewust buiten; daar
// staat de voet met groundOffsetMetres -0,42 (in plaats van -0,3) nog ruim in het PDOK-maaiveld.
const gp=[[-16.7,7.5],[-16.8,0],[-16.1,-6],[-12,-8.7],[-6,-7.1],[3,-7.1],[12,-5.7],[17,-5.6],[21,-3.8],[13,5.7],[6,7.1],[-4,7.1]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Paulusbekeringkerk Epen',origin:O,xAxis:axis,groundOffsetMetres:-.42,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.1729100001031730'],description:'Waterstaatskerk uit 1841-1842 (J.H.J. Dumoulin) met eenbeukig schip en rondboogvensters onder een zadeldak, een smaller koor met halfronde sluiting onder een halve kegel met dakruiter, een sacristie met frontongevel, een halfingebouwde westtoren uit 1847-1848 met ingesnoerde achtzijdige naaldspits, een lagere natuurstenen noordtoren met tentdak en onderdoorgang, en een platte natuurstenen narthex met ingangsportaal; oorsprong in de nok van het schip, X-as naar het oosten.',realWorld:{groundNapM:G,naveRidgeNapM:154.55,naveEaveNapM:+(G+NE).toFixed(2),naveRoofSlopeDeg:38,naveM:[21.85,12.6],choirRidgeNapM:153.95,choirEaveNapM:+(G+CE).toFixed(2),choirWidthM:2*CW,apseRadiusM:CW,lanternTopNapM:156.0,sacristyRidgeNapM:149.45,towerM:[5.2,5.2],towerCorniceNapM:159.0,spireTopNapM:169.4,lowTowerTopNapM:153.1,narthexRoofNapM:146.4,built:'1841-1842, toren 1847-1848'},sources:['https://nl.wikipedia.org/wiki/Sint-Paulusbekeringkerk_(Epen)','https://monumentenregister.cultureelerfgoed.nl/monumenten/39150','https://commons.wikimedia.org/wiki/Category:Sint_Paulus_Bekering_(Epen)','https://www.wikidata.org/wiki/Q2055927','https://www.openstreetmap.org/way/274370714','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1729100001031730','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
