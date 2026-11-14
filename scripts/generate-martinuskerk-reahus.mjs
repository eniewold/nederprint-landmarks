import {union,hull,prism,rect,ring3,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Martinuskerk van Reahûs (Roodhuis, Súdwest-Fryslân), Slypsterwei 3: rooms-katholieke neogotische pseudobasiliek uit
// 1892 van Alfred Tepe (BAG geeft bouwjaar 1870; Wikipedia en Reliwiki 1892), geen monument. Drie beuken onder één groot
// zadeldak met een westgevel aan weerszijden van de westtoren, een smaller koor met een driezijdige sluiting en naast het
// koor twee veelhoekig gesloten zijkapellen met elk een achtkante tentkap (Reliwiki; luchtfoto). De bakstenen westtoren
// heeft een iets bredere onderbouw met portaal en westvenster, een klokkenverdieping met spitsboogvormige galmgaten tussen
// blinde lancetten, een gootlijst op een rondboogfries en een leien naaldspits met ingesnoerde voet; tegen de zuidkant staat
// een achtkant traptorentje met spits. Aan de zuidoostkant een sacristie en aan de noordkant een lage aanbouw, beide plat.
// Gebouwstelsel: u langs de as naar het oosten (13,0 graden in RD: de langsgevels van BAG-pand 0140100000167750 lopen op
// 12,4-13,4 graden, de westgevel van de toren haaks daarop op 12,8), v naar het noorden, (u, v) = (0, 0) op RD 171704,26,
// 565525,99 (de noordwesthoek van de toren in de BAG). Alle hoogtes hieronder in NAP; het maaiveld rond de kerk ligt op
// NAP +0,1 tot 0,4 (AHN dtm_05m; mediaan 0,25, aan de oostkant 0,1). De oorsprong ligt op de as op u = 18 op NAP +0,25.
const slug='martinuskerk-reahus',deg=13,rad=deg*Math.PI/180,F0=[171704.26,565525.99],UM=18,VC=-3.05,G0=.25,B=G0-.3;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const O=[+(F0[0]+UM*Math.cos(rad)-VC*Math.sin(rad)).toFixed(2),+(F0[1]+UM*Math.sin(rad)+VC*Math.cos(rad)).toFixed(2)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const octagon=([cu,cv],r)=>Array.from({length:8},(_,k)=>{const t=(k+.5)*Math.PI/4,R=r/Math.cos(Math.PI/8);return [cu+R*Math.cos(t),cv+R*Math.sin(t)]});
const offsetPlan=(poly,ds)=>{const n=poly.length,lines=[];
  for(let k=0;k<n;k++){const a=poly[k],b=poly[(k+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nn=[(b[1]-a[1])/l,-(b[0]-a[0])/l];
    lines.push({p:[a[0]+nn[0]*ds[k],a[1]+nn[1]*ds[k]],d:[(b[0]-a[0])/l,(b[1]-a[1])/l]})}
  return poly.map((_,k)=>{const L1=lines[(k+n-1)%n],L2=lines[k],den=L1.d[0]*L2.d[1]-L1.d[1]*L2.d[0];
    const t=((L2.p[0]-L1.p[0])*L2.d[1]-(L2.p[1]-L1.p[1])*L2.d[0])/den;return [L1.p[0]+t*L1.d[0],L1.p[1]+t*L1.d[1]]})};
const OV=.3;
// Plattegrond uit de BAG: de drie beuken van de westgevel op u = 5,2 tot het koor, 15,1 m breed (zuidgevel v = -10,6,
// noordgevel v = 4,5; symmetrisch om de as v = -3,05). Het grote dak (AHN dsm_05m, vlakfit over u = 8-22: zuid 1,150,
// noord 1,136, dus 48,8 graden) heeft de nok op NAP +17,75 (fit; 3D BAG 17,7) op de as en de dakvoet op NAP +9,1 in de
// gevels; aan de oostkant eindigt het in een schild van 64 graden (3D BAG: 16,5 op u = 23,9 tot 10,7 op u = 26,6) dat
// tussen de kapellen en het koor verdwijnt. Nok hier NAP +17,8, gelijk aan die van het koor.
const RIDGE=17.8,S1=1.143,EAVE=9.1,UW=5.2,UH=27.4,V0=-10.6,V1=4.5;
const mainPlanes=(lift=0)=>[[0,S1,RIDGE-S1*VC+lift],[0,-S1,RIDGE+S1*VC+lift]];
const hipPlane=[-2.1,0,EAVE+2.1*UH];
// Goot: dak en goot steken 0,3 m over de langsgevels, met een kraag van 45 graden eronder.
const GB=8.45,mainBody=union([prism(rect(UW,V0,UH,V1),B,GB-.3),hull([...ring3(rect(UW,V0,UH,V1),GB-.3),...ring3(rect(UW,V0-OV,UH,V1+OV),GB)]),
  trim(prism(rect(UW,V0-OV,UH,V1+OV),GB,RIDGE+1),[...mainPlanes(),hipPlane])]);
// Westgevel: topgevel met een rand 0,3 m boven de dakvlakken (foto's van de toren: blinde boogjes langs de gevelrand).
const westGable=trim(prism(rect(UW,V0,UW+.35,V1),B,RIDGE+1),mainPlanes(.3));
// Koor (BAG): 7,2 m breed (v = -6,65 tot 0,55), recht tot u = 33,7 en driezijdig gesloten met een oostwand van 2,3 m op
// u = 36,15. Kap (AHN-fit u = 26,5-32: 2,076 en 2,048, dus 64 graden; 3D BAG 62-64) met de nok op NAP +17,8 tot u = 32,47
// (3D BAG) en drie schilden over de sluiting; dakvoet op NAP +10,4 in de gevels.
const CE=10.4,S2=2.06,RE=[32.47,VC];
const choirPlan=[[22,-6.65],[33.7,-6.65],[36.15,-4.2],[36.15,-1.9],[33.7,.55],[22,.55]];
const planeFromWall=([u0,v0],[u1,v1],eave,top,apex)=>{const l=Math.hypot(u1-u0,v1-v0),n=[(v1-v0)/l,-(u1-u0)/l];
  const d=n[0]*(u0-apex[0])+n[1]*(v0-apex[1]),s=(top-eave)/d;return [-s*n[0],-s*n[1],eave+s*(n[0]*u0+n[1]*v0)]};
const choirPlanes=[[0,S2,RIDGE-S2*VC],[0,-S2,RIDGE+S2*VC]];
for(let k=1;k<4;k++)choirPlanes.push(planeFromWall(choirPlan[k],choirPlan[k+1],CE,RIDGE,RE));
const CB=9.45,choirOut=offsetPlan(choirPlan,[OV,OV,OV,OV,OV,0]);
const choir=union([prism(choirPlan,B,CB-.3),hull([...ring3(choirPlan,CB-.3),...ring3(choirOut,CB)]),trim(prism(choirOut,CB,RIDGE+1),choirPlanes)]);
// Zijkapellen (Reliwiki: "veelhoekig gesloten zijkapellen naast het koor"): de zijbeuken lopen door tot een achtkante
// sluiting; de luchtfoto toont op beide een achtkante tentkap van circa 5 m breed. Hart op u = 29,35 en v = -8,35 en 2,25
// (symmetrisch; 3D BAG-top 29,1 / -8,4 en 2,3), binnenstraal 2,25 tot in de zijgevels; top NAP +14,9 (3D BAG 14,9; DSM
// 14,8), voet NAP +9,1 in de gevels, dus 69 graden; 0,3 m overstek op een kraag van 45 graden.
const chapel=(cv)=>{const c=[29.35,cv],r=2.25,top=14.9,s=(top-EAVE)/r,zo=EAVE-s*OV;
  return union([prism(octagon(c,r),B,zo-.3),prism(rect(27,cv-r,29.35,cv+r),B,zo-.3),hull([...ring3(octagon(c,r),zo-.3),...ring3(octagon(c,r+OV),zo)]),
    hull([...ring3(octagon(c,r+OV),zo),[c[0],c[1],top]])])};
// Aanbouwen (BAG, AHN): sacristie aan de zuidoostkant tot NAP +4,6 en een aanbouw aan de noordkant tot NAP +3,15, beide
// met plat dak; de strook tussen de zuidgevel en het buurpand (u = 6,2-12,1) tot NAP +3,4.
const annexes=union([prism(rect(21.45,-16.62,29.3,V0+.1),B,4.6),prism(rect(20.05,V1-.1,29.2,7.09),B,3.15),prism(rect(6.17,-11.36,12.12,V0+.1),B,3.4)]);
// Dakkapellen (luchtfoto en foto uit het zuidwesten; DSM 0,9-1,5 m boven het dakvlak): een kleine dakkapel met zadeldakje
// halverwege elk dakvlak op u = 19,4, 1,3 m breed.
const dormer=(front,back)=>{const z0=RIDGE-S1*Math.abs(front-VC)-1,ze=12.0,zr=12.85;
  return union([prism(rect(18.75,Math.min(front,back),20.05,Math.max(front,back)),z0,ze),
    hull([[18.75,front,ze],[20.05,front,ze],[18.75,back,ze],[20.05,back,ze],[19.4,front,zr],[19.4,back,zr]])])};
// Toren (BAG, AHN, foto's): onderbouw van 6,1 m in het vierkant (u = 0-6,1) tot NAP +13,5, met een versprong van 0,45 m
// op een schuine kraag naar de klokkenverdieping van 5,2 m (DSM: 24-25 op de randen van u = 0,5-5,5 en v = -0,5 tot
// -5,6), muren tot NAP +22,6, gootlijst tot NAP +23,2 met 0,3 m overstek. Daarop de leien naald: een ingesnoerde voet van
// het vierkant naar een achtkant met binnenstraal 2,2 op NAP +25,2 en een achtkante naald tot NAP +39,8 (DSM 40,2 op het
// hart met bol en windvaan, 36,2-38,4 op de pixels eromheen; helling 6,6 zoals in het DSM).
const TC=[3.05,VC],sq=(h,z)=>ring3(rect(TC[0]-h,TC[1]-h,TC[0]+h,TC[1]+h),z);
const TB=13.5,TW=22.6,TK=23.2,TO=25.2,TT=39.8;
const tower=union([prism(rect(0,-6.1,6.1,0),B,TB),hull([...sq(3.05,TB),...sq(2.6,TB+.45)]),prism(rect(.45,-5.65,5.65,-.45),TB,TW),
  hull([...sq(2.6,TW),...sq(2.9,TW+.3)]),prism(rect(.15,-5.95,5.95,-.15),TW+.3,TK),
  hull([...sq(2.9,TK),...ring3(octagon(TC,2.2),TO)]),hull([...ring3(octagon(TC,2.2),TO-.05),[TC[0],TC[1],TT]])]);
// Traptorentje (BAG, luchtfoto): achtkant van 2,64 m breed tegen de zuidkant van de toren, hart u = 3,02, v = -6,54;
// gootlijst op NAP +13,3 en een achtkant spitsje tot NAP +16,8 (foto uit het zuidwesten; DSM 16,9 bij het hart).
const ST=[3.02,-6.54],stair=union([prism(octagon(ST,1.32),B,13.0),hull([...ring3(octagon(ST,1.32),13.0),...ring3(octagon(ST,1.52),13.2)]),
  hull([...ring3(octagon(ST,1.52),13.2),[ST[0],ST[1],16.8]])]);
// Steunberen (BAG: 0,65 m breed en 0,76 m diep; hier 0,9 m breed) tegen de langsgevels tussen de traveeën, op de hoeken
// van de koorsluiting en op de sluitingen van de kapellen, met een schuine afdekking.
const butt=(x,y,a,top,depth=.8,w=.9)=>{const p=[];for(const s of [-w/2,w/2])p.push([-.2,s,B],[depth,s,B],[-.2,s,top],[depth,s,top-1.1]);
  return hull(p).rotate([0,0,a]).translate([x,y,0])};
const chapelV=[-8.35,2.25],R8=2.25/Math.cos(Math.PI/8),corner=(cv,t)=>[29.35+R8*Math.cos(t*Math.PI/180),cv+R8*Math.sin(t*Math.PI/180)];
const buttresses=union([...[6.55,11.8,16.75].flatMap(u=>[butt(u,V0,-90,7.2),butt(u,V1,90,7.2)]),
  butt(33.7,-6.65,-67.5,7.6),butt(36.15,-4.2,-22.5,7.6),butt(36.15,-1.9,22.5,7.6),butt(33.7,.55,67.5,7.6),
  butt(...corner(chapelV[0],-67.5),-67.5,7.2),butt(...corner(chapelV[0],-22.5),-22.5,7.2),butt(...corner(chapelV[1],67.5),67.5,7.2),butt(...corner(chapelV[1],22.5),22.5,7.2)]);
// Vensters en deuren als blinde nissen met een spitse top van 45 graden. niche: breedte langs de gevel, diepte naar binnen
// vanaf 0,1 m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
const S_=[0,-1],N_=[0,1],W_=[-1,0],E_=[1,0],dirv=a=>[Math.cos(a*Math.PI/180),Math.sin(a*Math.PI/180)],cuts=[];
// Zijbeuken (foto uit het zuidwesten): hoge spitsboogvensters van 1,7 m met maaswerk in elke travee, NAP +2,6 tot 7,9;
// boven de aanbouwen alleen het bovendeel.
for(const u of [9.2,14.3])cuts.push(niche(u,V0,1.7,2.6,7.9,S_),niche(u,V1,1.7,2.6,7.9,N_));
cuts.push(niche(19.3,V0,1.7,2.6,7.9,S_),niche(19.3,V1,1.7,3.6,7.9,N_),niche(24.3,V0,1.7,5.2,7.9,S_),niche(24.3,V1,1.7,3.6,7.9,N_));
// Westgevels van de zijbeuken: spitsboogvenster van 1,4 m (foto van de ingang); toren: portaal van 2,0 m tot NAP +4,2 en
// een westvenster van 2,4 m met vier lichten, NAP +5,0 tot 11,0.
cuts.push(niche(UW,-8.35,1.4,2.6,7.6,W_),niche(UW,2.25,1.4,2.6,7.6,W_),niche(0,VC,2.0,G0,4.2,W_,.5),niche(0,VC,2.4,5.0,11.0,W_));
// Koorsluiting en kapellen: spitsboogvensters op de schuine zijden en de oostwand, op de kapellen op de oost- en buitenzijde.
cuts.push(niche(36.15,VC,1.2,4.0,9.4,E_),niche(34.925,-5.425,1.2,4.0,9.4,dirv(-45)),niche(34.925,-.675,1.2,4.0,9.4,dirv(45)));
for(const [cv,s] of [[chapelV[0],-1],[chapelV[1],1]]){const c=[29.35,cv];cuts.push(niche(c[0]+2.25,cv,1.0,3.5,7.6,E_),niche(c[0]+2.25*Math.SQRT1_2,cv+s*2.25*Math.SQRT1_2,1.0,5.2,7.6,dirv(45*s)))}
// Klokkenverdieping (foto's): per zijde een galmgat van 1,5 m tussen twee blinde lancetten van 0,6 m, NAP +15,0 tot 21,6.
const tcuts=[];for(const [x,y,n,along] of [[.45,VC,W_,[0,1]],[5.65,VC,E_,[0,1]],[TC[0],-5.65,S_,[1,0]],[TC[0],-.45,N_,[1,0]]]){
  tcuts.push(niche(x,y,1.5,17.0,21.6,n,.35));for(const d of [-1.65,1.65])tcuts.push(niche(x+along[0]*d,y+along[1]*d,.6,15.0,21.3,n,.3))}
const body=union([mainBody,westGable,choir,chapel(chapelV[0]),chapel(chapelV[1]),annexes,dormer(-9.3,-6.5),dormer(3.2,.4),buttresses]).subtract(union(cuts));
const solid=union([body,tower.subtract(union(tcuts)),stair]).translate([-UM,-VC,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,75 m buiten de gevels: langs beide langsgevels (zuid alleen tussen het buurpand en de sacristie), voor de
// toren en de westgevels, voor de noordaanbouw en aan de oostkant om het koor.
const gp=(u,v)=>[+(u-UM).toFixed(2),+(v-VC).toFixed(2)];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Martinuskerk Reahûs',origin:O,xAxis:axis,groundOffsetMetres:-.2,
  groundSamplePoints:[gp(14.5,-11.35),gp(18.5,-11.35),gp(8,5.25),gp(13,5.25),gp(17.5,5.25),gp(24,7.85),gp(-.75,-1.5),gp(-.75,-4.6),gp(4.45,-9),gp(4.45,2.5),gp(37,VC),gp(33.5,-11.4),gp(33.5,5.3)],
  replacesBuildings:['NL.IMBAG.Pand.0140100000167750'],
  description:'Sint-Martinuskerk van Reahûs (Súdwest-Fryslân): neogotische pseudobasiliek uit 1892 van Alfred Tepe met drie beuken onder één zadeldak, een smaller koor met driezijdige sluiting, twee achtkant gesloten zijkapellen met tentkappen, platte aanbouwen en een westtoren met traptorentje en leien naaldspits; X langs de as naar het oosten, Y naar het noorden, oorsprong op de as 18 m achter de westgevel van de toren op het maaiveld.',
  realWorld:{groundNapM:G0,eavesNapM:EAVE,ridgeNapM:RIDGE,roofPitchDeg:48.8,choirPitchDeg:64,churchM:[36.15,15.1],towerM:[5.2,5.2],towerCorniceNapM:TK,spireTopNapM:TT,ahnTopNapM:40.24,chapelTopNapM:14.9,built:1892,bagBouwjaar:1870},
  sources:['https://nl.wikipedia.org/wiki/Sint-Martinuskerk_(Roodhuis)','https://www.reliwiki.nl/index.php/Reahus,_Slypsterwei_3_-_Martinus','https://commons.wikimedia.org/wiki/Category:Martinuskerk,_Reah%C3%BBs','https://www.openstreetmap.org/way/292960906','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0140100000167750','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
