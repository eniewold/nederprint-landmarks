import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Dorpskerk in Oosterwolde (Gld), Groote Woldweg 26 (gemeente Oldebroek): zaalkerk uit 1845 (eerste steen 16 april 1845,
// gevelsteen) met een geveltoren op de westgevel, rond 1900 en 1920 uitgebreid tot een kruiskerk met een rechtgesloten koor,
// in 1996 met een laag zalencentrum aan de oostkant (Reliwiki). Alles is één BAG-pand (0269100000001493).
// Gebouwstelsel: u langs de lange gevels van het schip van de westgevel naar het oosten (10,98 graden linksom van RD-oost,
// uit de BAG-gevels; de nokken in het AHN en de 3D BAG lopen evenwijdig), v 90 graden linksom (noord). (u, v) = (0, 0) op de
// zuidwesthoek van het schip, RD 189495,103, 497582,691. De oorsprong van het model ligt in de kruising op (u, v) = (21,02,
// 5,63). Alle hoogtes in NAP; het maaiveld rond de kerk ligt op NAP +2,54 tot 2,78 (AHN dtm_05m), het model staat op +2,62.
const slug='dorpskerk-oosterwolde-gld',G0=2.62,B=G0-.3,U0=21.02,V0=5.63;
const C0=[189495.103,497582.691],rad=Math.atan2(3.298,16.999),ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Prisma op een veelhoek (u, v), boven afgesneden door de dakvlakken z = a u + b v + c.
const roofed=(poly,planes,z0=B,z1=40)=>{let s=prism(poly,z0,z1);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const flat=(poly,z)=>prism(poly,B,z);

// ---------- schip van 1845 ----------
// BAG: u = 0 tot 17,33, v = 0 tot 11,26; het dak loopt door over de kruising tot de oostgevel van het dwarsschip (u = 24,71).
// Zadeldak 43 graden (3D BAG 0,939 en 0,941 per meter, AHN-nok 14,3-14,6): goten NAP +9,36, nok op v = 5,63 en NAP +14,65.
// Oostkant: topgevel met een wolfseind (3D BAG-vlak 1,03 per meter van NAP +12,74 op de oostgevel tot de nok; foto zuidzijde).
const NW=11.26,NV=NW/2,NK=.94,NG=9.36,NR=NG+NK*NV,NE=24.71;
const nave=roofed(rect(0,0,NE,NW),[[0,NK,NG],[0,-NK,NG+NK*NW],[-1.03,0,12.74+1.03*NE]]);
// Schoorsteen op het zuiderdakvlak bij de voorgevel (AHN-piek NAP +13,1 op u = 3,5, v = 1,0; foto's 1970 en 2010).
const chimney=prism(rect(3.35,.55,4.35,1.5),NG,13.25);
// Lisenen van 0,6 m en 0,3 m diep op de hoeken en tussen de vensters van de lange gevels, en op de hoeken van de voorgevel.
const lis=[];for(const u of [.3,4.6,8.4,12.2,16.0]){lis.push(prism(rect(u-.3,-.3,u+.3,.05),B,NG-.15),prism(rect(u-.3,NW-.05,u+.3,NW+.3),B,NG-.15))}
lis.push(prism(rect(-.3,0,.05,.6),B,NG-.15),prism(rect(-.3,NW-.6,.05,NW),B,NG-.15));

// ---------- geveltoren ----------
// Vierkante bakstenen toren van 4,4 m op de westgevel (AHN-omhullende v = 3,5-7,9, u = 0-4,5 tot NAP +17,5), westzijde in het
// vlak van de voorgevel. Lijst onder de spits als kraag van 45 graden (NAP +17,0 tot 17,25, 0,25 m uit) tot NAP +17,55.
const TC=[2.2,NV],TH=2.2,TT=17.0;
const tower=union([prism(rect(TC[0]-TH,TC[1]-TH,TC[0]+TH,TC[1]+TH),B,TT+.01),
  hull([[TC[0]-TH,TC[1]-TH,TT],[TC[0]+TH,TC[1]-TH,TT],[TC[0]+TH,TC[1]+TH,TT],[TC[0]-TH,TC[1]+TH,TT],
    ...[[-1,-1],[1,-1],[1,1],[-1,1]].flatMap(([a,b])=>[[TC[0]+a*(TH+.25),TC[1]+b*(TH+.25),TT+.25],[TC[0]+a*(TH+.25),TC[1]+b*(TH+.25),17.55]])])]);
// Leien spits: een vierkante, uitgezwenkte voet van de lijst (NAP +17,55) tot de knik op NAP +18,75, daarboven een achtkante
// naald tot NAP +31,3 (AHN: hoogste punt 30,5 op een pixel van 0,5 m; breedte per hoogte uit de DSM-omhullende en de foto's).
const oct=(c,ap,z)=>{const r=ap/Math.cos(Math.PI/8);return Array.from({length:8},(_,k)=>[c[0]+r*Math.cos(Math.PI/8+k*Math.PI/4),c[1]+r*Math.sin(Math.PI/8+k*Math.PI/4),z])};
const SK=17.55,SB=18.75,ST=31.3,SA=1.25;
const skirt=hull([...[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[TC[0]+a*(TH+.25),TC[1]+b*(TH+.25),SK]),...oct(TC,SA,SB)]);
const needle=hull([...oct(TC,SA,SB-.01),[TC[0],TC[1],ST]]);
// Luik op de westzijde van de naald (foto's): 0,9 m breed, voorkant 0,3 m buiten het naaldvlak van NAP +20,2 tot 21,1 met een
// puntdakje; de onderkant loopt onder 45 graden de naald in.
const HF=-(SA*(ST-20.2)/(ST-SB)+.3),hatch=hull([[HF,-.45,20.2],[HF,.45,20.2],[HF,-.45,20.9],[HF,.45,20.9],[HF,0,21.35],
  [0,-.45,20.2+HF],[0,.45,20.2+HF],[0,0,21.6]].map(([a,b,z])=>[TC[0]+a,TC[1]+b,z]));

// ---------- dwarsschip (rond 1900 en 1920) ----------
// BAG: u = 17,33 tot 24,71, v = -6,68 tot 18,24. Schilddak met de nok langs v op u = 21,02 en NAP +12,70 (3D BAG 12,67-12,72),
// lange vlakken 1,14 per meter (49 graden; 3D BAG 1,146 en 1,137), schilden 1,70 per meter (60 graden; 3D BAG 1,742 en 1,653).
const TU0=17.33,TU1=NE,TV0=-6.68,TV1=18.24,TR=12.70,TK=1.14,TS=1.70,TM=(TU0+TU1)/2,TG=TR-TK*(TM-TU0);
const transept=roofed(rect(TU0,TV0,TU1,TV1),[[TK,0,TR-TK*TM],[-TK,0,TR+TK*TM],[0,TS,TG-TS*TV0],[0,-TS,TG+TS*TV1]]);

// ---------- koor en consistorie ----------
// Koor achter het dwarsschip (u = 24,71 tot 31,1, v = -2,88 tot 10,9): afgeknot schilddak met een plat op NAP +8,8 (3D BAG
// 8,79-8,83, AHN 8,7-8,9), zuidvlak 1,016 en noordvlak 1,045 per meter, het oostvlak steil (1,83 per meter, 61 graden).
const choir=roofed(rect(NE-.2,-2.88,31.1,10.9),[[0,1.016,8.53],[0,-1.045,16.96],[-1.831,0,62.58],[0,0,8.8]]);
// Consistorie ten noorden van het koor (u = 24,93 tot 30,21 tot v = 15,42): zadeldak met de nok langs v op u = 27,24 en
// NAP +8,36 (3D BAG 0,908 en 0,933 per meter), topgevel naar het noorden.
const vestry=roofed(rect(24.93,7.5,30.21,15.42),[[.908,0,-16.37],[-.933,0,33.77]]);

// ---------- zalencentrum (1996) ----------
// Plat dak op NAP +5,6 (3D BAG 5,50-5,62, AHN 5,5-5,6) over de rest van het BAG-pand, met twee paviljoens onder een schilddak.
const east=[[NE-.2,-2.88],[37.07,-2.88],[37.07,-10.12],[45.76,-10.12],[45.76,-11.01],[54.41,-11.01],[54.42,-.39],[46.14,-.39],
  [46.14,18.0],[36.96,18.0],[36.96,17.72],[33.40,17.72],[33.40,14.10],[31.27,14.10],[31.27,13.24],[30.22,13.24],[30.22,15.42],
  [24.92,15.42],[24.92,17.9],[NE-.2,17.9]];
const annex=flat(east,5.6);
// Glazen entree aan de zuidkant (BAG-uitbouw, plat op NAP +4,9).
const porch=flat([[32.37,-2.6],[32.98,-5.15],[34.99,-5.16],[35.62,-2.6]],4.9);
// Noordpaviljoen (u = 36,96 tot 46,14, v = -0,39 tot 18,0): nok langs v op u = 41,64 en NAP +10,05 van v = 4,0 tot 14,5;
// lange vlakken 1,0 per meter (45 graden), schilden 1,45 per meter (3D BAG 1,452 en 1,418).
const north=roofed(rect(36.96,-.39,46.14,18.0),[[1.001,0,-31.63],[-.997,0,51.57],[0,1.45,4.2],[0,-1.43,30.7]]);
// Zuidoostpaviljoen (u = 45,76 tot 54,41, v = -11,01 tot -0,39): nok langs v op u = 50,16 en NAP +9,95 van v = -8,3 tot -2,8;
// lange vlakken 0,99 per meter, schilden 1,745 per meter (3D BAG).
const southeast=roofed(rect(45.76,-11.01,54.41,-.39),[[.988,0,-39.61],[-.986,0,59.40],[0,1.744,24.42],[0,-1.745,5.06]]);

// ---------- vensters en deuren als blinde nissen met een spitse top van 45 graden ----------
// niche: breedte langs de gevel, diepte naar binnen vanaf 0,1 m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  const l=Math.hypot(n[0],n[1]);return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]/l*.1,y+n[1]/l*.1,0])};
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0],cuts=[];
// Voorgevel (foto's 2010, 2016 en 2018, afgemeten op de gevelbreedte van 11,26 m): twee hoge rondboogvensters van 1,6 m, de
// deur met bovenlicht in het midden en een venster in de topgevel.
for(const v of [2.6,8.66])cuts.push(niche(0,v,1.6,G0+2.4,G0+5.9,W));
cuts.push(niche(0,NV,1.9,G0+.05,G0+3.7,W),niche(0,NV,1.4,G0+6.3,G0+8.9,W));
// Lange gevels van het schip: vier spitsboogvensters per kant (foto's zuidzijde; noordzijde aangenomen gelijk).
for(const u of [2.5,6.5,10.3,14.1]){cuts.push(niche(u,0,1.3,G0+1.4,G0+6.1,S),niche(u,NW,1.3,G0+1.4,G0+6.1,N))}
// Galmgaten: twee per zijde in de west-, zuid- en noordgevel van de toren (de oostgevel staat grotendeels achter de nok).
for(const d of [-.95,.95]){cuts.push(niche(0,NV+d,.85,13.5,15.6,W,.35),niche(TC[0]+d,TC[1]-TH,.85,13.5,15.6,S,.35),niche(TC[0]+d,TC[1]+TH,.85,13.5,15.6,N,.35))}
// Dwarsschip: drie lancetvensters in elke kopgevel; in de westgevels van beide armen drie lancetten en een deur bij het schip
// (foto zijvleugel westzijde; de noordarm aangenomen gelijk aan de zuidarm), een venster in de oostgevel van de zuidarm.
for(const u of [19.1,21.02,22.94]){cuts.push(niche(u,TV0,1.0,G0+1.2,G0+5.4,S),niche(u,TV1,1.0,G0+1.2,G0+5.4,N))}
for(const v of [-5.6,-4.2,-2.8])cuts.push(niche(TU0,v,1.0,G0+1.2,G0+5.4,W));
for(const v of [14.06,15.46,16.86])cuts.push(niche(TU0,v,1.0,G0+1.2,G0+5.4,W));
cuts.push(niche(TU0,-1.2,1.4,G0+.05,G0+2.6,W),niche(TU0,12.46,1.4,G0+.05,G0+2.6,W),niche(TU1,-4.8,1.0,G0+1.2,G0+5.4,E));
// Zuidgevel van koor en zalencentrum: lage vensters (foto zuidzijde 2010), de deur in de glazen entree.
for(const u of [26.0,27.4,28.8])cuts.push(niche(u,-2.88,.9,G0+1.0,G0+2.4,S,.3));
cuts.push(niche(33.98,-5.16,1.6,G0+.05,G0+2.1,S,.3));
for(const u of [38.6,40.2,41.8,43.4])cuts.push(niche(u,-10.12,1.0,G0+.9,G0+2.5,S,.3));
for(const u of [47.2,48.6,50.2,51.8,53.2])cuts.push(niche(u,-11.01,1.0,G0+.9,G0+2.5,S,.3));
for(const v of [-9.4,-7.8,-3.6,-2.0])cuts.push(niche(54.41,v,1.0,G0+.9,G0+2.5,E,.3));
// Oost- en noordgevel van het noordpaviljoen (aangenomen: vensters op een steek van 2,5 m).
for(const v of [2,4.5,7,9.5,12,14.5])cuts.push(niche(46.14,v,1.0,G0+.9,G0+2.5,E,.3));
for(const u of [38.8,41.6,44.4])cuts.push(niche(u,18.0,1.0,G0+.9,G0+2.5,N,.3));

const solid=union([nave,chimney,...lis,tower,skirt,needle,hatch,transept,choir,vestry,annex,porch,north,southeast]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7 m buiten de gevels (modelcoördinaten): voor de voorgevel, langs beide lange gevels van schip en
// dwarsschip, voor de koppen van het dwarsschip en rond het zalencentrum.
const gp=[[-.7,2],[-.7,9.2],[5,-.7],[12,-.7],[5,11.96],[12,11.96],[21,-7.38],[21,18.94],[28,-3.58],[41,-10.82],[50,-11.71],[55.11,-6],[46.84,8],[41,18.7],[28,16.12]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Dorpskerk Oosterwolde (Gld)',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0269100000001493'],
  description:'Dorpskerk (1845, uitgebreid rond 1900 en 1920, zalencentrum 1996) aan de Groote Woldweg 26 in Oosterwolde (Gld): schip onder een zadeldak met wolfseind, geveltoren op de westgevel met lijst, uitgezwenkte voet en achtkante leien naald, dwarsschip met schilddak, koor met afgeknot schilddak, consistorie, plat zalencentrum met twee paviljoens onder een schilddak; vensters, galmgaten en deuren als nissen, lisenen; X langs het schip naar het oosten, Y naar het noorden, oorsprong in de kruising op het maaiveld (NAP +2,62).',
  realWorld:{groundNapM:G0,naveRidgeNapM:+NR.toFixed(2),naveEavesNapM:NG,naveRoofPitchDeg:43.2,towerCornerNapM:17.55,spireBreakNapM:SB,spirePeakNapM:ST,transeptRidgeNapM:TR,transeptEavesNapM:+TG.toFixed(2),choirFlatNapM:8.8,annexRoofNapM:5.6,pavilionRidgeNapM:[10.05,9.95],naveWidthM:NW,lengthM:54.4,built:1845,extended:[1900,1920,1996]},
  sources:['https://reliwiki.nl/index.php/Oosterwolde_(G),_Groote_Woldweg_26_-_Dorpskerk','https://commons.wikimedia.org/wiki/Category:Dorpskerk,_Oosterwolde,_Gelderland','https://www.wikidata.org/wiki/Q63691289','https://www.openstreetmap.org/way/282338225','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0269100000001493','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
