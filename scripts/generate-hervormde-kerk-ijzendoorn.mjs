import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde Kerk in IJzendoorn (gemeente Neder-Betuwe), Dorpsstraat 30; rijksmonumenten 14280 (kerk) en 14281 (toren).
// Eenbeukige gotische dorpskerk, gebouwd kort na 1384: een 14e-eeuws koor met driezijdige sluiting en steunberen, een
// 15e-eeuws schip van vier traveeën met een uitgebouwd zuidportaal onder een leien schilddak, en een laatgotische westtoren
// van drie geledingen met spitsboognissen, een leien tentdak en tegen de zuidzijde een traptoren met een eigen tentdakje.
// Na de oorlogsschade van 1944-'45 hersteld (1949-1955, J.B. baron van Asbeck); toen kwam aan de noordzijde van het koor
// een consistoriekamer met zadeldak, op de plek van de oude sacristie. Aan de noordkant van het schip staan twee lage
// aanbouwen met een lessenaarsdak: een naast de toren en een voor de dichtgemetselde noordingang. Het hele complex is één
// BAG-pand (1740100000009959).
// Gebouwstelsel: u langs de nok naar het oosten (6,75 graden in RD: alle lange BAG-gevels 6,74-6,77 graden, de nok in de
// 3D BAG evenwijdig), v 90 graden linksom (noord); (u, v) = (0, 0) op de zuidwesthoek van de toren, RD 164960,95 / 435251,32.
// De oorsprong van het model ligt op (u, v) = (24, 4,2) in het schip. Hoogtes in NAP; het maaiveld (AHN dtm_05m) ligt
// rondom op NAP +7,1 tot +7,5.
const slug='hervormde-kerk-ijzendoorn',deg=6.75,rad=deg*Math.PI/180,G0=7.25,B=G0-.3,U0=24,V0=4.2;
const C0=[164960.95,435251.32],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top=40)=>trim(prism(poly,B,top),planes);
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const N=[0,1],S=[0,-1],W=[-1,0],E=[1,0];
const outward=(p,q)=>[q[1]-p[1],p[0]-q[0]];
// Dakvlak dat op de lijn door p0 met buitennormaal n op hoogte e begint en met helling k naar binnen oploopt.
const edgePlane=(p0,n,e,k)=>{const [nu,nv]=unit(n);return [-k*nu,-k*nv,e+k*(nu*p0[0]+nv*p0[1])]};
// Convexe veelhoek (tegen de klok in) d naar buiten verschoven.
const grow=(poly,d)=>poly.map((p,i)=>{const a=poly[(i+poly.length-1)%poly.length],b=poly[(i+1)%poly.length];
  const n1=unit([p[1]-a[1],a[0]-p[0]]),n2=unit([b[1]-p[1],p[0]-b[0]]),m=unit([n1[0]+n2[0],n1[1]+n2[1]]),c=m[0]*n1[0]+m[1]*n1[1];
  return [p[0]+m[0]*d/c,p[1]+m[1]*d/c]});
// Kraag van 45 graden: van de veelhoek op z0 naar de d verder uitgezette veelhoek op z0 + d, en dan recht omhoog tot z1.
const collar=(poly,d,z0,z1)=>hull([...at(poly,z0),...at(grow(poly,d),z0+d),...at(grow(poly,d),z1)]);
const pyramid=(poly,z,apex)=>hull([...at(poly,z),apex]);

// Schip en koor (BAG: zuidgevel v = -0,53 tot -0,66, noordgevel v = 8,99 tot 9,16; de sluiting begint op u = 41,2 en heeft
// een oostzijde op u = 44,85 van v = 1,85 tot 6,55): hier symmetrisch om de nok op v = 4,2, 9,6 m breed. Zadeldak met helling
// 1,45 (3D BAG 54,5 en 54,8 graden, AHN noordvlak 1,44-1,47); nok van het schip NAP +23,2 (AHN 23,15-23,3), van het hogere
// koor NAP +23,4 (AHN 23,3-23,47, monumentregister: 'het hogere koor'). De sluiting heeft schilden: oostzijde helling 1,7
// (AHN 1,6-1,75, 3D BAG 58,9 graden), schuine zijden 1,62 (3D BAG 58,2 en 58,4 graden), alle op de gootlijn van het koor.
const VC=4.2,HW=4.8,K=1.45,RZN=23.2,RZC=23.4,EZN=RZN-K*HW,EZC=RZC-K*HW,UJ=29.6;
const side=(rz)=>[[0,K,rz-K*VC],[0,-K,rz+K*VC]];
const CP=[[UJ,VC-HW],[41.2,VC-HW],[44.85,1.85],[44.85,6.55],[41.2,VC+HW],[UJ,VC+HW]];
const nave=roofed(rect(7.0,VC-HW,UJ+.3,VC+HW),side(RZN));
const choirPlanes=[...side(RZC),edgePlane(CP[1],outward(CP[1],CP[2]),EZC,1.62),edgePlane(CP[2],E,EZC,1.7),edgePlane(CP[3],outward(CP[3],CP[4]),EZC,1.62)];
const choir=roofed(CP,choirPlanes);
// Westgevel van het koor: een rib van 0,9 m die 0,45 m boven het dak uitsteekt (AHN-piek 23,95 op u = 29; foto's).
const rib=trim(prism(rect(UJ,VC-HW-.1,UJ+.9,VC+HW+.1),B,30),choirPlanes.slice(0,2).map(([a,b,c])=>[a,b,c+.45]));
// Bakgoot langs de lange gevels: 0,4 m uit de muur, onderkant onder 45 graden, bovenkant 0,1 m boven de dakvoet (AHN: een
// vlakke band op NAP +16,3-16,5 tot 0,45 m buiten de zuidgevel en rond de sluiting).
const gutterSide=(u0,u1,vw,dir,ez)=>hull([u0,u1].flatMap(u=>[[u,vw-dir*.3,ez-.7],[u,vw,ez-.7],[u,vw+dir*.4,ez-.3],[u,vw+dir*.4,ez+.1],[u,vw-dir*.3,ez+.1]]));
const gutters=[gutterSide(7.6,UJ,VC-HW,-1,EZN),gutterSide(7.6,UJ,VC+HW,1,EZN),
  hull([...at(CP,EZC-.7),...at(grow(CP,.4),EZC-.3),...at(grow(CP,.4),EZC+.1)]).intersect(prism(rect(UJ,-3,47,12),0,30))];

// Toren (BAG: westgevel u = 0 van v = 0 tot 7,93, zuidgevel v = 0; AHN-DSM: dak van u = 0,3 tot 7,8 en v = -0,5 tot 7,3;
// 3D BAG: dakvoet NAP +27,5-28,0, top NAP +37,5 op (3,7, 3,6)): 7,6 bij 7,9 m, drie geledingen met waterlijsten op NAP +16,2
// en +22,1 (verhoudingen van de frontale RCE-foto 20120108, de eerste waterlijst ligt gelijk met de goot van het schip), een
// kroonlijst tot NAP +28,2 (AHN-rand 28,2-28,6) met een overstek van 0,3 m en een vierzijdig tentdak tot NAP +37,9 (AHN-piek 38,1
// op een cel van 0,5 m). De windvaan is weggelaten.
const T=rect(0,0,7.6,7.9),TC=[3.8,3.95],TE=28.2,TT=37.9;
const tower=union([prism(T,B,TE),hull([...at(grow(T,.15),B),...at(grow(T,.15),7.95),...at(T,8.1)]),
  collar(T,.15,16.05,16.25),collar(T,.15,21.95,22.15),collar(T,.3,TE-.3,TE),pyramid(grow(T,.3),TE-.01,[...TC,TT])]);
// Traptoren tegen de zuidzijde (BAG: u = 5,01 tot 7,77, 1,65 m voor de toren): muren tot NAP +18,6 en een tentdakje tot
// NAP +21,4 (AHN 20,7 naast de top; foto's: halverwege de tweede geleding).
const ST=rect(5.01,-1.65,7.77,1.1);
const stair=union([prism(ST,B,18.6),collar(ST,.12,18.48,18.6),pyramid(grow(ST,.12),18.59,[6.39,-.27,21.4])]);

// Zuidportaal (BAG: u = 16,35 tot 22,03, v = -3,07): muren tot NAP +13,1 (3D BAG 13,05-13,15) onder een schilddak met zijvlakken
// van helling 1,15 en een zuidschild van 1,25 (AHN 14,0-15,2 op het dak; de nok loopt tegen de goot van het schip).
const porch=roofed(rect(16.35,-3.07,22.03,VC-HW+.3),[[1.15,0,13.1-1.15*16.35],[-1.15,0,13.1+1.15*22.03],[0,1.25,13.1+1.25*3.07]]);

// Consistoriekamer (1955, BAG: u = 34,08 tot 38,75, v tot 22,13, en een brede voet van u = 32,92 vanaf het koor tot v = 13,2):
// zadeldak met de nok langs v op u = 36,42 en NAP +14,0 (AHN 13,9-14,0, 3D BAG 14,03), helling 1,11 tot de goot op NAP +11,4
// (3D BAG 11,4-11,6); het westvlak loopt over de brede voet door tot NAP +10,1 (3D BAG 10,12). Topgevel aan de noordkant.
// Daarnaast, tegen het koor, de oude sacristie (u = 38,0 tot 40,86, v tot 13,3) onder een lessenaarsdak van NAP +14,95 op
// v = 9,6 naar het noorden met helling 0,86 (3D BAG 40,5 graden), met een diagonale steunbeer op de noordoosthoek.
const CK=1.11,CU=36.42,CR=14.0;
const consistory=roofed([[32.92,VC+HW-.3],[38.75,VC+HW-.3],[38.75,22.13],[34.08,22.13],[34.08,13.22],[32.92,13.22]],[[CK,0,CR-CK*CU],[-CK,0,CR+CK*CU]]);
const sacristy=roofed(rect(38.0,VC+HW-.3,40.86,13.3),[[0,-.86,14.95+.86*9.6]]);
// Lage aanbouwen met een lessenaarsdak tegen de noordgevel (BAG; 3D BAG 25-27 graden): naast de toren (u = 3,04 tot 7,38, tot
// v = 9,84, van NAP +10,5 naar +9,5) en voor de dichtgemetselde noordingang (u = 23,2 tot 28,61, tot v = 11,16, van NAP +10,4
// naar +9,55).
const leanW=roofed(rect(3.04,7.6,7.38,9.84),[[0,-.5,10.5+.5*7.94]]);
const leanN=roofed(rect(23.2,VC+HW-.3,28.61,11.16),[[0,-.48,10.42+.48*9.4]]);

// Steunberen (BAG-uitsprongen): tot NAP +11,8 op volle diepte, een versnijding van 45 graden naar 55 % van de diepte, door tot
// z2 en een afdekking van 45 graden tegen de muur (foto's: tot vlak onder de goot). Diagonale steunberen op de hoeken van de
// sluiting en op de noordoosthoek van de sacristie.
const buttress=([cu,cv],n,w,d,z2)=>{const a=unit(n),t=[-a[1],a[0]],pt=(s,e,z)=>[cu+s*t[0]+e*a[0],cv+s*t[1]+e*a[1],z];const d2=d*.55,p=[];
  for(const s of [-w/2,w/2])p.push(pt(s,-.3,B),pt(s,d,B),pt(s,d,11.8),pt(s,d2,11.8+d-d2),pt(s,d2,z2),pt(s,0,z2+d2),pt(s,-.3,z2+d2));return hull(p)};
const buttresses=[];
for(const [u0,u1,vo] of [[11.44,12.5,-1.69],[28.54,29.66,-1.88],[32.82,33.65,-1.86],[36.36,37.25,-1.84],[40.29,41.2,-1.75]])
  buttresses.push(buttress([(u0+u1)/2,VC-HW],S,u1-u0,VC-HW-vo,u0<30?15.2:15.5));
for(const [u0,u1,vo] of [[11.49,12.53,9.9],[16.26,17.29,9.3],[20.91,21.77,10.07],[28.61,29.63,10.09]])
  buttresses.push(buttress([(u0+u1)/2,VC+HW],N,u1-u0,vo-VC-HW,15.2));
for(const i of [2,3]){const p=CP[i],a=CP[i-1],b=CP[i+1];const n1=unit(outward(a,p)),n2=unit(outward(p,b));
  buttresses.push(buttress(p,[n1[0]+n2[0],n1[1]+n2[1]],.95,1.15,15.5))}
buttresses.push(buttress([40.86,12.0],[1,.5],.8,1.05,11.0));

// Vensters, deuren en nissen als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
const mid=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
const cuts=[];
// Schip en koor: spitsboogvensters van 1,5 m van NAP +10,0 tot +15,2 (foto's 2010-2019: één per travee, de dorpels op de
// waterlijst); aan de noordkant boven de aanbouw voor de noordingang vanaf NAP +11,0.
for(const u of [9.6,14.4,25.3,31.24,35.0,38.77])cuts.push(niche([u,VC-HW],S,pointed(1.5,10.0,15.2)));
for(const [u,z0] of [[9.5,10.0],[14.4,10.0],[19.1,10.0],[25.9,11.0],[31.3,10.0]])cuts.push(niche([u,VC+HW],N,pointed(1.5,z0,15.2)));
for(const [p,q] of [[CP[1],CP[2]],[CP[2],CP[3]],[CP[3],CP[4]]])cuts.push(niche(mid(p,q),outward(p,q),pointed(1.5,10.0,15.2)));
// Portaal: rondboogdeur van 1,6 m tot NAP +9,9 (RCE 20120108).
cuts.push(niche([19.19,-3.07],S,round(1.6,B+.3,9.9),.45));
// Toren: per geleding spitsboognissen (monumentregister; foto's). Eerste geleding twee nissen van 1,1 m (NAP +9,0 tot +15,4;
// aan de noordkant boven de aanbouw vanaf +11,0), tweede geleding drie van 1,1 m (NAP +16,8 tot +21,5; aan de zuidkant twee naast
// de traptoren), derde geleding een galmnis van 1,5 m (NAP +23,2 tot +27,4) tussen twee nissen van 1,0 m (NAP +23,0 tot +27,2).
const tf=[[[0,0],[7.6,0],S],[[0,7.9],[0,0],W],[[7.6,7.9],[0,7.9],N],[[7.6,0],[7.6,7.9],E]];
for(const [[a,b],[c,d],n] of tf){const L=Math.hypot(c-a,d-b),P=s=>[a+(c-a)*s/L,b+(d-b)*s/L],m=L/2;
  if(n!==E){const st1=n===S?[1.5,3.7]:[m-1.35,m+1.35];for(const s of st1)cuts.push(niche(P(s),n,pointed(1.1,n===N?11.0:9.0,15.4),.3));
    const st2=n===S?[1.5,3.8]:[m-2.3,m,m+2.3];for(const s of st2)cuts.push(niche(P(s),n,pointed(1.1,16.8,21.5),.3))}
  const z3=n===E?23.7:23.0;
  cuts.push(niche(P(m),n,pointed(1.5,z3+.2,27.4),.45),niche(P(m-2.3),n,pointed(1.0,z3,27.2),.3),niche(P(m+2.3),n,pointed(1.0,z3,27.2),.3))}

const solid=union([nave,choir,rib,...gutters,tower,stair,porch,consistory,sacristy,leanW,leanN,...buttresses]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,6-1,0 m buiten de gevels (modelcoördinaten): langs de zuidgevel tussen de steunberen, voor de westgevel van
// de toren, langs de noordgevel, rond de consistoriekamer en voor de sluiting.
const gp=[[-.8,4],[3,-.9],[9.6,-1.4],[14.2,-1.4],[25.3,-1.4],[35,-1.4],[46,4.2],[43,9],[39.6,22.9],[30.5,10],[14.4,10],[1.5,8.8]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Hervormde Kerk IJzendoorn',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.1740100000009959'],
  description:'Hervormde Kerk (koor 14e eeuw, schip en toren 15e eeuw) aan de Dorpsstraat in IJzendoorn: eenbeukige gotische dorpskerk met een zadeldak over schip en hoger koor, een driezijdige sluiting met schilden, steunberen en spitsboogvensters als nissen, een zuidportaal onder een schilddak, een westtoren van drie geledingen met spitsboognissen en een tentdak, een traptoren met tentdakje tegen de zuidzijde, aan de noordkant de consistoriekamer met zadeldak en twee lage aanbouwen; oorsprong in het schip, x-as langs de nok naar het oosten.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:RZN,choirRidgeNapM:RZC,naveEavesNapM:+EZN.toFixed(2),towerCorniceNapM:TE,towerTopNapM:TT,stairTurretTopNapM:21.4,porchEavesNapM:13.1,consistoryRidgeNapM:CR,churchM:[44.85,2*HW],towerM:[7.6,7.9],built:'koor 14e eeuw, schip en toren 15e eeuw; hersteld 1949-1955'},
  sources:['https://reliwiki.nl/index.php/IJzendoorn,_Dorpsstraat_30_-_Hervormde_Kerk','https://nl.wikipedia.org/wiki/Hervormde_kerk_(IJzendoorn)','https://monumentenregister.cultureelerfgoed.nl/monumenten/14280','https://monumentenregister.cultureelerfgoed.nl/monumenten/14281','https://www.wikidata.org/wiki/Q17365940','https://commons.wikimedia.org/wiki/Category:Johannes_de_Doperkerk,_IJzendoorn','https://www.openstreetmap.org/way/297955833','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1740100000009959','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
