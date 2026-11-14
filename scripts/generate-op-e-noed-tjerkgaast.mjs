import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Op 'e Noed, de hervormde kerk van Tjerkgaast (De Fryske Marren), Gaestdyk 37, rijksmonument 13258: een eenvoudige
// zaalkerk met driezijdige oostsluiting, in 1703-1705 herbouwd op de zandhoogte (gaast) waar al een middeleeuwse kerk
// stond; van die kerk rest de westmuur, waarvan de topgevel in 1941 is herbouwd. Pannendak van 53 graden met schilden
// boven de sluiting, op een gootlijst met klossen; boven de westgevel een houten, met zwarte delen beschoten dakruiter
// (taps, met twee spitsboogvormige galmgaten per zijde en een kroonlijst met klossen) onder een leien spits die met een
// vierkante voet overgaat in een achtkante naald. In de westgevel de ingang met een stenen omlijsting, een gebroken
// fronton en de stichtingssteen van 1705 (RCE-register, Reliwiki, foto's Commons/RCE 1980 en 2016-2018).
// Gebouwstelsel: u langs de as naar het oosten (-1,75 graden in RD: de langsgevels van BAG-pand 0051100001219821 lopen op
// -1,73 en -1,94 graden, de vlakfit van beide dakschilden in het AHN wijkt minder dan 0,25 graden af), v 90 graden
// linksom (naar het noorden), (u, v) = (0, 0) op RD 174591,00, 546324,22 midden in het schip, ook de oorsprong van het
// model. Hoogtes in NAP; het maaiveld rond de kerk loopt van NAP +3,45 aan de westkant op tot +3,95 bij de oostsluiting
// (AHN dtm_05m, de gaast); het model staat op NAP +3,5.
const slug='op-e-noed-tjerkgaast',deg=-1.75,rad=deg*Math.PI/180,O=[174591.00,546324.22],G0=3.5,B=G0-.3;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat vanaf een gootlijn door (u0, v0) met buitennormaal (nu, nv) en goothoogte z0 met helling k naar binnen stijgt.
const eave=(u0,v0,nu,nv,z0,k)=>{const l=Math.hypot(nu,nv),a=-k*nu/l,b=-k*nv/l;return [a,b,z0-a*u0-b*v0]};
// Plattegrond (BAG): langsmuren op v = -4,48 en 4,48 (9,0 m), westgevel op u = -8,55, de sluiting begint op u = 9,55 en
// het oostvlak ligt op u = 13,0 tussen v = -2,06 en 2,06 (BAG -2,17 en 1,95; symmetrisch gemaakt).
const W=4.48,UW=-8.55,UA=9.55,UE=13.0,WE=2.06;
const plan=[[UW,-W],[UA,-W],[UE,-WE],[UE,WE],[UA,W],[UW,W]];
// Dak (AHN-vlakfit, 3D BAG LoD2.2): nok op NAP +14,97 boven de as (AHN 14,95-15,00, 3D BAG 14,96), schilden van 52,8 graden
// (AHN 1,33 en 1,305 per meter, 3D BAG 52,4 en 52,9), dus goot op NAP +9,07 op de muurlijn (3D BAG 8,98-9,15). De drie
// schilden boven de sluiting zijn steiler: 1,5 per meter (56 graden; AHN-fit op het oostschild 1,506, 3D BAG 56-58).
const RIDGE=14.97,K=1.317,EV=RIDGE-K*W,KA=1.5;
const edges=plan.map((p,i)=>[p,plan[(i+1)%plan.length]]);
const outward=([p,q])=>{const du=q[0]-p[0],dv=q[1]-p[1],l=Math.hypot(du,dv);return [dv/l,-du/l]};
const roofPlanes=edges.filter(([p,q])=>!(p[0]===UW&&q[0]===UW)).map(e=>{const [nu,nv]=outward(e);return eave(e[0][0],e[0][1],nu,nv,EV,Math.abs(nv)>.999?K:KA)});
const body=trim(prism(plan,B,RIDGE+1),roofPlanes);
// Gootlijst met klossen (foto's): 0,3 m buiten de muren langs de langsgevels en de sluiting, bovenkant op de goothoogte,
// onderkant als kraag van 45 graden van NAP +8,4 aan de muur tot +8,7 aan de voorkant. Aan de westgevel houdt hij op.
const GO=.3,GK=8.4;
const offsetPlan=(pts,d)=>{const n=pts.length,res=[];for(let i=0;i<n;i++){const a=pts[(i+n-1)%n],b=pts[i],c=pts[(i+1)%n];
  const o1=outward([a,b]),o2=outward([b,c]);const d1=(a[0]===UW&&b[0]===UW)?0:d,d2=(b[0]===UW&&c[0]===UW)?0:d;
  // snijpunt van de twee verschoven lijnen
  const p1=[a[0]+o1[0]*d1,a[1]+o1[1]*d1],r1=[b[0]-a[0],b[1]-a[1]],p2=[b[0]+o2[0]*d2,b[1]+o2[1]*d2],r2=[c[0]-b[0],c[1]-b[1]];
  const den=r1[0]*r2[1]-r1[1]*r2[0];if(Math.abs(den)<1e-9){res.push([b[0]+o1[0]*d1,b[1]+o1[1]*d1]);continue}
  const t=((p2[0]-p1[0])*r2[1]-(p2[1]-p1[1])*r2[0])/den;res.push([p1[0]+r1[0]*t,p1[1]+r1[1]*t])}return res};
let cornice=prism(offsetPlan(plan,GO),GK,EV);
for(const e of edges){if(e[0][0]===UW&&e[1][0]===UW)continue;const [nu,nv]=outward(e),d0=nu*e[0][0]+nv*e[0][1];
  // houd z - (n.p - d0) >= GK over: onder 45 graden naar buiten oplopend
  const L=Math.sqrt(2);cornice=cornice.trimByPlane([-nu/L,-nv/L,1/L],(GK-d0)/L)}
// Dakruiter (AHN, 3D BAG, foto's): het midden op u = -6,9, v = 0,05 (top van de spits in het DSM op u = -7,0, v = 0..0,5;
// het platte dak van de 3D BAG op NAP +17,85 tussen u = -8,55 en -5,0); de westkant staat in het vlak van de westgevel.
// Taps beschoten romp van 3,3 m breed onder in de dakschilden (NAP +12,5) tot 2,8 m onder de kroonlijst op NAP +17,55
// (foto's: 0,82-0,87 versmalling); kroonlijst van 3,4 m met een kraag van 45 graden, bovenkant NAP +18,05.
const TU=-6.9,TV=.05,TZ0=12.5,TZ1=17.55,TC=18.05;
const sq=(h,z)=>[[TU-h,TV-h,z],[TU+h,TV-h,z],[TU+h,TV+h,z],[TU-h,TV+h,z]];
const shaft=hull([...sq(1.65,TZ0),...sq(1.4,TZ1)]);
const crown=hull([...sq(1.4,TZ1-.01),...sq(1.7,TZ1+.3),...sq(1.7,TC)]);
// Spits (foto's, AHN): leien, met een vierkante voet van 3,1 m op de kroonlijst die op NAP +19,1 overgaat in een achtkant
// (apothema 1,05 m), naald tot NAP +23,4 (DSM rond de top 21,6-23,9 met de makelaar; de piek van 0,5 m-pixels geeft
// 23,2-23,6 voor de leien top zonder de bol en de windwijzer).
const OCT=[];for(let i=0;i<8;i++){const a=(i+.5)*Math.PI/4,r=1.05/Math.cos(Math.PI/8);OCT.push([TU+r*Math.cos(a),TV+r*Math.sin(a),19.1])}
const spire=hull([...sq(1.55,TC-.01),...OCT,[TU,TV,23.4]]);
// Ingang in de westgevel (foto's 2016-2018, RCE 1980): stenen omlijsting van 2,4 m breed en 0,25 m voor de gevel tot 3,3 m
// boven het maaiveld, daarop het hoofdgestel met een kraag van 45 graden tot 2,8 m breed en het gebroken fronton, als
// driehoek tot 4,4 m boven het maaiveld; de deur van 1,1 m met rondboog als spitse nis tot 2,7 m.
const PU=UW-.25;
const portal=union([prism(rect(PU,-1.2,UW+.05,1.2),B,G0+3.3),hull([[PU,-1.2,G0+3.29],[PU,1.2,G0+3.29],[UW+.05,-1.2,G0+3.29],[UW+.05,1.2,G0+3.29],
  [PU-.15,-1.4,G0+3.45],[PU-.15,1.4,G0+3.45],[UW+.05,-1.4,G0+3.45],[UW+.05,1.4,G0+3.45],[PU-.15,-1.4,G0+3.75],[PU-.15,1.4,G0+3.75],[UW+.05,-1.4,G0+3.75],[UW+.05,1.4,G0+3.75],
  [PU-.05,0,G0+4.4],[UW+.05,0,G0+4.4]])]);
// Vensters en deuren als blinde nissen met een spitse top van 45 graden (de rondbogen zouden een overhang geven).
// niche: breedte langs de gevel, diepte naar binnen vanaf 0,1 m buiten de gevel; n is de buitennormaal.
const niche=(x,y,w,z0,z1,n,depth=.4)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);
  const l=Math.hypot(n[0],n[1]);return hull(p).rotate([0,0,Math.atan2(n[0],-n[1])*180/Math.PI]).translate([x+n[0]/l*.1,y+n[1]/l*.1,0])};
const N=[0,1],S=[0,-1],Wd=[-1,0],cuts=[];
// Zuidgevel (foto's 2016 en RCE 1980): twee hoge rondboogvensters van 1,1 m op u = -3,5 en 2,6 (NAP +5,6 tot 8,3) en de
// latere deur op u = 5,1 (1,0 m, 2,1 m hoog). Noordgevel (RCE 1980, perspectief teruggerekend met de klossen): een breed
// venster van 1,3 m op u = -2,0 en een venster van 1,1 m op u = 4,0.
for(const u of [-3.5,2.6])cuts.push(niche(u,-W,1.1,5.6,8.3,S));
cuts.push(niche(5.1,-W,1.0,G0+.05,G0+2.1,S,.35));
cuts.push(niche(-2.0,W,1.3,5.4,8.3,N),niche(4.0,W,1.1,5.6,8.3,N));
// Sluiting: in het zuidoostvlak het grote rondboogvenster van 1,3 m, in het oostvlak een even grote blinde nis (foto's);
// in het noordoostvlak (niet gefotografeerd) symmetrisch een venster aangenomen.
const mid=(e)=>[(e[0][0]+e[1][0])/2,(e[0][1]+e[1][1])/2];
for(const e of edges.slice(1,4)){const [mu,mv]=mid(e);cuts.push(niche(mu,mv,1.3,5.5,8.3,outward(e)))}
// Deur in de omlijsting en de galmgaten van de dakruiter (twee per zijde, 0,5 m breed, spits, NAP +15,9 tot 17,1).
cuts.push(niche(PU,0,1.1,G0+.05,G0+2.7,Wd,.6));
for(const [n,f] of [[[1,0],[1,0]],[[-1,0],[-1,0]],[[0,1],[0,1]],[[0,-1],[0,-1]]])for(const s of [-.55,.55]){
  const hw=1.52;cuts.push(niche(TU+f[0]*hw+(n[1]!==0?s:0),TV+f[1]*hw+(n[0]!==0?s:0),.5,15.9,17.1,n,.45))}
const solid=union([body,cornice,shaft,crown,spire,portal]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7 m buiten de gevels (buiten de gootlijst): langs beide langsgevels, voor de westgevel naast de
// ingang en rond de sluiting. Het AHN-maaiveld op deze punten: NAP +3,46 tot 3,94.
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:"Op 'e Noed Tjerkgaast",origin:O,xAxis:axis,groundOffsetMetres:-.3,
  groundSamplePoints:[[-7,-5.2],[-2,-5.2],[3,-5.2],[8,-5.2],[-7,5.2],[-2,5.2],[3,5.2],[8,5.2],[-9.3,-2.5],[-9.3,2.5],[13.7,0],[12,-3.6],[12,3.6]],
  replacesBuildings:['NL.IMBAG.Pand.0051100001219821'],
  description:"Op 'e Noed, hervormde kerk van Tjerkgaast (1703-1705, rijksmonument 13258): zaalkerk met driezijdige oostsluiting onder een pannendak van 53 graden met schilden, gootlijst als kraag, houten dakruiter met galmgaten en kroonlijst onder een leien spits met vierkante voet en achtkante naald, ingang met omlijsting en fronton in de westgevel, vensters en deur als nissen; X langs de as naar het oosten, Y naar het noorden, oorsprong op RD 174591,00, 546324,22 in het schip op het maaiveld (NAP +3,5).",
  realWorld:{groundNapM:G0,naveRidgeNapM:RIDGE,naveEavesNapM:+EV.toFixed(2),roofPitchDeg:52.8,apseHipPitchDeg:56.3,turretCorniceNapM:TC,spireTopNapM:23.4,churchM:[+(UE-UW).toFixed(2),2*W],built:1705,bagBouwjaar:1703,rijksmonument:13258},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/13258','https://reliwiki.nl/index.php/Tjerkgaast,_Gaestdyk_37_-_Protestantse_Kerk','https://commons.wikimedia.org/w/index.php?search=Tjerkgaast+kerk','https://www.openstreetmap.org/way/286945923','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0051100001219821','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
