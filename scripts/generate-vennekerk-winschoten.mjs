import {union,hull,prism,rect,writeLandmark,scale,circle} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Vennekerk Winschoten (Venne 152, gemeente Oldambt): voormalige gereformeerde kerk uit 1901 (J. van Lenning), in 1924
// uitgebreid door Tjeerd Kuipers met een hoog dwarsschip; sinds 2016 buiten gebruik als kerk. Eén BAG-pand met de
// bijgebouwen 'Irene'. Opbouw (BAG-contour, AHN-DSM, 3D BAG, foto's):
// - schip van 1901 (12 m breed) met zadeldak, voorgevel aan de Venne met een middenrisaliet waarin de toren staat: risaliet
//   met hoekpilasters en pinakels, klokverdieping, smallere klokkenverdieping met galmgaten, frontonnetjes op elke zijde,
//   ingesnoerde vierkante voet en achtkante naaldspits met windvaan; hoekpilasters met pinakels aan de gevelhoeken;
// - dwarsschip van 1924 (11,8 x 32,2 m, nok NAP +18,6) met topgevels en vijf hoge rondboogvensters naar het zuiden; het oost-
//   en westdakvlak lopen als sleepdak door over lage zijbeuken;
// - achter het dwarsschip het westelijke deel van het schip met dezelfde kap, twee schoorstenen en platte aanbouwen.
// Stelsel: u langs de nok van het schip naar de voorgevel (bearing 63,6°, BAG-gevels 26,4° vanaf oost gedraaid, nokken in
// het AHN evenwijdig), v haaks naar het noordnoordwesten; uitgangspunt RD 265110 / 574428. Het model wordt aan het eind
// verschoven naar de kruising van beide nokken (u 6,05, v -1,9). z boven NAP +2,6 (AHN-DTM rondom 2,5..2,7).
const slug='vennekerk-winschoten',B=-.3,G=2.6,ANG=26.4*Math.PI/180,ca=Math.cos(ANG),sa=Math.sin(ANG);
const U0=6.05,V0=-1.9,O=[+(265110+U0*ca-V0*sa).toFixed(2),+(574428+U0*sa+V0*ca).toFixed(2)],axis=[+ca.toFixed(6),+sa.toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const box=(u0,v0,u1,v1,z1,z0=B)=>prism(rect(u0,v0,u1,v1),z0,z1);
const sq=(c,hu,hv,z)=>rect(c[0]-hu,c[1]-hv,c[0]+hu,c[1]+hv).map(([x,y])=>[x,y,z]);

// Schip (BAG v -7,9 .. 4,08, voorgevel u 28,41; west tot de kopgevel op u -7,6 boven de platte aanbouw): nok NAP +15,9
// (AHN 15,8..15,9 over de hele lengte, 3D BAG 15,83..15,93) midden boven de gevels, helling 0,94 (43°; 3D BAG 43,4..43,8°,
// AHN 0,92..0,97). Geen overstek: de dakvlakken komen op de muur uit (goot NAP +10,3).
const VR=-1.9,K1=.94,R1=nap(15.9),naveN=[0,-K1,R1+K1*VR],naveS=[0,K1,R1-K1*VR];
const nave=roofed(rect(-7.6,-7.9,28.41,4.08),[naveN,naveS]);
// Topgevel van de voorgevel 0,6 m dik, 0,3 m boven het dakvlak.
const frontGable=roofed(rect(27.81,-7.9,28.41,4.08),[[0,-K1,R1+K1*VR+.3],[0,K1,R1-K1*VR+.3]]);
// Dwarsschip van 1924 (BAG u 0,17 .. 11,95, v -16,12 .. 12,28): nok NAP +18,6 op u 6,05 (AHN 18,5..18,6, 3D BAG 18,57),
// helling 1,07 (47°; 3D BAG 46,7..47,0°, AHN 1,07). De dakvlakken lopen als sleepdak door over de zijbeuken: oost u 11,95 ..
// 15,02 (v -11,9 .. 8,05; AHN volgt hetzelfde vlak tot de goot op NAP +9,0) en west u -3,75 .. 0,17 (v -12,41 .. 8,53).
const UR=6.05,KT=1.07,RT=nap(18.6),trW=[KT,0,RT-KT*UR],trE=[-KT,0,RT+KT*UR];
const transept=roofed(rect(.17,-16.12,11.95,12.28),[trW,trE]);
const trGables=[-16.12,11.68].map(v=>roofed(rect(.17,v,11.95,v+.6),[[KT,0,RT-KT*UR+.3],[-KT,0,RT+KT*UR+.3]]));
const aisleE=roofed(rect(11.9,-11.9,15.02,8.05),[trE]);
const aisleW=roofed(rect(-3.75,-12.41,.22,8.53),[trW]);
// Uitbouw van 1,3 m aan de zuidzijde van het schip (BAG u 15,02 .. 21,63, v -9,19), plat op NAP +9,9 (AHN 9,9).
const bay=box(15.02,-9.19,21.63,-7.85,nap(9.9));
// Platte aanbouwen achter het dwarsschip: stroken naast het westelijke schip op NAP +8,6 (AHN 8,6, 3D BAG 8,56), het blok
// tot u -15,57 op NAP +8,2 (AHN 8,2, 3D BAG 8,2) en de bijgebouwen 'Irene' (u -25,93 .. -3,74, v 8,27 .. 18,31) op
// NAP +10,45 (AHN 10,4, 3D BAG 10,45).
const flats=[box(-7.65,-12.41,-3.7,-7.85,nap(8.6)),box(-7.65,4.03,-3.7,8.53,nap(8.6)),box(-15.57,-12.41,-7.55,8.53,nap(8.2)),box(-25.93,8.27,-3.7,18.31,nap(10.45))];
// Schoorstenen bij de westgevel van het schip (AHN-pieken NAP +16,5 op u -7,5 v -5,0 en u -7,0 v 7,4; foto vanaf het zuiden).
const chimneys=[box(-7.9,-5.45,-7.0,-4.55,nap(16.5),nap(8)),box(-7.5,6.9,-6.5,7.9,nap(16.5),nap(8))];
// Lisenen langs de noordgevel van het schip (BAG-uitsprongen van 0,5 m op u 18,29, 21,52 en 24,8) en de zuidgevel (u 24,49),
// 0,8 m breed, tot onder de goot.
const pil=[18.29,21.52,24.8].map(u=>box(u-.4,4.0,u+.4,4.53,nap(9.8))).concat([box(24.09,-8.35,24.89,-7.8,nap(9.8))]);
// Gevelhoeken van de voorgevel: pilasters 1,2 m breed, 0,3 m voor de gevel tot 7,0 m, met pinakels (vierkant 0,9 m) tot 9,8 m
// (foto's van voren: schouders op 6,9 m, pinakels tot ~9,8 m boven het maaiveld).
const cornerP=[[-7.9,-6.7],[2.88,4.08]].flatMap(([v0,v1])=>{const c=[28.26,(v0+v1)/2];return [box(28.3,v0,28.71,v1,7.0),box(c[0]-.45,c[1]-.45,c[0]+.45,c[1]+.45,8.8,6.9),hull([...sq(c,.45,.45,8.75),[c[0],c[1],9.8]])]});

// Toren in het middenrisaliet (BAG u 28,41 .. 30,66, v -4,76 .. 0,95; foto van voren op ~37 px/m): risaliet tot 11,6 m met
// pilasters en pinakels (tot 13,9 m) op de voorhoeken, klokverdieping 4,7 m breed tot 15,9 m (NAP +18,5; AHN 18,3..18,4 op de
// hoeken), klokkenverdieping 2,9 x 3,0 m tot 20,7 m met kroonlijst (NAP +23,6; AHN-maxima 22,7..23,8), frontonnetjes,
// ingesnoerde vierkante voet en achtkante naaldspits tot NAP +31,9 (AHN 31,7), windvaan als naald tot 30,8 m.
const TC=[29.05,-1.9];
const risalit=box(27.6,-4.76,30.66,.95,11.6);
const tPil=[[-4.76,-3.86],[.05,.95]].flatMap(([v0,v1])=>{const c=[30.51,(v0+v1)/2];return [box(30.36,v0,30.96,v1,11.6),box(c[0]-.45,c[1]-.45,c[0]+.45,c[1]+.45,12.9,11.5),hull([...sq(c,.45,.45,12.85),[c[0],c[1],13.9]])]});
const clockStage=box(27.6,-4.25,30.5,.45,15.65,11);
const clockCornice=hull([...sq([29.05,-1.9],1.45,2.35,15.55),...sq([29.05,-1.9],1.65,2.55,15.75),...sq([29.05,-1.9],1.65,2.55,15.9)]);
const belfry=box(27.6,-3.4,30.5,-.4,20.65,15.8);
const belfryCornice=hull([...sq(TC,1.45,1.5,20.55),...sq(TC,1.7,1.75,20.8),...sq(TC,1.7,1.75,21.0)]);
const gablets=[[1,0],[-1,0],[0,1],[0,-1]].map(([du,dv])=>{const h=du?1.7:1.75,p=[];for(const d of [0,h])for(const s of [-.8,.8])p.push([TC[0]+du*d-dv*s,TC[1]+dv*d+du*s,20.95]);for(const d of [0,h])p.push([TC[0]+du*d,TC[1]+dv*d,21.95]);return hull(p)});
const oct=(r,z)=>circle(TC,r,8,0).map(([x,y])=>[x,y,z]);
const spireFoot=hull([...sq(TC,1.7,1.75,20.95),...oct(1.15,22.6)]);
const spire=hull([...oct(1.15,22.55),[TC[0],TC[1],nap(31.9)]]);
const finial=hull([...sq(TC,.1,.1,28.5),[TC[0],TC[1],30.8]]);

let solid=union([nave,frontGable,transept,...trGables,aisleE,aisleW,bay,...flats,...chimneys,...pil,...cornerP,risalit,...tPil,clockStage,clockCornice,belfry,belfryCornice,...gablets,spireFoot,spire,finial]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het maaiveld; rondboog (top onder 45°),
// plafond onder 45° de muur in, zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=[[-r,z0,0],[r,z0,0],[r,z1-r,1],[0,z1,1],[-r,z1-r,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const E=[1,0],Wd=[-1,0],N=[0,1],S=[0,-1],cuts=[];
// Voorgevel: deur (1,8 m, tot 3,9 m) en groot rondboogvenster (1,7 m, 5,2..10,1 m) in het risaliet, rondboogvensters
// (1,5 m, 2,0..5,6 m) links en rechts ervan.
cuts.push(opening([30.66,-1.9],E,1.8,0,3.9),opening([30.66,-1.9],E,1.7,5.2,10.1));
for(const v of [-5.8,2.0])cuts.push(opening([28.41,v],E,1.5,2.0,5.6));
// Klokverdieping: wijzerplaat voor en oculi opzij (als ronde nis van 1,2 m); galmgaten: één van 0,9 m voor en achter, twee
// van 0,6 m opzij (foto vanaf het zuiden).
cuts.push(opening([30.5,-1.9],E,1.2,13.6,14.8),opening([29.05,-4.25],S,1.2,13.6,14.8),opening([29.05,.45],N,1.2,13.6,14.8));
cuts.push(opening([30.5,-1.9],E,.9,16.9,19.9),opening([27.6,-1.9],Wd,.9,16.9,19.9));
for(const u of [28.45,29.65])cuts.push(opening([u,-3.4],S,.6,16.9,19.9),opening([u,-.4],N,.6,16.9,19.9));
// Rondboogvensters in de langsgevels van het schip (1,5 m, 2,4..6,4 m) tussen de lisenen; in de zuidelijke uitbouw tot 6,2 m.
for(const u of [16.6,19.9,23.15,26.6])cuts.push(opening([u,4.08],N,1.5,2.4,6.4));
for(const u of [22.9,26.6])cuts.push(opening([u,-7.9],S,1.5,2.4,6.4));
for(const u of [16.6,19.9])cuts.push(opening([u,-9.19],S,1.5,2.4,6.2));
// Vijf hoge rondboogvensters (0,75 m, vanaf 3,4 m, middelste het hoogst) in beide topgevels van het dwarsschip.
const tops=[9.9,10.7,11.1,10.7,9.9];
for(let k=-2;k<=2;k++){cuts.push(opening([UR+k*1.05,-16.12],S,.75,3.4,tops[k+2]),opening([UR+k*1.05,12.28],N,.75,3.4,tops[k+2]))}
solid=solid.subtract(union(cuts)).translate([-U0,-V0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());

// groundSamplePoints 0,5..1 m buiten de gevels (voor, langs beide langsgevels, de kopgevels van het dwarsschip en de
// aanbouwen); AHN-DTM daar 2,5..2,7.
const gsp=[[31.4,-1.9],[29.2,-8.7],[29.2,4.9],[20,5.0],[25,-9.1],[6,-16.9],[6,13.1],[13.5,-12.7],[-16.4,-2],[-15,19.1],[-26.7,13],[-8,-13.2]].map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Vennekerk Winschoten',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gsp,replacesBuildings:['NL.IMBAG.Pand.1895100000002559'],description:'Oorsprong op de kruising van de nokken van schip en dwarsschip, x langs het schip naar de voorgevel aan de Venne (ONO); neogotische kerk uit 1901 met torenrisaliet en naaldspits, dwarsschip van 1924 en platte bijgebouwen Irene.',realWorld:{groundNapM:G,naveRidgeNapM:15.9,transeptRidgeNapM:18.6,clockStageNapM:18.5,belfryNapM:23.6,towerPeakNapM:31.9,naveWidthM:12,transeptLengthM:28.4},sources:['https://reliwiki.nl/index.php/Winschoten,_Venne_152_-_Vennekerk','https://www.wikidata.org/wiki/Q115182683','https://commons.wikimedia.org/wiki/Category:Vennekerk_Irene_(Winschoten)','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1895100000002559','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
