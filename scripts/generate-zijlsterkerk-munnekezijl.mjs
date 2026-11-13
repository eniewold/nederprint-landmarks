import {union,hull,prism,rect,ring3,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Zijlsterkerk, de voormalige hervormde kerk van Munnekezijl (Methardusstraat 42), gebouwd in 1899 naar ontwerp van
// H.A. Zondag ter vervanging van de kerk uit 1665; sinds de verbouwing van 2022 een bed & breakfast. Een bakstenen
// zaalkerk met lisenen en rondboogvensters, een zadeldak met een schild aan de westkant (witte makelaar op het schild)
// en een topgevel aan de straatkant (oost). In die gevel een middenrisaliet met het ingangsportaal onder een
// frontonvormige bekroning, gekoppelde vensters en een oculus; erboven een witte houten dakruiter: een onderbouw met
// uurwerk, een open lantaarn met één rondboog per zijde tussen kroonlijsten en een achtkante, iets ingesnoerde spits met
// vier hoekdakjes.
// Gebouwstelsel: u langs de as naar de voorgevel (-9,521 graden in RD, de langsgevels van BAG-pand 0079100000357716;
// de nok in het AHN en de dakvlakken in de 3D BAG lopen evenwijdig), v naar het noorden, (u, v) = (0, 0) op de
// zuidwesthoek RD 214094,143, 591066,225. De oorsprong ligt op de nokas halverwege het schip op NAP +0,5: het maaiveld
// rond de kerk (AHN dtm_05m: zuid 0,4-0,7, west 0,4-0,6, noord 0,6-0,7, oost 0,7-0,9).
const slug='zijlsterkerk-munnekezijl',B=-.3,deg=-9.521,rad=deg*Math.PI/180;
const SW=[214094.143,591066.225],L=16.53,W=8.17,HW=W/2,UM=L/2;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const O=[+(SW[0]+UM*Math.cos(rad)-HW*Math.sin(rad)).toFixed(2),+(SW[1]+UM*Math.sin(rad)+HW*Math.cos(rad)).toFixed(2)];
const G0=.5,nap=z=>z-G0;
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlakken uit de 3D BAG (LoD2.2), bevestigd in AHN dsm_05m: langsdaken met helling 0,738 (36,4 graden) vanaf de goot
// op NAP +6,85 tot de nok op NAP +9,86 (DSM 9,7-9,9); het westschild met helling 1,0 (45 graden; DSM 7,3 op u = 0,5 tot
// 9,5 op u = 2,5), zodat de nok op u = 3,0 begint. De oostgevel is een topgevel.
const S=.738,H=1.0,EAVE=nap(6.85),RIDGE=EAVE+S*HW;
const plan=rect(0,0,L,W);
const walls=prism(plan,B,EAVE);
const roof=trim(prism(plan,B,RIDGE+1),[[0,S,EAVE],[0,-S,EAVE+S*W],[H,0,EAVE]]);
// Witte bakgoot rond de langsgevels en het westschild: 0,4 m buiten de gevels op een kraag van 45 graden (DSM 5-6,8 tot
// 0,4 m buiten de noordgevel); langs de topgevel loopt hij niet door.
const out=[[-.4,-.4],[L,-.4],[L,W+.4],[-.4,W+.4]];
const cornice=hull([...ring3(plan,EAVE-.5),...ring3(out,EAVE-.1),...ring3(out,EAVE+.05)]);
// Makelaar op het westschild (witte paal met bol, DSM 10,8 op u = 3): een voet van 0,9 m met een pyramide.
const HU=(RIDGE-EAVE)/H;
const finial=union([prism(rect(HU-.45,HW-.45,HU+.45,HW+.45),nap(9.3),nap(10.2)),hull([...ring3(rect(HU-.45,HW-.45,HU+.45,HW+.45),nap(10.15)),[HU,HW,nap(11.0)]])]);
// Lisenen op de langsgevels (foto's uit het zuidwesten en zuidoosten): 0,6 m breed, 0,3 m diep tot NAP +5,9, met een
// schuine bovenkant terug naar de gevel; zes per gevel op een travee van 3,0 m, de noordgevel gespiegeld aangenomen.
// Hoeklisenen op de voorgevel tot NAP +6,6.
const pilaster=(u0,u1,v0,v1,z,n)=>{const p=[];for(const [u,v] of rect(u0,v0,u1,v1))p.push([u,v,B]);
  const front=n[0]?(n[0]>0?u1:u0):(n[1]>0?v1:v0);
  for(const [u,v] of rect(u0,v0,u1,v1)){const atFront=n[0]?u===front:v===front;p.push([u,v,atFront?z:z+.3])}return hull(p)};
const pilasters=[];
for(let k=0;k<6;k++){const u=.75+3*k;pilasters.push(pilaster(u-.3,u+.3,-.3,.05,nap(5.9),[0,-1]),pilaster(u-.3,u+.3,W-.05,W+.3,nap(5.9),[0,1]))}
pilasters.push(pilaster(L-.05,L+.3,0,.6,nap(6.6),[1,0]),pilaster(L-.05,L+.3,W-.6,W,nap(6.6),[1,0]));
// Middenrisaliet van de voorgevel, 2,3 m breed en 0,3 m voor de gevel, tot onder het uurwerk (NAP +9,2, schuin terug
// tot 9,5). Daarvoor het ingangsportaal, 2,7 m breed en nog 0,35 m verder naar voren, tot NAP +4,0 met een frontonvormige
// bekroning tot NAP +5,1 (foto 1990 en 2020 van voren).
const risalit=hull([...ring3(rect(L-.05,HW-1.15,L+.3,HW+1.15),B),[L+.3,HW-1.15,nap(9.2)],[L+.3,HW+1.15,nap(9.2)],[L-.05,HW-1.15,nap(9.5)],[L-.05,HW+1.15,nap(9.5)]]);
const portal=hull([L+.25,L+.65].flatMap(u=>[[u,HW-1.35,B],[u,HW+1.35,B],[u,HW+1.35,nap(4.0)],[u,HW,nap(5.1)],[u,HW-1.35,nap(4.0)]]));
// Dakruiter (foto's 1950-2020, AHN): een witte onderbouw van 2,2 m in het vlak van de voorgevel tot NAP +10,0 (uurwerk),
// een kroonlijst, de lantaarn van 2,0 m tot NAP +12,0, een tweede kroonlijst tot NAP +12,3 (DSM 12,3 op de rand), en een
// achtkante spits die onderaan uitwaaiert, tot NAP +17,4 (DSM 16,9 op een pixel van 0,5 m; de foto uit 1950 geeft 17,4
// zonder windvaan). Op de vier hoeken van de kroonlijst een dakje.
const UC=L-1.1,sq=(h,z)=>ring3(rect(UC-h,HW-h,UC+h,HW+h),z),box=(h,z0,z1)=>prism(rect(UC-h,HW-h,UC+h,HW+h),z0,z1);
const oct=(r,z)=>Array.from({length:8},(_,k)=>{const t=(k+.5)*Math.PI/4;return [UC+r*Math.cos(t),HW+r*Math.sin(t),z]});
const gablet=(dx,dy)=>{const l=Math.SQRT2,d=[dx/l,dy/l],p=[-d[1],d[0]],P=(s,t,z)=>[UC+d[0]*s+p[0]*t,HW+d[1]*s+p[1]*t,z],pts=[];
  for(const s of [.55,1.25])pts.push(P(s,-.45,nap(12.25)),P(s,.45,nap(12.25)),P(s,0,nap(13.0)));return hull(pts)};
const ruiter=union([
  box(1.1,nap(8.4),nap(9.9)),
  hull([...sq(1.1,nap(9.8)),...sq(1.25,nap(9.95))]),box(1.25,nap(9.95),nap(10.25)),
  box(1.0,nap(10.2),nap(11.85)),
  hull([...sq(1.0,nap(11.8)),...sq(1.2,nap(12.0))]),box(1.2,nap(12.0),nap(12.3)),
  hull([...oct(.95,nap(12.25)),...oct(.62,nap(13.1))]),hull([...oct(.62,nap(13.05)),[UC,HW,nap(17.4)]]),
  gablet(1,1),gablet(-1,1),gablet(-1,-1),gablet(1,-1),
]);
// Vensters en deuren als blinde nissen met een top van 45 graden (de rondbogen benaderd). niche: breedte langs de
// gevel, diepte naar binnen vanaf 0,1 m buiten de gevel.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
const disc=(x,y,dia,zc,n,depth=.4)=>{const p=[];for(let k=0;k<8;k++){const t=(k+.5)*Math.PI/4;for(const e of [0,depth])p.push([dia/2*Math.cos(t),e,zc+dia/2*Math.sin(t)])}
  return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]*.1,y+n[1]*.1,0])};
const S_=[0,-1],N_=[0,1],E_=[1,0],cuts=[];
// Langsgevels: vijf rondboogvensters van 1,2 m tussen de lisenen, NAP +2,3 tot 5,4 (foto's uit het zuiden; de
// noordgevel gespiegeld aangenomen). De westgevel onder het schild is blind.
for(let k=0;k<5;k++){const u=2.25+3*k;cuts.push(niche(u,0,1.2,nap(2.3),nap(5.4),S_),niche(u,W,1.2,nap(2.3),nap(5.4),N_))}
// Voorgevel: twee hoge rondboogvensters naast de risaliet, in de risaliet de gekoppelde vensters (één nis) en de oculus,
// in het portaal de rondboogdeur met bovenlicht.
cuts.push(niche(L,HW-2.6,1.25,nap(2.6),nap(6.1),E_),niche(L,HW+2.6,1.25,nap(2.6),nap(6.1),E_));
cuts.push(niche(L+.3,HW,1.1,nap(6.0),nap(7.4),E_),disc(L+.3,HW,.85,nap(8.0),E_));
cuts.push(niche(L+.65,HW,1.6,nap(.75),nap(4.0),E_,.75));
// Lantaarn: één rondboog per zijde als nis.
const lcuts=[];for(const [x,y,n] of [[UC+1.0,HW,E_],[UC-1.0,HW,[-1,0]],[UC,HW-1.0,S_],[UC,HW+1.0,N_]])lcuts.push(niche(x,y,1.1,nap(10.45),nap(11.75),n,.45));
const body=union([walls,roof,cornice,risalit,portal,...pilasters]).subtract(union(cuts));
const solid=union([body,finial,ruiter.subtract(union(lcuts))]).translate([-UM,-HW,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8 m buiten de gevels: langs beide langsgevels, voor het westschild en voor het portaal.
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Zijlsterkerk Munnekezijl',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-7.3,-4.9],[-3.3,-4.9],[0.7,-4.9],[4.7,-4.9],[7.7,-4.9],[-7.3,4.9],[-3.3,4.9],[0.7,4.9],[4.7,4.9],[7.7,4.9],[-9.1,2.5],[-9.1,-2.5],[9.3,2.5],[9.3,-2.5]],
  replacesBuildings:['NL.IMBAG.Pand.0079100000357716'],
  description:'Bakstenen zaalkerk uit 1899 (H.A. Zondag) met lisenen en blinde rondboogvensters onder een zadeldak met westschild en makelaar, een topgevel met middenrisaliet en ingangsportaal aan de straat, en een witte dakruiter met lantaarn en achtkante spits; X langs de as naar de voorgevel (oost), Y naar het noorden, oorsprong op de nokas halverwege het schip op het maaiveld.',
  realWorld:{groundNapM:G0,groundEastNapM:.8,eavesNapM:6.85,ridgeNapM:+(RIDGE+G0).toFixed(2),roofPitchDeg:36.4,hipPitchDeg:45,naveM:[L,W],lanternTopNapM:12.3,spireTopNapM:17.4,ahnTopNapM:16.9,builtYear:1899,architect:'H.A. Zondag'},
  sources:['https://www.reliwiki.nl/index.php/Munnekezijl,_Methardusstraat_42_-_Ned._Herv._Kerk','https://commons.wikimedia.org/wiki/File:Munnekezijl_-_hervormde_kerk.jpg','https://commons.wikimedia.org/wiki/File:N_H_Kerk_Munnekezijl.JPG','https://commons.wikimedia.org/wiki/File:Nederlands_Hervormde_Kerk_in_Munnekezijl,_11-04-1990,_signatuur_67217.jpg','https://commons.wikimedia.org/wiki/File:Nederlands_Hervormde_Kerk_in_Munnekezijl,_11-04-1990,_signatuur_67218.jpg','https://commons.wikimedia.org/wiki/File:Exterieur_-_Munnekezijl_-_20161292_-_RCE.jpg','https://www.openstreetmap.org/way/275245254','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0079100000357716','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
