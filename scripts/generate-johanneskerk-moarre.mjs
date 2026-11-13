import {union,hull,prism,rect,ring3,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Johanneskerk (Johanneskerk) Moarre/Morra, Tsjerkestrjitte 12: eenbeukige romanogotische kerk uit de tweede helft
// van de 13e eeuw met een driezijdig gesloten koor (in de literatuur "vijfzijdig", de twee rechte koormuren meegeteld),
// steunberen en spitsboogvensters, onder één zadeldak dat op het koor in drie schilden overgaat. Op de westgevel staat
// sinds 1843 een neoclassicistische houten geveltoren (T.A. Romein): een gemetselde voet tot de nok, een beschoten
// onderste geleding met gekoppelde galmgaten en kroonlijst, een open klokkenstoel met uurwerk in het hoofdgestel, een
// tweede kroonlijst en een ingesnoerde koperen kap met makelaar.
// Gebouwstelsel: u langs de as naar het koor (-9,23 graden in RD, gemeten aan beide langsgevels in de BAG en
// bevestigd door de nok in het AHN), v naar het noorden, u = 0 op de westgevel. De oorsprong ligt op de nokas halverwege
// het schip (u = 13,3) op NAP +2,2: het laagste maaiveld rond de kerk (oostkant, AHN dtm_05m 2,1-2,2; west 2,5,
// noord 2,5-2,8, zuid 2,7-2,9).
const slug='johanneskerk-moarre',B=-.3,deg=-9.23,rad=deg*Math.PI/180,UM=13.3;
const W0=[201725.95,598648.7],axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const O=[+(W0[0]+UM*Math.cos(rad)).toFixed(2),+(W0[1]+UM*Math.sin(rad)).toFixed(2)];
const G0=2.2,nap=z=>z-G0;
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Plattegrond uit de BAG-contour 0058100000205799: gevels op v = +-4,11, westgevel u = 0, koor vanaf u = 23,78 met
// schuine zijden naar de oostzijde op u = 26,63 (v = +-2,03; BAG -2,16/1,90, symmetrisch gemaakt).
const HW=4.11,UC=23.78,UE=26.63,HE=2.03;
const plan=[[0,-HW],[UC,-HW],[UE,-HE],[UE,HE],[UC,HW],[0,HW]];
// Buitennormaal per zijde (zijde i loopt van plan[i] naar plan[i+1]); de laatste zijde is de westgevel.
const normals=plan.map((p,i)=>{const q=plan[(i+1)%plan.length],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);return [dy/l,-dx/l]});
// Veelhoek met elke zijde d[i] naar buiten verschoven (convex, snijpunt van de verschoven lijnen).
const offsetPlan=d=>plan.map((p,i)=>{const j=(i+plan.length-1)%plan.length,[a1,b1]=normals[j],[a2,b2]=normals[i];
  const c1=a1*p[0]+b1*p[1]+d[j],c2=a2*p[0]+b2*p[1]+d[i],det=a1*b2-a2*b1;return [(c1*b2-c2*b1)/det,(a1*c2-a2*c1)/det]});
// Dakvlakken uit AHN dsm_05m: vlakfits over u = 3..22 geven aan beide kanten een helling van 1,126 (48,4 graden, rms
// 0,17-0,25 m), nok NAP +12,72 (DSM-mediaan 12,58 op de afgeronde nokvorst); de goot op de gevel ligt dus op NAP +8,09
// (DSM 7,9-8,3 bij de gevel). De koorschilden hebben dezelfde helling: het DSM daalt van 12,4 op u = 22,5 naar 8,7 op
// u = 26 (1,19 per m), zodat de nok op u = 22,5 eindigt.
const S=1.126,RIDGE=nap(12.72),EAVE=RIDGE-S*HW;
const roofPlanes=plan.slice(0,5).map((p,i)=>{const [nx,ny]=normals[i];return [-S*nx,-S*ny,EAVE+S*(nx*p[0]+ny*p[1])]});
const walls=prism(plan,B,EAVE);
const roof=trim(prism(plan,B,RIDGE+1),roofPlanes);
// Witte bakgoot op klossen: 0,3 m buiten de gevels op een kraag van 45 graden (niet langs de westgevel).
const out=offsetPlan([.3,.3,.3,.3,.3,0]),inn=offsetPlan([0,0,0,0,0,0]);
const cornice=hull([...ring3(inn,EAVE-.35),...ring3(out,EAVE-.05),...ring3(out,EAVE)]);
// Schoorsteen op de nok (DSM 13,0 op u = 18; foto's uit het zuiden).
const chimney=prism(rect(17.55,-.45,18.45,.45),nap(11),nap(13.45));
// Geveltoren (1843) op de westgevel, u = 0..3,0 en v = +-1,55 (DSM 18,1-18,6 binnen u = 0,5..2,6 en v = -1,0..1,5;
// onderste kroonlijst 15,7-16,4 op de rand). Gemetselde voet tot NAP +12,8, beschoten onderste geleding tot de
// kroonlijst op NAP +15,0-15,3, klokkenstoel 2,4 m breed op een voetstuk, hoofdgestel met uurwerk, tweede kroonlijst
// op NAP +18,2-18,45, ingesnoerde kap tot NAP +19,4 en een makelaar als vierzijdige naald tot NAP +20,95 (AHN-top
// 21,1 met bol en vaan). De hoogtes tussen de nok en de bovenste kroonlijst zijn verdeeld naar de frontale foto's
// (verhoudingen geschaald op het DSM).
const TC=1.5,TH=1.55,sq=(h,z)=>ring3(rect(TC-h,-h,TC+h,h),z),box=(h,z0,z1)=>prism(rect(TC-h,-h,TC+h,h),z0,z1);
const tower=union([
  prism(rect(0,-TH,3.0,TH),B,nap(15.0)),
  hull([...sq(TH,nap(14.75)),...sq(TH+.25,nap(15.0))]),box(TH+.25,nap(15.0),nap(15.3)),
  box(1.3,nap(15.25),nap(15.55)),box(1.2,nap(15.5),nap(17.1)),
  hull([...sq(1.2,nap(17.05)),...sq(1.3,nap(17.15))]),box(1.3,nap(17.15),nap(18.2)),
  hull([...sq(1.3,nap(18.0)),...sq(1.5,nap(18.2))]),box(1.5,nap(18.2),nap(18.45)),
  hull([...sq(.8,nap(18.4)),...sq(.45,nap(18.85))]),box(.45,nap(18.8),nap(19.4)),
  hull([...sq(.45,nap(19.35)),[TC,0,nap(20.95)]]),
]);
// Steunberen: 0,9 m breed, 1,0 m diep tot NAP +3,6 (ca. 1 m boven het maaiveld), dan schuin terug tot de gevel op NAP +7,0
// (foto's RCE uit het noordoosten en zuidoosten). Op de langsgevels op u = 3,1, 7,9, 15,0 en 20,0 (luchtfoto: vijf
// uitsprongen aan de zuidkant; de noordkant gespiegeld aangenomen), diagonaal op de vier koorhoeken.
const buttress=(p,n,w=.9,d=1.0,h1=nap(3.6),h2=nap(7.0))=>{const t=[-n[1],n[0]],P=(s,e,z)=>[p[0]+t[0]*s+n[0]*e,p[1]+t[1]*s+n[1]*e,z],pts=[];
  for(const s of [-w/2,w/2])pts.push(P(s,-.3,B),P(s,d,B),P(s,d,h1),P(s,-.3,h2));return hull(pts)};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const buttresses=[];
for(const u of [3.1,7.9,15.0,20.0])buttresses.push(buttress([u,-HW],[0,-1]),buttress([u,HW],[0,1]));
for(const k of [1,2,3,4])buttresses.push(buttress(plan[k],unit([normals[k-1][0]+normals[k][0],normals[k-1][1]+normals[k][1]]),.9,1.0,nap(3.6),nap(7.2)));
// Vensters en deuren als blinde nissen met een top van 45 graden (spitsbogen; de rondbogen benaderd). niche: breedte
// dwars op de gevel, diepte langs de lokale +y en dan gedraaid; angle volgt uit de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
const panel=(x,y,w,z0,z1,n,depth=.35)=>{const r=w/2,p=[];for(const [a,d,b] of [[-r,0,z0],[r,0,z0],[-r,0,z1],[r,0,z1],[-r,depth,z0],[r,depth,z0],[-r,depth,z1-depth],[r,depth,z1-depth]])p.push([a,d,b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
const disc=(x,y,dia,zc,n,depth=.4)=>{const p=[];for(let k=0;k<8;k++){const t=(k+.5)*Math.PI/4;for(const e of [0,depth])p.push([dia/2*Math.cos(t),e,zc+dia/2*Math.sin(t)])}
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
const S_=[0,-1],N_=[0,1],W_=[-1,0],cuts=[];
// Zuidgevel (foto's 2015 en RCE uit het zuidoosten): in de westelijke travee een smal en een klein venster, dan per
// travee twee spitsboogvensters van 1,2 m, in de oostelijke travee één.
cuts.push(niche(4.6,-HW,.9,nap(4.8),nap(7.0),S_),niche(6.6,-HW,.9,nap(5.6),nap(6.9),S_));
for(const u of [10.0,12.9,16.4,18.6,21.9])cuts.push(niche(u,-HW,1.2,nap(4.6),nap(7.25),S_));
// Noordgevel (foto's RCE uit het noordoosten): groot rondboogvenster (later vergroot) in de oostelijke travee, een smal
// venster, de dichtgezette noordingang met omlijsting, twee kleine vensters en een venster in de westelijke travee.
cuts.push(niche(21.9,HW,1.6,nap(4.1),nap(7.4),N_),niche(17.7,HW,.9,nap(4.6),nap(7.25),N_),niche(16.2,HW,1.4,nap(2.6),nap(5.6),N_,.45));
for(const u of [11.0,13.0])cuts.push(niche(u,HW,.9,nap(4.8),nap(6.9),N_));
cuts.push(niche(5.5,HW,1.0,nap(4.6),nap(7.1),N_));
// Koor: blinde boog in de zuidoostzijde, vensters in de oost- en noordoostzijde (RCE-foto's van de koorsluiting).
for(const [k,w,z0,z1] of [[1,1.5,nap(3.7),nap(7.25)],[2,1.2,nap(4.3),nap(7.1)],[3,1.2,nap(4.3),nap(7.1)]]){const a=plan[k],b=plan[k+1];cuts.push(niche((a[0]+b[0])/2,(a[1]+b[1])/2,w,z0,z1,normals[k]))}
// Westgevel: spitsboogdeur met bovenlicht, twee rondboogvensters ernaast, oculus in de topgevel (foto's 2008 en 2015).
cuts.push(niche(0,0,1.9,nap(2.5),nap(6.2),W_,.45),niche(0,2.6,.95,nap(3.5),nap(6.0),W_),niche(0,-2.6,.95,nap(3.5),nap(6.0),W_),disc(0,0,1.2,nap(8.6),W_));
// Toren: gekoppelde galmgaten als één nis in de onderste geleding (vier zijden), open klokkenstoel als rechte nis met
// schuin plafond per zijde, uurwerk als ronde nis in het hoofdgestel.
const tcuts=[];
for(const [x,y,n] of [[0,0,W_],[TC,-TH,S_],[TC,TH,N_],[3.0,0,[1,0]]])tcuts.push(niche(x,y,1.25,nap(13.4),nap(14.7),n,.3));
for(const [x,y,n] of [[TC-1.2,0,W_],[TC,-1.2,S_],[TC,1.2,N_],[TC+1.2,0,[1,0]]])tcuts.push(panel(x,y,1.5,nap(15.7),nap(17.0),n),disc(x+n[0]*.1,y+n[1]*.1,.85,nap(17.65),n,.4));
const body=union([walls,roof,cornice,chimney]).subtract(union(cuts));
const solid=union([body,tower.subtract(union(tcuts)),...buttresses]).translate([-UM,0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8-1 m buiten de gevels (AHN dtm_05m): zuid 2,7-2,9, noord 2,5-2,8, west 2,5, oost 2,2. Het laagste
// punt ligt aan de oostkant; met -0,3 lag de voet onder het PDOK-maaiveld binnen de muren 0,38-1,20 m diep (mediaan
// 0,95), daarom zakt het model 0,2 m in plaats van 0,3 m.
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Johanneskerk Moarre',origin:O,xAxis:axis,groundOffsetMetres:-.2,
  groundSamplePoints:[[-7.8,-5.1],[-1.8,-5.1],[4.2,-5.1],[8.7,-5.1],[-7.8,5.1],[-1.8,5.1],[4.2,5.1],[8.7,5.1],[-14.1,2.5],[-14.1,-2.5],[14.1,0]],
  replacesBuildings:['NL.IMBAG.Pand.0058100000205799'],
  description:'Eenbeukige romanogotische kerk met driezijdig gesloten koor, steunberen en blinde vensternissen onder een zadeldak met koorschilden, en een houten geveltoren (1843) met kroonlijsten, klokkenstoel en ingesnoerde kap; X langs de as naar het koor, Y naar het noorden, oorsprong op de nokas halverwege het schip op het laagste maaiveld.',
  realWorld:{groundNapM:G0,groundWestNapM:2.5,ridgeNapM:12.72,eavesNapM:8.09,roofPitchDeg:48.4,naveM:[26.63,8.22],towerM:[3.0,3.1],towerCorniceNapM:15.3,towerTopCorniceNapM:18.45,towerTopNapM:20.95,ahnTopNapM:21.1,builtYear:{church:'2e helft 13e eeuw',tower:1843}},
  sources:['https://nl.wikipedia.org/wiki/Sint-Johanneskerk_(Morra)','https://commons.wikimedia.org/wiki/Category:Sint-Johanneskerk_(Moarre)','https://commons.wikimedia.org/wiki/File:Herf._tsjerke,_Moarre.jpg','https://commons.wikimedia.org/wiki/File:Tsjerke_fan_Moarre.jpg','https://commons.wikimedia.org/wiki/File:Moarre_tsjerke.JPG','https://commons.wikimedia.org/wiki/File:Toren_-_Morra_-_20364957_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Zuidgevel_-_Morra_-_20160960_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Noordgevel_-_Morra_-_20160957_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Oostgevel_-_Morra_-_20160958_-_RCE.jpg','https://www.openstreetmap.org/way/44737847','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0058100000205799','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
