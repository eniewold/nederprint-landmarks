import {union,hull,prism,rect,circle,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Protestantse Kerk Scherpenzeel (Grindweg 139, Weststellingwerf; rijksmonument 38873): zaalkerkje uit 1788 met een driezijdige
// oostsluiting, in 1860 vergroot met een noordarm, en een westtoren uit 1879 (gevelsteen "gebouwd 1879"). Rode bakstenen schip
// met lisenen en rondboogvensters onder een gebakken pannendak, de sluiting onder drie steile schilden; de noordarm is een
// dwarsvleugel onder een zadeldak van 45° met een topgevel op het noorden. De westgevel is een topgevel met pijlers op de hoeken;
// de toren staat er half in en heeft drie geledingen (portaal, uurwerk, galmgaten), een witte kroonlijst en een achtzijdige
// spits op een uitgezwaaide voet. Alles is één BAG-pand: 0098100000017263.
// Stelsel: u langs de nok (4,7° linksom vanaf RD-oost: BAG-langsgevels en noordarm lopen daar precies langs of haaks op), v haaks
// erop naar het noorden; u = 0 / v = 0 op RD 187895,01 / 538393,37, midden tussen de langsgevels. z boven maaiveld NAP +0,5 m
// (AHN-DTM 0,3..0,7 rond de kerk).
const slug='protestantse-gemeente-scherpenzeel',B=-.3,NAP=.5,O=[187895.01,538393.37],axis=[.99664,.08194];
const roofed=(poly,planes,z=40,s=null)=>{s=s??prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-NAP;
const ring=(pts,z)=>pts.map(([u,v])=>[u,v,z]);
const sq=(cu,cv,h)=>rect(cu-h,cv-h,cu+h,cv+h);

// Schip (BAG): langsgevels v ±3,51 (7,0 m), westgevel u -8,73; oostsluiting met schuine zijden van (7,6, ±3,51) naar (9,72, ±1,43).
// Dak (AHN-DSM en 3D BAG): helling 1,32 per m (53°; 3D BAG 52,3..53,5°), nok NAP +10,05; goot 0,25 m buiten de gevel met de
// dakrand op NAP +5,1 (3D BAG 5,24..5,42 op de gevellijn). De nok loopt tot u 8,0 (DSM: 10,0 bij u 8, 8,7 bij 8,5, 7,7 bij 9);
// de drie schilden lopen van daar naar de goten (oost 68°, schuin 63°; 3D BAG 62,9 en 66,9°).
const W=3.51,UW=-8.73,UK=7.6,UE=9.72,WE=1.43,OV=.25,RN=nap(10.05),S=1.32,EG=RN-S*(W+OV),AU=8.0;
const wall=[[UW,-W],[UK,-W],[UE,-WE],[UE,WE],[UK,W],[UW,W]];
// Uitwendige normalen van de zes gevels (zuid, zuidoost, oost, noordoost, noord, west) en de dakrand op OV erbuiten.
const edges=wall.map((p,k)=>{const q=wall[(k+1)%wall.length],d=[q[0]-p[0],q[1]-p[1]],L=Math.hypot(...d);return {p,q,n:[d[1]/L,-d[0]/L]}});
const meet=(a,b,oa,ob)=>{const pa=[a.p[0]+a.n[0]*oa,a.p[1]+a.n[1]*oa],pb=[b.p[0]+b.n[0]*ob,b.p[1]+b.n[1]*ob],da=[a.q[0]-a.p[0],a.q[1]-a.p[1]],db=[b.q[0]-b.p[0],b.q[1]-b.p[1]],den=da[0]*db[1]-da[1]*db[0],t=((pb[0]-pa[0])*db[1]-(pb[1]-pa[1])*db[0])/den;return [pa[0]+da[0]*t,pa[1]+da[1]*t]};
const offs=edges.map((e,k)=>k===5?0:OV); // geen overstek aan de westelijke topgevel
const eave=edges.map((e,k)=>meet(edges[(k+edges.length-1)%edges.length],e,offs[(k+edges.length-1)%edges.length],offs[k]));
const planes=[[0,S,RN],[0,-S,RN]];
for(const k of [1,2,3]){const e=edges[k],dist=e.n[0]*(e.p[0]-AU)+e.n[1]*e.p[1]+OV,s=(RN-EG)/dist;planes.push([-s*e.n[0],-s*e.n[1],RN+s*e.n[0]*AU])}
// Romp: gevels tot de kraag onder de goot (45°, 0,25 m), bakgoot 0,35 m hoog, daarboven de dakvlakken.
const nave=roofed(null,planes,40,hull([...ring(wall,B),...ring(wall,EG-.6),...ring(eave,EG-.35),...ring(eave,40)]));
// Opstaande, gemetselde rand langs de westelijke topgevel, van de hoekpijlers naar de toren (foto's).
const verge=hull([...[[UW,-W],[UW,W],[UW+.45,-W],[UW+.45,W]].map(([u,v])=>[u,v,RN-S*Math.abs(v)+.25]),...[[UW,-W],[UW+.45,-W],[UW,W],[UW+.45,W]].map(([u,v])=>[u,v,EG-.3]),[UW,0,RN+.25],[UW+.45,0,RN+.25]]);
// Hoekpijlers van de westgevel (BAG: 0,55 m uit de westgevel, 0,1 m uit de langsgevels), tot NAP +7,6 met een kap tot +7,95.
const PT=nap(7.6);
const pier=sg=>{const cv=sg*(W-.21),r=rect(UW-.05,cv-.3,UW+.55,cv+.3),R=rect(UW-.15,cv-.4,UW+.65,cv+.4);
  return union([prism(r,B,PT-.1),hull([...ring(r,PT-.1),...ring(R,PT),...ring(R,PT+.15)]),hull([...ring(R,PT+.14),[UW+.25,cv,PT+.35]])])};

// Noordarm (1860; BAG): u -4,39..4,86, tot de noordgevel op v 11,56. Zadeldak van 45° (AHN: 1,0 per m; 3D BAG 44,9..45,1°),
// nok op u 0,24 even hoog als die van het schip (DSM 9,9..10,2), goot 0,25 m buiten de gevels. De arm begint op de nok van
// het schip, zodat zijn zuideinde in het schip valt en de dakvlakken elkaar in kilgoten snijden.
const UWW=-4.39,UEW=4.86,UC=(UWW+UEW)/2,VN=11.56,RW=RN-.01,SW=.99,EGW=RW-SW*((UEW-UWW)/2+OV);
const wwall=rect(UWW,0,UEW,VN),weave=rect(UWW-OV,0,UEW+OV,VN);
const wing=roofed(null,[[SW,0,RW-SW*UC],[-SW,0,RW+SW*UC]],40,hull([...ring(wwall,B),...ring(wwall,EGW-.6),...ring(weave,EGW-.35),...ring(weave,40)]));
const wverge=hull([...[[UWW-OV-.05,VN-.45],[UWW-OV-.05,VN+.02],[UEW+OV+.05,VN-.45],[UEW+OV+.05,VN+.02]].map(([u,v])=>[u,v,EGW+.15]),[UC,VN-.45,RW+.25],[UC,VN+.02,RW+.25],...[[UWW,VN-.45],[UWW,VN],[UEW,VN-.45],[UEW,VN]].map(([u,v])=>[u,v,EGW-.6])]);
// Schouderstukken op de noordhoeken van de noordarm (foto vanaf het noordwesten).
const kneel=sg=>{const r=sg<0?rect(UWW-OV-.05,VN-.6,UWW+.4,VN+.05):rect(UEW-.4,VN-.6,UEW+OV+.05,VN+.05);return prism(r,B,EGW+.15)};

// Toren (BAG, DSM): u -10,22..-6,8, v ±1,71; de onderste geleding staat 1,5 m voor de westgevel. Kroonlijst NAP +16,2 (DSM 16,0..16,5),
// geledingen gescheiden door lijsten op NAP +5,5 en +11,3 (foto's); daarboven 0,2 m smaller (3,0 m). Spits (foto's): een
// uitgezwaaide vierkante voet tot 1 m boven de kroonlijst en een achtzijdige naald van 1,95 m breed tot NAP +26,2 (DSM 25,3 op
// 0,5 m van de top; telefoto van het RCE: 9,7 m boven de kroonlijst).
const TC=-8.51,TV=0,T0=1.71,T1=nap(5.5),TU=1.5,T2=nap(11.3),TK=nap(16.2),CO=.25,SK=TK+1,TT=nap(26.2),NR=.975;
const tower=union([prism(sq(TC,TV,T0),B,T1-.35),hull([...ring(sq(TC,TV,T0),T1-.35),...ring(sq(TC,TV,T0+.1),T1-.25),...ring(sq(TC,TV,T0+.1),T1)]),
  prism(sq(TC,TV,TU),T1-.01,TK-.55),hull([...ring(sq(TC,TV,TU),T2-.15),...ring(sq(TC,TV,TU+.12),T2-.03),...ring(sq(TC,TV,TU+.12),T2+.12)]),
  hull([...ring(sq(TC,TV,TU),TK-.55),...ring(sq(TC,TV,TU+CO),TK-.3),...ring(sq(TC,TV,TU+CO),TK)])]);
const oct=z=>ring(circle([TC,TV],NR,8,Math.PI/8),z);
const skirt=hull([...ring(sq(TC,TV,TU+CO),TK-.01),...oct(SK)]);
const needle=hull([...oct(SK-.01),[TC,TV,TT]]);

// Lisenen: 0,6 m breed en 0,3 m diep, met een schuine kop van 45° tot onder de kraag (foto's van zuid en noord).
const lisene=(c,n,top=EG-.6)=>{const t=[-n[1],n[0]],P=(s,d,z)=>[c[0]+t[0]*s+n[0]*d,c[1]+t[1]*s+n[1]*d,z];
  return hull([P(-.3,-.05,B),P(.3,-.05,B),P(-.3,.3,B),P(.3,.3,B),P(-.3,.3,top-.35),P(.3,.3,top-.35),P(-.3,-.05,top),P(.3,-.05,top)])};
const S_=[0,-1],N_=[0,1],E_=[1,0],W_=[-1,0];
const lisenes=[...[-3.925,-1.175,1.575,4.325].map(u=>lisene([u,-W],S_)),lisene([UWW,7.5],W_,EGW-.6),lisene([UEW,7.5],E_,EGW-.6)];

let solid=union([nave,verge,pier(1),pier(-1),wing,wverge,kneel(-1),kneel(1),tower,skirt,needle,...lisenes]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1, spitse top van 50° zodat elke nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.3,0,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
// Uurwerk als achthoekige nis.
const oculus=(c,n,d,zc,depth=.35)=>{const t=[-n[1],n[0]],pts=[];for(const dd of [-.3,depth])for(let k=0;k<8;k++){const a=(k+.5)*Math.PI/4,s=Math.cos(a)*d/2,z=zc+Math.sin(a)*d/2;pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z])}return hull(pts)};
const cuts=[];
// Zuidgevel (foto's van het zuiden, zuidwesten en zuidoosten): vijf traveeën met rondboogvensters (circa 1,1 × 2,3 m vanaf 1,4 m),
// de middelste een blind venster.
for(const u of [-5.3,-2.55,.2,2.95,5.7])cuts.push(niche([u,-W],S_,1.1,1.4,3.7));
// Noordgevel: één venster aan elke kant van de noordarm; noordarm: twee vensters in elke zijgevel, twee in de noordgevel met
// een rond venster in de top (foto's van het noordwesten en noordoosten).
for(const u of [-6.3,6.2])cuts.push(niche([u,W],N_,1.1,1.4,3.7));
for(const v of [5.6,9.4])cuts.push(niche([UWW,v],W_,1.2,1.4,3.9),niche([UEW,v],E_,1.2,1.4,3.9));
for(const du of [-2.1,2.1])cuts.push(niche([UC+du,VN],N_,1.2,1.4,3.9));
cuts.push(oculus([UC,VN],N_,.8,6.3));
// Sluiting: een breed rondboogvenster in elke schuine zijde, de oostzijde is dicht.
for(const k of [1,3]){const e=edges[k];cuts.push(niche([(e.p[0]+e.q[0])/2,(e.p[1]+e.q[1])/2],e.n,1.3,1.4,3.8))}
// Westgevel: een smal venster aan weerszijden van de toren.
for(const v of [-2.4,2.4])cuts.push(niche([UW,v],W_,.8,1.4,3.6));
// Toren: deur met portaal in de westzijde, rondboogvenster en uurwerk in de middelste geleding (west, zuid, noord), galmgaten
// (twee onder één ontlastingsboog, als één nis van 1,5 m) in alle vier zijden.
const faces=[[[TC-T0,TV],W_],[[TC,TV-T0],S_],[[TC,TV+T0],N_]],ufaces=[[[TC-TU,TV],W_],[[TC,TV-TU],S_],[[TC,TV+TU],N_],[[TC+TU,TV],E_]];
cuts.push(niche(faces[0][0],W_,1.3,0,2.9));
for(const [c,n] of ufaces.slice(0,3))cuts.push(niche(c,n,1.1,nap(6.6),nap(9.0)),oculus(c,n,1.1,nap(10.25)));
for(const [c,n] of ufaces)cuts.push(niche(c,n,1.5,nap(12.4),nap(15.1)));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,7..1 m buiten de gevels langs beide langsgevels, de noordarm, de sluiting en de westgevel.
const gp=[[-6,-4.3],[-1,-4.3],[4,-4.3],[-6.5,4.3],[6.3,4.3],[-5.1,7.5],[5.6,7.5],[.2,12.3],[10.5,0],[-10.9,0],[-9.6,2.8],[-9.6,-2.8]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Protestantse Kerk Scherpenzeel',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0098100000017263'],description:'Zaalkerkje uit 1788 onder een pannendak van 53° met een driezijdige oostsluiting onder steile schilden, een noordarm uit 1860 onder een zadeldak van 45° met topgevel, lisenen en rondboogvensters als nissen, hoekpijlers aan de westgevel en een westtoren uit 1879 met drie geledingen, uurwerken, galmgaten, kroonlijst en een achtzijdige spits; oorsprong midden tussen de langsgevels, X-as langs de nok naar het oosten (4,7° linksom).',realWorld:{groundNapM:NAP,naveRidgeNapM:10.05,naveEaveNapM:+(EG+NAP).toFixed(2),naveRoofPitchDeg:53,apseRoofPitchDeg:[63,68],naveM:[+(UE-UW).toFixed(2),2*W],wingM:[+(UEW-UWW).toFixed(2),+(VN-W).toFixed(2)],wingRoofPitchDeg:45,towerM:[2*T0,2*T0],towerCorniceNapM:16.2,towerTopNapM:26.2,built:1788,wing:1860,tower:1879},sources:['https://reliwiki.nl/index.php/Scherpenzeel,_Grindweg_139_-_Protestantse_Kerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/38873','https://commons.wikimedia.org/wiki/Category:Protestantse_kerk_(Scherpenzeel,_Friesland)','https://www.openstreetmap.org/way/268175132','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0098100000017263','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
