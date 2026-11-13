import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Alde tsjerke (Hervormde kerk) Kollumersweach: eenbeukige romanogotische zaalkerk met driezijdig gesloten koor
// en een ongelede zadeldaktoren in het westen (rijksmonument 23747; 12e/13e eeuw, BAG-bouwjaar 1250, toren in 1872
// deels afgebroken en hersteld, restauraties 1889, 1940, 1960 en 1985).
// Stelsel: u oost langs de nok (RD -1,98°: 3D BAG-nok van 200792,89/586399,17 naar 200814,62/586398,42, AHN-DSM
// 14,2 over de hele lengte), v noord, u = 0 op de westgevel van het schip (BAG); z boven maaiveld NAP +3,5
// (AHN-DTM 3,45..3,8 langs de muren op een lage kerkhofverhoging, 3,0..3,3 op 2 m afstand). Aan het eind
// verschoven naar het midden van het schip (u 11).
const slug='alde-tsjerke-kollumersweach',B=-.3,NAP=3.5,ANG=Math.atan2(398.42-399.17,814.62-792.89),U0=11;
const P0=[200792.89,586399.17],C=Math.cos(ANG),S_=Math.sin(ANG);
const O=[+(P0[0]+U0*C).toFixed(3),+(P0[1]+U0*S_).toFixed(3)],axis=[+C.toFixed(6),+S_.toFixed(6)];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op de goot E langs de muur p→q ligt (veelhoek linksom) en door het punt top gaat: z = a u + b v + c.
const hipPlane=(p,q,E,top)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l],d=(top[0]-p[0])*-n[0]+(top[1]-p[1])*-n[1],K=(top[2]-E)/d;
  return [-K*n[0],-K*n[1],E+K*(n[0]*p[0]+n[1]*p[1])]};
// Verschuif elke zijde van een convexe veelhoek (linksom) met d[i] naar buiten en snijd de nieuwe zijden.
const offset=(poly,d)=>{const m=poly.length,L=poly.map((p,i)=>{const q=poly[(i+1)%m],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t:[dx/l,dy/l]}});
  return poly.map((_,i)=>{const a=L[(i+m-1)%m],b=L[i],den=a.t[0]*b.t[1]-a.t[1]*b.t[0],s=((b.p[0]-a.p[0])*b.t[1]-(b.p[1]-a.p[1])*b.t[0])/den;return [a.p[0]+a.t[0]*s,a.p[1]+a.t[1]*s]})};
const unit=(p,q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);return [dy/l,-dx/l]};
const lerp=(p,q,t)=>[p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t];
const atU=(p,q,u)=>lerp(p,q,(u-p[0])/(q[0]-p[0]));

// Schip en koor: BAG-contour in het eigen stelsel. Het schip loopt iets taps toe: zuidmuur v -4,20 → -3,94,
// noordmuur v 4,35 → 3,92 (west 8,55 m, oost 7,86 m breed); koor als halve achthoek met schuine zijden van 3,3 m
// en een oostvlak op u 24,2. Nok NAP +14,25 (3D BAG 14,21..14,29, DSM 14,2), helling 1,19 (50°: 3D BAG 1,18..1,19,
// DSM 1,14..1,20), dus goot NAP +9,07..9,59 langs de taps lopende muren (3D BAG 9,16..9,58). De drie koorvlakken
// liggen onder schilden door het oosteinde van de nok op u 21,75 (3D BAG 21,77) met de goot op NAP +9,55.
const SW=[0,-4.2],SE=[21.85,-3.94],CS=[24.19,-1.62],CN=[24.25,1.64],NE=[21.7,3.92],NW=[.06,4.35];
const nave=[SW,SE,CS,CN,NE,NW];
const R=14.25-NAP,K=1.19,EC=9.55-NAP,UR=21.75,apex=[UR,0,R];
const roofZ=(p)=>Math.min(R+K*p[1],R-K*p[1],...[1,2,3].map(i=>{const [a,b,c]=hipPlane(nave[i],nave[i+1],EC,apex);return a*p[0]+b*p[1]+c}));
const body=roofed(nave,[[0,K,R],[0,-K,R],...[1,2,3].map(i=>hipPlane(nave[i],nave[i+1],EC,apex))]);
// Witte bakgoot rondom (niet langs de westgevel): per zijde een kraag van 45° die 0,35 m uitsteekt en de
// gootlijn van die zijde volgt (de goot loopt langs de taps lopende muren 0,5 m op).
const lip=offset(nave,[.35,.35,.35,.35,.35,0]),inner=offset(nave,[-.1,-.1,-.1,-.1,-.1,0]);
const eaves=[0,1,2,3,4].map(i=>{const j=(i+1)%6,zi=roofZ(nave[i]),zj=roofZ(nave[j]),o=.35;
  const inA=inner[i],inB=inner[j];
  return hull([[...inA,zi-o-.3],[...inB,zj-o-.3],[...lip[i],zi-.3],[...lip[j],zj-.3],[...lip[i],zi-.15],[...lip[j],zj-.15],[...inA,zi-.15],[...inB,zj-.15]])});

// Steunberen (ortho 8 cm: noordzijde op RD x 805,6 / 808,7 / 811,8, dus u 12,55 / 15,65 / 18,75; zuidzijde
// op dezelfde plaatsen als de eerste en de laatste daarvan volgens de zuidfoto's, zonder steunbeer ertussen) en
// diagonale steunberen op de vier hoeken van het koor: 0,9 m breed, 0,75 m uit de muur, met een afzaat van 45°
// tot 1 m onder de goot.
const buttress=(c,n,w,d,zTop)=>{const t=[-n[1],n[0]],h=w/2,pt=(s,k,z)=>[c[0]+t[0]*s+n[0]*k,c[1]+t[1]*s+n[1]*k,z];
  return hull([pt(-h,-.2,B),pt(h,-.2,B),pt(-h,d,B),pt(h,d,B),pt(-h,d,zTop-d),pt(h,d,zTop-d),pt(-h,-.2,zTop),pt(h,-.2,zTop)])};
const nS=unit(SW,SE),nN=unit(NE,NW);
const buttresses=[];
for(const u of [12.6,18.8]){const p=atU(SW,SE,u);buttresses.push(buttress(p,nS,.9,.75,roofZ(p)-1))}
for(const u of [12.55,15.65,18.75]){const p=atU(NW,NE,u);buttresses.push(buttress(p,nN,.9,.75,roofZ(p)-1))}
for(const i of [1,2,3,4]){const a=unit(nave[i-1],nave[i]),b=unit(nave[i],nave[(i+1)%6]),l=Math.hypot(a[0]+b[0],a[1]+b[1]);
  buttresses.push(buttress(nave[i],[(a[0]+b[0])/l,(a[1]+b[1])/l],.9,.8,roofZ(nave[i])-1))}

// Toren: BAG u -4,43..0, v -2,27..2,47 (4,4 × 4,74 m), ongeleed tot de goot op NAP +17,75 en een zadeldak met de
// nok oost-west op NAP +21,35 (3D BAG 21,35, DSM 21,2..21,4 over de hele torenlengte; DSM-helling 1,5), dus de
// topgevels west en oost. Op beide gevelpunten een gemetseld blok (foto's; DSM 21,8 boven de oostelijke top),
// 0,9 m in het vierkant tot NAP +22,0.
const TU0=-4.43,TU1=.3,TV0=-2.27,TV1=2.47,TV=(TV0+TV1)/2,TH=(TV1-TV0)/2,TE=17.75-NAP,TR=21.35-NAP,TK=(TR-TE)/TH;
const tower=roofed(rect(TU0,TV0,TU1,TV1),[[0,TK,TR-TK*TV],[0,-TK,TR+TK*TV]]);
const caps=[TU0,TU1-.9].map(u=>prism(rect(u,TV-.45,u+.9,TV+.45),TR-1.2,22-NAP));

let solid=union([body,...eaves,...buttresses,tower,...caps]);

// Blinde nis met een spitse kop (51°): c op de gevel, n de uitwendige normaal, w breed, z0..z1, depth de muur in.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.4,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.25*r],[0,z1],[-r,z1-1.25*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const cuts=[];
// Zuidgevel (foto's zuid en zuidoost): twee smalle lancetvensters bij de toren, twee vensters in het westdeel,
// twee tussen de steunberen en een breed venster in de oostelijke travee; deur in de zuidoostelijke koorzijde.
for(const u of [1.8,3.4])cuts.push(niche(atU(SW,SE,u),nS,.6,2.7,5));
for(const [u,w] of [[6.3,1.1],[9.6,1.1],[14.4,1.2],[17.4,1.2],[20.5,1.4]])cuts.push(niche(atU(SW,SE,u),nS,w,2.3,5.3));
cuts.push(niche(lerp(SE,CS,.5),unit(SE,CS),1.3,0,2.7,.4));
// Noordgevel (foto's noordoost en noordwest, tekening 1889): smal lancetvenster bij de toren, het laatgotische
// noordportaal in een spitsboognis, twee vensters in het westdeel, één venster in elk van de twee middelste
// traveeën en een dichte oostelijke travee; venster in de noordoostelijke koorzijde.
cuts.push(niche(atU(NW,NE,1.6),nN,.6,2.7,5),niche(atU(NW,NE,3.5),nN,1.7,0,4.1,.4));
for(const u of [6,9.4,14.1,17.2])cuts.push(niche(atU(NW,NE,u),nN,1.3,2.4,5.3));
cuts.push(niche(lerp(CN,NE,.5),unit(CN,NE),1.3,2.4,5.3));
// Toren: rondboogdeur in de westgevel, één galmgat in elke zijde (foto's west, noordwest, zuidoost en noordoost).
const tc={w:[[TU0,TV],[-1,0]],n:[[(TU0-.0)/2,TV1],[0,1]],s:[[TU0/2,TV0],[0,-1]],e:[[TU1,TV],[1,0]]};
cuts.push(niche(tc.w[0],tc.w[1],1,0,2.4,.4));
for(const k of ['w','n','s','e'])cuts.push(niche(tc[k][0],tc[k][1],.9,11.6,13.6,.4));
solid=solid.subtract(union(cuts)).translate([-U0,0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
const gs=[];for(const u of [1,7,10.5,17,21])gs.push([u-U0,+(atU(SW,SE,u)[1]-.8).toFixed(2)],[u-U0,+(atU(NW,NE,u)[1]+.8).toFixed(2)]);gs.push([25-U0,0],[TU0-.8-U0,TV]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Alde tsjerke Kollumersweach',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gs,replacesBuildings:['NL.IMBAG.Pand.0079100000358315'],description:'Eenbeukige middeleeuwse zaalkerk met driezijdig gesloten koor onder schilden, steunberen en een ongelede westtoren met zadeldak; oorsprong midden in het schip, X-as oost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:[9.07,9.59],naveRidgeNapM:14.25,towerEaveNapM:17.75,towerRidgeNapM:21.35,towerTopNapM:22,lengthM:+(24.25-TU0).toFixed(2),naveWidthM:[8.55,7.86],towerM:[4.43,4.74]},sources:['https://nl.wikipedia.org/wiki/Hervormde_kerk_(Kollumerzwaag)','https://monumentenregister.cultureelerfgoed.nl/monumenten/23747','https://commons.wikimedia.org/wiki/Category:Hervormde_kerk,_Kollumersweach','https://www.openstreetmap.org/way/49052929','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0079100000358315','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
