import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Westerkerk in Aalten (Hogestraat 52-54), gemeentelijk monument: gebouwd in 1891 als Gereformeerde kerk (kerk B) naar ontwerp
// van A.H. van den Brand (Arnhem), sinds 2000 Euregio Christengemeente. Neoromaanse 'schuurkerk': zaal onder een zadeldak dat
// aan de achterkant in een schild eindigt, voorgevel met hoeklisenen en pinakels en een dakruiter op de top, later een portaal
// met eigen topgevel voor de ingang; achter de zaal een lager bouwdeel met schilddak, aan weerszijden en achter platte
// aanbouwen. Alles is één BAG-pand: 0197100000023182 (BAG-bouwjaar 1880).
// Stelsel: u langs de nok van de straatgevel naar achteren (RD 63,69°, uit beide langsmuren in de BAG en de nokken in AHN en
// 3D BAG), v naar het westnoordwesten, u = 0 / v = 0 op RD 236796,029 / 438273,893 (voor de straatgevel op de symmetrieas
// van de BAG-contour); z boven NAP +28,0, het maaiveld rond de kerk (AHN-DTM 27,9..28,1; 3D BAG-maaiveld 27,67).
// Het AHN legt de nokken 0,4 m westelijker dan het midden van de BAG-gevels; het model volgt de BAG en de symmetrie op foto's.
const slug='westerkerk-aalten',B=-.3,NAP=28.0,O=[236796.029,438273.893],axis=[.44322,.89642];
const nap=z=>z-NAP;
// Dakvlakken als z_NAP <= a u + b v + c.
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-(c-NAP)/n)}return s};
const zr=(planes,u,v)=>Math.min(...planes.map(([a,b,c])=>a*u+b*v+c))-NAP;

// Zaal (BAG u 0,26..22,75, v -6,27..6,27 inclusief de lisenen): muren op v = ±5,92, zadeldak 45° (AHN-vlakfit 44,7 en 46,5°,
// 3D BAG 44,4..45,1°) met de nok op NAP +43,15 (AHN 43,15..43,17, 3D BAG 43,11) en de goten op NAP +37,2 (3D BAG 37,24..37,30).
// Achter eindigt de nok op u = 18,3 in een schild van 51,7° (3D BAG; AHN: de nok zakt tussen u 18,5 en 19,7).
const W=5.92,L=22.75,RIDGE=43.15;
const NAVE_PL=[[0,1,RIDGE],[0,-1,RIDGE],[-1.27,0,RIDGE+1.27*18.3]];
const nave=roofed(rect(.26,-W,L,W),NAVE_PL);
// Achterbouw (BAG u 22,75..29,57; AHN-goten op v ±4,7): muren op v = ±4,5, zadeldak 43° (AHN 0,93) met de nok op NAP +41,32
// (AHN 41,3, 3D BAG 41,43) en een schild van 47° naar achteren vanaf u = 25,9 (AHN: nok tot u 26,3, goot 9,5 m op u 29,6).
const R=4.5,RL=29.57,RRIDGE=41.32;
const REAR_PL=[[0,.93,RRIDGE],[0,-.93,RRIDGE],[-1.06,0,RRIDGE+1.06*25.9]];
const rear=roofed(rect(18,-R,RL,R),REAR_PL);
// Goten: overstek met een kraag van 45° eronder (de oostgoot ligt in het AHN als vlakke strook op NAP +37,1 tot v = -6,6).
const eave=([a0,a1],[b0,b1],planes,{d=.6,e0=0,e1=0,drop=1.0}={})=>{const L=Math.hypot(b0-a0,b1-a1),t=[(b0-a0)/L,(b1-a1)/L],n=[t[1],-t[0]],p=[];
  for(const [x0,y0] of [[a0-t[0]*e0,a1-t[1]*e0],[b0+t[0]*e1,b1+t[1]*e1]]){const x=x0-n[0]*.05,y=y0-n[1]*.05,zi=zr(planes,x,y),xo=x0+n[0]*d,yo=y0+n[1]*d,zo=zr(planes,xo,yo);
    p.push([x,y,zi-Math.max(drop,2.1*d+.25)],[x,y,zi],[xo,yo,zo],[xo,yo,zo-.15])}return hull(p)};
const eaves=[eave([.26,-W],[L,-W],NAVE_PL),eave([L,W],[.26,W],NAVE_PL),
  eave([L,-R],[RL,-R],REAR_PL,{d:.3}),eave([RL,-R],[RL,R],REAR_PL,{d:.3,e0:.3,e1:.3}),eave([RL,R],[L,R],REAR_PL,{d:.3})];

// Voorgevel: de topgevel staat 0,25 m boven de dakvlakken (witte afdekking op foto's), met op de hoeken lisenen van 1,15 m
// (BAG u -0,17..0,95, v ±5,6..6,77) tot NAP +38,8 met een pinakel tot NAP +39,5 (frontale RCE-foto, geschat).
const gable=roofed(rect(.26,-W,.8,W),[[0,1,RIDGE+.25],[0,-1,RIDGE+.25]]);
const pinnacle=(u0,v0,u1,v1,z0,z1,top)=>union([prism(rect(u0,v0,u1,v1),B,nap(z0)),hull([[u0,v0,nap(z0)-.01],[u1,v0,nap(z0)-.01],[u1,v1,nap(z0)-.01],[u0,v1,nap(z0)-.01],[(u0+u1)/2,(v0+v1)/2,nap(z1)]])]);
const lisenes=[pinnacle(-.17,5.6,.95,6.77,38.8,39.5),pinnacle(-.17,-6.77,.95,-5.6,38.8,39.5)];
// Dakruiter op de top van de voorgevel: vierkante bakstenen schacht van 1,8 m op een witte console die 0,4 m voor de gevel
// uitsteekt (45°), daarboven een kraag en een vierzijdige leien spits. Schachttop NAP +45,7 (AHN-DSM 45,58 op u = 1), spits tot
// NAP +48,3 (foto's, verhouding tot de nok geschat); de windvaan is te dun en weggelaten.
const TU0=-.15,TU1=1.65,TV=.9,TZ0=41.0,TZ1=45.7,TOP=48.3;
const ring=(u0,v0,u1,v1,z)=>rect(u0,v0,u1,v1).map(([u,v])=>[u,v,nap(z)]);
const turret=union([
  prism(rect(TU0,-TV,TU1,TV),nap(TZ0)-.01,nap(TZ1)),
  hull([...ring(TU0,-TV,TU1,TV,TZ0),...ring(.3,-TV,TU1,TV,TZ0-.48)]),
  hull([...ring(TU0,-TV,TU1,TV,TZ1-.16),...ring(TU0-.15,-TV-.15,TU1+.15,TV+.15,TZ1)]),
  hull([...ring(TU0-.15,-TV-.15,TU1+.15,TV+.15,TZ1-.01),[(TU0+TU1)/2,0,nap(TOP)]])]);

// Portaal (BAG u -3,75..0,25, v ±2,8): zadeldak 46° (AHN 45,3 en 46,3°) met de nok op NAP +36,6 en een topgevel met afdekking;
// op de top een pinakel van 0,9 m tot NAP +37,8 (foto's). Ervoor een bordes met treden tot de deur (foto's, 0,7 m hoog).
const PW=2.8,PU0=-3.75,PRIDGE=36.6,PORCH_PL=[[0,1.03,PRIDGE],[0,-1.03,PRIDGE]];
const porch=union([roofed(rect(PU0,-PW,.5,PW),PORCH_PL),roofed(rect(PU0,-PW,PU0+.45,PW),[[0,1.03,PRIDGE+.22],[0,-1.03,PRIDGE+.22]]),
  eave([PU0,-PW],[.26,-PW],PORCH_PL,{d:.25,drop:.6}),eave([.26,PW],[PU0,PW],PORCH_PL,{d:.25,drop:.6}),
  pinnacle(PU0,-.45,PU0+.9,.45,37.4,37.8),prism(rect(-5.0,-1.9,PU0+.1,1.9),B,nap(28.35)),prism(rect(-4.4,-1.6,PU0+.1,1.6),B,nap(28.7))]);

// Langsgevels: zes rondboogvensters per zijde met lisenen van 0,8 m breed en 0,35 m diep ertussen tot onder de goot (foto's van
// de oostgevel; de westgevel is niet gefotografeerd en gespiegeld, de BAG-contour is daar even breed).
const pil=[];for(const u of [4.65,8.15,11.65,15.15,18.65,22.35])for(const s of [1,-1])pil.push(prism(rect(u-.4,s>0?W-.1:-W-.35,u+.4,s>0?W+.35:-W+.1),B,nap(37.0)));
// Aanbouwen (BAG en 3D BAG): west plat op NAP +30,76 (u 22,75..29,57, v 4,4..9,1), oost plat op NAP +35,47 (u 22,46..29,51,
// v -6,67..-4,4), achter plat op NAP +31,67 (u 29,5..34,7, v -3,99..4,9); schoorsteen aan de oostkant tot NAP +40,3 (AHN 40,3).
const annexes=[prism(rect(22.7,4.4,RL,9.1),B,nap(30.76)),prism(rect(22.46,-6.67,29.51,-4.4),B,nap(35.47)),prism(rect(29.4,-3.99,34.7,4.9),B,nap(31.67)),
  prism(rect(22.8,-5.9,23.7,-5.0),B,nap(40.3))];

let solid=union([nave,rear,...eaves,gable,...lisenes,turret,porch,...pil,...annexes]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP, spitse top (rondbogen als spitse nis, want een
// ronde of vlakke nis zou een overhang geven).
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const dd of [-.5,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const cuts=[];
for(const u of [2.9,6.4,9.9,13.4,16.9,20.4])cuts.push(niche([u,W],[0,1],1.6,30.4,36.1),niche([u,-W],[0,-1],1.6,30.4,36.1));
// Voorgevel: twee hoge rondboogvensters naast het portaal en één in de top; portaal: deur in een rondboognis, venster erboven,
// twee smalle vensters ernaast en een zijdeur aan de oostkant; dakruiter: galmgat op elke zijde.
cuts.push(niche([.26,4.2],[-1,0],1.7,30.6,36.3),niche([.26,-4.2],[-1,0],1.7,30.6,36.3),niche([.26,0],[-1,0],1.5,37.2,40.0));
cuts.push(niche([PU0,0],[-1,0],1.9,28.7,32.3,.4),niche([PU0,0],[-1,0],1.1,33.0,35.2,.3),niche([PU0,1.85],[-1,0],.7,29.6,32.4,.3),niche([PU0,-1.85],[-1,0],.7,29.6,32.4,.3));
cuts.push(niche([-1.6,-PW],[0,-1],1.0,28.7,31.0,.3));
const TC=(TU0+TU1)/2;for(const [c,n] of [[[TU0,0],[-1,0]],[[TU1,0],[1,0]],[[TC,-TV],[0,-1]],[[TC,TV],[0,1]]])cuts.push(niche(c,n,.6,43.4,45.1,.2));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());

// Maaiveldpunten 0,8 m buiten de muren: langs beide langsgevels, naast het portaal en achter de aanbouwen (AHN-DTM 27,9..28,1).
// Het PDOK-terrein is hier vlak en de export verhoogt het maaiveld nauwelijks: met groundOffset -0,3 lag de voet maar 0,39 m
// (mediaan) onder het PDOK-maaiveld binnen de muren; met -0,5 is dat 0,59 m (min 0,50, max 0,67).
const groundSamplePoints=[[3,7.1],[9,7.1],[15,7.1],[21,7.1],[3,-7.1],[9,-7.1],[15,-7.1],[21,-7.1],[-.6,3.8],[-.6,-3.8],[35.5,0],[31,5.7]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Westerkerk Aalten',origin:O,xAxis:axis,groundOffsetMetres:-.5,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0197100000023182'],
  description:'Westerkerk in Aalten (1891, A.H. van den Brand): zaalkerk onder zadeldak met schild aan de achterkant, langsgevels met zes rondboogvensters tussen lisenen, voorgevel met hoeklisenen, pinakels, rondboogvensters en een dakruiter met vierzijdige spits op de top, portaal met topgevel en bordes; lager achterdeel met schilddak en platte aanbouwen; X van de straatgevel langs de nok naar achteren (noordnoordoost), Y naar het westnoordwesten, oorsprong op RD 236796,029, 438273,893, z = 0 op NAP +28,0.',
  realWorld:{groundNapM:NAP,ridgeNapM:RIDGE,eavesNapM:37.2,roofPitchDeg:45,rearRidgeNapM:RRIDGE,porchRidgeNapM:PRIDGE,turretShaftTopNapM:TZ1,turretPeakNapM:TOP,
    naveM:[22.5,11.84],rearM:[6.8,9.0],porchM:[4.0,5.6],built:1891,architect:'A.H. van den Brand',bagBouwjaar:1880,monument:'gemeentelijk monument'},
  sources:['https://www.reliwiki.nl/index.php/Aalten,_Hogestraat_52_-_Westerkerk','https://archimon.nl/gelderland/aalten.html',
    'https://commons.wikimedia.org/wiki/Category:Westerkerk_(Aalten)','https://www.openstreetmap.org/way/44124842',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0197100000023182','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
