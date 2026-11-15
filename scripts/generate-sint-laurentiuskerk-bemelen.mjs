import {union,hull,prism,rect,circle,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Laurentiuskerk Bemelen (Sint Laurentiusstraat, Bemelen, Eijsden-Margraten): bakstenen neoclassicistische zaalkerk van
// 1845 (ontwerp J.G. van den Bergh / M. Soiron) achter een vlakopgaande westtoren van mergelblokken (12e–16e eeuw) met een
// ingesnoerde achtkante leien spits (1760). Schip van vijf traveeën met pilasters, rondboogvensters en een kroonlijst onder een
// leien zadeldak; een smaller koor met halfronde apsis waarvan de goot hoger ligt dan die van het schip; een rechthoekige
// sacristie met schilddak achter de apsis; aan weerszijden van de toren een lage aanbouw met lessenaarsdak en schild, de
// noordelijke met een kruisbeeld onder een afdakje. Rijksmonument 34635.
// Stelsel: u langs de nok naar het oosten (1,25° vanaf oost; BAG-langsgevels 1,3° en 1,2°), v haaks naar het noorden; (0, 0)
// op RD 181560,003 / 317570,880, midden tussen de langsgevels van het schip. z boven NAP +81,35 (AHN-DTM op het kerkhof
// rond de kerk 81,1 .. 81,6; de straat ten westen ligt op 78,4, de kerk staat op een ommuurd plateau).
const slug='sint-laurentiuskerk-bemelen',B=-.45,G=81.35,O=[181560.003,317570.88],ANG=1.25*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
// Convexe veelhoek met alle zijden evenwijdig naar buiten verschoven (verstekhoeken).
const grow=(poly,d)=>{const n=poly.length,L=poly.map((p,i)=>{const q=poly[(i+1)%n],l=Math.hypot(q[0]-p[0],q[1]-p[1]),nx=(q[1]-p[1])/l,ny=-(q[0]-p[0])/l;return [p[0]+nx*d,p[1]+ny*d,q[0]-p[0],q[1]-p[1]]});
  return L.map((a,i)=>{const b=L[(i+n-1)%n],det=b[2]*a[3]-b[3]*a[2],t=((a[0]-b[0])*a[3]-(a[1]-b[1])*a[2])/det;return [b[0]+b[2]*t,b[1]+b[3]*t]})};

// Schip (BAG 0936100000001386): u -7,03 .. 10,0, langsgevels op v ±5,41 (BAG -5,53/+5,29 vanaf de oude as). Zadeldak uit de
// 3D BAG (LoD2.2, 34,0 en 34,3°) en het AHN (nok NAP +93,15 over schip en koor, 0,675 m per m): goot op NAP +89,5.
const UW=-7.03,UE=10.0,W=5.41,R=nap(93.15),K=.675,EN=R-K*W;
const nave=roofed(rect(UW,-W,UE,W),[[0,K,R],[0,-K,R]]);
// Koor en apsis: smaller (v ±3,69) van u 10 tot 14, daarna een halve cirkel met straal 3,69 om (14, 0). Dezelfde nok, maar
// vlakker (AHN: 0,61 m per m, 31°), dus de goot ligt hoger: NAP +90,9 (AHN rond de apsis 90,6 .. 91,0; foto: de apsismuur
// steekt boven de kroonlijst van het schip uit). Het apsisdak is een halve kegel met de top op de nok.
const UC=14.0,WC=3.69,KC=.61,EC=R-KC*WC,SEG=24;
const semi=Array.from({length:SEG+1},(_,k)=>{const a=-Math.PI/2+Math.PI*k/SEG;return [UC+WC*Math.cos(a),WC*Math.sin(a)]});
const choirPlan=[[UE-.1,-WC],...semi,[UE-.1,WC]];
const choir=roofed(rect(UE-.1,-WC,UC,WC),[[0,KC,R],[0,-KC,R]]);
const apseWall=prism([[UC-.01,-WC],...semi,[UC-.01,WC]],B,EC);
const apseRoof=hull([...at(semi,EC),[UC-.01,-WC,EC],[UC-.01,WC,EC],[UC-.01,0,R]]);
// Kroonlijst (literatuur: pilasters dragen een mergelen kroonlijst; foto's): 0,35 m buiten de muur, bovenkant 0,05 m boven de
// goot, onderkant onder 45° terug naar de muur. Langs beide langsgevels van het schip en rond koor en apsis.
const corniceN=[1,-1].map(s=>hull([[UW,s*W,EN-.5],[UE,s*W,EN-.5],[UW,s*(W+.35),EN-.15],[UE,s*(W+.35),EN-.15],[UW,s*(W+.35),EN+.05],[UE,s*(W+.35),EN+.05],[UW,s*(W-.4),EN+.05],[UE,s*(W-.4),EN+.05]]));
const corniceC=hull([...at(choirPlan,EC-.5),...at(grow(choirPlan,.35),EC-.15),...at(grow(choirPlan,.35),EC+.05)]).trimByPlane([1,0,0],UE);
// Pilasters (BAG-uitsprongen van 0,72 m op 3,09 m steek; foto's): 0,75 m breed, 0,25 m uit de muur (BAG 0,13, vergroot om
// op 1:1000 te tellen), tot onder de kroonlijst. Op het koor één paar bij het begin van de apsis.
const PN=[-6.11,-3.04,.05,3.13,6.22,9.31],P=.25;
const pilasters=[...[1,-1].flatMap(s=>PN.map(u=>prism(rect(u-.375,s>0?W-.05:-W-P,u+.375,s>0?W+P:-W+.05),B,EN-.45))),
  ...[1,-1].map(s=>prism(rect(13.0,s>0?WC-.05:-WC-P,13.72,s>0?WC+P:-WC+.05),B,EC-.45))];

// Toren (BAG en AHN): vierkant van 6,45 m, u -12,14 .. -5,70, v ±3,22; muren tot NAP +94,85. Spits (foto's, AHN): een lage
// gebogen voet over het hele vierkant met 0,28 m overstek (goot NAP +94,95, onderkant onder 45°) die bij NAP +96,6 overgaat in
// een achtkant met een inradius van 2,4 m, en daarboven een slanke achtkante naald tot NAP +110,6 (DSM-maximum 110,4 op de
// bol; kruis en haan kleiner dan 0,9 m weggelaten). De schuine zijden van het achtkant lopen als driehoeken naar de hoeken.
const T0=-12.14,T1=-5.70,TC=[(T0+T1)/2,0],TH=(T1-T0)/2,TT=nap(94.85);
const sq=(h,z)=>at(rect(TC[0]-h,-h,TC[0]+h,h),z);
const oct=(rin,z)=>circle(TC,rin/Math.cos(Math.PI/8),8,Math.PI/8).map(([x,y])=>[x,y,z]);
const tower=prism(rect(T0,-TH,T1,TH),B,TT);
const skirt=hull([...sq(TH,TT-.3),...sq(TH+.28,TT-.02),...sq(TH+.28,nap(94.95)),...oct(2.4,nap(96.6))]);
const spire=hull([...oct(2.4,nap(96.6)),[TC[0],TC[1],nap(110.6)]]);
// Plint van de toren (foto's: getrapte voet van breuksteen): 0,2 m uit de muur tot 1,1 m, schuin afgedekt onder 45°.
const plinth=hull([...at(rect(T0-.2,-TH-.2,T1,TH+.2),B),...at(rect(T0-.2,-TH-.2,T1,TH+.2),1.1),...at(rect(T0,-TH,T1,TH),1.3)]);
// Westingang (foto's): hardstenen omlijsting van 2,6 m breed tot 3,4 m, met een kroonlijstje van 3,0 m dat 0,35 m uitsteekt.
const frame=prism(rect(T0-.3,-1.3,T0+.2,1.3),B,3.4);
const lintel=hull([[T0-.3,-1.5,3.35],[T0-.3,1.5,3.35],[T0-.55,-1.5,3.6],[T0-.55,1.5,3.6],[T0-.55,-1.5,3.75],[T0-.55,1.5,3.75],[T0+.2,-1.5,3.75],[T0+.2,1.5,3.75],[T0+.2,-1.5,3.35],[T0+.2,1.5,3.35]]);

// Aanbouwen naast de toren (BAG: u -10,37 .. -7,03, tussen toren en schipbreedte): lessenaarsdak onder 30° dat van de toren
// naar buiten afloopt, met een schild naar het westen (3D BAG 28 en 30°, NAP +86,3 .. 87,7; foto's van zuidwest en noordwest).
const AW=-10.37,KA=Math.tan(30*Math.PI/180),EA=nap(86.25);
const annex=[1,-1].map(s=>roofed(rect(AW,s>0?TH-.05:-W,UW+.05,s>0?W:-TH+.05),[[0,-s*KA,EA+KA*W],[KA,0,EA-KA*AW]]));
// Kruisbeeld tegen de westgevel van de noordelijke aanbouw (foto van noordwest): kastje van 1,2 m breed en 0,5 m diep tot
// 3,2 m met een zadeldakje tot 4,0 m.
const shrine=union([prism(rect(AW-.5,3.7,AW+.05,4.9),B,3.2),hull([[AW-.5,3.7,3.2],[AW-.5,4.9,3.2],[AW+.05,3.7,3.2],[AW+.05,4.9,3.2],[AW-.5,4.3,4.0],[AW+.05,4.3,4.0]])]);

// Sacristie achter de apsis (BAG: u 16,9 .. 22,95, v -2,45 .. 2,37): schilddak met nok op NAP +88,9 (AHN 88,8 .. 88,9) en
// vlakken onder 31° (AHN 0,6 m per m; 3D BAG 30,4 .. 33,2°), goot NAP +87,45; schild naar het oosten.
const S0=16.9,S1=22.95,SV=-.04,SW=2.41,RS=nap(88.9),KS=.6,ES=RS-KS*SW;
const sacristy=roofed(rect(S0,SV-SW,S1,SV+SW),[[0,KS,RS-KS*SV],[0,-KS,RS+KS*SV],[-KS,0,ES+KS*S1]]);

let solid=union([nave,choir,apseWall,apseRoof,...corniceN,corniceC,...pilasters,tower,skirt,spire,plinth,frame,lintel,...annex,shrine,sacristy]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het maaiveld; boog met een punt onder 45° (of
// recht met arch:false) en een plafond dat onder 45° de muur in loopt, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch=true}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=arch?[[-r,z0,0],[r,z0,0],[r,z1-r,1],[0,z1,1],[-r,z1-r,1]]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const cuts=[];
// Schip: per travee een rondboogvenster van 1,3 m, 2,5 tot 5,7 m boven het maaiveld (foto's, schaal op de goothoogte).
for(const u of [-4.58,-1.5,1.59,4.67,7.76])cuts.push(opening([u,W],[0,1],1.3,2.5,5.7),opening([u,-W],[0,-1],1.3,2.5,5.7));
// Koor: aan elke kant één hoger rondboogvenster (foto van zuidoost).
for(const s of [1,-1])cuts.push(opening([11.5,s*WC],[0,s],1.3,2.5,6.3));
// Toren: deur van 1,8 m tot 3,0 m in de omlijsting; galmgaten (twee smalle luiken per zijde, samen 1,3 m) als één nis op
// NAP +92,15 .. 93,45 in de west-, noord- en zuidgevel.
cuts.push(opening([T0-.3,0],[-1,0],1.8,0,3.0,{arch:false,depth:.5}));
cuts.push(opening([T0,0],[-1,0],1.3,nap(92.15),nap(93.45),{arch:false}));
for(const s of [1,-1])cuts.push(opening([TC[0],s*TH],[0,s],1.3,nap(92.15),nap(93.45),{arch:false}));
// Aanbouwen: deur van 1,0 m in de buitengevel, een klein rondboogvenster van 0,9 m (zuid: westgevel; noord: noordgevel).
cuts.push(opening([-8.2,-W],[0,-1],1.0,0,2.3,{arch:false}),opening([AW,-4.3],[-1,0],.9,1.5,3.0));
cuts.push(opening([-7.9,W],[0,1],1.0,0,2.3,{arch:false}),opening([-9.4,W],[0,1],.9,1.5,3.0));
// Sacristie: deur met daarboven een rechthoekig venster in de zuid- en noordgevel (foto van zuidoost).
for(const s of [1,-1])cuts.push(opening([21.2,SV+s*SW],[0,s],1.1,0,2.3,{arch:false}),opening([21.2,SV+s*SW],[0,s],1.3,3.4,4.6,{arch:false}));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,8 m buiten de langsgevels, naast toren en aanbouwen, langs koor en sacristie en achter de sacristie
// (AHN-DTM 81,1 .. 81,6 op het kerkhofplateau).
const gp=[[-13,2],[-11.3,6.2],[-11.3,-6.2],[-4.5,6.2],[-4.5,-6.2],[4.7,6.2],[4.7,-6.2],[12,4.5],[12,-4.5],[20,3.2],[20,-3.2],[23.8,0]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Laurentiuskerk Bemelen',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0936100000001386'],description:'Bakstenen zaalkerk uit 1845 van vijf traveeën met pilasters, rondboogvensters en kroonlijst onder een leien zadeldak, een hoger gegoot koor met halfronde apsis en een sacristie met schilddak, achter een middeleeuwse mergelen westtoren met ingesnoerde achtkante spits en twee lage aanbouwen; oorsprong midden tussen de langsgevels, X-as langs de nok naar het koor (oost).',realWorld:{groundNapM:G,ridgeNapM:93.15,naveEaveNapM:+(EN+G).toFixed(2),naveRoofSlopeDeg:34,choirEaveNapM:+(EC+G).toFixed(2),choirRoofSlopeDeg:31,towerWallsNapM:94.85,spireTopNapM:110.6,sacristyRidgeNapM:88.9,naveM:[17.0,10.8],towerM:6.45,built:1845,towerBuilt:'12e–16e eeuw, spits 1760'},sources:['https://nl.wikipedia.org/wiki/Sint-Laurentiuskerk_(Bemelen)','https://monumentenregister.cultureelerfgoed.nl/monumenten/34635','https://commons.wikimedia.org/wiki/Category:Sint-Laurentiuskerk_(Bemelen)','https://commons.wikimedia.org/wiki/File:Eijsden-Margraten-Bemelen,_de_Sint-Laurentiuskerk_RM34635_IMG_6325_2025-02-23_11.27.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_naar_het_noord-westen_-_Bemelen_-_20030296_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Bemelen-Kerk_(3).JPG','https://commons.wikimedia.org/wiki/File:Bemelen-Kerk_(11).jpg','https://www.openstreetmap.org/way/277127654','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0936100000001386','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
