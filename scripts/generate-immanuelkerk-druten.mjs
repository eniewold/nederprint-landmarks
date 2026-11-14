import {union,hull,prism,rect,writeLandmark,scale,CrossSection} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Immanuëlkerk Druten (Kattenburg 59), Nederlandse Hervormde kerk, eerste steen 2 juli 1859, in gebruik 1860, architect
// D.A. Verbrugh; gemeentelijk monument, nu PKN. Neogotische zaalkerk met een driezijdige sluiting aan de westkant, een
// zadeldak met schilden over de sluiting, een open dakruiter met achtzijdige spits op de nok achter de voorgevel, een
// voorgevel met witte hoekpilasters die als pinakels boven de goot uitsteken, een witte accoladeomlijsting om de deur,
// twee spitsboogvensters en een oculus, en zijmuren met lisenen en spitsboogvensters (Reliwiki-foto's 1990-2010, PDOK-
// luchtfoto, AHN, 3D BAG, BAG). Eén BAG-pand (0225100000000734); het lagere pand ten noorden (0225100000000457, pastorie
// en zaal met een smalle tussenlid) is een eigen pand en blijft PDOK.
// Gebouwstelsel: u langs de nok naar de voorgevel (-9,0 graden in RD, oostzuidoost; BAG-zijmuren -9,00 en -9,01 graden,
// nok in de 3D BAG -9,4), v 90 graden linksom (noordnoordoost); (u, v) = (0, 0) midden tussen de zijmuren, RD 170047,0 /
// 433807,57, ook de oorsprong van het model. Hoogtes in NAP; het maaiveld rond de kerk ligt op NAP +8,4 tot 8,6 (AHN
// dtm_05m, 3D BAG 8,40); het model staat op NAP +8,5.
const slug='immanuelkerk-druten',deg=-9.0,rad=deg*Math.PI/180,G0=8.5,B=G0-.3;
const O=[170047.0,433807.57],axis=[+Math.cos(rad).toFixed(5),+Math.sin(rad).toFixed(5)];
// Dakvlak z = a u + b v + c; het prisma wordt boven elk vlak afgesneden.
const trim=(s,planes)=>{for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const unit=([a,b])=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const at=(poly,z)=>poly.map(([u,v])=>[u,v,z]);
const ring=(c,r,n,z,ph=Math.PI/n)=>Array.from({length:n},(_,k)=>[c[0]+r*Math.cos(ph+2*Math.PI*k/n),c[1]+r*Math.sin(ph+2*Math.PI*k/n),z]);

// Plattegrond (BAG): voorgevel op u = 8,68, zijmuren op v = ±5,845 (11,69 m), de sluiting van u = -7,63 tot de westmuur op
// u = -11,34 (4,86 m breed, schuine zijden van 5,04 m).
const FU=8.68,W=5.845,AU=-7.63,WU=-11.34,WV=2.43;
const plan=[[WU,-WV],[AU,-W],[FU,-W],[FU,W],[AU,W],[WU,WV]];
// Zadeldak: nok op NAP +21,95 (AHN 21,8-21,9 over de hele lengte, 3D BAG 21,96), helling 0,67 (33,8 graden; AHN 0,66-0,70,
// 3D BAG 33,3-33,5), goten op NAP +18,03 aan de zijmuren (3D BAG 17,74-18,14). Over de sluiting drie schilden die op het
// nokeinde op u = -7,35 samenkomen: het westschild 0,98 (44 graden; AHN 21,4/20,4/19,4/18,5 op u = -8/-9/-10/-11), de
// schuine schilden volgen uit dezelfde goot en hetzelfde nokeinde (41 graden; 3D BAG 38-42).
const RZ=21.95,K=.67,EAVE=+(RZ-K*W).toFixed(2),RU=-7.35;
const hipPlane=(p0,p1)=>{const d=unit([p1[0]-p0[0],p1[1]-p0[1]]);let n=[-d[1],d[0]];
  if(n[0]*(RU-p0[0])+n[1]*(0-p0[1])<0)n=[-n[0],-n[1]];const dist=n[0]*(RU-p0[0])+n[1]*(-p0[1]),s=(RZ-EAVE)/dist;
  return [s*n[0],s*n[1],EAVE-s*(n[0]*p0[0]+n[1]*p0[1])]};
const planes=[[0,-K,RZ],[0,K,RZ],hipPlane([WU,-WV],[WU,WV]),hipPlane([AU,-W],[WU,-WV]),hipPlane([AU,W],[WU,WV])];
// Gootlijst met klossen (foto's): langs de zijmuren en rond de sluiting een kraag die onder 50 graden 0,35 m uitkraagt; de
// dakvlakken lopen over de kraag door. Aan de voorgevel geen overstek.
const grown=new CrossSection([plan]).offset(.35,'Miter').toPolygons()[0].map(([u,v])=>[Math.min(u,FU),v]);
const hall=trim(union([prism(plan,B,RZ+1),hull([...at(plan,EAVE-.75),...at(grown,EAVE-.45),...at(grown,RZ+1)])]),planes);

// Hoekpilasters van de voorgevel (BAG 0,95 bij 0,95 m, 0,67 m voor de gevel): wit, tot 0,9 m boven de goot en dan een
// vierzijdige kap van 1,2 m (foto's vanuit het oosten en zuidoosten; de kruisbloem erop is te dun).
const PC=18.9,PT=20.1,pil=(v0,v1)=>{const r=rect(8.4,v0,9.35,v1),c=[(8.4+9.35)/2,(v0+v1)/2,PT];return union([prism(r,B,PC),hull([...at(r,PC-.01),c])])};
const pilasters=union([pil(-6.375,-5.425),pil(5.425,6.375)]);
// Lisenen op de zijmuren: vijf gelijke traveeën van 3,26 m tussen voorgevel en sluiting (foto's van de zuidkant), 0,7 m breed
// en 0,3 m diep tot onder de gootlijst, met een schuine kap; de noordkant gespiegeld aangenomen. Op de hoeken van de
// sluiting brede hoeklisenen (foto's vanuit het westen en zuidwesten).
const BAY=(FU-AU)/5,LU=[1,2,3,4].map(k=>+(FU-k*BAY).toFixed(2));
const lisene=(p,n,w=.7,o=.3)=>{const a=unit(n),t=[-a[1],a[0]],q=[];
  for(const s of [-w/2,w/2])for(const [e,z] of [[-.3,B],[o,B],[o,EAVE-1.1],[-.3,EAVE-.6]])q.push([p[0]+s*t[0]+e*a[0],p[1]+s*t[1]+e*a[1],z]);return hull(q)};
const outward=(p0,p1)=>{const d=unit([p1[0]-p0[0],p1[1]-p0[1]]),n=[-d[1],d[0]],m=[(p0[0]+p1[0])/2,(p0[1]+p1[1])/2];return n[0]*m[0]+n[1]*m[1]<0?[-n[0],-n[1]]:n};
const NSW=outward([AU,-W],[WU,-WV]),NNW=outward([AU,W],[WU,WV]);
const corners=[[[AU,-W],[[0,-1],NSW]],[[AU,W],[[0,1],NNW]],[[WU,-WV],[[-1,0],NSW]],[[WU,WV],[[-1,0],NNW]]];
const lisenen=union([...LU.flatMap(u=>[lisene([u,-W],[0,-1]),lisene([u,W],[0,1])]),
  ...corners.flatMap(([p,ns])=>ns.map(n=>{const a=unit(n),t=[-a[1],a[0]],s=Math.sign(t[0]*(0-p[0])+t[1]*(0-p[1]))||1;
    return lisene([p[0]+t[0]*s*.25,p[1]+t[1]*s*.25],n,.9,.3)}))]);

// Dakruiter op de nok, midden op u = 7,4 (AHN-piek NAP +28,3 op u = 7,37): gemetselde voet van 1,9 m in het vierkant tot NAP
// +23,3 (AHN 23,3-23,5 op de randen) met een leien kap, een achtzijdige lantaarn van 1,5 m met een uitkragende lijst, en
// een achtzijdige leien spits met iets uitgezwenkte voet tot NAP +28,7 (AHN 28,3 op 0,5 m; de dunne top valt tussen de
// rastercellen). De lantaarn is open op de foto's maar de stijlen zijn te dun; hier dicht.
const DC=[7.4,0],DH=.95,DB=23.3,LZ0=23.6,LZ1=24.85,SZ0=25.2,STOP=28.7;
const dq=(h,z)=>at(rect(DC[0]-h,DC[1]-h,DC[0]+h,DC[1]+h),z);
const ridgeTurret=union([prism(rect(DC[0]-DH,-DH,DC[0]+DH,DH),20.5,DB),hull([...dq(DH,DB-.01),...dq(.75,LZ0)]),
  hull([...ring(DC,.75,8,LZ0-.05),...ring(DC,.75,8,LZ1)]),hull([...ring(DC,.72,8,LZ1-.01),...ring(DC,1.0,8,LZ1+.28),...ring(DC,1.0,8,SZ0)]),
  hull([...ring(DC,1.0,8,SZ0-.01),...ring(DC,.8,8,SZ0+.45)]),hull([...ring(DC,.8,8,SZ0+.44),[DC[0],DC[1],STOP]])]);

// Vensters, deuren en de oculus als blinde nissen; het profiel (s, z) op het gevelvlak wordt aan de achterkant evenveel
// verlaagd als de nis diep is, zodat het plafond onder 45 graden de muur in loopt en zonder steun print.
const pointed=(w,z0,z1)=>{const r=w/2;return [[-r,z0],[r,z0],[r,z1-1.1*r],[0,z1],[-r,z1-1.1*r]]};
const box=(w,z0,z1)=>[[-w/2,z0],[w/2,z0],[w/2,z1],[-w/2,z1]];
const disc=(d,zc)=>Array.from({length:16},(_,k)=>[d/2*Math.cos(2*Math.PI*k/16),zc+d/2*Math.sin(2*Math.PI*k/16)]);
const niche=([u,v],n,prof,depth=.35,out=.1)=>{const a=unit(n),t=[-a[1],a[0]],p=[];
  for(const [s,z] of prof)for(const [e,dz] of [[out,out],[-depth,-depth]])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z+dz]);return hull(p)};
// Voorgevel (u = 8,68; frontale foto): witte accoladeomlijsting van 3,2 m breed tot 7,3 m hoog, 0,25 m voor de gevel, met de
// deur en het spitse bovenlicht als nis van 1,9 m tot 6,0 m; spitsboogvensters van 1,3 m op v = ±3,4 (2,85 tot 6,5 m) en een
// oculus van 1,3 m op 10,7 m.
const relief=([u,v],n,prof,d)=>{const a=unit(n),t=[-a[1],a[0]],p=[];for(const [s,z] of prof)for(const e of [-.2,d])p.push([u+s*t[0]+e*a[0],v+s*t[1]+e*a[1],z]);return hull(p)};
const E=[1,0];
const portal=relief([FU,0],E,[[-1.6,B],[1.6,B],[1.6,G0+5.1],[0,G0+7.3],[-1.6,G0+5.1]],.25);
const cuts=[niche([FU+.25,0],E,pointed(1.9,G0-1,G0+6.0),.55,.1)];
for(const v of [-3.4,3.4])cuts.push(niche([FU,v],E,pointed(1.3,G0+2.85,G0+6.5)));
cuts.push(niche([FU,0],E,disc(1.3,G0+10.7),.3));
// Zijmuren: een spitsboogvenster van 1,3 m (3,0 tot 7,0 m) midden in de vier westelijke traveeën, in de voorste travee aan
// de zuidkant een klein rechthoekig venster (foto vanuit het zuidoosten); noordkant gespiegeld, zonder het kleine venster.
for(let k=1;k<5;k++){const u=FU-(k+.5)*BAY;cuts.push(niche([u,-W],[0,-1],pointed(1.3,G0+3.0,G0+7.0)),niche([u,W],[0,1],pointed(1.3,G0+3.0,G0+7.0)))}
cuts.push(niche([FU-.5*BAY,-W],[0,-1],box(.9,G0+1.0,G0+2.3),.3));
// Sluiting: een spitsboogvenster midden in elke schuine zijde, de westmuur blind (foto's vanuit het westen).
for(const [p0,p1,n] of [[[AU,-W],[WU,-WV],NSW],[[AU,W],[WU,WV],NNW]])cuts.push(niche([(p0[0]+p1[0])/2,(p0[1]+p1[1])/2],n,pointed(1.3,G0+3.0,G0+7.0)));

const solid=union([hall,pilasters,lisenen,portal,ridgeTurret]).subtract(union(cuts)).translate([0,0,-G0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,9 m buiten de gevels (modelcoördinaten = gebouwstelsel): voor de voorgevel, langs beide zijmuren,
// voor de schuine zijden en de westmuur van de sluiting.
const gp=[[10.1,-3],[10.1,0],[10.1,3],[5,-6.6],[0,-6.6],[-5,-6.6],[5.5,6.6],[0,6.6],[-5,6.6],[-10.1,-4.8],[-10.1,4.8],[-12.1,0]];
await writeLandmark({slug,base:B-G0,nodes:[['building:kerk',solid]],catalog:{name:'Immanuëlkerk Druten',origin:O,xAxis:axis,groundOffsetMetres:-.5,
  groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0225100000000734'],
  description:'Immanuëlkerk in Druten (1859-1860, D.A. Verbrugh): neogotische zaalkerk met driezijdige westsluiting onder een zadeldak met schilden, open dakruiter met achtzijdige spits op de nok achter de voorgevel, voorgevel met hoekpilasters als pinakels, accoladeomlijsting om de deur, spitsboogvensters en oculus, zijmuren met lisenen en spitsboogvensters; X langs de nok naar de voorgevel (oostzuidoost), Y naar het noordnoordoosten, oorsprong midden tussen de zijmuren op het maaiveld (NAP +8,5).',
  realWorld:{groundNapM:G0,ridgeNapM:RZ,eavesNapM:EAVE,roofPitchDeg:33.8,apseHipPitchDeg:44.4,turretBaseTopNapM:DB,lanternNapM:[LZ0,LZ1],spireTopNapM:STOP,pilasterCapNapM:PT,naveM:[+(FU-WU).toFixed(2),2*W],built:'1859-1860',architect:'D.A. Verbrugh'},
  sources:['https://reliwiki.nl/index.php/Druten,_Kattenburg_59_-_Immanu%C3%ABlkerk','https://www.openstreetmap.org/way/293921473','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0225100000000734','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
