import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Willibrorduskerk Geijsteren (gemeente Venray): rooms-katholieke zaalkerk van Alphons Boosten, gereed in 1949, ter
// vervanging van de in 1944 verwoeste neogotische kerk. Baksteen, geen toren. Hoog schip onder een steil zadeldak met een
// halfrond afgesloten koor onder een halve kegel; aan de noordwestkant loopt het dak als sleepdak door over een lage zijbeuk
// en buigt het onderaan uit (ook zichtbaar in de voorgevel). Voorgevel met groot roosvenster; zuidoostgevel met hoge
// rondboogvensters, een vierpasvenster, een ingangsportaal met topgevel en een lagere sacristie onder een lessenaarsdak;
// voor de zijbeuk een tweede portaal met zadeldak in de lengte; een steunbeer op de zuidhoek en twee schuine steunberen aan
// de koorsluiting. Ten noordwesten van de kerk staat de betonnen open klokkentoren van P.W. Lerou uit 1979 (geen BAG-pand).
// Stelsel: u langs de nok naar het noordoosten (BAG-gevels en AHN-nok op 63,1 graden van oost), w naar het noordwesten met
// w = 0 in de nok; (0, 0) op RD 200961,56 / 395953,21. z boven NAP +18,05: het kerkplateau (AHN-DTM +18,0..+18,1 voor de
// voorgevel en langs beide langsgevels); achter het koor en naast de sacristie zakt het terrein naar +15,9.
const slug='sint-willibrorduskerk-geijsteren',B=-2.5,G=18.05,O=[200961.56,395953.21];
const axis=[.4524,.8918];
const nap=z=>z-G;
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);
const circ=(c,r,n=48,a0=0,a1=2*Math.PI)=>Array.from({length:n+1},(_,k)=>[c[0]+r*Math.cos(a0+(a1-a0)*k/n),c[1]+r*Math.sin(a0+(a1-a0)*k/n)]);
// Goot langs een langsgevel op w (s = +1 noordwest, -1 zuidoost): bovenkant 0,1 m boven de dakrand, 0,3 m uit de muur,
// onderkant onder 49 graden terug de muur in.
const gutter=(s,u0,u1,w,E)=>{const i=w-s*.05,o=w+s*.3;return hull([[u0,i,E-.45],[u1,i,E-.45],[u0,w,E-.45],[u1,w,E-.45],[u0,o,E-.1],[u1,o,E-.1],[u0,o,E+.1],[u1,o,E+.1],[u0,i,E+.1],[u1,i,E+.1]])};
const cornice=(r,E,d=.2)=>hull([...at(rect(...r),E-1.5*d-.1),...at(grow(r,d),E-.1),...at(grow(r,d),E+.05)]);
// Steunbeer tegen een gevel: [u0,u1] langs de gevel op w, d m diep (s = richting naar buiten), tot z1 met een afzaat
// onder 55 graden de muur in.
const buttress=(u0,u1,w,s,d,z1,z0=B)=>{const o=w+s*d,i=w-s*.05;return hull([[u0,i,z0],[u1,i,z0],[u0,o,z0],[u1,o,z0],[u0,o,z1],[u1,o,z1],[u0,i,z1+1.45*d],[u1,i,z1+1.45*d]])};

// Schip en zijbeuk onder één zadeldak (BAG: voorgevel op u -14,07, zuidoostgevel op w -4,85, noordwestgevel van de zijbeuk
// op w 9,1). Nok op NAP +34,62 (AHN 34,57..34,64 over de hele lengte, 3D BAG 34,64..34,68) op w 0, beide dakvlakken
// 1,09 per m (AHN 1,089 en 1,096; 3D BAG 46,8 en 47,3 graden). Goot zuidoost op NAP +29,33 (3D BAG 28,8 aan de gootrand).
// Noordwest loopt het dak door tot w 7,75 (NAP +26,17, AHN 26,27..26,39) en buigt dan uit naar 0,67 per m tot de goot op
// NAP +25,27 (AHN 25,6 op w 8,75; 3D BAG 25,0); op de foto vanuit het zuiden is die uitbuiging in de voorgevel te zien.
const R=nap(34.62),K=1.09,F=.67,SW_=-4.85,NW=9.1,KW=7.75,KZ=R-K*KW,NE=KZ-F*(NW-KW),SE=R-K*-SW_,U0=-14.07,UA=12.45;
const flare=(poly)=>roofed(poly,[[0,-F,KZ+F*KW]]);
const nave=roofed(rect(U0,SW_,UA,NW),[[0,K,R],[0,-K,R]]);
const naveFlare=flare(rect(U0,6.5,UA,NW));
// Zijbeuk: loopt 1,37 m langs de koorsluiting door tot u 13,82 met een rechte eindgevel; op het eind een uitbouw van 1,2 m
// (BAG u 12,22 .. 13,85 tot w 10,33) onder hetzelfde uitbuigende dak (AHN 24,6 op w 9,75).
const aisleEnd=union([roofed(rect(UA-.1,4.0,13.82,NW),[[0,-K,R]]),flare(rect(UA-.1,6.5,13.82,NW)),flare(rect(12.22,NW-.1,13.85,10.33))]);
const naveGutters=[gutter(-1,U0,UA,SW_,SE),gutter(1,U0,12.22,NW,NE),gutter(1,12.22,13.85,10.33,KZ-F*(10.33-KW))];

// Koor: halfronde sluiting om (12,45, 0) met straal 4,85 (BAG 4,71..4,82, gelijk aan de halve breedte van het schip) onder
// een halve kegel met dezelfde helling en de top in de nok (AHN 34,2 op u 13 tot 30,1 op u 17; 3D BAG 48 graden).
const AC=[UA,0],AR=4.85;
const halfU=(m,u0)=>m.intersect(prism(rect(u0,-20,u0+30,20),B-1,60));
const apse=halfU(hull([...at(circ(AC,AR),B),...at(circ(AC,AR),SE),[AC[0],AC[1],R]]),UA-.01);
const apseGutter=halfU(hull([...at(circ(AC,AR),SE-.45),...at(circ(AC,AR+.3),SE-.1),...at(circ(AC,AR+.3),SE+.1)]),UA);
// Twee schuine steunberen aan de sluiting (BAG: blokjes van 0,75 m op 48 graden van de as, tot 0,7 m buiten de muur), tot
// 6,5 m met een afzaat (foto's tonen alleen de onderkant; hoogte geschat).
const apseButtresses=[48,-48].map(d=>buttress(-.375,.375,AR-.1,1,.8,6.5).rotate([0,0,d-90]).translate([AC[0],AC[1],0]));

// Zuidhoek: steunbeer van 0,75 bij 0,75 m (BAG) gelijk met de voorgevel, tot 7,5 m, daarboven versmald tot 0,4 m en tot
// 10,4 m (foto vanuit het zuiden: twee natuurstenen afzaten onder de goot).
const cornerPier=union([buttress(U0,U0+.75,SW_,-1,.75,7.5),buttress(U0,U0+.75,SW_,-1,.4,10.4)]);

// Portaal in de zuidoostgevel (BAG u -11,86 .. -7,93 tot w -6,81): topgevel naar het zuidoosten, nok op NAP +23,0 tegen de
// gevel, goten op NAP +21,4 (3D BAG 38,4 en 39,2 graden).
const PC=-9.895,PR=nap(23.0),PK=.81;
const porchSE=roofed(rect(-11.86,-6.81,-7.93,SW_+.2),[[PK,0,PR-PK*PC],[-PK,0,PR+PK*PC]]);
// Portaal voor de zijbeuk aan de voorkant (BAG u -16,52 .. -14,07, w 3,95 .. 9,1): zadeldak in de lengte, nok op NAP +23,45
// op w 6,55 (AHN 23,4; 3D BAG 23,4..23,6), dakvlakken 0,93 per m (3D BAG 42,7 en 43,2 graden), goten op NAP +21,05.
const QW=6.55,QR=nap(23.45),QK=.93;
const porchW=roofed(rect(-16.52,3.95,U0+.2,NW),[[0,QK,QR-QK*QW],[0,-QK,QR+QK*QW]]);
const porchWGutters=[gutter(1,-16.52,U0,NW,QR-QK*(NW-QW)),gutter(-1,-16.52,U0,3.95,QR-QK*(QW-3.95))];

// Sacristie tegen de zuidoostgevel (BAG u 6,17 .. 13,12, w tot -8,82): lessenaarsdak van NAP +26,02 tegen de gevel tot de
// goot op NAP +22,88 (3D BAG: één vlak, 38,4 graden; AHN 24,5 op w -7,3); rechte kopgevel naar het zuidwesten (foto).
const SK=.791,SR=nap(26.02)-SK*SW_,SU=[6.17,13.12],SWW=-8.82,SE2=SR+SK*SWW;
const sacristy=roofed(rect(SU[0],SWW,SU[1],SW_+.2),[[0,SK,SR]]);
const sacGutter=gutter(-1,SU[0],SU[1],SWW,SE2);
const sacPier=buttress(SU[0],SU[0]+.6,SWW,-1,.5,3.0);

// Ventilatiekoker of schoorsteen op het noordwestelijke dakvlak (AHN-piek tot NAP +32,7 op u 2,5, w 4,25; zichtbaar op
// de luchtfoto met slagschaduw), 1,2 bij 1,2 m.
const chim=prism(rect(1.9,3.65,3.1,4.85),R-K*4.85-.5,nap(32.7));

let church=union([nave,naveFlare,aisleEnd,...naveGutters,apse,apseGutter,...apseButtresses,cornerPier,porchSE,porchW,...porchWGutters,sacristy,sacGutter,sacPier,chim]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1; boog met een top van 60 graden (of recht) en een
// plafond dat onder 45 graden de muur in loopt, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch=true}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=arch?[[-r,z0,0],[r,z0,0],[r,z1-r*1.2,1],[0,z1,1],[-r,z1-r*1.2,1]]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const roundWindow=(c,n,r,zc,depth=.3)=>{const t=[-n[1],n[0]],pts=[];for(let k=0;k<24;k++){const a=2*Math.PI*k/24;for(const [dd,rr] of [[-.1,r+.1],[depth,r-depth]])pts.push([c[0]+t[0]*rr*Math.cos(a)-n[0]*dd,c[1]+t[1]*rr*Math.cos(a)-n[1]*dd,zc+rr*Math.sin(a)])}return hull(pts)};
const N=[0,1],S=[0,-1],W=[-1,0],cuts=[];
// Zuidoostgevel (foto's vanuit het zuidoosten en zuiden): twee hoge rondboogvensters van 2,0 m van 3,6 tot 10,0 m op u -1,9
// en 4,0, en een vierpasvenster van 2,6 m boven het portaal (middelpunt 8,6 m).
for(const u of [-1.9,4.0])cuts.push(opening([u,SW_],S,2.0,3.6,10.0));
cuts.push(roundWindow([-9.1,SW_],S,1.3,8.6));
// Voorgevel: roosvenster van 4,0 m onder de nok (middelpunt 5,8 m, foto vanuit het zuiden).
cuts.push(roundWindow([U0,0],W,2.0,5.8,.35));
// Portalen: rondboogdeuren van 1,8 m (zuidoost) en 1,4 m (voor de zijbeuk).
cuts.push(opening([PC,-6.81],S,1.8,0,3.0,{depth:.5}),opening([-16.52,QW],W,1.4,0,2.6,{depth:.5}));
// Sacristie: deur in de kopgevel, twee smalle rondboogvensters in de zuidoostgevel.
cuts.push(opening([SU[0],-6.9],W,1.1,0,2.4,{depth:.4}));
for(const u of [10.9,11.9])cuts.push(opening([u,SWW],S,.6,1.2,2.9));
// Zijbeuk en koor (geen foto's van de noordwest- en noordoostkant; geschat): vier rondboogvensters van 1,2 m in de
// zijbeukmuur en twee hoge vensters van 1,2 m in de koorsluiting op 22 graden van de as.
for(const u of [-9,-3,3,9])cuts.push(opening([u,NW],N,1.2,2.0,5.4));
for(const d of [22,-22]){const a=d*Math.PI/180,n=[Math.cos(a),Math.sin(a)];cuts.push(opening([AC[0]+AR*n[0],AC[1]+AR*n[1]],n,1.2,4.0,9.2))}
church=church.subtract(union(cuts));
church=union(church.decompose().filter(c=>c.volume()>.05));

// Klokkentoren (P.W. Lerou, 1979; geen BAG-pand): op de luchtfoto een vierkant van 2,6 m met een witte betonnen rand en een
// piramidedak, 41 graden gedraaid ten opzichte van de kerk; AHN-DSM tot NAP +28,05 op u -8,6, w 15,55, maaiveld +18,75.
// Als dichte schacht tot NAP +26,5 met een piramide tot +28,0; de open galm- en onderverdieping als nissen van 0,5 m.
const TC=[-8.6,15.55],TH=1.3,TE=nap(26.5);
let tower=union([prism(rect(-TH,-TH,TH,TH),B,TE),cornice([-TH,-TH,TH,TH],TE,.15),hull([...at(grow([-TH,-TH,TH,TH],.15),TE+.05),[0,0,nap(28.0)]])]);
const tcuts=[];for(const [n,c] of [[[1,0],[TH,0]],[[-1,0],[-TH,0]],[[0,1],[0,TH]],[[0,-1],[0,-TH]]])tcuts.push(opening(c,n,1.3,5.2,7.9,{depth:.5,arch:false}),opening(c,n,1.3,1.4,4.4,{depth:.5,arch:false}));
tower=tower.subtract(union(tcuts)).rotate([0,0,-41]).translate([TC[0],TC[1],0]);

if(process.argv.includes('--components'))for(const c of [...church.decompose(),...tower.decompose()])console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(church,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de voorgevel, het voorportaal, het zuidoostportaal en beide langsgevels op het
// kerkplateau (AHN-DTM +17,97..+18,12). Het lagere terrein achter het koor en naast de sacristie (+15,9..+17,5) valt er
// bewust buiten; daar loopt de voet tot 2,5 m onder het plateau door. Met -0,3 lag de voet in de export maar 0,37 m (mediaan)
// onder het PDOK-maaiveld, met -0,4 ongeveer 0,47 m.
const gp=[[-17.3,6.5],[-17.3,4.5],[-15,1],[-15,-3],[-14.5,-6.4],[-10,-7.6],[-5,-5.7],[1,-5.7],[4,-5.7],[-12,9.9],[-5,9.9],[2,9.9]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',church],['building:klokkentoren',tower]],catalog:{name:'Sint-Willibrorduskerk Geijsteren',origin:O,xAxis:axis,groundOffsetMetres:-.4,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0984100001094568'],description:'Zaalkerk van Alphons Boosten (1949) onder een steil zadeldak dat noordwestelijk als uitbuigend sleepdak over de zijbeuk doorloopt, met een halfrond koor onder een halve kegel, roosvenster in de voorgevel, hoge rondboogvensters, twee portalen, een lagere sacristie onder een lessenaarsdak, steunberen, en de vrijstaande betonnen klokkentoren uit 1979; oorsprong in de nok, X-as naar het noordoosten.',realWorld:{groundNapM:G,choirSideGroundNapM:15.9,ridgeNapM:34.62,southEastEaveNapM:+(G+SE).toFixed(2),northWestEaveNapM:+(G+NE).toFixed(2),roofSlopeDeg:47.5,naveM:[26.52,13.95],apseRadiusM:AR,sacristyRoofNapM:[22.88,26.02],porchRidgeNapM:[23.0,23.45],bellTowerTopNapM:28.0,built:'1947-1949, klokkentoren 1979'},sources:['https://nl.wikipedia.org/wiki/Sint-Willibrorduskerk_(Geijsteren)','https://www.reliwiki.nl/index.php/Geijsteren,_Dorpstraat_18_-_Willibrordus','https://commons.wikimedia.org/wiki/File:Venray_Geijsteren,_St.Willibrorduskerk.JPG','https://www.openstreetmap.org/way/270022571','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0984100001094568','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
