// Sint-Petrus' Bandenkerk, Dorpstraat 78, Heer (Maastricht).
// Neoromaanse kruisbasiliek van Caspar Franssen (eerste steen 1903, gewijd 1905), rijksmonument 506637. Baksteen met
// lisenen en rondboogfriezen, leien daken. Dubbeltorenfront aan de Dorpstraat (oostzijde, liturgisch west) met
// vierzijdige tentspitsen, een ronde traptoren aan de noordtoren en een veelhoekige doopkapel (nu Mariakapel) aan de
// zuidtoren; driebeukig schip met lichtbeuk en lessenaarsdaken op de zijbeuken, schoorwanden op de zijbeukdaken,
// transept met topgevels en hoeksteunberen, halfronde apsis met twee kleine apsiden aan de zijbeuken, sacristie met
// schilddak aan de zuidkant en een plat bergingsgebouwtje aan de noordkant van het koor.
// Bouwstelsel (u, v): u langs de nok naar de torens (10,67 graden rechtsom van RD-oost, BAG-gevels en 3D BAG-dakvlakken),
// v naar het noorden; (0, 0) op RD 178930 / 316795 (onder de nok). Hoogtes boven maaiveld NAP +57,3 m (AHN-DTM rond de
// kerk); de onderkant ligt op -0,6 m. Contour uit de BAG, dakvlakken (nok 20,87 m, helling 0,99; zijbeuken 0,57;
// transeptnok op u = -4,53; apsiskegels) uit de 3D BAG (LoD2.2) en AHN dsm_05m, torens en spitsen uit het DSM en de
// 3D BAG, traptoren, doopkapel, schoorwanden, vensters, portalen en dakkapellen uit Commons-foto's.
import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='sint-petrus-banden-maastricht',B=-.6,G=57.3;
const TH=-10.67*Math.PI/180,EX=[Math.cos(TH),Math.sin(TH)],P0=[178930,316795],U0=2.5;
const O=[+(P0[0]+U0*EX[0]).toFixed(2),+(P0[1]+U0*EX[1]).toFixed(2)];
// z <= a u + b v + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z=50,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// blinde nis met spitse (rondboog benaderende) top: c op het geveloppervlak, n buitennormaal, van z0 tot de top z1
const niche=([cu,cv],[nu,nv],w,z0,z1,depth=.35)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const r=w/2,t=[-nv,nu],p=[];for(const [a,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[-r,z1-1.2*r],[0,z1]])for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// halve kegel of halve piramide: punten van de voet op zEave, top boven het middelpunt c op zTop
const halfCone=(c,r,zWall,zTop,sign,n=32,dirU=true)=>{const pts=[];for(let k=0;k<=n;k++){const a=Math.PI*k/n,x=r*Math.sin(a)*sign,y=-r*Math.cos(a);pts.push(dirU?[c[0]+x,c[1]+y]:[c[0]+y,c[1]+x])}
  const wall=prism(pts,B,zWall),roof=hull([...pts.map(([a,b])=>[a,b,zWall]),[c[0],c[1],zTop]]);return union([wall,roof])};

// Schip en koor: muren op v = ±5,25, nok 20,87 m (NAP +78,2), helling 0,99 (45 graden), goot 15,67 m; westgevel boven
// de apsis op u = -19,2, voorgevel tussen de torens op u = 28,0.
const RN=20.87,K=.99,W=5.25;
const nave=roofed(rect(-19.2,-W,28.0,W),[[0,-K,RN],[0,K,RN]]);
// Zijbeuken met lessenaarsdak z = 13,57 - 0,57|v| tot de buitenmuren (BAG v = 10,65 en -10,38), van de westmuur bij de
// kleine apsiden (u = -18,9) tot de torens.
const aisleN=roofed(rect(-18.9,W-.2,21.8,10.65),[[0,-.57,13.57]]);
const aisleS=roofed(rect(-18.9,-10.38,21.8,-W+.2),[[0,.57,13.57]]);
// Transept van u = -9,83 tot 0,77, nok op u = -4,53 even hoog als het schip, topgevels op v = 14,55 en -14,73.
const UT=-4.53,TW=5.3;
const transept=roofed(rect(UT-TW,-14.73,UT+TW,14.55),[[-K,0,RN+K*UT],[K,0,RN-K*UT]]);
// Hoeksteunberen van de transeptgevels (1,0 x 1,0 m, afzaat onder 45 graden tot 12,5 m).
const tButtress=(u0,u1,v,s)=>{const q=[];for(const u of [u0,u1])q.push([u,v-.3*s,B],[u,v+s,B],[u,v+s,11.5],[u,v-.3*s,12.8]);return hull(q)};
const tbs=[];for(const [v,s] of [[14.55,1],[-14.73,-1]])tbs.push(tButtress(UT-TW,UT-TW+1.0,v,s),tButtress(UT+TW-1.0,UT+TW,v,s));

// Torens: vierkant 6,3 m (BAG-voorgevel u = 27,8, buitengevels gelijk met de zijbeuken), midden u = 24,65 en
// v = 7,45 / -7,2; romp tot 31,0 m met hoeklisenen van 0,9 m (0,3 m voor de gevel), kroonlijst op een kraag van
// 45 graden tot 31,45 m, vierzijdige tentspits (3D BAG-helling 2,7-2,9) van 32,0 m tot de top op 42,0 m (NAP +99,3).
const T=3.15,TU=24.65,TOW=[7.45,-7.2],towers=[];
for(const tv of TOW){
  towers.push(prism(rect(TU-T,tv-T,TU+T,tv+T),B,31.0));
  for(const su of [-1,1])for(const sv of [-1,1]){const cu=TU+su*(T-.3),cv=tv+sv*(T-.3);towers.push(prism(rect(cu-.6,cv-.6,cu+.6,cv+.6).map(([a,b])=>[a,b]),B,31.0))}
  const sq=(h)=>[[TU-h,tv-h],[TU+h,tv-h],[TU+h,tv+h],[TU-h,tv+h]];
  towers.push(hull([...sq(T).map(([a,b])=>[a,b,31.0]),...sq(3.6).map(([a,b])=>[a,b,31.45]),...sq(3.6).map(([a,b])=>[a,b,32.0])]));
  towers.push(hull([...sq(3.6).map(([a,b])=>[a,b,32.0]),[TU,tv,42.0]]));
}
// Ronde traptoren tegen de noordtoren (BAG: middelpunt u = 23,6, v = 11,0, straal 1,2 m), kegeldak van 21,0 tot 24,5 m.
const turret=union([prism(circle([23.6,11.0],1.2,24),B,21.0),hull([...circle([23.6,11.0],1.2,24).map(([a,b])=>[a,b,21.0]),[23.6,11.0,24.5]])]);
// Veelhoekige doopkapel (nu Mariakapel) tegen de zuidtoren: halve achthoek met straal 2,2 m, muren tot 4,5 m, dak
// tot 6,3 m tegen de toren (DSM 6,0-6,2; staat niet in de BAG-contour).
const chapelPts=[0,45,90,135,180].map(a=>[TU+2.2*Math.cos(a*Math.PI/180),-10.3-2.2*Math.sin(a*Math.PI/180)]);
const chapel=union([prism(chapelPts,B,4.5),hull([...chapelPts.map(([a,b])=>[a,b,4.5]),[TU,-10.3,6.3]])]);
// Middenrisaliet met hoofdportaal: 0,7 m voor de torens (BAG u = 28,5), tot 13,5 m met een afzaat van 45 graden.
const risalit=hull([[27.8,-4.05,B],[28.5,-4.05,B],[28.5,-4.05,13.5],[27.8,-4.05,14.2],[27.8,4.3,B],[28.5,4.3,B],[28.5,4.3,13.5],[27.8,4.3,14.2]]);

// Apsis: halve cirkel met straal 4,45 m om u = -19,0 (BAG), muur tot 12,45 m, kegeldak met helling 1,0 tot 16,9 m
// (3D BAG); kleine apsiden aan de zijbeuken (straal 2,45 en 2,3 m) met kegeldak van 5,9 tot 8,3 m.
const apse=union([halfCone([-19.0,0],4.45,12.45,16.9,-1),prism(rect(-19.0,-4.45,-18.6,4.45),B,12.45)]);
const apseN=halfCone([-18.9,7.5],2.45,5.9,8.3,-1,24),apseS=halfCone([-18.85,-7.4],2.3,5.9,8.2,-1,24);
// Sacristie met verdieping aan de zuidkant van het koor: BAG u = -20,05..-9,65, v = -16,3..-10,38, zadeldak met nok
// op v = -13,0 (10,2 m, helling 0,97) en een schild op het westen.
const sacristy=roofed(rect(-20.05,-16.3,-9.65,-10.2),[[0,-.97,10.2-.97*13.0],[0,.97,10.2+.97*13.0],[.97,0,7.3+.97*20.05]]);
// Plat bergingsgebouwtje ten noorden van het koor (3D BAG: 3,24 m).
const shed=prism(rect(-14.4,10.4,-9.83,14.2),B,3.24);
// Schoorwanden op de zijbeukdaken midden tussen transept en torens (Commons-foto's, DSM-piek u = 10..11): 0,9 m dik,
// van de lichtbeuk (13,8 m) onder 43 graden naar een pijler 0,65 m buiten de zijbeukmuur (8,2 m).
const shores=[];for(const s of [1,-1]){const vi=s*W,vo=s>0?11.3:-11.03;const q=[];for(const u of [9.85,10.75])q.push([u,vi,B],[u,vi,13.8],[u,vo,8.2],[u,vo,B]);shores.push(hull(q))}

// Dakkapellen (Commons-foto's): drie op elk schipdakvlak, één op elk transeptdakvlak per arm.
const dormers=[];
const dormerV=(c,s)=>hull([[c-.55,s*3.8,16.9],[c+.55,s*3.8,16.9],[c-.55,s*3.8,18.4],[c+.55,s*3.8,18.4],[c,s*3.8,19.0],[c-.55,s*1.4,18.4],[c+.55,s*1.4,18.4],[c,s*1.4,19.0]]);
const dormerU=(c,s)=>hull([[UT+s*3.8,c-.55,16.9],[UT+s*3.8,c+.55,16.9],[UT+s*3.8,c-.55,18.4],[UT+s*3.8,c+.55,18.4],[UT+s*3.8,c,19.0],[UT+s*1.4,c-.55,18.4],[UT+s*1.4,c+.55,18.4],[UT+s*1.4,c,19.0]]);
for(const s of [1,-1]){for(const c of [-14.5,5.5,16.0])dormers.push(dormerV(c,s));for(const c of [10.3,-10.5])dormers.push(dormerU(c,s))}

let solid=union([nave,aisleN,aisleS,transept,...tbs,...towers,turret,chapel,risalit,apse,apseN,apseS,sacristy,shed,...shores,...dormers]);

// Vensters en portalen als blinde nissen.
const cuts=[];
for(const s of [1,-1]){const wa=s>0?10.65:-10.38;
  for(const u of [3.4,7.2,13.6,17.8])cuts.push(niche([u,wa],[0,s],1.4,1.8,5.6)); // zijbeuken, twee per travee
  for(const u of [4.6,6.5,15.0,16.9,-15.3,-13.3])cuts.push(niche([u,s*W],[0,s],1.1,11.4,14.6)); // lichtbeuk
  const tv=s>0?14.55:-14.73;for(const u of [UT-1.7,UT+1.7])cuts.push(niche([u,tv],[0,s],1.4,3.6,9.0)); // transeptgevel
  cuts.push(niche([UT,tv],[0,s],2.2,10.2,13.0),niche([UT,tv],[0,s],0.9,15.0,17.4)); // roosvenster en geveltop
}
for(const u of [-16.6,-12.6])cuts.push(niche([u,10.65],[0,1],1.2,1.8,5.4)); // noordbeuk bij het koor
for(const u of [-18.3,-15.4,-12.4])cuts.push(niche([u,-16.3],[0,-1],1.0,1.4,4.4)); // sacristie
for(const a of [-60,-30,0,30,60]){const r=a*Math.PI/180;cuts.push(niche([-19.0-4.45*Math.cos(r),4.45*Math.sin(r)],[-Math.cos(r),Math.sin(r)],1.1,4.6,9.4))} // apsis
for(const [c,r] of [[[-18.9,7.5],2.45],[[-18.85,-7.4],2.3]])cuts.push(niche([c[0]-r,c[1]],[-1,0],0.9,2.0,4.4)); // kleine apsiden
// Voorgevel: hoofdportaal, twee hoge vensters en roosvenster in het risaliet, venster in de geveltop, torenportalen.
cuts.push(niche([28.5,0.12],[1,0],2.4,0,4.8,.45),niche([28.5,-1.2],[1,0],1.1,6.4,10.6),niche([28.5,1.45],[1,0],1.1,6.4,10.6),niche([28.5,0.12],[1,0],1.8,11.0,13.2),niche([28.0,0.12],[1,0],0.9,15.8,18.0));
// Torens: portaal aan de straat, vensters per geleding, galmgaten in paren op alle vier zijden.
for(const tv of TOW){const outer=tv>0?1:-1;
  cuts.push(niche([TU+T,tv],[1,0],1.6,0,3.8,.45));
  for(const [nu,nv,cu,cv] of [[1,0,TU+T,tv],[0,outer,TU,tv+outer*T],[-1,0,TU-T,tv],[0,-outer,TU,tv-outer*T]]){
    const along=(d)=>nu?[cu,cv+d]:[cu+d,cv];
    for(const d of [-1.0,1.0]){cuts.push(niche(along(d),[nu,nv],1.0,25.6,29.2));if(nv!==-outer&&!(tv>0&&nv===outer&&d<0)){cuts.push(niche(along(d),[nu,nv],0.8,19.6,22.0));if(nu!==-1)cuts.push(niche(along(d),[nu,nv],0.8,12.4,14.8))}}
  }
}
solid=solid.subtract(union(cuts)).translate([-U0,0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
const S=(u,v)=>[+(u-U0).toFixed(2),+v.toFixed(2)];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:"Sint-Petrus' Bandenkerk Heer",origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.3,
  groundSamplePoints:[S(29.3,-7.2),S(29.3,0),S(29.3,7.4),S(15,11.5),S(5,11.5),S(-17,11.4),S(-24.3,0),S(-21,-13),S(-15,-17.2),S(-4.5,-15.6),S(7,-11.2),S(18,-11.2)],
  replacesBuildings:['NL.IMBAG.Pand.0935100000037888'],
  description:"Neoromaanse kruisbasiliek (Caspar Franssen, 1903-1905) met dubbeltorenfront, traptoren, doopkapel, transept, apsis met twee kleine apsiden en sacristie; oorsprong midden op de as op maaiveld, +X langs de nok naar het torenfront (oost).",
  realWorld:{groundNapM:G,ridgeNapM:78.2,eavesNapM:73.0,aisleEavesNapM:64.8,towerCorniceNapM:89.3,towerSpireTopNapM:99.3,apseRoofTopNapM:74.2,lengthM:52.0,widthM:31.3},
  sources:["https://nl.wikipedia.org/wiki/Sint-Petrus'_Bandenkerk_(Maastricht)","https://commons.wikimedia.org/wiki/Category:Sint-Petrus'_Bandenkerk_(Heer,_Maastricht)",'https://monumentenregister.cultureelerfgoed.nl/monumenten/506637','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000037888','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
