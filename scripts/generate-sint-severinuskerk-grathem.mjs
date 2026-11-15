import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Severinuskerk Grathem (gemeente Leudal, rijksmonument 17203): laatromaanse mergelstenen westtoren (XIIIa), een
// pseudobasilicaal schip (XVa) met een smaller, driezijdig gesloten mergelstenen koor onder één doorlopend zadeldak, een
// zuidbeuk (1850, in 1900 tot de toren verlengd) en een dwarse uitbreiding naar het noorden van Joseph Franssen (1953):
// een nieuw schip met een lager koor met driezijdige sluiting, lessenaarsdaken als zijbeuken, steunberen op de
// lichtbeukwand, en ten oosten een sacristie met een schilddak. De toren (na de oorlogsschade in 1954 hersteld) heeft
// een laag, vierzijdig voetdak en een ingesnoerde achtzijdige naaldspits, en tegen de noordgevel een traptoren met
// een schilddakje.
// Twee gebouwstelsels: de oude kerk (toren, schip, koor, zuidbeuk) staat op -3,0 graden van oost (BAG-zuidgevel en
// steunberen), de uitbreiding van 1953 op -2,4 graden (BAG-west- en oostgevels, nokken in het AHN). Het modelstelsel is
// dat van de uitbreiding: u langs -2,4 graden, v 90 graden linksom, (0, 0) op RD 187976 / 355856. Het oude stelsel
// (s, t) heeft zijn oorsprong op RD 187976 / 355846,3 in de nok van het oude schip en wordt met old() geplaatst.
// z boven NAP +27,6 (AHN-DTM: +27,55..27,6 langs de zuidbeuk, +27,75 bij de toren en het oude koor, +28,0..28,35 aan
// de west-, noord- en oostkant).
const slug='sint-severinuskerk-grathem',B=-.5,G=27.6,O=[187976,355856],D=-2.4*Math.PI/180;
const axis=[+Math.cos(D).toFixed(5),+Math.sin(D).toFixed(5)];
const nap=z=>z-G;
const old=m=>m.rotate([0,0,-.6]).translate([.406,-9.691,0]);
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);
const oct=(c,ri,z)=>{const R=ri/Math.cos(Math.PI/8);return Array.from({length:8},(_,k)=>[c[0]+R*Math.cos(Math.PI/8+k*Math.PI/4),c[1]+R*Math.sin(Math.PI/8+k*Math.PI/4),z])};
// Dak over een veelhoek: per gekozen rand een vlak dat vanaf de goot E met helling K naar binnen oploopt.
const roofed=(poly,edges,zTop=40,z0=B)=>{let s=prism(poly,z0,zTop);const cx=poly.reduce((a,p)=>a+p[0],0)/poly.length,cy=poly.reduce((a,p)=>a+p[1],0)/poly.length;
  for(const [i,E,K] of edges){const p=poly[i],q=poly[(i+1)%poly.length],L=Math.hypot(q[0]-p[0],q[1]-p[1]);let nx=-(q[1]-p[1])/L,ny=(q[0]-p[0])/L;
    if(nx*(cx-p[0])+ny*(cy-p[1])<0){nx=-nx;ny=-ny}const a=K*nx,b=K*ny,c=E-K*(nx*p[0]+ny*p[1]),n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Steunbeer: voet [x0,y0,x1,y1] tot hoogte h, daarop een afzaat die onder 55 graden terug de muur in loopt; n wijst van de
// muur af (eenheidsvector langs een as).
const buttress=([x0,y0,x1,y1],h,n)=>{const d=Math.abs(n[0])?x1-x0:y1-y0,cap=d*1.43,pts=[...at(rect(x0,y0,x1,y1),B),...at(rect(x0,y0,x1,y1),h)];
  for(const [x,y] of rect(x0,y0,x1,y1)){const back=n[0]>0?x===x0:n[0]<0?x===x1:n[1]>0?y===y0:y===y1;if(back)pts.push([x,y,h+cap])}return hull(pts)};
// Schuine steunbeer op een hoek c, richting a (graden), breedte w, uitsprong d.
const diagButtress=(c,a,w,d,h)=>buttress([0,-w/2,d,w/2],h,[1,0]).translate([-.3,0,0]).rotate([0,0,a]).translate([c[0],c[1],0]);

// ---------- oude kerk (stelsel s, t) ----------
// Schip en koor onder één zadeldak (BAG: zuidwand t -4,2, noordwand t +4,4; AHN: nok op t 0,1 op NAP +42,2, helling
// 1,14 per m = 48,7 graden, 3D BAG 48,6..48,8), goten op NAP +37,3; driezijdige koorsluiting (BAG: hoeken s 13,6, oostzijde
// s 16,3 van t -1,7 tot 1,9) met schilden van dezelfde helling.
const OE=nap(37.3),OK=1.14;
const oldBody=[[-6.5,-4.2],[13.6,-4.2],[16.3,-1.7],[16.3,1.9],[14.0,4.4],[-6.5,4.4]];
const oldNave=roofed(oldBody,[0,1,2,3,4].map(i=>[i,OE,OK]));
// Zuidbeuk (BAG: muur t -8,12 van s -10,2 tot 11,04): lessenaarsdak van NAP +34,4 aan de muur tot +36,9 (AHN, 0,63 per m;
// 3D BAG 31,6 graden).
const aisleS=roofed(rect(-10.2,-8.12,11.04,-3.9),[[0,nap(34.4),.63]]);
// Steunberen van de zuidbeuk (BAG: 0,65 m breed, 0,65 m uit de muur), tot 5,2 m met een afzaat.
const sButs=[-9.85,-6.02,-1.62,2.76,7.17,10.72].map(s=>buttress([s-.33,-8.77,s+.33,-8.0],5.2,[0,-1]));
// Koorsteunberen op de drie hoeken van de sluiting (BAG), tot 7,2 m.
const cButs=[[[13.6,-4.2],-68],[[16.3,-1.7],-23],[[16.3,1.9],21]].map(([c,a])=>diagButtress(c,a,.6,.95,7.2));
// Dakkapel op het zuidschild (foto vanuit het zuidoosten, AHN +0,6 m op s 2): voorkant 1 m breed tot 1,4 m boven het dak.
const dormer=hull([[1.5,-3.4,nap(37.8)],[2.5,-3.4,nap(37.8)],[1.5,-3.4,nap(39.0)],[2.5,-3.4,nap(39.0)],[2.0,-3.4,nap(39.55)],[1.5,-1.3,nap(39.0)],[2.5,-1.3,nap(39.0)],[2.0,-1.3,nap(39.55)],[1.5,-1.3,nap(38.5)],[2.5,-1.3,nap(38.5)]]);

// Toren (BAG en AHN: s -14,6 .. -5,7, t -4,35 .. 4,9): muren tot NAP +45,6 met een kroonlijst (rondboogfries) van 0,3 m,
// een vierzijdig voetdak (AHN: goot +45,9, 1,5 per m = 56 graden; 3D BAG 59..61 graden) tot de voet van de achtzijdige
// naaldspits (2 m tot het hart van elke zijde) op NAP +49,9, en de spits tot NAP +61,6 (AHN-DSM 61,4 op 0,5 m).
const TB=[-14.6,-4.35,-5.7,4.9],TC=[(TB[0]+TB[2])/2,(TB[1]+TB[3])/2],TW=nap(45.6),TS=nap(49.9);
const shaft=prism(rect(...TB),B,TW-.05);
const towerCor=hull([...at(rect(...TB),TW-.45),...at(grow(TB,.3),TW-.15),...at(grow(TB,.3),TW)]);
const skirt=hull([...at(grow(TB,.3),TW-.05),...oct(TC,2.0,TS)]);
const spire=hull([...oct(TC,2.0,TS-.05),[TC[0],TC[1],nap(61.6)]]);
// Twee rondboogfriezen om de toren (foto vanuit het noordwesten: op 10,2 en 14,0 m), 0,25 m uit de muur.
const bands=[10.2,14.0].map(z=>hull([...at(rect(...TB),z-.3),...at(grow(TB,.25),z-.05),...at(grow(TB,.25),z+.15)]));
// Traptoren tegen de noordgevel (BAG: s -11,9 .. -9,2, tot t 5,85, westhoek afgeschuind): muren tot NAP +36,7 en een
// schilddakje tot +38,2 tegen de toren (AHN 37,8..38,2).
const stair=[[-11.9,4.6],[-9.2,4.6],[-9.2,5.85],[-10.85,5.85],[-11.9,4.9]];
const stairTower=roofed(stair,[[1,nap(36.7),1.5],[2,nap(36.7),1.5],[3,nap(36.7),1.5],[4,nap(36.7),1.5]],nap(38.2));

let oldPart=union([oldNave,aisleS,...sButs,...cButs,dormer,shaft,towerCor,skirt,spire,...bands,stairTower]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het model-nul; spitsboog met een top van
// 60 graden of rondboog (round), plafond onder 45 graden de muur in.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch=true}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=arch?[[-r,z0,0],[r,z0,0],[r,z1-r*1.2,1],[0,z1,1],[-r,z1-r*1.2,1]]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const roundWindow=(c,n,r,zc,depth=.3)=>{const t=[-n[1],n[0]],pts=[];for(let k=0;k<16;k++){const a=2*Math.PI*k/16;for(const [dd,rr] of [[-.1,r+.1],[depth,r-depth]])pts.push([c[0]+t[0]*rr*Math.cos(a)-n[0]*dd,c[1]+t[1]*rr*Math.cos(a)-n[1]*dd,zc+rr*Math.sin(a)])}return hull(pts)};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0],unit=(a)=>[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)];
const oldCuts=[];
// Zuidbeuk: spitsboogvensters van 1,2 m tussen de steunberen (1,8 tot 5,0 m).
for(const s of [-7.9,-3.8,.6,5.0,8.9])oldCuts.push(opening([s,-8.12],S,1.2,1.8,5.0));
// Koor: hoge spitsboogvensters van 1,5 m (2,6 tot 8,4 m) in de zuidwand, de drie zijden van de sluiting en de vrije
// noordwand.
oldCuts.push(opening([12.3,-4.2],S,1.5,2.6,8.4));
for(const [p,q] of [[[13.6,-4.2],[16.3,-1.7]],[[16.3,-1.7],[16.3,1.9]],[[16.3,1.9],[14.0,4.4]]]){const m=[(p[0]+q[0])/2,(p[1]+q[1])/2],dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy);oldCuts.push(opening(m,[dy/L,-dx/L],1.5,2.6,8.4))}
oldCuts.push(opening([12.6,4.4],N,1.3,4.4,8.4));
// Toren: per zijde twee rondboogvormige galmgaten van 0,9 m (15,2 tot 17,4 m); westportaal met spitsboog van 2,0 m tot
// 4,4 m (0,6 m diep) en daarboven een spitsboogvenster van 1,0 m (6,6 tot 9,0 m).
for(const d of [-.8,.8]){oldCuts.push(opening([TB[0],TC[1]+d],W,.9,15.2,17.4),opening([TB[2],TC[1]+d],E,.9,15.2,17.4),opening([TC[0]+d,TB[3]],N,.9,15.2,17.4),opening([TC[0]+d,TB[1]],S,.9,15.2,17.4))}
oldCuts.push(opening([TB[0],TC[1]],W,2.0,0,4.4,{depth:.6}),opening([TB[0],TC[1]],W,1.0,6.6,9.0));
oldPart=old(oldPart.subtract(union(oldCuts)));

// ---------- uitbreiding van 1953 (modelstelsel u, v) ----------
// Schip (AHN: lichtbeukwanden u -6,2 en 8,3; nok op u 1,05 op NAP +42,25, helling 0,725 per m = 36 graden, 3D BAG 36,1
// en 36,2; goten op +37,0), naar het zuiden doorgetrokken tot de nok van het oude schip; noordelijke topgevel op v 13,3.
const NE=nap(37.0),NK=.725;
const nave=roofed(rect(-6.2,-9.6,8.3,13.3),[[1,NE,NK],[3,NE,NK]]);
const gable=roofed(rect(-6.2,12.9,8.3,13.45),[[1,NE+.3,NK],[3,NE+.3,NK]],40,NE-1);
// Op de topgevel een stenen opzet (AHN: 1,5 bij 1 m tot NAP +44,9), als blok met een piramide.
const gableTop=union([prism(rect(.45,12.8,1.65,13.6),nap(41.5),nap(44.1)),hull([...at(rect(.45,12.8,1.65,13.6),nap(44.05)),[1.05,13.2,nap(44.9)]])]);
// Koor (BAG en AHN: wanden u -4,3 en 6,4, driezijdige sluiting tot v 21,05): nok op NAP +40,6, goten op +36,9.
const CE=nap(36.9),CK=.69;
const choirPoly=[[-4.3,13.0],[6.4,13.0],[6.4,18.2],[3.1,21.05],[-1.0,21.05],[-4.3,18.25]];
const choir=roofed(choirPoly,[[1,CE,CK],[2,CE,CK],[3,CE,CK],[4,CE,CK],[5,CE,CK]]);
// Westbeuk (BAG: muur u -8,5, van de toren tot v 18,27): lessenaarsdak van NAP +31,7 aan de muur, 0,62 per m (AHN; 3D
// BAG 29,4 graden), doorlopend tot tegen het koor.
const aisleW=roofed(rect(-8.5,-4.8,-4.0,18.27),[[3,nap(31.7),.62]]);
// Oostbeuk (BAG: muur u 11,3): langs het schip van NAP +34,85 aan de muur, 0,55 per m (3D BAG 27,6 graden), langs het koor
// lager, van +33,45 met 0,57 per m (3D BAG 29,6 graden).
const aisleE=union([roofed(rect(7.5,-5.6,11.3,13.3),[[1,nap(34.85),.55]]),roofed(rect(6.0,13.3,11.3,18.17),[[1,nap(33.45),.57]])]);
// Steunberen: tegen de westbeuk (BAG: 0,83 m breed, 1,2 m uit de muur) tot 2,6 m, op de lichtbeukwand erboven (AHN-
// bulten op u -6,5..-7: 0,9 m uit de wand) tot 7,6 m, en schuin op de vier hoeken van de koorsluiting (BAG) tot 6,0 m.
const bayV=[-.57,3.97,8.54,13.1];
const wButs=bayV.map(v=>buttress([-9.7,v-.42,-8.4,v+.42],2.6,[-1,0]));
const clButs=bayV.slice(0,3).map(v=>buttress([-7.1,v-.45,-6.1,v+.45],7.6,[-1,0]));
const aButs=[[[-4.3,18.25],155],[[-1.0,21.05],110],[[3.1,21.05],70],[[6.4,18.2],25]].map(([c,a])=>diagButtress(c,a,.7,1.0,6.0));
// Sacristie (BAG: u tot 18,8, v -0,19 .. 5,66): zadeldak in de lengte met de nok op NAP +36,05 (3D BAG 36,05), 1,38 per m
// (54 graden), goten op +32,0 en een schild naar het oosten; de nok loopt door tot in het dak van de oostbeuk (AHN).
const SE=nap(32.0),SK=1.38;
const sacristy=roofed(rect(9.3,-.19,18.8,5.66),[[0,SE,SK],[1,SE,SK],[2,SE,SK]]);
// Plat verbindingsdeel tussen oud koor, oostbeuk en sacristie (BAG; AHN en 3D BAG NAP +31,3).
const link=prism([[11.0,-5.6],[14.6,-5.5],[14.9,-4.45],[14.87,-2.26],[17.95,-2.26],[17.95,-.1],[11.0,-.1]],B,nap(31.3));

let newPart=union([nave,gable,gableTop,choir,aisleW,aisleE,...wButs,...clButs,...aButs,sacristy,link]);
const cuts=[];
// Lichtbeuk west: tweelichtvensters met spitsboog van 1,4 m tussen de steunberen (5,7 tot 8,5 m; foto vanuit het
// noordwesten), en ronde venstertjes van 0,9 m in de westbeuk (1,7 m).
for(const v of [-2.65,1.7,6.25,10.8])cuts.push(opening([-6.2,v],W,1.4,5.7,8.5));
for(const v of [-2.65,1.7,6.25,10.8,15.7])cuts.push(roundWindow([-8.5,v],W,.45,1.7));
// Koorsluiting: hoge spitsboogvensters van 1,5 m (2,4 tot 7,8 m) in de drie zijden; oostbeuk: spitsboogvensters van 1,4 m
// (1,8 tot 4,8 m); noordwanden van de beuken: een venster van 1,2 m.
for(const [p,q] of [[choirPoly[3],choirPoly[2]],[choirPoly[4],choirPoly[3]],[choirPoly[5],choirPoly[4]]]){const m=[(p[0]+q[0])/2,(p[1]+q[1])/2],dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy);cuts.push(opening(m,[-dy/L,dx/L],1.5,2.4,7.8))}
for(const v of [8.6,11.4,15.7])cuts.push(opening([11.3,v],E,1.4,1.8,4.8));
cuts.push(opening([-6.4,18.27],N,1.2,1.6,3.6),opening([8.85,18.17],N,1.2,1.6,3.6));
// Sacristie: twee rechthoekige vensters in de noordgevel en een in de oostgevel (1,0 m, 1,2 tot 3,0 m).
for(const u of [13.4,16.4])cuts.push(opening([u,5.66],N,1.0,1.2,3.0,{arch:false}));
cuts.push(opening([18.8,2.73],E,1.0,1.2,3.0,{arch:false}));
newPart=newPart.subtract(union(cuts));

let solid=union([oldPart,newPart]);
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de toren, de zuidbeuk, het oude koor, de sacristie, de oost- en westbeuk en de
// koorsluiting (AHN-DTM +27,55..+28,35).
const gp=[[-15.4,-9.3],[-12,-15.0],[-4,-19.5],[6,-19.6],[17.8,-9.9],[19.6,2.7],[15,6.5],[12.1,11],[-6.5,19.1],[1.05,21.9],[-9.3,6.3],[-11.2,-2.8]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Severinuskerk Grathem',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.1640100000047679'],description:'Laatromaanse mergelstenen westtoren (XIIIa) met vierzijdig voetdak en ingesnoerde achtzijdige naaldspits, pseudobasilicaal schip met zuidbeuk en driezijdig gesloten koor onder één zadeldak, en de dwarse uitbreiding van 1953 (J. Franssen) met lichtbeuk, lessenaarsdaken als zijbeuken, een lager koor met driezijdige sluiting en een sacristie met schilddak; oorsprong op RD 187976/355856 in de uitbreiding, X-as op -2,4 graden.',realWorld:{groundNapM:G,oldRidgeNapM:42.2,oldEaveNapM:37.3,oldRoofSlopeDeg:48.7,southAisleEaveNapM:34.4,newRidgeNapM:42.25,newEaveNapM:37.0,newRoofSlopeDeg:36,newChoirRidgeNapM:40.6,westAisleEaveNapM:31.7,eastAisleEaveNapM:34.85,sacristyRidgeNapM:36.05,towerM:[8.9,9.25],towerEaveNapM:45.6,spireBaseNapM:49.9,spireTopNapM:61.6,built:'toren XIIIa, schip XVa, koor XV-XVIa, uitbreiding 1953, toren hersteld 1954'},sources:['https://nl.wikipedia.org/wiki/Sint-Severinuskerk_(Grathem)','https://monumentenregister.cultureelerfgoed.nl/monumenten/17203','https://commons.wikimedia.org/wiki/Category:Severinuskerk_(Grathem)','https://www.openstreetmap.org/way/103198853','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1640100000047679','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
