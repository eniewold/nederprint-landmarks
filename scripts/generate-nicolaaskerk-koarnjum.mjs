import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Nicolaaskerk Koarnjum (Cornjum): eclectische zaalkerk uit 1873 van Foppe Brouwer, zes raamtraveeën met in de
// twee middelste een pseudo-transept onder een dwarse geveltop met pinakels, een vijfzijdige koorsluiting onder een
// gebroken schild en een half ingebouwde westtoren van drie verjongende geledingen met een achtkante ingesnoerde spits.
// Stelsel: u oost langs de nok (RD 5,4°, nok in het AHN-DSM 5,38°, BAG-zijmuren 5,26 en 5,55°), v noord vanaf de
// as van het schip, u = 0 op RD 181382,6 / 584161,0 (BAG-westgevel van het schip op u 0,25); z boven maaiveld
// NAP +3,7 (3D BAG 3,68, AHN-DTM rond de kerk 3,4..4,2 op een lage, grotendeels afgegraven terp).
// Aan het eind verschoven naar het midden van het schip (u 13,5).
const slug='nicolaaskerk-koarnjum',B=-.3,NAP=3.7,ANG=5.4*Math.PI/180,U0=13.5,VAX=-.13;
const P0=[181382.6,584161],C=Math.cos(ANG),S_=Math.sin(ANG);
const O=[+(P0[0]+U0*C-VAX*S_).toFixed(3),+(P0[1]+U0*S_+VAX*C).toFixed(3)],axis=[+C.toFixed(6),+S_.toFixed(6)];
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op de goot E langs de muur p→q ligt (veelhoek linksom) en door het punt top gaat: z = a u + b v + c.
const hipPlane=(p,q,E,top)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l],d=(top[0]-p[0])*-n[0]+(top[1]-p[1])*-n[1],K=(top[2]-E)/d;
  return [-K*n[0],-K*n[1],E+K*(n[0]*p[0]+n[1]*p[1])]};
// Verschuif elke zijde van een convexe veelhoek (linksom) met d[i] naar buiten en snijd de nieuwe zijden.
const offset=(poly,d)=>{const m=poly.length,L=poly.map((p,i)=>{const q=poly[(i+1)%m],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy),n=[dy/l,-dx/l];return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t:[dx/l,dy/l]}});
  return poly.map((_,i)=>{const a=L[(i+m-1)%m],b=L[i],den=a.t[0]*b.t[1]-a.t[1]*b.t[0],s=((b.p[0]-a.p[0])*b.t[1]-(b.p[1]-a.p[1])*b.t[0])/den;return [a.p[0]+a.t[0]*s,a.p[1]+a.t[1]*s]})};
const ring=(poly,z)=>poly.map(([x,y])=>[x,y,z]);
// Kraag van 45° tot `out` buiten de muren met d = 1, bovenkant op z (gootlijst, borstwering, torenlijsten).
const collar=(poly,d,z,out,top=.15)=>{const lip=offset(poly,d.map(k=>out*k));return hull([...ring(poly,z-out-.3),...ring(lip,z-.3),...ring(lip,z+top-.3),...ring(poly,z+top-.3)])};

// Schip: zijmuren v -4,6 en 4,6 (BAG -4,73 en 4,47 rond de as v -0,13), westgevel u 0,25, vijfzijdige koorsluiting
// als halve tienhoek: schuine zijden van u 23,15 naar (26,05, ±3,75) en (27,6, ±1,55), oostvlak op u 27,6 (BAG).
// Goot NAP +12,45 op de muren (AHN-DSM 12,5 op de gootlijst 0,3 m buiten de muur, 3D BAG 12,55), nok NAP +16,45
// (DSM 16,4..16,5 over de hele lengte, 3D BAG 16,50), helling daarmee 0,87 (41°, DSM 0,86..0,88 per m aan beide
// kanten). De vier schilden van de koorsluiting gaan door het oosteinde van de nok op u 23,0 (3D BAG 22,9).
const VS=-4.6,VN=4.6,UW=.25,UC=23.15,UE=27.6,E=12.45-NAP,R=16.45-NAP,K=.87;
const nave=[[UW,VS],[UC,VS],[26.05,-3.75],[UE,-1.55],[UE,1.55],[26.05,3.75],[UC,VN],[UW,VN]];
const apex=[23,0,R];
const body=roofed(nave,[[0,K,R],[0,-K,R],...[1,2,3,4,5].map(i=>hipPlane(nave[i],nave[i+1],E,apex))]);
// Gootlijst (gemetselde gootklossen onder een witte bakgoot) rondom, niet langs de westgevel; borstwering met
// cordonlijst van 0,12 m tot 2,4 m boven het maaiveld (foto's zuidzijde, lichte band op de vensterbankhoogte).
const naveCornice=collar(nave,[1,1,1,1,1,1,1,0],E,.4,.35);
const plinth=hull([...ring(offset(nave,[1,1,1,1,1,1,1,0].map(k=>.12*k)),B),...ring(offset(nave,[1,1,1,1,1,1,1,0].map(k=>.12*k)),2.28),...ring(nave,2.4)]);

// Pseudo-transept: de twee middelste raamtraveeën tussen lisenen op u 9,3..9,85 en 16,0..16,55 (BAG, 0,22 m uit de
// muur) dragen aan beide zijden een geveltop onder een dwars zadeldak. Dwarsnok NAP +15,4 (DSM 15,4 dwars over het
// schip op u 13), helling 0,96 (DSM 13,7 en 14,5 op 1,9 en 0,9 m van de nok), dus goot NAP +12,45 op de lisenen.
// De geveltop staat 0,3 m boven het dakvlak en 0,1 m voor de muur, met een aveinkel op een voetstuk tot NAP +16,2
// (DSM 16,1..16,3 boven de geveltoppen); pinakels op de lisenen tot NAP +15,4 (foto's, abacus op +14,1).
const TU=12.925,TR=15.4-NAP,TK=.96;
const cross=roofed(rect(9.6,VS,16.25,VN),[[TK,0,TR-TK*TU],[-TK,0,TR+TK*TU]]);
const gables=[-1,1].map(s=>{const v0=s*(VN+.1),v1=s*(VN-.5);
  return roofed(rect(9.85,Math.min(v0,v1),16,Math.max(v0,v1)),[[TK,0,TR+.3-TK*TU],[-TK,0,TR+.3+TK*TU]])});
const aveinkels=[-1,1].map(s=>prism(rect(TU-.45,Math.min(s*(VN+.1),s*(VN-.8)),TU+.45,Math.max(s*(VN+.1),s*(VN-.8))),TR-.2,16.2-NAP));
const lisenes=[],pinnacles=[];
for(const u of [9.575,16.275])for(const s of [-1,1]){
  lisenes.push(prism(rect(u-.275,Math.min(s*VN,s*(VN+.22)),u+.275,Math.max(s*VN,s*(VN+.22))),B,E));
  const sq=rect(u-.45,Math.min(s*(VN+.35),s*(VN-.55)),u+.45,Math.max(s*(VN+.35),s*(VN-.55)));
  pinnacles.push(prism(sq,E-.3,14.1-NAP),hull([...ring(sq,14.1-NAP),[u,s*(VN-.1),15.4-NAP]]));
}

// Toren: vierkant van 4,1 m (BAG: westzijde u -1,47, v -2,17..1,93 rond de as), half ingebouwd tot u 2,63.
// Drie geledingen die verjongen: 4,1 / 3,85 / 3,6 m (frontale telefoto, geschaald op de 4,1 m van de BAG en de
// nok van het schip), met cordonlijsten op NAP +9,4 en +18,2 (foto's) en een hoofdlijst op consoles tot NAP +22,6
// die 0,45 m uitsteekt (DSM 22,4..23,0 boven de toren, 3D BAG 22,4..22,7). Daarboven de achtkante ingesnoerde
// spits: 2,7 m over de vlakken op de lijst, in 0,9 m ingesnoerd tot 1,9 m, en een naald tot NAP +30,6 (telefoto:
// spits 7,8 m boven de lijst; DSM 33,2 is de windwijzer). Bol, kruis en haan weggelaten.
const XU=.58,XV=0,sq=(h)=>rect(XU-h,XV-h,XU+h,XV+h);
const H1=2.05,H2=1.925,H3=1.8,Z1=9.4-NAP,Z2=18.2-NAP,Z3=22.6-NAP;
const stage1=prism(sq(H1),B,Z1),stage2=prism(sq(H2),B,Z2),stage3=prism(sq(H3),B,Z3-.4);
const band=(h,z,lip,t=.15)=>hull([...ring(sq(h),z-lip-t),...ring(sq(h+lip),z-t),...ring(sq(h+lip),z),...ring(sq(h),z)]);
const bands=[band(H1,Z1,.15),band(H2,Z2,.2),band(H3,Z3,.45,.3)];
const oct=(a)=>circle([XU,XV],a/Math.cos(Math.PI/8),8,Math.PI/8);
const SB=Z3,SI=SB+.9,TIP=30.6-NAP;
const skirt=hull([...ring(oct(1.35),SB-.05),...ring(oct(.95),SI)]);
const needle=hull([...ring(oct(.95),SI),[XU,XV,TIP]]);

let solid=union([body,naveCornice,plinth,cross,...gables,...aveinkels,...lisenes,...pinnacles,stage1,stage2,stage3,...bands,skirt,needle]);

// Blinde nis met een spitse kop (51°): c is het midden op de gevel, n de uitwendige normaal, w de breedte,
// z0..z1 de hoogte en depth de diepte de muur in.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.4,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.25*r],[0,z1],[-r,z1-1.25*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const unit=(p,q)=>{const dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);return [dy/l,-dx/l]};
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
const cuts=[];
// Zes raamtraveeën met gietijzeren spitsboogvensters (1,3 m): twee in het westdeel, twee in het pseudo-transept en
// twee in het oostdeel, die hoger zijn (foto's zuidoost en noordwest); in de geveltop een klein spitsboogvenster.
for(const s of [-1,1]){const n=[0,s];
  for(const u of [4.3,7.4,11.4,14.45])cuts.push(niche([u,s*VN],n,1.3,2.7,6.9));
  for(const u of [18.3,21.3])cuts.push(niche([u,s*VN],n,1.3,2.7,7.2));
  cuts.push(niche([TU,s*(VN+.1)],n,.6,E+.8,E+2.1,.3));
}
// Koorsluiting: een venster in elk eerste schuin vlak, drie blinde vensters in de oostelijke vlakken.
for(const [i,j] of [[1,2],[5,6],[2,3],[4,5],[3,4]]){const p=nave[i],q=nave[j];cuts.push(niche(mid(p,q),unit(p,q),1.3,2.7,7.2))}
// Toren west: ingang met spitsbogig bovenlicht, daarboven in de tweede geleding twee lancetvensters boven elkaar
// (foto noordwest); galmgaten als gepaarde spitsbogen onder één boog in de derde geleding aan vier zijden.
const W=[-1,0];
cuts.push(niche([XU-H1,XV],W,1.4,0,3.2,.4),niche([XU-H2,XV],W,1,9.75-NAP,12.9-NAP),niche([XU-H2,XV],W,.7,13.7-NAP,15.2-NAP));
for(const [n,c] of [[W,[XU-H3,XV]],[[1,0],[XU+H3,XV]],[[0,1],[XU,XV+H3]],[[0,-1],[XU,XV-H3]]])cuts.push(niche(c,n,1.5,18.5-NAP,20.7-NAP,.4));
solid=solid.subtract(union(cuts)).translate([-U0,0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Nicolaaskerk Koarnjum',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:[[-12,-5.4],[-6,-5.4],[0,-5.4],[6,-5.4],[11,-5.4],[-12,5.4],[-6,5.4],[0,5.4],[6,5.4],[11,5.4],[15,0]],replacesBuildings:['NL.IMBAG.Pand.0081100000003369'],description:'Zaalkerk uit 1873 met pseudo-transept onder dwarse geveltoppen, vijfzijdige koorsluiting en half ingebouwde westtoren met achtkante ingesnoerde spits; oorsprong midden in het schip, X-as oost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:12.45,naveRidgeNapM:16.45,transeptRidgeNapM:15.4,towerCorniceNapM:22.6,spireTipNapM:30.6,lengthM:+(UE+1.47).toFixed(2),naveWidthM:+(VN-VS).toFixed(2),towerM:[2*H1,2*H1]},sources:['https://nl.wikipedia.org/wiki/Nicolaaskerk_(Cornjum)','https://fy.wikipedia.org/wiki/Nikolaastsjerke_(Koarnjum)','https://monumentenregister.cultureelerfgoed.nl/monumenten/515445','https://commons.wikimedia.org/wiki/Category:Nicolaaskerk_(Koarnjum)','https://www.wikidata.org/wiki/Q7478386','https://www.openstreetmap.org/way/302239841','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0081100000003369','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
