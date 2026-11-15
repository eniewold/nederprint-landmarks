import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Jacobuskerk Zeerijp (gemeente Eemsdelta), BAG-pand 0024100000148672 (bouwjaar 1360) en de vrijstaande klokkentoren,
// BAG-pand 0024100000148726. Romanogotische eenbeukige kruiskerk (eind 13e eeuw tot circa 1350, naar het voorbeeld van Aduard):
// schip van drie traveeën, dwarsschip met rijk versierde topgevels (zeven spitsboognissen), rechte koortravee en vijfzijdige
// koorsluiting (vijf zijden van een tienhoek), tweemaal versneden steunberen aan schip en koor, één doorlopend zadeldak over
// schip en koor met een tienzijdig schild boven de sluiting, en aan de westgevel een aanbouw van ca. 4 x 5 m met lessenaarsdak
// (schooltje, later consistorie). Ten noordoosten staat overhoeks de vrijstaande toren (15e/16e eeuw, hersteld 1608): twee
// geledingen gescheiden door een waterlijst, een spitsbogige doorgang in een hoge spitsboognis aan twee kanten, drie galmgaten
// boven de ingangen en twee aan de andere zijden, en sinds 1834 een stomp tentdak met een open klokkoepeltje ("theebus").
// Stelsel: x (u) langs de nok naar het oosten, 9,6° vanaf oost (BAG-langsgevels 9,5..9,8°, nokken in het AHN), y (v) haaks naar
// het noorden. De maten hieronder staan in een hulpstelsel met (0, 0) op RD 246225,0 / 596395,0; aan het eind schuift het model
// naar het midden van de viering (u 5,43, v -0,845) op RD 246230,495 / 596395,072. z boven NAP +2,5 (AHN-DTM en -DSM rond de
// kerk: noord 2,50..2,61, oost 2,65..2,67, zuid 2,2..2,5, west 1,9..2,4 waar de kerkheuvel naar de gracht afloopt).
const slug='jacobskerk-zeerijp',B=-.45,G=2.5,ANG=9.6*Math.PI/180,SH=[-5.43,.845];
const ca=Math.cos(ANG),sa=Math.sin(ANG);
const O=[+(246225+5.43*ca+.845*sa).toFixed(3),+(596395+5.43*sa-.845*ca).toFixed(3)];
const axis=[+ca.toFixed(6),+sa.toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const sq=(c,h,z)=>rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h).map(([x,y])=>[x,y,z]);

// Schip, koor en koorsluiting (BAG: v -6,24 .. 4,55, schip u -20,05 .. 0,33, koor tot u 15,96, sluiting tot u 21,0): nok NAP +22,9
// op v -0,845 (AHN 22,7..22,9, 3D BAG 22,94), helling 1,22 per m (50,7°; AHN zuid 1,20, noord 1,25, 3D BAG 50,7..51,2°), goot
// waar het dakvlak de muur snijdt op NAP +16,3 (AHN 15,9..16,1 net buiten de muur). De sluiting is een halve tienhoek met hart op
// u 15,96 (waar de BAG-contour knikt) en straal 5,395; de vijf schildvlakken hebben dezelfde helling en dezelfde goothoogte.
const VC=-.845,HW=5.395,K=1.22,RN=nap(22.9),ZE=RN-K*HW,UA=15.96,DA=HW*Math.cos(Math.PI/10);
const apseV=[-54,-18,18,54].map(f=>[UA+HW*Math.cos(f*Math.PI/180),VC+HW*Math.sin(f*Math.PI/180)]);
const facets=[-72,-36,0,36,72].map(t=>t*Math.PI/180);
const facetPlanes=facets.map(t=>[-K*Math.cos(t),-K*Math.sin(t),ZE+K*DA+K*(UA*Math.cos(t)+VC*Math.sin(t))]);
const sidePlanes=(r=RN)=>[[0,-K,r+K*VC],[0,K,r-K*VC]];
const body=roofed([[-20.05,VC-HW],[UA,VC-HW],...apseV,[UA,VC+HW],[-20.05,VC+HW]],[...sidePlanes(),...facetPlanes]);
// Dwarsschip (BAG u 0,33 .. 10,52, v -10,40 .. 8,77): nok NAP +22,45 op u 5,425 (AHN 22,3..22,5, 3D BAG 22,37..22,50), helling
// 1,2 per m (3D BAG 50,8..51,5°), dus dezelfde goothoogte als het schip; de nok ligt 0,45 m onder die van het schip.
const UT=5.425,KT=1.2,RT=nap(22.45);
const transPlanes=(r=RT)=>[[-KT,0,r+KT*UT],[KT,0,r-KT*UT]];
const transept=roofed(rect(.33,-10.4,10.52,8.77),transPlanes());
// Topgevels steken 0,25 m boven de pannen uit (foto's van noordwest en zuid), 0,7 m dik.
const gables=[roofed(rect(.33,8.07,10.52,8.77),transPlanes(RT+.25)),roofed(rect(.33,-10.4,10.52,-9.7),transPlanes(RT+.25)),
  roofed(rect(-20.05,VC-HW,-19.35,VC+HW),sidePlanes(RN+.25))];
// Westelijke aanbouw (BAG u -24,30 .. -20,05, v -2,80 .. 2,53) met lessenaarsdak naar het westen: NAP +13,85 tegen de westgevel,
// 1,1 per m (AHN 9,4..12,0 over u -24 .. -22; 3D BAG 47,9°), goot op NAP +9,2.
const annexPlane=[1.1,0,nap(13.85)+1.1*20.05];
const annex=roofed(rect(-24.3,-2.8,-19.9,2.53),[annexPlane]);
// Bakgoten langs alle langsmuren (donkere goot op de foto's; AHN-dak tot 0,4..0,7 m buiten de muur): 0,35 m buiten de muur,
// bovenkant 0,25 m onder het dakvlak op de muur, onderkant onder 45° terug tegen de muur.
const gutterProfile=ze=>[[-.3,ze-.25],[.35,ze-.25],[.35,ze-.55],[0,ze-.9],[-.3,ze-.9]];
const gutterV=(u0,u1,vw,s,ze)=>hull([u0,u1].flatMap(u=>gutterProfile(ze).map(([d,z])=>[u,vw+s*d,z])));
const gutterU=(v0,v1,uw,s,ze)=>hull([v0,v1].flatMap(v=>gutterProfile(ze).map(([d,z])=>[uw+s*d,v,z])));
const ZT=RT-KT*(UT-.33);
const gutters=[gutterV(-20.05,UA,VC+HW,1,ZE),gutterV(-20.05,UA,VC-HW,-1,ZE),
  gutterU(VC+HW,8.77,.33,-1,ZT),gutterU(VC+HW,8.77,10.52,1,ZT),gutterU(-10.4,VC-HW,.33,-1,ZT),gutterU(-10.4,VC-HW,10.52,1,ZT),
  gutterU(-2.8,2.53,-24.3,-1,nap(13.85)-1.1*4.25)];
// Steunberen, tweemaal versneden (foto noordwest en zuid; Wikipedia): treden met een bovenkant onder 45° terug in de muur.
// steps = [[uitsprong, hoogte bovenkant]].
const buttress=(c,n,w,steps)=>{const t=[-n[1],n[0]];return union(steps.map(([d,zt])=>hull([-w/2,w/2].flatMap(s=>[[-.2,B],[d,B],[d,zt-d],[-.2,zt]].map(([o,z])=>[c[0]+t[0]*s+n[0]*o,c[1]+t[1]*s+n[1]*o,z])))))};
const S=[0,-1],N=[0,1],E=[1,0],Wd=[-1,0],buttresses=[];
// Schip: tussen de traveeën (u -6,65 en -13,35) en vlak bij de westhoeken (u -19,45), 1,0 m breed, 0,9 / 0,6 / 0,35 m uit.
for(const u of [-6.65,-13.35,-19.45])for(const [v,n] of [[VC+HW,N],[VC-HW,S]])buttresses.push(buttress([u,v],n,u<-19?1.2:1.0,[[.9,5.0],[.6,9.0],[.35,12.3]]));
// Koor: BAG-steunberen op u 15,3 .. 16,0 aan beide kanten en op de vier hoeken van de sluiting (0,7 x 0,7 m, radiaal).
for(const [v,n] of [[VC+HW,N],[VC-HW,S]])buttresses.push(buttress([15.63,v],n,.7,[[.7,6.5],[.4,11.5]]));
for(const f of [-54,-18,18,54]){const r=f*Math.PI/180;buttresses.push(buttress([UA+HW*Math.cos(r),VC+HW*Math.sin(r)],[Math.cos(r),Math.sin(r)],.7,[[.7,6.5],[.4,11.5]]))}
// Noordportaal (hoofdingang aan de straatzijde, wit-rood-zwart omlijste rondboog; foto's): omlijsting 2,9 m breed, 0,35 m voor de
// gevel, bovenkant onder 45° terug tot 4,1 m.
const portal=hull([UT-1.45,UT+1.45].flatMap(u=>[[u,8.67,B],[u,9.12,B],[u,9.12,3.65],[u,8.67,4.1]]));

let church=union([body,transept,annex,...gables,...gutters,...buttresses,portal]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het modelmaaiveld; rondboog (punt onder 45°) of
// spitsboog (schouders op 1,5 r onder de top), plafond onder 45° de muur in, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{arch='round',depth=.3,out=.1}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const sh=arch==='lancet'?1.5*r:r;
  const prof=[[-r,z0,0],[r,z0,0],[r,z1-sh,1],[0,z1,1],[-r,z1-sh,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
// Ronde nis (oculus): kegel onder 45° de muur in.
const oculus=(c,n,r,zc,depth=.3)=>{const t=[-n[1],n[0]],pts=[];for(let k=0;k<16;k++){const a=k*Math.PI/8;for(const [dd,rr] of [[-.1,r+.1],[depth,r-depth]])pts.push([c[0]+t[0]*rr*Math.cos(a)-n[0]*dd,c[1]+t[1]*rr*Math.cos(a)-n[1]*dd,zc+rr*Math.sin(a)])}return hull(pts)};
const cuts=[];
// Schip (foto's van noordwest en zuid): per travee een hoog spitsboogvenster van 1,5 m, 3,8 .. 11,8 m boven het maaiveld; in de
// westelijke travee aan beide kanten een rondboogdeur van 1,3 m tot 2,9 m (zuid dichtgezet).
for(const u of [-3.16,-10.0,-16.7])for(const [v,n] of [[VC+HW,N],[VC-HW,S]])cuts.push(opening([u,v],n,1.5,3.8,11.8,{arch:'lancet',depth:.35}));
for(const [v,n] of [[VC+HW,N],[VC-HW,S]])cuts.push(opening([-15.2,v],n,1.3,0,2.9,{depth:.4}));
// Koor: één spitsboogvenster per kant tussen dwarsschip en steunbeer; sluiting: een venster in elk van de vijf zijden.
for(const [v,n] of [[VC+HW,N],[VC-HW,S]])cuts.push(opening([13.1,v],n,1.4,3.8,11.8,{arch:'lancet',depth:.35}));
for(const t of facets)cuts.push(opening([UA+DA*Math.cos(t),VC+DA*Math.sin(t)],[Math.cos(t),Math.sin(t)],1.3,3.8,11.8,{arch:'lancet',depth:.35}));
// Dwarsschip, noord- en zuidgevel: breed spitsboogvenster van 2,2 m (4,6 .. 12,6 m) boven een rondboogdeur; in de top zeven
// spitsboognissen van 0,8 m tussen lisenen, de middelste het hoogst, de buitenste het kortst (Wikipedia, foto's).
cuts.push(opening([UT,8.77],N,2.2,4.6,12.6,{arch:'lancet',depth:.35}),opening([UT,-10.4],S,2.2,4.6,12.6,{arch:'lancet',depth:.35}));
cuts.push(opening([UT,9.12],N,1.5,0,3.2,{depth:.8}),opening([UT,-10.4],S,1.4,0,3.0,{depth:.4}));
for(const du of [-3.75,-2.5,-1.25,0,1.25,2.5,3.75]){const z1=RT-KT*(Math.abs(du)+.4)-.6;if(z1-13.1<1)continue;
  cuts.push(opening([UT+du,8.77],N,.8,13.1,z1,{arch:'lancet'}),opening([UT+du,-10.4],S,.8,13.1,z1,{arch:'lancet'}))}
// Westzijden van de dwarsarmen: spitsboogvenster van 1,1 m, aan de noordarm met een oculus ernaast (foto noordwest); oostzijden:
// later ingebroken rondboogvensters van 1,2 m (Wikipedia).
cuts.push(opening([.33,7.3],Wd,1.1,3.8,11.5,{arch:'lancet'}),oculus([.33,5.75],Wd,.65,8.0),opening([.33,-8.3],Wd,1.1,3.8,11.5,{arch:'lancet'}));
cuts.push(opening([10.52,6.7],E,1.2,5.0,10.0),opening([10.52,-8.3],E,1.2,5.0,10.0));
// Westgevel: hoge spitsboognis van 2,0 m boven het lessenaarsdak (foto noordwest), 11,9 .. 14,9 m.
cuts.push(opening([-20.05,VC],Wd,2.0,11.9,14.9,{arch:'lancet'}));
// Aanbouw: deur en klein venster in de noordzijde, twee rondboogvensters in de westzijde, één in de zuidzijde.
cuts.push(opening([-21.0,2.53],N,.9,0,2.3,{depth:.4}),opening([-22.4,2.53],N,.6,1.6,2.6),opening([-24.3,-1.6],Wd,.8,1.8,3.3),opening([-24.3,1.3],Wd,.8,1.8,3.3),opening([-22.2,-2.8],S,.8,1.8,3.3));
church=church.subtract(union(cuts)).translate([SH[0],SH[1],0]);

// Vrijstaande toren (BAG: vierkant van 8,97 m, hart op u 16,665 / v 16,6 in het hulpstelsel, 47,6° gedraaid ten opzichte van de
// kerk; RD 246238,67 / 596414,15). Eigen stelsel s, t; de ingangen liggen aan de t-zijden (naar het westnoordwesten en het
// oostzuidoosten, foto's van noordwest en zuidoost). Muren tot NAP +26,3 (AHN-dakvoet 26,2..26,4, 3D BAG 26,2), onderste geleding
// tot 11,8 m met een waterlijst onder 45° (bovenste geleding 0,2 m terug), kroonlijst 0,4 m uit, tentdak met helling 1,72 per m
// (AHN 1,7..1,8, 60°) tot NAP +34,4 (3D BAG-dakmax 34,2), en het klokkoepeltje van 1,3 m in het vierkant tot NAP +35,1 met een
// uitkragende kap, knop en windvaan tot NAP +36,8 (AHN-DSM 36,7).
const H=4.485,H2=4.285,TW=nap(26.3),KR=1.72,HE=H2+.4,TA=TW+.05+KR*HE;
let tower=union([prism(rect(-H,-H,H,H),B,11.6),hull([...sq([0,0],H,11.6),...sq([0,0],H2,11.8)]),prism(rect(-H2,-H2,H2,H2),11.7,TW-.35),
  hull([...sq([0,0],H2,TW-.4),...sq([0,0],HE,TW),...sq([0,0],HE,TW+.05),[0,0,TA]]),
  prism(rect(-.65,-.65,.65,.65),TA-2,nap(35.1)),hull([...sq([0,0],.65,nap(35.1)-.05),...sq([0,0],.85,nap(35.1)+.15)]),
  hull([...sq([0,0],.85,nap(35.1)+.1),...sq([0,0],.3,nap(35.1)+.75)]),hull([...sq([0,0],.13,nap(35.1)+.7),[0,0,nap(36.8)]])]);
const tcuts=[];
for(const s of [1,-1]){const n=[0,s],lo=[0,s*H],up=[0,s*H2];
  // Ingangszijden: spitsbogige doorgang (2,1 m, 4,5 m hoog, als diepe nis) in een hoge spitsboognis van 3,6 m tot 11,1 m, met
  // twee kleine spitsboogvensters erin; boven de waterlijst drie galmgaten van 1,0 m (15,6 .. 19,3 m).
  tcuts.push(opening(lo,n,3.6,0,11.1,{arch:'lancet'}),opening(lo,n,2.1,0,4.5,{arch:'lancet',depth:1.0}));
  for(const o of [-.75,.75])tcuts.push(opening([o,s*H],n,.6,6.4,8.3,{arch:'lancet',depth:.6}));
  for(const o of [-2.2,0,2.2])tcuts.push(opening([o,s*H2],n,1.0,15.6,19.3,{arch:'lancet',depth:.35}));
  // Andere zijden: twee kleine spitsboogvensters onder en twee galmgaten boven.
  const m=[s,0];for(const o of [-.8,.8])tcuts.push(opening([s*H,o],m,.6,6.4,8.3,{arch:'lancet'}));
  for(const o of [-1.1,1.1])tcuts.push(opening([s*H2,o],m,1.0,15.6,19.3,{arch:'lancet',depth:.35}));}
tower=tower.subtract(union(tcuts)).rotate([0,0,47.6]).translate([16.665+SH[0],16.6+SH[1],0]);

for(const [k,sol] of [['kerk',church],['toren',tower]]){if(process.argv.includes('--components'))for(const c of sol.decompose())console.log(k,'component',c.volume(),c.boundingBox());
  if(process.argv.includes('--down'))console.log(k,JSON.stringify(downFaces(sol,B).filter(g=>g.area>.05)))}

// Maaiveld: punten 0,75 m buiten de langsgevels van schip en koor, voor beide dwarsarmen, voor de koorsluiting en bij de
// westhoeken van het schip (niet voor de aanbouw, waar de kerkheuvel al naar de gracht afloopt).
const gp=[[-17,5.3],[-9,5.3],[13,5.3],[-17,-7],[-9,-7],[13,-7],[5.4,9.5],[5.4,-11.15],[21.8,VC],[-20.8,3.8],[-20.8,-5.2]].map(([u,v])=>[+(u+SH[0]).toFixed(2),+(v+SH[1]).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',church],['building:toren',tower]],catalog:{name:'Jacobuskerk Zeerijp',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0024100000148672','NL.IMBAG.Pand.0024100000148726'],description:'Romanogotische kruiskerk met vijfzijdige koorsluiting, versneden steunberen, versierde topgevels, westelijke aanbouw met lessenaarsdak en een overhoekse vrijstaande toren met tentdak en klokkoepeltje; oorsprong in het midden van de viering op maaiveld (NAP +2,5), X langs de nok naar het oosten.',realWorld:{groundNapM:G,ridgeNapM:22.9,transeptRidgeNapM:22.45,eaveNapM:16.3,roofSlopeDeg:50.7,lengthM:45.3,transeptM:[10.2,19.2],annexRoofNapM:[9.2,13.85],towerSquareM:8.97,towerEaveNapM:26.3,towerRoofNapM:34.4,towerVaneNapM:36.8,built:'eind 13e eeuw tot circa 1350, toren 15e/16e eeuw, tentdak 1834'},sources:['https://nl.wikipedia.org/wiki/Jacobuskerk_(Zeerijp)','https://www.openstreetmap.org/way/50985959','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0024100000148672','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0024100000148726','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0','https://commons.wikimedia.org/wiki/File:Jacobuskerk_vanuit_westen.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_zuidgevel_met_zicht_op_het_kerkhof_-_Zeerijp_-_20374168_-_RCE.jpg']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
