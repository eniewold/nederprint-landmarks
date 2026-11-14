import {union,hull,prism,rect,circle,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde kerk van de Protestantse Gemeente Terwispel (Opsterland), De Streek 25, midden op het kerkhof. Gebouwd in
// 1864 (gevelsteen boven de westingang: "Anno 1864 ... is de oude kerk te dezer plaatse afgebroken en dit gebouw
// gesticht"; de BAG noemt 1910). Neoclassicistische zaalkerk van bruine baksteen, vier traveeën met lisenen, een
// kroonlijst langs de goot en een driezijdige oostsluiting onder steile schilden. In de westgevel staat een vrijwel
// ingebouwde toren in drie geledingen: een rondboogvenster en de wijzerplaten in de middelste, gekoppelde galmgaten in
// de klokkenverdieping, een kroonlijst en een ingesnoerde achtkante leien spits (opsterland.nl, frieslandwonderland.nl,
// foto's Commons en RCE 20207834).
// Gebouwstelsel: u langs de as naar het oosten (-1,5 graden in RD: de langsgevels van BAG-pand 0086100000354165 lopen
// op -1,64 en -1,31 graden, de nok in de 3D BAG op -1,58), v 90 graden linksom (naar het noorden), (u, v) = (0, 0) op
// RD 198680,0, 559292,76 midden tussen de langsgevels, wat ook de oorsprong van het model is. Alle hoogtes in NAP; het
// maaiveld rond de kerk ligt op NAP +1,43 tot 1,66 (AHN dtm_05m); het model staat op NAP +1,55.
const slug='protestantse-gemeente-terwispel',deg=-1.5,rad=deg*Math.PI/180,O=[198680.0,559292.76],G0=1.55,B=G0-.3;
const axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat vanaf een gootlijn door (u0, v0) met buitennormaal (nu, nv) en goothoogte z0 met helling k naar binnen stijgt.
const eave=(u0,v0,nu,nv,z0,k)=>{const l=Math.hypot(nu,nv),a=-k*nu/l,b=-k*nv/l;return [a,b,z0-a*u0-b*v0]};
// Schip (BAG): langsmuren op v = -5,1 en 5,1 (10,2 m), westgevel op u = -10,03, oostsluiting vanaf u = 10,58 met schuine
// zijden tot de 4,82 m brede oostmuur op u = 14,01. Dak uit de 3D BAG (LoD2.2) en het AHN: nok op NAP +15,05 (3D BAG
// 14,92-15,06, AHN 14,8-15,0), helling 45 graden (AHN: 0,5 m per 0,5 m van de nok tot de goot), dus de goot op de muur
// op NAP +9,95 (3D BAG 9,98-10,10). Over de sluiting drie schilden die van de gootlijn tot het einde van de nok op
// u = 10,25 lopen (AHN: oostschild 53 graden, 14,0 / 12,7 / 11,3 op u = 11 / 12 / 13).
const W=5.1,RIDGE=15.05,EV=RIDGE-W,UW=-10.03,UA=10.58,UE=14.01,VE=2.41,UR=10.25;
const plan=[[UW,-W],[UA,-W],[UE,-VE],[UE,VE],[UA,W],[UW,W]];
const dDiag=(()=>{const d=[UE-UA,W-VE],l=Math.hypot(...d);return (d[0]*W-d[1]*(UR-UA))/l})();
const diagN=(s)=>[W-VE,-s*(UE-UA)];
const planes=[eave(0,-W,0,-1,EV,1),eave(0,W,0,1,EV,1),eave(UA,-W,...diagN(1),EV,(RIDGE-EV)/dDiag),eave(UA,W,...diagN(-1),EV,(RIDGE-EV)/dDiag),eave(UE,0,1,0,EV,(RIDGE-EV)/(UE-UR))];
// Kroonlijst langs de goot van langsgevels en sluiting (foto's: witte bakgoot op een lijst): 0,3 m uitkragend met een
// onderkant van 45 graden vanaf NAP +9,15; het dakvlak loopt eroverheen door. Aan de westgevel geen lijst.
const offsetPlan=(pts,ds)=>{const n=pts.length,lines=pts.map((p,i)=>{const q=pts[(i+1)%n],d=[q[0]-p[0],q[1]-p[1]],l=Math.hypot(...d),o=[d[1]/l,-d[0]/l];
  return [[p[0]+o[0]*ds[i],p[1]+o[1]*ds[i]],d]});
  return lines.map((L,i)=>{const P=lines[(i+n-1)%n],[p,d]=P,[q,e]=L,den=d[0]*e[1]-d[1]*e[0],t=((q[0]-p[0])*e[1]-(q[1]-p[1])*e[0])/den;return [p[0]+d[0]*t,p[1]+d[1]*t]})};
// plan loopt linksom (zuid, oost, noord, west): rechts van elke zijde is buiten. Zijde 5 is de westgevel.
const CO=.3,KR=9.15,cplan=offsetPlan(plan,[CO,CO,CO,CO,CO,0]);
const nave=trim(union([prism(plan,B,RIDGE+1),hull([...plan.map(([u,v])=>[u,v,KR]),...cplan.map(([u,v])=>[u,v,KR+CO])]),prism(cplan,KR+CO,RIDGE+1)]),planes);
// Westgevel: de gevel steekt met een afdekking van 0,6 m breed 0,3 m boven het dak uit (foto van het westen).
const coping=trim(prism(rect(UW,-W,UW+.6,W),B,RIDGE+1),[eave(0,-W,0,-1,EV+.3,1),eave(0,W,0,1,EV+.3,1)]);
// Lisenen (foto's): vier traveeën van 5,15 m, lisenen op u = -4,88, 0,27 en 5,42 aan beide langsgevels, op de hoeken
// van de westgevel en aan het begin en einde van de sluiting; in het model 0,8 m breed en 0,25 m diep tot in de lijst.
const PZ=9.5,PD=.25,PW=.8,pil=[];
for(const s of [-1,1]){const y0=s*W,y1=s*(W+PD),lo=Math.min(y0,y1),hi=Math.max(y0,y1);
  for(const u of [-4.88,.27,5.42])pil.push(prism(rect(u-PW/2,lo,u+PW/2,hi),B,PZ));
  pil.push(prism(rect(UW,lo,UW+PW,hi),B,PZ),prism(rect(UA-PW,lo,UA,hi),B,PZ));
  pil.push(prism(rect(UW-PD,s>0?W-PW:-W-PD,UW+.01,s>0?W+PD:-W+PW),B,PZ));
  pil.push(prism(rect(UE-.01,s>0?VE-PW:-VE,UE+PD,s>0?VE:-VE+PW),B,PZ))}
const pilasters=union(pil);
// Toren (AHN, 3D BAG, foto's): 4,7 m in het vierkant, u = -10,3 tot -5,6 (0,27 m voor de westgevel, zoals de foto's
// laten zien), tot de kroonlijst: een onderkant van 45 graden van NAP +18,25 tot 18,6 en een band van 0,85 m tot
// NAP +19,45 (AHN-dakrand 19,4-19,5, 3D BAG 19,2-19,5), 0,35 m uitkragend. Spits: een ingesnoerde voet die van de
// kroonlijst naar een achtkant van 2,7 m over de vlakken op NAP +21,0 loopt (3D BAG 19,3 aan de rand tot 21,0), daarboven
// een achtzijdige naald tot NAP +32,0 (AHN 31,2 op 0,5 m; kruis en bol staan er niet in).
const T0=-10.3,T1=-5.6,TU=(T0+T1)/2,TH=2.35,TC0=18.25,TC1=18.6,TC2=19.45,TCO=.35,SZ=21.0,SR=1.35/Math.cos(Math.PI/8),APEX=32.0;
const sq=(h,z)=>[[TU-h,-h,z],[TU+h,-h,z],[TU+h,h,z],[TU-h,h,z]];
const oct=(z)=>circle([TU,0],SR,8,Math.PI/8).map(([u,v])=>[u,v,z]);
const tower=union([prism(rect(T0,-TH,T1,TH),B,TC0+.01),hull([...sq(TH,TC0),...sq(TH+TCO,TC1)]),prism(rect(TU-TH-TCO,-TH-TCO,TU+TH+TCO,TH+TCO),TC1,TC2),
  hull([...sq(TH+TCO-.05,TC2-.01),...oct(SZ)]),hull([...oct(SZ-.01),[TU,0,APEX]])]);
// Vensters en deuren als blinde nissen met een spitse top (de rondbogen zouden een overhang geven); c op de muur, n de
// buitennormaal, w de breedte, z0 en z1 in NAP. Ronde nis (wijzerplaat): achtkant in het gevelvlak.
const niche=(c,n,w,z0,z1,depth=.35)=>{const l=Math.hypot(...n),m=[n[0]/l,n[1]/l],t=[-m[1],m[0]],r=w/2,pts=[];
  for(const dd of [-.5,0,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-m[0]*dd,c[1]+t[1]*s-m[1]*dd,z]);return hull(pts)};
const roundNiche=(c,n,d,zc,depth=.25)=>{const t=[-n[1],n[0]],r=d/2,pts=[];for(const dd of [-.5,depth])for(let k=0;k<8;k++){const a=(22.5+45*k)*Math.PI/180;
  pts.push([c[0]+t[0]*r*Math.cos(a)-n[0]*dd,c[1]+t[1]*r*Math.cos(a)-n[1]*dd,zc+r*Math.sin(a)])}return hull(pts)};
const S=[0,-1],N=[0,1],E=[1,0],Wd=[-1,0],cuts=[];
// Langsgevels (foto's van het zuiden, zuidwesten en zuidoosten): rondboogvensters van 1,5 m in de traveeën 2 tot 4, NAP
// +3,2 tot 7,4; de zuidingang in de westelijke travee tot NAP +4,9. De noordgevel heeft volgens de beschrijving ook drie
// rondboogvensters (geen foto): zelfde plaats als aan de zuidkant.
for(const u of [-2.3,2.85,8.0])cuts.push(niche([u,-W],S,1.5,3.2,7.4),niche([u,W],N,1.5,3.2,7.4));
cuts.push(niche([-7.45,-W],S,1.4,G0+.1,4.9,.45));
// Sluiting: in beide schuine zijden een groot rondboogvenster van 1,6 m (NAP +3,3 tot 7,8); de oostmuur is blind.
for(const s of [-1,1])cuts.push(niche([(UA+UE)/2,s*(W+VE)/2],[W-VE,s*(UE-UA)],1.6,3.3,7.8));
// Westgevel: een rondboogvenster van 1,4 m aan weerszijden van de toren (NAP +3,2 tot 7,4).
for(const v of [-3.45,3.45])cuts.push(niche([UW,v],Wd,1.4,3.2,7.4));
// Toren: hoofdingang in een verdiepte rondboogomlijsting tot NAP +4,9, rondboogvenster van 1,2 m in de middelste geleding
// (NAP +9,0 tot 12,9), wijzerplaten van 1,2 m op NAP +14,4 in de west- en zuidgevel, en in elke zijde twee gekoppelde
// galmgaten van 0,7 m (NAP +15,2 tot 17,0).
cuts.push(niche([T0,0],Wd,1.5,G0+.1,4.9,.5),niche([T0,0],Wd,1.2,9.0,12.9,.35));
cuts.push(roundNiche([T0,0],Wd,1.2,14.4),roundNiche([TU,-TH],S,1.2,14.4));
for(const [c,n] of [[[T0,0],Wd],[[T1,0],E],[[TU,-TH],S],[[TU,TH],N]]){const t=[-n[1],n[0]];for(const s of [-.9,.9])cuts.push(niche([c[0]+t[0]*s,c[1]+t[1]*s],n,.7,15.2,17.0,.3))}
const solid=union([nave,coping,pilasters,tower]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,8-0,9 m buiten de gevels: drie langs elke langsmuur (buiten de lisenen), drie voor de westgevel en
// de toren, voor de oostmuur en voor beide schuine zijden van de sluiting.
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Hervormde kerk Terwispel',origin:O,xAxis:axis,groundOffsetMetres:-.45,
  groundSamplePoints:[[-7,-6],[0,-6],[7,-6],[-7,6],[0,6],[7,6],[-10.9,-3.5],[-11.2,0],[-10.9,3.5],[14.9,0],[12.9,-4.4],[12.9,4.4]],
  replacesBuildings:['NL.IMBAG.Pand.0086100000354165'],
  description:'Hervormde kerk van de Protestantse Gemeente Terwispel, De Streek 25: neoclassicistische zaalkerk uit 1864 met vier traveeën, lisenen, kroonlijst, zadeldak van 45 graden en steile schilden over de driezijdige oostsluiting, rondboogvensters als nissen, en een in de westgevel gebouwde toren met rondboogvenster, wijzerplaten, gekoppelde galmgaten, kroonlijst en ingesnoerde achtkante spits; X langs de as naar het oosten, Y naar het noorden, oorsprong op RD 198680,0, 559292,76 midden in het schip op het maaiveld (NAP +1,55).',
  realWorld:{groundNapM:G0,naveRidgeNapM:RIDGE,naveEavesNapM:+EV.toFixed(2),roofPitchDeg:45,towerCorniceNapM:TC2,spireBaseNapM:SZ,spireApexNapM:APEX,towerM:[+(T1-T0).toFixed(2),2*TH],churchM:[+(UE-UW).toFixed(2),2*W],built:1864,bagBouwjaar:1910},
  sources:['https://en.opsterland.nl/24-hervormde-kerk','https://www.frieslandwonderland.nl/bezienswaardigheden/terwispel','https://commons.wikimedia.org/wiki/Category:Kerk,_Terwispel','https://commons.wikimedia.org/wiki/File:Exterieur_-_Terwispel_-_20207834_-_RCE.jpg','https://www.openstreetmap.org/way/289244592','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0086100000354165','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
