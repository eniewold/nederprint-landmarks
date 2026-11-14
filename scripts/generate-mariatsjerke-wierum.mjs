import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Mariatsjerke Wierum (Tsjerkeplein 4), op de terp tegen de zeedijk. Van de kerk van omstreeks 1200 staan nog de deels
// tufstenen zadeldaktoren en de westzijde (een gereduceerd westwerk: lage zijruimten naast de toren onder de doorgetrokken
// schipdaken); de geveltoppen van de toren zijn van 1819. Schip en koor zijn in 1912 vervangen door een bakstenen zaalkerk
// met lisenen, rondboogvensters, een driezijdige sluiting onder een schilddak, een topgevel midden op de zuidgevel en een
// portaal met puntgeveltje aan de noordkant. Alles is één BAG-pand: 0058100000203041; de toren is rijksmonument 38739.
// Stelsel: u oost langs de nok van het schip (RD -5,47°, uit beide langsmuren van het BAG-pand en de nok in de 3D BAG),
// v noord, u = 0 / v = 0 op RD 196820,00 / 601944,00 (midden tussen de langsmuren); z boven NAP +3,5, het laagste maaiveld
// rond de kerk (AHN-DTM: west 3,4..3,5, noord 3,5..4,0, oost 3,8, zuid 4,0..4,2), waarop de maaiveldpunten de kerk zetten.
const slug='mariatsjerke-wierum',B=-.3,NAP=3.5,O=[196820.0,601944.0],axis=[.99545,-.09532];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-NAP;

// Schip en westwerk (BAG): langsmuren op v ±4,27, westmuur van het westwerk op u -12,2, de sluiting begint op u 10,6 en
// heeft een oostwand op u 13,1 van 3,5 m breed (schuine zijden onder 45°). Nok NAP +15,65 (AHN 15,5..15,7, 3D BAG 15,68..15,76),
// goot op de muur NAP +10,6 (3D BAG 10,55..10,67): helling 1,18 (49,8°; 3D BAG 49,5..50,3°). De schipdaken lopen door over de
// zijruimten van het westwerk tot de westmuur (3D BAG 12,8..13,0 tegen de toren). Schilddak boven de sluiting: nokeind op
// u 10,1 (3D BAG 10,06..10,15), oostvlak 59° (3D BAG 60°), schuine vlakken 56° (3D BAG 56,4..57,5°).
const R=nap(15.65),E=nap(10.6),HW=4.27,S=(R-E)/HW,UW=-12.2,UC=10.6,UE=13.1,EH=1.75,UR=10.1;
const SE=(R-E)/(UE-UR),DN=[.7099,.7043],DD=DN[0]*UC+DN[1]*HW,DR=DN[0]*UR,SD=(R-E)/(DD-DR);
const navePoly=[[UW,-HW],[UC,-HW],[UE,-EH],[UE,EH],[UC,HW],[UW,HW]];
const navePlanes=[[0,S,R],[0,-S,R],[-SE,0,R+SE*UR],[-SD*DN[0],-SD*DN[1],R+SD*DR],[-SD*DN[0],SD*DN[1],R+SD*DR]];
const nave=roofed(navePoly,navePlanes);

// Toren (BAG en 3D BAG): u -12,43..-7,62, v -2,39..2,53, westgevel 0,2 m voor het westwerk. Goot NAP +19,5 (3D BAG 19,46..19,62),
// nok oost-west NAP +23,9 (3D BAG 23,86..23,95, AHN 23,5..23,9): zadeldak van 61° (3D BAG 61,0..61,4°) tussen twee
// tuitgevels (1819) die 0,35 m boven het dak uitkomen, met hoekpinakels en een topstuk (foto's uit het noorden en zuiden).
const T0=-12.43,T1=-7.62,TV0=-2.39,TV1=2.53,TC=(TV0+TV1)/2,TH=(TV1-TV0)/2,TE=nap(19.5),TR=nap(23.9),TS=(TR-TE)/TH;
const towerPlanes=(d=0)=>[[0,TS,TR+d-TS*TC],[0,-TS,TR+d+TS*TC]];
const tower=roofed(rect(T0,TV0,T1,TV1),towerPlanes());
const gables=[T0,T1-.6].map(u=>roofed(rect(u,TV0,u+.6,TV1),towerPlanes(.35)));
const pin=(u,v,z0,z1,r=.45)=>prism(rect(u-r,v-r,u+r,v+r),z0,z1);
const towerPins=[];for(const u of [T0+.45,T1-.45]){for(const v of [TV0+.45,TV1-.45])towerPins.push(pin(u,v,TE-1,TE+1.1));towerPins.push(pin(u,TC,TR-.6,TR+1.0))}

// Topgevel midden op de zuidgevel (3D BAG: twee dakvlakken van 49° tussen u -0,2 en 7,15, nok NAP +14,7 haaks op het schip,
// AHN 14,5..14,6): de nok loopt van de gevel tot hij in het schipdak verdwijnt. De gevel heeft een rand 0,3 m boven het dak,
// een middenlisene die als pinakel boven de top uitsteekt en hoekpinakels op de goot (foto's 2012..2023 uit het zuiden).
const G0=-.25,G1=7.15,GC=(G0+G1)/2,GR=nap(14.7),GS=(GR-E)/((G1-G0)/2);
const gPlanes=(d=0)=>[[GS,0,GR+d-GS*GC],[-GS,0,GR+d+GS*GC]];
const southGable=roofed(rect(G0,-HW,G1,-.4),gPlanes());
const southGableWall=roofed(rect(G0,-HW,G1,-HW+.5),gPlanes(.3));
const gablePins=[pin(GC,-HW,GR-.6,GR+.9),pin(G0+.2,-HW-.05,E-.5,E+.9),pin(G1-.2,-HW-.05,E-.5,E+.9)];

// Portaal aan de noordkant (BAG u -8,0..-3,93, v ..7,18; gevel op 6,97 met lisenen tot 7,18): het noordelijke schipdak is erover
// doorgesleept tot NAP +7,2 (3D BAG 7,19..7,20), met in het midden een puntgeveltje met de nok haaks op het schip op NAP +10,0
// (3D BAG 9,8..10,0, AHN 10,0..10,4) en een middenlisene die boven de top uitsteekt (foto 2023 uit het noorden).
const P0=-8.0,P1=-3.93,PV=6.97,PC=(P0+P1)/2,PR=nap(10.0),PS=(PR-nap(7.2))/((P1-P0)/2);
const pPlanes=(d=0)=>[[PS,0,PR+d-PS*PC],[-PS,0,PR+d+PS*PC]];
const porchSweep=roofed(rect(P0,HW-.5,P1,PV),[[0,-S,R]]);
const porchGable=roofed(rect(PC-1.9,HW-.5,PC+1.9,PV),pPlanes());
const porchWall=roofed(rect(PC-1.9,PV-.45,PC+1.9,PV),pPlanes(.25));
const porchPin=pin(PC,PV-.25,PR-.6,PR+.8);

// Lisenen (BAG: 0,42 m breed, 0,43 m uit de gevel) tot de goot; overstekende goten op een kraag van 47°.
const lis=(u,side)=>prism(rect(u-.21,side<0?-HW-.43:HW-.1,u+.21,side<0?-HW+.1:HW+.43),B,E-.2);
const pilasters=[...[-7.31,-3.76,-.18,3.4,6.95,10.45].map(u=>lis(u,-1)),...[-.22,3.33,6.9,10.45].map(u=>lis(u,1))];
const gut=([a0,a1],[b0,b1],n,z=E,ext=.3)=>{const d=[b0-a0,b1-a1],L=Math.hypot(...d),t=[d[0]/L*ext,d[1]/L*ext],p=[];
  for(const [x,y] of [[a0-t[0],a1-t[1]],[b0+t[0],b1+t[1]]])for(const [o,zz] of [[-.3,z-.85],[.3,z-.2],[.3,z+.1],[-.3,z+.1]])p.push([x+n[0]*o,y+n[1]*o,zz]);return hull(p)};
const DNs=[DN[0],-DN[1]];
const gutters=[gut([UW,-HW],[G0,-HW],[0,-1],E,0),gut([G1,-HW],[UC,-HW],[0,-1],E,0),gut([UC,-HW],[UE,-EH],DNs),gut([UE,-EH],[UE,EH],[1,0]),
  gut([UE,EH],[UC,HW],DN),gut([P1,HW],[UC,HW],[0,1],E,0),gut([UW,HW],[P0,HW],[0,1],E,0),
  gut([T0,TV0],[T1,TV0],[0,-1],TE,0),gut([T0,TV1],[T1,TV1],[0,1],TE,0)];

let solid=union([nave,tower,...gables,...towerPins,southGable,southGableWall,...gablePins,porchSweep,porchGable,porchWall,porchPin,...pilasters,...gutters]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP, spitse top (rondbogen als spitse nis).
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const dd of [-.5,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const N_=[0,1],S_=[0,-1],E_=[1,0],W_=[-1,0],cuts=[];
// Schip: rondboogvensters van 1,6 m (foto's: borstwering 1,35 m, top 5,5 m boven het maaiveld), één per travee.
for(const u of [-1.97,1.6,5.17,8.7])cuts.push(niche([u,-HW],S_,1.6,5.4,9.5),niche([u,HW],N_,1.6,5.2,9.3));
// Zuidgevel, eerste travee naast het westwerk: deur met een venster erboven.
cuts.push(niche([-5.53,-HW],S_,1.3,4.0,6.9),niche([-5.53,-HW],S_,1.3,7.6,9.5));
// Schuine zijden van de sluiting: één venster per zijde.
for(const s of [-1,1]){const m=[(UC+UE)/2,s*(HW+EH)/2];cuts.push(niche(m,[DN[0],s*DN[1]],1.4,5.2,9.2))}
// Topgevel: twee kleine vensters naast de middenlisene.
for(const u of [GC-1,GC+1])cuts.push(niche([u,-HW],S_,.6,11.3,13.1));
// Westwerk: klein venster in de zuidelijke zijruimte, en westdeur onder de toren met een venster erboven.
cuts.push(niche([-10,-HW],S_,.7,7.6,8.9),niche([T0,-.6],W_,1.3,3.5,6.4),niche([T0,TC],W_,.7,10.8,12.2));
// Toren: galmgaten van 0,9 m in alle vier gevels (foto's: NAP 16,6..18,4) en een venstertje in de westelijke geveltop.
cuts.push(niche([T0,TC],W_,.9,16.6,18.4),niche([T1,TC],E_,.9,16.6,18.4),niche([(T0+T1)/2,TV0],S_,.9,16.6,18.4),niche([(T0+T1)/2,TV1],N_,.9,16.6,18.4));
cuts.push(niche([T0,TC],W_,.5,20.6,21.8,.25));
// Portaal: twee vensters in de noordgevel tussen de lisenen.
for(const u of [PC-1.0,PC+1.0])cuts.push(niche([u,PV],N_,.7,4.9,6.3,.3));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());

// Maaiveldpunten 0,6..0,9 m buiten de muren: langs beide langsgevels, voor het portaal, de westgevel en de sluiting.
const groundSamplePoints=[[-10,-5],[-4,-5],[2,-5],[8,-5],[-10.5,5],[0,5],[5,5],[9,5],[-6,7.9],[-13.2,-3],[-13.2,2.5],[13.9,0]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Mariatsjerke Wierum',origin:O,xAxis:axis,groundOffsetMetres:-.1,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0058100000203041'],
  description:'Mariatsjerke (toren en westwerk omstreeks 1200, schip en koor 1912) in Wierum, Tsjerkeplein 4: zaalkerk onder een zadeldak van 50 graden dat over de zijruimten van het westwerk doorloopt, driezijdige sluiting onder een schilddak, topgevel midden op de zuidgevel, noordportaal met puntgeveltje, lisenen en rondboogvensters als nissen; zadeldaktoren met twee tuitgevels en galmgaten; X langs de as naar het koor (oost), Y naar het noorden, oorsprong op RD 196820,00, 601944,00 midden tussen de langsmuren, z = 0 op NAP +3,5.',
  realWorld:{groundNapM:NAP,naveRidgeNapM:15.65,naveEavesNapM:10.6,roofPitchDeg:49.8,southGableRidgeNapM:14.7,porchRidgeNapM:10.0,towerEavesNapM:19.5,towerRidgeNapM:23.9,
    churchM:[25.3,8.54],towerM:[4.81,4.92],built:'toren en westwerk omstreeks 1200, geveltoppen toren 1819, schip en koor 1912',bagBouwjaar:1200,rijksmonument:38739},
  sources:['https://nl.wikipedia.org/wiki/Mariakerk_(Wierum)','https://www.reliwiki.nl/index.php/Wierum,_Tsjerkeplein_4_-_Mariakerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/38739',
    'https://commons.wikimedia.org/wiki/Category:Mariakerk_(Wierum)','https://www.openstreetmap.org/way/44926430','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0058100000203041',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
