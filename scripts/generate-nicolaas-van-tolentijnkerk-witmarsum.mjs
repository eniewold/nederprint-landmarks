import {union,hull,prism,rect,spire,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// H. Nicolaas van Tolentijnkerk Witmarsum (Arumerweg 68), rooms-katholieke kruiskerk van A.J. van Schaik uit 1902-1903,
// naast het voormalige augustijnenklooster (nu zorgvilla, verbonden door een nieuw tussenlid aan de zuidwestkant).
// Neogotisch: schip onder een steil zadeldak met dakkapelletjes, voorgevel met roosvenster boven een lage voorbouw
// (portaal met puntgevel tussen twee lage vleugels met schilddakjes), achtkant traptorentje met spits aan de zuidwestkant,
// dwarsschip, een hoger koor met veelhoekige sluiting onder een schilddak en daarop een dakruiter met lantaarn en naaldspits,
// en aan de zuidwestkant van het koor een sacristievleugel met eigen zadeldak en een platte aanbouw. Eén BAG-pand.
// Stelsel: u langs de nok van het schip van de voorgevel (noordwest) naar de koorsluiting (zuidoost), RD -39,2° (beide
// langsmuren in de BAG), v naar het noordoosten, u = 0 / v = 0 op RD 160568,85 / 568656,05 (midden tussen de langsmuren),
// z boven NAP +0,8 (AHN-DTM rond de kerk 0,7..1,1).
const slug='nicolaas-van-tolentijnkerk-witmarsum',B=-.3,G=.8,O=[160568.85,568656.05],axis=[.77494,-.63203];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-G;
const lift=(planes,d)=>planes.map(([a,b,c])=>[a,b,c+d]);
const fin=(u,v,z,h=1.3,r=.62)=>spire([u,v],r,z-.4,z+h,4,Math.PI/4);

// Schip (BAG: langsmuren op v ±4,25, voorgevel u -10,3): nok NAP +13,2 (3D BAG 13,18..13,20, AHN 13,0..13,2), goot NAP +6,55
// (AHN 6,5..6,6 op de gootlijst), helling 1,565 (57,4°; 3D BAG 57,5..57,7°). Het schip loopt door tot het koor (u 8,3).
const R=nap(13.2),E=nap(6.55),HW=4.25,S=(R-E)/HW,UF=-10.3;
const naveP=[[0,S,R],[0,-S,R]];
const nave=roofed(rect(UF,-HW,8.3,HW),naveP);
// Voorgevel met opstaande rand van 0,35 m en een pinakel op de top; hoeksteunberen tot vlak onder de goot (foto 1991).
const frontWall=roofed(rect(UF-.1,-HW,UF+.4,HW),lift(naveP,.35));
const frontFin=fin(UF+.15,0,R+.35);
const cornerBut=s=>roofed(rect(UF-.2,s>0?HW-.2:-HW-.5,UF+.7,s>0?HW+.5:-HW+.2),[[0,-s*1.2,nap(6.0)+1.2*HW]]);

// Voorbouw (BAG u -13,2..-10,3): portaal van 3,1 m breed met nok NAP +6,95 langs de as en goot NAP +4,55 (3D BAG 6,88..7,05 /
// 4,54..4,61), puntgevel met opstaande rand en pinakel; twee lage vleugels tot de langsmuren met schilddakjes van 44°
// (3D BAG 43,1..43,5°), goot NAP +3,15 aan de voorkant en aan de zijkant (3D BAG 3,12..3,30).
const PU=-13.2,PH=1.55,PR=nap(6.95),PS=(6.95-4.55)/PH,portalP=[[0,PS,PR],[0,-PS,PR]];
const portal=roofed(rect(PU,-PH,UF+.2,PH),portalP);
const portalWall=roofed(rect(PU,-PH,PU+.45,PH),lift(portalP,.3));
const portalFin=fin(PU+.22,0,PR+.3,1.1,.55);
const WE=nap(3.15),WK=.98,WU=-12.1;
const wing=s=>roofed(rect(WU,s>0?PH-.1:-HW,UF+.2,s>0?HW:-PH+.1),[[WK,0,WE+WK*-WU],[0,-s*WK,WE+WK*HW]]);

// Traptorentje aan de zuidwestkant (BAG u -8,5..-6,8, v -4,0..-5,8): achtkant tot de goot van het schip, achtzijdige spits
// (foto 1991; AHN 7,7..8,0 op de schouder, de spits is te slank voor het raster). Ervoor een lage vleugel met een zadeldakje
// (BAG u -10,1..-8,5 tot v -7,3, AHN 3,8..4,4) met een schild aan het zuidwesteinde.
const TC=[-7.65,-4.95],TR=.95;
const stair=union([prism(Array.from({length:8},(_,k)=>[TC[0]+TR*Math.cos(Math.PI/8+k*Math.PI/4),TC[1]+TR*Math.sin(Math.PI/8+k*Math.PI/4)]),B,nap(6.6)),
  spire(TC,TR,nap(6.6)-.01,nap(9.4),8)]);
const SWR=nap(4.4),SWS=1.3/.8,SWU=-9.3;
const sideWing=roofed(rect(-10.1,-7.3,-7.9,-HW+.1),[[SWS,0,SWR-SWS*SWU],[-SWS,0,SWR+SWS*SWU],[0,SWS,nap(3.1)+SWS*7.3]]);

// Dwarsschip (BAG u 3,8..8,3, tot v ±7,2): nok NAP +11,0 haaks op het schip (3D BAG 10,99..11,03), goot NAP +7,1 (3D BAG
// 6,8..7,3): helling 1,73 (60°; 3D BAG 59..61,8°). Puntgevels met opstaande rand; ertegen aan de westkant lage aanbouwtjes
// (u 2,8..3,8) met een lessenaarsdak van NAP +3,2 tot +4,6 (3D BAG).
const TU0=3.8,TU1=8.3,TUC=(TU0+TU1)/2,TRR=nap(11.0),TS=(TRR-nap(7.1))/((TU1-TU0)/2),TL=7.2;
const trP=[[TS,0,TRR-TS*TUC],[-TS,0,TRR+TS*TUC]];
const transept=roofed(rect(TU0,-TL,TU1,TL),trP);
const trWalls=[s=>roofed(rect(TU0,s>0?TL-.45:-TL,TU1,s>0?TL:-TL+.45),lift(trP,.35))].flatMap(f=>[f(1),f(-1)]);
const trFins=[fin(TUC,TL-.22,TRR+.35),fin(TUC,-TL+.22,TRR+.35)];
const leanTo=s=>roofed(rect(2.8,s>0?HW-.1:-TL,TU0+.1,s>0?TL:-HW+.1),[[1.4,0,nap(3.2)-1.4*2.8]]);

// Koor met veelhoekige sluiting (BAG u 8,0..14,85, v ±3,65): hoger dan het schip, nok NAP +14,0 (3D BAG 14,0..14,9 met de
// voet van de dakruiter, AHN 13,7..14,1), goot NAP +8,5 (3D BAG 8,2..8,9, AHN 8,2..8,6): helling 1,51 (56,5°; 3D BAG 57,6..58,5°).
// De sluiting heeft vijf zijden; elk dakvlak heeft dezelfde helling (schilddak met de nok tot u 11,2).
const CR=nap(14.0),CE=nap(8.5),CH=3.65,CS=(CR-CE)/CH;
const choirPoly=[[8.0,-CH],[11.6,-CH],[13.5,-2.95],[14.85,-1.1],[14.85,1.1],[13.5,2.95],[11.6,CH],[8.0,CH]];
const apseFaces=[];for(let k=1;k<6;k++){const p=choirPoly[k],q=choirPoly[k+1],d=[q[0]-p[0],q[1]-p[1]],L=Math.hypot(...d),n=[d[1]/L,-d[0]/L];
  apseFaces.push({p,q,n,m:[(p[0]+q[0])/2,(p[1]+q[1])/2]})}
const choir=roofed(choirPoly,[[0,CS,CR],[0,-CS,CR],...apseFaces.map(({p,n})=>[-CS*n[0],-CS*n[1],CE+CS*(n[0]*p[0]+n[1]*p[1])])]);

// Dakruiter op de koornok (AHN: spits boven u 9,75, tot NAP +23,7): achtkante lantaarn van 1,6 m tot NAP +16,3 en een
// achtzijdige naaldspits tot NAP +24,0 (verhoudingen uit de foto uit het zuidoosten, 1991).
const DC=[9.75,0],DR=.85;
const ruiter=union([prism(Array.from({length:8},(_,k)=>[DC[0]+DR*Math.cos(Math.PI/8+k*Math.PI/4),DC[1]+DR*Math.sin(Math.PI/8+k*Math.PI/4)]),nap(12.5),nap(16.3)),
  spire(DC,DR,nap(16.3)-.01,nap(24.0),8)]);

// Sacristievleugel ten zuidwesten van het koor (BAG u 8,0..12,5, tot v -9,1): zadeldak haaks op het schip, nok NAP +11,05
// (3D BAG 11,02..11,20, AHN 11,0..11,1), goot NAP +7,3 (3D BAG 7,1..7,9), helling 1,67 (59°); puntgevel op het zuidwesteinde.
// Daarachter een platte aanbouw tot NAP +4,3 (BAG u 9,4..14,0, v -8,6..-11,5; AHN 3,7..4,4).
const SU0=8.0,SU1=12.5,SUC=(SU0+SU1)/2,SR=nap(11.05),SS=(SR-nap(7.3))/((SU1-SU0)/2),SV=-9.1;
const sacP=[[SS,0,SR-SS*SUC],[-SS,0,SR+SS*SUC]];
const sacristy=roofed(rect(SU0,SV,SU1,-1.9),sacP);
const sacWall=roofed(rect(SU0,SV,SU1,SV+.45),lift(sacP,.35));
const annex=union([prism(rect(9.4,-10.5,12.35,SV+.2),B,nap(4.3)),prism(rect(12.3,-11.5,14.0,-8.6),B,nap(4.3))]);

// Lisenen tussen de traveeën van het schip aan de noordoostkant (foto 1991), 0,5 m breed en 0,35 m uit de gevel.
const lisenen=[-6.5,-3.0,.5].map(u=>prism(rect(u-.25,HW-.1,u+.25,HW+.35),B,E-.4));

// Driehoekige dakkapelletjes (ventilatiekapjes, ongeveer 1,2 m breed): vooraan op een dakvlak met helling k in richting d.
const dormer=(f,d,k,zr,w=1.3,h=.95,depth=1.4)=>{const t=[-d[1],d[0]],pts=[];
  for(const s of [0,depth])for(const [o,z] of [[-w/2,zr-.05],[w/2,zr-.05],[0,zr+h]])pts.push([f[0]+t[0]*o-d[0]*s,f[1]+t[1]*o-d[1]*s,z]);return hull(pts)};
const dormers=[];
for(const u of [-4.5,2.0])for(const s of [1,-1]){const vf=s*1.9;dormers.push(dormer([u,vf],[0,s],S,R-S*1.9))}
for(const s of [1,-1]){const uf=-11.45;dormers.push(dormer([uf,s*2.9],[-1,0],WK,WE+WK*(uf-WU),1.2,.8,1.3))}
{const uf=13.4;dormers.push(dormer([uf,0],[1,0],CS,CE+CS*(14.85-uf),1.2,.9,1.3))}

let solid=union([nave,frontWall,frontFin,cornerBut(1),cornerBut(-1),portal,portalWall,portalFin,wing(1),wing(-1),stair,sideWing,
  transept,...trWalls,...trFins,leanTo(1),leanTo(-1),choir,ruiter,sacristy,sacWall,annex,...lisenen,...dormers]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP, spitse top.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const dd of [-.5,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const roundNiche=(c,n,r,zc,depth=.35)=>{const t=[-n[1],n[0]],pts=[];for(const dd of [-.5,depth])for(let k=0;k<16;k++){const a=k*Math.PI/8;
  pts.push([c[0]+t[0]*r*Math.cos(a)-n[0]*dd,c[1]+t[1]*r*Math.cos(a)-n[1]*dd,nap(zc)+r*Math.sin(a)])}return hull(pts)};
const N_=[0,1],S_=[0,-1],E_=[1,0],W_=[-1,0],cuts=[];
// Schip noordoost: per travee twee spitsboogvensters (foto 1991), borstwering NAP +2,8, top +5,7.
for(const c of [-8.25,-4.75,-1.25,2.15])for(const o of [-.55,.55])cuts.push(niche([c+o,HW],N_,.7,2.8,5.7));
// Voorgevel: roosvenster van 2,2 m boven de voorbouw en een venster in de top; portaal met spitsboogdeur.
cuts.push(roundNiche([UF,0],W_,1.1,9.5),niche([UF,0],W_,.9,11.0,12.4),niche([PU,0],W_,1.6,1.0,4.5));
// Dwarsschipgevels: drie spitsboogvensters, het middelste hoger (foto 1991 uit het zuidoosten).
for(const s of [1,-1]){const n=s>0?N_:S_;cuts.push(niche([TUC,s*TL],n,.9,2.6,7.8),niche([TUC-1.25,s*TL],n,.8,2.6,6.6),niche([TUC+1.25,s*TL],n,.8,2.6,6.6))}
// Koor en sluiting: één hoog spitsboogvenster per zijde, en één in de noordoostmuur van het koor.
for(const {m,n} of apseFaces.slice(1))cuts.push(niche(m,n,.9,3.0,7.4));
cuts.push(niche([9.95,CH],N_,.9,3.0,7.4));
// Sacristievleugel: twee vensters in de zuidwestgevel; voorbouw: venster in elke vleugel aan de zijkant.
cuts.push(niche([9.25,SV],S_,.9,2.0,5.2),niche([11.25,SV],S_,.9,2.0,5.2),niche([-11.2,HW],N_,.7,1.6,2.9));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());

// Maaiveldpunten 0,6..0,9 m buiten de muren: noordoostgevel, voor de voorbouw, rond het koor en langs het dwarsschip.
const groundSamplePoints=[[-8.2,5.0],[-3,5.0],[1.5,5.0],[5.5,8.0],[10,4.4],[15.6,0],[13.6,-12.2],[6,-8.0],[-13.9,0],[-12.8,3.2],[-12.8,-3.2],[-9.3,-8.0]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Nicolaas van Tolentijnkerk Witmarsum',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints,
  replacesBuildings:['NL.IMBAG.Pand.0710100000147066'],
  description:'H. Nicolaas van Tolentijnkerk (A.J. van Schaik, 1902-1903) in Witmarsum, Arumerweg 68: neogotische kruiskerk met steil zadeldak en dakkapelletjes, voorgevel met roosvenster boven een lage voorbouw met portaal, achtkant traptorentje, dwarsschip met puntgevels, hoger koor met vijfzijdige sluiting en dakruiter met naaldspits, sacristievleugel met platte aanbouw; X langs de as van de voorgevel (noordwest) naar het koor (zuidoost), Y naar het noordoosten, oorsprong op RD 160568,85, 568656,05 midden tussen de langsmuren, z = 0 op NAP +0,8.',
  realWorld:{groundNapM:G,naveRidgeNapM:13.2,naveEavesNapM:6.55,roofPitchDeg:57.4,transeptRidgeNapM:11.0,choirRidgeNapM:14.0,choirEavesNapM:8.5,sacristyRidgeNapM:11.05,
    portalRidgeNapM:6.95,ridgeTurretTopNapM:24.0,churchM:[28.05,14.4],built:'1902-1903, architect A.J. van Schaik; tussenlid naar het klooster 2019-2020',bagBouwjaar:1903},
  sources:['https://www.reliwiki.nl/index.php/Witmarsum,_Arumerweg_68_-_Nicolaas_van_Tolentijn','https://www.openstreetmap.org/way/293022691',
    'https://commons.wikimedia.org/wiki/File:Heilige_Nicolaas_van_Tolentijnkerk_in_Witmarsum,_signatuur_74869.jpg',
    'https://commons.wikimedia.org/wiki/File:Heilige_Nicolaas_van_Tolentijnkerk_in_Witmarsum,_signatuur_74871.jpg',
    'https://commons.wikimedia.org/wiki/File:Heilige_Nicolaas_van_Tolentijnkerk_in_Witmarsum,_04-03-1991,_signatuur_74878.jpg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0710100000147066',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
