import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Got Tjark (Grote Kerk) Schiermonnikoog: rechtgesloten zaalkerk uit 1866 met een geveltoren met naaldspits boven de westgevel.
// Gebouwstelsel: +X (u) langs de nok naar het oosten, +Y (v) naar het noorden, Z boven het maaiveld (NAP +5,05 m).
// Contour uit de BAG, nok, goot en toren uit het AHN-DSM en de 3D BAG (LoD2.2), gevelindeling uit foto's.
const slug='got-tjark-schiermonnikoog',B=-.3,O=[206334.737,610600.2235],axis=[.97856,.20604];
const roofed=(poly,planes,z0=B,z=30)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const L=10.52,W=5.56,RIDGE=10.77,T=.572,EAVE=RIDGE-T*W; // gevels, nok NAP +15,82, helling 29,8°
const gable=(c)=>[[0,T,c],[0,-T,c]];
const parts=[];
// Schip onder een zadeldak; de goten steken 0,35 m uit op een kraag van 45°.
parts.push(roofed(rect(-L,-W,L,W),gable(RIDGE)));
for(const s of [1,-1])parts.push(hull([-L,L].flatMap(u=>[[u,s*(W-.1),EAVE-.6],[u,s*W,EAVE-.6],[u,s*(W+.35),EAVE-.25],[u,s*(W+.35),EAVE],[u,s*(W-.1),EAVE]])));
// Oostgevel: opstaande topgevel 0,35 m boven het dak met een pinakel op de top.
parts.push(roofed(rect(L-.6,-W,L,W),gable(RIDGE+.35)));
parts.push(prism(rect(L-.92,-.46,L,.46),9,11.3),hull([[L-.92,-.46,11.3],[L,-.46,11.3],[L,.46,11.3],[L-.92,.46,11.3],[L-.46,0,11.75]]));
// Lage aanbouw met lessenaarsdak tegen de oostgevel (BAG 1,92 × 3,8 m, NAP +7,3 naar +6,85).
parts.push(roofed(rect(L-.2,-1.9,12.446,1.9),[[-.233,0,2.25+.233*L]]));
// Westgevel: verhoogd middendeel van 5,2 m met fronton (top NAP +17,0) en een kroonlijst op een kraag van 45°.
parts.push(roofed(rect(-L,-2.6,-L+.6,2.6),gable(11.95)));
parts.push(hull([[-L,-2.6,10.2],[-L,2.6,10.2],[-L+.6,-2.6,10.2],[-L+.6,2.6,10.2],[-L-.25,-2.85,10.45],[-L-.25,2.85,10.45],[-L+.6,-2.85,10.45],[-L+.6,2.85,10.45],[-L-.25,-2.85,10.6],[-L-.25,2.85,10.6],[-L+.6,-2.85,10.6],[-L+.6,2.85,10.6]]));
// Geveltoren (2,7 × 2,8 m) achter het fronton, kroonlijst NAP +21,0, achtzijdige naaldspits tot NAP +26,5.
const tu0=-10.3,tu1=-7.6,tv=1.4,tc=(tu0+tu1)/2,TOP=15.75;
parts.push(prism(rect(tu0,-tv,tu1,tv),8,TOP-.15));
parts.push(hull([[tu0,-tv,TOP-.3],[tu1,-tv,TOP-.3],[tu1,tv,TOP-.3],[tu0,tv,TOP-.3],[tu0-.15,-tv-.15,TOP-.15],[tu1+.15,-tv-.15,TOP-.15],[tu1+.15,tv+.15,TOP-.15],[tu0-.15,tv+.15,TOP-.15],[tu0-.15,-tv-.15,TOP+.05],[tu1+.15,-tv-.15,TOP+.05],[tu1+.15,tv+.15,TOP+.05],[tu0-.15,tv+.15,TOP+.05]]));
const oct=(r,z)=>Array.from({length:8},(_,k)=>[tc+r*Math.cos(Math.PI/8+k*Math.PI/4),r*Math.sin(Math.PI/8+k*Math.PI/4),z]);
parts.push(hull([[tu0,-tv,TOP],[tu1,-tv,TOP],[tu1,tv,TOP],[tu0,tv,TOP],...oct(1.15,16.6)]));
parts.push(hull([...oct(1.15,16.55),[tc,0,21.45]]));
let solid=union(parts);
// Blinde nissen van 0,35 m met een spitse top van 45° voor rondboogvensters, deuren, oculi en galmgaten.
const niche=(x,y,w,z0,z1,angle=0,depth=.45)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);return hull(p).rotate([0,0,angle]).translate([x,y,0])};
const oculus=(x,y,r,zc,angle=0,depth=.45)=>{const p=[];for(let k=0;k<=12;k++){const t=Math.PI+k*Math.PI/12*1.25;for(const d of [0,depth])p.push([r*Math.cos(t),d,zc+r*Math.sin(t)])}for(let k=0;k<=3;k++){const t=Math.PI*.75+k*Math.PI/12;for(const d of [0,depth])p.push([r*Math.cos(t),d,zc+r*Math.sin(t)])}for(const d of [0,depth])p.push([0,d,zc+r*Math.SQRT2]);return hull(p).rotate([0,0,angle]).translate([x,y,0])};
const face={S:[0,-W-.1],N:[180,W+.1],Wf:[-90,-L-.1],E:[90,L+.1]};
const onLong=(side,u,w,z0,z1)=>{const [a,v]=face[side];return niche(u,v,w,z0,z1,a)};
const onEnd=(side,v,w,z0,z1)=>{const [a,u]=face[side];return niche(u,v,w,z0,z1,a)};
const cuts=[];
// Langsgevels: drie rondboogvensters tussen een blinde oost- en westtravee, de deur onder het oostelijke venster.
for(const s of ['S','N']){for(const u of [4.8,.55,-3.7])cuts.push(onLong(s,u,1.3,2.15,5.9));cuts.push(onLong(s,4.8,1.05,0,1.95))}
// Oostgevel: twee hoge rondboogvensters en een oculus; deur in de aanbouw.
for(const v of [-2.8,2.8])cuts.push(onEnd('E',v,1.45,2.0,6.0));
cuts.push(oculus(L+.1,0,.65,7.55,90));
cuts.push(niche(12.546,0,1.0,0,1.55,90));
// Westgevel: deur, groot middenvenster, zijvensters boven en onder, wijzerplaat in het verhoogde middendeel.
cuts.push(onEnd('Wf',0,1.4,0,2.6),onEnd('Wf',0,1.6,3.3,6.6));
for(const v of [-4.0,4.0])cuts.push(onEnd('Wf',v,1.15,3.7,6.2),onEnd('Wf',v,1.15,.7,2.6));
cuts.push(oculus(-L-.1,0,.65,9.15,-90));
// Toren: galmgat in elke zijde, wijzerplaten in de noord- en zuidzijde.
cuts.push(niche(tu0-.1,0,1.0,13.4,15.1,-90,.4),niche(tu1+.1,0,1.0,13.4,15.1,90,.4));
for(const [a,v] of [[0,-tv-.1],[180,tv+.1]])cuts.push(niche(tc,v,1.0,13.4,15.1,a,.4),oculus(tc,v,.45,12.35,a,.4));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
const gs=[[-8,-6.4],[0,-6.4],[8,-6.4],[-8,6.4],[0,6.4],[8,6.4],[-11.3,-3.5],[-11.3,3.5],[11.3,-3.8],[11.3,3.8],[13.2,0]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Got Tjark Schiermonnikoog',origin:O,xAxis:axis,groundOffsetMetres:-.55,groundSamplePoints:gs,replacesBuildings:['NL.IMBAG.Pand.0088100000138242'],description:'Rechtgesloten zaalkerk (1866) onder een zadeldak met geveltoren en achtzijdige naaldspits boven het verhoogde fronton van de westgevel, opstaande oostgevel met pinakel en lage aanbouw; gevels met rondboogvensters, oculi en deuren als nissen. Oorsprong midden van het schip op maaiveld, lokale +X naar het oosten langs de nok.',realWorld:{groundNapM:5.05,eaveNapM:12.64,ridgeNapM:15.82,roofPitchDeg:29.8,pedimentTopNapM:17.0,towerCorniceNapM:21.0,spireTopNapM:26.5,naveM:[21.04,11.12]},sources:['https://nl.wikipedia.org/wiki/Grote_Kerk_(Schiermonnikoog)','https://reliwiki.nl/index.php/Schiermonnikoog,_Ds._H.W._Hundlingiuspad_8_-_Got_Tjark_(%3D_Grote_Kerk)','https://commons.wikimedia.org/wiki/Category:Grote_Kerk,_Schiermonnikoog','https://www.openstreetmap.org/way/270501253','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0088100000138242','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
