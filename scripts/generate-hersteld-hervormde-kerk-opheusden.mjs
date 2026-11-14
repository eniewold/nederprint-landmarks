import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Dorpskerk (Johanneskerk) in Opheusden, Hamsestraat 2a (gemeente Neder-Betuwe), sinds 2007 van de Hersteld Hervormde
// gemeente. Laatgotische kerk: driebeukig pseudo-basilicaal schip en dwarspand (1524), eenbeukig koor uit de 15e eeuw met
// driezijdige sluiting, sacristie in de hoek tussen koor en zuidarm (rijksmonument 23660). In 1940 gingen de toren en het
// westelijk deel van het schip verloren; bij de restauratie van 1949-1950 is het schip naar het westen verlengd en de toren
// herbouwd met een balustrade en een achtkante leien spits (rijksmonument 23659). BAG: kerk 1740100000005709, toren
// 1740100000005710 (beide bouwjaar 1616 in de BAG).
// Gebouwstelsel: u langs het schip van de westgevel naar het oosten, 11,0 graden linksom van RD-oost (de nokken van schip en
// koor in de 3D BAG en het AHN: 11,01 en 10,98 graden), v 90 graden linksom (noord). (u, v) = (0, 0) is het westeinde van de
// nok van het schip, RD 171494,85, 438394,53. De oorsprong van het model ligt in de kruising op (u, v) = (23,41, 0). Alle
// hoogtes in NAP; het maaiveld rond de kerk ligt op NAP +8,1 tot 8,2 (AHN dtm_05m), het model staat op +8,15.
const slug='hersteld-hervormde-kerk-opheusden',G0=8.15,B=G0-.3,U0=23.41,V0=0;
const C0=[171494.85,438394.53],rad=11.0*Math.PI/180,ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Prisma op een veelhoek (u, v), boven afgesneden door de dakvlakken z = a u + b v + c.
const roofed=(poly,planes,z0=B,z1=50)=>{let s=prism(poly,z0,z1);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak z = a u + b v + c door drie punten [u, v, z].
const plane3=(p,q,r)=>{const e=[0,1,2].map(i=>q[i]-p[i]),f=[0,1,2].map(i=>r[i]-p[i]),n=[e[1]*f[2]-e[2]*f[1],e[2]*f[0]-e[0]*f[2],e[0]*f[1]-e[1]*f[0]];
  const a=-n[0]/n[2],b=-n[1]/n[2];return [a,b,p[2]-a*p[0]-b*p[1]]};
const sq=(c,h)=>rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h),ring=(c,h,z)=>sq(c,h).map(([u,v])=>[u,v,z]);
const dirDeg=n=>Math.atan2(n[0],-n[1])*180/Math.PI,unit=n=>{const l=Math.hypot(n[0],n[1]);return [n[0]/l,n[1]/l]};
// Venster of deur als blinde nis met een spitse top van 45 graden: breedte langs de gevel, diepte naar binnen vanaf 0,1 m
// buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  const m=unit(n);return hull(p).rotate([0,0,dirDeg(m)]).translate([x+m[0]*.1,y+m[1]*.1,0])};
// Steunbeer: breedte w, diepte d buiten de gevel, met een afzaat van 45 graden naar buiten op de top (ztop tegen de gevel).
const buttress=(x,y,w,d,ztop,n)=>{const r=w/2,p=[];for(const a of [-r,r])p.push([a,.3,B],[a,.3,ztop],[a,-d,B],[a,-d,ztop-d]);
  return hull(p).rotate([0,0,dirDeg(unit(n))]).translate([x,y,0])};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0],cuts=[];

// ---------- schip ----------
// Eén zadeldak over middenschip en zijbeuken (pseudo-basiliek): nok op v = 0 en NAP +23,81 (3D BAG 23,70-23,81, AHN 23,6-23,8),
// vlakken 1,146 per meter (49 graden; 3D BAG 1,138 en 1,154). Het dak loopt door tot de nok van het dwarspand (u = 23,41).
// Zijbeuken van u = 5,1 (noord) en 9,95 (zuid, achter de toren) tot het dwarspand, gevels op v = 8,27 en -8,1 (BAG):
// goten op NAP +14,3 tot 14,5. Het verlengde westdeel van 1950 (u = 0 tot 5,1) is alleen het middenschip, v = -3,8 tot 3,85,
// met hoge muren tot de goot op NAP +19,4 en een topgevel naar het westen.
const NR=23.81,NK=1.146;
const nave=roofed([[0,-3.8],[9.95,-3.8],[9.95,-8.1],[U0,-8.1],[U0,8.27],[5.1,8.27],[5.1,3.85],[0,3.85]],[[0,NK,NR],[0,-NK,NR]]);
const parts=[nave];
// Steunberen (BAG-uitsprongen van 0,6-0,8 m breed en 0,95 m diep; hier 0,9 m breed): drie langs de noordbeuk, twee langs de
// zuidbeuk, schuine hoekberen op de noordwesthoek van de noordbeuk en op beide hoeken van de westgevel (3D BAG tot NAP +19,0).
for(const u of [8.7,12.46,16.08])parts.push(buttress(u,8.27,.9,.95,14.3,N));
for(const u of [13.31,16.95])parts.push(buttress(u,-8.1,.9,1.0,14.3,S));
parts.push(buttress(5.1,8.27,.9,1.0,14.1,[-1,1]),buttress(0,3.85,.9,1.1,19.0,[-1,1]),buttress(0,-3.8,.9,1.1,19.0,[-1,-1]));
// Noordbeuk: vier spitsboogvensters tussen de steunberen (foto's zuidbeuk, de noordkant aangenomen gelijk).
for(const u of [6.75,10.6,14.2,17.8])cuts.push(niche(u,8.27,1.6,G0+1.9,13.6,N));
// Zuidbeuk: twee vensters en de ingang met een blind traceringsveld erboven tussen de steunberen (RCE-foto's 1950-1965).
for(const u of [11.5,18.75])cuts.push(niche(u,-8.1,1.6,G0+1.9,13.6,S));
cuts.push(niche(15.13,-8.1,1.5,G0+.05,G0+2.9,S),niche(15.13,-8.1,2.2,G0+3.3,13.6,S,.35));
// Westgevel van 1950: deur, hoog venster en een venster in de top (aangenomen); hoog venster in de noordmuur van het westdeel.
cuts.push(niche(0,0,1.6,G0+.05,G0+3.0,W),niche(0,0,2.2,G0+4.0,18.6,W),niche(0,0,1.0,19.9,22.0,W,.35),niche(2.55,3.85,1.4,G0+4.0,18.4,N));

// ---------- dwarspand ----------
// Het dwarspand staat 2,8 graden scheef op het schip: de nok loopt van (23,82, -8,37) naar (22,98, 8,62) (3D BAG). Eigen
// stelsel (t dwars, s langs de nok) met de nok op t = 0. Breedte 7,5 m (BAG: zuidarm u = 20,18-27,68, noordarm 19,15-26,65),
// van s = -11,2 tot 11,5. Zadeldak met de nok op NAP +23,72 en goten op NAP +18,7 (AHN 18,7-19,0; 53 graden), schilden van
// 60 graden aan beide koppen (3D BAG 1,758 en 1,749 per meter; de nok eindigt op s = -8,33 en 8,63).
const T=m=>m.rotate([0,0,2.83]).translate([U0,0,0]);
const TW=3.75,TS0=-11.2,TS1=11.5,TE=18.7,TR=23.72,TK=(TR-TE)/TW,TH=1.75;
parts.push(T(roofed(rect(-TW,TS0,TW,TS1),[[TK,0,TR],[-TK,0,TR],[0,TH,TE-TH*TS0],[0,-TH,TE+TH*TS1]])));
// Schuine hoekberen op de noordkop (BAG), steunberen op de hoeken van de zuidkop (foto's 1950 en 2025).
parts.push(T(union([buttress(-TW,TS1,.9,1.0,17.8,[-1,1]),buttress(TW,TS1,.9,1.0,17.8,[1,1]),buttress(-TW+.45,TS0,.9,.9,16.8,S),buttress(TW-.45,TS0,.9,.9,16.8,S)])));
// Groot traceringsvenster in beide koppen (foto zuidarm 2025; noordarm aangenomen gelijk).
cuts.push(T(union([niche(0,TS0,2.8,G0+3.0,17.8,S),niche(0,TS1,2.8,G0+3.0,17.8,N)])));

// ---------- koor ----------
// Eenbeukig koor van 9,2 m breed (v = -4,6 tot 4,6) met een driezijdige sluiting tot u = 39,08 (BAG). Zadeldak met de nok op
// NAP +20,45 (3D BAG 20,40-20,50, AHN 20,4) en goten op NAP +15,0 (50 graden); de sluiting onder drie schilden van 62 tot 66
// graden die samenkomen in het eind van de nok op u = 36,6 (3D BAG 36,75-37,05; vlakken 58-66 graden).
const CR=20.45,CE=15.0,CW=4.6,CK=(CR-CE)/CW,A0=36.3,A1=39.08,AH=1.5,R=[36.6,0,CR];
const choir=roofed([[U0,-CW],[A0,-CW],[A1,-AH],[A1,AH],[A0,CW],[U0,CW]],[[0,CK,CR],[0,-CK,CR],
  plane3([A0,-CW,CE],[A1,-AH,CE],R),plane3([A1,-AH,CE],[A1,AH,CE],R),plane3([A1,AH,CE],[A0,CW,CE],R)]);
parts.push(choir);
// Steunberen op de hoeken van de sluiting (schuin, op de deellijn) en één tegen de noordmuur (BAG).
const nSE=unit([.744,-.668]),nNE=[nSE[0],-nSE[1]];
parts.push(buttress(A0,-CW,.9,.9,14.3,[nSE[0],nSE[1]-1]),buttress(A0,CW,.9,.9,14.3,[nNE[0],nNE[1]+1]),
  buttress(A1,-AH,.9,.9,14.3,[nSE[0]+1,nSE[1]]),buttress(A1,AH,.9,.9,14.3,[nNE[0]+1,nNE[1]]),buttress(33.75,CW,.9,.8,14.3,N));
// Spitsboogvensters in de drie zijden van de sluiting en in de zuid- en noordmuur oostelijk van sacristie en aanbouw.
cuts.push(niche((A0+A1)/2,-(CW+AH)/2,1.5,G0+1.8,14.2,nSE),niche((A0+A1)/2,(CW+AH)/2,1.5,G0+1.8,14.2,nNE),niche(A1,0,1.3,G0+1.8,14.2,E),
  niche(35.05,-CW,1.3,G0+1.8,14.2,S),niche(35.2,CW,1.2,G0+1.8,14.2,N));

// ---------- sacristie en noordelijke aanbouw ----------
// Sacristie in de hoek tussen koor en zuidarm (u = 27,2 tot 33,8, v = -9,67 tot -4,4): schilddak met een korte nok op
// NAP +17,55 (3D BAG 17,54-17,56) en goten op NAP +14,1 (vlakken 1,10-1,25 per meter).
parts.push(prism(rect(27.2,-9.67,33.8,-4.4),B,14.11),hull([...rect(27.2,-9.67,33.8,-4.4).map(([u,v])=>[u,v,14.1]),[30.4,-6.85,17.55],[31.1,-6.85,17.55]]));
// Rondboognis en venster in de zuidgevel, deur en venster in de oostgevel (foto 2025).
cuts.push(niche(29.4,-9.67,1.2,G0+.05,G0+2.7,S,.35),niche(31.9,-9.67,1.0,G0+1.2,G0+3.6,S,.35),niche(33.8,-6.4,1.0,G0+.05,G0+2.6,E,.35),niche(33.8,-8.4,.9,G0+1.2,G0+3.4,E,.35));
// Lage aanbouw tegen de noordkant van het koor (u = 26,6 tot 32,3, v = 4,4 tot 10,0): tentdak met de top op NAP +14,9 en
// goten op NAP +11,4 (3D BAG 11,2-11,9, vlakken 1,17-1,41 per meter).
parts.push(prism(rect(26.6,4.4,32.3,10.0),B,11.41),hull([...rect(26.6,4.4,32.3,10.0).map(([u,v])=>[u,v,11.4]),[29.4,7.1,14.9]]));
cuts.push(niche(29.6,10.0,1.0,G0+1.0,G0+2.8,N,.35),niche(32.3,7.2,1.0,G0+.05,G0+2.4,E,.35));

// ---------- toren (1950) ----------
// Vierkante bakstenen toren van 7,86 m (BAG u = 2,07-9,97 tot v = -10,95; noordgevel op v = -3,0 uit de AHN-omhullende) in
// de zuidwesthoek van het schip. Onderbouw tot een waterlijst op NAP +17,6-17,9 (foto's), daarboven 0,3 m terug tot een
// gemetselde fries (kraag van 45 graden van NAP +27,3 tot 27,55) en de balustrade tot NAP +29,9 (AHN-rand 29,8-29,9) met
// een omgang op NAP +28,5 (AHN) en hoekposten.
const TC=[6.02,-6.98],TL=3.93,TU=3.63,TB=17.6,TP=27.3,TO=3.88,TT=29.9,TG=28.5,TI=TO-1.0;
parts.push(prism(sq(TC,TL),B,TB),hull([...ring(TC,TL,TB),...ring(TC,TU,TB+.3)]),prism(sq(TC,TU),B,TP+.01),
  hull([...ring(TC,TU,TP),...ring(TC,TO,TP+.25)]),prism(sq(TC,TO),TP+.25,TG+.01),prism(sq(TC,TO),TG,TT).subtract(prism(sq(TC,TI),TG-.1,TT+.1)));
for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){const c=[TC[0]+a*(TO-.5),TC[1]+b*(TO-.5)];parts.push(prism(sq(c,.5),TT-.1,30.6),hull([...ring(c,.5,30.6),[c[0],c[1],31.2]]))}
// Achtkante leien spits met de vlakken naar de vier windstreken, van de omgang (apothema 2,35 m) tot NAP +44,5 (AHN: hoogste
// pixel 43,95; halve breedte 1,7 m op NAP +33, 0,9 m op +37, 0,3 m op +41).
const SA=2.35,ST=44.5,oct=z=>{const r=SA*(ST-z)/(ST-TG)/Math.cos(Math.PI/8);return Array.from({length:8},(_,k)=>[TC[0]+r*Math.cos(Math.PI/8+k*Math.PI/4),TC[1]+r*Math.sin(Math.PI/8+k*Math.PI/4),z])};
parts.push(hull([...oct(TG),[TC[0],TC[1],ST]]));
// Vier wijzerplaatkapellen met een puntdakje op de voet van de spits (foto's 1950-2025), voorkant tegen de balustrade.
for(const [du,dv] of [[1,0],[-1,0],[0,1],[0,-1]]){const p=[];for(const d of [.3,TI])for(const [a,z] of [[-.85,TG],[.85,TG],[.85,31.6],[0,32.45],[-.85,31.6]])p.push([TC[0]+du*d-dv*a,TC[1]+dv*d+du*a,z]);parts.push(hull(p))}
// Ingang in de zuidgevel en twee spitsboogvormige galmgaten per zijde (foto's 2010-2026).
cuts.push(niche(TC[0],TC[1]-TL,1.8,G0+.05,G0+3.0,S));
for(const d of [-1.2,1.2])for(const [x,y,n] of [[TC[0]+d,TC[1]-TU,S],[TC[0]+d,TC[1]+TU,N],[TC[0]-TU,TC[1]+d,W],[TC[0]+TU,TC[1]+d,E]])cuts.push(niche(x,y,1.5,23.7,26.8,n,.4));

const solid=union(parts).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7 m buiten de gevels (modelcoördinaten): voor de westgevel, langs de noord- en zuidbeuk, rond de toren,
// voor de koppen van het dwarspand, langs koor en sacristie en voor de sluiting.
const gp=[[-.7,1.5],[-.7,-1.5],[10.6,8.97],[17.8,8.97],[1.4,-7],[6,-11.65],[11.5,-8.8],[24.2,-11.95],[22.6,12.25],[30.6,-10.37],[39.8,0],[35.2,5.3],[29.6,10.7]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Hersteld Hervormde Kerk Opheusden',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1740100000005709','NL.IMBAG.Pand.1740100000005710'],
  description:'Dorpskerk (Johanneskerk) van de Hersteld Hervormde gemeente aan de Hamsestraat in Opheusden: laatgotisch pseudo-basilicaal schip (1524, in 1950 naar het westen verlengd) onder één zadeldak met steunberen, scheef dwarspand met schilden, koor met driezijdige sluiting, sacristie en noordelijke aanbouw met schild- en tentdak, herbouwde toren (1950) met fries, balustrade, hoekposten, achtkante leien spits en vier wijzerplaatkapellen; vensters, deuren en galmgaten als nissen; X langs het schip naar het oosten, Y naar het noorden, oorsprong in de kruising op het maaiveld (NAP +8,15).',
  realWorld:{groundNapM:G0,naveRidgeNapM:NR,naveEavesNapM:14.35,naveRoofPitchDeg:48.9,westEavesNapM:19.4,transeptRidgeNapM:TR,transeptEavesNapM:TE,transeptSkewDeg:2.83,choirRidgeNapM:CR,choirEavesNapM:CE,sacristyRidgeNapM:17.55,annexPeakNapM:14.9,towerSideM:7.86,towerParapetNapM:TT,towerWalkNapM:TG,spirePeakNapM:ST,lengthM:39.1,widthM:22.7,built:[1524,'15e eeuw (koor)'],rebuilt:1950},
  sources:['https://nl.wikipedia.org/wiki/Dorpskerk_(Opheusden)','https://reliwiki.nl/index.php/Opheusden,_Hamsestraat_2a_-_Dorpskerk','https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Opheusden','https://monumentenregister.cultureelerfgoed.nl/monumenten/23660','https://monumentenregister.cultureelerfgoed.nl/monumenten/23659','https://www.wikidata.org/wiki/Q2328790','https://www.openstreetmap.org/way/297901812','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1740100000005709','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1740100000005710','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
