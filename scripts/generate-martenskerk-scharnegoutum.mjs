import {union,hull,prism,rect,ring3,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Martenskerk van Scharnegoutum (Skearnegoutum, Súdwest-Fryslân), Achterbuorren 2: hervormde zaalkerk uit 1861 naar ontwerp
// van M.N. Molenaar (eerste steen 3 juni 1861; de BAG geeft bouwjaar 1800), rijksmonument 460741 (kerk, om het orgel) en
// 39813 (toren). Een driezijdig gesloten zaal onder een zadeldak met drie schilden over de sluiting, lisenen tussen vijf
// traveeën met rondboogvensters, en aan de westkant een half ingebouwde toren van drie geledingen met een gootlijst en een
// ingesnoerde achtkante leien naaldspits. De westgevel heeft naast de toren twee vleugels met een opstaande gevelrand,
// hoekpijlers die boven de goot uitsteken en een schoorsteen achter de zuidwestelijke pijler (foto's RCE en Commons).
// Gebouwstelsel: u langs de as naar het oosten (-0,75 graden in RD: de langsgevels van BAG-pand 0683100000289716 lopen op
// -0,78 en -0,71 graden), v naar het noorden, (u, v) = (0, 0) op RD 174554,20, 563759,69: de westgevel van het schip op de
// as. Alle hoogtes in NAP; het maaiveld op de terp rond de kerk ligt op NAP +2,5 tot 2,9 (AHN dtm_05m, mediaan 2,7).
// De oorsprong ligt op de as op u = 10 op NAP +2,7.
const slug='martenskerk-scharnegoutum',deg=-.75,rad=deg*Math.PI/180,F0=[174554.2,563759.69],UM=10,G0=2.7,B=G0-.3;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const O=[+(F0[0]+UM*Math.cos(rad)).toFixed(2),+(F0[1]+UM*Math.sin(rad)).toFixed(2)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const octagon=([cu,cv],r)=>Array.from({length:8},(_,k)=>{const t=(k+.5)*Math.PI/4,R=r/Math.cos(Math.PI/8);return [cu+R*Math.cos(t),cv+R*Math.sin(t)]});
const offsetPlan=(poly,ds)=>{const n=poly.length,lines=[];
  for(let k=0;k<n;k++){const a=poly[k],b=poly[(k+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]),nn=[(b[1]-a[1])/l,-(b[0]-a[0])/l];
    lines.push({p:[a[0]+nn[0]*ds[k],a[1]+nn[1]*ds[k]],d:[(b[0]-a[0])/l,(b[1]-a[1])/l]})}
  return poly.map((_,k)=>{const L1=lines[(k+n-1)%n],L2=lines[k],den=L1.d[0]*L2.d[1]-L1.d[1]*L2.d[0];
    const t=((L2.p[0]-L1.p[0])*L2.d[1]-(L2.p[1]-L1.p[1])*L2.d[0])/den;return [L1.p[0]+t*L1.d[0],L1.p[1]+t*L1.d[1]]})};
const planeFromWall=([u0,v0],[u1,v1],eave,top,apex)=>{const l=Math.hypot(u1-u0,v1-v0),n=[(v1-v0)/l,-(u1-u0)/l];
  const d=n[0]*(u0-apex[0])+n[1]*(v0-apex[1]),s=(top-eave)/d;return [-s*n[0],-s*n[1],eave+s*(n[0]*u0+n[1]*v0)]};
// Plattegrond (BAG, symmetrisch gemaakt): het schip van de westgevel (u = 0) tot u = 20,33, 9,68 m breed (v = +-4,84), en
// een driezijdige sluiting met een oostwand van 4,06 m op u = 23,18.
const W=4.84,UE=20.33,UC=23.18,HC=2.03;
const plan=[[0,-W],[UE,-W],[UC,-HC],[UC,HC],[UE,W],[0,W]];
// Dak (AHN dsm_05m, vlakfit over u = 3,5-19,8: 0,989 en 0,976, dus 44,5 graden; 3D BAG 44,1-44,7): nok op NAP +16,03 op de
// as, dakvoet op NAP +11,27 in de langsgevels (3D BAG 11,25-11,31). Over de sluiting drie schilden vanaf hetzelfde goot-
// niveau naar het nokeinde op u = 20,1 (AHN-fit oostschild 1,517, dus 56,6 graden, en 53 graden op de schuine zijden).
const RIDGE=16.03,EAVE=11.27,S=.983,RE=[20.1,0],OV=.3;
const planes=[[0,S,RIDGE],[0,-S,RIDGE]];for(let k=1;k<4;k++)planes.push(planeFromWall(plan[k],plan[k+1],EAVE,RIDGE,RE));
// Goot: dak en goot steken 0,3 m over de gevels (niet over de westgevel), met een kraag van 45 graden eronder.
const GB=EAVE-OV*S,out=offsetPlan(plan,[OV,OV,OV,OV,OV,0]);
const nave=union([prism(plan,B,GB-OV),hull([...ring3(plan,GB-OV),...ring3(out,GB)]),trim(prism(out,GB,RIDGE+1),planes)]);
// Westgevel: de vleugels naast de toren met een gevelrand 0,3 m boven de dakvlakken (foto RCE 20279712).
const westGable=trim(prism(rect(0,-W,.45,W),B,RIDGE+1),planes.slice(0,2).map(([a,b,c])=>[a,b,c+.3]));
// Hoekpijlers op de westhoeken (foto's): 0,9 m in het vierkant tot NAP +12,5, ruim 1 m boven de goot; schoorsteen achter de
// zuidwestelijke pijler tot NAP +13,6 (foto's RCE 20279712 en 20279714).
const piers=union([prism(rect(-.2,-W-.3,.7,-W+.6),B,12.5),prism(rect(-.2,W-.6,.7,W+.3),B,12.5),prism(rect(.75,-4.6,1.65,-3.7),10,13.6)]);
// Lisenen (foto's): 0,9 m breed en 0,25 m uit de gevel tussen de vijf traveeën van de langsgevels (travee 4,07 m) en op de
// hoeken van de sluiting, tot onder de goot.
const lisene=(u,v,a)=>prism(rect(-.3,-.45,.25,.45),B,GB-OV).rotate([0,0,a]).translate([u,v,0]);
const BAY=UE/5,bis=(p,q)=>Math.atan2(p[1]+q[1],p[0]+q[0])*180/Math.PI;
const n1=[0,-1],n2=[Math.SQRT1_2,-Math.SQRT1_2],n3=[1,0],n4=[Math.SQRT1_2,Math.SQRT1_2],n5=[0,1];
const lisenen=union([...[1,2,3,4].flatMap(k=>[lisene(k*BAY,-W,-90),lisene(k*BAY,W,90)]),
  lisene(UE,-W,bis(n1,n2)),lisene(UC,-HC,bis(n2,n3)),lisene(UC,HC,bis(n3,n4)),lisene(UE,W,bis(n4,n5))]);
// Toren (BAG, AHN, foto's): 4,5 m (u = -1,9 tot 2,6) bij 4,54 m (v = +-2,27), voor 1,9 m uit de westgevel. Eerste geleding
// tot de witte band op NAP +8,3, tweede geleding 0,18 m terug tot NAP +17,3, klokkenverdieping nog 0,15 m terug tot NAP
// +21,7; de gootlijst steekt daarna 0,15 m buiten de onderbouw uit, tot NAP +22,55 (AHN 22,4-22,6; 3D BAG 22,5). Daarop de
// ingesnoerde achtkante leien naald: een uitlopende voet met binnenstraal 1,6 die op NAP +23,3 insnoert tot 1,2 en een
// naald tot NAP +33,0 (DSM 35,1 op het hart met bol, kruis en windhaan).
const TC=[.35,0],sq=(h,z)=>ring3(rect(TC[0]-2.25-h,-2.27-h,TC[0]+2.25+h,2.27+h),z);
const T1=8.3,T2=17.3,T3=21.7,TK=22.55,TS=23.3,TT=33.0,I2=.18,I3=.33,TO=.15;
const tower=union([prism(rect(-1.9,-2.27,2.6,2.27),B,T1),hull([...sq(0,T1-.05),...sq(-I2,T1+I2-.05)]),prism(rect(-1.9+I2,-2.27+I2,2.6-I2,2.27-I2),T1,T2),
  hull([...sq(-I2,T2-.05),...sq(-I3,T2+I3-I2-.05)]),prism(rect(-1.9+I3,-2.27+I3,2.6-I3,2.27-I3),T2,T3),
  hull([...sq(-I3,T3),...sq(TO,T3+I3+TO)]),prism(rect(-1.9-TO,-2.27-TO,2.6+TO,2.27+TO),T3+I3+TO-.01,TK),
  hull([...ring3(octagon(TC,1.6),TK-.01),...ring3(octagon(TC,1.2),TS)]),hull([...ring3(octagon(TC,1.2),TS-.05),[TC[0],TC[1],TT]])]);
// Vensters en deuren als blinde nissen met een spitse top van 45 graden. niche: breedte langs de gevel, diepte naar binnen
// vanaf 0,1 m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
const cuts=[];
// Langsgevels (foto's): rondboogvensters van 1,6 m in elke travee, NAP +5,6 tot 9,0.
for(let k=0;k<5;k++){const u=(k+.5)*BAY;cuts.push(niche(u,-W,1.6,5.6,9.0,n1),niche(u,W,1.6,5.6,9.0,n5))}
// Sluiting: grotere vensters van 1,9 m op de schuine zijden, NAP +5,6 tot 9,3; in de oostwand een blinde boog (foto RCE
// 20279714).
cuts.push(niche((UE+UC)/2,-(W+HC)/2,1.9,5.6,9.3,n2),niche((UE+UC)/2,(W+HC)/2,1.9,5.6,9.3,n4),niche(UC,0,1.9,4.2,9.3,n3,.35));
// Westgevel naast de toren: rondboogvensters van 1,2 m, NAP +5,4 tot 8,6.
cuts.push(niche(0,-3.6,1.2,5.4,8.6,[-1,0]),niche(0,3.6,1.2,5.4,8.6,[-1,0]));
// Toren: deur met bovenlicht van 1,6 m tot NAP +6,2; in de tweede geleding een blinde boog van 2,0 m met het oculus, NAP
// +8,8 tot 10,6; in de klokkenverdieping per zijde een galmgat van 1,2 m, NAP +17,8 tot 20,8.
const tcuts=[niche(-1.9,0,1.6,G0,6.2,[-1,0],.45),niche(-1.9+I2,0,2.0,8.8,10.6,[-1,0],.35)];
for(const [x,y,n] of [[-1.9+I3,0,[-1,0]],[2.6-I3,0,[1,0]],[TC[0],-2.27+I3,[0,-1]],[TC[0],2.27-I3,[0,1]]])tcuts.push(niche(x,y,1.2,17.8,20.8,n,.35));
const body=union([nave,westGable,piers,lisenen]).subtract(union(cuts));
const solid=union([body,tower.subtract(union(tcuts))]).translate([-UM,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,75 m buiten de gevels: langs beide langsgevels, voor de toren en de westvleugels, en rond de sluiting.
const gp=(u,v)=>[+(u-UM).toFixed(2),+v.toFixed(2)];
const dn=(p,q,n)=>[(p[0]+q[0])/2+n[0]*.75,(p[1]+q[1])/2+n[1]*.75];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Martenskerk Scharnegoutum',origin:O,xAxis:axis,groundOffsetMetres:-.4,
  groundSamplePoints:[gp(3,-5.6),gp(10,-5.6),gp(17,-5.6),gp(3,5.6),gp(10,5.6),gp(17,5.6),gp(-2.65,0),gp(-.75,-3.6),gp(-.75,3.6),gp(UC+.75,0),gp(...dn(plan[1],plan[2],n2)),gp(...dn(plan[3],plan[4],n4))],
  replacesBuildings:['NL.IMBAG.Pand.0683100000289716'],
  description:'Martenskerk van Scharnegoutum (Súdwest-Fryslân): driezijdig gesloten zaalkerk uit 1861 van M.N. Molenaar onder een zadeldak met schilden over de sluiting, lisenen en rondboogvensters, westgevel met hoekpijlers en een half ingebouwde toren van drie geledingen met gootlijst en ingesnoerde achtkante naaldspits; X langs de as naar het oosten, Y naar het noorden, oorsprong op de as 10 m achter de westgevel van het schip op het maaiveld.',
  realWorld:{groundNapM:G0,eavesNapM:EAVE,ridgeNapM:RIDGE,roofPitchDeg:44.5,churchM:[UC,2*W],towerM:[4.5,4.54],towerCorniceNapM:TK,spireTopNapM:TT,ahnTopNapM:35.14,built:1861,bagBouwjaar:1800},
  sources:['https://nl.wikipedia.org/wiki/Martenskerk_(Scharnegoutum)','https://www.reliwiki.nl/index.php/Scharnegoutum,_Achterbuorren_2_-_Martenskerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/460741','https://monumentenregister.cultureelerfgoed.nl/monumenten/39813','https://commons.wikimedia.org/wiki/Category:Martenskerk_(Scharnegoutum)','https://www.openstreetmap.org/way/293001712','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0683100000289716','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
