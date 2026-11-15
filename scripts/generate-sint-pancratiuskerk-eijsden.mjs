import {union,hull,prism,rect,circle,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Pancratiuskerk in Mesch (Kerkplein 5, woonplaats Eijsden, gemeente Eijsden-Margraten), rijksmonument 15509.
// Eenbeukig romaans schip van breuksteen (deels 9e eeuw, visgraatverband), gotisch mergelstenen koor uit circa 1400 met
// driezijdige sluiting onder hetzelfde leien dak, en een neoromaanse westtoren van J. Kayser (1888-1889) met drie geledingen,
// galmgaten als tweelingvensters en een leien piramidedak met een opgewipte voet. Tegen de zuidkant van de toren een
// halfachtkant traptorentje met spits dakje, aan de zuidkant van het koor een sacristie met een zadeldak dwars op de as en
// een gecoupeerde topgevel, daarachter een lessenaarsdakje en een plat gedekte aanbouw die om de koorsluiting heen loopt,
// met een schoorsteen tegen de koorsluiting.
// Gebouwstelsel: u langs de nok van de toren (west) naar het koor (oost), 28,3° vanaf oost (3D BAG-dakvlakken van schip en
// torendak op azimut -28,3/151,7 en -29,8/62,3); v haaks naar het noorden. (0, 0) ligt in de nok van het schip op
// RD 179312,431 / 308218,057 (= het hulpstelsel O 179313 / 308217 met v - 1,2, waarin de maten hieronder staan).
// z boven NAP +67,7 (AHN-DTM langs de noordgevel 67,7, zuidkant 67,9, achter het koor 68,2).
const slug='sint-pancratiuskerk-eijsden',B=-.3,G=67.7,VC=1.2,ANG=28.3*Math.PI/180;
const O=[+(179313-VC*Math.sin(ANG)).toFixed(3),+(308217+VC*Math.cos(ANG)).toFixed(3)];
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
// Lijnen van een convexe veelhoek (linksom): per rand de binnenwaartse normaal en de afstand.
const edges=poly=>poly.map((p,i)=>{const q=poly[(i+1)%poly.length],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);const nx=-dy/l,ny=dx/l;return {p,q,n:[nx,ny],c:nx*p[0]+ny*p[1]}});
// Convexe veelhoek met per rand een eigen verschuiving naar buiten (d[i] in m).
const offset=(poly,d)=>{const E=edges(poly);return E.map((e,i)=>{const f=E[(i+E.length-1)%E.length];const c1=e.c-d[i],c2=f.c-d[(i+E.length-1)%E.length];const det=e.n[0]*f.n[1]-e.n[1]*f.n[0];return [(c1*f.n[1]-c2*e.n[1])/det,(e.n[0]*c2-f.n[0]*c1)/det]})};
// Dakvlak dat binnen een rand oploopt: z = z0 + k * (afstand tot de randlijn naar binnen).
const risePlane=(e,z0,k)=>[k*e.n[0],k*e.n[1],z0-k*e.c];
// Blinde nis in een gevel: breedte w, van z0 tot z1 met een spitse top van 50°, d diep, in de gevel met buitennormaal nrm.
const niche=(c,nrm,w,z0,z1,d=.35)=>{const r=w/2,t=[-nrm[1],nrm[0]],p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])for(const s of [.25,-d])p.push([c[0]+t[0]*a+nrm[0]*s,c[1]+t[1]*a+nrm[1]*s,b]);return hull(p)};
const cuts=[];

// Schip en koor (BAG-gevels: noord v 5,0, zuid v -2,6, west tegen de toren u -10,0): één convexe plattegrond met de
// driezijdige koorsluiting (BAG noordoost (12,2, 4,9) - (15,1, 3,0), AHN-goot van de oostzijde op u 15,4 tussen v -0,8 en
// 3,2; 3D BAG-vlakken op 46-52° naast de as). Nok NAP +79,5 (AHN 79,4..79,6, 3D BAG 79,54), helling 1,22 (3D BAG 51°),
// goot aan de muur daardoor NAP +74,86 (AHN-goot 74,9..75,0, 3D BAG 74,2..74,8). Het koordak is een schild over drie zijden.
const NS=-2.6,NN=5.0,NW=-10.0,AU=12.6,AE=15.2,AH=1.9,VM=(NS+NN)/2,RIDGE=nap(79.5),K=1.22,EV=RIDGE-K*(NN-VM);
const plan=[[NW,NS],[AU,NS],[AE,VM-AH],[AE,VM+AH],[AU,NN],[NW,NN]];
const PE=edges(plan),roofPlanes=PE.slice(0,5).map(e=>risePlane(e,EV,K));
// Overstek van 0,3 m met een gootlijst onder 45° (van de muur op EV-0,8 naar de dakrand op EV-0,5); westrand zonder overstek.
const over=offset(plan,[.3,.3,.3,.3,.3,0]);
let body=hull([...at(plan,B),...at(plan,EV-.8),...at(over,EV-.5),...at(over,40)]);for(const [a,b,c] of roofPlanes){const n=Math.hypot(a,b,1);body=body.trimByPlane([a/n,b/n,-1/n],-c/n)}
// Vensters schip (foto's noord en zuid): vier rondboogvensters per zijde, 1,0 m breed, van 1,9 tot 4,9 m.
for(const u of [2.4,-.7,-4.2,-7.2])cuts.push(niche([u,NN],[0,1],1,1.9,4.9));
for(const u of [2.8,.6,-2.3,-5.8])cuts.push(niche([u,NS],[0,-1],1,1.9,4.9));
// Koor: gotische vensters met maaswerk, 1,6 m breed van 2,9 tot 6,6 m: noordelijke rechte travee, noordoost- en oostzijde;
// zuidoostzijde boven de platte aanbouw.
const faceAt=(e,s,w,z0,z1)=>{const p=[e.p[0]+(e.q[0]-e.p[0])*s,e.p[1]+(e.q[1]-e.p[1])*s];cuts.push(niche(p,[-e.n[0],-e.n[1]],w,z0,z1))};
cuts.push(niche([11.0,NN],[0,1],1.6,2.9,6.6));faceAt(PE[3],.5,1.5,2.9,6.6);faceAt(PE[2],.5,1.5,2.9,6.6);faceAt(PE[1],.5,1.3,3.6,6.4);
// Dakkapelletjes op beide dakschilden halverwege het schip (foto's), 1,0 m breed, voorkant 1,6 m binnen de goot.
const dormer=s=>{const v0=VM+s*(NN-VM-1.6),z0=EV+K*1.6,u0=-.3,u1=.7;const back=VM+s*.2;return union([prism(s>0?rect(u0,back,u1,v0):rect(u0,v0,u1,back),z0-1.5,z0+.8).trimByPlane([0,0,1],-(z0-1.5)),hull([[u0,v0,z0+.8],[u1,v0,z0+.8],[u0,back,z0+.8],[u1,back,z0+.8],[(u0+u1)/2,v0,z0+1.25],[(u0+u1)/2,back,z0+1.25]])])};
const dormers=[dormer(1),dormer(-1)];

// Toren (BAG-voet u -14,65..-9,05 en v -1,6..3,96, de oostzijde in het schip): drie geledingen met waterlijsten op 11,5 en
// 16,0 m (foto's) die telkens 0,1 m terugspringen, kroonlijst op NAP +87,9, piramidedak tot NAP +94,7 (3D BAG 94,68..94,78,
// AHN 94,3 op 0,5 m) met een opgewipte voet: van de dakrand 0,35 m buiten de muur met 54° naar een knik 0,7 m hoger, dan
// 67° (3D BAG 67,0..67,8°). AHN-dakrand op NAP +88,0..88,3.
const TC=[-11.85,1.18],TH=2.8,S1=11.5,S2=16.0,TE=nap(87.9),TOP=nap(94.7);
const sq=(h,c=TC)=>rect(c[0]-h,c[1]-h,c[0]+h,c[1]+h);
const lijst=(h,z)=>hull([...at(sq(h),z-.2),...at(sq(h+.15),z-.05),...at(sq(h+.15),z+.1),...at(sq(h),z+.1)]);
const tower=union([prism(sq(TH),B,S1+.1),prism(sq(TH-.1),S1,S2+.1),prism(sq(TH-.2),S2,TE),lijst(TH,S1),lijst(TH-.1,S2),
  hull([...at(sq(TH-.2),TE-.4),...at(sq(TH+.15),TE-.05),...at(sq(TH+.15),TE)]),
  hull([...at(sq(TH+.15),TE),...at(sq(TH-.35),TE+.7)]),hull([...at(sq(TH-.35),TE+.69),[TC[0],TC[1],TOP]])]);
// Galmgaten als tweelingvenster (twee spitse nissen van 0,7 m) op alle vier zijden, één venstertje in de middengeleding,
// de ingang met stenen omlijsting in de noordzijde (foto's).
for(const [nx,ny] of [[0,1],[0,-1],[-1,0],[1,0]]){const h=TH-.2,c=[TC[0]+nx*h,TC[1]+ny*h],t=[-ny,nx];
  for(const s of [-.5,.5])cuts.push(niche([c[0]+t[0]*s,c[1]+t[1]*s],[nx,ny],.7,S2+1.0,S2+2.9));
  cuts.push(niche([TC[0]+nx*(TH-.1),TC[1]+ny*(TH-.1)],[nx,ny],.7,S1+1.6,S1+3.2));}
cuts.push(niche([-11.95,TC[1]+TH],[0,1],1.9,0,3.1));

// Traptorentje tegen de zuidkant van de toren (BAG: halve achthoek u -13,44..-9,42, zuidzijde v -5,03): achtkant van 4,02 m
// over de vlakken, muren tot NAP +71,3, dakrand 0,2 m uit op een lijst onder 45°, spits dakje tot NAP +74,5 (AHN 74,0 op
// 0,5 m, 3D BAG 74,05..74,85). De noordhelft zit in de toren.
const TT=[-11.43,-3.02],TA=2.01,TR=TA/Math.cos(Math.PI/8),TW=nap(71.3),TP=nap(74.5);
const oct=(r)=>circle(TT,r,8,Math.PI/8);
const turret=union([prism(oct(TR),B,TW),hull([...at(oct(TR),TW-.25),...at(oct(TR+.2/Math.cos(Math.PI/8)),TW-.05),...at(oct(TR+.2/Math.cos(Math.PI/8)),TW)]),hull([...at(oct(TR+.2/Math.cos(Math.PI/8)),TW-.01),[TT[0],TT[1],TP]])]);
for(const k of [-1,0,1]){const a=-Math.PI/2+k*Math.PI/4,nrm=[Math.cos(a),Math.sin(a)];cuts.push(niche([TT[0]+nrm[0]*TA,TT[1]+nrm[1]*TA],nrm,.6,1.0,2.4))}

// Sacristie aan de zuidkant van het koor (BAG u 3,6..8,28, zuidgevel v -6,47..-6,33): zadeldak dwars op de as, nok op
// NAP +75,57 (3D BAG, AHN 75,4..75,7) op u 5,95, helling 1,3 (3D BAG 52-53°); zuidtopgevel met een afdekking 0,3 m boven het
// dak en schouderstukken, gotisch venster; schoorsteen op het westschild bij de topgevel (AHN 74,7..74,9, foto 1935).
const SU=[3.6,8.28],SM=(SU[0]+SU[1])/2,SR=nap(75.57),KS=1.3,SE=SR-KS*(SM-SU[0]);
const sacPoly=[[SU[0],-6.47],[SU[1],-6.33],[SU[1],-2.0],[SU[0],-2.0]];
const sacristy=roofed(sacPoly,[[KS,0,SR-KS*SM],[-KS,0,SR+KS*SM]]);
const sacGable=union([roofed([[SU[0],-6.47],[SU[1],-6.33],[SU[1],-5.9],[SU[0],-5.9]],[[KS,0,SR+.3-KS*SM],[-KS,0,SR+.3+KS*SM]],40,SE-1),
  ...[SU[0],SU[1]-.9].map(u=>prism([[u,-6.47+(u-SU[0])*.03],[u+.9,-6.47+(u+.9-SU[0])*.03],[u+.9,-5.9],[u,-5.9]],SE-1,SE+.35))]);
const sacChimney=prism(rect(4.1,-5.75,5.0,-4.85),SE-1,nap(74.9));
cuts.push(niche([SM,-6.4],[0,-1],1.0,1.2,4.1));
// Lessenaarsdak ten oosten van de sacristie (3D BAG 30°, NAP +72,65 naar 71,52) en de platte aanbouw (NAP +70,6) die van
// de sacristie om de koorsluiting heen loopt tot de pastorie (BAG-contour), met de schoorsteen tegen de koorsluiting
// (AHN 76,1..76,3 op u 15,0..15,5, foto vanaf het oosten).
const annex=prism([[SU[1],-6.33],[12.5,-6.02],[13.01,-5.63],[17.34,-2.32],[18.10,-1.74],[17.94,4.10],[15.04,4.02],[15.07,3.03],[13.5,3.03],[13.5,-2.0],[SU[1],-2.0]],B,nap(70.6));
const leanTo=roofed([[SU[1]-.1,-6.33],[10.3,-6.27],[10.3,-2.0],[SU[1]-.1,-2.0]],[[-(4.7-nap(71.52))/(10.3-SU[1]),0,4.7+(4.7-nap(71.52))/(10.3-SU[1])*SU[1]]]);
const chimney=prism(rect(15.05,-.7,16.05,.3),B,nap(76.4));

let solid=union([body,...dormers,tower,turret,sacristy,sacGable,sacChimney,annex,leanTo,chimney]).subtract(union(cuts)).translate([0,-VC,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B)));
// Maaiveldpunten 0,7 m buiten de muren (modelcoördinaten): noord- en zuidgevel van het schip, west voor de toren, zuid voor de
// sacristie en oost achter de aanbouw.
const gsp=[[-8,4.5],[-2,4.5],[4,4.5],[10,4.5],[-6,-4.5],[-1,-4.5],[2.5,-4.5],[-15.4,0],[-15.4,2.8],[6,-8.3],[18.8,-.2]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Pancratiuskerk Mesch',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gsp,replacesBuildings:['NL.IMBAG.Pand.0905100000011274'],
  description:'Romaans schip met gotisch koor onder één leien dak, neoromaanse westtoren met piramidedak, traptorentje, sacristie en aanbouw; oorsprong in de nok van het schip, x-as langs de nok naar het koor.',
  realWorld:{groundNapM:G,naveEavesNapM:+(EV+G).toFixed(2),naveRidgeNapM:79.5,towerEavesNapM:87.9,towerPeakNapM:94.7,turretPeakNapM:74.5,sacristyRidgeNapM:75.57,annexRoofNapM:70.6,naveWidthM:7.6,lengthM:32.8},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/15509','https://nl.wikipedia.org/wiki/Sint-Pancratiuskerk_(Mesch)','https://commons.wikimedia.org/wiki/Category:Sint-Pancratiuskerk_(Mesch)','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0905100000011274','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
