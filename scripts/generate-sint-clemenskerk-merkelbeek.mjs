// Sint-Clemenskerk, Merkelbeek (Beekdaelen).
// Neogotische driebeukige kerk van Johannes Kayser (1876-1878) onder één steil zadeldak, met ingebouwde
// westtoren van drie geledingen en een ingesnoerde achtkante naaldspits; in 1935 door Joseph Franssen
// vergroot met een transept en een nieuw koor met driezijdige sluiting. Naast het koor twee lage
// sacristieën met schilddak en aan de noordoostzijde een lage aanbouw met zadeldak (zelfde BAG-pand).
// Bouwstelsel (u, v): u langs de as naar het koor (oostnoordoost, 15,6 graden linksom van RD-oost, gemeten
// aan de BAG-gevels en de nok), v naar het noordnoordwesten; oorsprong op de as ter hoogte van de
// oostgevel van het schip, z = 0 op NAP +101,7 m (AHN-maaiveld voor de toren 101,75 m; het terrein loopt
// op tot 102,5 m aan de noordoostzijde).
// Maten uit BAG (contour), 3D BAG en AHN dsm_05m/dtm_05m (nokken, goten, dakhellingen, toren en spitsvoet)
// en foto's (spitstop, vensters, portaal, steunberen, geledingen).
import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='sint-clemenskerk-merkelbeek',B=-.55;
const TH=15.6*Math.PI/180,EX=[Math.cos(TH),Math.sin(TH)];
const O=[193897.592,329509.381];
// z <= a u + b v + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// dakvlak dat op de rand door (pu,pv) met buitennormaal (nu,nv) op hoogte e ligt en met helling s naar binnen stijgt
const face=(nu,nv,pu,pv,e,s)=>[-s*nu,-s*nv,e+s*(pu*nu+pv*nv)];
const unit=(a,b)=>{const l=Math.hypot(a,b);return [a/l,b/l]};
// blinde nis met spitse top in een gevel: c op het geveloppervlak, n buitennormaal
const niche=([cu,cv],[nu,nv],w,z0,z1,depth=.35)=>{[nu,nv]=unit(nu,nv);const r=w/2,t=[-nv,nu],p=[];for(const [a,z] of [[-r,z0],[r,z0],[r,z1-1.1*r],[-r,z1-1.1*r],[0,z1]])for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// ronde (achtkante) blinde nis: oculus
const oculus=([cu,cv],[nu,nv],r,zc,depth=.3)=>{[nu,nv]=unit(nu,nv);const t=[-nv,nu],p=[];for(let k=0;k<8;k++){const g=(22.5+45*k)*Math.PI/180;for(const d of [.3,-depth])p.push([cu+r*Math.cos(g)*t[0]+d*nu,cv+r*Math.cos(g)*t[1]+d*nv,zc+r*Math.sin(g)])}return hull(p)};
// profiel (d, z) loodrecht op een gevel, breedte w langs de gevel: steunberen, lisenen
const profile=([cu,cv],[nu,nv],w,pts)=>{[nu,nv]=unit(nu,nv);const t=[-nv,nu],p=[];for(const a of [-w/2,w/2])for(const [d,z] of pts)p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// dakkapel: voorgevel op (fu,fv) met buitennormaal n, onderkant zf op het dakvlak, 1,0 m breed
const dormer=([fu,fv],[nu,nv],zf,w=1.0,h=.9,peak=.5)=>{const t=[-nv,nu],p=[];for(const d of [0,-2.2])for(const [a,z] of [[-w/2,zf-.6],[w/2,zf-.6],[w/2,zf+h],[-w/2,zf+h],[0,zf+h+peak]])p.push([fu+a*t[0]+d*nu,fv+a*t[1]+d*nv,z]);return hull(p)};
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,k)=>{const g=(22.5+45*k)*Math.PI/180,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(g),cv+r*Math.sin(g),z]});
const sq=(cu,cv,h,z)=>[[cu-h,cv-h,z],[cu+h,cv-h,z],[cu+h,cv+h,z],[cu-h,cv+h,z]];
const ring=(poly,z)=>poly.map(([u,v])=>[u,v,z]);

// Schip met zijbeuken onder één zadeldak (Kayser): muren v ±6,87 van de westgevel (u -19,6) tot de
// viering; nok 15,3 m, dakvlakken 1,04 (46 graden, 3D BAG), goot 8,15 m.
const NW=6.87,RIDGE=15.3,NS=1.04;
const nave=roofed(rect(-19.6,-NW,5.58,NW),[[0,-NS,RIDGE],[0,NS,RIDGE]]);
// Transept (Franssen, 1935): u 1,9..9,25, v -10,65..10,9, nok 15,25 m langs v, dakvlakken 1,0 (45 graden),
// goot 11,6 m, topgevels aan beide einden met een vooruitspringend middendeel (u 3,74..7,42, 1,04 m)
// met een groot spitsboogvenster.
const TU=5.58,TR=15.25;
const transept=roofed(rect(1.9,-10.65,9.25,10.9),[[1,0,TR-TU],[-1,0,TR+TU]]);
const risalit=(v0,s)=>hull([...ring(rect(3.74,v0,7.42,v0+s*1.04),B),...ring(rect(3.74,v0,7.42,v0+s*1.04),10.6),...ring(rect(3.74,v0+s*1.04,7.42,v0+s*1.1),11.6)]);
const risalits=[risalit(-11.69,1),risalit(11.93,-1)];
// lage hoekbouwen tussen schip en transept (u 0,4..1,9) met lessenaarsdak van 6,5 m naar 4,5 m
const fillers=[roofed(rect(.4,-9.63,2.0,-NW+.05),[[0,.69,11.24]]),roofed(rect(.4,NW-.05,2.0,9.88),[[0,-.69,11.24]])];
// Koor: u 5,58..15,3, v ±3,32, nok 15,25 m, dakvlakken 1,15 (goot 11,43 m); driezijdige sluiting tot u 18,05
// (eindvlak v ±2,22, BAG) met schilden van 1,3 (52 graden, 3D BAG).
const CE=11.43;
const choirPoly=[[5.58,-3.32],[15.3,-3.32],[18.05,-2.22],[18.05,2.22],[15.3,3.32],[5.58,3.32]];
const choirPlanes=[[0,-1.15,TR],[0,1.15,TR]];
for(const [a,b] of [[1,2],[2,3],[3,4]]){const [p,q]=[choirPoly[a],choirPoly[b]];const [nu,nv]=unit(q[1]-p[1],-(q[0]-p[0]));choirPlanes.push(face(nu,nv,p[0],p[1],CE,1.3))}
const choir=roofed(choirPoly,choirPlanes);
// Sacristieën naast het koor: zadeldak langs v met nok 11,2 m, dakvlakken 1,0, schild aan de buitenkant
// (goot 8,7 m).
const sacS=roofed([[9.25,-10.06],[14.18,-10.06],[14.18,-8.23],[15.24,-8.23],[15.24,-3.3],[9.25,-3.3]],[[1,0,11.2-11.7],[-1,0,11.2+11.7],[0,1,8.73+10.06]]);
const sacN=roofed(rect(9.2,3.3,14.33,10.3),[[1,0,11.1-11.75],[-1,0,11.1+11.75],[0,-1,8.6+10.3]]);
// Lage aanbouw aan de noordoostzijde: nok 7,8 m langs u op v 6,4, dakvlakken 0,9, schild aan de oostkant.
const annex=roofed([[14.3,3.3],[15.16,3.3],[15.16,3.55],[23.5,3.55],[23.5,8.5],[20.64,8.5],[20.64,10.03],[14.3,10.03]],[[0,.9,7.8-.9*6.4],[0,-.9,7.8+.9*6.4],[-.9,0,5.0+.9*23.5]]);

// Toren: drie geledingen met versnijdingen van 0,15 m onder 45 graden; onderste geleding u -21,0..-14,75,
// v ±3,22 met afgeschuinde voorhoeken (BAG), bovenste u -20,7..-14,75, v ±2,9 tot de kroonlijst op 19,7 m.
// Spits: uitkragende kraag tot 3,1 m op 20,0 m, vierkante voet (48 graden) naar een achtkante naald met
// apothema 1,45 m op 21,9 m, top op 32,0 m (AHN ziet de naald tot 30,8 m; top uit foto's).
const TC=-17.725;
const stage=(u0,h,c)=>[[u0+c,-h],[-14.75,-h],[-14.75,h],[u0+c,h],[u0,h-c],[u0,-h+c]];
const s1=stage(-21.0,3.22,.7),s2=stage(-20.85,3.06,.6),s3=rect(-20.7,-2.9,-14.75,2.9);
const tower=union([
  hull([...ring(s1,B),...ring(s1,6.75),...ring(s2,6.9)]),
  hull([...ring(s2,6.9),...ring(s2,13.45),...ring(s3,13.6)]),
  prism(s3,13.55,19.7),
  hull([...sq(TC,0,2.9,19.65),...sq(TC,0,3.1,19.95),...sq(TC,0,3.1,20.0)]),
  hull([...sq(TC,0,3.1,19.98),...oct(TC,0,1.45,21.9)]),
  hull([...oct(TC,0,1.45,21.85),[TC,0,32.0]]),
]);
// hoeklisenen op de bovenste geleding met schuine afdekking op 17,0 m
const towerLis=[];
for(const s of [1,-1]){
  towerLis.push(profile([-20.7,s*2.45],[-1,0],.9,[[-.3,13.4],[.3,13.4],[.3,16.7],[-.3,17.3]]));
  towerLis.push(profile([-20.25,s*2.9],[0,s],.9,[[-.3,13.4],[.3,13.4],[.3,16.7],[-.3,17.3]]));
}
// ingangsportaal met wimperg voor de westgevel van de toren
const portal=union([prism(rect(-21.35,-1.45,-20.9,1.45),B,4.9),hull([...ring(rect(-21.35,-1.45,-20.9,1.45),4.85),[-21.35,0,6.3],[-20.9,0,6.3]])]);

// Steunberen langs de zijmuren van het schip (traveeën van 3,0 m), op de hoeken van de westgevel en van
// de transeptgevels: verjongd met een versnijding op 3,6 m en een schuine afdekking onder de goot.
const bpro=[[-.3,B],[.65,B],[.65,3.6],[.4,4.0],[.4,6.6],[-.3,7.4]];
const buttresses=[];
for(const s of [1,-1]){
  for(const u of [-14.6,-11.6,-8.6,-5.6,-2.6])buttresses.push(profile([u,s*NW],[0,s],.8,bpro));
  buttresses.push(profile([-19.2,s*NW],[0,s],.8,bpro),profile([-19.6,s*6.4],[-1,0],.8,bpro));
  for(const u of [2.3,8.85])buttresses.push(profile([u,s>0?10.9:-10.65],[0,s],.8,[[-.3,B],[.6,B],[.6,5.0],[.35,5.4],[.35,9.6],[-.3,10.4]]));
}

// Dakkapelletjes (luchtfoto): twee op elk dakschild van het schip en één op elk dakschild van de transeptarmen.
const dormers=[];
for(const u of [-13.4,-.9])for(const s of [1,-1]){const v=s*3.6;dormers.push(dormer([u,v],[0,s],RIDGE-NS*3.6))}
for(const v of [7.2,-9.4]){dormers.push(dormer([2.6,v],[-1,0],TR-(TU-2.6)),dormer([8.56,v],[1,0],TR-(8.56-TU)))}

let solid=union([nave,transept,...risalits,...fillers,choir,sacS,sacN,annex,tower,...towerLis,portal,...buttresses,...dormers]);

const cuts=[];
// schip: spitsboogvensters per travee en één in de torentravee
for(const s of [1,-1])for(const u of [-17.1,-13.1,-10.1,-7.1,-4.1,-1.1])cuts.push(niche([u,s*NW],[0,s],1.3,2.6,6.9));
// westgevel van de zijbeuken: rozetvensters
for(const s of [1,-1])cuts.push(oculus([-19.6,s*4.9],[-1,0],.75,7.0));
// toren: deur in het portaal, hoog spitsboogvenster in de middelste geleding, per zijde twee galmgaten
cuts.push(niche([-21.35,0],[-1,0],1.9,-.3,4.4,.6));
cuts.push(niche([-20.85,0],[-1,0],1.7,7.4,11.9,.35));
for(const [nu,nv,c] of [[-1,0,[-20.7,0]],[0,1,[TC,2.9]],[0,-1,[TC,-2.9]]]){const t=[-nv,nu];for(const a of [-.55,.55])cuts.push(niche([c[0]+a*t[0],c[1]+a*t[1]],[nu,nv],.75,14.0,18.3,.35))}
// transept: groot venster in het middendeel van elke topgevel, vensters boven de hoekbouwen
cuts.push(niche([TU,-11.69],[0,-1],2.2,2.8,10.2,.4),niche([TU,11.93],[0,1],2.2,2.8,10.2,.4));
cuts.push(niche([1.9,-8.75],[-1,0],1.0,7.0,10.4),niche([1.9,8.95],[-1,0],1.0,7.0,10.4));
// koorsluiting: spitsboogvensters in de drie vlakken
cuts.push(niche([18.05,0],[1,0],1.2,3.5,9.5));
for(const s of [1,-1])cuts.push(niche([16.675,s*2.77],[.371,s*.928],1.2,3.5,9.5));
// sacristieën en aanbouw
cuts.push(niche([11.7,-10.06],[0,-1],1.0,2.5,6.5),niche([11.75,10.3],[0,1],1.0,2.5,6.5));
for(const u of [16.2,18.6])cuts.push(niche([u,10.03],[0,1],.9,1.4,3.4,.3));
cuts.push(niche([23.5,6.0],[1,0],.9,1.4,3.4,.3));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Clemenskerk Merkelbeek',origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.3,
  groundSamplePoints:[[-21.9,0],[-20.4,-7.6],[-20.4,7.6],[-12.0,-7.6],[-4.0,-7.6],[-12.0,7.6],[-4.0,7.6],[5.58,-12.5],[5.58,12.7],[11.7,-10.8],[18.0,10.8],[24.2,6.0],[18.9,0]],
  replacesBuildings:['NL.IMBAG.Pand.0881100000601951'],
  description:'Neogotische driebeukige kerk van Kayser (1876-1878) onder één zadeldak met ingebouwde westtoren en ingesnoerde naaldspits, transept en koor van Franssen (1935), sacristieën en aanbouw; oorsprong op de as bij de oostgevel van het schip op maaiveld, +X langs de as naar het koor (oostnoordoost).',
  realWorld:{groundNapM:101.75,modelZeroNapM:101.7,naveRidgeNapM:117.0,naveEavesNapM:109.85,transeptRidgeNapM:116.95,choirRidgeNapM:116.95,towerCorniceNapM:121.4,spireBaseNapM:123.6,spireTopNapM:133.7,lengthM:44.5,widthNaveM:13.74,widthTranseptM:22.6},
  sources:['https://nl.wikipedia.org/wiki/Sint-Clemenskerk_(Merkelbeek)','https://www.reliwiki.nl/index.php/Merkelbeek,_Wilmenweg_1_-_Clemens','https://www.openstreetmap.org/way/271525787','https://commons.wikimedia.org/wiki/Category:Clemenskerk_(Merkelbeek)','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0881100000601951','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
