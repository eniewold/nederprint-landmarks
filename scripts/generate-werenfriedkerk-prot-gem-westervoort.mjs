import {union,hull,prism,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Protestantse Werenfriedkerk, Dorpsstraat 61 in Westervoort (Gelderland), rijksmonument 38844. Nederrijns-gotische
// pseudobasiliek: driebeukig schip van vier traveeën (15e eeuw) onder één groot dak met een knik (steil middendeel, flauwere
// zijbeukstroken), eenbeukig koor met driezijdige sluiting en een schilddak op dezelfde nokhoogte, een sobere westtoren zonder
// steunberen uit de 14e eeuw met vierzijdige spits op een klokvormige voet, een traptorentje tegen de noordkant van de toren
// en een sacristie met zadeldak in de hoek van de noordbeuk en het koor (Reliwiki, Rijksdienst). Alles is één BAG-pand
// (0293100000005810).
// Gebouwstelsel: u langs de as (15,0 graden in RD, de richting van de BAG-langsgevels en van de nok in AHN en 3D BAG), van west
// (toren u = -15,96) naar oost (koorsluiting u = 14,55); v 90 graden linksom (noord). RD 194800 / 441866 ligt op u = 0, v = 0.
// De oorsprong ligt op de nok (v = 0,45) bij u = 0; het model staat in x = u, y = v - 0,45.
// Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt rondom op +11,27 tot +11,47 (3D BAG +11,10); de modelnul ligt op +11,3.
const slug='werenfriedkerk-prot-gem-westervoort',G0=11.3,B=G0-.35;
const C0=[194800,441866],A=15.0*Math.PI/180,ax=[Math.cos(A),Math.sin(A)],nx=[-ax[1],ax[0]],RV=.45;
const O=[+(C0[0]+RV*nx[0]).toFixed(2),+(C0[1]+RV*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// z <= a u + b v + c voor elk vlak [a, b, c].
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const rect=(u0,v0,u1,v1)=>[[u0,v0],[u1,v0],[u1,v1],[u0,v1]];
const box=(u0,v0,u1,v1,z0,z1)=>prism(rect(u0,v0,u1,v1),z0,z1);
// Veelhoek (tegen de klok in) met per zijde i (P[i] -> P[i+1]) een eigen verschuiving naar buiten.
const offset=(P,d)=>{const L=P.map((p,i)=>{const q=P[(i+1)%P.length],t=unit([q[0]-p[0],q[1]-p[1]]),n=[t[1],-t[0]];
  return {p:[p[0]+n[0]*d[i],p[1]+n[1]*d[i]],t}});
  return L.map((l,i)=>{const k=L[(i+L.length-1)%L.length],den=k.t[0]*l.t[1]-k.t[1]*l.t[0];
    const s=((l.p[0]-k.p[0])*l.t[1]-(l.p[1]-k.p[1])*l.t[0])/den;return [k.p[0]+k.t[0]*s,k.p[1]+k.t[1]*s]})};
// Overstek van 0,3 m langs de goot E met een onderkant van 45 graden, afgesneden door de dakvlakken.
const eaves=(P,d,E,roofs)=>{const o=offset(P,d);return trim(hull([...at(P,E-.9),...at(o,E-.6),...at(o,E+8)]),roofs)};
const roofed=(poly,planes)=>trim(prism(poly,B,45),planes);
const up=(planes,dz)=>planes.map(([a,b,c])=>[a,b,c+dz]);
// Buitennormaal van zijde p -> q van een veelhoek tegen de klok in, als hoek in graden.
const normalDeg=(p,q)=>{const t=unit([q[0]-p[0],q[1]-p[1]]);return Math.atan2(-t[0],t[1])*180/Math.PI};

// Dak van schip en koor (AHN dsm_05m, mediaan over u = -8..2 en u = 5,5..11): één nok op v = 0,45 en NAP +27,55 (AHN 27,4-27,6,
// 3D BAG 27,5-27,8) over schip en koor. Het middendeel heeft helling 1,6 (58 graden; 3D BAG 55-59) tot NAP +21,25 op
// v = -3,49 en 4,39, de breedte van het koor; daarbuiten lopen de zijbeukstroken met helling 1,07 (47 graden; 3D BAG 46) door tot
// een goot op +17,44 (AHN 17,5-17,6 met overstek). Het knikdak is de vereniging van beide: het flauwe dak over de hele breedte
// ligt in het middendeel overal onder het steile.
const RZ=27.55,K1=1.6,ZK=21.25,K2=1.07,VS=RV-(RZ-ZK)/K1,VN=RV+(RZ-ZK)/K1;
const upper=[[0,K1,RZ-K1*RV],[0,-K1,RZ+K1*RV]];
const lower=[[0,K2,ZK-K2*VS],[0,-K2,ZK+K2*VN]];
// Muur met een rollaag 0,3 m boven het dak (topgevels van de zijbeuken en de scheiding tussen schip en koor).
const coping=(u0,u1,v0,v1)=>{const parts=[trim(box(u0,v0,u1,v1,B,45),up(lower,.3))];
  const a=Math.max(v0,VS),b=Math.min(v1,VN);if(b>a)parts.push(trim(box(u0,a,u1,b,B,45),up(upper,.3)));return union(parts)};

// Schip (BAG): zuidmuur v = -7,05 van de westgevel op u = -13,83 tot de oostgevel op u = 4,22, noordmuur v = 8,0 van u = -14,45.
const NV0=-7.05,NV1=8.0,NU0S=-13.83,NU0N=-14.45,NU1=4.22;
const navePoly=[[NU0S,NV0],[NU1,NV0],[NU1,NV1],[NU0N,NV1],[NU0N,-2.88],[NU0S,-2.88]];
const EN=ZK-K2*(VS-NV0);
const nave=union([roofed(navePoly,lower),roofed([[NU0S,VS],[NU1,VS],[NU1,VN],[NU0S,VN]],upper),
  eaves(rect(NU0S,NV0,NU1,RV),[.3,0,0,0],EN,lower),eaves(rect(NU0N,RV,NU1,NV1),[0,0,.3,0],EN,lower),
  // Topgevels: west van beide zijbeuken, oost van de zijbeuken en de koorboog op u = 2,8-3,3 met de schoorsteen op de nok
  // (AHN +28,5 op u = 2,5-3,0; foto's 2016).
  coping(NU0S,NU0S+.5,NV0,-2.88),coping(NU0N,NU0N+.5,3.38,NV1),coping(NU1-.5,NU1,NV0,VS),coping(NU1-.5,NU1,VN,NV1),
  coping(2.8,3.3,VS,VN),box(2.6,RV-.45,3.5,RV+.45,B,28.6)]);
// Dakkapel op het zuidelijke dakvlak boven de derde travee (AHN +0,8 m boven het vlak op u = -3,5..-3,0, v = -2,9..-2,4;
// foto's: klein rood luik onder een zadeldakje).
const dormer=([u,v],deg,w,zb,zt,zr,L)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const d of [0,-L]){for(const s of [-w/2,w/2])p.push([u+s*t[0]+d*n[0],v+s*t[1]+d*n[1],zb],[u+s*t[0]+d*n[0],v+s*t[1]+d*n[1],zt]);
    p.push([u+d*n[0],v+d*n[1],zr])}return hull(p)};
const naveDormer=dormer([-3.3,-3.0],-90,1.1,21.7,23.1,23.65,1.6);

// Koor (BAG): muren v = -3,85 en 4,45 vanaf u = 4,2, driezijdige sluiting met hoekpunten (12,72, -3,85), (14,55, -0,84),
// (14,55, 2,14) en (12,4, 4,45). Zijvlakken als het middendeel van het schip (goot +20,67 zuid, +21,15 noord); de drie
// schilden lopen naar het einde van de nok op u = 11,6 met hun goot op +21,0 (3D BAG: oostschild 64 graden).
const choirPoly=[[4.2,-3.85],[12.72,-3.85],[14.55,-.84],[14.55,2.14],[12.4,4.45],[4.2,4.45]];
const PE=[11.6,RV],EH=21.0;
const hips=[];for(const i of [1,2,3]){const p=choirPoly[i],q=choirPoly[i+1],a=normalDeg(p,q)*Math.PI/180,n=[Math.cos(a),Math.sin(a)];
  const dist=(p[0]-PE[0])*n[0]+(p[1]-PE[1])*n[1],k=(RZ-EH)/dist;hips.push([-k*n[0],-k*n[1],RZ+k*(n[0]*PE[0]+n[1]*PE[1])])}
const choirRoofs=[...upper,...hips];
const choir=union([roofed(choirPoly,choirRoofs),eaves(choirPoly,[.3,.3,.3,.3,.3,0],RZ-K1*(RV+3.85),choirRoofs)]);
// Dakkapel op het noordoostschild (foto's 2016 van het oosten en noorden).
const ne=normalDeg(choirPoly[3],choirPoly[4]),neMid=[(choirPoly[3][0]+choirPoly[4][0])/2,(choirPoly[3][1]+choirPoly[4][1])/2];
const choirDormer=dormer([neMid[0]-Math.cos(ne*Math.PI/180),neMid[1]-Math.sin(ne*Math.PI/180)],ne,1.0,22.6,23.9,24.4,1.5);

// Sacristie (BAG): u = 3,27 tot 7,62, van de koormuur tot v = 10,53. Zadeldak met de nok langs v op u = 5,45 en NAP +18,2 (AHN
// 18,0-18,2; 3D BAG 18,26), helling 1,3 (52 graden; 3D BAG 50-57), goot +15,37; topgevel aan de noordkant.
const SU0=3.27,SU1=7.62,SV1=10.53,SUC=(SU0+SU1)/2,KS=1.3,RS=18.2,ES=RS-KS*(SU1-SUC);
const sacRoofs=[[KS,0,RS-KS*SUC],[-KS,0,RS+KS*SUC]];
const sacristy=union([roofed(rect(SU0,4.3,SU1,SV1),sacRoofs),eaves(rect(SU0,4.3,SU1,SV1),[0,.3,0,.3],ES,sacRoofs),
  trim(box(SU0,SV1-.5,SU1,SV1,B,45),up(sacRoofs,.3))]);

// Toren (BAG, AHN): u = -15,96 tot -9,44, v = -2,88 tot 3,38 (6,5 bij 6,3 m), muren tot NAP +29,2 (AHN 29,4-29,7 op de rand
// van de voet). Klokvormige voet met 0,35 m overstek (3D BAG 20-35 graden) en een vierzijdige spits met helling 2,35 (67 graden;
// AHN en 3D BAG 67-69) tot +37,6 (AHN 36,1 op 0,5 m, 3D BAG 37,75). Windvaan en kruis zijn dunner dan 0,9 m.
const TU0=-15.96,TU1=-9.44,TV0=-2.88,TV1=3.38,TC=[(TU0+TU1)/2,(TV0+TV1)/2],ZW=29.2,ZF=29.9,ZT=37.6;
const tr=(d,z)=>at(rect(TU0-d,TV0-d,TU1+d,TV1+d),z);
const tower=union([box(TU0,TV0,TU1,TV1,B,ZW+.05),hull([...tr(0,ZW),...tr(.35,ZW+.35),...tr(.35,ZW+.42),...tr(0,ZF)]),
  hull([...tr(0,ZF-.05),[TC[0],TC[1],ZT]])]);
// Traptoren tegen de noordkant van de toren (BAG u = -15,96 tot -14,44, v = 3,38 tot 6,2, schuine noordwesthoek): lessenaarsdak
// van NAP +18,6 aan de westkant oplopend met helling 1,04 (46 graden; 3D BAG) tot onder het schipdak.
const turret=roofed([[TU0,TV1],[-14.3,TV1],[-14.3,6.2],[-15.5,6.2],[TU0,5.55]],[[1.04,0,18.6+1.04*-TU0]]);

// Steunberen (BAG): schip 0,9 m breed en 1,0 m diep met een schuine kap van +15,0 tot +16,0 (AHN 15,5-15,9), hoeken diagonaal;
// koor 1,0 m breed en 1,5 m diep tot +18,8 met kap tot +20,3 (foto's). De toren heeft geen steunberen.
const buttress=([u,v],deg,w,d,zt)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const s of [-w/2,w/2])for(const [e,z0,z1] of [[-.15,B,zt+d+.15],[d,B,zt]]){const x=u+s*t[0]+e*n[0],y=v+s*t[1]+e*n[1];p.push([x,y,z0],[x,y,z1])}
  return hull(p)};
const buttresses=[];
for(const u of [-9.14,-5.15,-1.04])buttresses.push(buttress([u,NV0],-90,.9,1.0,15.0));
for(const u of [-9.47,-5.51,-1.37])buttresses.push(buttress([u,NV1],90,.9,1.0,15.0));
buttresses.push(buttress([NU0S,NV0],-135,.9,.75,15.0),buttress([NU1,NV0],-45,.9,.75,15.0),buttress([NU0N,NV1],135,.9,.75,15.0),buttress([2.7,NV1],60,.9,.6,15.0));
buttresses.push(buttress([8.4,-3.85],-90,1.0,1.5,18.8),buttress([8.2,4.45],90,1.0,1.5,18.8));
for(const i of [1,2,3,4]){const p=choirPoly[i],d0=normalDeg(choirPoly[i-1],p),d1=normalDeg(p,choirPoly[i+1]);
  buttresses.push(buttress(p,(d0+d1)/2,1.0,1.4,18.8))}

// Vensters, deuren en galmgaten als blinde nissen van 0,35 m; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant
// evenveel verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const niche=([u,v],deg,prof,depth=.35,front=.1)=>{const a=deg*Math.PI/180,n=[Math.cos(a),Math.sin(a)],t=[-n[1],n[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*n[0],v+s*t[1]+e*n[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Schip: spitsboogvensters van 1,5 m per travee (foto's 2016: zuid drie vensters en in de derde travee een dichtgezette boog
// boven de deur; noord vier vensters, geschat).
for(const u of [-11.7,-7.17,-3.09,1.59])cuts.push(niche([u,NV0],-90,pointed(1.5,13.9,16.7)));
cuts.push(niche([-3.09,NV0],-90,pointed(1.3,G0+.05,13.6)));
for(const u of [-12.2,-7.5,-3.45,.58])cuts.push(niche([u,NV1],90,pointed(1.5,13.9,16.7)));
// Westgevels: torendeur, venster erboven, drie blinde rondbogen in de middelste geleding (als spitsboog), venster in de
// westgevel van de zuidbeuk; in de zuidzijde van de toren één blinde boog (foto's 2016).
cuts.push(niche([TU0,TC[1]],180,pointed(1.3,G0+.05,14.0)),niche([TU0,TC[1]],180,pointed(1.7,14.8,18.6)));
for(const s of [-1.75,0,1.75])cuts.push(niche([TU0,TC[1]+s],180,pointed(1.45,21.4,25.0),.3));
cuts.push(niche([TC[0],TV0],-90,pointed(2.2,21.4,25.0),.3),niche([NU0S,-5.0],180,pointed(1.4,13.9,16.7)));
// Galmgaten: twee gekoppelde spitsbogen per zijde, elk paar als één nis van 1,3 m (foto's).
for(const [deg,c,h] of [[180,[TU0,TC[1]],1.5],[0,[TU1,TC[1]],1.5],[-90,[TC[0],TV0],1.6],[90,[TC[0],TV1],1.6]])
  for(const s of [-h,h]){const a=deg*Math.PI/180,t=[-Math.sin(a),Math.cos(a)];cuts.push(niche([c[0]+s*t[0],c[1]+s*t[1]],deg,pointed(1.3,26.1,28.4),.3))}
// Koor: hoge spitsboogvensters van 1,5 m, twee in de zuidmuur, één in de noordmuur en één in elk vlak van de sluiting.
for(const u of [6.3,10.6])cuts.push(niche([u,-3.85],-90,pointed(1.5,13.3,19.4)));
cuts.push(niche([10.2,4.45],90,pointed(1.5,13.3,19.4)));
for(const i of [1,2,3]){const p=choirPoly[i],q=choirPoly[i+1];cuts.push(niche([(p[0]+q[0])/2,(p[1]+q[1])/2],normalDeg(p,q),pointed(1.5,13.3,19.4)))}

const solid=union([nave,naveDormer,choir,choirDormer,sacristy,tower,turret,...buttresses])
  .subtract(union(cuts)).translate([0,-RV,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,9 m buiten de gevels (gebouwstelsel, omgerekend naar het model): voor de torendeur, de traptoren en de
// westgevel van de zuidbeuk, langs beide langsgevels tussen de steunberen, voor het koor, de sluiting en de sacristie.
const gp=[[-16.8,TC[1]],[-16.8,4.6],[-14.6,-5.0],[-11.4,-7.85],[-3.1,-7.85],[1.6,-7.85],[6.3,-4.65],[15.35,.65],[10.2,5.25],[5.45,11.3],[-.5,8.8],[-7.3,8.8],[-12.2,8.8]]
  .map(([u,v])=>[+u.toFixed(2),+(v-RV).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Werenfriedkerk Westervoort',origin:O,xAxis:axis,groundOffsetMetres:-.4,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0293100000005810'],
  description:'Protestantse Werenfriedkerk aan de Dorpsstraat in Westervoort (rijksmonument 38844): Nederrijns-gotische pseudobasiliek met driebeukig schip onder één knikdak met topgevels, schoorsteen en dakkapel, eenbeukig koor met driezijdige sluiting op dezelfde nokhoogte, steunberen, sacristie met zadeldak, westtoren uit de 14e eeuw met galmgaten, blinde bogen en een vierzijdige spits op een klokvormige voet, en een traptorentje; vensters en deuren als blinde nissen; oorsprong op de nok boven de as, x-as langs de as (15,0 graden in RD, naar het koor), +y naar het noorden.',
  realWorld:{groundNapM:G0,baseNapM:B,ridgeNapM:RZ,upperRoofSlopeDeg:58,kneeNapM:ZK,aisleRoofSlopeDeg:47,naveEavesNapM:+EN.toFixed(2),choirEavesNapM:+(RZ-K1*(RV+3.85)).toFixed(2),sacristyRidgeNapM:RS,towerWidthM:[+(TU1-TU0).toFixed(2),+(TV1-TV0).toFixed(2)],towerEavesNapM:ZW,towerTopNapM:ZT,lengthM:+(14.55-TU0).toFixed(2),naveWidthM:NV1-NV0,built:'toren 14e eeuw, schip en koor 15e eeuw (BAG 1400); gerestaureerd 1845 en 1955-1957'},
  sources:['https://reliwiki.nl/index.php/Westervoort,_Dorpsstraat_61_-_Werenfriedkerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/38844','https://www.openstreetmap.org/way/269330120','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0293100000005810','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
