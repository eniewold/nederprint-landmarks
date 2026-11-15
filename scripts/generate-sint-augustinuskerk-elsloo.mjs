import {union,hull,prism,rect,circle,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Augustinuskerk Elsloo (Op de Berg, gemeente Stein): rooms-katholieke kerk van Jean Dumoulin, 1848-1849, klokkenverdieping
// 1862, rijksmonument 34875. Niet georiënteerd: de ingebouwde toren staat in het zuiden, het rondgesloten koor in het noorden.
// Driebeukig pseudobasilicaal schip van vijf traveeën onder één zadeldak dat zonder knik over schip en zijbeuken loopt (3D BAG
// 40,5° en 38°, AHN-DSM 0,86 per m tot aan de goot); de eerste travee neemt de toren in. Het middenschip loopt even breed als
// de apsis door tot het koor; de zijbeuken eindigen daar in twee lage hoekruimtes met lessenaarsdaken die naar het noorden
// afgewolfd zijn. De apsis is een halve cilinder onder een halve kegel met dezelfde helling, de goot hoger dan die van het
// schip. Toren: baksteen met hoekpilasters, deur, rondboogvenster en oculus, een waterlijst boven de nok, de klokkenverdieping
// met twee galmgaten en een wijzerplaat per zijde, een rondboogfries met balustrade, vier hoektorentjes met naaldjes en een
// achtkante naald met dakkapelletjes aan de voet.
// Stelsel: x langs de nok van zuid (toren) naar noord (koor), 71,7° vanaf oost (BAG-langsgevels 71,67° en 71,84°, 3D BAG-
// dakvlakken 71,6°); y haaks naar het westen; (0, 0) op RD 181167,045 / 328797,670 in de nok. z boven NAP +62,42: het
// maaiveld voor de toren en langs de westgevel (AHN-DTM +62,72) min de groundOffset van 0,3 m. Het terrein loopt langs de
// oostgevel op tot +63,4.
const slug='sint-augustinuskerk-elsloo',B=-.3,G=62.42,O=[181167.045,328797.670],ANG=71.7*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const oct=(c,r,ph=Math.PI/8)=>Array.from({length:8},(_,k)=>[c[0]+r*Math.cos(ph+k*Math.PI/4),c[1]+r*Math.sin(ph+k*Math.PI/4)]);
const grow=(x0,y0,x1,y1,d)=>rect(x0-d,y0-d,x1+d,y1+d);

// Schip met zijbeuken (BAG: zuidgevel x -9,55, langsgevels op y 8,57 en -8,48, schouder bij het koor op x 17,72): zadeldak met
// de nok op NAP +80,0 (AHN-DSM 80,0, 3D BAG 79,97..80,01), helling 0,857 per m (3D BAG 40,5..40,7°, AHN 0,86), goot daardoor
// op NAP +72,7 (AHN 72,8 met de goot). De zuidgevel is een topgevel achter de toren.
const NR=nap(80.0),K=.857,W=8.53,X0=-9.55,XS=17.72;
const EM=NR-K*W;
const nave=roofed(rect(X0,-W,XS,W),[[0,K,NR],[0,-K,NR]]);
// Goot op een kraag van 45°: 0,3 m uit de muur, bovenkant 0,1 m boven de dakrand.
const gutter=(s,x0,x1,w,E)=>{const i=w-s*.05,o=w+s*.3;return hull([[x0,i,E-.45],[x1,i,E-.45],[x0,w,E-.45],[x1,w,E-.45],[x0,o,E-.15],[x1,o,E-.15],[x0,o,E+.1],[x1,o,E+.1],[x0,i,E+.1],[x1,i,E+.1]])};
// Middenschip en apsis (BAG: apsis een halve cirkel om x 24,75 met straal 4,6, de koormuren op y ±4,6): het zadeldak loopt
// door tot het middelpunt, daarna een halve kegel met dezelfde helling (AHN: 19,1 / 18,2 / 17,4 boven het model-nul op 1,25,
// 2,25 en 3,25 m), goot op NAP +76,06 (AHN 76,0).
const AC=[24.75,0],AR=4.6,EA=NR-K*AR;
const choir=roofed(rect(XS-.1,-AR,AC[0],AR),[[0,K,NR],[0,-K,NR]]);
const half=prism(rect(AC[0],-AR-1,AC[0]+AR+1,AR+1),B,40);
const drum=prism(circle(AC,AR,64),B,EA).intersect(half);
const cone=hull([...at(circle(AC,AR,64),EA-.01),[AC[0],AC[1],NR]]).intersect(half);
const apseCor=hull([...at(circle(AC,AR-.05,64),EA-.45),...at(circle(AC,AR+.3,64),EA-.15),...at(circle(AC,AR+.3,64),EA+.1),...at(circle(AC,AR-.05,64),EA+.1)]).intersect(half);
const gutters=[gutter(1,X0,XS,W,EM),gutter(-1,X0,XS,-W,EM),gutter(1,XS,AC[0],AR,EA),gutter(-1,XS,AC[0],-AR,EA)];

// Hoekruimtes naast het koor (BAG x 17,72 .. 23,0, buitenmuren op y ±8,43): lessenaarsdak van NAP +69,4 aan de buitenmuur
// naar +72,5 tegen de koormuur (3D BAG 38,3° en 38,2°, z 69,2..73,0), afgewolfd naar het noorden met 0,9 per m (3D BAG 41,4°
// en 46,6°, z 68,5..72,5). De zuidkant gaat onder het schipdak door.
const EH=nap(69.4),KA=.8,KH=.9,WA=8.43,XN=23.0;
const annexW=roofed(rect(XS-.3,AR-.1,XN,WA),[[0,-KA,EH+KA*WA],[-KH,0,EH+KH*XN]],20);
const annexE=roofed(rect(XS-.3,-WA,XN,-AR+.1),[[0,KA,EH+KA*WA],[-KH,0,EH+KH*XN]],20);

// Toren (BAG: x -10,08 .. -3,45, y ±3,33; aan de voorkant hoekpilasters van 1,55 m die 0,25 m uitsteken; in het model 1,25 m, zodat de galmgaten ertussen passen). Spits op x -6,8
// (AHN-DSM: top op x -6,82, y 0,16).
const TX=[-10.08,-3.45],TY=3.33,TC=[-6.77,0];
const TB=nap(81.7),TK=nap(88.0),TT=nap(91.1);
const shaft=prism(rect(TX[0],-TY,TX[1],TY),B,TK);
// Hoekpilasters tot de rondboogfries (foto's: hoekblokken van natuursteen over de hele hoogte).
const pil=[];for(const sx of [0,1])for(const sy of [-1,1]){const x=TX[sx],y=sy*TY,dx=sx?-1:1,dy=-sy;
  pil.push(prism(rect(Math.min(x-dx*.25,x+dx*1.25),Math.min(y-dy*.25,y+dy*1.25),Math.max(x-dx*.25,x+dx*1.25),Math.max(y-dy*.25,y+dy*1.25)),B,TK))}
// Waterlijst boven de nok van het schip (NAP +81,7, foto's van het noordoosten en de zuidkant), 0,4 m uit de muur op 45°.
const band=hull([...at(grow(TX[0],-TY,TX[1],TY,0),TB-.55),...at(grow(TX[0],-TY,TX[1],TY,.4),TB-.15),...at(grow(TX[0],-TY,TX[1],TY,.4),TB+.25)]);
// Rondboogfries op 45° tot 0,45 m uit de muur en de balustrade erboven als dichte borstwering tot NAP +91,1 (AHN-DSM 91,0..
// 91,2 op het hele torendak).
const crown=hull([...at(grow(TX[0],-TY,TX[1],TY,0),TK-.05),...at(grow(TX[0],-TY,TX[1],TY,.45),TK+.45),...at(grow(TX[0],-TY,TX[1],TY,.45),TT)]);
// Hoektorentjes (foto's: achtkante schachtjes op de hoeken van de balustrade met een naaldje, top ca. NAP +94,8; AHN-DSM 92,1 en
// 92,75 op twee hoeken): 1,0 m breed, schacht tot NAP +91,9.
const pinn=[];for(const x of [TX[0]+.1,TX[1]-.1])for(const y of [-TY+.1,TY-.1]){const c=[x,y];
  pinn.push(prism(oct(c,.5),TK+.5,nap(91.9)),hull([...at(oct(c,.5),nap(91.9)-.01),[x,y,nap(94.8)]]))}
// Achtkante naald (AHN-DSM: top NAP +105,3 op 0,15 m van het midden, 98,0 op 1,1 m), voet met een korte knik van apothema 1,6
// naar 1,25 m (foto's: de naald is aan de voet ongeveer 2,5 m breed boven de balustrade), en vier dakkapelletjes op de voet.
const ST=nap(105.4),SK=TT+1.5;
const spireFoot=hull([...at(oct(TC,1.6/Math.cos(Math.PI/8)),TT-.1),...at(oct(TC,1.25/Math.cos(Math.PI/8)),SK)]);
const needle=hull([...at(oct(TC,1.25/Math.cos(Math.PI/8)),SK-.01),[TC[0],TC[1],ST]]);
const gablets=[];for(const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]){const t=[-ny,nx],pts=[];
  for(const d of [.8,2.3])for(const [s,z] of [[-.5,TT-.1],[.5,TT-.1],[.5,TT+1.1],[0,TT+1.7],[-.5,TT+1.1]])pts.push([TC[0]+nx*d+t[0]*s,TC[1]+ny*d+t[1]*s,z]);gablets.push(hull(pts))}

let solid=union([nave,choir,drum,cone,apseCor,...gutters,annexW,annexE,shaft,...pil,band,crown,...pinn,spireFoot,needle,...gablets]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het model-nul; boog met een spitse top van 60°
// (of recht met arch:false) en een plafond dat onder 45° de muur in loopt, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch=true}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=arch?[[-r,z0,0],[r,z0,0],[r,z1-r*1.2,1],[0,z1,1],[-r,z1-r*1.2,1]]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
// Ronde nis (wijzerplaat, oculus): achthoek in de gevel, naar binnen 45° omlaag, zodat het plafond printbaar blijft.
const roundNiche=(c,n,d,zc,depth=.3)=>{const t=[-n[1],n[0]],pts=[];for(let k=0;k<8;k++){const a=Math.PI/8+k*Math.PI/4,s=Math.cos(a)*d/2,z=zc+Math.sin(a)*d/2;
  for(const [dd,dz] of [[-.1,0],[depth,-depth]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z+dz])}return hull(pts)};
const N=[0,1],S=[0,-1],E=[1,0],Wd=[-1,0],cuts=[];
// Toren, zuidgevel (tussen de hoekpilasters op x -10,08): rondboogdeur van 1,8 m, rondboogvenster van 1,3 m (NAP +67,8 .. 72,4)
// en een oculus van 1,2 m op NAP +75,6 (foto's van de zuidkant).
cuts.push(opening([TX[0],0],Wd,1.8,.3,nap(66.7),{depth:.6}),opening([TX[0],0],Wd,1.3,nap(67.8),nap(72.4)),roundNiche([TX[0],0],Wd,1.2,nap(75.6)));
// Klokkenverdieping: per zijde twee rondboog-galmgaten van 1,2 m (NAP +82,5 .. 86,4) en een wijzerplaat van 1,3 m op NAP +87,2.
for(const [n,c] of [[Wd,[TX[0],0]],[E,[TX[1],0]],[N,[TC[0],TY]],[S,[TC[0],-TY]]]){const t=[-n[1],n[0]];
  for(const s of [-1.3,1.3])cuts.push(opening([c[0]+t[0]*s,c[1]+t[1]*s],n,1.2,nap(82.5),nap(86.4),{depth:.4}));
  cuts.push(roundNiche(c,n,1.3,nap(87.2)))}
// Balustrade: per zijde drie nissen van 1,2 m tussen de stenen posten (NAP +89,9 .. 90,8).
for(const [n,c] of [[Wd,[TX[0]-.45,0]],[E,[TX[1]+.45,0]],[N,[TC[0],TY+.45]],[S,[TC[0],-TY-.45]]]){const t=[-n[1],n[0]];
  for(const s of [-1.8,0,1.8])cuts.push(opening([c[0]+t[0]*s,c[1]+t[1]*s],n,1.2,nap(89.9),nap(90.8),{arch:false}))}
// Zuidgevel naast de toren: twee nissen met de beelden van Augustinus en Gillis (Wikipedia), 1,2 m breed.
for(const s of [1,-1])cuts.push(opening([X0,s*5.93],Wd,1.2,3.5,6.8,{depth:.4}));
// Langsgevels: rondboogvensters van 1,5 m in alle vijf traveeën (foto's), NAP +65,6 .. 71,0.
for(const s of [1,-1])for(const x of [-6.5,-.8,4.5,9.8,15.0])cuts.push(opening([x,s*W],[0,s],1.5,nap(65.6),nap(71.0)));
// Hoekruimtes: rechte deur van 1,2 m en een venstertje van 0,9 m in de buitenmuur (foto vanaf het noordwesten).
for(const s of [1,-1])cuts.push(opening([20.4,s*WA],[0,s],1.2,.3,nap(65.3),{arch:false,depth:.4}),opening([18.7,s*WA],[0,s],.9,nap(64.6),nap(66.2),{arch:false}));
// Apsis: twee rondboogvensters van 1,3 m in de schuine zijden (foto's van het noordwesten en noordoosten), NAP +66,0 .. 71,6.
for(const a of [55,-55]){const r=a*Math.PI/180,n=[Math.cos(r),Math.sin(r)];cuts.push(opening([AC[0]+AR*n[0],AC[1]+AR*n[1]],n,1.3,nap(66.0),nap(71.6)))}
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,8 m buiten beide langsgevels, voor de toren en rond het koor (AHN-DTM +62,7 west en zuid, +63,0..63,4
// oost, +62,8..63,0 noord). Niet ten noordwesten van de apsis, waar de platte aanbouw uit 1980 staat.
const gp=[[-6,9.3],[2,9.3],[10,9.3],[16,9.3],[-6,-9.3],[2,-9.3],[10,-9.3],[16,-9.3],[-11.1,5.5],[-11.1,-5.5],[23.8,-7.2],[27.5,-5],[30.2,0]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Augustinuskerk Elsloo',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0971100000001395'],description:'Driebeukige pseudobasilicale kerk van Dumoulin (1849) met ingebouwde zuidtoren: schip en zijbeuken onder één zadeldak, rondboogvensters en beeldnissen, middenschip dat doorloopt in een halfronde apsis onder een halve kegel, lage hoekruimtes naast het koor, toren met hoekpilasters, deur, venster, oculus, waterlijst, klokkenverdieping met galmgaten en wijzerplaten, rondboogfries met balustrade, vier hoektorentjes en een achtkante naald met dakkapelletjes; oorsprong in de nok, X-as langs de nok van de toren naar het koor.',realWorld:{groundNapM:[62.7,63.4],modelZeroNapM:G,naveRidgeNapM:80.0,naveEaveNapM:+(G+EM).toFixed(2),roofSlopeDeg:40.6,naveWidthM:2*W,apseRadiusM:AR,apseEaveNapM:+(G+EA).toFixed(2),cornerRoomsEaveNapM:69.4,towerM:[6.63,6.66],towerBandNapM:81.7,towerParapetNapM:91.1,pinnacleTopNapM:94.8,spireTopNapM:105.4,built:'1848-1849, klokkenverdieping 1862, hersteld 1963-1965'},sources:['https://nl.wikipedia.org/wiki/Sint-Augustinuskerk_(Elsloo)','https://monumentenregister.cultureelerfgoed.nl/monumenten/34875','https://commons.wikimedia.org/wiki/Category:Augustinuskerk_(Elsloo_(L))','https://www.wikidata.org/wiki/Q7478071','https://www.openstreetmap.org/way/277695422','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0971100000001395','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
