import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Thomaskerk in Waaxens (Noardeast-Fryslân), Tsjessenswei 6, rijksmonumenten 38733 (kerk) en 38734 (toren): vroeg-
// gotische bakstenen zaalkerk op de terp, met een oudere westelijke kern uit de 12e eeuw en een oostelijk deel uit de 14e-
// 15e eeuw met een driezijdige sluiting onder een schilddak; lisenen tussen de traveeën, spitsboogvensters (in 1962-63 in
// oude vorm hersteld). In de westgevel ingebouwde toren (restant van een gereduceerd westwerk) die boven het schipdak
// uitkomt, met een zadeldak tussen twee topgevels met een pinakel op de top (register, Reliwiki, Wikipedia, foto's Commons
// 2010-2024 en RCE 1960-1970, AHN, 3D BAG).
// Gebouwstelsel: u langs de as naar het koor (14,5 graden in RD: de schipnok in de 3D BAG loopt op 14,6 graden, de
// langsmuren van BAG-pand 0058100000201024 op 15,2 en 12,9: het schip wordt naar het oosten 0,65 m smaller), v 90 graden
// linksom (naar het noorden), (u, v) = (0, 0) op RD 190496,6, 596834,8 op de nok, wat ook de oorsprong van het model is.
// Alle hoogtes in NAP; het maaiveld rond de kerk ligt op de terp op NAP +5,0 tot 5,3 (AHN dtm_05m; aan de oostkant
// 4,7 tot 4,9); het model staat op NAP +5,1.
const slug='thomaskerk-waaxens',deg=14.5,rad=deg*Math.PI/180,O=[190496.6,596834.8],G0=5.1,B=G0-.3;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Vlak z = a u + b v + c door drie punten.
const plane3=(p,q,r)=>{const m=[[p[0],p[1],1],[q[0],q[1],1],[r[0],r[1],1]],z=[p[2],q[2],r[2]];
  const det=(M)=>M[0][0]*(M[1][1]*M[2][2]-M[1][2]*M[2][1])-M[0][1]*(M[1][0]*M[2][2]-M[1][2]*M[2][0])+M[0][2]*(M[1][0]*M[2][1]-M[1][1]*M[2][0]);
  const D=det(m);return [0,1,2].map(k=>det(m.map((row,i)=>row.map((x,j)=>j===k?z[i]:x)))/D)};
const ring3=(poly,z)=>poly.map(([x,y])=>[x,y,z]);

// Schip en koor (BAG): westmuur op u = -9,5, zuidmuur van v = -3,93 (west) tot -3,71 (u = 6,84), noordmuur van 4,08 tot
// 3,62; daarna de driezijdige sluiting met schuine zijden van circa 42 graden naar de oostmuur op u = 9,06 (v = -1,60 tot
// 1,60). Zadeldak uit het AHN (dsm_05m, maximum per 0,5 en 1 m) en de 3D BAG (LoD2.2): nok op NAP +15,45 (AHN 15,4-15,6,
// 3D BAG 15,34-15,49) boven v = 0, helling 1,62 (58,3 graden; AHN 1,60-1,65, 3D BAG 56,6-57,3), goot op NAP +9,4 tot 9,6.
// Het schilddak boven de sluiting heeft drie vlakken van de goot (NAP +9,5) naar het nokeind op u = 6,6 (3D BAG 6,57-6,70;
// oostvlak 67,5 graden, 3D BAG 67,3; AHN 13,2 op u = 7,5).
const UW=-9.5,RIDGE=15.45,K=1.62,EH=9.5;
const A1=[6.84,-3.71],A2=[9.06,-1.60],A3=[9.06,1.60],A4=[6.84,3.62],R=[6.6,0,RIDGE];
const foot=[[UW,-3.93],A1,A2,A3,A4,[UW,4.08]];
const nPlane=[0,-K,RIDGE],sPlane=[0,K,RIDGE];
const eave=(v)=>RIDGE-K*Math.abs(v);
const nave=trim(prism(foot,B,RIDGE+1),[nPlane,sPlane,plane3([...A1,EH],[...A2,EH],R),plane3([...A2,EH],[...A3,EH],R),plane3([...A3,EH],[...A4,EH],R)]);
// Schoorsteen op het noordelijke schipdak (RCE-foto noordgevel, luchtfoto): 0,9 m in het vierkant op u = 2,3, v = 1,3,
// tot 0,4 m boven de nok (op de foto 0,5 m breed, verbreed tot 0,9 m).
const chimney=prism(rect(1.85,.85,2.75,1.75),eave(1.75)-.3,RIDGE+.4);

// Lisenen (BAG-uitsprongen van 0,45 m, 0,47 m breed, verbreed tot 0,9 m; foto's): tot 0,6 m onder de goot met een schuine
// afdekking van 45 graden. Zuid op u = -4,52, -0,93 en 2,82, noord op -4,70, -0,90 en 2,90, aan beide kanten op de hoek
// van de sluiting (u = 6,8), en diagonaal op de twee oostelijke hoeken. Op de zuidgevel tussen deur en dubbel venster een
// ondiepe lisene van 0,6 m breed en 0,3 m diep (foto's zuidzijde).
const wallV=(u,side)=>side<0?-3.93+(u-UW)*(0.22/16.34):4.08-(u-UW)*(0.46/16.34);
// buttress: wandpunt p, buitennormaal n, breedte w, uitsprong d, bovenkant ztop aan de muur.
const buttress=(p,n,w,d,ztop)=>{const l=Math.hypot(n[0],n[1]),nx=n[0]/l,ny=n[1]/l,tx=-ny,ty=nx,pts=[];
  for(const s of [-w/2,w/2])for(const [o,zt] of [[-.3,ztop],[d,ztop-d-.0]]){const x=p[0]+tx*s+nx*o,y=p[1]+ty*s+ny*o;pts.push([x,y,B],[x,y,zt])}
  return hull(pts)};
const BT=eave(3.8)-.6,parts=[];
for(const u of [-4.52,-.93,2.82,6.8])parts.push(buttress([u,wallV(u,-1)],[0,-1],.9,.45,BT));
for(const u of [-4.70,-.90,2.90,6.8])parts.push(buttress([u,wallV(u,1)],[0,1],.9,.45,BT));
parts.push(buttress([-6.85,wallV(-6.85,-1)],[0,-1],.6,.3,BT));
for(const [c,n] of [[A2,[.88,-.47]],[A3,[.88,.47]]])parts.push(buttress(c,n,.9,.5,BT));

// Toren (AHN, 3D BAG, foto's): ingebouwd in het westen van het schip, gelijk met de westgevel, u = -9,5 tot -6,45 en
// v = -1,55 tot 1,55 (3,05 bij 3,1 m; de 3D BAG geeft met de dakgoten 3,8 m breed, de frontale westfoto 0,38 maal de
// schipbreedte). Goot op NAP +17,5 (3D BAG 17,5-17,9), zadeldak met de nok langs de as op NAP +20,75 (AHN 20,6-20,7,
// 3D BAG 20,9), helling 2,10 (64,5 graden). Beide topgevels staan 0,3 m boven het dak, 0,5 m dik, met aanzetblokken van
// 0,9 m op de goothoeken en een pinakel van 0,9 bij 0,5 m tot 0,6 m boven de top.
const TW0=UW,TW1=-6.45,TV=1.55,TE=17.5,TR=20.75,TK=(TR-TE)/TV;
const tower=trim(prism(rect(TW0,-TV,TW1,TV),B,TR+1),[[0,-TK,TR],[0,TK,TR]]);
const towerGables=[];
for(const [a,b] of [[TW0,TW0+.5],[TW1-.5,TW1]]){
  towerGables.push(trim(prism(rect(a,-TV,b,TV),TE-1,TR+1.3),[[0,-TK,TR+.3],[0,TK,TR+.3]]));
  for(const s of [-1,1])towerGables.push(prism(rect(a,s<0?-TV:TV-.9,b,s<0?-TV+.9:TV),TE-.6,TE+.55));
  towerGables.push(prism(rect(a,-.45,b,.45),TR,TR+.9));
}

// Vensters, deuren en galmgaten als blinde nissen met een spitse top van 45 graden.
// niche: breedte langs de gevel, diepte naar binnen vanaf 0,1 m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.35)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  const l=Math.hypot(n[0],n[1]);return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]/l*.1,y+n[1]/l*.1,0])};
const N=[0,1],S=[0,-1],W=[-1,0],cuts=[];
// Zuidgevel (foto's zuid en zuidoost): van west naar oost een klein venster (0,7 m), de deur in een spitsboognis (1,1 m,
// tot 3,0 m), een dubbel venster in een spitsboognis (1,3 m) en spitsboogvensters van 0,9 m op u = -2,7, 0,1, 1,8 en 4,6,
// van 1,8 tot 4,0 m boven het maaiveld.
const sv=(u)=>[u,wallV(u,-1)],nv=(u)=>[u,wallV(u,1)];
cuts.push(niche(...sv(-8.7),.7,G0+1.9,G0+3.6,S),niche(...sv(-7.65),1.1,G0+.05,G0+3.0,S,.4),niche(...sv(-5.75),1.3,G0+1.5,G0+4.0,S));
for(const u of [-2.7,.1,1.8,4.6])cuts.push(niche(...sv(u),.9,G0+1.8,G0+4.0,S));
// Noordgevel (RCE-foto noordgevel): klein spitsboogvenster op u = -7,6, deur in een spitsboognis op -5,8 en één venster op
// 4,4; de middelste traveeën zijn dicht.
cuts.push(niche(...nv(-7.6),.7,G0+1.9,G0+3.6,N),niche(...nv(-5.8),1.2,G0+.05,G0+3.0,N,.4),niche(...nv(4.4),.9,G0+1.8,G0+4.0,N));
// Sluiting: in elk van de drie zijden een spitsboogvenster van 1,1 m, van 1,6 tot 4,0 m boven het maaiveld.
for(const [p,q] of [[A1,A2],[A2,A3],[A3,A4]]){const n=[q[1]-p[1],p[0]-q[0]],l=Math.hypot(...n);
  cuts.push(niche((p[0]+q[0])/2,(p[1]+q[1])/2,1.1,G0+1.6,G0+4.0,[-n[0]/l,-n[1]/l]))}
// Westgevel: klein rondboogvenster onder de toren (0,6 m, 1,7 tot 2,6 m boven het maaiveld); galmgaten van 0,8 m in de
// west-, zuid- en noordgevel van de toren (NAP +15,4 tot 16,6).
cuts.push(niche(UW,0,.6,G0+1.7,G0+2.6,W));
cuts.push(niche(UW,0,.8,15.4,16.6,W),niche((TW0+TW1)/2,-TV,.8,15.4,16.6,S),niche((TW0+TW1)/2,TV,.8,15.4,16.6,N));

const solid=union([nave,chimney,...parts,tower,...towerGables]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,8 m buiten de gevels: langs beide langsmuren, voor de westgevel en rond de sluiting.
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Thomaskerk Waaxens',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-7,-4.6],[-2,-4.5],[3,-4.5],[-7,4.8],[-2,4.7],[3,4.5],[-10.2,-2.5],[-10.2,0],[-10.2,2.5],[8.4,-3.2],[9.8,0],[8.4,3.2]],
  replacesBuildings:['NL.IMBAG.Pand.0058100000201024'],
  description:'Sint-Thomaskerk (12e eeuw, oostdeel en toren 14e-15e eeuw) in Waaxens, Tsjessenswei 6, op de terp: zaalkerk onder een zadeldak van 58 graden met een driezijdige sluiting onder een schilddak, lisenen, spitsboogvensters en deuren als nissen, schoorsteen; in de westgevel ingebouwde toren met zadeldak tussen twee topgevels met pinakels en galmgaten; X langs de as naar het koor (oost-noordoost), Y naar het noordnoordwesten, oorsprong op RD 190496,6, 596834,8 op de nok, op het maaiveld (NAP +5,1).',
  realWorld:{groundNapM:G0,naveRidgeNapM:RIDGE,naveEavesNapM:[+eave(3.93).toFixed(2),+eave(3.62).toFixed(2)],roofPitchDeg:58.3,apseHipPitchDeg:67.5,towerEavesNapM:TE,towerRidgeNapM:TR,towerPinnacleNapM:+(TR+.9).toFixed(2),towerRoofPitchDeg:64.5,churchM:[+(A2[0]-UW).toFixed(2),8.01],towerM:[+(TW1-TW0).toFixed(2),2*TV],built:'12e eeuw, oostdeel 14e-15e eeuw',restored:'1962-1963, 2021-2022',bagBouwjaar:1200,rijksmonument:[38733,38734]},
  sources:['https://reliwiki.nl/index.php/Waaxens,_Tjessensweg_6_-_Thomaskerk','https://nl.wikipedia.org/wiki/Waaxens_(Noardeast-Frysl%C3%A2n)','https://monumentenregister.cultureelerfgoed.nl/monumenten/38733','https://monumentenregister.cultureelerfgoed.nl/monumenten/38734','https://commons.wikimedia.org/wiki/Category:Sint-Thomaskerk_(Waaksens,_Noardeast-Frysl%C3%A2n)','https://www.openstreetmap.org/way/274379530','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0058100000201024','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
