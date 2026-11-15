// Sint-Lambertuskerk, Nederweert (rijksmonument 30315).
// Laatgotische westtoren in Kempische trant (begonnen 1467; in 1900 verhoogd met een klokkenverdieping, vier
// hoektorentjes, een achtkante lantaarn met uurwerk en een achtkante naaldspits; in 1944 zwaar beschoten en
// 1946-1948 hersteld) voor een driebeukige pseudobasiliek uit 1840-1843: het steile zadeldak van het middenschip
// loopt door over het koor met een vijfzijdige sluiting (halve tienhoek), de zijbeuken hebben lessenaarsdaken die
// tegen de goot van het middenschip aansluiten en aan de westkant tegen de toren afgewolfd zijn. Dakruiter op de
// overgang van schip naar koor, dakkapellen op schip en zijbeuken, aan weerszijden van het koor een lagere aanbouw
// met schilddak (noord: sacristie in het hoofdpand; zuid: aanbouw uit 2003 met een ronde entree en een laag
// voorportaal, eigen BAG-pand), en de herbouwde doopkapel tegen de noordzijde van de toren.
// Bouwstelsel (u, v): u langs de nok van schip en koor van west (toren) naar oost (koor), 0,7 graden linksom van
// RD-oost (gemeten aan de zijbeukmuren in de BAG en de nok in het AHN), v naar het noorden; oorsprong op de nok
// halverwege het schip, z = 0 op NAP +33,1 m (AHN-maaiveld rondom 33,1 tot 33,3 m, aan de koorzijde 32,8 m).
// Maten uit BAG/3D BAG (contouren, dakvlakken), AHN dsm_05m/dtm_05m (nokken, goten, toren, spits, torentjes,
// dakruiter, dakkapellen) en foto's van het RCE en Commons (vensters, galmgaten, steunberen, borstwering).
import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='sint-lambertuskerk-nederweert',B=-.3;
const TH=0.7*Math.PI/180,EX=[Math.cos(TH),Math.sin(TH)];
const O=[180195.0,366369.35];
// z <= a u + b v + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// blinde nis met spitse top in een gevel: c op het geveloppervlak, n buitennormaal
const niche=([cu,cv],[nu,nv],w,z0,z1,depth=.35)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const r=w/2,t=[-nv,nu],p=[];for(const [a,z] of [[-r,z0],[r,z0],[r,z1-1.1*r],[-r,z1-1.1*r],[0,z1]])for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// profiel (d, z) loodrecht op een gevel, breedte w langs de gevel: steunberen en lisenen
const profile=([cu,cv],[nu,nv],w,pts)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const t=[-nv,nu],p=[];for(const a of [-w/2,w/2])for(const [d,z] of pts)p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// achthoek met platte zijden langs u en v, apothema a
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,k)=>{const ang=(22.5+45*k)*Math.PI/180,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(ang),cv+r*Math.sin(ang),z]});
const ring=(pts,z)=>pts.map(([u,v])=>[u,v,z]);

// ---------- Toren ----------
// Romp u -26,6..-16,4, v -5,07..5,2 (BAG en AHN) tot de kraaglijst op 37,9 m; borstwering 0,3 m uitgekraagd
// tot 39,7 m (vlak plateau in het AHN). Onderste geleding tot 4,8 m 0,3 m breder met een schuine waterlijst.
const TW=-26.6,TE=-16.4,TS=-5.07,TN=5.2,TC=[(TW+TE)/2,(TS+TN)/2];
const towerBody=prism(rect(TW,TS,TE,TN),B,37.95);
const plinth=union([prism(rect(TW-.3,TS-.3,TE+.3,TN+.3),B,4.8),hull([...ring(rect(TW-.3,TS-.3,TE+.3,TN+.3),4.75),...ring(rect(TW,TS,TE,TN),5.05)])]);
const parapet=union([hull([...ring(rect(TW,TS,TE,TN),37.6),...ring(rect(TW-.3,TS-.3,TE+.3,TN+.3),37.9)]),prism(rect(TW-.3,TS-.3,TE+.3,TN+.3),37.85,39.7)]);
// Diagonale steunberen op de westhoeken (BAG-contour), met een schuine afdekking tegen de torenhoek.
const swBut=[[-25.45,-5.07],[-26.95,-6.52],[-28.29,-5.16],[-26.78,-3.64]];
const nwBut=[[-26.78,3.95],[-28.27,5.6],[-26.83,6.98],[-25.45,5.2]];
const butCap=(pts,corner)=>union([prism(pts,B,4.8),hull([...ring(pts,4.75),[corner[0],corner[1],6.4]])]);
const towerButtresses=[butCap(swBut,[TW+.2,TS+.2]),butCap(nwBut,[TW+.2,TN-.2])];
// Achtkante lantaarn met uurwerk (apothema 4,3 m) tot 45,0 m en achtkante naaldspits tot 71,35 m (AHN-profiel:
// 6,2 m hoogte per meter inspringing; met haan en kruis circa 76 m volgens Reliwiki).
const SA=4.3,SP=45.0,TOP=71.35;
const lantern=hull([...oct(TC[0],TC[1],SA,39.0),...oct(TC[0],TC[1],SA,SP)]);
const spire=hull([...oct(TC[0],TC[1],SA,SP-.05),[TC[0],TC[1],TOP]]);
// Hoektorentjes: achtkant op de hoekpijlers met een kraag van 45 graden; drie kleine (apothema 0,8 m, schacht tot
// 42,3 m, spits tot 46,0 m) en een grotere op de zuidoosthoek (apothema 1,15 m, schacht tot 43,6 m, spits tot
// 49,3 m; AHN 49,1 m).
const turret=(su,sv,a,zs,zt)=>{const c=[su>0?TE-.35:TW+.35,sv>0?TN-.35:TS+.35],ci=[su>0?TE-a:TW+a,sv>0?TN-a:TS+a];
  const off=Math.hypot(c[0]-ci[0],c[1]-ci[1]),z0=37.0-1.2*off;
  return union([hull([...oct(ci[0],ci[1],a,z0),...oct(c[0],c[1],a,37.0)]),hull([...oct(c[0],c[1],a,36.95),...oct(c[0],c[1],a,zs)]),hull([...oct(c[0],c[1],a,zs-.05),[c[0],c[1],zt]])])};
const turrets=[turret(-1,-1,.8,42.3,46.0),turret(-1,1,.8,42.3,46.0),turret(1,1,.8,42.3,46.0),turret(1,-1,1.15,43.6,49.3)];
let tower=union([towerBody,plinth,parapet,...towerButtresses,lantern,spire,...turrets]);
// Toren: westportaal, per zijde drie spaarvelden in de eerste en tweede geleding en twee galmgaten in de
// klokkenverdieping (1900).
const tcuts=[niche([TW-.3,TC[1]],[-1,0],2.4,B,5.2,.6)];
const faces=[[[TW,TC[1]],[-1,0]],[[TC[0],TN],[0,1]],[[TE,TC[1]],[1,0]],[[TC[0],TS],[0,-1]]];
for(const [c,n] of faces){const t=[-n[1],n[0]];
  for(const a of [-2.9,0,2.9]){const p=[c[0]+a*t[0],c[1]+a*t[1]];tcuts.push(niche(p,n,1.9,7.0,16.6,.3),niche(p,n,1.9,18.6,26.6,.3))}
  for(const a of [-1.25,1.25]){const p=[c[0]+a*t[0],c[1]+a*t[1]];tcuts.push(niche(p,n,1.1,29.0,35.8,.45))}
}
tower=tower.subtract(union(tcuts));

// ---------- Schip, zijbeuken en koor ----------
// Middenschip: nok 21,6 m (NAP +54,7) op v 0, dakvlakken 1,45 (55 graden, 3D BAG en AHN) tot de goot op v ±5,6.
const RIDGE=21.6,NS=1.45;
const nave=roofed(rect(-17.0,-5.6,17.1,5.6),[[0,-NS,RIDGE],[0,NS,RIDGE]]);
// Zijbeuken: muren op v ±11,93, oostmuur u 17,0; lessenaarsdak 0,69 (35 graden) van 13,6 m tegen het schip tot de
// goot op 9,26 m; westeinde afgewolfd (0,93) tegen de toren, zuid vanaf u -20,6, noord vanaf u -20,3.
const AW=11.93,AS=.69,AC=17.49,AH=.93;
const southAisle=roofed(rect(-20.6,-AW,17.0,-4.6),[[0,AS,AC],[AH,0,9.26+AH*20.6]]);
const northAisle=roofed(rect(-20.3,4.6,17.0,AW),[[0,-AS,AC],[AH,0,9.26+AH*20.3]]);
// Koor: v ±5,45 met een vijfzijdige sluiting (halve tienhoek, apothema 5,45 m, middelpunt u 25,2; oostzijde
// u 30,65); goot 13,7 m, dakvlakken door het eind van de nok (u 26,5) met hellingen 1,45 tot 1,9 (3D BAG 57-62 graden).
const CW=5.45,UC=25.2,CE=13.7,RE=26.5,R10=CW/Math.cos(Math.PI/10);
const choirPoly=[[17.0,-CW],[UC+CW*(1-Math.sin(2*Math.PI/5))/Math.cos(2*Math.PI/5),-CW]];
for(const ang of [-54,-18,18,54]){const a=ang*Math.PI/180;choirPoly.push([UC+R10*Math.cos(a),R10*Math.sin(a)])}
choirPoly.push([choirPoly[1][0],CW],[17.0,CW]);
const choirPlanes=[[0,-NS,RIDGE],[0,NS,RIDGE]];
for(const ang of [-72,-36,0,36,72]){const a=ang*Math.PI/180,c=Math.cos(a),s=Math.sin(a),sl=(RIDGE-CE)/(CW-(RE-UC)*c);choirPlanes.push([-sl*c,-sl*s,CE+sl*CW+sl*c*UC])}
const choir=roofed(choirPoly,choirPlanes);
// Dakruiter op de overgang van schip naar koor: achtkante schacht (apothema 0,8 m) tot 25,2 m, spits tot 34,0 m
// (AHN 30,9 m op een pixel van 0,5 m; foto's).
const DR=[16.6,0];
const flecheShaft=hull([...oct(DR[0],DR[1],.8,18.5),...oct(DR[0],DR[1],.8,25.2)]);
const flecheSpire=hull([...oct(DR[0],DR[1],.8,25.15),[DR[0],DR[1],34.0]]);

// ---------- Aanbouwen ----------
// Sacristie ten noorden van het koor (u 17,0..26,3, v 5,45..11,93): schilddak met helling 1,0 (45 graden), nok
// 8,75 m op v 8,7 (3D BAG en AHN), afgewolfd aan de oostzijde.
const sacristy=roofed(rect(16.9,5.3,26.3,AW),[[0,-1,8.75+8.7],[0,1,8.75-8.7],[-1,0,5.5+26.3]]);
// Aanbouw ten zuiden van het koor (2003, BAG 0946100000212977): u 17,0..27,45, v -11,5..-5,3, nok 9,15 m op
// v -8,35, helling 1,1 (48 graden), schild aan de oostzijde; ronde entree (straal 1,7 m) met plat dak op 5,5 m en
// een laag voorportaal met plat dak op 3,1 m.
const southAnnex=roofed(rect(16.9,-11.5,27.45,-5.3),[[0,1.1,9.15+1.1*8.35],[0,-1.1,9.15-1.1*8.35],[-1.1,0,5.7+1.1*27.45]]);
const rotunda=prism(Array.from({length:24},(_,k)=>[27.32+1.7*Math.cos(k*Math.PI/12),-11.29+1.7*Math.sin(k*Math.PI/12)]),B,5.5);
const porch=prism([[27.3,-10.2],[28.65,-10.32],[30.97,-7.99],[30.6,-7.6],[30.0,-7.18],[29.45,-6.85],[28.85,-6.63],[28.2,-6.47],[27.3,-6.4]],B,3.1);
// Doopkapel tegen de noordzijde van de toren (1944 verwoest en herbouwd): u -26,8..-20,3, v 5,2..11,9 met een
// afgeschuinde noordwesthoek; nok 9,0 m op v 8,1, helling 1,1, westschild 1,2 (3D BAG en AHN).
const baptistery=roofed([[-26.8,4.6],[-20.2,4.6],[-20.2,11.9],[-24.58,11.43],[-25.52,10.9],[-26.77,9.51]],[[0,-1.1,9.0+1.1*8.1],[0,1.1,9.0-1.1*8.1],[1.2,0,4.9+1.2*26.8]]);

// ---------- Steunberen, lisenen en dakkapellen ----------
const parts=[];
// Koor: steunberen op de hoeken van de sluiting, op de aansluiting met de zijmuren en halverwege de zijmuren.
const cpro=[[-.5,B],[1.0,B],[1.0,5.5],[.7,5.8],[.7,10.0],[-.5,11.2]];
for(const ang of [-54,-18,18,54]){const a=ang*Math.PI/180;parts.push(profile([UC+R10*Math.cos(a),R10*Math.sin(a)],[Math.cos(a),Math.sin(a)],.8,cpro))}
for(const s of [1,-1]){const a=s*81*Math.PI/180;parts.push(profile([choirPoly[1][0],s*CW],[Math.cos(a),Math.sin(a)],.8,cpro));parts.push(profile([21.6,s*CW],[0,s],.8,cpro))}
// Zijbeuken: acht traveeën van 4,85 m met lisenen tussen de vensters.
const bayU=Array.from({length:8},(_,k)=>-18.5+4.85*k);
const lpro=[[-.3,B],[.35,B],[.35,8.0],[-.3,8.65]];
for(let k=0;k<7;k++){const u=(bayU[k]+bayU[k+1])/2;parts.push(profile([u,AW],[0,1],.6,lpro),profile([u,-AW],[0,-1],.6,lpro))}
for(const s of [1,-1])parts.push(profile([16.7,s*AW],[0,s],.6,lpro),profile([s>0?-20.0:-20.3,s*AW],[0,s],.6,lpro));
// Dakkapellen met zadeldakje (AHN 0,25-0,5 m: verhogingen van 1 tot 1,5 m; foto's): op het schip bij u -5 en 5,4
// aan beide kanten en bij u 15 aan de zuidkant, op de zijbeuken bij u -9 en 4,5, op de oostzijde van het koordak.
const dormer=(u,s,vF,slope,zTop)=>{const zr=zTop-slope*vF,vi=vF-Math.max(2.2,2.4/slope),p=[];
  for(const du of [-.5,.5])for(const [v,z] of [[vF,zr-.6],[vF,zr+1.0],[vi,zr-.6],[vi,zr+1.0]])p.push([u+du,s*v,z]);
  p.push([u,s*vF,zr+1.55],[u,s*vi,zr+1.55]);return hull(p)};
for(const s of [1,-1])for(const u of [-5.0,5.4])parts.push(dormer(u,s,3.7,NS,RIDGE));
parts.push(dormer(15.0,-1,3.7,NS,RIDGE));
for(const s of [1,-1])for(const u of [-9.0,4.5])parts.push(dormer(u,s,10.3,AS,AC));
{const zr=CE+1.9*1.5,u0=UC+CW-1.5,p=[];for(const dv of [-.5,.5])for(const [u,z] of [[u0,zr-.6],[u0,zr+1.0],[u0-2.2,zr-.6],[u0-2.2,zr+1.0]])p.push([u,dv,z]);p.push([u0,0,zr+1.55],[u0-2.2,0,zr+1.55]);parts.push(hull(p))}

let body=union([nave,southAisle,northAisle,choir,flecheShaft,flecheSpire,sacristy,southAnnex,rotunda,porch,baptistery,...parts]);
const cuts=[];
// Zijbeuken: per travee een spitsboogvenster.
for(const u of bayU)cuts.push(niche([u,AW],[0,1],1.5,2.6,7.4),niche([u,-AW],[0,-1],1.5,2.6,7.4));
// Koor: twee hoge vensters per zijmuur boven de aanbouwen, vensters in de vier schuine zijden van de sluiting en een
// spaarveld met reliëf in de oostzijde.
for(const s of [1,-1])for(const u of [19.3,23.8])cuts.push(niche([u,s*CW],[0,s],1.3,6.6,12.4));
for(const ang of [-72,-36,36,72]){const a=ang*Math.PI/180;cuts.push(niche([UC+CW*Math.cos(a),CW*Math.sin(a)],[Math.cos(a),Math.sin(a)],1.2,6.2,12.2))}
cuts.push(niche([UC+CW,0],[1,0],1.4,8.4,12.0,.3));
// Aanbouwen: vensters en deuren.
cuts.push(niche([26.3,8.7],[1,0],1.2,B,2.6,.4));
for(const u of [19.5,23.0])cuts.push(niche([u,AW],[0,1],.8,1.5,3.6,.3));
for(const u of [19.0,22.0,25.0])cuts.push(niche([u,-11.5],[0,-1],.6,.8,3.8,.3));
cuts.push(niche([-24.0,11.65],[0,1],.9,1.4,3.6,.3),niche([-22.0,11.85],[0,1],.9,1.4,3.6,.3));
body=body.subtract(union(cuts));

let solid=union([tower,body]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Lambertuskerk Nederweert',origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.3,
  groundSamplePoints:[[-28.8,0],[-29.0,-6.5],[-23.0,-6.0],[-14,-12.7],[-2,-12.7],[10,-12.7],[-14,12.7],[-2,12.7],[10,12.7],[-23.0,12.6],[22,12.7],[31.6,0]],
  replacesBuildings:['NL.IMBAG.Pand.0946100000210421','NL.IMBAG.Pand.0946100000212977'],
  description:'Laatgotische westtoren (1467, verhoogd 1900) met achtkante lantaarn, naaldspits en vier hoektorentjes voor een driebeukige pseudobasiliek (1840-1843) met doorlopend zadeldak over schip en vijfzijdig koor, dakruiter, dakkapellen, sacristie, doopkapel en de zuidelijke aanbouw uit 2003; oorsprong op de nok van het schip op maaiveld, +X langs de nok naar het koor (oost).',
  realWorld:{groundNapM:33.1,naveRidgeNapM:54.7,naveEavesNapM:46.7,aisleEavesNapM:42.36,choirEavesNapM:46.8,towerParapetNapM:72.8,lanternTopNapM:78.1,spireTopNapM:104.45,cornerTurretTopNapM:79.1,southEastTurretTopNapM:82.4,flecheTopNapM:67.1,lengthM:59.3,widthM:23.9,towerHeightWithCrossM:76},
  sources:['https://nl.wikipedia.org/wiki/Sint-Lambertuskerk_(Nederweert)','https://www.reliwiki.nl/index.php/Nederweert,_Kerkstraat_58_-_Lambertus','https://monumentenregister.cultureelerfgoed.nl/monumenten/30315','https://www.openstreetmap.org/way/278414736','https://commons.wikimedia.org/wiki/Category:Sint-Lambertuskerk,_Nederweert','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0946100000210421','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0946100000212977','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
