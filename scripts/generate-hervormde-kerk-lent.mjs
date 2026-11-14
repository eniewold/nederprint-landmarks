import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde (Gereformeerde) Kerk in Lent (gemeente Nijmegen), Pastoor van Laakstraat 30; rijksmonument 523035.
// Rechthoekige zaalkerk met een laat-13e-eeuwse kern; de absis is na de brand van 1585 gesloopt (herstel 1659). In 1886 kwamen
// er een gedeeltelijk ingebouwde westtoren van drie geledingen met een ingesnoerde, achtzijdige leien naaldspits en een nieuwe,
// wit gepleisterde voorgevel. De zaal heeft een pannendak met een wolfseinde (schild) aan de oostkant; het dak is ingeknikt en
// heeft een overstek. De derde geleding van de toren steekt door de nok. Achter de kerk staat een moderne consistorie onder een
// schilddak (geen deel van het monument, wel van hetzelfde BAG-pand 0268100000033503).
// Gebouwstelsel: u langs de nok naar het oosten (29,39 graden in RD: de lange BAG-gevels 29,39-29,40 graden, de nok in AHN en
// 3D BAG evenwijdig), v 90 graden linksom (noordwest); (u, v) = (0, 0) op de zuidwesthoek van het BAG-pand, RD 187972,66 /
// 430236,60. De oorsprong van het model ligt op (u, v) = (8,2, 5,4) in het schip. Hoogtes in NAP; het maaiveld (AHN dtm_05m)
// ligt rondom op NAP +10,9 tot +11,1.
const slug='hervormde-kerk-lent',deg=29.39,rad=deg*Math.PI/180,G0=11.0,B=G0-.3,U0=8.2,V0=5.4;
const C0=[187972.66,430236.60],ax=[Math.cos(rad),Math.sin(rad)],nx=[-ax[1],ax[0]];
const O=[+(C0[0]+U0*ax[0]+V0*nx[0]).toFixed(2),+(C0[1]+U0*ax[1]+V0*nx[1]).toFixed(2)];
const axis=[+ax[0].toFixed(5),+ax[1].toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const roofed=(poly,planes,top=40)=>trim(prism(poly,B,top),planes);
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const S=[0,-1],N=[0,1],W=[-1,0],E=[1,0];
const sq=(cu,cv,h)=>rect(cu-h,cv-h,cu+h,cv+h);
const grow=(poly,d)=>poly.map((p,i)=>{const a=poly[(i+poly.length-1)%poly.length],b=poly[(i+1)%poly.length];
  const n1=unit([p[1]-a[1],a[0]-p[0]]),n2=unit([b[1]-p[1],p[0]-b[0]]),m=unit([n1[0]+n2[0],n1[1]+n2[1]]),c=m[0]*n1[0]+m[1]*n1[1];
  return [p[0]+m[0]*d/c,p[1]+m[1]*d/c]});
// Overstek met een onderkant van 45 graden: wig die alles weghaalt wat buiten de muurlijn (coördinaat k = w, naar buiten
// oplopend in richting dir) onder de lijn z = zs - (e - k) * dir ligt; e is de dakrand en zs de onderkant van de goot daar.
const eaveCut=(axisU,w,e,zs,dir,lo=-6,hi=30)=>{const far=w+dir*6,zw=zs-Math.abs(e-w),zf=zs+Math.abs(far-e)*(dir*(far-e)>0?1:-1);
  const p=[];for(const t of [lo,hi])for(const [k,z] of [[w,B-1],[w,zw],[far,zf],[far,B-1]])p.push(axisU?[k,t,z]:[t,k,z]);return hull(p)};

// Zaal (AHN dsm_05m, mediaan per 0,25 m over u = 1-16; 3D BAG LoD2.2): nok op NAP +23,62 (AHN 23,55-23,65 van u = 1,5 tot 12,6)
// op v = 5,4, recht boven het midden van de toren. Zuidvlak helling 1,0 (AHN 0,96-1,03, 3D BAG 0,99) tot v = 1,0 en daar een
// knik naar 0,6 tot de dakrand op v = 0,25 (NAP +18,77). Noordvlak helling 1,03 (AHN 1,02-1,04, 3D BAG 1,01) tot de knik op
// v = 9,6 (NAP +19,29), dan 0,75 (AHN 0,72-0,8) tot NAP +18,1 en een vlakke mastgoot tot de dakrand op v = 11,65 (AHN 18,15-18,2,
// dakrand 11,6-11,7): het overstek van ongeveer een meter van het register. Oostschild helling 1,27 (AHN 1,25-1,3, 3D BAG 1,21)
// van de nok op u = 12,6 tot de rand op u = 16,6. Muren: west u = 0 (BAG), oost u = 16,4 (BAG 16,35-16,46), noord v = 10,7 (BAG);
// de zuidmuur op v = 0,6: de dakrand ligt in het AHN op v = 0,3-0,45 en het DTM heeft daar al geen maaiveld meer, dus de
// BAG-lijn op v = 0 ligt ongeveer een halve meter te ver naar het zuiden.
const ZR=23.62,VR=5.4,US=0,UE=16.4,VS=.6,VN=10.7;
// De knikken zijn hol (het onderste stuk is vlakker en ligt dus hoger dan het doorgetrokken bovenvlak): elk dakstuk is een eigen
// strook onder zijn eigen vlak, en de stroken worden samengevoegd.
const mainS=[0,1,ZR-VR],kinkS=[0,.6,ZR-VR+1-.6],mainN=[0,-1.03,ZR+1.03*VR],kinkN=[0,-.75,ZR-1.03*(9.6-VR)+.75*9.6],gutterN=[0,0,18.1],hip=[-1.27,0,ZR+1.27*12.6];
const VG=(ZR-1.03*(9.6-VR)-18.1)/.75+9.6;
const naveRoof=(u0,u1,d=0)=>{const up=pl=>pl.map(([a,b,c])=>[a,b,c+d]);return union([roofed(rect(u0,.25,u1,11.65),up([mainS,mainN,hip])),
  roofed(rect(u0,.25,u1,1.0),up([kinkS,hip])),roofed(rect(u0,9.6,u1,VG),up([kinkN,hip])),roofed(rect(u0,VG-.01,u1,11.65),up([gutterN,hip]))])};
// Windveer op de westgevel: een rib van 0,35 m die 0,2 m boven het dak uitsteekt (foto's: gele windveer met de knik onderaan).
const naveRaw=union([naveRoof(US,16.6),naveRoof(US,US+.35,.2)]);
// Onderkant van de overstekken onder 45 graden; de gootrand is 0,3 m (zuid, oost) en 0,25 m (noord) dik.
const nave=naveRaw.subtract(union([eaveCut(false,VS,.25,18.77-.3,-1),eaveCut(false,VN,11.65,18.1-.25,1),eaveCut(true,UE,16.6,ZR-1.27*4-.3,1)]));

// Toren (BAG: u = -2,44 tot 1,66, v = 3,28 tot 7,38; AHN-top rond (-0,4, 5,4)): drie geledingen op een vierkant grondplan,
// elk iets ingesprongen: 4,1 m tot NAP +17,6, 3,7 m tot +22,0 en 3,3 m tot +25,65; een gepleisterde kroonlijst met 0,35 m
// overstek tot NAP +26,4 (AHN 26,2-26,5 rond de spits); daarboven een achtzijdige leien naaldspits, onderaan ingesnoerd, tot
// NAP +31,0 (AHN-pieken 29,8-30,9 boven het midden; de haan en de bol zijn weggelaten). Geledinghoogtes uit de frontale foto's
// (2009, 2010, 2015) geschaald op het AHN: de tweede geleding eindigt onder de nok, de derde steekt erdoorheen.
const TU=-.39,TV=5.35,T1=sq(TU,TV,2.05),T2=sq(TU,TV,1.85),T3=sq(TU,TV,1.65),TC=26.4,TT=31.0;
const octo=(r,z)=>{const R=r/Math.cos(Math.PI/8),p=[];for(let k=0;k<8;k++){const t=Math.PI/8+k*Math.PI/4;p.push([TU+R*Math.cos(t),TV+R*Math.sin(t),z])}return p};
const tower=union([prism(T1,B,17.6),prism(T2,17.5,22.0),prism(T3,21.9,25.65),
  hull([...at(T3,25.65),...at(grow(T3,.35),26.0),...at(grow(T3,.35),TC)]),
  hull([...octo(1.6,TC-.01),...octo(1.2,26.95)]),hull([...octo(1.2,26.94),[TU,TV,TT]])]);

// Consistorie (modern, BAG: u = 16,46 tot 21,51, v = 0,81 tot 9,97): schilddak met de nok in de lengte van v = 2,2 tot 8,6 op
// NAP +17,62 (AHN 17,55-17,65 op u = 19,3), zijvlakken met helling 1,33 en schilden met helling 2,07 (3D BAG 1,39-1,43 en 2,17)
// tot de goot op NAP +14,75 (3D BAG 14,5-15,0); 0,3 m overstek met een onderkant van 45 graden. Het westvlak loopt onder het
// oostschild van de zaal door.
const CW=16.3,CE=21.51,CS=.81,CN=9.97,CZ=14.75;
const conPlanes=[[1.33,0,CZ-1.33*17.2],[-1.33,0,CZ+1.33*CE],[0,2.07,CZ-2.07*CS],[0,-2.07,CZ+2.07*CN]];
const consistory=roofed(rect(CW,CS-.3,CE+.3,CN+.3),conPlanes).subtract(union([
  eaveCut(false,CS,CS-.3,CZ-2.07*.3-.25,-1,CW,CE+1),eaveCut(false,CN,CN+.3,CZ-2.07*.3-.25,1,CW,CE+1),eaveCut(true,CE,CE+.3,CZ-1.33*.3-.25,1,CS-1,CN+1)]));

// Vensters, deuren en nissen als blinde nissen; het profiel (s, z in NAP) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is (niet onder de voet), zodat het plafond onder 45 graden de muur in loopt.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]]};
const round=(w,z0,z1)=>{const r=w/2,p=[[-r,z0],[r,z0]];for(let k=0;k<=6;k++){const t=k*Math.PI/6;p.push([r*Math.cos(t),z1-r+r*Math.sin(t)])}return p};
const square=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const disc=(d,zc)=>{const p=[];for(let k=0;k<8;k++){const t=Math.PI/8+k*Math.PI/4;p.push([d/2*Math.cos(t),zc+d/2*Math.sin(t)])}return p};
const niche=([u,v],n,prof,depth=.35,front=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[front,front],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],Math.max(z+dz,B+.05)]);return hull(p)};
const cuts=[];
// Zijgevels: drie spitsboogvensters van 1,6 m van NAP +13,3 tot +16,9 (het middelste blind; RCE 20138691, foto's 2009-2015),
// noordkant tot +16,6 onder het diepere overstek. Achtergevel: twee spitsboogvensters boven de consistorie.
for(const u of [5.6,9.0,12.3])cuts.push(niche([u,VS],S,pointed(1.6,13.3,16.9)),niche([u,VN],N,pointed(1.6,13.3,16.6)));
for(const v of [3.2,7.6])cuts.push(niche([UE,v],E,pointed(1.4,15.2,18.0)));
// Voorgevel: een spitsboogvenster van 1,4 m aan weerszijden van de toren (NAP +13,3 tot +16,0).
for(const v of [1.9,8.85])cuts.push(niche([US,v],W,pointed(1.4,13.3,16.0)));
// Toren: tussen de hoeklisenen een verdiept veld met een rondboog per geleding aan de voorzijde; in de eerste het rondboogportaal
// (1,5 m, tot NAP +14,4), in de tweede de oculus (1,0 m). Klokkenverdieping: twee rondboognissen van 0,9 m voor, een aan de
// zijkanten, twee rechthoekige aan de achterkant (register).
const TW1=TU-2.05,TW2=TU-1.85,TW3=TU-1.65;
cuts.push(niche([TW1,TV],W,round(2.0,11.9,17.1),.3),niche([TW1,TV],W,round(1.5,G0,14.4),.6));
cuts.push(niche([TW2,TV],W,round(2.1,18.0,21.5),.3),niche([TW2,TV],W,disc(1.0,19.9),.6));
for(const d of [-.65,.65])cuts.push(niche([TW3,TV+d],W,round(.9,23.8,25.4),.3),niche([TU+1.65,TV+d],E,square(.9,24.1,25.3),.3));
cuts.push(niche([TU,TV-1.65],S,round(.9,23.8,25.4),.3),niche([TU,TV+1.65],N,round(.9,23.8,25.4),.3));

const solid=union([nave,tower,consistory]).subtract(union(cuts)).translate([-U0,-V0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,5-1,0 m buiten de muren (modelcoördinaten): langs de zuid- en noordgevel, voor de toren en de voorgevel,
// en rond de consistorie.
const gp=[[-3.2,TV],[-.8,1.6],[-.8,9.2],[2.5,-.3],[7.3,-.3],[12.5,-.3],[2.5,11.5],[7.3,11.5],[12.5,11.5],[19,0],[22.3,5.4],[19,10.8]]
  .map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Hervormde Kerk Lent',origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0268100000033503'],
  description:'Hervormde Kerk aan de Pastoor van Laakstraat in Lent: zaalkerk (kern laat 13e eeuw, hersteld 1659) onder een ingeknikt pannendak met een schild aan de oostkant en een overstek aan de noordkant, spitsboogvensters als nissen, een gedeeltelijk ingebouwde westtoren van 1886 met drie geledingen, verdiepte velden, portaal, oculus en galmgaten, een kroonlijst en een ingesnoerde achtzijdige naaldspits, en achter de kerk de moderne consistorie onder een schilddak; oorsprong in het schip, x-as langs de nok naar het oosten.',
  realWorld:{groundNapM:G0,baseNapM:B,naveRidgeNapM:ZR,naveEavesNapM:{south:18.77,north:18.1,east:+(ZR-1.27*4).toFixed(2)},towerCorniceNapM:TC,spireTopNapM:TT,consistoryRidgeNapM:17.62,consistoryEavesNapM:CZ,naveM:[UE-US,VN-VS],towerM:[4.1,4.1],built:'kern laat 13e eeuw, herstel 1659, toren en voorgevel 1886, consistorie modern'},
  sources:['https://nl.wikipedia.org/wiki/Hervormde_kerk_(Lent)','https://monumentenregister.cultureelerfgoed.nl/monumenten/523035','https://www.wikidata.org/wiki/Q17600189','https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk,_Lent','https://www.openstreetmap.org/way/292450150','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0268100000033503','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
