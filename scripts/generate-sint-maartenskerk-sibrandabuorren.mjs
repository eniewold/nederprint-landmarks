import {union,hull,prism,rect,ring3,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Maartenskerk (Sint-Martenstsjerke) van Sibrandabuorren (Súdwest-Fryslân), It Lange Ein 44: hervormde zaalkerk uit 1872
// (de BAG geeft bouwjaar 1850) op het verhoogde kerkhof, rijksmonument 32318. Een driezijdig gesloten zaal onder een
// zadeldak met drie schilden over de sluiting, lisenen tussen vier traveeën met rondboogvensters, en aan de zuidoostkant een
// voorgevel met hoekpijlers met pinakels, een middenrisaliet met de deur en daarop een houten geveltoren: een witte vierkante
// klokkenkamer met galmgaten, een gootlijst met een fronton op elke zijde en een ingesnoerde achtkante leien spits (foto's
// Commons en RCE 20199600 en 20345840).
// Gebouwstelsel: s langs de as naar het noordwesten (145,57 graden in RD: de langsgevels van BAG-pand 0055100000253458
// lopen op -34,80 en -34,07 graden), t 90 graden linksom (naar het zuidwesten), (s, t) = (0, 0) op RD 177371,22, 564636,51:
// de voorgevel op de as. Alle hoogtes in NAP; het kerkhof rond de kerk ligt op NAP +0,9 (voorgevel) tot 1,4 (sluiting)
// (AHN dtm_05m). De oorsprong ligt op de as op s = 9 op NAP +1,1.
const slug='sint-maartenskerk-sibrandabuorren',deg=145.566,rad=deg*Math.PI/180,F0=[177371.22,564636.51],UM=9,G0=1.1,B=G0-.3;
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
// Plattegrond (BAG, symmetrisch gemaakt): het schip van de voorgevel (s = 0) tot s = 15,5, 9,24 m breed (t = +-4,62), en
// een driezijdige sluiting met een eindwand van 4,9 m op s = 19,6.
const W=4.62,UE=15.5,UC=19.6,HC=2.45;
const plan=[[0,-W],[UE,-W],[UC,-HC],[UC,HC],[UE,W],[0,W]];
// Dak (AHN dsm_05m, vlakfit over s = 4-14: 1,003 en 1,015, dus 45,2 graden; 3D BAG 45,0-45,5): nok op NAP +13,2 op de as
// (AHN 13,1-13,2, 3D BAG 13,23), dakvoet op NAP +8,55 in de langsgevels (AHN-fit 8,59 en 8,51). Over de sluiting drie
// schilden vanaf hetzelfde gootniveau naar het nokeinde op s = 15,4 (AHN: helling 1,12 op de as, 3D BAG nokeinde 15,35).
const RIDGE=13.2,EAVE=8.55,S=(RIDGE-EAVE)/W,RE=[15.4,0],OV=.3;
const planes=[[0,S,RIDGE],[0,-S,RIDGE]];for(let k=1;k<4;k++)planes.push(planeFromWall(plan[k],plan[k+1],EAVE,RIDGE,RE));
// Goot: dak en goot steken 0,3 m over de gevels (niet over de voorgevel), met een kraag van 45 graden eronder.
const GB=EAVE-OV*S,out=offsetPlan(plan,[OV,OV,OV,OV,OV,0]);
const nave=union([prism(plan,B,GB-OV),hull([...ring3(plan,GB-OV),...ring3(out,GB)]),trim(prism(out,GB,RIDGE+1),planes)]);
// Voorgevel: topgevel met een rand 0,3 m boven de dakvlakken (foto RCE 20345840).
const frontGable=trim(prism(rect(0,-W,.45,W),B,RIDGE+1),planes.slice(0,2).map(([a,b,c])=>[a,b,c+.3]));
// Hoekpijlers op de voorhoeken (foto's): 0,9 m in het vierkant tot NAP +10,1, met een pinakel tot NAP +10,8.
const pier=(t0,t1)=>{const r=rect(-.2,t0,.7,t1),c=[.25,(t0+t1)/2];return union([prism(r,B,10.1),hull([...ring3(r,10.05),[c[0],c[1],10.8]])])};
const piers=union([pier(-W-.3,-W+.6),pier(W-.6,W+.3)]);
// Middenrisaliet (BAG: 0,39 m voor de gevel, 3,2 m breed) met de deur, tot onder de toren.
const TW=1.6,TF=-.4,TB=2.8;
const risalit=prism(rect(TF,-TW,0,TW),B,EAVE+1);
// Lisenen (foto's): 0,9 m breed en 0,25 m uit de gevel tussen de vier traveeën van de langsgevels (travee 3,4 m, met een smalle
// travee zonder venster bij de voorgevel tot s = 1,9) en op de hoeken van de sluiting, tot onder de goot.
const lisene=(u,v,a)=>prism(rect(-.3,-.45,.25,.45),B,GB-OV).rotate([0,0,a]).translate([u,v,0]);
const BAY=3.4,L0=1.9,bis=(p,q)=>Math.atan2(p[1]+q[1],p[0]+q[0])*180/Math.PI;
const n1=[0,-1],n2=[Math.SQRT1_2,-Math.SQRT1_2],n3=[1,0],n4=[Math.SQRT1_2,Math.SQRT1_2],n5=[0,1];
const lisenen=union([...[0,1,2,3].flatMap(k=>[lisene(L0+k*BAY,-W,-90),lisene(L0+k*BAY,W,90)]),
  lisene(UE,-W,bis(n1,n2)),lisene(UC,-HC,bis(n2,n3)),lisene(UC,HC,bis(n3,n4)),lisene(UE,W,bis(n4,n5))]);
// Toren (AHN, BAG, foto's): houten klokkenkamer van 3,2 bij 3,2 m op het risaliet (s = -0,4 tot 2,8), tot NAP +15,0; de
// gootlijst steekt 0,4 m uit (AHN: vlak van 4 bij 4 m op NAP +15,7) op een kraag van 45 graden, tot NAP +15,6. Op elke
// zijde een fronton tot NAP +16,4 (AHN 16,1-16,6 midden op de voor- en achterzijde). Daarop de ingesnoerde achtkante
// leien spits: een uitlopende voet met binnenstraal 1,45 die op NAP +17,0 insnoert tot 0,95, en een naald tot NAP +23,0
// (DSM 24,5 op het hart, met bol, kruis en windhaan).
const TC=[(TF+TB)/2,0],TK=15.0,TO=.4,TL=15.6,TP=16.4,TS=17.0,TT=23.0;
const cr=rect(TF-TO,-TW-TO,TB+TO,TW+TO),[c0,c1]=[TF-TO,TB+TO];
const tower=union([prism(rect(TF,-TW,TB,TW),B,TK),hull([...ring3(rect(TF,-TW,TB,TW),TK-TO),...ring3(cr,TK)]),prism(cr,TK-.01,TL),
  hull([...ring3(cr,TL-.01),[c0,0,TP],[c1,0,TP]]),hull([...ring3(cr,TL-.01),[TC[0],-TW-TO,TP],[TC[0],TW+TO,TP]]),
  hull([...ring3(octagon(TC,1.45),TL),...ring3(octagon(TC,.95),TS)]),hull([...ring3(octagon(TC,.95),TS-.05),[TC[0],TC[1],TT]])]);
// Vensters en deuren als blinde nissen met een spitse top van 45 graden. niche: breedte langs de gevel, diepte naar binnen
// vanaf 0,1 m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
const cuts=[];
// Langsgevels (foto's): rondboogvensters van 1,5 m in elke travee, NAP +3,1 tot 6,4.
for(let k=0;k<4;k++){const u=L0+(k+.5)*BAY;cuts.push(niche(u,-W,1.5,3.1,6.4,n1),niche(u,W,1.5,3.1,6.4,n5))}
// Sluiting: blinde bogen van 1,9 m op de schuine zijden en de eindwand, NAP +2,6 tot 6,6 (foto's van de zuidwestkant).
cuts.push(niche((UE+UC)/2,-(W+HC)/2,1.9,2.6,6.6,n2,.3),niche((UE+UC)/2,(W+HC)/2,1.9,2.6,6.6,n4,.3),niche(UC,0,1.9,2.6,6.6,n3,.3));
// Voorgevel naast het risaliet: rondboogvensters van 1,4 m, NAP +3,1 tot 6,0; in het risaliet de deur met bovenlicht van
// 1,4 m tot NAP +4,4 (foto RCE 20345840).
const fc=(W-.6+TW)/2;cuts.push(niche(0,-fc,1.4,3.1,6.0,[-1,0]),niche(0,fc,1.4,3.1,6.0,[-1,0]),niche(TF,0,1.4,G0,4.4,[-1,0],.45));
// Toren: per zijde twee galmgaten van 0,6 m, NAP +13,45 tot 14,65.
const tcuts=[];
for(const d of [-.7,.7])tcuts.push(niche(TF,d,.6,13.45,14.65,[-1,0],.3),niche(TB,d,.6,13.45,14.65,[1,0],.3),niche(TC[0]+d,-TW,.6,13.45,14.65,[0,-1],.3),niche(TC[0]+d,TW,.6,13.45,14.65,[0,1],.3));
const body=union([nave,frontGable,piers,lisenen,risalit]).subtract(union(cuts));
const solid=union([body,tower.subtract(union(tcuts))]).translate([-UM,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,75 m buiten de gevels: langs beide langsgevels, voor de voorgevel en rond de sluiting.
const gp=(u,v)=>[+(u-UM).toFixed(2),+v.toFixed(2)];
const dn=(p,q,n)=>[(p[0]+q[0])/2+n[0]*.75,(p[1]+q[1])/2+n[1]*.75];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Maartenskerk Sibrandabuorren',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[gp(3,-5.4),gp(8.5,-5.4),gp(14,-5.4),gp(3,5.4),gp(8.5,5.4),gp(14,5.4),gp(-1.15,0),gp(-.75,-3),gp(-.75,3),gp(UC+.75,0),gp(...dn(plan[1],plan[2],n2)),gp(...dn(plan[3],plan[4],n4))],
  replacesBuildings:['NL.IMBAG.Pand.0055100000253458'],
  description:'Sint-Maartenskerk van Sibrandabuorren (Súdwest-Fryslân): driezijdig gesloten zaalkerk uit 1872 op het verhoogde kerkhof onder een zadeldak met schilden over de sluiting, lisenen en rondboogvensters, voorgevel met hoekpijlers, pinakels en middenrisaliet, en een houten geveltoren met frontons en ingesnoerde achtkante spits; X langs de as naar het noordwesten (naar de sluiting), Y naar het zuidwesten, oorsprong op de as 9 m achter de voorgevel op het maaiveld.',
  realWorld:{groundNapM:G0,eavesNapM:EAVE,ridgeNapM:RIDGE,roofPitchDeg:45.2,churchM:[UC,2*W],towerM:[3.2,3.2],towerCorniceNapM:TL,spireTopNapM:TT,ahnTopNapM:24.47,built:1872,bagBouwjaar:1850},
  sources:['https://www.reliwiki.nl/index.php/Sibrandabuorren,_It_Lange_Ein_44_-_Hervormde_kerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/32318','https://en.wikipedia.org/wiki/Sibrandabuorren','https://commons.wikimedia.org/wiki/Category:Hervormde_kerk,_Sibrandabuorren','https://www.openstreetmap.org/way/292996339','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0055100000253458','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
