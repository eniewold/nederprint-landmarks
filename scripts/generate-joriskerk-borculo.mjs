import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde Sint-Joriskerk Borculo (Muraltplein 51, gemeente Berkelland, rijksmonument 9881): eenvoudige laatgotische
// tweebeukige kerk uit de zestiende eeuw (parochie sinds 1509): schip van drie traveeën met driezijdig gesloten koor, een smalle
// noordbeuk onder het doorgetrokken noordvlak van de kap (knik boven de scheiding), en een zware, gedeeltelijk ingebouwde
// westtoren (na de brand van 1590). De cycloon van 10 augustus 1925 rukte het dak weg en nam de bovenbouw van de toren mee;
// H. Onnes herstelde de kerk in 1927-1928 en zette op de onderbouw een smallere bovenbouw met tentdak.
// Stelsel: u langs de nok (west -> oost), 2,9° linksom van RD-oost (nok in het AHN-DSM en de 3D BAG; de BAG-gevels lopen
// 2,8..3,7°), v 90° linksom (noord). Oorsprong RD 232823 / 459143,5 op de nok halverwege het schip; z boven NAP +17,25
// (AHN-DTM rondom 17,15..17,5).
const slug='joriskerk-borculo',B=-.3,NAP=17.25,O=[232823,459143.5],axis=[0.99872,0.05059];
const nap=z=>+(z-NAP).toFixed(3);
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat vanaf de lijn p->q (veelhoek linksom) met helling k naar binnen oploopt vanaf hoogte z0.
const edgePlane=([pu,pv],[qu,qv],k,z0)=>{const l=Math.hypot(qu-pu,qv-pv),mu=-(qv-pv)/l,mv=(qu-pu)/l;return [k*mu,k*mv,z0-k*(mu*pu+mv*pv)]};
// Idem, maar met de helling zo gekozen dat het vlak door het punt P gaat (schilden van het koor door het nokeinde).
const edgeTo=(p,q,z0,[Pu,Pv,Pz])=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),mu=-(q[1]-p[1])/l,mv=(q[0]-p[0])/l;return edgePlane(p,q,(Pz-z0)/(mu*(Pu-p[0])+mv*(Pv-p[1])),z0)};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};

// Schip en koor (BAG, AHN-DSM, 3D BAG LoD2.2): zuidgevel v -6,9, scheiding met de noordbeuk v 2,9, nok NAP +36,6 op v -2,0.
// Zuidvlak 59,7° (goot NAP +28,2), noordvlak 58,3° tot de knik op NAP +28,66 boven de scheiding. Koor met drie zijden: oostzijde
// op u 15,66 (v -3,7..0,15), schuine zijden naar u 12,95 (zuid) en 13,58 (noord); de drie schilden lopen door het nokeinde op
// u 11,6 (3D BAG 11,5..11,7; oostschild 63,8°), goot NAP +28,2. Het schip loopt 0,6 m de bovenbouw van de toren in.
const RIDGE=nap(36.6),RV=-2.0,EAVE=nap(28.2),KN=1.62,KNIK=RIDGE-KN*(2.9-RV),KA=1.17;
const KS=(RIDGE-EAVE)/(RV+6.9);
const navePoly=[[-7.2,-6.9],[12.95,-6.9],[15.66,-3.7],[15.66,0.15],[13.58,2.9],[-7.2,2.9]];
const apex=[11.6,RV,RIDGE];
const nave=roofed(navePoly,[[0,KS,RIDGE-KS*RV],[0,-KN,RIDGE+KN*RV],...[1,2,3].map(k=>edgeTo(navePoly[k],navePoly[k+1],EAVE,apex))]);
// Noordbeuk (BAG v 2,9..7,05, u -12,3..13,6): doorgetrokken noordvlak van 49,5° (AHN: 1,17 per m) tot de goot op NAP +23,8;
// halve topgevels aan west- en oostkant.
const aisle=roofed(rect(-12.3,2.6,13.6,7.05),[[0,-KA,KNIK+KA*2.9]]);
// Lage aanbouw met driezijdige sluiting tegen de oostgevel van de noordbeuk (BAG, 3D BAG): schild met helling 2,0 vanaf de goot
// op NAP +19,9, afgeplat tegen de beuk op NAP +23,0.
const annexPoly=[[13.97,2.38],[15.15,3.27],[15.16,5.67],[13.95,6.71],[13.3,7.05],[13.3,2.9]];
const annex=roofed(annexPoly,[...[0,1,2].map(k=>edgePlane(annexPoly[k],annexPoly[k+1],2.0,nap(19.9))),[0,0,nap(23.0)]]);

// Westtoren (BAG, AHN-DSM, 3D BAG, foto's): zware onderbouw u -14,5..-6,6 / v -6,9..2,9 tot NAP +28,2, met een betegelde
// versnijding naar de bovenbouw van 1927-1928 (u -14,25..-6,95, v -5,95..2,4; aan de zuidkant 0,95 m terug). Muren tot NAP
// +39,1, kraag van 55° met 0,35 m overstek tot de goot op NAP +39,6 en tentdak met vier vlakken tot NAP +46,9 (AHN-DSM 46,9,
// 3D BAG 46,9..47,1); helling 61° (oost-west) en 58° (noord-zuid).
const L0=[-14.5,-6.9,-6.6,2.9],U0=[-14.25,-5.95,-6.95,2.4],OV=.35,TC=[(U0[0]+U0[2])/2,(U0[1]+U0[3])/2];
const ring=([a,b,c,d],z,e=0)=>[[a-e,b-e,z],[c+e,b-e,z],[c+e,d+e,z],[a-e,d+e,z]];
const tower=union([prism(rect(L0[0],L0[1],L0[2],L0[3]),B,nap(28.2)),hull([...ring(L0,nap(28.19)),...ring(U0,nap(29.2))]),
  prism(rect(U0[0],U0[1],U0[2],U0[3]),nap(29),nap(39.1)),hull([...ring(U0,nap(39.09)),...ring(U0,nap(39.6),OV),[TC[0],TC[1],nap(46.9)]])]);
// Traptoren in de noordwesthoek van de toren (BAG: veelhoekig aan de noordwestkant, rechte hoek tegen toren en noordbeuk;
// 3D BAG top NAP +32,9): achtkant met hart u -13,35 / v 3,5 en apothema 1,1 m tot NAP +30,4, kraag van 51° en achtzijdige
// spits tot NAP +33,0 (foto's); de zuidoosthoek tegen toren en beuk is recht (BAG) tot onder het dak van de beuk.
const ngon=(c,r,n,z,phase=Math.PI/n)=>Array.from({length:n},(_,k)=>{const a=phase+2*Math.PI*k/n,R=r/Math.cos(Math.PI/n);return [c[0]+R*Math.cos(a),c[1]+R*Math.sin(a),z]});
const ST=[-13.35,3.5];
const stair=union([prism(ngon(ST,1.1,8,0).map(([u,v])=>[u,v]),B,nap(30.6)),hull([...ngon(ST,1.1,8,nap(30.4)),...ngon(ST,1.3,8,nap(30.65)),[ST[0],ST[1],nap(33.0)]]),
  prism(rect(ST[0],2.5,-12.2,ST[1]+.5),B,nap(28.6))]);

// Steunberen (BAG): p = hart aan de muur, d = richting naar buiten, w breedte, versnijding op h1 (diepte d1) en schuine
// afdekking tot h aan de muur (diepte d2). Breedtes van 0,66..0,83 m in de BAG zijn tot 0,9 m verbreed.
const buttress=(p,dir,w,d1,h1,d2,h)=>{const [nu,nv]=unit(dir),t=[-nv,nu],part=(dep,top)=>{const pts=[];
  for(const a of [-w/2,w/2])for(const [dd,z] of [[-.4,B],[dep,B],[dep,top-dep*1.2],[-.4,top]])pts.push([p[0]+t[0]*a+nu*dd,p[1]+t[1]*a+nv*dd,z]);return hull(pts)};
  return union([part(d1,h1),part(d2,h)])};
const S_=[0,-1],N_=[0,1];
const buttresses=[
  ...[-6.42,-.77,4.33,8.45].map(u=>buttress([u,-6.9],S_,.95,1.25,5.6,.8,9.6)),
  buttress([12.6,-6.92],[.36,-.93],.9,1.25,5.6,.8,9.6),buttress([15.43,-4.0],[.975,-.22],.9,1.15,5.6,.75,9.6),
  buttress([15.46,.32],[.93,.37],.9,1.15,5.6,.75,9.6),
  ...[8.55,4.55,-.88,-6.28].map(u=>buttress([u,7.05],N_,.9,1.1,3.4,.7,5.2)),
  buttress([13.35,6.95],[.75,.66],.9,1.0,3.4,.65,5.2),buttress([-12.3,6.8],[-.7,.7],.9,1.0,3.4,.65,5.2),
  buttress([-14.5,-6.9],[-.71,-.71],1.2,1.6,6.0,1.0,10.2),buttress([-14.6,3.0],[-.7,.71],.95,1.3,6.0,.85,10.2)];

let solid=union([nave,aisle,annex,tower,stair,...buttresses]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1; spitse top van 50°.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.4,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const cuts=[],W_=[-1,0],E_=[1,0];
// Schip: vier spitsboogvensters in de zuidgevel (foto's van de cycloonschade en het herstel).
for(const u of [-3.6,1.8,6.4,10.5])cuts.push(niche([u,-6.9],S_,1.8,3.0,9.6));
// Koor: venster of blinde boog in elk van de drie zijden (foto van de oostkant, 1925).
for(const k of [1,2,3]){const p=navePoly[k],q=navePoly[k+1],n=unit([q[1]-p[1],-(q[0]-p[0])]);cuts.push(niche([(p[0]+q[0])/2,(p[1]+q[1])/2],n,1.8,3.6,9.8))}
// Noordbeuk: vijf vensters en twee deuren (foto's van de noordkant, 1928 en 2010).
for(const u of [-9.3,-3.6,1.8,6.6,10.7])cuts.push(niche([u,7.05],N_,1.4,2.7,5.8));
for(const u of [-9.3,1.8])cuts.push(niche([u,7.05],N_,1.2,0,2.4,.45));
// Toren: westdeur met hoge spitsboognis erboven, hoog venster in de zuidgevel van de onderbouw, galmgat in de west-, zuid- en
// noordgevel van de bovenbouw (de oostgevel komt nauwelijks boven de nok uit).
cuts.push(niche([-14.5,-2.0],W_,1.6,0,3.0,.45),niche([-14.5,-2.0],W_,1.8,3.8,10.2),niche([-10.5,-6.9],S_,1.6,2.8,10.0));
cuts.push(niche([U0[0],TC[1]],W_,1.3,15.8,20.2),niche([TC[0],U0[1]],S_,1.3,15.8,20.2),niche([TC[0],U0[3]],N_,1.3,15.8,20.2));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,7..0,9 m buiten de gevels tussen de steunberen (zuid, noord), voor de toren, het koor en de aanbouw.
const GS=[[-15.3,-2.0],[-15.3,1.0],[-10.5,-7.7],[-3.6,-7.7],[1.8,-7.7],[6.4,-7.7],[16.4,-1.8],[15.9,4.5],[10.7,7.85],[1.8,7.85],[-3.6,7.85],[-9.3,7.85]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Joriskerk Borculo',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:GS,replacesBuildings:['NL.IMBAG.Pand.1859100000779334'],description:'Laatgotische tweebeukige kerk: schip met driezijdig gesloten koor onder een steile kap waarvan het noordvlak met een knik over de smalle noordbeuk doorloopt, lage aanbouw met driezijdige sluiting tegen de noordbeuk, steunberen, spitsboognissen en de zware westtoren met betegelde versnijding, bovenbouw van 1928 met galmgaten, tentdak en achtkante traptoren; oorsprong op de nok halverwege het schip, X-as langs de nok naar het oosten (2,9° linksom van RD-oost).',realWorld:{groundNapM:NAP,ridgeNapM:36.6,southEaveNapM:28.2,roofKnickNapM:28.66,aisleEaveNapM:23.8,naveRoofPitchDeg:[59.7,58.3],aisleRoofPitchDeg:49.5,towerBaseTopNapM:28.2,towerEaveNapM:39.6,towerTopNapM:46.9,stairTurretTopNapM:33.0,annexTopNapM:23.0,towerPlanM:[7.9,9.8],planM:[32.6,16.0],built:[1509,1590],restored:1928},sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/9881','https://archimon.nl/gelderland/borculoherv.html','https://commons.wikimedia.org/wiki/Category:Sint_Joris,_Borculo','https://www.openstreetmap.org/way/53420635','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1859100000779334','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
