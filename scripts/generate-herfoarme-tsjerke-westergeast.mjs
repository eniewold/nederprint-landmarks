import {union,hull,prism,rect,circle,writeLandmark,scale,downFaces,Manifold,CrossSection} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Herfoarme tsjerke Westergeast (Westergeest), voorheen Sint-Martinus: romaanse eenbeukige dorpskerk (13e eeuw, BAG-bouwjaar 1290)
// met een iets smallere, halfrond gesloten apsis onder een halve kegel, en een half ingebouwde, vlakopgaande westtoren die in
// 1807/1817 is verlaagd en een lage ingesnoerde spits kreeg (Wikipedia, rijksmonumentenregister 23767). Noordgevel: onderaan een
// rondboogserie, daarboven spaarvelden tussen lisenen met romaanse venstertjes; zuidgevel met gotische spitsboogvensters.
// Eén BAG-pand: 0079100000357474 (kerk en toren samen).
// Stelsel: u oost langs de nok (RD 2,2° vanaf oost, uit de 3D BAG-nok en de BAG-langsgevels), v noord; u = 0 / v = 0 op
// RD 201511,899 / 589524,631 (midden van de westgevel van het schip, waar de toren doorheen steekt); z boven NAP +4,05 m
// (AHN-DTM aan de voet van de toren 4,0..4,1, de apsis 3,9..4,0, langs de langsgevels op de terp 4,3..4,7).
const slug='herfoarme-tsjerke-westergeast',B=-.3,NAP=4.05,O=[201511.899,589524.631],axis=[.999263,.038388];
const nap=z=>z-NAP;
const roofed=(poly,planes,z0=B,z=40)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};

// Schip (BAG): u 0..30,3, v ±5,03; apsis (BAG) een halve cirkel met straal 4,75 om u 30,3 (iets smaller dan het schip).
const VW=5.03,UA=30.3,RA=4.75,OH=.3,NSEG=48;
// Dak: nok NAP +19,85 (AHN-DSM 19,5..19,9, 3D BAG 19,94), helling 53,7° (AHN 1,36 per m, 3D BAG 52,4..53,5°),
// goot aan de muur NAP +13,0 (3D BAG 12,9..13,3); overstek 0,3 m langs de goten, geen overstek aan de westkant tegen de toren.
const R=nap(19.85),S=1.36,VO=VW+OH,E=R-S*VO;
const planes=[[0,S,R],[0,-S,R]];
const naveWalls=roofed(rect(0,-VW,UA,VW),planes);
const naveRoof=roofed(rect(0,-VO,UA,VO),planes,E-.3);
// Apsis: halve kegel uit de nok (AHN langs de as: 18,3 / 16,6 / 15,5 / 14,3 op u 31..34; 3D BAG-vlakken 52..53°),
// dakrand op dezelfde hoogte als bij het schip, straal 5,05 (0,3 overstek).
const half=(r,z)=>Array.from({length:NSEG/2+1},(_,k)=>{const a=-Math.PI/2+Math.PI*k/(NSEG/2);return [UA+r*Math.cos(a),r*Math.sin(a),z]});
const RR=RA+OH,apex=[UA,0,R];
const apseVol=hull([...half(RR,B),...half(RR,E),apex]);
const apseWalls=prism(circle([UA,0],RA,NSEG),B,R).intersect(apseVol);
const apseRoof=hull([...half(RR,E-.3),...half(RR,E),apex]);
// Gootlijst: kraag van 45° van de muur naar de dakrand, rond schip en apsis.
const kraag=hull([...rect(0,-VW,UA,VW).map(([u,v])=>[u,v,E-.6]),...half(RA,E-.6),...rect(0,-VO,UA,VO).map(([u,v])=>[u,v,E-.3]),...half(RR,E-.3)]);

// Toren (BAG u -2,37..3,7, v -3,1..2,86, half in het schip): muren tot NAP +22,8 (AHN-DSM rand 22,8..22,9, 3D BAG 22,6..23,0);
// ingesnoerde spits: een voet van 45° met 0,25 m overstek tot een vierkant van 2,9 m op NAP +24,55 (AHN 23,6 / 24,1 / 24,9
// op 2,25 / 1,75 / 1,25 m van het hart), daarboven een steile naald tot NAP +29,3 (AHN-DSM 28,2..29,7 incl. windwijzer).
const T0=-2.37,T1=3.7,W0=-3.1,W1=2.86,TU=(T0+T1)/2,TV=(W0+W1)/2,HU=(T1-T0)/2,HV=(W1-W0)/2,TC=nap(22.8),TTOP=nap(29.3),NH=1.45;
const sq=(hu,hv,z)=>[[TU-hu,TV-hv,z],[TU+hu,TV-hv,z],[TU+hu,TV+hv,z],[TU-hu,TV+hv,z]];
const tower=prism(rect(T0,W0,T1,W1),B,TC);
const cornice=hull([...sq(HU,HV,TC-.5),...sq(HU+.25,HV+.25,TC-.25),...sq(HU+.25,HV+.25,TC)]);
const skirt=hull([...sq(HU+.25,HV+.25,TC-.05),...sq(NH,NH,TC+HU+.25-NH)]);
const needle=hull([...sq(NH,NH,TC+HU+.2-NH),[TU,TV,TTOP]]);

let solid=union([naveWalls,naveRoof,apseWalls,apseRoof,kraag,tower,cornice,skirt,needle]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 hoogte, top van 50°.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
// Spaarveld: rechthoekige nis van 0,3 m met een bovenkant van 45°.
const field=(c,n,w,z0,z1,depth=.3)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const [dd,zt] of [[-.3,z1+.3],[depth,z1-depth]])for(const [s,z] of [[-r,z0],[r,z0],[r,zt],[-r,zt]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
// Spaarveld in de apsis: ringsector tussen twee lisenen, bovenkant van 45°.
const apseField=(a0,a1,z0,z1,depth=.3)=>{const cs=new CrossSection([[[RA-depth,z0],[RA+.4,z0],[RA+.4,z1+.4],[RA-depth,z1-depth]]]);
  return Manifold.revolve(cs,180,a1-a0).rotate([0,0,a0]).translate([UA,0,0])};
const S_=[0,-1],N_=[0,1],W_=[-1,0],E_=[1,0],cuts=[];
// Zuidgevel (RCE-foto's 1960-70, zuidgevel en zuidoost): rondboogserie onderaan bij de toren, ingang in een portaalboog,
// een klein rondboogvenster bij de toren, vier spitsboogvensters, een hoog venstertje en een groot spitsboogvenster bij de apsis.
for(const u of [2.25,4.85,12.7])cuts.push(niche([u,-VW],S_,1.9,.5,3.3,.3));
cuts.push(niche([7.75,-VW],S_,2.3,0,3.3,.25),niche([7.75,-VW],S_,1.15,0,2.6,.5));
cuts.push(niche([5.3,-VW],S_,.9,5.35,7.35));
for(const u of [10.3,15.1,19.6,24.0])cuts.push(niche([u,-VW],S_,1.4,3.3,6.65));
cuts.push(niche([26.3,-VW],S_,.9,5.8,7.6),niche([28.6,-VW],S_,1.6,3.0,7.3));
// Noordgevel (RCE 20277393, 20277392): rondboogserie onderaan met de noordingang, spaarvelden tussen lisenen op u 1,45 / 9,9 /
// 18,1 / 26,5 met romaanse venstertjes, en de dichtgezette grote noordportaalboog.
for(const u of [2.5,5.1,10.7,13.4,16.4,25.0,28.0])cuts.push(niche([u,VW],N_,1.9,.5,3.3,.3));
cuts.push(niche([8.0,VW],N_,2.0,0,3.3,.25),niche([8.0,VW],N_,1.1,0,2.6,.5));
cuts.push(niche([21.3,VW],N_,2.6,.3,5.1,.3));
for(const [u0,u1] of [[1.75,9.6],[10.2,17.8],[18.4,26.2],[26.8,30.0]])cuts.push(field([(u0+u1)/2,VW],N_,u1-u0,3.8,7.9));
for(const u of [7.9,15.3,23.4])cuts.push(niche([u,VW],N_,.9,5.2,7.5,.6));
// Apsis: vijf spaarvelden tussen lisenen (36° per veld, lisene 0,6 m) en drie rondboogvensters met een diepe dag.
const LW=.6/RA*180/Math.PI;
for(let k=0;k<5;k++)cuts.push(apseField(-90+36*k+LW/2,-90+36*(k+1)-LW/2,.6,7.9));
for(const a of [-36,0,36]){const r=a*Math.PI/180,n=[Math.cos(r),Math.sin(r)];cuts.push(niche([UA+RA*n[0],RA*n[1]],n,1.0,4.3,6.8,.7))}
// Toren: galmgaten (rondboog) in zuid-, west- en noordgevel, in de oostgevel hoger boven de nok; westgevel met de ingang in
// een getrapte portaalboog tussen twee blinde rondbogen (RCE 20277391).
const G0=nap(19.15),G1=nap(21.55);
cuts.push(niche([TU,W0],S_,1.2,G0,G1),niche([TU,W1],N_,1.2,G0,G1),niche([T0,TV],W_,1.2,G0,G1),niche([T1,TV],E_,1.0,nap(20.15),nap(21.95)));
cuts.push(niche([T0,TV],W_,1.6,0,3.0,.3),niche([T0,TV],W_,1.0,0,2.4,.6));
for(const dv of [-1.87,1.87])cuts.push(niche([T0,TV+dv],W_,1.35,.2,2.9,.3));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten toren en langsgevels (kerkhof op een lage terp, AHN-DTM NAP +4,0..4,7); geen punten bij de
// apsis, waar de terp afloopt tot 3,9: die lieten het model te diep wegzakken (mediaan 0,94 m onder het PDOK-maaiveld).
const gp=[[-3.2,-1.5],[-3.2,1.3],[-.8,-4.2],[-.8,4.0],[4,-5.8],[12,-5.8],[20,-5.8],[28,-5.8],[4,5.8],[12,5.8],[20,5.8],[28,5.8]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Herfoarme tsjerke Westergeast',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0079100000357474'],description:'Romaanse eenbeukige kerk (13e eeuw) met zadeldak van 53,7°, halfronde apsis onder een halve kegel, spaarvelden en rondboogserie op de noordgevel, gotische vensters in de zuidgevel, en een half ingebouwde westtoren met lage ingesnoerde spits; oorsprong midden op de westgevel van het schip, X-as oost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:+(R-S*VW+NAP).toFixed(2),ridgeNapM:19.85,towerWallNapM:22.8,spireTopNapM:29.3,naveM:[30.3,10.06],apseRadiusM:RA,towerM:[6.07,5.96],roofPitchDeg:53.7,built:'13e eeuw, toren verlaagd 1807/1817'},sources:['https://nl.wikipedia.org/wiki/Kerk_van_Westergeest','https://fy.wikipedia.org/wiki/Herfoarme_tsjerke_(Westergeast)','https://monumentenregister.cultureelerfgoed.nl/monumenten/23767','https://www.openstreetmap.org/way/275187158','https://commons.wikimedia.org/wiki/Category:Hervormde_kerk,_Westergeast','https://commons.wikimedia.org/wiki/File:Exterieur_NOORDGEVEL_-_Westergeest_-_20277393_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_ZUIDGEVEL_-_Westergeest_-_20277395_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_ZUIDGEVEL,_OOSTGEVEL_-_Westergeest_-_20277394_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_TOREN,_WESTGEVEL,_INGANG_-_Westergeest_-_20277391_-_RCE.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0079100000357474','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
