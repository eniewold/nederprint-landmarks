import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Martinuskerk in Pannerden (gemeente Zevenaar), Kerkstraat 2: neogotische driebeukige basiliek van A. Tepe (1877-1878),
// gesloten in 2021. Eén BAG-pand (0196100000335585, bouwjaar 1878) voor de hele kerk. Het schip heeft een steil leien zadeldak
// (58 graden) met een goot achter de muurkroon, twee kleine dakkapellen per zijde en lichtbeuk met spitsboogvensters; de zijbeuken
// hebben lessenaarsdaken. Oostelijk sluit het schip met een vijfzijdige apsis met een eigen schild; in de hoeken tussen apsis en
// zijbeuken staan twee kapellen met steile tentdaken, aan de noordkant de sacristie met zadeldak, dakkapel en een veelhoekige
// uitbouw met tentdakje, en aan de zuidkant een portaal met rode deur. De westtoren is de beklampte romaanse toren (voor 1300);
// de naaldspits ging in 1944 verloren en werd een tentdak. Toren met hoeklisenen, spitsboogportaal, blinde lancetten,
// galmgaten, wijzerplaten en een boogfries; ernaast aan de noordkant een achtkant traptorentje met spits en aan de zuidkant
// een lage kapel met een dwars zadeldak en een schoorsteen op de zuidgevel (foto's Commons 2011-2020, archimon).
// Gebouwstelsel: u langs de nok naar de apsis (-5,0 graden in RD, evenwijdig aan de BAG-langsgevels en de AHN-nok), v 90 graden
// linksom (naar het noorden); (0, 0) op RD 199786 / 433561 midden in het schip. Hoogtes in NAP; het maaiveld ligt rondom op
// NAP +13,3 tot +13,7 (AHN dtm_05m); het model staat op +13,5.
const slug='sint-martinus-kerk-pannerden',G0=13.5,B=G0-.3,O=[199786,433561],deg=-5.0,rad=deg*Math.PI/180;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
// Dakvlak z = a u + b v + c; trim snijdt alles erboven weg.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top=45)=>trim(prism(poly,B,top),planes);
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
// Dakvlak dat met helling k oploopt vanaf een goot op hoogte e langs de rand p-q, naar de kant van het punt inside.
const edgePlane=(p,q,e,k,inside)=>{const d=unit([q[0]-p[0],q[1]-p[1]]);let n=[-d[1],d[0]];
  if((inside[0]-p[0])*n[0]+(inside[1]-p[1])*n[1]<0)n=[-n[0],-n[1]];return [k*n[0],k*n[1],e-k*(p[0]*n[0]+p[1]*n[1])]};
// Blinde nissen (zie generate-sint-martinus-kerk-herwen.mjs): het profiel (s, z) op het gevelvlak loopt aan de achterkant
// evenveel omlaag als de nis diep is, zodat het plafond onder 45 graden de muur in loopt. Spitsboog met een top van minstens 60 graden.
const pointed=(w,z0,z1)=>{const r=w/2,h=Math.min(r*1.4,z1-z0-.2);return [[-r,z0],[r,z0],[r,z1-h],[r*.6,z1-h*.3],[0,z1],[-r*.6,z1-h*.3],[-r,z1-h]]};
const disc=(r,zc)=>Array.from({length:12},(_,k)=>[r*Math.cos(k*Math.PI/6),zc+r*Math.sin(k*Math.PI/6)]);
const niche=([u,v],n,prof,depth=.35,front=.15)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
// Steunbeer op de muurlijn (u, v) met buitennormaal n: breedte w, uitsprong d, tot z1 aan de muur en z2 aan de voorkant.
const buttress=([u,v],n,w,d,z1,z2)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [e,z] of [[-.3,z1],[d,z2]])for(const zz of [B,z])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],zz]);return hull(p)};
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
const outN=(p,q,inside)=>{const [a,b]=edgePlane(p,q,0,1,inside);return [-a,-b]};

// ---------------- Schip met lichtbeuk ----------------
// BAG/AHN: schip van de toren (u = -13,96) tot de apsis (u = 13,03), muren op v = -4,42 en 4,06. Zadeldak (AHN-vlakfit over
// 22 m, rms 0,24 en 0,29 m): nok op v = -0,18 en NAP +30,55, helling 1,59 aan beide kanten. Het dakvlak komt op NAP +24,7 uit op
// 0,6 m binnen de muur; daar ligt een vlakke goot op de muurkroon (AHN 24,3-24,7 over v = ±3,5..4,0).
const RV=-.18,RZ=30.55,K=1.59,NV0=-4.42,NV1=4.06,NU0=-13.96,NU1=13.03,EW=24.6,IN=[0,RV];
const naveRoof=[[0,K,RZ-K*RV],[0,-K,RZ+K*RV]];
const nave=union([prism(rect(NU0,NV0,NU1,NV1),B,EW),roofed(rect(NU0,NV0,NU1,NV1),naveRoof)]);
// Dakkapellen: twee per zijde op u = -6,8 en 6,9 (luchtfoto; foto's 2011 en 2015), 1,2 m breed, laag op het dakvlak, met
// een zadeldakje tot NAP +26,9 (geschat).
const dormer=(u,side)=>{const [v0,v1]=side<0?[NV0+.6,-1.6]:[1.3,NV1-.6];return roofed(rect(u-.6,v0,u+.6,v1),[[1.8,0,26.9-1.8*u],[-1.8,0,26.9+1.8*u]])};
const dormers=union([dormer(-6.8,-1),dormer(6.9,-1),dormer(-6.8,1),dormer(6.9,1)]);
// Lichtbeukvensters: zeven per zijde tussen het zijbeukdak (NAP +22,0) en de goot.
const clerU=[-11.2,-8.0,-4.8,-1.6,1.6,4.8,8.0];
const naveCuts=clerU.flatMap(u=>[niche([u,NV0],S,pointed(1.0,22.25,24.25)),niche([u,NV1],N,pointed(1.0,22.25,24.25))]);

// ---------------- Vijfzijdige apsis ----------------
// BAG: apsis van u = 13,03 tot 17,0. Schild met helling 1,30 (AHN-vlakfit op het oostvlak, rms 0,27) vanaf een goot op NAP +24,75,
// voor alle vijf vlakken; de nok van het schip eindigt daardoor op u = 12,6.
const apse=[[13.03,-4.34],[15.5,-3.47],[17.0,-1.45],[17.0,1.15],[15.46,3.14],[12.93,3.99]];
const apsePoly=[[12.6,NV0],...apse,[12.6,NV1]];
const AIN=[13,RV],apsePlanes=apse.slice(0,-1).map((p,i)=>edgePlane(p,apse[i+1],24.75,1.3,AIN));
const apseSolid=union([prism(apsePoly,B,EW),roofed(apsePoly,[...naveRoof,...apsePlanes])]);
const apseButt=union(apse.slice(1,-1).map(p=>buttress(p,[p[0]-14,p[1]-RV],.9,.8,G0+8.6,G0+7.4)));
const apseCuts=apse.slice(0,-1).map((p,i)=>niche(mid(p,apse[i+1]),outN(p,apse[i+1],AIN),pointed(1.3,G0+2.6,G0+9.6)));

// ---------------- Zijbeuken ----------------
// Lessenaarsdaken (AHN-vlakfit, rms 0,31 en 0,10): NAP +22,0 tegen de lichtbeuk, helling 0,58, goot op NAP +20,0. Noord van
// u = -12,1 tot 9,0 met de gevel op v = 7,6; zuid van u = -11,35 tot 9,23 met de gevel op v = -7,97 (BAG).
const AK=.58,AZ=22.0;
const aisleN=roofed(rect(-12.1,NV1-.3,9.1,7.6),[[0,-AK,AZ+AK*NV1]]);
const aisleS=roofed(rect(-11.35,-7.97,9.3,NV0+.3),[[0,AK,AZ-AK*NV0]]);
// Zes traveeën van 3,4 m met spitsboogvensters en steunberen ertussen (foto's 2011, 2015).
const bayU=[-9.6,-6.2,-2.8,.6,4.0,7.4],buttU=[-7.9,-4.5,-1.1,2.3,5.7];
const aisleButt=union([...buttU.map(u=>buttress([u,7.6],N,.9,.7,G0+5.2,G0+4.2)),...buttU.filter(u=>u<5).map(u=>buttress([u,-7.97],S,.9,.7,G0+5.2,G0+4.2)),
  buttress([-12.1,7.6],[-1,1],.9,.7,G0+5.2,G0+4.2)]);
const aisleCuts=[];
for(const u of bayU){aisleCuts.push(niche([u,7.6],N,pointed(1.4,G0+1.8,G0+5.6)));if(u<7)aisleCuts.push(niche([u,-7.97],S,pointed(1.4,G0+1.8,G0+5.6)))}
aisleCuts.push(niche([-12.1,5.9],W,pointed(1.0,G0+1.8,G0+5.2)));

// ---------------- Kapellen in de hoeken bij de apsis ----------------
// BAG: u = 9,2 tot 13,03 met een afgeschuinde buitenhoek; muren tot de zijbeukgoot (NAP +20,0) en een steil tentdak tot
// NAP +23,4 (AHN-top 23,1-23,5; foto's 2011 en 2015).
const seBay=[[9.2,NV0],[9.2,-7.97],[11.84,-7.97],[13.03,-6.81],[13.03,NV0]];
const neBay=[[9.0,NV1],[12.93,NV1],[12.94,6.43],[12.04,7.3],[9.0,7.3]];
const bayRoof=(poly,apex)=>union([prism(poly,B,20.0),hull([...at(poly,20.0),[...apex,23.4]])]);
const bays=union([bayRoof(seBay,[11.2,-6.15]),bayRoof(neBay,[11.0,5.7])]);
const bayButt=union([buttress([11.84,-7.97],[.5,-1],.9,.7,G0+5.2,G0+4.2),buttress([13.03,-6.81],[1,-.5],.9,.7,G0+5.2,G0+4.2)]);
const bayCuts=[niche([10.5,-7.97],S,pointed(1.3,G0+1.8,G0+5.4)),niche([13.03,-5.6],E,pointed(1.1,G0+1.8,G0+5.4))];

// ---------------- Sacristie aan de noordkant ----------------
// BAG: u = 9,02 tot 13,95, v = 7,3 tot 12,26. Zadeldak met topgevels (AHN-vlakfit, rms 0,08 en 0,26): nok op v = 9,8 en NAP +22,0,
// helling 1,55, goten op NAP +18,2. Op het noordvlak een dakkapel tot NAP +20,3 (AHN +1,3 m boven het dakvlak; foto 2011).
// Oostelijk een veelhoekige uitbouw (BAG tot u = 15,91) met muren tot NAP +17,0 en een tentdakje tot NAP +19,9 (AHN 19,8).
const SV0=7.3,SV1=12.26,SR=9.78,SZ=22.0,SK=1.55;
const sacristy=roofed(rect(9.02,SV0,13.95,SV1),[[0,SK,SZ-SK*SR],[0,-SK,SZ+SK*SR]]);
const sDormer=roofed(rect(11.4,SR+.3,12.6,SV1-.25),[[1.8,0,20.3-1.8*12],[-1.8,0,20.3+1.8*12]]);
const sBayPoly=[[13.6,8.57],[15.25,8.56],[15.9,9.22],[15.91,10.3],[15.23,10.95],[13.6,10.97]];
const sBay=union([prism(sBayPoly,B,17.0),hull([...at(sBayPoly,17.0),[14.6,9.77,19.9]])]);
const sacrCuts=[niche([10.3,SV1],N,pointed(1.0,G0+1.4,G0+3.9)),niche([13.0,SV1],N,pointed(1.0,G0+1.4,G0+3.9)),
  niche([15.9,9.76],E,pointed(.9,G0+1.2,G0+3.0)),niche([9.02,SR+1.2],W,pointed(1.0,G0+1.4,G0+3.9))];

// ---------------- Zuidportaal ----------------
// BAG: u = 5,54 tot 9,26, v tot -10,15. Leien lessenaarsdak met schilden opzij (foto's 2011, 2015): NAP +17,9 tegen de zijbeuk,
// goot op NAP +15,5 (AHN 15,0-17,5).
const porch=roofed(rect(5.54,-10.15,9.26,-7.8),[[0,1.1,17.9+1.1*7.97],[2.0,0,15.5-2.0*5.54],[-2.0,0,15.5+2.0*9.26]]);
const porchCuts=[niche([7.4,-10.15],S,pointed(1.4,G0+.45,G0+2.7),.4)];

// ---------------- Westkapel aan de zuidkant van de toren ----------------
// BAG: u = -16,62 tot -11,35, v = -8,71 tot de toren. Dwars zadeldak met de nok langs v op u = -13,99 en NAP +21,3, helling 1,4
// (AHN-vlakfit westvlak 2,1 aan de rand, 1,4 binnenin), goten op NAP +17,6; op de zuidgevel een schoorsteen tot NAP +22,8
// (foto 2015; 0,9 m in het vierkant, grover dan in het echt). Westgevel met deur en venster (foto 2015).
const CU=-13.99,CZ=21.3,CK=1.4;
const chapel=roofed(rect(-16.62,-8.71,-11.2,-2.9),[[CK,0,CZ-CK*CU],[-CK,0,CZ+CK*CU]]);
const chimney=prism(rect(CU-.45,-8.71,CU+.45,-7.81),B,22.8);
const chapelCuts=[niche([-16.62,-5.6],W,pointed(1.3,G0+.45,G0+2.7),.4),niche([-16.62,-7.6],W,pointed(.9,G0+1.6,G0+3.5)),
  niche([CU,-8.71],S,pointed(1.0,G0+1.6,G0+3.6))];

// ---------------- Toren ----------------
// BAG: u = -19,6 tot -13,96, v = -3,15 tot 2,49 (5,64 m in het vierkant); hart (-16,78, -0,33). Muren tot NAP +32,8 met een
// kraag tot de goot op NAP +33,1 (AHN 33,1-33,5 op de rand), tentdak van 44 graden tot NAP +36,0 (AHN-vlakfit helling 0,87-0,91;
// de top van 36,6 is het kruis). Geledingen (foto 2015, westgevel): spitsboogportaal met venster, twee blinde lancetten met een
// spitsboogvenster, twee blinde bogen, galmgat, wijzerplaat en boogfries; hoeklisenen van 0,9 m.
const TC=[-16.78,-.33],TH=2.82,TTOP=33.1,TAPEX=36.0;
const tRect=(h)=>rect(TC[0]-h,TC[1]-h,TC[0]+h,TC[1]+h);
const core=prism(tRect(TH),B,TTOP-.3);
const cornice=hull([...at(tRect(TH),TTOP-.3),...at(tRect(TH+.3),TTOP)]);
const tentRoof=hull([...at(tRect(TH+.3),TTOP-.01),[TC[0],TC[1],TAPEX]]);
const faces=[[W,[TC[0]-TH,TC[1]]],[E,[TC[0]+TH,TC[1]]],[S,[TC[0],TC[1]-TH]],[N,[TC[0],TC[1]+TH]]];
const fp=([n,c],s)=>[c[0]+(-n[1])*s,c[1]+n[0]*s];
const tCuts=[];
for(const f of faces){const [n]=f;
  tCuts.push(niche(fp(f,0),n,pointed(1.6,G0+15.6,G0+18.0),.5),niche(fp(f,0),n,disc(.65,G0+18.75),.2));
  if(n!==E){for(const s of [-1.0,1.0])tCuts.push(niche(fp(f,s),n,pointed(1.0,G0+12.9,G0+15.2)));}
  if(n===W||n===N){for(const s of [-1.2,1.2])tCuts.push(niche(fp(f,s),n,pointed(.9,G0+7.8,G0+12.3)));}
}
tCuts.push(niche(fp(faces[0],0),W,pointed(2.4,G0+.45,G0+7.0),.45),niche(fp(faces[0],0),W,pointed(.9,G0+8.2,G0+12.3)),
  niche(fp(faces[2],0),S,pointed(1.0,G0+8.6,G0+12.3)));
const tower=union([core.subtract(union(tCuts)),cornice,tentRoof]);
// Achtkant traptorentje in de noordoosthoek van toren en schip (BAG-veelhoek rond (-13,0, 3,55)): romp tot NAP +27,0 en een
// achtzijdige spits tot NAP +30,5 (AHN-top 30,4; foto 2011).
const TT=[-13.0,3.55],tOct=circle(TT,1.05/Math.cos(Math.PI/8),8,Math.PI/8);
const turret=union([prism(tOct,B,27.0),hull([...at(tOct,27.0-.01),[TT[0],TT[1],30.5]])]);

const church=union([nave,dormers,apseSolid,apseButt,aisleN,aisleS,aisleButt,bays,bayButt,sacristy,sDormer,sBay,porch,chapel,chimney])
  .subtract(union([...naveCuts,...apseCuts,...aisleCuts,...bayCuts,...sacrCuts,...porchCuts,...chapelCuts]));
const solid=union([church,tower,turret]).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,9 m buiten de gevels (modelcoördinaten): voor de toren en de westkapel, langs beide langsgevels, voor
// het portaal, de apsis en de sacristie. Het AHN-maaiveld ligt daar op NAP +13,3 tot +13,7.
const gp=[[-20.4,-.3],[-17.4,-6.0],[-14.0,-9.5],[-16.8,3.3],[-6,8.4],[3,8.4],[-6,-8.8],[2,-8.8],[7.4,-10.9],[17.8,0],[13.8,-6.5],[11.5,13.0]];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Martinuskerk Pannerden',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0196100000335585'],
  description:'Sint-Martinuskerk in Pannerden (A. Tepe, 1877-1878): neogotische basiliek met steil leien zadeldak, dakkapellen en lichtbeukvensters, lessenaarsdaken op de zijbeuken met steunberen en spitsboogvensters als nissen, vijfzijdige apsis met schild, kapellen met tentdaken in de hoeken bij de apsis, sacristie met zadeldak, dakkapel en veelhoekige uitbouw, zuidportaal, westkapel met dwars zadeldak en schoorsteen, en de oude toren met portaal, blinde lancetten, galmgaten, wijzerplaten en tentdak naast een achtkant traptorentje; oorsprong midden in het schip, x-as langs de nok naar de apsis.',
  realWorld:{groundNapM:G0,groundNapRangeM:[13.3,13.7],naveRidgeNapM:RZ,naveEavesNapM:EW,naveRoofPitchDeg:58,aisleEavesNapM:20.0,apseEavesNapM:24.75,cornerChapelTopNapM:23.4,sacristyRidgeNapM:SZ,westChapelRidgeNapM:CZ,towerEavesNapM:TTOP,towerTopNapM:TAPEX,turretTopNapM:30.5,towerM:[5.64,5.64],naveWidthM:+(NV1-NV0).toFixed(2),widthM:15.57,lengthM:36.6,built:'1877-1878',architect:'A. Tepe',towerCore:'romaans, voor 1300; spits 1944 verloren'},
  sources:['https://www.openstreetmap.org/way/281400192','https://archimon.nl/gelderland/pannerdenmartinus.html','https://www.dbnl.org/tekst/sten009monu05_01/sten009monu05_01_0172.php','https://commons.wikimedia.org/wiki/Category:Sint-Martinuskerk_(Pannerden)','https://commons.wikimedia.org/wiki/File:Martinuskerk_Pannerden.JPG','https://commons.wikimedia.org/wiki/File:Pannerden,_de_Rooms_Katholieke_Sint_Martinuskerk_GM0196wikinr9_foto4_2015-08-20_10.37.jpg','https://commons.wikimedia.org/wiki/File:Pannerden,_kerk_foto4_2011-02-09_10.32.jpg','https://commons.wikimedia.org/wiki/File:Rijnwaarden,_Pannerden_kerk_01.JPG','https://commons.wikimedia.org/wiki/File:Rijnwaarden,_Pannerden_kerk_02.JPG','https://commons.wikimedia.org/wiki/File:Rijnwaarden,_Pannerden_kerk_03.JPG','https://commons.wikimedia.org/wiki/File:Pannerden,_de_Martinuskerk_GM0196-wiki9_in_dorpszicht_IMG_3567_2020-03-24_09.43.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0196100000335585','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
