// Sint-Johannes Evangelistkerk (St. Jan Evangelist), Meterik (Horst aan de Maas).
// Neogotische blindbasilikale kruiskerk van Caspar en Joseph Franssen (kapel 1899-1900, vergroot met toren
// 1923, in 1944 opgeblazen en 1946-1947 in oude stijl herbouwd en een travee westwaarts verlengd;
// rijksmonument 523268). Breed middenschip onder een zadeldak, smalle zijbeuken met per travee een dwars
// aangekapt schilddak, een transept dat niet buiten de zijbeuken uitsteekt (iets hogere nok), een vijfzijdig
// gesloten koor met steunberen en twee lage aanbouwen met schilddak, de klokkentoren links van de voorgevel
// (noordwest) met ingesnoerde achtkante spits, een achtkante traptoren rechts en een zij-ingangstravee onder
// een lessenaarsdak.
// Bouwstelsel (u, v): u langs de nok van het schip van de voorgevel naar het koor (oostnoordoost, 20,8 graden
// linksom van RD-oost, gemeten aan de nok in het AHN), v naar het noorden (toren); oorsprong op de nok van het
// schip, z = 0 op NAP +25,4 m (AHN-maaiveld rondom 25,4 tot 25,6 m, 25,9 m ten noorden van de toren).
// Maten uit BAG/3D BAG (contour, dakvlakken), AHN dsm_05m/dtm_05m (nokken, goten, toren en spitsen) en
// foto's (vensters, deuren, steunberen, dakkapellen).
import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='st-jan-evangelistkerk-meterik',B=-.3;
const TH=20.8*Math.PI/180,EX=[Math.cos(TH),Math.sin(TH)];
const O=[199339.62,385346.17];
// z <= a u + b v + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// dakvlak door een gootlijn (punt p, buitennormaal n) op hoogte e dat met helling s naar binnen stijgt
const face=(nu,nv,pu,pv,e,s)=>[-s*nu,-s*nv,e+s*(pu*nu+pv*nv)];
// blinde nis met spitse top in een gevel: c op het geveloppervlak, n buitennormaal
const niche=([cu,cv],[nu,nv],w,z0,z1,depth=.35)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const r=w/2,t=[-nv,nu],p=[];for(const [a,z] of [[-r,z0],[r,z0],[r,z1-1.1*r],[-r,z1-1.1*r],[0,z1]])for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// profiel (d, z) loodrecht op een gevel, breedte w langs de gevel: steunberen
const profile=([cu,cv],[nu,nv],w,pts)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const t=[-nv,nu],p=[];for(const a of [-w/2,w/2])for(const [d,z] of pts)p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// achthoek met platte zijden langs u en v, apothema a
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,k)=>{const ang=(22.5+45*k)*Math.PI/180,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(ang),cv+r*Math.sin(ang),z]});
const sq=(cu,cv,h,z)=>[[cu-h,cv-h,z],[cu+h,cv-h,z],[cu+h,cv+h,z],[cu-h,cv+h,z]];

// Middenschip: voorgevel u -18,7, oostgevel boven het koor u 12,0, gevelbreedte v ±4,44; nok 16,0 m
// (NAP +41,4), dakvlakken 1,43 (55 graden, 3D BAG en AHN) die tot de bakgoten tussen de zijbeukdaken lopen.
const RIDGE=16.0,NS=1.43;
const nave=roofed(rect(-18.7,-4.44,12.0,4.44),[[0,-NS,RIDGE],[0,NS,RIDGE]]);
// zuidelijke pijler van de voorgevel tussen gevel en traptoren (BAG)
const frontPier=prism(rect(-18.7,-5.45,-16.6,-4.3),B,9.6);

// Zijbeuken: noordmuur v 9,3, zuidmuur v -8,95, van u -12,95 tot de oostgevel u 11,3. Per travee een dwars
// schilddak: goten en bakgoten op 9,25 m, nok 13,2 m (transept 13,9 m), schild aan de buitenzijde 1,73
// (60 graden). Traveegrenzen op de steunberen (BAG): -8,4 / -3,57 / 1,2 / 6,01; de oostelijke travee
// (6,01..11,3) is het transept.
const NW=9.3,SW=-8.95,EAVE=9.25,HIP=1.73;
const bays=[[-12.95,-8.4,13.2],[-8.4,-3.57,13.2],[-3.57,1.2,13.2],[1.2,6.01,13.2],[6.01,11.3,13.9]];
const bayRoofs=[];
for(const [u0,u1,top] of bays){
  const s=(top-EAVE)/((u1-u0)/2),pl=[[s,0,EAVE-s*u0],[-s,0,EAVE+s*u1]];
  bayRoofs.push(roofed(rect(u0-.02,-.5,u1+.02,NW),[...pl,[0,-HIP,EAVE+HIP*NW]]));
  bayRoofs.push(roofed(rect(u0-.02,SW,u1+.02,.5),[...pl,[0,HIP,EAVE-HIP*SW]]));
}

// Zij-ingangstravee (1947) onder lessenaarsdak: u -16,65..-12,9, v -8,8..-4,4; dak van 9,4 m tegen het
// schip naar 6,7 m aan de zuidmuur (AHN).
const leanTo=roofed(rect(-16.65,-8.8,-12.9,-4.4),[[0,.62,12.15]]);

// Traptoren rechts van de voorgevel: achtkant (apothema 0,95 m, hart u -17,5, v -5,75) tot 11,7 m, achtkante
// spits tot 16,6 m (AHN).
const ST=[-17.5,-5.75];
const stair=union([hull([...oct(ST[0],ST[1],.95,B),...oct(ST[0],ST[1],.95,11.7)]),hull([...oct(ST[0],ST[1],.95,11.65),[ST[0],ST[1],16.6]])]);

// Klokkentoren links van de voorgevel: 6,0 x 5,94 m (u -18,9..-12,9, v 4,44..10,38) tot de goot op 25,2 m;
// uitlopende voet van de spits naar een achtkant (apothema 1,9 m op 26,3 m), ingesnoerd tot 1,55 m op 28,3 m
// en dan recht tot de top op 41,2 m (NAP +66,6; AHN-omhullende per hoogte).
const TC=[-15.9,7.41],TE=25.2;
const tower=union([
  prism(rect(-18.9,4.44,-12.9,10.38),B,TE),
  hull([...sq(TC[0],TC[1],2.97,TE-.05),...oct(TC[0],TC[1],1.9,26.3)]),
  hull([...oct(TC[0],TC[1],1.9,26.25),...oct(TC[0],TC[1],1.55,28.3)]),
  hull([...oct(TC[0],TC[1],1.55,28.25),[TC[0],TC[1],41.2]]),
]);

// Koor: v ±3,3 vanaf u 11,3, vijfzijdige sluiting (halve achthoek, middelpunt u 17,2) tot u 20,5; goot 9,5 m,
// dakvlakken 1,3 (52 graden), nok 13,8 m.
const CH=3.3,CC=17.2,CE=9.5,CS=1.3,CK=CH*Math.tan(Math.PI/8);
const choirPoly=[[11.3,-CH],[CC+CK,-CH],[CC+CH,-CK],[CC+CH,CK],[CC+CK,CH],[11.3,CH]];
const choirPlanes=[];
for(let i=0;i<choirPoly.length-1;i++){const [a,b]=[choirPoly[i],choirPoly[i+1]];const du=b[0]-a[0],dv=b[1]-a[1],l=Math.hypot(du,dv);choirPlanes.push(face(dv/l,-du/l,a[0],a[1],CE,CS))}
const choir=roofed(choirPoly,choirPlanes);

// Aanbouwen naast het koor (sacristie links, aanbouwtje rechts): schilddaken met goot 3,0 m en helling 1,33
// (53 graden, 3D BAG), nok 6,5 en 6,2 m; tegen de oostgevel van de zijbeuken.
const annex=(v0,v1,u1)=>roofed(rect(11.3,v0,u1,v1),[[0,1.33,3.0-1.33*v0],[0,-1.33,3.0+1.33*v1],[-1.33,0,3.0+1.33*u1]]);
const annexes=[annex(3.6,8.79,18.6),annex(-8.43,-3.6,18.45)];

// Steunberen met versnijdingen op de traveegrenzen van beide zijbeuken, schuin op de oosthoeken van de
// zijbeuken en op de hoeken van de koorsluiting.
const bpro=[[-.3,B],[.95,B],[.95,3.0],[.7,3.4],[.7,6.6],[-.3,8.2]];
const buttresses=[];
for(const u of [-8.4,-3.57,1.2,6.01]){buttresses.push(profile([u,NW],[0,1],.75,bpro),profile([u,SW],[0,-1],.75,bpro))}
buttresses.push(profile([11.3,NW],[1,1],.7,[[-.3,B],[.75,B],[.75,3.0],[.5,3.4],[.5,6.6],[-.3,8.0]]));
buttresses.push(profile([11.3,SW],[1,-1],.7,[[-.3,B],[.75,B],[.75,3.0],[.5,3.4],[.5,6.6],[-.3,8.0]]));
for(const s of [1,-1])buttresses.push(profile([CC+CH,s*CK],[Math.cos(Math.PI/8),s*Math.sin(Math.PI/8)],.7,[[-.3,B],[.95,B],[.95,3.0],[.7,3.4],[.7,6.8],[-.3,8.6]]));

// Dakkapellen met helmdak in de schilddaken van de eerste en vierde zuidertravee (dronefoto op Commons).
const dormer=(u)=>{const v0=-7.9,v1=-6.4;return union([prism(rect(u-.55,v0,u+.55,v1),9.8,12.1),hull([[u-.55,v0,12.05],[u+.55,v0,12.05],[u+.55,v1,12.05],[u-.55,v1,12.05],[u,v0+.35,13.1]])])};
const dormers=[dormer(-9.6),dormer(4.9)];

let solid=union([nave,frontPier,...bayRoofs,leanTo,stair,tower,choir,...annexes,...buttresses,...dormers]);

const cuts=[];
// zijbeuken en transept: per travee een groot spitsboogvenster boven de plint
const bayC=[[-10.65,2.0],[-5.98,2.0],[-1.18,2.0],[3.6,2.0],[8.65,2.4]];
for(const [u,w] of bayC){cuts.push(niche([u,NW],[0,1],w,3.0,8.1),niche([u,SW],[0,-1],w,3.0,8.1))}
// voorgevel: dubbele deur met hoog bovenlicht, geflankeerd door smalle spitsboogvensters, groot venster erboven
cuts.push(niche([-18.7,0],[-1,0],2.0,-.3,4.4,.5));
for(const v of [-1.75,1.75])cuts.push(niche([-18.7,v],[-1,0],.6,1.0,3.4,.3));
cuts.push(niche([-18.7,0],[-1,0],1.5,5.4,11.6));
// toren: per zijde een venster in de onderste geleding, twee hoge spaarvelden in de middelste en twee paar
// galmgaten in de klokkenverdieping (oost- en zuidzijde alleen boven de daken)
const towerFaces=[[[-18.9,TC[1]],[-1,0]],[[TC[0],10.38],[0,1]],[[-12.9,TC[1]],[1,0]],[[TC[0],4.44],[0,-1]]];
towerFaces.forEach(([c,n],k)=>{
  const t=[-n[1],n[0]];
  if(k<2)cuts.push(niche(c,n,1.0,3.0,8.0));
  for(const a of [-1.3,1.3]){
    const p=[c[0]+a*t[0],c[1]+a*t[1]];
    if(k<2)cuts.push(niche(p,n,.7,11.0,17.0,.3));
    cuts.push(niche(p,n,1.3,18.8,22.8));
  }
});
// zij-ingangstravee: deur in de zuidmuur met venster erboven, venster in de westmuur
cuts.push(niche([-14.8,-8.8],[0,-1],1.3,-.3,2.7,.4),niche([-14.8,-8.8],[0,-1],.8,3.6,5.4,.3),niche([-16.65,-7.6],[-1,0],.7,2.2,4.0,.3));
// koorsluiting: hoge vensters in de drie oostelijke zijden boven de aanbouwen
cuts.push(niche([CC+CH,0],[1,0],1.3,3.8,8.6));
for(const s of [1,-1])cuts.push(niche([CC+(CH+CK)/2,s*(CH+CK)/2],[1,s],1.2,3.8,8.6));
// aanbouwen: twee vensters in de sacristie, één in het aanbouwtje rechts, deuren aan de oostzijde
for(const u of [13.6,16.2])cuts.push(niche([u,8.79],[0,1],.9,.8,2.5,.3));
cuts.push(niche([15.0,-8.43],[0,-1],.9,.8,2.5,.3),niche([18.6,6.2],[1,0],1.0,-.3,2.3,.35),niche([18.45,-6.0],[1,0],1.0,-.3,2.3,.35));
// dakkapellen: venster in de voorzijde
for(const u of [-9.6,4.9])cuts.push(niche([u,-7.9],[0,-1],.6,10.6,11.8,.25));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'St. Jan Evangelistkerk Meterik',origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.3,
  groundSamplePoints:[[-6,10.0],[-1,10.0],[3.6,10.0],[8.6,10.0],[-6,-9.7],[-1,-9.7],[3.6,-9.7],[8.6,-9.7],[-19.5,0],[-15.9,11.1],[21.3,.3],[-14.8,-9.5]],
  replacesBuildings:['NL.IMBAG.Pand.1507100000015915'],
  description:'Neogotische blindbasilikale kruiskerk van Franssen (1900/1923, herbouwd 1946-1947) met dwarse schilddaken op de zijbeuken, vijfzijdig koor met aanbouwen, noordwestelijke toren met ingesnoerde spits en achtkante traptoren; oorsprong op de nok van het schip op maaiveld, +X langs de nok naar het koor (oostnoordoost).',
  realWorld:{groundNapM:25.4,naveRidgeNapM:41.4,aisleEavesNapM:34.65,aisleHipRidgeNapM:38.6,transeptHipRidgeNapM:39.3,choirRidgeNapM:39.2,towerEavesNapM:50.6,spireTopNapM:66.6,stairTowerTopNapM:42.0,lengthM:40.2,widthM:18.25},
  sources:['https://nl.wikipedia.org/wiki/Sint-Johannes_Evangelistkerk_(Meterik)','https://monumentenregister.cultureelerfgoed.nl/monumenten/523268','https://www.openstreetmap.org/way/274325333','https://commons.wikimedia.org/wiki/Category:Sint-Joannes_Evangelistkerk_(Meterik)','https://commons.wikimedia.org/wiki/File:Meterik_drone_panorama.jpg','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1507100000015915','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
