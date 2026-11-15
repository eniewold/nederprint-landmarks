import {union,hull,prism,rect,circle,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Mariakapel Geverik (Kapelstraat 14, Beek, Limburg), Onze Lieve Vrouw Onbevlekte Ontvangenis: neogotisch rooms-katholiek
// kerkje van L. Lemmens uit 1861-1862, rijksmonument 8770 ("een neo-gotisch kerkgebouwtje, 1861-'62, met toren").
// Bakstenen zaal van vier traveeën met steunberen en spitsboogvensters, onder een steil leien zadeldak dat aan de oostkant
// overgaat in een driezijdige koorsluiting met schilddak. Tegen de oostgevel een lage sacristie onder een dwars zadeldak.
// Voor de westgevel een vierkante toren in drie geledingen (spitsboogportaal, hoog venster, klokkenverdieping met twee
// galmgaten per zijde), met een brede leien voet die overgaat in een achtkante spits.
// Stelsel: u langs de nok naar het koor (oostzuidoost, -25,7° vanaf oost; BAG-langsgevels -25,4° en -25,6°, 3D BAG-dakvlakken
// -26,0°), v haaks naar het noordnoordoosten; (0, 0) op RD 183104,11 / 326277,23, op de as van de zaal. z boven NAP +100,69
// (3D BAG-maaiveld; AHN-DTM rond de kerk van +100,9 voor de toren tot +102,1 achter de sacristie).
const slug='mariakapel-beek',B=-.3,G=100.69,O=[183104.11,326277.23],ANG=-25.7*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const sq=(cu,cv,h)=>rect(cu-h,cv-h,cu+h,cv+h);
const oct=(c,rin,z)=>circle(c,rin/Math.cos(Math.PI/8),8,Math.PI/8).map(([x,y])=>[x,y,z]);

// Zaal met koorsluiting (BAG: west u -6,77, noord v 4,06, zuid v -4,03, koorhoeken (7,40 | 4,06), (9,70 | 1,80),
// (9,75 | -1,77), (7,18 | -4,03)): 8,05 m breed, symmetrisch gemaakt met diagonalen onder 45°.
// Dak: nok NAP +114,16 (3D BAG; AHN 113,9..114,2), helling 1,232 per m (50,9°; 3D BAG 50,3 en 51,2°), goot dus op NAP +109,2
// (3D BAG 109,2..109,23). De drie koorvlakken met dezelfde helling vanaf dezelfde goot (3D BAG 108,5..109,0; AHN-goot
// oostkant 109,5 inclusief overstek).
const W=4.025,UW=-6.77,UE=9.72,HE=1.8,UD=UE-(W-HE),K=1.232,EV=nap(109.2),R=EV+K*W,D=K/Math.SQRT2;
const nave=roofed([[UW,-W],[UD,-W],[UE,-HE],[UE,HE],[UD,W],[UW,W]],[[0,-K,R],[0,K,R],[-K,0,EV+K*UE],[-D,-D,EV+D*(UE+HE)],[-D,D,EV+D*(UE+HE)]]);
// Toren (BAG: u -10,13 .. -6,77, v -1,56 .. 2,47, dus 4,03 m breed; hier op de as gezet zoals op de foto's van voren, AHN-
// top op v -0,25): 4,02 m in het vierkant, oostzijde 0,67 m in de zaal. Drie geledingen met waterlijsten onder 45° (Commons-
// foto recht van voren: 4,02 / 3,77 / 3,52 m breed, overgangen op 39 % en 74 % van de kroonlijsthoogte).
// Kroonlijst onder 45° naar de brede voet van de spits op NAP +115,94 (3D BAG-torenvlakken vanaf 115,0..116,0), voet tot
// NAP +117,54 (52°; AHN rond de spits 116,9..117,0), achtkante spits tot NAP +123,59 (AHN-maximum).
const TU=-8.11,T0=2.01,T1=1.885,T2=1.76,Z1=5.85,Z2=11.1,ZC=nap(115.64),ZE=nap(115.94),ZS=nap(117.54),ZT=nap(123.59),TE=2.06,SP=.8;
const tower=union([
  hull([...at(sq(TU,0,T0),B),...at(sq(TU,0,T0),Z1),...at(sq(TU,0,T1),Z1+(T0-T1))]),
  hull([...at(sq(TU,0,T1),Z1),...at(sq(TU,0,T1),Z2),...at(sq(TU,0,T2),Z2+(T1-T2))]),
  prism(sq(TU,0,T2),Z2-.01,ZC),
  hull([...at(sq(TU,0,T2),ZC-.01),...at(sq(TU,0,TE),ZE),...oct([TU,0],SP,ZS)]),
  hull([...oct([TU,0],SP,ZS-.01),[TU,0,ZT]]),
]);
// Steunberen (foto's van de zuid- en noordzijde): 0,7 m breed, 0,6 m uit de muur, verticaal tot 5,6 m boven NAP +100,69 en
// daarboven een afzaat van 53° tegen de muur. Vier traveeën van 3,57 m: drie tussenberen per langsgevel, aan de westhoeken
// een beer naar het westen en op de hoeken van de koorsluiting een beer op de bissectrice.
const buttress=(pu,pv,nu,nv,w=.7,d=.6,zt=5.6)=>{const tu=-nv,tv=nu,p=[];for(const s of [-1,1]){const a=[pu+tu*s*w/2,pv+tv*s*w/2];p.push([a[0]-nu*.15,a[1]-nv*.15,B],[a[0]-nu*.15,a[1]-nv*.15,zt+.8],[a[0]+nu*d,a[1]+nv*d,B],[a[0]+nu*d,a[1]+nv*d,zt])}return hull(p)};
const BAY=(UD-UW)/4,bays=[1,2,3].map(k=>UW+k*BAY),c8=Math.cos(Math.PI/8),s8=Math.sin(Math.PI/8);
const buttresses=[...bays.flatMap(u=>[buttress(u,W,0,1),buttress(u,-W,0,-1)]),buttress(UW,W-.35,-1,0),buttress(UW,-(W-.35),-1,0),buttress(UD,W,s8,c8),buttress(UD,-W,s8,-c8)];
// Sacristie tegen de oostgevel (BAG: u 9,70 .. 13,41, v -1,75 .. 1,84): dwars zadeldak met de nok op NAP +106,24 (3D BAG) bij
// u 11,5 en hellingen van 40° (3D BAG 39,5 en 39,8°), goten daardoor op NAP +104,6 en +104,8 (3D BAG 104,4..104,8).
const KS=Math.tan(40*Math.PI/180),ZR=nap(106.24);
const sacristy=roofed(rect(UE-.2,-HE,13.41,HE),[[KS,0,ZR-KS*11.5],[-KS,0,ZR+KS*11.5]]);
let solid=union([nave,tower,...buttresses,sacristy]);

// Blinde nissen met een spitse top van 50°: n = uitwendige normaal van de muur in (u, v), c = punt op de muur.
const niche=(cu,cv,nu,nv,w,z0,z1,depth=.35)=>{const r=w/2,tu=-nv,tv=nu,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])for(const d of [.3,-depth])p.push([cu+tu*a+nu*d,cv+tv*a+nv*d,b]);return hull(p)};
const cuts=[];
// Zaal: per travee een spitsboogvenster van 1,1 m, NAP +103,9 .. +108,0 (foto's zuid en noord: onderkant ongeveer op een
// derde, top op vijf zesde van de muur); in elke schuine koorwand één venster.
for(const u of [0,1,2,3].map(k=>UW+(k+.5)*BAY))cuts.push(niche(u,W,0,1,1.1,nap(103.9),nap(108)),niche(u,-W,0,-1,1.1,nap(103.9),nap(108)));
const dm=[(UD+UE)/2,(W+HE)/2];cuts.push(niche(dm[0],dm[1],Math.SQRT1_2,Math.SQRT1_2,1.0,nap(104.2),nap(108)),niche(dm[0],-dm[1],Math.SQRT1_2,-Math.SQRT1_2,1.0,nap(104.2),nap(108)));
// Toren: spitsboogportaal in de westgevel (1,6 m, tot 5,2 m boven de stoep; foto recht van voren), hoog venster van 1,1 m in de
// middelste geleding op de drie vrije zijden, en in de klokkenverdieping twee galmgaten van 0,55 m per zijde.
const tw=TU-T0;
cuts.push(niche(tw,0,-1,0,1.6,nap(100.95),nap(105.9),.4));
for(const [cu,cv,nu,nv] of [[TU-T1,0,-1,0],[TU,T1,0,1],[TU,-T1,0,-1]])cuts.push(niche(cu,cv,nu,nv,1.1,nap(107),nap(110.4),.3));
for(const [cu,cv,nu,nv] of [[TU-T2,0,-1,0],[TU,T2,0,1],[TU,-T2,0,-1]])for(const s of [-.475,.475])cuts.push(niche(cu+(-nv)*s,cv+nu*s,nu,nv,.55,nap(112.8),nap(115.3),.3));
// Sacristie: venster in de oostgevel.
cuts.push(niche(13.41,0,1,0,1.0,nap(102.9),nap(104.4),.3));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(downFaces(solid,B));

// Maaiveldpunten 0,8..0,9 m buiten de muren: voor de toren, langs beide langsgevels tussen de steunberen, voor de schuine
// koorwanden en achter de sacristie.
const groundSamplePoints=[[-10.9,0],...[0,1,2,3].flatMap(k=>{const u=+(UW+(k+.5)*BAY).toFixed(2);return [[u,4.9],[u,-4.9]]}),[9.6,3.2],[9.6,-3.2],[14.2,0]];
await writeLandmark({slug,base:B,nodes:[['building:kapel',solid]],catalog:{name:'Mariakapel Beek',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0888100000003045'],
  description:'Neogotische kapel (L. Lemmens, 1861-1862) in Geverik: zaal met steunberen en driezijdige koorsluiting onder een leien dak, lage sacristie en westtoren met achtkante spits; oorsprong op de as van de zaal, X-as naar het koor (oostzuidoost), z boven NAP +100,69.',
  realWorld:{groundNapM:G,naveEavesNapM:109.2,naveRidgeNapM:114.16,roofPitchDeg:50.9,naveWidthM:8.05,lengthWithTowerM:23.54,towerWidthM:4.02,towerCorniceNapM:115.94,spireBaseNapM:117.54,spireTopNapM:123.59,sacristyRidgeNapM:106.24},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/8770','https://reliwiki.nl/index.php/Geverik,_Kapelstraat_14_-_Mariakapel','https://commons.wikimedia.org/wiki/Category:Mariakapel_(Geverik)','https://www.openstreetmap.org/way/278302929','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0888100000003045','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
