import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Lytse Tsjerke in Ternaard (Noardeast-Fryslân), Nesserwei 6: de voormalige gereformeerde kerk, in 1921 gebouwd naar
// ontwerp van A. Nauta, sinds 2012 de Lytse Tsjerke van de PKN-gemeente, in 2024 buiten gebruik en in 2025 verkocht als
// woonhuis (Reliwiki). Een rechtgesloten zaalkerk met rationalistische details: een zadeldak van 46 graden met een schild
// aan de achterkant, een voorgevel met hoeklisenen en aanzetstukken, een vooruitspringend ingangsrisaliet met een
// puntgevel, gekoppelde rondboogvensters en een rond venster in de top; de langsgevels zijn met lisenen in vijf traveeën
// verdeeld met elk twee smalle rondboogvensters. Achter de kerk een lager zaaltje onder een ongelijk zadeldak, en op de
// oosthoek van het schild een schoorsteen (foto's Reliwiki 2025, AHN, 3D BAG).
// Gebouwstelsel: u langs de as naar de voorgevel aan de Nesserwei (107,7 graden in RD: de langsgevels van BAG-pand
// 0058100000202790 lopen op 107,7 en 107,8 graden, de nok in de 3D BAG op 107,6), v 90 graden linksom (naar het
// westzuidwesten), (u, v) = (0, 0) op RD 193703,31, 599800,62 in het midden van het schip, wat ook de oorsprong van het
// model is. Alle hoogtes in NAP; het maaiveld rond de kerk ligt op NAP +0,9 tot 1,0 (AHN dtm_05m); het model staat op
// NAP +0,95.
const slug='lytse-tsjerke-ternaard',deg=107.7,rad=deg*Math.PI/180,O=[193703.31,599800.62],G0=.95,B=G0-.3;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat vanaf een gootlijn door (u0, v0) met buitennormaal (nu, nv) en goothoogte z0 met helling k naar binnen stijgt.
const eave=(u0,v0,nu,nv,z0,k)=>{const l=Math.hypot(nu,nv),a=-k*nu/l,b=-k*nv/l;return [a,b,z0-a*u0-b*v0]};
// Schip (BAG): langsmuren op v = -4,255 en 4,255 (8,5 m), van de achtergevel op u = -8,95 tot de voorgevel op u = 8,97.
// Dak uit de 3D BAG (LoD2.2) en het AHN: nok op NAP +10,91 (3D BAG 10,91-10,92, AHN 10,7-11,1) boven de as, goot op
// NAP +6,55 (3D BAG 6,49-6,64), dus helling 1,025 (45,7 graden; 3D BAG 45,7 en 46,0). Aan de achterkant een schild van
// 50 graden (3D BAG 50,0, AHN 1,3 m per meter) vanaf het nokeind op u = -4,76; op de achtergevel ligt de goot zo op
// NAP +5,9 (3D BAG 5,83-5,94).
const W=4.255,RIDGE=10.91,EV=6.55,K=(RIDGE-EV)/W,UB=-8.95,UF=8.97,HIPU=-4.76,HK=1.2;
const nave=trim(prism(rect(UB,-W,UF,W),B,RIDGE+1),[eave(0,-W,0,-1,EV,K),eave(0,W,0,1,EV,K),[HK,0,RIDGE-HK*HIPU]]);
// Zaaltje achter de kerk (BAG, 3D BAG, AHN): u = -18,75 tot de achtergevel van de kerk, zo breed als het schip (de
// westgevel ligt in de BAG 0,0-0,15 m verder naar buiten). Ongelijk zadeldak met de nok op v = 1,3 en NAP +6,1 (3D BAG
// 6,05-6,06, AHN 6,0-6,2); oostgoot op NAP +3,77 (helling 0,42, 23 graden; AHN 3,8-4,1), westgoot op NAP +4,3
// (helling 0,57, 30 graden; 3D BAG 4,34-4,43). Kopgevel aan de achterkant.
const AU=-18.75,AR=1.3,AZ=6.1,AKE=.42,AKW=.57;
const annex=trim(prism(rect(AU,-W,UB+.05,W),B,AZ+1),[[0,AKE,AZ-AKE*AR],[0,-AKW,AZ+AKW*AR]]);
// Schoorsteen op de oosthoek tussen schild en zaaltje (AHN: NAP +8,1 op u = -8,5 tot -9,0, v = -3,5; ortho), als blok van
// 0,9 m tot NAP +8,1; de stalen rookbuis bovenop is dunner en zit erin.
const chimney=prism(rect(-9.2,-4.0,-8.3,-3.1),B,8.1);
// Hoeklisenen van de voorgevel (foto's): 0,6 m breed op beide gevels en 0,25 m vooruit, tot NAP +6,3, met een
// aanzetstuk onder de gevelrand dat onder 45 graden naar binnen afloopt tot NAP +6,9.
const LW=.6,LD=.25,LZ=6.3;
const cornerPier=(s)=>{const v0=s*(W-LW),v1=s*(W+LD),lo=Math.min(v0,v1),hi=Math.max(v0,v1);
  return union([prism(rect(UF-LW,lo,UF+LD,hi),B,LZ),hull([[UF-LW,lo,LZ-.01],[UF+LD,lo,LZ-.01],[UF+LD,hi,LZ-.01],[UF-LW,hi,LZ-.01],
    [UF-LW,s*(W-LW),6.9],[UF+.05,s*(W-LW),6.9],[UF-LW,s*(W-.15),6.9],[UF+.05,s*(W-.15),6.9]])])};
// Lisenen op de langsgevels (foto's): 0,5 m breed, 0,25 m vooruit, tot NAP +6,3 onder de goot, op de traveegrenzen
// u = 5,20, 1,72, -1,75, -5,23 en tegen de achtergevel op -8,70 (vanaf het dak van het zaaltje is dat de hoeklisene).
const PU=[5.2,1.72,-1.75,-5.23,-8.7];
const lisene=(u,s)=>prism(rect(u-.25,s>0?W-.05:-W-LD,u+.25,s>0?W+LD:-W+.05),B,LZ);
const lisenen=union(PU.flatMap(u=>[lisene(u,-1),lisene(u,1)]));
// Ingangsrisaliet (foto's): 3,15 m breed, 0,3 m vooruit, schouders op NAP +4,05 en een puntgevel tot NAP +5,75
// (47 graden). Bordes met trap voor de deur: 3,4 m breed, tot NAP +1,55 en een trede op +1,3.
const RW=1.575,RD=.3,RS=4.05,RA=5.75;
const pt=(u,v,z)=>[u,v,z];
const risalit=hull([...[UF-.05,UF+RD].flatMap(u=>[pt(u,-RW,B),pt(u,RW,B),pt(u,-RW,RS),pt(u,RW,RS),pt(u,0,RA)])]);
const steps=union([prism(rect(UF+RD-.05,-1.7,UF+.9,1.7),B,1.55),prism(rect(UF+.85,-1.7,UF+1.45,1.7),B,1.3)]);
// Vensters en deuren als blinde nissen met een spitse top van 45 graden (de rondbogen zouden een overhang geven).
// niche: breedte langs de gevel, diepte naar binnen vanaf 0,1 m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  const l=Math.hypot(n[0],n[1]);return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]/l*.1,y+n[1]/l*.1,0])};
// Rond venster als ruit (de roeden staan ook als ruit), schuine zijden van 45 graden.
const diamond=(u,zc,r,depth=.35)=>hull([[u+.1,0,zc-r],[u+.1,0,zc+r],[u+.1,-r,zc],[u+.1,r,zc],[u-depth,0,zc-r],[u-depth,0,zc+r],[u-depth,-r,zc],[u-depth,r,zc]]);
const N=[0,1],S=[0,-1],F=[1,0],Bk=[-1,0],cuts=[];
// Voorgevel (frontale foto's, 47 px/m): twee paar rondboogvensters van 0,5 m op v = ±2,53 (NAP +2,35 tot 3,85),
// daarboven een venster van 0,6 m op v = ±2,18 (NAP +5,25 tot 6,95) en in de top het ronde venster van 1,6 m met
// het midden op NAP +7,65; de deur in het risaliet is 1,6 m breed tot NAP +4,55.
for(const s of [-1,1]){for(const d of [-.37,.37])cuts.push(niche(UF,s*2.53+d,.5,2.35,3.85,F,.35));cuts.push(niche(UF,s*2.18,.6,5.25,6.95,F,.35))}
cuts.push(diamond(UF,7.65,.8),niche(UF+RD,0,1.6,1.55,4.55,F,.45));
// Langsgevels (foto's): per travee twee rondboogvensters van 0,5 m, 0,8 m hart op hart; in de voorste travee laag
// (NAP +2,35 tot 3,85, zoals de onderste vensters van de voorgevel), in de andere vier hoog (NAP +2,0 tot 5,6).
const BAYS=[6.93,3.46,-.01,-3.49,-6.96];
BAYS.forEach((u,i)=>{const [z0,z1]=i===0?[2.35,3.85]:[2.0,5.6];for(const d of [-.4,.4])cuts.push(niche(u+d,-W,.5,z0,z1,S,.35),niche(u+d,W,.5,z0,z1,N,.35))});
// Zaaltje (foto en geschat): een deur in de oostgevel bij de kerk, twee vensters per langsgevel en twee in de achtergevel.
cuts.push(niche(-10.6,-W,1.0,G0+.1,3.1,S,.35));
for(const u of [-13.4,-16.6])cuts.push(niche(u,-W,1.0,1.9,3.3,S,.3),niche(u,W,1.0,1.9,3.5,N,.3));
for(const v of [-2.2,2.2])cuts.push(niche(AU,v,1.0,1.9,3.6,Bk,.3));
const solid=union([nave,annex,chimney,cornerPier(-1),cornerPier(1),lisenen,risalit,steps]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-0,8 m buiten de gevels: langs beide langsmuren (buiten de lisenen) van kerk en zaaltje, voor de
// trap en achter het zaaltje.
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Lytse Tsjerke Ternaard',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[7,-5],[0,-5],[-7,-5],[7,5],[0,5],[-7,5],[-12,-5],[-17,-5],[-12,5],[-17,5],[11,-2.5],[11,2.5],[-19.4,0]],
  replacesBuildings:['NL.IMBAG.Pand.0058100000202790'],
  description:'Lytse Tsjerke (voormalige gereformeerde kerk, A. Nauta 1921) in Ternaard, Nesserwei 6: rechtgesloten zaalkerk onder een zadeldak van 46 graden met een schild aan de achterkant, voorgevel met hoeklisenen, ingangsrisaliet met puntgevel, gekoppelde rondboogvensters en rond venster als nissen, langsgevels met lisenen in vijf traveeën, lager zaaltje met ongelijk zadeldak en een schoorsteen; X langs de as naar de voorgevel (noordnoordwest), Y naar het westzuidwesten, oorsprong op RD 193703,31, 599800,62 in het schip op het maaiveld (NAP +0,95).',
  realWorld:{groundNapM:G0,naveRidgeNapM:RIDGE,naveEavesNapM:EV,roofPitchDeg:45.7,hipPitchDeg:50,annexRidgeNapM:AZ,annexEavesNapM:[3.77,4.3],chimneyTopNapM:8.1,portalApexNapM:RA,churchM:[+(UF-UB).toFixed(2),2*W],annexM:[+(UB-AU).toFixed(2),2*W],built:1921,architect:'A. Nauta',bagBouwjaar:1921},
  sources:['https://reliwiki.nl/index.php/Ternaard,_Nesserwei_6_-_Lytse_Tsjerke','https://archimon.nl/architects/anauta.html','https://www.openstreetmap.org/way/274090415','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0058100000202790','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
