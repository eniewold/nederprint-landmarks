import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Onze Lieve Vrouw ten Hemelopnemingkerk in Renkum, Utrechtseweg 153: rooms-katholieke kruiskerk van Joseph Cuypers (1922-1923),
// gemeentelijk monument (2021). Eén BAG-pand (0274100000000197, bouwjaar 1923). Driebeukige basiliek zonder toren: schip met een
// steil leien zadeldak en lichtbeuk met drielichtvensters, lessenaarsdaken op de zijbeuken, een dwarsschip van twee traveeën met
// aan elke kant twee dwarse zadeldaken met topgevels (drielichtvenster, lancet in de top), een dakruiter op de kruising (vierkante
// voet, open achtkante lantaarn, achtkante spits), een smaller koor met driezijdige apsis onder een schild, een lager voorportaal
// met eigen topgevel, rondboogingang, twee lancetten en een beeldnis, een tienzijdige doopkapel met tentdak aan de zuidoosthoek,
// een portaal met lessenaarsdak aan de zuidwesthoek, een lage kapel met schilddak tussen het koor en het westelijke dwarsschip,
// en aan de oostkant de sacristievleugel met zadeldak, schild aan de noordkant, twee dakkapellen en een schoorsteen
// (foto's Reliwiki 2007-2010, Commons 2006).
// Gebouwstelsel: u langs de nok naar het koor (98,5 graden in RD, evenwijdig aan de BAG-langsgevels en de AHN-nok), v 90 graden
// linksom (naar het westen); (0, 0) op RD 178844,15 / 442860,02 op de as van het schip. Hoogtes in NAP; het maaiveld ligt rondom
// op NAP +14,9 tot +15,2 (AHN dtm_05m); het model staat op +15,0.
const slug='onze-lieve-vrouwe-ten-hemelopnemingkerk-renkum',G0=15.0,B=G0-.3,O=[178844.15,442860.02],deg=98.5,rad=deg*Math.PI/180;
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
// Blinde nissen (zie generate-sint-martinus-kerk-pannerden.mjs): het profiel (s, z) op het gevelvlak loopt aan de achterkant
// evenveel omlaag als de nis diep is, zodat het plafond onder 45 graden de muur in loopt.
const pointed=(w,z0,z1)=>{const r=w/2,h=Math.min(r*1.4,z1-z0-.2);return [[-r,z0],[r,z0],[r,z1-h],[r*.6,z1-h*.3],[0,z1],[-r*.6,z1-h*.3],[-r,z1-h]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=8;k++){const a=k*Math.PI/8;p.push([r*Math.cos(a),z1-r+r*Math.sin(a)])}return p};
const disc=(r,zc,n=12)=>Array.from({length:n},(_,k)=>[r*Math.cos(k*2*Math.PI/n),zc+r*Math.sin(k*2*Math.PI/n)]);
const niche=([u,v],n,prof,depth=.35,front=.15)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
// Steunbeer of lisene op de muurlijn (u, v) met buitennormaal n: breedte w, uitsprong d, tot z1 aan de muur en z2 aan de voorkant.
const buttress=([u,v],n,w,d,z1,z2)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const s of [-w/2,w/2])for(const [e,z] of [[-.3,z1],[d,z2]])for(const zz of [B,z])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],zz]);return hull(p)};
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
const outN=(p,q,inside)=>{const [a,b]=edgePlane(p,q,0,1,inside);return [-a,-b]};
const cuts=[];

// ---------------- Schip ----------------
// BAG/AHN: schip van de voorgevel (u = -16,45) tot het koor (u = 10,2), lichtbeukmuren op v = ±6,0. Zadeldak (AHN-vlakfit over
// 9,5 m, rms 0,04 m aan beide kanten): nok op NAP +30,29, helling 1,163 (49 graden); goot op NAP +23,3.
const NU0=-16.45,NU1=10.2,NV=6.0,RZ=30.29,K=1.163;
const nave=roofed(rect(NU0,-NV,NU1,NV),[[0,K,RZ],[0,-K,RZ]]);
// Lichtbeuk: drie traveeën van 4,0 m tussen voorgevel en dwarsschip, per travee een drielichtvenster; lisenen ertussen (foto's 2007, 2010).
const bayC=[-14.44,-10.43,-6.42],bayD=[-12.43,-8.42];
for(const s of [1,-1]){const n=[0,s],v=s*NV;
  for(const u of bayC)cuts.push(niche([u,v],n,pointed(.7,20.75,22.9)),niche([u-.9,v],n,pointed(.55,20.75,22.45)),niche([u+.9,v],n,pointed(.55,20.75,22.45)));}
const clerPil=union(bayD.flatMap(u=>[prism(rect(u-.35,NV-.1,u+.35,NV+.3),20.0,23.0),prism(rect(u-.35,-NV-.3,u+.35,-NV+.1),20.0,23.0)]));

// ---------------- Zijbeuken ----------------
// Lessenaarsdaken van NAP +20,4 tegen de lichtbeuk naar een goot op NAP +19,1 aan de buitenmuur op v = ±9,35 (BAG; AHN 19,2-19,9).
const AV=9.35,AK=.375,AZ=20.4;
const aisles=union([roofed(rect(NU0,NV-.1,-4.3,AV),[[0,-AK,AZ+AK*NV]]),roofed(rect(NU0,-AV,-4.3,-NV+.1),[[0,AK,AZ+AK*NV]])]);
const aisleButt=union(bayD.flatMap(u=>[buttress([u,AV],N,.8,.45,G0+3.6,G0+3.0),buttress([u,-AV],S,.8,.45,G0+3.6,G0+3.0)]));
for(const s of [1,-1]){const n=[0,s],v=s*AV;
  for(const u of bayC)cuts.push(niche([u-.55,v],n,pointed(.55,16.2,18.1)),niche([u+.55,v],n,pointed(.55,16.2,18.1)));
  cuts.push(niche([NU0,s*8.0],W,pointed(.7,16.3,18.1)));}

// ---------------- Dwarsschip ----------------
// BAG: u = -4,4 tot 8,35, gevels op v = ±12,6. Twee dwarse zadeldaken per kant (AHN-vlakfit, rms 0,03-0,13 m): nokken op
// u = -1,13 en 4,90, NAP +26,66, helling 1,10; kilgoot op u = 1,9 (AHN 23,3); goten op NAP +23,0. Topgevels met een drielicht-
// venster en een lancet in de top, lisenen op de hoeken en tussen de gevels (foto's 2007-2010).
const TU0=-4.4,TU1=8.35,TV=12.6,TZ=26.66,TK=1.1,R1=-1.13,R2=4.9;
const tBay=(u0,u1,r)=>roofed(rect(u0,-TV,u1,TV),[[TK,0,TZ-TK*r],[-TK,0,TZ+TK*r]]);
const transept=union([tBay(TU0,1.92,R1),tBay(1.86,TU1,R2)]);
const tButt=[];
for(const s of [1,-1]){const n=[0,s],v=s*TV;
  for(const r of [R1,R2])cuts.push(niche([r,v],n,pointed(1.1,19.3,23.1),.4),niche([r-1.05,v],n,pointed(.75,19.3,22.3)),niche([r+1.05,v],n,pointed(.75,19.3,22.3)),
    niche([r,v],n,pointed(.5,24.0,25.2)));
  for(const u of [TU0+.45,1.89,TU1-.45])tButt.push(buttress([u,v],n,.9,.3,22.7,22.4));
  // Zeskantig venster in de zuidmuur van het dwarsschip, naast de zijbeuk (foto's 2008 en 2010).
  cuts.push(niche([TU0,s*10.9],W,disc(.7,21.2,6),.3));}
// Portaaltje met lessenaarsdak in de hoek van oostbeuk en dwarsschip (BAG u = -5,3 tot -4,4) en tegen de westgevel van de
// noordelijke dwarsgevel (foto 2008; niet in de BAG).
const porchE=roofed(rect(-5.3,-11.75,-4.3,-9.2),[[.6,0,18.3+.6*4.4]]);
const porchW=roofed(rect(5.4,TV-.1,8.2,13.6),[[0,-.5,18.4+.5*TV]]);

// ---------------- Dakruiter ----------------
// Op de kruising (AHN-piek 35,5 m op u = 1,95, v = 0): vierkante voet van 2,0 m tot NAP +31,9 met een lijst, open achtkante
// lantaarn van 1,5 m (galmgaten als nissen) tot +33,4, achtkante spits tot +36,6 (foto's; de spitspunt valt tussen de AHN-punten).
const DC=[1.95,0],DH=1.0,DL=.75/Math.cos(Math.PI/8),DS=1.0;
const sq=(h)=>rect(DC[0]-h,DC[1]-h,DC[0]+h,DC[1]+h);
const oct=(r)=>circle(DC,r,8,Math.PI/8);
const turretBase=union([prism(sq(DH),27.0,31.7),hull([...at(sq(DH),31.7),...at(sq(DH+.15),31.9)])]);
let lantern=prism(oct(DL),31.85,33.4);
lantern=lantern.subtract(union([E,W,N,S].map(n=>niche([DC[0]+n[0]*.75,DC[1]+n[1]*.75],n,pointed(.4,32.2,33.15),.2,.1))));
const spire=union([hull([...at(oct(DL),33.35),...at(oct(DS),33.6)]),hull([...at(oct(DS),33.59),[DC[0],DC[1],36.6]])]);
const turret=union([turretBase,lantern,spire]);

// ---------------- Koor met driezijdige apsis ----------------
// BAG: koor van u = 10,2 tot de apsis op u = 17,2, muren op v = ±5,0. Zadeldak met nok op NAP +29,25 (AHN-maximum) en dezelfde
// helling als het schip; de apsis heeft een schild van helling 1,13 vanaf een goot op NAP +22,95 (AHN-vlakfit, rms 0,06 m).
const CV=5.0,CZ=29.25,AE=22.95,APK=1.13;
const apse=[[15.3,-CV],[17.2,-1.6],[17.2,1.6],[15.3,CV]];
const choirPoly=[[NU1-.2,-CV],...apse,[NU1-.2,CV]];
const choir=roofed(choirPoly,[[0,K,CZ],[0,-K,CZ],...apse.slice(0,-1).map((p,i)=>edgePlane(p,apse[i+1],AE,APK,[12,0]))]);
for(let i=0;i<3;i++)cuts.push(niche(mid(apse[i],apse[i+1]),outN(apse[i],apse[i+1],[12,0]),pointed(.9,19.0,22.2)));

// ---------------- Voorportaal ----------------
// BAG: u = -20,0 tot de voorgevel, 7,6 m breed. Zadeldak met dezelfde helling als het schip (AHN-vlakfit), nok op NAP +27,55,
// goten op +23,1. Voorgevel (foto's 2006, 2007): rondboogingang van 2,4 m, twee lancetten, een beeldnis in de top en twee kleine
// vensters naast de deur; hoeklisenen.
const FU=-20.0,FV=3.8,FZ=27.55;
const narthex=roofed(rect(FU,-FV,NU0+.15,FV),[[0,K,FZ],[0,-K,FZ]]);
const nButt=union([buttress([FU,FV-.45],W,.9,.35,22.6,22.2),buttress([FU,-FV+.45],W,.9,.35,22.6,22.2)]);
cuts.push(niche([FU,0],W,round(2.4,G0+.3,G0+4.0),.45),niche([FU,.6],W,pointed(.8,21.6,24.0)),niche([FU,-.6],W,pointed(.8,21.6,24.0)),
  niche([FU,0],W,pointed(1.0,24.3,26.0)),niche([FU,2.2],W,pointed(.55,16.4,17.8)),niche([FU,-2.2],W,pointed(.55,16.4,17.8)));

// ---------------- Portaal zuidwest en doopkapel zuidoost ----------------
// Zuidwest (BAG u = -18,86 tot de voorgevel, v = 3,7 tot 6,4): lessenaarsdak van NAP +19,3 naar +18,4 (AHN 18,8; foto 2006).
const porchSW=roofed(rect(-18.86,FV-.1,NU0+.15,6.4),[[.38,0,19.3+.38*-NU0]]);
cuts.push(niche([-18.86,4.5],W,pointed(.5,16.1,17.4)),niche([-18.86,5.7],W,pointed(.5,16.1,17.4)));
// Doopkapel: tienzijdig (BAG-hoekpunten op 2,1 m van (-17,4, -4,9), stappen van 36 graden), muren tot NAP +17,7, tentdak tot
// +19,7 (AHN-top; foto's 2007 en 2008).
const BC=[-17.4,-4.9],BR=2.1,bPhase=170*Math.PI/180,bPoly=circle(BC,BR,10,bPhase);
const baptistery=union([prism(bPoly,B,17.7),hull([...at(bPoly,17.69),[BC[0],BC[1],19.7]])]);
for(const k of [0,1,2]){const a=bPhase+(k+.5)*2*Math.PI/10,n=[Math.cos(a),Math.sin(a)],r=BR*Math.cos(Math.PI/10);
  cuts.push(niche([BC[0]+n[0]*r,BC[1]+n[1]*r],n,pointed(.5,15.9,17.1),.3));}

// ---------------- Kapel tussen koor en westelijk dwarsschip ----------------
// BAG-veelhoek van u = 8,35 tot 14,64; schilddak met helling 1,0 vanaf goten op NAP +19,2, tegen het dwarsschip tot +22,8
// (AHN 19,5-22,8).
const chap=[[8.3,NV-.1],[8.3,10.9],[10.84,10.9],[12.22,8.5],[13.64,8.57],[14.64,6.78],[13.6,CV-.1],[NU1-.2,CV-.1],[NU1-.2,NV-.1]];
const chapEdges=[[1,2],[2,3],[3,4],[4,5],[5,6]];
const chapel=roofed(chap,chapEdges.map(([i,j])=>edgePlane(chap[i],chap[j],19.2,1.0,[10.5,7.5])),22.8);
cuts.push(niche(mid(chap[2],chap[3]),outN(chap[2],chap[3],[10.5,7.5]),pointed(.6,16.0,18.2)),niche(mid(chap[4],chap[5]),outN(chap[4],chap[5],[10.5,7.5]),pointed(.6,16.0,18.2)));

// ---------------- Sacristievleugel ----------------
// BAG: u = 8,3 tot 18,4, v = -4,45 tot -12,5. Zadeldak (AHN-vlakfit, rms 0,06 en 0,27 m): nok op v = -8,85 en NAP +22,2, helling 1,0,
// goot op NAP +18,55; schild aan de noordkant met helling 1,3. Twee dakkapellen met schilddakjes op het oostvlak, een schoorsteen
// tussen sacristie en koor (AHN 24,4) en twee groepen van drie vensters in de oostgevel (foto's 2008 en 2010).
const SV=-8.85,SZ=22.2,SK=1.0;
const sacristy=roofed(rect(8.3,-12.5,18.4,-4.45),[[0,SK,SZ-SK*SV],[0,-SK,SZ+SK*SV],[-1.3,0,18.6+1.3*18.4]]);
const dormer=(u)=>roofed(rect(u-.65,-11.6,u+.65,-9.6),[[0,1.3,20.1+1.3*11.6],[1.3,0,20.1+1.3*(.65-u)],[-1.3,0,20.1+1.3*(.65+u)]]);
const dormers=union([dormer(12.1),dormer(15.0)]);
const chimney=prism(rect(12.45,-6.15,13.35,-5.25),B,24.5);
for(const c of [10.7,15.3])for(const d of [-.8,0,.8])cuts.push(niche([c+d,-12.5],S,round(.6,15.8,17.9)));
cuts.push(niche([18.4,-7.0],E,round(.7,15.8,17.9)),niche([18.4,-10.6],E,round(.7,15.8,17.9)));

const church=union([nave,clerPil,aisles,aisleButt,transept,...tButt,porchE,porchW,choir,narthex,nButt,porchSW,baptistery,chapel,sacristy,dormers,chimney])
  .subtract(union(cuts));
const solid=union([church,turret]).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,5-0,9 m buiten de gevels (modelcoördinaten): voor het portaal, de doopkapel en het zuidwestportaal, langs
// beide zijbeuken en dwarsgevels, achter de apsis en langs de sacristie (buiten de kelderingang op u = 9-12). Het AHN-maaiveld
// ligt daar op NAP +14,9 tot +15,4.
const gp=[[-20.8,0],[-20.4,-5.0],[-19.7,5.0],[-10,10.1],[-2,13.4],[3,14.2],[15.2,8.6],[18.0,0],[19.2,-8.5],[14.5,-13.3],[-2,-13.4],[-10,-10.1]];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Onze Lieve Vrouw ten Hemelopnemingkerk Renkum',origin:O,xAxis:axis,groundOffsetMetres:-.45,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0274100000000197'],
  description:'Onze Lieve Vrouw ten Hemelopnemingkerk in Renkum (Joseph Cuypers, 1922-1923): kruisbasiliek zonder toren met steil leien zadeldak en lichtbeuk met drielichtvensters, lessenaarsdaken op de zijbeuken met lisenen, een dwarsschip met aan elke kant twee dwarse zadeldaken en topgevels met drielichtvensters, een dakruiter met open lantaarn en achtkante spits op de kruising, koor met driezijdige apsis onder een schild, voorportaal met eigen topgevel, rondboogingang, lancetten en beeldnis, tienzijdige doopkapel met tentdak, zuidwestportaal, kapel met schilddak naast het koor en de sacristievleugel met schild, dakkapellen en schoorsteen; oorsprong op de as van het schip, x-as langs de nok naar het koor.',
  realWorld:{groundNapM:G0,groundNapRangeM:[14.9,15.4],naveRidgeNapM:RZ,naveEavesNapM:23.3,roofPitchDeg:49,aisleEavesNapM:19.1,transeptRidgeNapM:TZ,transeptEavesNapM:23.0,choirRidgeNapM:CZ,narthexRidgeNapM:FZ,baptisteryTopNapM:19.7,sacristyRidgeNapM:SZ,roofTurretTopNapM:36.6,naveWidthM:2*NV,transeptWidthM:2*TV,lengthM:37.2,built:'1922-1923',architect:'Joseph Cuypers'},
  sources:['https://nl.wikipedia.org/wiki/Onze_Lieve_Vrouw_Ten_Hemelopnemingkerk_(Renkum)','https://www.wikidata.org/wiki/Q2466559','https://www.openstreetmap.org/way/297612445','https://reliwiki.nl/index.php/Renkum,_Utrechtseweg_153_-_O.L._Vrouw_ten_Hemelopneming','https://commons.wikimedia.org/wiki/Category:Onze_Lieve_Vrouw_Ten_Hemelopnemingkerk_(Renkum)','https://commons.wikimedia.org/wiki/File:Renkumkerk.JPG','https://commons.wikimedia.org/wiki/File:Onze_Lieve_Vrouw_Ten_Hemelopnemingkerk_(Renkum).jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0274100000000197','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
