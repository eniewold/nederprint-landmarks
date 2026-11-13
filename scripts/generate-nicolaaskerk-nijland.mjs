import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Nicolaaskerk, Nijland (Tsjerkegreft 2): laatgotische dorpskerk (midden 15e/16e eeuw) met vijfzijdig gesloten koor,
// steunberen tussen de traveeën en een oudere westtoren, in 1615 verhoogd, met ingesnoerde naaldspits; rijksmonument 39796
// (Reliwiki 09400). Op het kerkhof op een terp met gracht. BAG-pand 0683100000290062 omvat kerk, toren en aanbouw.
// Stelsel: u langs de zuidgevel van west naar oost (RD +2,35°: steunberen en langsgevels in de BAG), v linksom (noord);
// u = 0 / v = 0 op RD 167726,0 / 562736,17. z boven NAP +1,85 m (AHN-DTM rond de kerk: +1,72..+1,95). Aan het eind
// verschoven naar u 17 / v 5,94 (midden van het schip onder de nok).
const slug='nicolaaskerk-nijland',B=-.3,NAP=1.85,O=[167742.742,562742.802],axis=[.999159,.041004];
const z=(nap)=>nap-NAP;
const roofed=(poly,planes,top=50)=>{let s=prism(poly,B,top);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const shift=(planes,dz)=>planes.map(([a,b,c])=>[a,b,c+dz]);

// Schip en koor: zuidgevel v -0,12, noordgevel v 12,0 (BAG), westgevel (topgevel) op u 1,3 (AHN: dak begint op u 1,3..1,5).
// Koorsluiting uit de BAG (snijpunten van de gevellijnen, gespiegeld om de as v 5,94): A-B-C-D-E-F.
// Dak uit het AHN-DSM: alle vlakken 1,6 m per m (58°) vanaf de goot op NAP +10,5 (zuid- en noordgoot, oostgevel), nok
// NAP +20,2 op v 5,94; de koorvlakken komen samen rond u 32 (DSM: NAP +19,2 op u 33, +16,1 op u 35, +11,3 op u 38).
const V0=-.12,V1=12.0,VC=(V0+V1)/2,UW=1.3,K=1.6,EAVE=z(10.5);
const A=[32.8,V0],Bp=[36.0,1.0],Cp=[38.15,4.1],Dp=[38.15,7.78],Ep=[36.0,10.88],F=[32.8,V1];
const body=[[UW,V0],A,Bp,Cp,Dp,Ep,F,[UW,V1]];
// Dakvlak boven gevellijn p→q (binnenkant links): z = goot + K × afstand tot de gevel.
const facet=(p,q,eave=EAVE)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),nx=-(q[1]-p[1])/l,ny=(q[0]-p[0])/l;return [K*nx,K*ny,eave-K*(nx*p[0]+ny*p[1])]};
const planes=[];for(let i=0;i<body.length-1;i++)planes.push(facet(body[i],body[i+1]));
const church=roofed(body,planes);
// Overstek van 0,3 m langs de goten en om het koor als dakhuid van 0,2 m die het dakvlak volgt (geen vrije overhang);
// de westgevel heeft geen overstek (foto westgevel).
const off=(p,q,d)=>{const l=Math.hypot(q[0]-p[0],q[1]-p[1]),nx=(q[1]-p[1])/l,ny=-(q[0]-p[0])/l;return [[p[0]+nx*d,p[1]+ny*d],[q[0]+nx*d,q[1]+ny*d]]};
const meet=([p,q],[r,s])=>{const d1=[q[0]-p[0],q[1]-p[1]],d2=[s[0]-r[0],s[1]-r[1]],den=d1[0]*d2[1]-d1[1]*d2[0],t=((r[0]-p[0])*d2[1]-(r[1]-p[1])*d2[0])/den;return [p[0]+t*d1[0],p[1]+t*d1[1]]};
const lines=[];for(let i=0;i<body.length-1;i++)lines.push(off(body[i],body[i+1],.3));
const outer=[[UW,V0-.3]];for(let i=0;i<lines.length-1;i++)outer.push(meet(lines[i],lines[i+1]));outer.push([UW,V1+.3]);
const eaves=roofed(outer,planes).subtract(roofed(outer,shift(planes,-.2)));

// Toren: u -4,3..1,7, v 2,95..9,35 (BAG 6,26 m breed; AHN-DSM tot u 1,7..1,9), muren tot NAP +26,2, witte houten
// kroonlijst die 0,4 m uitsteekt (onderkant onder 45°) tot NAP +26,8 (AHN: +26,3..+26,8 op de rand).
const TU0=-4.3,TU1=1.7,TV0=2.95,TV1=9.35,TC=[(TU0+TU1)/2,(TV0+TV1)/2],TH=z(26.2);
const tower=prism(rect(TU0,TV0,TU1,TV1),B,TH);
const ring=(d,zz)=>[[TU0-d,TV0-d,zz],[TU1+d,TV0-d,zz],[TU1+d,TV1+d,zz],[TU0-d,TV1+d,zz]];
const cornice=hull([...ring(0,TH-.2),...ring(.4,TH+.2),...ring(.4,z(26.8))]);
// Ingesnoerde naaldspits (luchtfoto: vier hoekvlakken op het vierkant, daarboven acht vlakken): voet van het torenvierkant
// op NAP +26,8 naar een achthoek (omgeschreven straal 2,1 m) op NAP +30, naald tot NAP +46,5 (AHN-DSM: +32 op 1,7 m en
// +39 op 1 m van de as; de hoogste punten tot +47,5 zijn het kruis met de haan).
const oct=(r,zz)=>circle(TC,r,8,Math.PI/8).map(([x,y])=>[x,y,zz]);
const broach=hull([...ring(0,z(26.8)-.05),...oct(2.1,z(30))]);
const needle=hull([...oct(2.1,z(30)-.05),[TC[0],TC[1],z(46.5)]]);

// Aanbouw in de zuidwesthoek tussen toren en schip (BAG u 0..1,74, v -0,02..2,91; foto zuidwest): lessenaarsdak naar het
// zuiden van NAP +5,4 tegen de toren naar +4,2 aan de goot (AHN +4,3..+4,8).
const annex=roofed(rect(0,V0,UW+.2,TV0+.1),[[0,.39,z(4.2)+.39*-V0]]);

// Steunberen (BAG: 0,7 m breed, 1 m diep; hier 0,9 m breed voor 1:1000): volle diepte tot NAP +4,8, versnijding onder 45°
// naar 0,6 m, tot NAP +8,0 en dan een schuine kap tegen de muur tot NAP +8,9 (foto's zuid- en noordgevel).
const buttress=(p,n,w=.9)=>{const t=[-n[1],n[0]],P=(d,s,zz)=>[p[0]+n[0]*d+t[0]*s,p[1]+n[1]*d+t[1]*s,zz],h=w/2,pts=(d0,d1,z0,z1)=>[d0,d1].flatMap(d=>[-h,h].flatMap(s=>[P(d,s,z0),P(d,s,z1)]));
  return union([hull([...pts(-.4,1.0,B,z(4.8)),...pts(-.4,.6,z(5.2),z(5.2))]),hull([...pts(-.4,.6,z(5.1),z(8.0)),P(-.4,-h,z(8.9)),P(-.4,h,z(8.9))])])};
const BU=[2.07,6.55,11.15,15.7,19.9,24.1,28.3];
const bisect=(p,q,r)=>{const a=[q[0]-p[0],q[1]-p[1]],b=[r[0]-q[0],r[1]-q[1]],la=Math.hypot(...a),lb=Math.hypot(...b),n=[a[1]/la+b[1]/lb,-a[0]/la-b[0]/lb],l=Math.hypot(...n);return [n[0]/l,n[1]/l]};
const buttresses=[...BU.map(u=>buttress([u,V0],[0,-1])),...BU.map(u=>buttress([u,V1],[0,1])),buttress([A[0],V0],[0,-1]),buttress([F[0],V1],[0,1]),
  buttress(Bp,bisect(A,Bp,Cp)),buttress(Cp,bisect(Bp,Cp,Dp)),buttress(Dp,bisect(Cp,Dp,Ep)),buttress(Ep,bisect(Dp,Ep,F)),
  // Hoeksteunbeer aan de noordwesthoek, naar het westen (BAG u 0,07..1,3, v 11,05..12,0).
  buttress([UW,V1-.48],[-1,0],.95)];

let solid=union([church,eaves,tower,cornice,broach,needle,annex,...buttresses]);

// Nis met een spitse top (gotische vensters en deuren; ronde bogen als spits): op het geveldeel p, naar buiten n, breedte w,
// van z0 tot de top z1 (de schuine zijden 50°), diepte d.
const niche=(p,n,w,z0,z1,d=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])for(const e of [-d,.4])pts.push([p[0]+t[0]*a+n[0]*e,p[1]+t[1]*a+n[1]*e,b]);return hull(pts)};
const cuts=[];
// Schip: in elke travee een spitsboogvenster van 1,6 m van NAP +4,6 tot +9,4 (foto's zuid, noord en zuidwest); in de
// westelijke travee aan beide kanten een deur (zuid: poortje van 1664, noord: deur in rondboog) met een venster erboven.
const bays=[4.31,8.85,13.43,17.8,22.0,26.2,30.52];
for(const [i,u] of bays.entries())for(const [v,n] of [[V0,[0,-1]],[V1,[0,1]]]){if(i===0){cuts.push(niche([u,v],n,1.6,z(1.85),z(4.5),.5),niche([u,v],n,1.6,z(5.6),z(9.4)))}else cuts.push(niche([u,v],n,1.6,z(4.6),z(9.4)))}
// Koor: in elk van de vijf zijden een spitsboogvenster of blinde spitsboognis van 1,4 m (foto's oost en koor).
const sides=[[A,Bp],[Bp,Cp],[Cp,Dp],[Dp,Ep],[Ep,F]];
for(const [p,q] of sides){const m=[(p[0]+q[0])/2,(p[1]+q[1])/2],l=Math.hypot(q[0]-p[0],q[1]-p[1]);cuts.push(niche(m,[(q[1]-p[1])/l,-(q[0]-p[0])/l],1.4,z(4.6),z(9.4)))}
// Toren: twee galmgaten per zijde van 1,3 m (NAP +22,3..+24,8) en daaronder twee blinde bogen (NAP +19,4..+21,2), foto
// torenbovenzijde; aan de westkant een venster van 1,2 m (NAP +9..+12) en een deur (foto zuidwest).
const tw=[[[TC[0],TV0],[0,-1],TU1-TU0],[[TC[0],TV1],[0,1],TU1-TU0],[[TU0,TC[1]],[-1,0],TV1-TV0],[[TU1,TC[1]],[1,0],TV1-TV0]];
for(const [p,n] of tw)for(const s of [-1.4,1.4]){const q=[p[0]-n[1]*s,p[1]+n[0]*s];cuts.push(niche(q,n,1.3,z(22.3),z(24.8),.4),niche(q,n,1.3,z(19.4),z(21.2),.3))}
cuts.push(niche([TU0,TC[1]],[-1,0],1.2,z(9),z(12)),niche([TU0,TC[1]],[-1,0],1.4,z(1.85),z(4.6),.5));
solid=solid.subtract(union(cuts));
const U0=17.0;solid=solid.translate([-U0,-VC,0]);

// Maaiveldpunten 0,6..0,9 m buiten de muren (tussen de steunberen), voor toren, aanbouw, noordwesthoek en koor.
const gp=[[-5.1,TC[1]],[-.7,1.3],[-.7,10.4],[4.3,-.8],[13.4,-.8],[22,-.8],[30.5,-.8],[4.3,12.8],[13.4,12.8],[22,12.8],[30.5,12.8],[38.9,VC]].map(([u,v])=>[+(u-U0).toFixed(3),+(v-VC).toFixed(3)]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Nicolaaskerk Nijland',origin:O,xAxis:axis,groundOffsetMetres:-.4,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0683100000290062'],description:'Laatgotische dorpskerk met vijfzijdig gesloten koor onder één steil dak (58°), steunberen, spitsboogvensters en deuren als nissen, aanbouw in de zuidwesthoek en westtoren met kroonlijst, galmgaten en ingesnoerde naaldspits; oorsprong midden in het schip onder de nok, X-as langs de zuidgevel van west naar oost.',realWorld:{groundNapM:NAP,eaveNapM:10.5,ridgeNapM:20.2,roofPitchDeg:58,towerWallTopNapM:26.2,towerCorniceNapM:26.8,spireTopNapM:46.5,dsmMaxNapM:47.5,naveM:[+(A[0]-UW).toFixed(2),+(V1-V0).toFixed(2)],churchLengthM:+(Cp[0]-UW).toFixed(2),towerM:[TU1-TU0,+(TV1-TV0).toFixed(2)]},sources:['https://reliwiki.nl/index.php/Nijland,_Tsjerkegreft_2_-_Nicolaaskerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/39796','https://commons.wikimedia.org/w/index.php?search=Nijland+RCE','https://www.openstreetmap.org/way/293032738','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0683100000290062','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
