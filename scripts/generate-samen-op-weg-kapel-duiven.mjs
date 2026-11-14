import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Samen Op Weg-Kapel in Duiven (Rijksweg 56b), de voormalige kapel van het klooster Regina Pacis van de Paters Oblaten:
// "wederopbouwkapel met dakruiter in neoromaanse vormen" (Reliwiki), sinds 1972 protestantse diensten, in 1990 gekocht door
// de Samen-op-Weg-gemeente, in 2025 verbouwd tot appartementen (BAG geeft bouwjaar 1900). Witgepleisterde zaalkapel onder
// een zadeldak van 36,5 graden met een vierkante dakruiter (open klokkenstoel, vierzijdige leien spits), een ronde traptoren
// met kegeldak midden voor de oostgevel, een lagere dwarsvleugel naar het zuiden onder een even steil zadeldak met
// rondboogvensters tussen lisenen en een topgevel met drie hoge vensters, een plat afgedekte bakstenen entreevleugel met een
// piramidevormige lichtkap ten westen daarvan, een lage tussenbouw met plat dak naar het kloostergebouw in het westen, en een
// lessenaarsaanbouw met deur en venstertweetallen tegen de noordgevel (Reliwiki-foto's, PDOK-luchtfoto, AHN, 3D BAG, BAG).
// Eén BAG-pand (0226100000008421) voor kapel, vleugels en aanbouwen.
// Gebouwstelsel: u langs de nok van de kapel naar de oostgevel (-13,0 graden in RD; nok in de 3D BAG -12,96, nok van de
// dwarsvleugel 77,05), v 90 graden linksom (noord); (u, v) = (0, 0) op de kruising van beide nokken, RD 198922,40 / 440268,57,
// ook de oorsprong van het model. Hoogtes in NAP; het maaiveld ligt rond de kapel op NAP +10,9 tot 11,1 en ten westen van de
// entreevleugel op +11,4 (AHN dtm_05m); het model staat op NAP +10,95 (3D BAG 10,89).
const slug='samen-op-weg-kapel-duiven',deg=-13,rad=deg*Math.PI/180,G0=10.95,B=G0-.3;
const O=[198922.40,440268.57],axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];

// Kapel: nok op NAP +20,37 (3D BAG 20,36-20,38; AHN 20,2-20,35 op 0,5 m), helling 0,74 (36,5 graden; 3D BAG 36,3-36,5, AHN
// 0,72-0,74 tussen v = 1 en 3), goten op NAP +16,78 aan de dakrand op v = +-4,85 (3D BAG 16,77-16,79). Muren op v = +-4,25
// (BAG-gevel noord 4,12-4,18) met een gootlijst die onder 45 graden 0,6 m uitkraagt (klossen onder de goot op de foto's).
// Westgevel op u = -15,07 (3D BAG), oostgevel op u = 3,9 (BAG 3,87-3,98).
const RZ=20.37,K=.74,KW=-15.07,KE=3.9,KV=4.25,KO=4.85,EAVE=+(RZ-K*KO).toFixed(2);
// Bouwdeel met zadeldak langs u (of langs v): muren tot onder de goot, daarboven langs beide gootzijden een kraag onder 45
// graden tot de dakrand; de dakvlakken lopen over de kraag door. De topgevels zijn vlak met de dakranden (smalle
// windveren op de foto's).
const saddle=(alongU,a0,a1,w,o,rz,k,base=B)=>{const r=alongU?(c,d)=>rect(a0,c,a1,d):(c,d)=>rect(c,a0,d,a1),zE=rz-k*o,kr=o-w;
  const planes=alongU?[[0,k,rz],[0,-k,rz]]:[[k,0,rz],[-k,0,rz]];
  return trim(union([prism(r(-w,w),base,rz+1),hull([...at(r(-w,w),zE-.25-kr-.01),...at(r(-o,o),zE-.25),...at(r(-o,o),rz+1)])]),planes)};
const nave=saddle(true,KW,KE,KV,KO,RZ,K);
// Lisenen (0,6 m breed, 0,3 m diep) op de noordgevel tussen de traveeën en op de hoeken, en twee op de oostgevel naast de
// traptoren (foto's vanuit het noordoosten); ze eindigen onder de gootlijst of onder het dakvlak.
const lis=(u,v,n,z1,w=.6,d=.3)=>{const t=[-n[1],n[0]],p=[];for(const s of [-w/2,w/2])for(const [o,z] of [[-.2,B],[d,B],[d,z1-d],[-.2,z1]])p.push([u+t[0]*s+n[0]*o,v+t[1]*s+n[1]*o,z]);return hull(p)};
const lisenen=union([...[-6.5,-9.7,-12.9].map(u=>lis(u,KV,N,EAVE-.95)),
  ...[-2.9,2.9].map(v=>lis(KE,v,E,RZ-K*3.2-.3))]);

// Dakruiter op de nok bij de westgevel (luchtfoto: u = -10,2; AHN-piek 22,5 op 0,5 m): vierkante leien voet van 1,6 m die
// 0,5 m boven de nok uitkomt, een witte klokkenstoel van 1,5 m tot NAP +22,15, een uitzwenkende voet van 1,8 m en een
// vierzijdige leien spits tot NAP +25,5 (maten uit de foto's geschat; bol en kruis weggelaten).
const DU=-10.2,DB=1.6,DC=1.5,DS=1.8,DZ0=RZ+.5,DZ1=22.15,DZ2=22.4,DTOP=25.5;
const sq=(h,z)=>at(rect(DU-h,-h,DU+h,h),z);
const ruiter=union([prism(rect(DU-DB/2,-DB/2,DU+DB/2,DB/2),RZ-1.5,DZ0),prism(rect(DU-DC/2,-DC/2,DU+DC/2,DC/2),DZ0-.01,DZ1),
  hull([...sq(DC/2,DZ1-.01),...sq(DS/2,DZ2)]),hull([...sq(DS/2,DZ2-.01),[DU,0,DTOP]])]);

// Ronde traptoren midden voor de oostgevel (3D BAG: boog van v = -1,97 via u = 5,58 naar v = 1,98, middelpunt u = 3,6, straal
// 2,0): schacht tot NAP +16,0, een hoed die 0,2 m uitkraagt en een kegeldak (31 graden; 3D BAG 28) tegen de gevel tot NAP
// +17,6 (AHN 17,0 op 1,4 m en 16,7 op 1,9 m van het hart).
const TC=[3.6,0],TR=2.0,TZ=16.0,TH=16.25,TTOP=17.6;
const ring=(r,z,n=40)=>at(circle(TC,r,n),z);
const turret=union([prism(circle(TC,TR,40),B,TZ),hull([...ring(TR,TZ-.01),...ring(TR+.2,TH)]),hull([...ring(TR+.2,TH-.01),[TC[0],TC[1],TTOP]])]);

// Dwarsvleugel naar het zuiden: nok op NAP +17,62 (3D BAG 17,63-17,64, AHN 17,45-17,66) op u = 0, helling 0,74 (AHN 0,74 aan
// beide kanten), oostmuur op u = 3,65 met de dakrand op 3,85 (BAG 3,71-3,89, goot NAP +14,77; 3D BAG 14,78-14,93); aan de
// westkant loopt het dakvlak door tot u = -4,36 op NAP +14,4 over de rand van de entreevleugel (3D BAG). Zuidgevel op
// v = -23,05 (BAG); de vleugel loopt het dak van de kapel in (kilgoten).
const WZ=17.62,WS=-23.05,WE=3.65,WO=3.85,WEAVE=+(WZ-K*WO).toFixed(2);
const wing=union([saddle(false,WS,-3,WE,WO,WZ,K),trim(prism(rect(-4.36,WS,0,-3),B,WZ+1),[[K,0,WZ]])]);
// Lisenen op de oostmuur tussen zes traveeën van 3 m en op de zuidgevel op de hoeken en naast de vensters (foto's).
const wingLis=union([...[-8.05,-11.05,-14.05,-17.05,-20.05].map(v=>lis(WE,v,E,WEAVE-.6)),lis(WE,WS+.3,E,WEAVE-.6),
  ...[-3.4,-1.7,1.7,3.4].map(u=>lis(u,WS,S,WZ-K*(Math.abs(u)+.3)-.4,.5))]);

// Entreevleugel ten westen van de dwarsvleugel (BAG u = -17,09 tot -4,36, v = -25,05 tot de kapel; tussen u = -6,62 en de
// dwarsvleugel springt de gevel 2 m terug tot v = -23,05 voor de ingang): plat dak op NAP +14,3 (3D BAG 14,23-14,42, AHN
// 14,22-14,40). Daarop een vierkante piramidevormige lichtkap van 4,1 m, 45 graden gedraaid in het gebouwstelsel, met het
// hart op (-10,2, -11,7) en de top op NAP +16,7 (luchtfoto; 3D BAG 16,75).
const FZ=14.3,LC=[-10.2,-11.7],LR=2.9,LTOP=16.7;
const entry=prism([[-17.09,-25.05],[-6.62,-25.05],[-6.62,WS],[-4.2,WS],[-4.2,-KV+.1],[-15.07,-KV+.1],[-15.07,-3.97],[-17.09,-3.97]],B,FZ);
const lantern=hull([...at([[LC[0]-LR,LC[1]],[LC[0],LC[1]-LR],[LC[0]+LR,LC[1]],[LC[0],LC[1]+LR]],FZ-.01),[LC[0],LC[1],LTOP]]);
// Luifel boven de ingang in de terugsprong (foto vanuit het zuiden; AHN 14,4 tot v = -25): plaat van 1 m dik tot NAP +14,35.
const canopy=prism(rect(-6.62,-25.05,-4.2,WS+.1),FZ-.95,FZ+.05);

// Tussenbouw naar het kloostergebouw (BAG u = -24,7 tot de westgevel, v = -3,97 tot 4,9): plat dak op NAP +15,85 (3D BAG
// 15,78-15,85, AHN 15,8-15,87), langs de noordkant een lessenaarsdak van NAP +16,35 op v = 2,1 tot +14,65 aan de gevel
// (3D BAG 16,34-14,61; AHN 16,15 / 15,8 / 15,17 op v = 2 / 3 / 4).
const link=union([prism(rect(-24.7,-3.97,KW+.1,2.1),B,15.85),trim(prism(rect(-24.7,2.0,KW+.1,4.9),B,17),[[0,-.6,16.35+.6*2.1]])]);

// Lessenaarsaanbouw tegen de noordgevel (BAG u = -3,8 tot 3,98, v tot 9,07): dak van NAP +16,25 tegen de kapel naar
// +14,77 aan de goot (3D BAG 19 graden; AHN 16,3 / 15,8 / 15,5 / 15,15 op v = 5 / 6 / 7 / 8), lisenen op de hoeken en in het
// midden van de noordgevel (foto vanuit het noordoosten).
const LZ=16.25,LK=.35,LV=9.07;
const leanTo=trim(prism(rect(-3.8,KV-.2,3.98,LV),B,LZ+1),[[0,-LK,LZ+LK*4.84]]);
const leanLis=union([-3.5,0,3.68].map(u=>lis(u,LV,N,LZ-LK*(LV-4.84)-.35,.6,.25)));

// Vensters en deuren als blinde nissen; het profiel (s, z) op het gevelvlak wordt aan de achterkant evenveel verlaagd als de
// nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let i=0;i<=8;i++){const t=i*Math.PI/8;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const box=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const niche=([u,v],n,prof,depth=.35)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[.1,.1],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
const cuts=[];
// Noordgevel van de kapel: hoge rondboogvensters per travee van 3,2 m (foto van voor de aanbouw); onder de aanbouw dicht.
for(const u of [-4.9,-8.1,-11.3,-14.1])cuts.push(niche([u,KV],N,round(.8,G0+2.6,G0+4.7)));
// Dwarsvleugel: zes rondboogvensters in de oostmuur, drie hoge vensters in de zuidgevel (foto's vanuit het zuiden en
// noordoosten).
for(let i=0;i<6;i++)cuts.push(niche([WE,-6.55-3*i],E,round(.9,G0+1.3,G0+3.0)));
for(const u of [-.95,0,.95])cuts.push(niche([u,WS],S,box(.7,G0+1.0,G0+3.6)));
// Aanbouw: rondboogdeur in de oostkant, twee venstertweetallen in de noordgevel (foto vanuit het noordoosten).
cuts.push(niche([3.98,6.9],E,round(1.1,G0-1,G0+2.6),.3));
for(const u of [-2.1,1.9])for(const s of [-.35,.35])cuts.push(niche([u+s,LV],N,box(.4,G0+1.5,G0+2.7),.25));
// Entreevleugel: glazen dubbele deur onder de luifel; dakruiter: rondboog in elke zijde van de klokkenstoel.
cuts.push(niche([-5.4,WS],S,box(1.8,G0-1,G0+2.2),.3));
for(const [p,n] of [[[DU+DC/2,0],E],[[DU-DC/2,0],W],[[DU,DC/2],N],[[DU,-DC/2],S]])cuts.push(niche(p,n,round(.8,DZ0+.1,DZ1-.25),.3));

const solid=union([nave,lisenen,ruiter,turret,wing,wingLis,entry,lantern,canopy,link,leanTo,leanLis]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,9 m buiten de gevels (modelcoördinaten = gebouwstelsel): voor de traptoren en de aanbouw, langs de
// noordgevels, langs de oostmuur en voor de zuidgevel van de dwarsvleugel, voor en naast de entreevleugel.
const gp=[[6.3,0],[4.8,6.5],[0,9.9],[-9,5.0],[-13,5.0],[4.4,-9],[4.4,-18],[1.5,-23.9],[-5,-25.9],[-12,-25.9],[-17.9,-20],[-17.9,-9]];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Samen Op Weg-Kapel Duiven',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0226100000008421'],
  description:'Samen Op Weg-Kapel in Duiven (voormalige kapel van klooster Regina Pacis): zaalkapel onder een zadeldak van 36,5 graden met vierkante dakruiter en spits, ronde traptoren met kegeldak voor de oostgevel, lagere zuidvleugel onder zadeldak met rondboogvensters, plat afgedekte entreevleugel met piramidevormige lichtkap en luifel, tussenbouw naar het klooster en lessenaarsaanbouw aan de noordkant; X langs de nok naar de oostgevel, Y naar het noorden, oorsprong op de kruising van de nokken op het maaiveld (NAP +10,95).',
  realWorld:{groundNapM:G0,ridgeNapM:RZ,eavesNapM:EAVE,roofPitchDeg:36.5,naveM:[+(KE-KW).toFixed(2),2*KV],ridgeTurretTopNapM:DTOP,turretRadiusM:TR,turretRoofTopNapM:TTOP,wingRidgeNapM:WZ,wingEavesNapM:WEAVE,wingM:[2*WE,+(-3-WS).toFixed(2)],entryRoofNapM:FZ,lanternTopNapM:LTOP,linkRoofNapM:15.85,leanToTopNapM:LZ,bagBuilt:1900},
  sources:['https://reliwiki.nl/index.php/Duiven,_Rijksweg_56_-_Kapel_Regina_Pacis','https://www.openstreetmap.org/way/280888146','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0226100000008421','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
