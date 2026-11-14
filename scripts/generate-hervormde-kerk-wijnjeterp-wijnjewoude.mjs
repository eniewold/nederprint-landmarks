import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde Kerk Wijnjeterp, Wijnjewoude (Weinterp, Sint-Nicolaastsjerke): zaalkerk uit 1778 (BAG noemt 1878, dat is het
// bouwjaar van de pastorie), gebouwd in opdracht van Daniël de Block-Lycklama à Nijeholt, gerestaureerd in 1984. Bakstenen
// schip met driezijdige oostsluiting onder één zadeldak met schilden, lisenen tussen de rondboogvensters, een witte bakgoot,
// een westelijke topgevel met hoekpijlers en een opstaande gevelrand, en daarop een houten geveltoren met kroonlijst, een
// vierkante leien voet en een achtkante naaldspits. De klokkenstoel op het kerkhof is een los bouwwerk. Eén BAG-pand.
// Stelsel: u oostnoordoost langs de nok (RD 28,30° vanaf oost, uit beide langsgevels in de BAG), v noordnoordwest,
// u = 0 / v = 0 op RD 207983,415 / 562013,425 (midden van de westgevel); z boven maaiveld NAP +7,0 (AHN-DTM 6,8..7,1 langs
// de muren; de kerk staat op een flauwe verhoging, het kerkhof eromheen ligt op 6,4..6,7).
const slug='hervormde-kerk-wijnjeterp-wijnjewoude',B=-.3,NAP=7.0,O=[207983.415,562013.425],axis=[.880441,.474155];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-NAP;

// Schip (BAG): langsgevels op v ±4,879, westgevel op u 0, langsgevels tot u 20,33, schuine zijden van de sluiting naar
// (23,23, ±1,8), oostgevel op u 23,23. Dak: nok NAP +18,9 (AHN-DSM 18,82..18,96 over de hele lengte, 3D BAG 18,93), helling
// 1,24 per m (51°; vlakfit op het AHN 1,25 noord en 1,36 zuid met overstek, 3D BAG 1,20), goot op de muur NAP +12,85
// (3D BAG 12,94..13,2). De nok eindigt op u 20,0 (3D BAG 20,07..20,2); de drie schilden van de sluiting lopen van hun eigen
// gootlijn naar dat nokeinde (oostschild 1,87 per m, 3D BAG 1,866; AHN-DSM 17,9 op u 21, 14,2 op u 23).
const S=1.24,R=nap(18.9),W=4.879,UN=20.33,UE=23.23,VE=1.8,UR=20.0,E=R-S*W;
const foot=[[0,-W],[UN,-W],[UE,-VE],[UE,VE],[UN,W],[0,W]];
// Vlak door een gootlijn (p, q) op hoogte E dat door het nokeinde (UR, 0, R) gaat.
const hipPlane=([pu,pv],[qu,qv])=>{const du=qu-pu,dv=qv-pv,l=Math.hypot(du,dv),mu=dv/l,mv=-du/l,k=(R-E)/-(mu*(UR-pu)+mv*(0-pv));return [-k*mu,-k*mv,E+k*(mu*pu+mv*pv)]};
const nave=roofed(foot,[[0,S,R],[0,-S,R],hipPlane(foot[1],foot[2]),hipPlane(foot[2],foot[3]),hipPlane(foot[3],foot[4])]);
// Witte bakgoot met overstek rondom, behalve aan de westgevel (topgevel): kraag van 47° tot 0,3 m buiten de muur.
const offsetPoly=(pts,dist)=>{const L=pts.length,lines=pts.map((p,i)=>{const q=pts[(i+1)%L],du=q[0]-p[0],dv=q[1]-p[1],l=Math.hypot(du,dv),m=[dv/l,-du/l],d=dist[i];return {p:[p[0]+m[0]*d,p[1]+m[1]*d],t:[du/l,dv/l]}});
  return pts.map((_,i)=>{const a=lines[(i-1+L)%L],b=lines[i],den=a.t[0]*b.t[1]-a.t[1]*b.t[0];const s=((b.p[0]-a.p[0])*b.t[1]-(b.p[1]-a.p[1])*b.t[0])/den;return [a.p[0]+a.t[0]*s,a.p[1]+a.t[1]*s]})};
const ring=(d,z)=>offsetPoly(foot,[d,d,d,d,d,0]).map(([u,v])=>[u,v,z]);
const gutter=hull([...ring(0,E-.85),...ring(.3,E-.2),...ring(.3,E+.1)]);
// Westgevel: opstaande gevelrand 0,35 m boven het dak en 0,45 m diep (foto's RCE zuidgevel en zuidwest); hoekpijlers van
// 0,9 m die 0,25 m voor beide gevels staan, tot de goot (foto's RCE zuidwest, 2023).
const coping=roofed(rect(-.05,-W-.05,.45,W+.05),[[0,S,R+.35],[0,-S,R+.35]]);
const piers=[prism(rect(-.25,W-.65,.65,W+.25),B,E+.1),prism(rect(-.25,-W-.25,.65,-W+.65),B,E+.1)];
// Lisenen tussen de vensters en op de hoeken van de sluiting (RCE-foto zuidgevel, frontaal: u 7,3 en 12,8 en de oosthoek):
// 0,6 m breed, 0,2 m voor de muur, bovenkant op 45° onder de bakgoot.
const lisene=([cu,cv],[nu,nv],w=.6,d=.2)=>{const tu=-nv,tv=nu,r=w/2,pts=[];for(const s of [-r,r]){for(const [dd,z] of [[-.2,B],[d,B],[d,E-.9],[-.2,E-.9+.2+d]])pts.push([cu+tu*s+nu*dd,cv+tv*s+nv*dd,z])}return hull(pts)};
const bis=(a,b)=>{const l=Math.hypot(a[0]+b[0],a[1]+b[1]);return [(a[0]+b[0])/l,(a[1]+b[1])/l]};
const nD=(()=>{const du=UE-UN,dv=VE-W,l=Math.hypot(du,dv);return [-dv/l,du/l]})();// noordoostelijke schuine zijde
const lisenes=[];
for(const u of [7.5,12.95])lisenes.push(lisene([u,W],[0,1]),lisene([u,-W],[0,-1]));
lisenes.push(lisene([UN,W],bis([0,1],nD),.7),lisene([UN,-W],bis([0,-1],[nD[0],-nD[1]]),.7),lisene([UE,VE],bis([1,0],nD),.7),lisene([UE,-VE],bis([1,0],[nD[0],-nD[1]]),.7));

// Houten geveltoren op de westgevel (AHN-DSM: romp u 0,3..3,2, v ±1,6; RCE-foto zuidgevel, frontaal: 3,3..3,4 m breed,
// u -0,05..3,35): vierkante romp van 3,3 m, kroonlijst NAP +21,3 (foto, AHN-DSM 20,2..21,7 op de rand), een vierkante
// leien voet die 0,3 m overstekt en naar een achtkant van 1,9 m loopt op NAP +22,45 (foto), en een achtkante naaldspits tot
// NAP +29,3 (AHN-DSM 28,8 op 0,5 m van de top, foto 28,9 voor de naald; de bol, het kruis en de windwijzer erboven zijn dun).
const TC=[1.75,0],TH=1.65,ZC=nap(21.3),ZS=nap(22.45),ZT=nap(29.3),RN=.95;
const sq=(r,z)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[TC[0]+a*r,TC[1]+b*r,z]);
const oct=(rf,z)=>{const rc=rf/Math.cos(Math.PI/8);return Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4;return [TC[0]+rc*Math.cos(a),TC[1]+rc*Math.sin(a),z]})};
const shaft=prism(rect(TC[0]-TH,TC[1]-TH,TC[0]+TH,TC[1]+TH),R-2.5,ZC);
const cornice=hull([...sq(TH,ZC-.35),...sq(TH+.3,ZC-.05),...sq(TH+.3,ZC+.1)]);
const skirt=hull([...sq(TH+.3,ZC),...sq(TH+.3,ZC+.1),...oct(RN,ZS)]);
const needle=hull([...oct(RN,ZS-.05),[TC[0],TC[1],ZT]]);

let solid=union([nave,gutter,coping,...piers,...lisenes,shaft,cornice,skirt,needle]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven maaiveld, spitse top (≥ 50°) in plaats van
// de ronde boog, zodat de nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const cuts=[],N_=[0,1],S_=[0,-1],W_=[-1,0];
// Langsgevels: drie rondboogvensters per zijde, 1,25 m breed, 2,05..4,85 m (RCE-foto zuidgevel; noordgevel gelijk).
for(const u of [4.8,10.2,15.7])cuts.push(niche([u,W],N_,1.25,2.05,4.85),niche([u,-W],S_,1.25,2.05,4.85));
// Schuine zijden van de sluiting: één venster elk; oostzijde dicht (RCE-foto oostzijde).
const mid=[(UN+UE)/2,(W+VE)/2];
cuts.push(niche(mid,nD,1.25,2.05,4.85),niche([mid[0],-mid[1]],[nD[0],-nD[1]],1.25,2.05,4.85));
// Zuidgevel: rondboogdeur bij de westhoek (u 2,6, 1,4 m breed, 2,6 m hoog).
cuts.push(niche([2.6,-W],S_,1.4,0,2.6));
// Westgevel: rondboogdeur in het midden en een venster in de topgevel (RCE-foto's zuidwest).
cuts.push(niche([0,0],W_,1.5,0,2.8),niche([0,0],W_,.9,6.6,8.1));
// Toren: galmgaten met rondboog op alle vier zijden (foto's), 0,95 m breed, NAP +19,45..+20,85.
for(const [nu,nv] of [[1,0],[-1,0],[0,1],[0,-1]])cuts.push(niche([TC[0]+nu*TH,TC[1]+nv*TH],[nu,nv],.95,nap(19.45),nap(20.85),.3));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels rondom (westgevel, beide langsgevels, sluiting); niet op het pad voor de
// zuiddeur (u 1..4), dat in de export ruim 1 m lager ligt dan het gras.
const gp=[[-.9,3],[-.9,-3],[3,5.6],[10,5.6],[17,5.6],[6,-5.6],[10,-5.6],[17,-5.6],[22.5,4.1],[22.5,-4.1],[24,0]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Hervormde Kerk Wijnjeterp',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0086100000355769'],description:'Zaalkerk uit 1778 met driezijdige oostsluiting onder één zadeldak met schilden, witte bakgoot, lisenen en rondboogvensters, westelijke topgevel met hoekpijlers en opstaande rand, en een houten geveltoren met vierkante leien voet en achtkante naaldspits; oorsprong midden op de westgevel, X-as oostnoordoost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:+(E+NAP).toFixed(2),ridgeNapM:18.9,roofPitchDeg:51.1,towerCorniceNapM:21.3,spireFootNapM:22.45,spireTopNapM:29.3,naveWidthM:9.76,lengthM:23.23,towerWidthM:3.3,built:1778},sources:['https://commons.wikimedia.org/wiki/Category:Kerk,_Wijnjeterp','https://commons.wikimedia.org/wiki/File:Exterieur_zuid-gevel_-_Wijnjeterp_-_20213917_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Noord-gevel_-_Wijnjeterp_-_20213913_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Oost-zijde_-_Wijnjeterp_-_20213914_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_zuidwestgevel_met_geveltoren,_kerkhof_en_klokkenstoel_-_Wijnjewoude_-_20345922_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:2023_Weinterper_Nikolaastsjerke.jpg','https://www.dbnl.org/tekst/sten009monu06_01/sten009monu06_01_0198.php','https://www.openstreetmap.org/way/289370707','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0086100000355769','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
