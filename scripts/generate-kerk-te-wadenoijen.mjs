import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Kerk te Wadenoijen (gemeente Tiel, Gelderland), Lingedijk 23: hervormde dorpskerk, rijksmonumenten 35621 (kerk) en 35622
// (toren). Romaans tufstenen schip (12e-13e eeuw) met lisenen en rondbogen om de vensters, een hoger 15e-eeuws bakstenen koor
// met driezijdige sluiting, steunberen en spitsboogvensters, en een tufstenen westtoren (12e eeuw, bovenste geleding in
// baksteen) met galmgaten en een ingesnoerde naaldspits. Eén BAG-pand (0281100000000527, bouwjaar 1450) met schip, koor en toren.
// Gebouwstelsel: u langs de langsgevels van west naar oost (1,855 graden in RD, de richting van de BAG-gevels en van de nokken in
// de 3D BAG), v 90 graden linksom (noord). De zuidwesthoek van het schip, RD 154435,527 / 431709,132, ligt op u = 0, v = 0.
// De oorsprong ligt midden in het schip op de as (u = 10,7, v = 5,215); het model staat in x = u - 10,7, y = v - 5,215, de toren
// kijkt naar -x.
// Hoogtes ten opzichte van het maaiveld: AHN dtm_05m NAP +6,04 tot +6,13 aan de zuid- en westkant, +6,24 tot +6,31 aan de
// noordkant (3D BAG-grondvlak 5,97); de modelnul op NAP +6,10.
const slug='kerk-te-wadenoijen',G0=6.10,B=-.3,UO=10.7,VO=5.215;
const C0=[154435.527,431709.132],A=1.855*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+UO*ax[0]+VO*nx[0]).toFixed(2),+(C0[1]+UO*ax[1]+VO*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak boven de muurlijn p0-p1 (binnenkant links van p0->p1): goot e op de muur, helling k naar binnen.
const edgePlane=([u0,v0],[u1,v1],e,k)=>{const L=Math.hypot(u1-u0,v1-v0),n=[-(v1-v0)/L,(u1-u0)/L];return [k*n[0],k*n[1],e-k*(n[0]*u0+n[1]*v0)]};
// Gootlijst langs p0-p1: 0,35 m overstek, plaat 0,3 m dik aan de buitenrand, onderkant onder 45 graden terug naar de muur;
// 0,4 m langs de muur doorgetrokken zodat de lijsten op de hoeken aansluiten, afgesneden door de dakvlakken.
const DS=.35;
const eaveStrip=(p0,p1,e,k,planes,ext=[.4,.4],ds=DS,th=.3)=>{const L=Math.hypot(p1[0]-p0[0],p1[1]-p0[1]),d=[(p1[0]-p0[0])/L,(p1[1]-p0[1])/L],out=[d[1],-d[0]];
  const at=(p,s,o,z)=>[p[0]+d[0]*s+out[0]*o,p[1]+d[1]*s+out[1]*o,z];const zo=e-k*ds-th,pts=[];
  for(const [p,s] of [[p0,-ext[0]],[p1,ext[1]]])pts.push(at(p,s,-.1,zo-ds-.1),at(p,s,ds,zo),at(p,s,ds,e+3),at(p,s,-.1,e+3));
  return trim(hull(pts),planes)};

// Schip (BAG): u = 0 tot 13,57, v = 0 tot 10,41. Zadeldak met helling 1,0 (45 graden; AHN 1,0-1,05, 3D BAG 45-46 graden) tot
// de nok op NAP +16,30 (AHN 16,2-16,3, 3D BAG 16,36-16,38) op v = 5,205; goten op de muur NAP +11,10 (3D BAG 11,07-11,12).
// Westkant: topgevel op u = 0 aan weerszijden van de toren (AHN: het dak loopt tot de westgevel op volle hoogte door).
const NL=13.57,NW=10.41,VC=5.215,NR=16.30-G0,NK=1.0,NE=NR-NK*NW/2;
const naveRoof=[[0,-NK,NR+NK*VC],[0,NK,NR-NK*VC]];
const nave=trim(prism(rect(0,0,NL,NW),B,20),naveRoof);
// Gootlijst van het schip lichter (0,3 m overstek, 0,2 m dik) zodat de boogvelden eronder passen.
const naveEaves=[eaveStrip([0,0],[NL,0],NE,NK,naveRoof,[0,0],.3,.2),eaveStrip([NL,NW],[0,NW],NE,NK,naveRoof,[0,0],.3,.2)];

// Koor (BAG): u = 13,57 tot 23,42, v = 1,30 tot 9,15 (7,85 m breed), driezijdige sluiting vanaf u = 20,65 met een oostzijde
// van 3,73 m (symmetrisch om de as gelegd; BAG 20,58-20,73). Zadeldak met helling 1,452 (55 graden; AHN 1,43, 3D BAG
// 55-59 graden), nok NAP +19,15 (3D BAG 19,04-19,21, AHN 18,8-18,9 op leien), goten NAP +13,45 (3D BAG 13,28-13,48); de
// sluiting heeft een driezijdig schild met dezelfde helling.
const CH=3.925,CR=19.15-G0,CK=1.452,CE=CR-CK*CH,C1=20.65,C2=23.42,CF=1.865;
const choirPoly=[[NL,VC-CH],[C1,VC-CH],[C2,VC-CF],[C2,VC+CF],[C1,VC+CH],[NL,VC+CH]];
const choirEdges=[[0,1],[1,2],[2,3],[3,4],[4,5]].map(([i,j])=>[choirPoly[i],choirPoly[j]]);
const choirRoof=choirEdges.map(([p,q])=>edgePlane(p,q,CE,CK));
const choir=trim(prism(choirPoly,B,20),choirRoof);
const choirEaves=choirEdges.map(([p,q],i)=>eaveStrip(p,q,CE,CK,choirRoof,[i===0?0:.4,i===4?0:.4]));
// Westgevel van het koor boven het schipdak: gevelrand 0,25 m boven de dakvlakken, 0,45 m dik, met de schoorsteen op de top
// (foto's van zuid en noordoost; AHN NAP +19,5 op de gevel), bovenkant schoorsteen NAP +20,0.
const coping=trim(prism(rect(NL,VC-CH,NL+.45,VC+CH),B,20),choirRoof.slice(0,1).concat(choirRoof.slice(4)).map(([a,b,c])=>[a,b,c+.25]));
const chimney=prism(rect(NL+.05,VC-.45,NL+.95,VC+.45),CR-2,20.0-G0);
// Steunberen van het koor (foto's): 0,8 m breed, drie trappen (1,0 / 0,75 / 0,5 m uitsprong tot 2,2 / 4,6 / 6,3 m) met
// afzaten onder 45 graden; op de zijgevels tussen de twee traveeën (u = 17,1) en diagonaal op de vier hoeken van de sluiting.
const buttress=(p,dir)=>{const L=Math.hypot(...dir),o=[dir[0]/L,dir[1]/L],t=[-o[1],o[0]],w=.4;
  const ring=(a,b,z)=>[[-w,a],[w,a],[w,b],[-w,b]].map(([s,r])=>[p[0]+t[0]*s+o[0]*r,p[1]+t[1]*s+o[1]*r,z]);
  const tiers=[[B,2.2,1.0],[2.2,4.6,.75],[4.6,6.3,.5]],parts=[];
  for(let i=0;i<tiers.length;i++){const [z0,z1,r]=tiers[i],rn=i+1<tiers.length?tiers[i+1][2]:0;
    parts.push(hull([...ring(-.6,r,z0),...ring(-.6,r,z1),...ring(-.6,rn,z1+(r-rn)),...ring(-.6,-.6,z1+(r-rn))]))}
  return union(parts)};
const bisector=(i)=>{const p=choirPoly[i],a=choirPoly[i-1],b=choirPoly[i+1];const n=(q,r)=>{const L=Math.hypot(r[0]-q[0],r[1]-q[1]);return [(r[1]-q[1])/L,-(r[0]-q[0])/L]};
  const n1=n(a,p),n2=n(p,b);return [n1[0]+n2[0],n1[1]+n2[1]]};
const buttresses=[buttress([17.1,VC-CH],[0,-1]),buttress([17.1,VC+CH],[0,1]),...[1,2,3,4].map(i=>buttress(choirPoly[i],bisector(i)))];

// Toren (BAG): u = -2,04 tot 2,40 (oostgevel uit het AHN: de spits staat op u = -0,1 tot 0,2), v = 3,33 tot 7,86. Muren tot
// NAP +18,85 (3D BAG-dakranden 18,4-19,1), met een kraag onder 45 graden onder de 0,35 m overstekende voet van de spits.
// Ingesnoerde naaldspits (register, foto's): een geknikte voet van de goot (NAP +18,85) via een knik op 0,6 m binnen de goot
// (NAP +19,55) naar een achtzijdige naald met een apothema van 1,45 m op NAP +21,5, tot de top met de bol op NAP +28,4
// (AHN: 28,6 op de top met het kruis, 24,3 op 0,9 m en 21,9 op 1,4 m van de as). Vier dakkapellen met uurwerk of luik op de
// voet van de naald (foto's).
const T0=-2.04,T1=2.40,TV0=3.33,TV1=7.86,TC=[(T0+T1)/2,(TV0+TV1)/2],TH=[(T1-T0)/2,(TV1-TV0)/2],TW=18.85-G0;
const box3=(hu,hv,z)=>[[-hu,-hv],[hu,-hv],[hu,hv],[-hu,hv]].map(([a,b])=>[TC[0]+a,TC[1]+b,z]);
const tower=prism(rect(T0,TV0,T1,TV1),B,TW);
const collar=hull([...box3(TH[0],TH[1],TW-.35),...box3(TH[0]+DS,TH[1]+DS,TW)]);
const SK1=19.55-G0,NB=21.5-G0,NT=28.4-G0,NA=1.45;
const oct=(z)=>Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4,r=NA/Math.cos(Math.PI/8);return [TC[0]+r*Math.cos(a),TC[1]+r*Math.sin(a),z]});
const skirtLow=hull([...box3(TH[0]+DS,TH[1]+DS,TW),...box3(TH[0]+DS,TH[1]+DS,TW+.12),...box3(TH[0]-.25,TH[1]-.25,SK1)]);
const skirtHigh=hull([...box3(TH[0]-.25,TH[1]-.25,TW),...box3(TH[0]-.25,TH[1]-.25,SK1),...oct(NB)]);
const needle=hull([...oct(NB-.5),...oct(NB),[TC[0],TC[1],NT]]);
const dormer=(dir)=>{const o=dir,t=[-o[1],o[0]],h=dir[0]?TH[0]:TH[1],f=h-.25,w=.5;
  const P=(s,r,z)=>[TC[0]+o[0]*r+t[0]*s,TC[1]+o[1]*r+t[1]*s,z];const zt=SK1+1.25;
  return hull([P(-w,.6,TW+.1),P(w,.6,TW+.1),P(-w,f,TW+.1),P(w,f,TW+.1),P(-w,f,zt),P(w,f,zt),P(-w,.6,zt),P(w,.6,zt),P(0,f,zt+w),P(0,.6,zt+w)])};
const dormers=[[1,0],[-1,0],[0,1],[0,-1]].map(dormer);

let solid=union([nave,...naveEaves,choir,...choirEaves,coping,chimney,...buttresses,tower,collar,skirtLow,skirtHigh,needle,...dormers]);

// Vensters, deuren en velden als blinde nissen met een spitse bovenkant van 45 graden (printbaar; de rondbogen van het schip
// zijn zo benaderd). niche(u, v, hoek, breedte, z0, z1, diepte): (u, v) op het geveloppervlak, hoek = richting de muur in.
const niche=(u,v,ang,w,z0,z1,depth=.35)=>{const r=w/2,p=[];
  for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-.6,depth])p.push([a,d,b]);
  return hull(p).rotate([0,0,ang-90]).translate([u,v,0])};
const cuts=[];
// Schip, zuid- en noordgevel: lisenen op de hoeken en drie ertussen, daartussen vier velden van 2,4 m breed onder een boog (top
// 4,1 m), 0,25 m terug, met in elk veld een klein rondboogvenster (0,7 m, 2,3-3,6 m; foto's). Noordgevel: deur in het westelijke
// veld (foto noordoost).
const bay=(NL-.55)/4;
for(let i=0;i<4;i++){const u=.55+bay*(i+.5);
  cuts.push(niche(u,0,90,2.4,.4,4.1,.25),niche(u,.25,90,.7,2.3,3.6,.3));
  cuts.push(niche(u,NW,-90,2.4,.4,4.1,.25),niche(u,NW-.25,-90,.7,i===0?2.6:2.3,i===0?3.7:3.6,.3));}
cuts.push(niche(.55+bay/2,NW-.25,-90,1.1,0,2.2,.3));
// Koor: westelijke travee met een blinde spitsboog (2,4 m), oostelijke travee en de drie zijden van de sluiting met een hoog
// spitsboogvenster (1,3 m, 2,0-5,7 m); 0,35 m diep.
for(const s of [-1,1]){const v=VC+s*CH,ang=s<0?90:-90;cuts.push(niche(15.3,v,ang,2.4,.8,5.6,.3),niche(18.9,v,ang,1.3,2.0,5.7))}
for(const i of [1,2,3]){const [p,q]=[choirPoly[i],choirPoly[i+1]],m=[(p[0]+q[0])/2,(p[1]+q[1])/2],ang=Math.atan2(q[0]-p[0],-(q[1]-p[1]))*180/Math.PI;
  cuts.push(niche(m[0],m[1],ang,1.2,2.0,5.7))}
// Toren: westdeur (1,3 m) met een venster erboven, spleetvensters in noord- en zuidgevel, en op de klokkenverdieping in elke
// gevel een galmgat (1,1 m, 10,3-12,0 m; register: galmgaten met deelzuiltjes).
cuts.push(niche(T0,TC[1],0,1.3,0,2.9),niche(T0,TC[1],0,.6,4.6,6.4));
for(const s of [-1,1])cuts.push(niche(TC[0],s<0?TV0:TV1,s<0?90:-90,.45,5.6,7.2,.3));
cuts.push(niche(T0,TC[1],0,1.1,10.3,12.0,.4),niche(T1,TC[1],180,1.1,10.3,12.0,.4),niche(TC[0],TV0,90,1.1,10.3,12.0,.4),niche(TC[0],TV1,-90,1.1,10.3,12.0,.4));
solid=solid.subtract(union(cuts)).translate([-UO,-VO,0]);

if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,5-1 m buiten de gevels: langs de zuid- en noordgevel van schip en koor, voor de sluiting en rond de toren.
// groundOffsetMetres -0,45: met -0,3 lag de voet in de export maar 0,41 m (mediaan) onder het PDOK-maaiveld binnen de muren.
const groundSamplePoints=[[-8.7,-5.9],[-3.7,-5.9],[1.3,-5.9],[4.3,-4.6],[-8.7,5.9],[-3.7,5.9],[1.3,5.9],[4.3,4.6],[13.4,0],[-13.4,.4],[-11.4,-3.7],[-11.4,3.8]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Kerk te Wadenoijen',origin:O,xAxis:axis,groundOffsetMetres:-.45,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0281100000000527'],
  description:'Romaans tufstenen schip met lisenen onder een zadeldak, hoger 15e-eeuws koor met driezijdige sluiting en steunberen, en tufstenen westtoren (-x) met ingesnoerde naaldspits; oorsprong midden in het schip.',
  realWorld:{groundNapM:G0,naveRidgeNapM:16.30,naveEavesNapM:+(NE+G0).toFixed(2),navePitchDeg:45,choirRidgeNapM:19.15,choirEavesNapM:+(CE+G0).toFixed(2),choirPitchDeg:55.4,towerWallNapM:18.85,spireTopNapM:28.4,naveM:[NL,NW],choirM:[C2-NL,2*CH],towerPlanM:[+(T1-T0).toFixed(2),+(TV1-TV0).toFixed(2)]},
  sources:['https://reliwiki.nl/index.php/Wadenoijen,_Lingedijk_23_-_Lingekerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/35621','https://monumentenregister.cultureelerfgoed.nl/monumenten/35622','https://commons.wikimedia.org/wiki/File:KerkWadenoijen.JPG','https://www.openstreetmap.org/way/298162074','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0281100000000527','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
