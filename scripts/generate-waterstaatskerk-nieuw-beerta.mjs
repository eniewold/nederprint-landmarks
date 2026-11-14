import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Waterstaatskerk (Hervormde Kerk) Nieuw-Beerta, Hoofdweg 18 (gemeente Oldambt), rijksmonument 8874, sinds 2003 van de
// Stichting Oude Groninger Kerken. Zaalkerk uit 1856 (E. van der Voort) op het oude kerkhof: bakstenen zaal met lisenen en
// rondboogvensters, wit hoofdgestel met bakgoot, zadeldak met aan de zuidoostkant een driezijdige sluiting onder schilden. De
// voorgevel aan de noordwestkant (naar de Hoofdweg) is een halsgevel: een middenrisaliet loopt boven het dak door als vierkante
// torenschacht met galmgaten en een uurwerk, met aan weerszijden holle vleugelstukken vanaf hoekpostamenten met bollen. Op de
// schacht staat een achtkant open klokkenkoepeltje met balustrade, hoofdgestel en een loden klokvormige koepel met windvaan.
// De kerk staat scheef (verzakt, in 2026 uit voorzorg gesloten); het AHN ziet de nok daardoor ~0,5 m naar het zuidwesten en de
// dakvlakken 43,5 en 39,4 graden. Het model staat recht op de BAG-contour, met de gemiddelde helling.
// Stelsel: u langs de nok naar het zuidoosten (RD -56,75° vanaf oost, uit de BAG-langsgevels en de dakvlakken in de 3D BAG),
// v haaks naar het noordoosten; (u, v) = (0, 0) op RD 273597,16 / 579497,10 (BAG: westhoek van de voorgevel). De oorsprong van
// het model ligt midden in de zaal op (u, v) = (14,35, 6,12); z boven NAP +0,15 (laagste AHN-DTM langs de zuidwestgevel; de
// noordoostkant en de voorgevel liggen op 0,5..0,8).
const slug='waterstaatskerk-nieuw-beerta',B=-.3,G=.15,U0=14.35,V0=6.12,P0=[273597.16,579497.1],ANG=-56.75*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const O=[+(P0[0]+U0*axis[0]-V0*axis[1]).toFixed(3),+(P0[1]+U0*axis[1]+V0*axis[0]).toFixed(3)];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-G;

// Zaal (BAG): u 0 .. 25,7, v 0 .. 12,24; driezijdige sluiting tot u 28,7 met schuine zijden van 3 bij 2,9 m (BAG 4,14 en
// 4,12 m) en een kopse zijde van 6,44 m. Goot NAP +8,2 aan de muur (AHN 8,0..8,3), nok NAP +13,6 op v 6,12 (AHN-DSM 13,4..13,7,
// 3D BAG 13,56..13,68), helling 41,4°. Kopschild van 59,4° (3D BAG 59,7°) tot het nokeinde op u 25,5 (AHN), schuine schilden
// door het nokeinde (49,9°, 3D BAG 48,7 en 51,8°).
const W=12.24,VC=W/2,UL=25.7,UE=28.7,DV=2.9,E=nap(8.2),R=nap(13.6),S=(R-E)/VC,TE=Math.tan(59.4*Math.PI/180),UR=UE-(R-E)/TE;
const poly=[[0,0],[UL,0],[UE,DV],[UE,W-DV],[UL,W],[0,W]];
const dl=Math.hypot(UE-UL,DV),dn=[-DV/dl,(UE-UL)/dl],TD=(R-E)/(dn[0]*(UR-UL)+dn[1]*VC);
const hall=roofed(poly,[[0,S,E],[0,-S,E+S*W],[-TE,0,E+TE*UE],[TD*dn[0],TD*dn[1],E-TD*dn[0]*UL],[TD*dn[0],-TD*dn[1],E-TD*(dn[0]*UL-dn[1]*W)]]);

// Hoofdgestel met bakgoot: kraag van 45° tot 0,45 m buiten de muur rondom (AHN: dakrand 0,4..0,5 m buiten de BAG-gevels),
// langs de voorgevel als kroonlijst van 0,3 m.
const gut=([a0,a1],[b0,b1],n,e,o=.45)=>{const p=[];for(const [x,y] of [[a0,a1],[b0,b1]])for(const [d,z] of [[-.3,e-o-.5],[o,e-.2],[o,e+.1],[-.3,e+.1]])p.push([x+n[0]*d,y+n[1]*d,z]);return hull(p)};
const ext=(a,b,o)=>{const d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d);return [[a[0]-d[0]/l*o,a[1]-d[1]/l*o],[b[0]+d[0]/l*o,b[1]+d[1]/l*o]]};
const outN=(a,b)=>{const d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d);return [d[1]/l,-d[0]/l]};
const gutters=[];
for(let k=0;k<poly.length-1;k++){const a=poly[k],b=poly[k+1];gutters.push(gut(...ext(a,b,.45),outN(a,b),E))}
gutters.push(gut([0,-.45],[0,W+.45],[-1,0],E,.3));

// Voorgevel: hoekpostamenten van 0,8 m boven de kroonlijst tot NAP +9,6 met een bol van 0,8 m (als dubbele kegel van 45°), en
// de halsgevel van 0,5 m dik met holle vleugelstukken van het postament naar de torenschacht (foto's 2013 en RCE: eerst 45°,
// boven verticaal tegen de schacht op NAP +14,4).
const TV0=VC-2,TV1=VC+2,PZ=nap(9.6),SZ=nap(14.4);
const sweep=[[0,0],[.25,.18],[.5,.38],[.72,.6],[.88,.8],[.97,.93],[1,1]];
const PW=.8,DVs=TV0-PW;
const gableVZ=[[0,E-1],[W,E-1],[W,PZ],...sweep.map(([s,t])=>[W-PW-s*DVs,PZ+t*(SZ-PZ)]),[TV1,SZ+.3],[TV0,SZ+.3],...[...sweep].reverse().map(([s,t])=>[PW+s*DVs,PZ+t*(SZ-PZ)]),[0,PZ]];
// Veelhoek in (v, z), geëxtrudeerd langs u van 0 tot 0,5: rotatie (x, y, z) → (x, -z, y) → (z, x, y).
const gable=prism(gableVZ,0,.5).rotate([90,0,0]).rotate([0,0,90]);
const pedestal=(v0,v1)=>prism(rect(-.2,v0,.6,v1),E-1,PZ);
const ball=(v)=>{const r=.4,c=PZ+.3,pts=[[.2,v,c+r]];for(let k=0;k<8;k++){const a=k*Math.PI/4;pts.push([.2+r*Math.cos(a),v+r*Math.sin(a),c],[.2+.15*Math.cos(a),v+.15*Math.sin(a),PZ-.1])}return hull(pts)};
const front=[gable,pedestal(-.2,.6),pedestal(W-.6,W+.2),ball(.2),ball(W-.2)];
// Hoeklisenen (0,8 m, 0,2 m vooruit) op de vier hoeken van de voorgevel en zaal; lisenen van 0,6 m tussen de vijf traveeën
// van 5,14 m in beide langsgevels en op de hoeken van de sluiting.
const BAY=UL/5,pil=[];
for(const [v0,v1] of [[-.2,.6],[W-.6,W+.2]])pil.push(prism(rect(-.2,v0,.6,v1),B,E-.2));
for(const u of [BAY,2*BAY,3*BAY,4*BAY,UL-.3])pil.push(prism(rect(u-.3,-.2,u+.3,.05),B,E-.2),prism(rect(u-.3,W-.05,u+.3,W+.2),B,E-.2));

// Middenrisaliet en torenschacht (AHN-DSM: v 4,1..8,1, u -0,3..3,2, plat NAP +15,0..15,2): risaliet 0,3 m vooruit, van het
// maaiveld tot de kroonlijst van de schacht op NAP +15,2 (kraag van 45°, 0,3 m uit). Kroonlijst van het hoofdgestel ook om het
// risaliet heen.
const TU0=-.3,TU1=3.2,TUC=(TU0+TU1)/2,TZ=nap(15.2);
const shaft=prism(rect(TU0,TV0,TU1,TV1),B,TZ-.4);
const cornice=hull([...rect(TU0,TV0,TU1,TV1).map(([x,y])=>[x,y,TZ-.7]),...rect(TU0-.3,TV0-.3,TU1+.3,TV1+.3).flatMap(([x,y])=>[[x,y,TZ-.4],[x,y,TZ]])]);
const risCornice=gut([TU0,TV0-.3],[TU0,TV1+.3],[-1,0],E,.3);

// Klokkenkoepel (foto's 2013 en RCE, AHN-DSM 19,9 op de koepel): achtkant van 2,7 m over de zijden; voet met balustrade van
// NAP +15,2 tot 16,4 (2,9 m), zuilenzone tot 18,4, hoofdgestel van 3,1 m tot 19,0 met een kraag van 45°, klokvormige
// achtkante koepel tot NAP +20,25. Windvaan met bol (tot circa NAP +24) weggelaten.
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4,rr=r/Math.cos(Math.PI/8);return [TUC+rr*Math.cos(a),VC+rr*Math.sin(a),z]});
const cupola=union([hull([...oct(1.45,TZ-.1),...oct(1.45,nap(16.4))]),hull([...oct(1.35,nap(16.3)),...oct(1.35,nap(18.45))]),
  hull([...oct(1.35,nap(18.25)),...oct(1.55,nap(18.45)),...oct(1.55,nap(19.0))]),
  hull([...oct(1.45,nap(18.95)),...oct(1.3,nap(19.45)),...oct(.95,nap(19.85)),...oct(.45,nap(20.12)),...oct(.12,nap(20.25))])]);

let solid=union([hall,...gutters,...front,...pil,shaft,cornice,risCornice,cupola]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP; rondboog als spitse top (50°), rechthoekige
// opening met een bovenkant onder 50° naar binnen, zodat de nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const dd of [-.4,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const win=(c,n,w,z0,z1,depth=.3)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const [dd,zt] of [[-.4,z1+.48],[depth,z1-1.2*depth]])for(const [s,z] of [[-r,z0],[r,z0],[r,zt],[-r,zt]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const N_=[0,1],S_=[0,-1],F_=[-1,0],cuts=[];
// Langsgevels: in de travee bij de voorgevel een blinde rondboognis van 2 m, in de andere vier een rondboogvenster van 1,7 m
// (RCE-foto's van beide kanten, foto 2018 van de zuidwestkant).
for(let k=0;k<5;k++){const u=(k+.5)*BAY;for(const [v,n] of [[0,S_],[W,N_]])cuts.push(k?niche([u,v],n,1.7,2.8,7.2):niche([u,v],n,2.0,2.8,7.2))}
// Sluiting: rondboogvenster in de schuine zijden, blinde rondboognis in de kopse zijde (RCE-foto zuidoostzijde).
const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
cuts.push(niche(mid(poly[1],poly[2]),outN(poly[1],poly[2]),1.7,2.8,7.2),niche(mid(poly[3],poly[4]),outN(poly[3],poly[4]),1.7,2.8,7.2));
cuts.push(niche([UE,VC],[1,0],2.0,2.8,7.2));
// Voorgevel: twee rondboogvensters naast het risaliet (frontale foto 2013), in het risaliet de deur, een waaiervenster en de
// plaquette; daarboven twee vensters onder een ontlastingsboog (als één nis), het galmgat en het uurwerk.
for(const v of [2.5,W-2.5])cuts.push(niche([0,v],F_,1.7,2.7,6.8));
cuts.push(win([TU0,VC],F_,1.6,.75,3.7),niche([TU0,VC],F_,1.6,6.0,7.1),niche([TU0,VC],F_,1.8,8.7,10.9),niche([TU0,VC],F_,1.0,12.2,13.8));
// Zijkanten van de schacht boven het dak: een galmgat.
for(const [v,n] of [[TV0,S_],[TV1,N_]])cuts.push(niche([TUC,v],n,1.0,12.3,13.9));
// Koepel: rondboogopening tussen de zuilen in elk van de acht zijden, als nis van 0,3 m boven de balustrade.
for(let k=0;k<8;k++){const a=k*Math.PI/4,n=[Math.cos(a),Math.sin(a)];cuts.push(niche([TUC+1.35*n[0],VC+1.35*n[1]],n,.8,16.5,18.2,.3))}
solid=solid.subtract(union(cuts)).translate([-U0,-V0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,7..1,3 m buiten de gevels: zuidwest (AHN-DTM 0,15..0,25), noordoost (0,7..0,8), voorgevel (0,5..0,7, naast
// het pad), sluiting (0,25..0,5).
const gp=[[3,-.8],[13,-.8],[23,-.8],[3,13],[13,13],[23,13],[-1,2],[-1,10],[29.5,VC],[27.8,.5],[27.8,11.7]].map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Waterstaatskerk Nieuw-Beerta',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.1895100000026482'],description:'Zaalkerk uit 1856 (E. van der Voort) met driezijdige sluiting onder schilden aan de zuidoostkant en een halsgevel met middenrisaliet, torenschacht en achtkant klokkenkoepeltje aan de noordwestkant; oorsprong midden in de zaal, X-as langs de nok naar het zuidoosten (voorgevel aan -X).',realWorld:{groundNapM:G,eaveNapM:8.2,ridgeNapM:13.6,roofPitchDeg:+(Math.atan(S)*180/Math.PI).toFixed(1),apseHipPitchDeg:+(Math.atan(TD)*180/Math.PI).toFixed(1),apseEndPitchDeg:59.4,shaftCorniceNapM:15.2,cupolaTopNapM:20.25,hallM:[25.7,12.24],apseDepthM:3.0,built:1856,architect:'E. van der Voort',rijksmonument:8874},sources:['https://nl.wikipedia.org/wiki/Kerk_van_Nieuw-Beerta','https://reliwiki.nl/index.php/Nieuw-Beerta,_Hoofdweg_18_-_Protestantse_Kerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/8874','https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk_(Nieuw-Beerta)','https://commons.wikimedia.org/wiki/File:Kerk_van_Nieuw-Beerta2.jpg','https://commons.wikimedia.org/wiki/File:Nieuw_Beerta_panaroma_van_de_kerk_in_2013.jpg','https://www.openstreetmap.org/way/185636680','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1895100000026482','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
