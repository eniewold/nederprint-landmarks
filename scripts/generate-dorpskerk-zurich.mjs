import {union,hull,prism,rect,writeLandmark,scale,downFaces,Manifold} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Dorpskerk Zurich (Surch, Kerkstraat 6, gemeente Súdwest-Fryslân), rijksmonument 516539: zaalkerk uit 1864 (BAG noemt 1880);
// de zadeldaktoren werd in 1913 vervangen door de huidige toren met omgang en achtkante lantaarn, waarschijnlijk naar ontwerp
// van L. Reitsma, gemeentearchitect van Wonseradeel, die toen ook het exterieur restaureerde; sinds 2017 van de Stichting Alde
// Fryske Tsjerken. Bakstenen zaalkerk met
// driezijdige oostsluiting onder één zadeldak met schilden, lisenen tussen vier rondboogvensters per zijde, een witte bakgoot,
// halverwege de beide langsgevels bij de toren een ondiep ingangsrisaliet met topgevel en rondboogdeur, drie ventilatie-
// kapelletjes op het noordelijke dakvlak en één op het oostschild. Aan de westgevel een vierkante toren met een ondiep
// westrisaliet, rondboognissen, klok, boogfries onder een kroonlijst met balustrade en hoekpijlers, daarop een achtkante
// klokkenlantaarn met rondboogopeningen en een geprofileerde kroonlijst, en een achtkante leien naaldspits. Eén BAG-pand.
// Stelsel: u oost langs de nok (de BAG-langsgevels wijken minder dan 0,15° af van RD-oost), v noord,
// u = 0 / v = 0 op RD 155439,95 / 569456,405 (westgevel van het schip, midden tussen de langsgevels, in de as van de toren);
// z boven maaiveld NAP +2,8 (AHN-DTM 2,8..2,9 langs de muren; 3D BAG 2,61).
const slug='dorpskerk-zurich',B=-.3,NAP=2.8,O=[155439.95,569456.405],axis=[1,0];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-NAP;

// Schip (BAG): langsgevels op v ±3,615 (zonder de lisenen), westgevel op u 0 tegen de toren, langsgevels tot u 15,3, schuine
// zijden van de sluiting naar (17,7, ±1,22), oostgevel op u 17,7. Dak: nok NAP +12,0 (3D BAG 12,00..12,02, AHN-DSM 11,8..11,9
// op 0,2 m naast de nok), helling 1,095 per m (47,6°; 3D BAG 47,6 zuid en 47,7 noord), goot op de muur NAP +8,04 (3D BAG
// 7,95..8,12). De nok eindigt op u 15,4 (3D BAG 15,35, AHN-DSM 11,9 op u 15,3 en 11,4 op 15,8); de drie schilden van de
// sluiting lopen van hun eigen gootlijn naar dat nokeinde (3D BAG 56..62°). Westzijde: topgevel tegen de toren (luchtfoto).
const S=1.095,R=nap(12.0),W=3.615,UN=15.3,UE=17.7,VE=1.22,UR=15.4,E=R-S*W;
const foot=[[0,-W],[UN,-W],[UE,-VE],[UE,VE],[UN,W],[0,W]];
// Vlak door een gootlijn (p, q) op hoogte E dat door het nokeinde (UR, 0, R) gaat.
const hipPlane=([pu,pv],[qu,qv])=>{const du=qu-pu,dv=qv-pv,l=Math.hypot(du,dv),mu=dv/l,mv=-du/l,k=(R-E)/-(mu*(UR-pu)+mv*(0-pv));return [-k*mu,-k*mv,E+k*(mu*pu+mv*pv)]};
const eastPlanes=[hipPlane(foot[1],foot[2]),hipPlane(foot[2],foot[3]),hipPlane(foot[3],foot[4])];
const nave=roofed(foot,[[0,S,R],[0,-S,R],...eastPlanes]);
// Witte bakgoot met overstek rondom, behalve aan de westgevel (topgevel tegen de toren): kraag van 47° tot 0,3 m buiten de
// muur (AHN-DSM 7,5..8,4 op 0,1 m buiten de zuidgevel; foto's).
const offsetPoly=(pts,dist)=>{const L=pts.length,lines=pts.map((p,i)=>{const q=pts[(i+1)%L],du=q[0]-p[0],dv=q[1]-p[1],l=Math.hypot(du,dv),m=[dv/l,-du/l],d=dist[i];return {p:[p[0]+m[0]*d,p[1]+m[1]*d],t:[du/l,dv/l]}});
  return pts.map((_,i)=>{const a=lines[(i-1+L)%L],b=lines[i],den=a.t[0]*b.t[1]-a.t[1]*b.t[0];const s=((b.p[0]-a.p[0])*b.t[1]-(b.p[1]-a.p[1])*b.t[0])/den;return [a.p[0]+a.t[0]*s,a.p[1]+a.t[1]*s]})};
// De ring loopt tegen de wijzers in: zuid, ZO, oost, NO, noord, west; de westzijde (laatste rib) zonder overstek.
const ring=(d,z)=>offsetPoly(foot,[d,d,d,d,d,0]).map(([u,v])=>[u,v,z]);
const gutter=hull([...ring(0,E-.85),...ring(.3,E-.2),...ring(.3,E+.1)]);
// Lisenen (BAG-uitsprongen van 0,16 m op u 4,15 / 6,92 / 9,67 / 12,55 aan beide langsgevels; foto's: tot onder de goot) en op de
// hoeken van de sluiting: 0,5 m breed, 0,18 m voor de muur, bovenkant op 45° onder de bakgoot.
const lisene=([cu,cv],[nu,nv],w=.5,d=.18)=>{const tu=-nv,tv=nu,r=w/2,pts=[];for(const s of [-r,r]){for(const [dd,z] of [[-.2,B],[d,B],[d,E-.9],[-.2,E-.9+.2+d]])pts.push([cu+tu*s+nu*dd,cv+tv*s+nv*dd,z])}return hull(pts)};
const bis=(a,b)=>{const l=Math.hypot(a[0]+b[0],a[1]+b[1]);return [(a[0]+b[0])/l,(a[1]+b[1])/l]};
const nD=(()=>{const du=UE-UN,dv=VE-W,l=Math.hypot(du,dv);return [-dv/l,du/l]})();// noordoostelijke schuine zijde
const sD=[nD[0],-nD[1]];
const lisenes=[];
for(const u of [4.15,6.92,9.67,12.55])lisenes.push(lisene([u,W],[0,1]),lisene([u,-W],[0,-1]));
lisenes.push(lisene([UN,W],bis([0,1],nD),.6),lisene([UN,-W],bis([0,-1],sD),.6),lisene([UE,VE],bis([1,0],nD),.6),lisene([UE,-VE],bis([1,0],sD),.6));

// Ingangsrisalieten aan beide langsgevels (BAG u 0,45..3,55, 0,45 m voor de gevel op v -4,065 en +4,065): muren tot NAP +6,1 en
// een topgevel tot NAP +7,7 onder de goot (RCE-foto zuidgevel, schaal op de toren: 75 px/m). De opstaande gevelrand is
// weggelaten: tegen de bakgoot sloot hij een tunnel in (genus 2).
const PU0=.45,PU1=3.55,PC=(PU0+PU1)/2,PE=nap(6.1),PT=nap(7.7),PS=(PT-PE)/((PU1-PU0)/2);
const porch=s=>{const v0=s*(W-.2),v1=s*(W+.45);return roofed(rect(PU0,Math.min(v0,v1),PU1,Math.max(v0,v1)),[[PS,0,PT-PS*PC],[-PS,0,PT+PS*PC]])};

// Toren (BAG u -3,30..0, v -1,825..1,825; 3,3 × 3,65 m): romp tot de kroonlijst op NAP +13,55, kraag van 45° naar een
// borstwering 0,2 m buiten de romp tot NAP +14,5 (3D BAG: plat dak 14,45; RCE-foto: balustradeleuning 14,5) met hoekpijlers tot
// +14,9 (de open balustrade is dicht gemodelleerd). Westrisaliet (BAG u -3,74..-3,30, v -1,55..1,55; AHN-DSM 7,0 vlak ervoor):
// muren tot NAP +6,0 en een topgevel tot +7,4 (RCE-foto, zijaanzicht van de schuine afdekking).
const TU0=-3.3,TU1=.05,TV=1.825,TC=[(TU0+0)/2,0],ZK=nap(13.55),ZP=nap(14.5),ZQ=nap(14.9);
const trect=d=>rect(TU0-d,-TV-d,TU1+d,TV+d);
const shaft=prism(trect(0),B,ZK);
const cornice=hull([...trect(0).map(([u,v])=>[u,v,ZK-.2]),...trect(.2).map(([u,v])=>[u,v,ZK])]);
const parapet=prism(trect(.2),ZK-.01,ZP);
const piers=[];for(const [su,sv] of [[0,0],[1,0],[1,1],[0,1]]){const u=su?TU1+.2-.8:TU0-.2,v=sv?TV+.2-.8:-TV-.2;piers.push(prism(rect(u,v,u+.8,v+.8),ZP-.01,ZQ))}
const WE=nap(6.0),WT=nap(7.4),WS=(WT-WE)/1.55;
const westPorch=roofed(rect(-3.74,-1.55,TU0+.2,1.55),[[0,WS,WT],[0,-WS,WT]]);

// Klokkenlantaarn: achtkant van 2,6 m over de vlakken (RCE-foto: 2,75 m schuin gezien, 0,35 m binnen de borstwering) van de
// borstwering tot NAP +16,2, kroonlijst met een kraag van 45° naar 3,2 m tot NAP +17,0 (AHN-DSM 16,2..17,2 op de rand),
// achtkante leien naaldspits tot NAP +22,6 (AHN-DSM 22,1 en 23,3 met de windwijzer naast de top; RCE-foto 21,7 in het vlak van de
// zuidgevel, ca. 1,7 m verder weg en dus 4..5 % kleiner). Kruis en windwijzer zijn dun en weggelaten.
const OCT=(ap,z)=>{const R8=ap/Math.cos(Math.PI/8);return Array.from({length:8},(_,k)=>{const a=Math.PI/8+k*Math.PI/4;return [TC[0]+R8*Math.cos(a),TC[1]+R8*Math.sin(a),z]})};
const ZL=nap(16.2),ZC=nap(17.0),ZT=nap(22.6);
const lantern=hull([...OCT(1.3,ZP-.05),...OCT(1.3,ZL)]);
const lcornice=hull([...OCT(1.3,ZL-.05),...OCT(1.6,ZL+.25),...OCT(1.6,ZC)]);
const needle=hull([...OCT(1.55,ZC-.05),[TC[0],TC[1],ZT]]);

// Ventilatiekapelletjes (luchtfoto: drie op het noordelijke dakvlak op RD-x 155444,5 / 448,75 / 453,0, één op het oostschild;
// RCE-foto zuidoost): 1,0 m breed, voorgevel 0,6 m boven het dak, zadeldakje van 45°.
const dormers=[];
for(const u of [4.55,8.8,13.05]){const vf=2.3,zr=R-S*vf;dormers.push(roofed(rect(u-.5,vf-1.1,u+.5,vf),[[1,0,zr+1.1-u],[-1,0,zr+1.1+u]]))}
{const uf=17.0,ke=(R-E)/(UE-UR),zr=E+ke*(UE-uf);dormers.push(roofed(rect(uf-1.1,-.5,uf,.5),[[0,1,zr+1.15],[0,-1,zr+1.15]]))}

let solid=union([nave,gutter,...lisenes,porch(-1),porch(1),shaft,cornice,parapet,...piers,westPorch,lantern,lcornice,needle,...dormers]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven maaiveld, spitse top (≥ 50°) in plaats van
// de ronde boog, zodat de nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.4,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const cuts=[],N_=[0,1],S_=[0,-1],W_=[-1,0];
// Langsgevels: vier rondboogvensters per zijde tussen de lisenen, 1,35 m breed, 2,0..4,75 m (RCE-foto zuidgevel; noord gelijk).
for(const u of [5.55,8.3,11.1,13.95])cuts.push(niche([u,W],N_,1.35,2.0,4.75),niche([u,-W],S_,1.35,2.0,4.75));
// Sluiting: een groot rondboogvenster in beide schuine zijden, een blinde boog in de oostgevel (foto zuidoost).
const mid=[(UN+UE)/2,(W+VE)/2];
cuts.push(niche(mid,nD,1.5,2.0,4.9),niche([mid[0],-mid[1]],sD,1.5,2.0,4.9),niche([UE,0],[1,0],1.5,2.0,4.9,.3));
// Ingangsrisalieten: rondboogdeur van 1,5 m breed tot 3,0 m (RCE-foto zuid; noord aangenomen gelijk).
cuts.push(niche([PC,-(W+.45)],S_,1.5,0,3.0),niche([PC,W+.45],N_,1.5,0,3.0));
// Toren, zuid- en noordgevel: drie rondboognissen samen 2,0 m breed op 2,5..3,9 m, een dubbel venster van 1,35 m op 4,8..6,5 m
// (RCE-foto); westgevel: het dubbele venster boven het risaliet. Klok (Ø 1,2 m, midden NAP +11,8) als ronde nis van 0,2 m op
// zuid, noord en west. Lantaarn: rondboogopening van 0,6 m in elk van de acht vlakken, NAP +14,75..+15,9.
for(const [n,c] of [[S_,[TC[0],-TV]],[N_,[TC[0],TV]]])cuts.push(niche(c,n,2.0,2.5,3.9,.3),niche(c,n,1.35,4.8,6.5,.3));
cuts.push(niche([TU0,0],W_,1.35,4.8,6.5,.3));
const clock=(c,n)=>Manifold.cylinder(.6,.6,.6,24).rotate([-90,0,0]).rotate([0,0,Math.atan2(n[1],n[0])*180/Math.PI-90]).translate([c[0]-n[0]*.2,c[1]-n[1]*.2,nap(11.8)]);
cuts.push(clock([TC[0],-TV],S_),clock([TC[0],TV],N_),clock([TU0,0],W_));
for(let k=0;k<8;k++){const a=k*Math.PI/4,n=[Math.cos(a),Math.sin(a)];cuts.push(niche([TC[0]+1.3*n[0],TC[1]+1.3*n[1]],n,.6,nap(14.75),nap(15.9),.25))}
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels rondom (west voor het torenrisaliet, beide langsgevels, de ingangsrisalieten en de
// sluiting); niet op de verhoging van 0,6 m zuidelijk naast de toren (AHN-DTM 3,4..3,5).
const gp=[[-4.5,1.0],[-4.5,-1.0],[2.0,-4.9],[6,-4.4],[10,-4.4],[14,-4.4],[2.0,4.9],[6,4.4],[10,4.4],[14,4.4],[17.3,-2.8],[17.3,2.8],[18.5,0]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Dorpskerk Zurich',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0710100000147856'],description:'Zaalkerk uit 1864 met driezijdige oostsluiting onder één zadeldak met schilden, witte bakgoot, lisenen en rondboogvensters, ingangsrisalieten met topgevel aan beide langsgevels, ventilatiekapelletjes, en een vierkante westtoren uit 1913 met klok, borstwering met hoekpijlers, achtkante klokkenlantaarn en achtkante leien naaldspits; oorsprong midden op de westgevel van het schip, X-as oost langs de nok.',realWorld:{groundNapM:NAP,eaveNapM:+(E+NAP).toFixed(2),ridgeNapM:12.0,roofPitchDeg:47.6,towerParapetNapM:14.5,lanternCorniceNapM:17.0,spireTopNapM:22.6,naveWidthM:7.23,lengthM:21.44,towerWidthM:[3.3,3.65],built:1864,towerBuilt:1913,rijksmonument:516539},sources:['https://reliwiki.nl/index.php/Zurich,_Kerkstraat_6_-_Dorpskerk','https://nl.wikipedia.org/wiki/Zurich_(Friesland)','https://monumentenregister.cultureelerfgoed.nl/monumenten/516539','https://commons.wikimedia.org/wiki/Category:Dorpskerk_(Zurich)','https://commons.wikimedia.org/wiki/File:Overzicht_zuidgevel_met_kerktoren_en_kerkhof_-_Z%C3%BCrich_-_20345726_-_RCE.jpg','https://commons.wikimedia.org/wiki/File:Zurich_Friesland_Kerk.jpg','https://commons.wikimedia.org/wiki/File:ZURICH_DORPSKERK.jpg','https://www.openstreetmap.org/way/302054458','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0710100000147856','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
