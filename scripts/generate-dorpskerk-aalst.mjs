import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Dorpskerk (Hervormde kerk, Maria en Sint-Antoniuskerk) in Aalst, gemeente Zaltbommel (Kerkstraat 1), rijksmonumenten
// 10070 (kerk) en 10071 (toren). Eenbeukige, gepleisterde dorpskerk: toren en noordmuur van het schip mogelijk 12e-eeuws
// (tufsteen), driezijdig gesloten koor 15e eeuw, zuidmuur vernieuwd in 1922; toren met tentdak en vier klokkenkapellen. Aan de
// zuidkant een consistorie onder een afgeknot schilddak met een tussenlid naar het schip. Alles is één BAG-pand: 0297100000001352
// (BAG-bouwjaar 1900).
// Stelsel: u langs de nok naar het koor (RD 13,0°, uit de nok en goten in AHN en 3D BAG en beide langsmuren in de BAG), v naar
// het noordnoordwesten, u = 0 / v = 0 op RD 136974,865 / 421538,585 (op de noklijn); z boven NAP +3,45, het maaiveld aan de
// noordkant en voor de toren (AHN-DTM 3,37..3,57; zuidkant en consistorie 3,85..3,94, achter het koor 3,16..3,28).
const slug='dorpskerk-aalst',B=-.3,NAP=3.45,O=[136974.865,421538.585],axis=[.97437,.22495];
const nap=z=>z-NAP;
// Dakvlakken als z_NAP <= a u + b v + c.
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-(c-NAP)/n)}return s};
const zr=(planes,u,v)=>Math.min(...planes.map(([a,b,c])=>a*u+b*v+c))-NAP;
// Vlak door de gootlijn p→q (linksom) op hoogte z0 met helling k naar binnen.
const slope=([pu,pv],[qu,qv],z0,k)=>{const L=Math.hypot(qu-pu,qv-pv),ni=[-(qv-pv)/L,(qu-pu)/L];return [k*ni[0],k*ni[1],z0-k*(pu*ni[0]+pv*ni[1])]};

// Schip en koor (BAG): langsmuren op v = ±4,06 (BAG -4,0 en 4,12), westgevel achter de toren op u = -10,4, koor vanaf u = 11,93
// driezijdig gesloten met de oostzijde op u = 15,15 (BAG v -1,77..2,38, hier symmetrisch ±2,07). Zadeldak: nok NAP +13,30 op
// v = 0 (AHN-vlakfit 13,30, 3D BAG 13,24..13,28), beide dakvlakken 49,2° (AHN 49,4 en 49,0°, 3D BAG 48,4 en 49,1°), goten
// NAP +8,6 (AHN, 3D BAG 8,55..8,7). Koorsluiting: drie schilden van 51° met de goot op NAP +8,6 (AHN 52,3 en 49,9°, 3D BAG
// 50,0..51,4°), de top op u = 11,4 (3D BAG 11,55).
const K=1.158,RIDGE=13.30,EAV=8.6,W=4.06,HE=2.07;
const NAVE_PL=[[0,-K,RIDGE],[0,K,RIDGE]];
const SW=[-10.4,-W],C1=[11.93,-W],C2=[15.15,-HE],C3=[15.15,HE],C4=[11.93,W],NW=[-10.4,W];
const CHOIR_PL=[...NAVE_PL,slope(C1,C2,EAV,1.23),slope(C2,C3,EAV,1.23),slope(C3,C4,EAV,1.23)];
const nave=roofed(rect(-10.5,-W,12.0,W),NAVE_PL);
const choir=roofed([C1,C2,C3,C4],CHOIR_PL);
// Goten: 0,4 m overstek met een kraag van 50° eronder, langs de langsgevels en de koorsluiting.
const eave=([a0,a1],[b0,b1],planes,{d=.4,e0=.4,e1=.4,drop=1.1}={})=>{const L=Math.hypot(b0-a0,b1-a1),t=[(b0-a0)/L,(b1-a1)/L],n=[t[1],-t[0]],p=[];
  for(const [x0,y0] of [[a0-t[0]*e0,a1-t[1]*e0],[b0+t[0]*e1,b1+t[1]*e1]]){const x=x0-n[0]*.05,y=y0-n[1]*.05,zi=zr(planes,x,y),xo=x0+n[0]*d,yo=y0+n[1]*d,zo=zr(planes,xo,yo);
    p.push([x,y,zi-drop],[x,y,zi],[xo,yo,zo],[xo,yo,zo-.15])}return hull(p)};
const eaves=[eave(SW,C1,NAVE_PL,{e0:0,e1:.15}),eave(C4,NW,NAVE_PL,{e0:.15,e1:0}),eave(C1,C2,CHOIR_PL,{e0:.15,e1:.2}),eave(C2,C3,CHOIR_PL,{e0:.2,e1:.2}),eave(C3,C4,CHOIR_PL,{e0:.2,e1:.15})];
// Steunberen op de hoeken van de koorsluiting (foto's uit het noordoosten en zuidoosten): 1,0 m breed, onderste deel 0,8 m
// diep tot NAP +6,2, bovenste deel 0,45 m diep tot NAP +8,0, met schuine afdekkingen; richting langs de bissectrice.
const norm=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const outN=(p,q)=>norm([q[1]-p[1],-(q[0]-p[0])]);
const buttress=(c,dir)=>{const t=[-dir[1],dir[0]],pts=[],r=.5;
  const ring=(d,z)=>{for(const s of [-r,r])pts.push([c[0]+t[0]*s+dir[0]*d,c[1]+t[1]*s+dir[1]*d,z])};
  ring(-.3,B);ring(.8,B);ring(.8,nap(6.2));ring(.45,nap(6.65));ring(-.3,nap(6.65));
  const low=hull(pts);pts.length=0;ring(-.3,nap(6.0));ring(.45,nap(6.0));ring(.45,nap(8.0));ring(-.3,nap(8.6));return union([low,hull(pts)])};
const bis=(a,b)=>norm([a[0]+b[0],a[1]+b[1]]);
const buttresses=[buttress(C1,bis([0,-1],outN(C1,C2))),buttress(C2,bis(outN(C1,C2),[1,0])),buttress(C3,bis([1,0],outN(C3,C4))),buttress(C4,bis(outN(C3,C4),[0,1]))];

// Toren (BAG u -14,91..-10,34, v -2,58..2,81, 4,6 bij 5,4 m): gepleisterde schacht tot de goot op NAP +15,8 (AHN 15,8..16,3
// op de overstek, 3D BAG 15,6..15,9) met een overstek van 0,3 m op een kraag van 45°, tentdak tot NAP +21,3 (3D BAG 21,27,
// AHN-DSM 21,1 op 0,25 m van de top; vlakfit 64..66° over de korte en 59..70° over de lange zijden); op elk dakvlak een
// klokkenkapel met zadeldakje (foto's). Het windvaantje met bol op de top is te dun en weggelaten.
const TU0=-14.91,TU1=-10.34,TV0=-2.58,TV1=2.81,TC=[(TU0+TU1)/2,(TV0+TV1)/2];
const trect=d=>rect(TU0+d,TV0+d,TU1-d,TV1-d);
const tring=(d,z)=>trect(d).map(([u,v])=>[u,v,z]);
const KL=nap(15.8),TOP=nap(21.3);
const tower=union([prism(trect(0),B,KL-.3),hull([...tring(0,KL-.6),...tring(-.3,KL-.3)]),prism(trect(-.3),KL-.31,KL)]);
const tentdak=hull([...tring(-.3,KL-.01),[TC[0],TC[1],TOP]]);
// Klokkenkapellen: 1,0 m breed, voorgevel in het muurvlak van de toren, wangen tot NAP +17,0, nok NAP +17,5.
const dormer=(c,n)=>{const t=[-n[1],n[0]],pts=[];for(const d of [0,-1.8])for(const s of [-.5,.5])pts.push([c[0]+t[0]*s+n[0]*d,c[1]+t[1]*s+n[1]*d,KL-.05],[c[0]+t[0]*s+n[0]*d,c[1]+t[1]*s+n[1]*d,nap(17.0)]);
  for(const d of [0,-1.8])pts.push([c[0]+n[0]*d,c[1]+n[1]*d,nap(17.5)]);return hull(pts)};
const dormers=[dormer([TU0,TC[1]],[-1,0]),dormer([TU1,TC[1]],[1,0]),dormer([TC[0],TV0],[0,-1]),dormer([TC[0],TV1],[0,1])];

// Consistorie (BAG u 0,65..10,34, v -14,87..-6,59): afgeknot schilddak met plat op NAP +10,18 (AHN 10,1..10,2, 3D BAG
// 10,10..10,19); dakvlakken uit de AHN-vlakfit: west 49,8° met de goot op NAP +6,74, oost 49,9° (goot 7,5..7,8 op de scheve
// oostgevel), zuid 49,6° (goot 7,04), noord 49,7° (goot 7,0; 3D BAG 49,8°). Overstek 0,3 m op een kraag.
const CONS=[[.65,-14.87],[10.02,-14.84],[10.34,-6.68],[.68,-6.59]];
const CONS_PL=[[1.182,0,5.977],[-1.187,0,19.731],[0,1.174,24.502],[0,-1.18,-.788],[0,0,10.18]];
const cons=roofed(CONS,CONS_PL);
const consEaves=CONS.map((p,i)=>eave(p,CONS[(i+1)%4],CONS_PL,{d:.3,e0:.3,e1:.3,drop:.9}));
// Tussenlid tussen consistorie en schip (BAG u 4,78..7,61): zadeldakje dwars op het schip, nok NAP +8,15 op u = 6,2 (AHN
// 8,0..8,1), 48° (AHN 48,1°), goten NAP +6,6.
const LINK_PL=[[1.11,0,8.15-1.11*6.2],[-1.11,0,8.15+1.11*6.2]];
const link=roofed(rect(4.78,-6.9,7.61,-3.9),LINK_PL);

let solid=union([nave,choir,...eaves,...buttresses,tower,tentdak,...dormers,cons,...consEaves,link]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP, spitse top (rondbogen en rechthoekige vensters
// als spitse nis, want een ronde of vlakke nis zou een overhang geven).
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const dd of [-.5,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const mid=(p,q,s=.5)=>[p[0]+(q[0]-p[0])*s,p[1]+(q[1]-p[1])*s];
const cuts=[];
// Schip: vijf rondboogvensters in de noordmuur, in de zuidmuur een deur bij de toren en vier vensters tot de consistorie;
// in beide schuine koorzijden een groter rondboogvenster (foto's RCE 1960..1990 en Commons 2016..2019; posities geschat).
for(const u of [-6.6,-2.8,1.0,4.8,8.6])cuts.push(niche([u,W],[0,1],1.2,5.3,7.4));
for(const u of [-6.8,-4.4,-2.0,.2])cuts.push(niche([u,-W],[0,-1],1.2,5.5,7.4));
cuts.push(niche([-8.7,-W],[0,-1],1.2,3.6,6.3,.4));
cuts.push(niche(mid(C1,C2),outN(C1,C2),1.4,5.0,7.4),niche(mid(C3,C4),outN(C3,C4),1.4,5.0,7.4));
// Toren: rondboogdeur en een venstertje in de westgevel, op elke zijde een galmgat onder de goot.
cuts.push(niche([TU0,TC[1]],[-1,0],1.4,3.45,6.4,.5),niche([TU0,TC[1]],[-1,0],.6,10.0,11.1,.3));
for(const [c,n] of [[[TU0,TC[1]],[-1,0]],[[TU1,TC[1]],[1,0]],[[TC[0],TV0],[0,-1]],[[TC[0],TV1],[0,1]]])cuts.push(niche(c,n,1.0,13.4,15.2,.35));
// Consistorie: vier vensters in de zuidgevel, drie in de westgevel, twee in de oostgevel.
for(const u of [2.2,4.1,6.5,8.4])cuts.push(niche([u,-14.86],[0,-1],1.1,4.6,6.05,.3));
for(const v of [-8.6,-10.75,-12.9])cuts.push(niche([.66,v],[-1,0],1.1,4.5,5.75,.3));
const eN=outN(CONS[1],CONS[2]);for(const s of [.3,.7])cuts.push(niche(mid(CONS[1],CONS[2],s),eN,1.1,4.6,6.4,.3));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());

// Maaiveldpunten 0,8 m buiten de muren: langs de noordmuur, de zuidmuur van het schip, voor de toren en voor de consistorie.
// Het laagste punt (noordkant en toren, NAP +3,4..3,5) zet de kerk; achter het koor (3,16..3,28) ligt bewust geen punt.
const groundSamplePoints=[[-8,4.86],[-3,4.86],[2,4.86],[7,4.86],[-8,-4.86],[-4,-4.86],[-.5,-4.86],[-15.7,-1.2],[-15.7,1.5],[-12.6,3.6],[2,-15.7],[8,-15.7]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Dorpskerk Aalst',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0297100000001352'],
  description:'Dorpskerk (Hervormde kerk, Maria en Sint-Antoniuskerk) in Aalst (Zaltbommel): eenbeukig schip onder zadeldak met goten op een kraag, driezijdig gesloten koor met schilden en steunberen, rondboogvensters als nissen; westtoren met galmgaten, tentdak en vier klokkenkapellen; consistorie onder een afgeknot schilddak met tussenlid; X langs de nok naar het koor (oostnoordoost), Y naar het noordnoordwesten, oorsprong op RD 136974,865, 421538,585 op de noklijn, z = 0 op NAP +3,45.',
  realWorld:{groundNapM:NAP,groundSouthNapM:3.9,ridgeNapM:RIDGE,eavesNapM:EAV,roofPitchDeg:49.2,choirPitchDeg:50.9,towerEavesNapM:15.8,towerPeakNapM:21.3,
    consistoryEavesNapM:[6.74,7.04,7.0,7.6],consistoryFlatNapM:10.18,linkRidgeNapM:8.15,naveM:[22.3,8.1],choirM:[3.2,8.1],towerM:[4.6,5.4],consistoryM:[9.5,8.3],
    built:'toren en noordmuur schip mogelijk 12e eeuw, koor 15e eeuw, zuidmuur 1922; consistorie nieuw',bagBouwjaar:1900,rijksmonument:[10070,10071]},
  sources:['https://www.reliwiki.nl/index.php/Aalst,_Kerkstraat_1_-_Dorpskerk','https://nl.wikipedia.org/wiki/Hervormde_kerk_(Aalst)',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/10070','https://monumentenregister.cultureelerfgoed.nl/monumenten/10071',
    'https://commons.wikimedia.org/wiki/Category:Maria_en_Sint_Antoniuskerk_(Aalst,_Zaltbommel)','https://www.openstreetmap.org/way/270731982',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0297100000001352','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
