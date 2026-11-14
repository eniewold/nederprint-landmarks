import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// St. Martinustsjerke, de hervormde kerk van Tzummarum (Waadhoeke), Tsjerkepaed 1: neogotische kruiskerk van H.R. Stoett
// (1876, BAG-bouwjaar 1900) aan een 16de-eeuwse westtoren van vier geledingen; de bovenste drie zijn geleed door spitsboognissen,
// de spits van 1876 verving een zadeldak (rijksmonument 8668: toren en kerkhof; Reliwiki). Schip onder een leien zadeldak met
// gootlijst, in het midden een nauwelijks uitspringend dwarsschip met steilere kap en topgevels (twee lancetvensters in een
// blinde spitsboog, blinde zijbogen, rozet en een blok op de top), oostelijk een lagere, iets smallere aanbouw (consistorie) met
// eigen zadeldak en vensters in twee lagen. Zuidingang met omlijsting en pinakels onder het tweede venster, noordgevel met
// steunberen; tegen de noordkant van de toren een schuurtje met zadeldak (eigen BAG-pand, ook vervangen).
// Gebouwstelsel: u langs de as naar het oosten (8,55 graden in RD: langsgevels van BAG-pand 0070100000318210 op 8,51 en 8,53,
// nok in de 3D BAG op 8,6 graden), v 90 graden linksom (naar het noorden), (u, v) = (0, 0) op RD 165459,78, 583398,24 in de
// kruising op de as van het schip, ook de oorsprong van het model. Hoogtes in NAP; het maaiveld loopt op van NAP +2,7 aan de
// voet van de toren tot +4,3 bij de zuidoosthoek (AHN dtm_05m, kerkhof op een terp); het model staat op NAP +2,75, de voet van
// de toren, en loopt aan de oostkant tot 1,5 m in het maaiveld door.
const slug='st-martinustsjerke-tzummarum',deg=8.55,rad=deg*Math.PI/180,O=[165459.78,583398.24],G0=2.75,B=G0-.3;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top=60)=>trim(prism(poly,B,top),planes);
// Plattegrond (BAG, symmetrisch gemaakt binnen 0,1 m): schip u -18,43..11,6, v ±6,88 (13,77 m); dwarsschip u ±5,55, v ±7,39
// (springt 0,5 m uit); oostaanbouw u 11,6..19,85, v ±6,38; toren u -26,04..-18,43, v -4,42..4,18 aan de voet.
const NW=6.88,NU0=-18.43,NU1=11.6,TW=7.39,TU=5.55,EW=6.38,EU=19.85;
// Kappen (AHN-dwarsprofielen per meter, 3D BAG LoD2.2): schip nok NAP +20,75 (AHN 20,7, 3D BAG 20,8), 1,06 per meter (46,7 graden;
// 3D BAG 46,8), goot op de muurlijn +13,46 (3D BAG 13,35-13,5); dwarsschip zelfde nok, 1,35 per meter (53,5 graden; AHN 1,35-1,40,
// 3D BAG 53,4-54), goot +13,26; oostaanbouw nok +17,05 (AHN 16,8-17,1, 3D BAG 17,2), 1,04 per meter, goot +10,41 (3D BAG 10,2-10,5).
const RN=20.75,KN=1.06,EVN=RN-KN*NW,KT=1.35,EVT=RN-KT*TU,RE=17.05,KE=1.04,EVE=RE-KE*EW;
const nave=roofed(rect(NU0,-NW,NU1,NW),[[0,KN,RN],[0,-KN,RN]]);
const transept=roofed(rect(-TU,-TW,TU,TW),[[KT,0,RN],[-KT,0,RN]]);
const east=roofed(rect(NU1-.1,-EW,EU,EW),[[0,KE,RE],[0,-KE,RE]]);
// Topgevels met een deklijst van 0,4-0,45 m boven het dakvlak (foto's): dwarsschip noord en zuid met een blok op de top
// (0,9 x 0,55, tot NAP +22,0), oostgevel van het schip boven de aanbouw met een blok op de top, westgevel van het schip naast de
// toren, oostgevel van de aanbouw met een schoorsteenblok op de top (AHN: 13-14 m vlak achter de gevel; foto 2010).
const parts=[nave,transept,east];
for(const s of [1,-1]){
  parts.push(roofed(rect(-TU-.15,s>0?NW-.05:-TW,TU+.15,s>0?TW:-NW+.05),[[KT,0,RN+.45],[-KT,0,RN+.45]]));
  parts.push(prism(rect(-.45,s>0?TW-.55:-TW,.45,s>0?TW:-TW+.55),B,22.0));
}
parts.push(roofed(rect(NU1-.45,-NW-.1,NU1+.05,NW+.1),[[0,KN,RN+.4],[0,-KN,RN+.4]]),prism(rect(NU1-.6,-.45,NU1+.3,.45),B,21.95));
parts.push(roofed(rect(NU0,-NW-.1,NU0+.45,NW+.1),[[0,KN,RN+.3],[0,-KN,RN+.3]]));
parts.push(roofed(rect(EU-.45,-EW-.1,EU,EW+.1),[[0,KE,RE+.35],[0,-KE,RE+.35]]),prism(rect(EU-.9,-.45,EU,.45),B,18.2));
// Gootlijsten: 0,3 m buiten de langsgevels van schip en aanbouw, bovenkant op de goot, onderkant een kraag van 45 graden.
const cornice=(u0,u1,v,z,out)=>{const d=out*Math.sign(v),p=[];for(const u of [u0,u1])p.push([u,v,z-.6],[u,v,z],[u,v+d,z],[u,v+d,z-.3]);return hull(p)};
for(const s of [1,-1]){
  parts.push(cornice(NU0+.45,-TU,s*NW,EVN,.3),cornice(TU,NU1-.45,s*NW,EVN,.3),cornice(NU1,EU-.45,s*EW,EVE,.3));
}
// Plint (foto's): 0,3 m vooruit rondom schip, dwarsschip en aanbouw tot NAP +5,6 met een afzaat van 45 graden.
const grow=(u0,v0,u1,v1,d)=>rect(u0-d,v0-d,u1+d,v1+d);
const plinth=(u0,v0,u1,v1)=>hull([...grow(u0,v0,u1,v1,.3).map(([u,v])=>[u,v,B]),...grow(u0,v0,u1,v1,.3).map(([u,v])=>[u,v,5.6]),...grow(u0,v0,u1,v1,0).map(([u,v])=>[u,v,5.9])]);
// Het schip begint 0,3 m oostelijker, zodat de plint niet voor de westgevel (achter de toren) uitsteekt.
parts.push(plinth(NU0+.3,-NW,NU1,NW),plinth(-TU,-TW,TU,TW),plinth(NU1,-EW,EU,EW));
// Steunberen op de noordgevel (foto RCE 1979): 0,9 m breed, 0,6 m vooruit, tot NAP +11,8 met een afzaat van 45 graden tegen de
// muur; aan de zuidkant lisenen van 0,9 m en 0,3 m vooruit op de hoeken van het schip.
const buttress=(u,v,depth,z)=>{const s=Math.sign(v),p=[];for(const du of [-.45,.45]){p.push([u+du,v,B],[u+du,v+s*depth,B],[u+du,v+s*depth,z],[u+du,v,z+depth])}return hull(p)};
for(const u of [NU0+.45,-13.5,-9.7,NU1-.45])parts.push(buttress(u,NW-.05,.65,11.8));
for(const u of [NU0+.45,NU1-.45])parts.push(buttress(u,-NW+.05,.35,EVN-.65));
// Zuidingang (foto's 2010, 2026 en RCE 1979) onder het tweede venster op u = -11,6: geel gepleisterde omlijsting van 2,4 m breed
// en 0,3 m vooruit tot NAP +5,7 met een spitse kroon tot +6,9; twee pinakelpijlers van 0,9 m naast het venster erboven, 0,45 m
// vooruit, tot NAP +10,5 met een piramide tot +11,6.
const PU=-11.6,SV=-NW;
parts.push(hull([[PU-1.2,SV+.05,B],[PU+1.2,SV+.05,B],[PU-1.2,SV-.3,B],[PU+1.2,SV-.3,B],[PU-1.2,SV+.05,5.7],[PU+1.2,SV+.05,5.7],[PU-1.2,SV-.3,5.7],[PU+1.2,SV-.3,5.7],[PU,SV+.05,6.9],[PU,SV-.3,6.9]]));
for(const du of [-1.35,1.35]){const u=PU+du;parts.push(prism(rect(u-.45,SV-.45,u+.45,SV+.05),B,10.5),hull([[u-.45,SV-.45,10.49],[u+.45,SV-.45,10.49],[u-.45,SV+.05,10.49],[u+.45,SV+.05,10.49],[u,SV-.2,11.6]]))}
// Toren (BAG-voet, AHN): plint tot NAP +4,6 op de BAG-voet, dan een licht tapse schacht van u -25,85..-18,43, v -4,15..3,95 tot
// u -25,8, v -3,95..3,75 op de kroonlijst (AHN: bovenkant +30,0-30,3 tussen v -3,9 en 3,7); kroonlijst 0,2 m vooruit met kraag.
const T0=[-26.04,-4.42,-18.43,4.18],TZ=30.2,TC=[(-25.8+NU0)/2,-.1];
const tower=union([
  hull([...rect(T0[0],T0[1],T0[2],T0[3]).map(([u,v])=>[u,v,B]),...rect(T0[0],T0[1],T0[2],T0[3]).map(([u,v])=>[u,v,4.4]),...rect(-25.85,-4.15,NU0,3.95).map(([u,v])=>[u,v,4.7])]),
  hull([...rect(-25.85,-4.15,NU0,3.95).map(([u,v])=>[u,v,4.6]),...rect(-25.8,-3.95,NU0,3.75).map(([u,v])=>[u,v,TZ-.5])]),
  hull([...rect(-25.8,-3.95,NU0,3.75).map(([u,v])=>[u,v,TZ-.7]),...rect(-26.0,-4.15,NU0+.01,3.95).map(([u,v])=>[u,v,TZ-.5]),...rect(-26.0,-4.15,NU0+.01,3.95).map(([u,v])=>[u,v,TZ])]),
]);
// Spits van 1876 (foto's, AHN): achtkante leien naald met broches op de hoeken, voet 3,5 x 3,65 m half op de kroonlijst, achtkant
// met apothema 3,0 op NAP +32,6, top op NAP +47,3 (DSM-piek 47,4 op 0,5 m; zonder bol, kruis en windwijzer).
const OCT=[];for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4,r=3.0/Math.cos(Math.PI/8);OCT.push([TC[0]+r*Math.cos(a),TC[1]+r*Math.sin(a),32.6])}
const spire=hull([...rect(TC[0]-3.55,TC[1]-3.7,TC[0]+3.55,TC[1]+3.7).map(([u,v])=>[u,v,TZ-.01]),...OCT,[TC[0],TC[1],47.3]]);
// Schuurtje tegen de noordkant van de toren (BAG-pand 0070100000326248, foto 2026): u -25,15..-19,1, v tot 7,38, goot NAP +5,3,
// nok +6,45 langs u (AHN 6,0-6,4); de zuidkant loopt door tot de toren.
const SV0=4.55,SV1=7.38,SM=(SV0+SV1)/2,SK=(6.45-5.3)/((SV1-SV0)/2);
const shed=roofed(rect(-25.15,3.9,-19.1,SV1),[[0,SK,6.45-SK*SM],[0,-SK,6.45+SK*SM]]);
let solid=union([...parts,tower,spire,shed]);
// Vensters en deuren als blinde nissen met een spitse top van 45 graden; n is de buitennormaal, de nis begint 0,1 m buiten de gevel.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  const l=Math.hypot(n[0],n[1]);return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]/l*.1,y+n[1]/l*.1,0])};
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0],cuts=[];
// Schip (foto's): spitsboogvensters van 1,5 m van NAP +6,0 tot 10,9, drie in het westdeel (u -15,45, -11,6, -7,75) en één in
// het oostdeel (u 8,55), aan beide kanten; boven de zuidingang begint het venster op +6,95.
for(const [u,z0] of [[-15.45,6.0],[PU,6.95],[-7.75,6.0],[8.55,6.0]]){cuts.push(niche(u,-NW,1.5,z0,10.9,S),niche(u,NW,1.5,6.0,10.9,N))}
cuts.push(niche(PU,SV-.3,1.4,G0+.75,G0+3.3,S,.6));
// Dwarsschipgevels (foto 2026): blinde spitsboog van 3,4 m (NAP +6,0 tot 15,4) met twee lancetvensters van 0,9 m (+6,4 tot 10,9)
// dieper erin, blinde zijbogen van 1,4 m (+6,2 tot 11,6) en de rozet als spitse nis van 2,0 m (+16,2 tot 18,6).
for(const [v,n] of [[TW,N],[-TW,S]]){
  cuts.push(niche(0,v,3.4,6.0,15.4,n,.3),niche(-.6,v,.9,6.4,10.9,n,.65),niche(.6,v,.9,6.4,10.9,n,.65));
  cuts.push(niche(-3.6,v,1.4,6.2,11.6,n,.3),niche(3.6,v,1.4,6.2,11.6,n,.3),niche(0,v,2.0,16.2,18.6,n,.3));
}
// Oostaanbouw (foto's 2026 en 1977): zuidkant een deur van 1,1 m (u 12,9) met een venster van 1,0 m erboven (+7,6 tot 9,2) en twee
// grote vensters van 1,7 m (u 15,4 en 18,2; +6,2 tot 9,0); noordkant gelijk aangenomen; oostgevel twee vensters van 1,4 m en een
// nis in de top (aangenomen, niet gefotografeerd).
for(const [v,n] of [[EW,N],[-EW,S]]){
  cuts.push(niche(12.9,v,1.1,4.05,6.8,n),niche(12.9,v,1.0,7.6,9.2,n),niche(15.4,v,1.7,6.2,9.0,n),niche(18.2,v,1.7,6.2,9.0,n));
}
cuts.push(niche(EU,-2.8,1.4,6.0,9.0,E),niche(EU,2.8,1.4,6.0,9.0,E),niche(EU,0,1.2,11.4,13.8,E));
// Toren (foto's): tweede geleding (NAP +9,2..16,0) twee spitsboognissen van 2,4 m (+9,8 tot 15,4), derde (+16,0..23,6) twee
// van 2,6 m (+16,6 tot 23,0), klokkenverdieping (+23,6..30,2) drie galmgaten van 0,9 m (+24,2 tot 26,8, 0,6 m diep) in blinde
// bogen van 1,5 m (+24,0 tot 28,8). Op de oostkant alleen de klokkenverdieping (daaronder het dak van het schip). In de westgevel
// een deur van 1,3 m en een venster van 1,3 m erboven.
const faces=[[TC[0],-4.05,S,1],[TC[0],3.85,N,1],[-25.82,TC[1],W,1],[NU0,TC[1],E,0]];
for(const [x,y,n,low] of faces){
  const at=(o)=>n[0]===0?[x+o,y]:[x,y+o];
  if(low){for(const o of [-1.75,1.75]){cuts.push(niche(...at(o),2.4,9.8,15.4,n,.35),niche(...at(o),2.6,16.6,23.0,n,.35))}}
  for(const o of [-2.1,0,2.1]){cuts.push(niche(...at(o),1.5,24.0,28.8,n,.3),niche(...at(o),.9,24.2,26.8,n,.6))}
}
cuts.push(niche(-26.04,TC[1],1.3,G0+.05,5.6,W,.5),niche(-25.85,TC[1],1.3,6.5,9.0,W,.4));
solid=solid.subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-1,3 m buiten de gevels (buiten steunberen en gootlijst): voor en naast de toren, langs het schuurtje, beide
// langsgevels, de dwarsschipgevels en rond de oostaanbouw. AHN-maaiveld op deze punten: NAP +2,7 (west van de toren) tot +4,3.
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'St. Martinustsjerke Tzummarum',origin:O,xAxis:axis,groundOffsetMetres:0,
  groundSamplePoints:[[-26.8,-2.5],[-26.8,2.5],[-22,-5.1],[-22,8.1],[-14,8.2],[-9,8.2],[8,8.2],[0,8.1],[0,-8.1],[-15,-7.6],[-9,-7.6],[8,-7.6],[15,7.1],[15,-7.1],[20.6,0]],
  replacesBuildings:['NL.IMBAG.Pand.0070100000318210','NL.IMBAG.Pand.0070100000326248'],
  description:'St. Martinustsjerke, hervormde kerk van Tzummarum (1876 door H.R. Stoett aan een 16de-eeuwse toren, rijksmonument 8668): neogotische kruiskerk met leien zadeldaken, dwarsschip met steilere kap en topgevels, lagere oostaanbouw, gootlijsten, steunberen en plint, zuidingang met pinakels, westtoren van vier geledingen met spitsboognissen en galmgaten onder een achtkante spits met broches (1876), schuurtje tegen de toren; X langs de as naar het oosten, Y naar het noorden, oorsprong op RD 165459,78, 583398,24 in de kruising op het maaiveld van de torenvoet (NAP +2,75).',
  realWorld:{groundNapM:G0,groundEastNapM:4.3,naveRidgeNapM:RN,naveEavesNapM:+EVN.toFixed(2),navePitchDeg:46.7,transeptPitchDeg:53.5,eastRidgeNapM:RE,eastEavesNapM:+EVE.toFixed(2),towerCorniceNapM:TZ,spireTopNapM:47.3,churchM:[+(EU-T0[0]).toFixed(2),2*TW],built:1876,bagBouwjaar:1900,rijksmonument:8668},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/8668','https://reliwiki.nl/index.php/Tzummarum,_Tsjerkepaed_1_-_St._Martinustsjerke','https://commons.wikimedia.org/w/index.php?search=Tzummarum+kerk','https://www.openstreetmap.org/way/302084838','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0070100000318210','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
