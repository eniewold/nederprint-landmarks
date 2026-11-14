import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Antonius van Paduakerk Musselkanaal (Sluisstraat 78; geen monumentstatus): neogotische rooms-katholieke kerk. Koor van
// G. Ebbers (1904-1905); schip en westtoren van P. Walta (1926-1927) in de plaats van het eenbeukige schip van 1905. Brede hallenkerk
// onder één groot leien zadeldak, met vijf dwarse zadeldaken met topgevels boven elke zijbeuk, een smaller koor met driezijdige
// sluiting onder een schild en een dakruiter op de nok, en een vierkante toren met een achtkante gebroken spits (broach) in het
// midden van de voorgevel. Naast de toren een veelhoekige doopkapel (zuid) en een ingangsportaal met traptoren (noord). Tegen de
// zuidzijde een sacristie met een wolfdak bij het koor en een platte aanbouw (1967) langs de zuidbeuk. Alles is BAG-pand
// 0037100000017540; de pastorie (1967) is een eigen pand en blijft PDOK.
// Stelsel: u langs de as (RD 36,6 graden vanaf oost, uit de langsgevels van de BAG en de nokken in het AHN), v haaks naar links
// (noordwest); (u, v) = (0, 0) ligt op de nok van het schip, midden tussen toren en koor, op RD 263345,28 / 551893,96.
// z boven NAP +9,35 (AHN-DTM rondom 9,21..9,52; 3D BAG maaiveld 9,18). Dakvlakken als planvergelijkingen, gefit op het AHN4-DSM (0,5 m)
// en de 3D BAG (LoD2.2); de muurlijnen volgen de dakranden in het DSM (de BAG-contour ligt 0,5 m noordelijker en is bij het koor
// 0,8 m breder).
const slug='sint-antoniuskerk-musselkanaal',B=-.3,G=9.35,A=36.6*Math.PI/180,axis=[+Math.cos(A).toFixed(6),+Math.sin(A).toFixed(6)],O=[263345.28,551893.96];
const nap=z=>+(z-G).toFixed(3);
const P=(a,b,c)=>[a,b,c-G];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const box=(u0,v0,u1,v1,z1,z0=B)=>prism(rect(u0,v0,u1,v1),z0,z1);
const norm=([x,y])=>{const l=Math.hypot(x,y);return [x/l,y/l]};
const ring=(pts,z)=>pts.map(([u,v])=>[u,v,z]);
// Dakvlak dat vanaf een muur (punt p, buitennormaal n) met helling s naar binnen oploopt, goot op NAP ze.
const wallPlane=(p,n,ze,s)=>P(-s*n[0],-s*n[1],ze+s*(n[0]*p[0]+n[1]*p[1]));

// ---------- Schip met zijbeuken ----------
// DSM: zuidelijke dakrand op v -7,9, noordelijke op v 8,4; schip van de westgevel achter de toren (u -13,0) tot het koor (u 13,0).
// Hoofdkap: nok NAP +25,8 op v 0 (DSM 25,8..25,9; 3D BAG 25,83), helling 1,24 per m (51 graden; DSM-fit 1,2, 3D BAG 1,27).
const VS=-7.9,VN=8.4,UW=-13.0,UE=13.0,ZR=25.8,S=1.24;
const nave=roofed(rect(UW,VS,UE,VN),[P(0,S,ZR),P(0,-S,ZR)]);
// Zijbeuken: vijf traveeën van 5 m (u -12,5..12,5) aan beide kanten, elk met een dwars zadeldak tot in de hoofdkap: nok NAP +19,5
// (DSM 19,4..19,6; 3D BAG 19,6), goot NAP +16,2 op de travee-grenzen (DSM 16,2..16,5), dus 1,32 per m (53 graden).
const BAY=5,ZG=19.5,ZGE=16.2,SG=(ZG-ZGE)/(BAY/2),bays=[-10,-5,0,5,10];
const aisleGable=(uc,v0,v1)=>roofed(rect(uc-BAY/2,v0,uc+BAY/2,v1),[P(SG,0,ZG-SG*uc),P(-SG,0,ZG+SG*uc)]);
const aisles=bays.flatMap(uc=>[aisleGable(uc,VS,0),aisleGable(uc,0,VN)]);
// Steunberen op de travee-grenzen (foto's noord en zuid): 0,9 m breed, 0,7 m diep, tot NAP +15,6 met een afzaat van 45 graden.
const buttress=(p,n,top,w=.9,d=.7)=>{const t=[-n[1],n[0]],r=w/2,q=[];for(const s of [-r,r])for(const [e,z] of [[-.2,B],[d,B],[d,nap(top)],[-.2,nap(top)+d+.2]])q.push([p[0]+t[0]*s+n[0]*e,p[1]+t[1]*s+n[1]*e,z]);return hull(q)};
const aisleButtresses=[-12.5,-7.5,-2.5,2.5,7.5,12.5].flatMap(u=>[buttress([u,VS],[0,-1],15.6),buttress([u,VN],[0,1],15.6)]);

// ---------- Koor ----------
// Koor van 1905 (Ebbers): DSM-dakranden op v ±4,2, goot NAP +21,25 (DSM 21,1..21,3), nok gelijk met het schip (NAP +25,8, DSM
// 25,6..25,9 tot u 15,7). Driezijdige sluiting (BAG): zijwanden tot u 17,3, schuine vlakken naar de oostgevel op u 20,3 tussen
// v -1,6 en 1,6. Alle dakvlakken 1,12 per m (48 graden) vanaf dezelfde goot; het schild begint daardoor op u 15,7.
const CW=4.2,CU0=12.9,CU1=17.3,CE=20.3,CA=1.6,ZC=21.25,SC=(ZR-ZC)/CW;
const dN=norm([CE-CU1,CA-CW]),nNE=[-dN[1],dN[0]],nSE=[-dN[1],-dN[0]];
const choirPlanes=[P(0,SC,ZR),P(0,-SC,ZR),wallPlane([CU1,CW],nNE,ZC,SC),wallPlane([CE,0],[1,0],ZC,SC),wallPlane([CU1,-CW],nSE,ZC,SC)];
const choir=roofed([[CU0,-CW],[CU1,-CW],[CE,-CA],[CE,CA],[CU1,CW],[CU0,CW]],choirPlanes);
// Steunberen op de hoeken van de sluiting (foto noordoost), diagonaal, tot NAP +18,6.
const bis=(a,b)=>norm([a[0]+b[0],a[1]+b[1]]);
const choirButtresses=[buttress([CU1,CW],bis([0,1],nNE),18.6),buttress([CU1,-CW],bis([0,-1],nSE),18.6),buttress([CE,CA],bis(nNE,[1,0]),18.6),buttress([CE,-CA],bis(nSE,[1,0]),18.6)];
// Dakruiter op het oosteinde van de nok (foto's noordoost en zuid, luchtfoto): vierkant van 1,0 m tot NAP +27,0, spits tot NAP +28,8.
const RU=15.3,ridgeTurret=union([box(RU-.5,-.5,RU+.5,.5,nap(27.0),nap(24.8)),hull([...ring(rect(RU-.5,-.5,RU+.5,.5),nap(27.0)),[RU,0,nap(28.8)]])]);

// ---------- Sacristie en aanbouwen aan de zuidkant ----------
// Sacristie (DSM en 3D BAG): u 14,0..20,7, v -11,4..-5,4, wolfdak met de nok op NAP +18,4 op v -8,4 tussen u 15,5 en 19,5, goten
// NAP +14,7 (1,23 per m), wolfeinden van 1,37 per m.
const SU0=14.0,SU1=20.7,SV0=-11.4,SV1=-5.4,SVR=(SV0+SV1)/2,ZS=18.4,SS=(ZS-14.7)/((SV1-SV0)/2),SH=1.37;
const sacristy=roofed(rect(SU0,SV0,SU1,SV1),[P(0,SS,ZS-SS*SVR),P(0,-SS,ZS+SS*SVR),P(SH,0,ZS-SH*15.5),P(-SH,0,ZS+SH*19.5)]);
// Verbinding tussen koor en sacristie (DSM plat op NAP +13,35): u 12,9..16,0, v -6,0..-4,0.
const link=box(12.9,-6.0,16.0,-4.0,nap(13.35));
// Platte aanbouw van 1967 langs de zuidbeuk (DSM NAP +12,45..12,75; 3D BAG 12,7), zuidrand volgens de BAG.
const annex=prism([[-10.0,-7.7],[13.6,-7.7],[13.6,-11.5],[7.5,-11.5],[7.5,-12.5],[0,-12.5],[0,-11.6],[-10.0,-11.6]],B,nap(12.6));

// ---------- Toren ----------
// Vierkante toren van 5,0 m (DSM: kroonlijst NAP +29,6 over u -17,75..-12,0 en v -2,7..3,3 inclusief overstek) met het midden op
// u -14,9, v 0,2 (top van de spits in het DSM). Romp tot NAP +29,2, kroonlijst met een kraag van 45 graden tot NAP +29,6, 0,35 m
// overstek. Achtkante gebroken spits (foto's: vier driehoekige broaches op de hoeken en een uitzwenkende voet): vierkant van 5,7 m op
// de kroonlijst, regelmatige achthoek met apothema 2,3 m op NAP +31,5, top NAP +40,9 (DSM-maximum 40,3 op 0,5 m van de as).
const TU=-14.9,TV=.2,TH=2.5,TZ=29.2,TK=29.6,TO=.35;
const tRect=(k)=>rect(TU-TH-k,TV-TH-k,TU+TH+k,TV+TH+k);
const shaft=prism(tRect(0),B,nap(TZ));
const cornice=union([hull([...ring(tRect(-.1),nap(TZ-TO-.05)),...ring(tRect(TO),nap(TZ)),...ring(tRect(-.1),nap(TZ))]),prism(tRect(TO),nap(TZ)-.01,nap(TK))]);
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const a=k*Math.PI/4+Math.PI/8,R=r/Math.cos(Math.PI/8);return [TU+R*Math.cos(a),TV+R*Math.sin(a),z]});
const spire=union([hull([...ring(tRect(TO),nap(TK)),...oct(2.3,nap(31.5))]),hull([...oct(2.3,nap(31.5)),[TU,TV,nap(40.9)]])]);
// Hoeksteunberen aan de voorgevel (foto west): aan beide hoeken één naar voren en één opzij, 1,0 m breed, in drie versnijdingen
// (0,8 m diep tot NAP +15,8, 0,55 m tot 21,4, 0,35 m tot 26,4), elk met een afzaat van 45 graden.
const stepped=(p,n)=>union([[.8,15.8],[.55,21.4],[.35,26.4]].map(([d,top])=>buttress(p,n,top,1.0,d)));
const TW=TU-TH,TS=TV-TH,TN=TV+TH;
const towerButtresses=[stepped([TW,TS+.5],[-1,0]),stepped([TW,TN-.5],[-1,0]),stepped([TW+.5,TS],[0,-1]),stepped([TW+.5,TN],[0,1])];
// Achtkante traptoren in de hoek van toren en noordbeuk (BAG-afschuining, DSM NAP +22,6 op v 4,3..4,8; foto's noord en west):
// apothema 1,1 m, muren tot NAP +22,4, achtkant spitsje tot NAP +26,0.
const stairC=[-15.9,3.7],sOct=(r,z)=>Array.from({length:8},(_,k)=>{const a=k*Math.PI/4+Math.PI/8,R=r/Math.cos(Math.PI/8);return [stairC[0]+R*Math.cos(a),stairC[1]+R*Math.sin(a),z]});
const stair=union([hull([...sOct(1.1,B),...sOct(1.1,nap(22.4))]),hull([...sOct(1.25,nap(22.4)),...sOct(1.1,nap(22.2)),[...stairC,nap(26.0)]])]);
// Doopkapel zuid van de toren (BAG en DSM): u -16,8..-12,6, v -8,0 tot de toren, afgeschuinde zuidwesthoek, muren tot NAP +13,35,
// tentdak tot NAP +16,3 (DSM-top 16,1..16,2 op u -14, v -5,4).
const chapelPoly=[[-16.8,TS],[-16.8,-6.2],[-14.9,-8.0],[-12.6,-8.0],[-12.6,TS]];
const chapel=union([prism(chapelPoly,B,nap(13.35)),hull([...ring(chapelPoly,nap(13.35)),[-14.6,-5.3,nap(16.3)]])]);
// Ingangsportaal noord van de toren (BAG en DSM): u -16,6..-13,0, v tot 8,0 met een afgeschuinde noordwesthoek, muren tot NAP +12,95,
// schilddak tot NAP +14,9 (DSM 13,9..14,6; 3D BAG 12,8..16,0).
const porchPoly=[[-16.6,TN],[-16.6,6.3],[-15.0,8.0],[-13.0,8.0],[-13.0,TN]];
const porch=union([prism(porchPoly,B,nap(12.95)),hull([...ring(porchPoly,nap(12.95)),[-14.6,5.6,nap(14.9)]])]);

let solid=union([nave,...aisles,...aisleButtresses,choir,...choirButtresses,ridgeTurret,sacristy,link,annex,shaft,cornice,spire,...towerButtresses,stair,chapel,porch]);

// ---------- Nissen ----------
// Vensters, galmgaten en deuren als blinde nissen van 0,35 m; spitsboog met een top van 50 graden; p = punt op de gevel, n = naar
// buiten; z = NAP.
const niche=(p,n,w,z0,z1,depth=.35)=>{const r=w/2,t=[-n[1],n[0]],k=Math.tan(50*Math.PI/180);
  const prof=[[-r,z0],[r,z0],[r,z1-r*k],[0,z1],[-r,z1-r*k]];
  const q=[];for(const [a,z] of prof)for(const d of [-.3,depth])q.push([p[0]+t[0]*a-n[0]*d,p[1]+t[1]*a-n[1]*d,nap(z)]);return hull(q)};
const cuts=[];
// Zijbeuken: in elke topgevel drie lancetten (foto's noord en zuid), de middelste hoger: 0,9 m breed NAP +12,8..17,0, de buitenste
// 0,8 m breed NAP +12,8..15,9, hart op hart 1,2 m.
for(const uc of bays)for(const [v,n] of [[VS,[0,-1]],[VN,[0,1]]]){cuts.push(niche([uc,v],n,.9,12.8,17.0));for(const s of [-1.2,1.2])cuts.push(niche([uc+s,v],n,.8,12.8,15.9))}
// Koor: een hoog spitsboogvenster in elke zijwand en in elk vlak van de sluiting, 1,4 m breed, NAP +13,9..19,6 (foto noordoost).
cuts.push(niche([15.1,CW],[0,1],1.4,13.9,19.6),niche([15.1,-CW],[0,-1],1.4,13.9,19.6),niche([CE,0],[1,0],1.4,13.9,19.6),
  niche([(CU1+CE)/2,(CW+CA)/2],nNE,1.4,13.9,19.6),niche([(CU1+CE)/2,-(CW+CA)/2],nSE,1.4,13.9,19.6));
// Toren, voorgevel (foto west): spitsboogdeur 2,0 m breed tot NAP +13,0, groot venster 2,0 m NAP +15,6..20,4, twee galmgaten van
// 0,95 m NAP +23,2..26,4; galmgaten ook in de zuidgevel en het oostelijke in de noordgevel (het westelijke zit achter de traptoren; de oostgevel zit
// grotendeels achter de kap).
cuts.push(niche([TW,TV],[-1,0],2.0,9.4,13.0),niche([TW,TV],[-1,0],2.0,15.6,20.4));
for(const [p,n,t] of [[[TW,TV],[-1,0],[0,1]],[[TU,TS],[0,-1],[1,0]],[[TU,TN],[0,1],[1,0]]])for(const s of [-.65,.65])if(!(n[1]>0&&s<0))cuts.push(niche([p[0]+t[0]*s,p[1]+t[1]*s],n,.95,23.2,26.4));
// Doopkapel: twee smalle vensters (foto west/zuid), 0,8 m, NAP +10,6..12,6; portaal noord: spitsboogdeur 1,4 m tot NAP +12,0.
cuts.push(niche([-16.8,-4.6],[-1,0],.8,10.6,12.6),niche([-13.75,-8.0],[0,-1],.8,10.6,12.6),niche([-14.0,8.0],[0,1],1.4,9.4,12.0));
solid=solid.subtract(union(cuts));

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(downFaces(solid,B));
// Maaiveldpunten 0,8 m buiten de gevels: langs de noordbeuk, langs de zuidrand van aanbouw en sacristie, voor de oostgevel en naast
// de toren (AHN-DTM 9,21..9,52). De pastorie ten zuiden van de aanbouw blijft erbuiten.
const gs=[[-12,9.2],[-4,9.2],[4,9.2],[11,9.2],[4,-13.2],[11,-12.2],[17,-12.1],[21.1,0],[-17.6,-6.0],[-17.4,5.8],[-11,-9.5]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Antoniuskerk Musselkanaal',origin:O,xAxis:axis,groundOffsetMetres:-.4,groundSamplePoints:gs,replacesBuildings:['NL.IMBAG.Pand.0037100000017540'],
  description:'Neogotische hallenkerk (koor 1905, schip en toren 1926-1927) onder één leien zadeldak met vijf dwarse topgevels per zijbeuk, koor met driezijdige sluiting en dakruiter, westtoren met achtkante gebroken spits, doopkapel, portaal met traptoren, sacristie en platte aanbouw; oorsprong op de nok midden in het schip, +X langs de as naar het koor (noordoost), +Y noordwest.',
  realWorld:{groundNapM:G,naveRidgeNapM:ZR,roofPitchDeg:51.1,aisleGableRidgeNapM:ZG,aisleGableEavesNapM:ZGE,choirEavesNapM:ZC,choirPitchDeg:48.2,towerSizeM:2*TH,towerCorniceNapM:TK,spireTopNapM:40.9,ridgeTurretTopNapM:28.8,widthM:+(VN-VS).toFixed(2),lengthM:+(CE-(TW-.8)).toFixed(2),choirYear:1905,naveAndTowerYear:1927},
  sources:['https://nl.wikipedia.org/wiki/Sint-Antoniuskerk_(Musselkanaal)','https://reliwiki.nl/index.php/Musselkanaal,_Sluisstraat_78_-_Antonius_van_Padua','https://commons.wikimedia.org/wiki/File:Musselkanaal,_kerk3_foto2_2011-05-09_14.05.JPG','https://www.wikidata.org/wiki/Q18654861','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0037100000017540','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
