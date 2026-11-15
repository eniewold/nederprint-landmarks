import {union,hull,prism,rect,circle,ring3,writeLandmark,scale,downFaces,toStl} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Petrus en Pauluskerk Schaesberg (Landgraaf, Kerkstraat): eenbeukig classicistisch schip uit 1663-1666 met een bakstenen
// westtoren uit 1698 onder een geknikte spits (vierkante voet, achtkante naald), twee lage veelhoekige kapellen in de hoeken van
// schip en dwarsschip, en een dwarsschip met driezijdig gesloten armen en een koor met driezijdige sluiting uit 1914 (Jan Stuyt),
// met een achtkante dakruiter op de viering. Daaromheen lage hoekaanbouwen naast het koor, een sacristie onder een schilddak aan
// de noordoostkant, ingangsportalen voor beide dwarsarmen en de kapel uit 1958 met zadeldak aan de zuidoostkant.
// Stelsel: u langs de nok van het schip van de toren naar het koor (12,25° boven de RD-x-as; BAG-gevels en 3D BAG-dakvlakken),
// v haaks naar het noorden; (0, 0) op RD 199174,873 / 322992,586 op de as van het schip bij de westgevel van de hoekkapellen.
// z boven NAP +148,3 (AHN-DTM: 148,3 bij de toren, 148,6 langs het schip, 149,0 aan de straatkant in het oosten).
const slug='petrus-en-pauluskerk-landgraaf',G=148.3,B=-0.6,O=[199174.873,322992.586],TH=12.25*Math.PI/180;
const axis=[+Math.cos(TH).toFixed(6),+Math.sin(TH).toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op hoogte E op de muurlijn door p (uitwendige normaal n) begint en met k per meter naar binnen stijgt.
const pl=(p,n,E,k)=>{const l=Math.hypot(...n),m=[n[0]/l,n[1]/l];return [-k*m[0],-k*m[1],E+k*(p[0]*m[0]+p[1]*m[1])]};
// Veelhoek met een dakvlak op elke muur (goot E) dat de nok (punt of lijnstuk `ridge` op hoogte T) precies haalt; `skip` zijn
// de indices van muren die tegen een hoger bouwdeel staan en geen dakvlak krijgen.
const hipped=(poly,E,ridge,T,skip=[],z0=B)=>{const P=poly.length,pls=[[0,0,T]];
  const area=poly.reduce((s,[x0,y0],i)=>{const [x1,y1]=poly[(i+1)%P];return s+x0*y1-x1*y0},0),sg=area>0?1:-1;
  for(let i=0;i<P;i++){if(skip.includes(i))continue;const p=poly[i],q=poly[(i+1)%P],d=[q[0]-p[0],q[1]-p[1]],l=Math.hypot(...d),m=[sg*d[1]/l,-sg*d[0]/l];
    const dist=Math.min(...ridge.map(r=>(p[0]-r[0])*m[0]+(p[1]-r[1])*m[1]));pls.push(pl(p,m,E,(T-E)/dist))}
  return roofed(poly,pls,40,z0)};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);
const mirror=pts=>pts.map(([u,v])=>[u,-v]).reverse();
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0];
// Lijstband om een rechthoekige schacht: bovenkant z+0,05, uitkraging o op een kraag van 45°.
const band=(r,z,o=.25)=>hull([...at(grow(r,-.05),z-o-.1),...at(grow(r,o),z-.1),...at(grow(r,o),z+.05),...at(grow(r,-.05),z+.05)]);

// ---------- Westtoren (1698) ----------
// BAG-gevels u -26,2 .. -18,8 en v -4,25 .. 4,22; AHN-DSM: goot met hardstenen lijst op NAP +170,5. Geknikte spits (foto's
// van west, zuid en zuidoost): een vierkante voet die op ongeveer 3,5 m boven de goot overgaat in een achtkante naald (breedte
// 3,2 m over de vlakken), top NAP +187,6 (AHN-DSM +187,2 op 0,5 m naast de as; kruis en haan niet).
const TW=[-26.2,-4.23,-18.8,4.23],TC=[-22.5,0],TT=nap(170.5),TK=nap(174.0),TTOP=nap(187.6),NA=1.6/Math.cos(Math.PI/8);
const tower=prism(rect(...TW),B,TT);
const towerCornice=band(TW,TT-.05,.3),towerCordon=band(TW,nap(165.6),.15);
const oct=(c,r,z)=>ring3(circle(c,r,8,Math.PI/8),z);
const spireFoot=hull([...at(grow(TW,.3),TT),...oct(TC,NA,TK)]);
const needle=hull([...oct(TC,NA,TK-.05),[TC[0],TC[1],TTOP]]);

// ---------- Schip (1663-1666) ----------
// 3D BAG en AHN-DSM: muren v ±5,93, goten NAP +158,85, nok +167,75 (56°), van de toren tot in het dwarsschip.
const NV=5.93,NE_=nap(158.85),NR=nap(167.75),NK=(NR-NE_)/NV;
const nave=roofed(rect(-18.8,-NV,6,NV),[pl([0,NV],N,NE_,NK),pl([0,-NV],S,NE_,NK)]);

// ---------- Dwarsschip en koor (1914) ----------
// Dwarsarmen u 5,15 .. 17,05 (BAG), elk driezijdig gesloten (diagonalen onder 45°, kopgevel 5 m breed op v ±13,9); 3D BAG en
// AHN-DSM: goten NAP +160,2, nok +167,8 op u 11,1, de schilden van de sluiting lopen tot v ±7,0.
const TE=nap(160.2),TR=nap(167.8),XU=11.1,TA=7.0;
const armN=[[5.15,0],[17.05,0],[17.05,10.45],[13.6,13.9],[8.6,13.9],[5.15,10.45]];
const transept=union([hipped(armN,TE,[[XU,0],[XU,TA]],TR,[0]),hipped(mirror(armN),TE,[[XU,0],[XU,-TA]],TR,[4])]);
// Koor v ±5,75 met driezijdige sluiting tot u 24,75 (BAG); goot NAP +160,1, nok in het verlengde van het dwarsschip tot u 17,8.
const CV=5.75,CE=nap(160.1);
const choirP=[[XU,-CV],[21.6,-CV],[24.75,-2.6],[24.75,2.6],[21.6,CV],[XU,CV]];
const choir=hipped(choirP,CE,[[XU,0],[17.8,0]],TR,[5]);
// Achtkante dakruiter op de viering (foto's; AHN-DSM +174,8 op 0,5 m naast de as): lantaarn met straal 1,1 tot NAP +170,6,
// lijst, naaldje tot +177,2.
const DR=1.1,DT=nap(170.6);
const ruiter=union([prism(circle([XU,0],DR,8,Math.PI/8),nap(165.5),DT),hull([...oct([XU,0],DR-.05,DT-.35),...oct([XU,0],DR+.2,DT-.1),...oct([XU,0],DR+.2,DT+.05)]),
  hull([...oct([XU,0],DR+.15,DT+.04),[XU,0,nap(177.2)]])]);

// ---------- Hoekkapellen en aanbouwen ----------
// Veelhoekige kapellen in de hoeken van schip en dwarsschip (BAG; 3D BAG: goot NAP +155,4, top +158,8), noord en zuid gelijk.
const chapN=[[0,5.8],[5.4,5.8],[5.4,10.5],[4.7,11.2],[1.95,11.2],[0,9.15]];
const chapelN=hipped(chapN,nap(155.4),[[3.0,8.5]],nap(158.8)),chapelS=hipped(mirror(chapN),nap(155.4),[[3.0,-8.5]],nap(158.8));
// Lage aanbouwen tussen dwarsarm en koor (BAG; 3D BAG: goot NAP +156,6, nok +159,4 op v ±7,9, oostkant afgewolfd).
const annN=[[16.9,5.6],[22.0,5.6],[22.0,9.0],[21.0,10.15],[16.9,10.15]];
const annexN=hipped(annN,nap(156.6),[[16.9,7.9],[19.6,7.9]],nap(159.4),[4]),annexS=hipped(mirror(annN),nap(156.6),[[16.9,-7.9],[19.6,-7.9]],nap(159.4),[4]);
// Sacristie aan de noordoostkant onder een schilddak (BAG; 3D BAG en AHN-DSM: goot NAP +153,0, nok +158,1 van u 19,0 tot 25,0).
const sacP=[[16.0,10.1],[27.6,10.1],[28.7,16.05],[16.0,16.2]];
const sacristy=hipped(sacP,nap(153.0),[[19.0,13.1],[25.0,13.1]],nap(158.1));
// Noordportaal voor de kopgevel van de noordarm: plat op NAP +151,5 met een zadeldakje (nok +153,3) boven de deur.
const porchN=union([prism(rect(8.6,13,13.55,16.28),B,nap(151.5)),hipped(rect(9.5,13,12.5,16.28),nap(151.5),[[11,13],[11,16.28]],nap(153.3),[0,2])]);
// Zuidportaal tussen de zuidarm en de kapel: zadeldak met de topgevel naar het zuiden (goot NAP +151,0, nok +153,2).
const porchS=hipped(rect(8.7,-15.85,13.9,-13),nap(151.0),[[11.0,-15.85],[11.0,-13]],nap(153.2),[0,2]);
// Kapel uit 1958 met zadeldak (BAG en 3D BAG: langs de RD-noordas, 7,05 m breed, goot NAP +153,1, nok +155,5, 34°); gebouwd in
// RD-verschuiving vanaf O en daarna naar het kerkstelsel gedraaid.
const KX0=199191.05-O[0],KX1=199198.1-O[0],KY0=322969.7-O[1],KY1=322986.4-O[1],KC=(KX0+KX1)/2;
const chapel58=hipped(rect(KX0,KY0,KX1,KY1),nap(153.1),[[KC,KY0],[KC,KY1]],nap(155.5),[0,2]).rotate([0,0,-12.25]);

// Dakkapellen: front op de plek waar het dakvlak hoogte zf heeft (p0 op het dak, d de richting naar binnen), w breed.
const dormer=(p0,d,zf,w=1.0,len=1.8)=>{const t=[-d[1],d[0]],pts=[];for(const dd of [0,len]){const b=[p0[0]+d[0]*dd,p0[1]+d[1]*dd];
  for(const s of [-w/2,w/2])pts.push([b[0]+t[0]*s,b[1]+t[1]*s,zf-.15],[b[0]+t[0]*s,b[1]+t[1]*s,zf+.9]);pts.push([b[0],b[1],zf+1.3])}return hull(pts)};
// Vijf kleine dakkapellen op elk dakschild van het schip (luchtfoto: u -16,0 .. 1,8 om 4,45 m), één op elke kopgevel van het
// dwarsschip (foto's).
const DZ=NE_+2.4,DD=(DZ-NE_)/NK,DU=[-16.0,-11.55,-7.1,-2.65,1.8];
const dormers=[...DU.flatMap(u=>[dormer([u,NV-DD],[0,-1],DZ),dormer([u,-NV+DD],[0,1],DZ)]),
  ...[1,-1].map(s=>{const kF=(TR-TE)/(13.9-TA),zf=TE+1.8;return dormer([XU,s*(13.9-1.8/kF)],[0,-s],zf,1.0,1.6)})];

// Steunberen: 0,9 m breed, 0,5 m uit de muur, bovenkant onder 45° afgeschuind tot ztop.
const buttress=(c,n,ztop,w=.9,d=.5)=>{const t=[-n[1],n[0]],pts=[];for(const s of [-w/2,w/2]){const b=[c[0]+t[0]*s,c[1]+t[1]*s];
  pts.push([b[0]-n[0]*.1,b[1]-n[1]*.1,B],[b[0]+n[0]*d,b[1]+n[1]*d,B],[b[0]+n[0]*d,b[1]+n[1]*d,ztop-d],[b[0]-n[0]*.1,b[1]-n[1]*.1,ztop])}return hull(pts)};
const diag=(a,b)=>{const l=Math.hypot(a[0]+b[0],a[1]+b[1]);return [(a[0]+b[0])/l,(a[1]+b[1])/l]};
const s2=Math.SQRT1_2;
const buttresses=[
  // schip: tussen de traveeën (foto's van het zuiden)
  ...[-13.8,-9.35,-4.9].flatMap(u=>[buttress([u,NV],N,nap(157.3)),buttress([u,-NV],S,nap(157.3))]),
  // hoeken van de dwarsarmen en de koorsluiting (op de bissectrice; de zuidoosthoek zit in de kapel uit 1958)
  ...[1,-1].flatMap(s=>[buttress([8.6,s*13.9],diag([0,s],[-s2,s*s2]),TE-1.5),...(s>0?[buttress([13.6,s*13.9],diag([0,s],[s2,s*s2]),TE-1.5)]:[]),
    buttress([21.6,s*CV],diag([0,s],[s2,s*s2]),CE-1.5),buttress([24.75,s*2.6],diag([1,0],[s2,s*s2]),CE-1.5)]),
];

let solid=union([tower,towerCornice,towerCordon,spireFoot,needle,nave,transept,choir,ruiter,chapelN,chapelS,annexN,annexS,sacristy,porchN,porchS,chapel58,...dormers,...buttresses]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1; rondboog of recht, met een plafond dat onder 45° de
// muur in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.35,out=.1,arch='round'}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const prof=arch==='round'?[[-r,z0,0],[r,z0,0],...Array.from({length:9},(_,k)=>{const a=Math.PI*k/8;return [r*Math.cos(a),z1-r+r*Math.sin(a),1]})]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2],nrm=(a,b,s)=>{const d=[b[0]-a[0],b[1]-a[1]],l=Math.hypot(...d);return [s*d[1]/l,-s*d[0]/l]};
const cuts=[];
// Schip: vier hoge rondboogvensters per kant (foto's: 1,8 m breed, 3,6 tot 8,8 m boven het maaiveld).
for(const s of [1,-1])for(const u of [-16.0,-11.55,-7.1,-2.65])cuts.push(opening([u,s*NV],[0,s],1.7,nap(151.9),nap(157.1)));
// Dwarsarmen: een rondboogvenster in elk van de drie vlakken van de sluiting en in de westmuur boven de hoekkapel.
for(const s of [1,-1]){const P=s>0?armN:mirror(armN);
  for(const [a,b] of [[[5.15,s*10.45],[8.6,s*13.9]],[[8.6,s*13.9],[13.6,s*13.9]],[[13.6,s*13.9],[17.05,s*10.45]]]){
    const c=mid(a,b),n=nrm(a,b,1),o=(c[0]-XU)*n[0]+(c[1]-s*TA)*n[1]>0?n:[-n[0],-n[1]];
    cuts.push(opening(c,o,1.5,a[0]===8.6&&b[0]===13.6?nap(154.2):nap(153.0),nap(158.6)))}}
// Koor: rondboogvensters in de zijmuren boven de aanbouwen en in de drie vlakken van de sluiting.
for(const s of [1,-1]){cuts.push(opening([20.0,s*CV],[0,s],1.2,nap(157.3),nap(159.4)));
  for(const [a,b] of [[[21.6,s*CV],[24.75,s*2.6]]]){const c=mid(a,b);cuts.push(opening(c,diag([1,0],[0,s]),1.4,nap(152.6),nap(158.3)))}}
cuts.push(opening([24.75,0],E,1.4,nap(152.6),nap(158.3)));
// Hoekkapellen: een rondboogvenster in het schuine vlak en in de westmuur.
for(const s of [1,-1]){cuts.push(opening(mid([0,s*9.15],[1.95,s*11.2]),diag([-1,0],[0,s]),1.0,nap(150.6),nap(153.6)));
  cuts.push(opening([3.3,s*11.2],[0,s],1.0,nap(150.6),nap(153.6)))}
// Toren: een rondboogig galmgat in elke gevel, daaronder een klein venster; westdeur.
for(const [c,n] of [[[TW[0],0],W],[[TW[2],0],E],[[TC[0],TW[1]],S],[[TC[0],TW[3]],N]]){
  cuts.push(opening(c,n,1.0,TT-3.4,TT-1.3,{depth:.45}));if(n!==E)cuts.push(opening(c,n,.6,nap(160.0),nap(161.3),{depth:.3}))}
cuts.push(opening([TW[0],0],W,1.6,0,nap(151.6),{depth:.45}));
// Portalen: deur in de kopgevel; kapel uit 1958: deur in de zuidgevel en vijf rondboogvensters in de oostgevel.
cuts.push(opening([11.0,16.28],N,1.3,0,nap(151.1),{depth:.4}),opening([11.0,-15.85],S,1.3,0,nap(150.9),{depth:.4}));
const K=(x,y)=>{const a=-12.25*Math.PI/180;return [x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)]},KN=K(1,0),KS=K(0,-1);
cuts.push(opening(K(KC,KY0),KS,1.4,0,nap(150.9),{depth:.4}));
for(const y of [KY0+2.2,KY0+5.1,KY0+8.0,KY0+10.9,KY0+13.8])cuts.push(opening(K(KX1,y),KN,1.0,nap(149.6),nap(152.3)));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de toren, beide langsgevels van het schip, de kopgevels van de dwarsarmen, het koor en de
// kapel uit 1958 (AHN-DTM NAP +148,3 tot +149,0).
const gp=[[-27.0,0],[-27.0,-3.5],[-22.5,5.0],[-22.5,-5.0],[-10.0,6.7],[-3.0,6.7],[-10.0,-6.7],[-3.0,-6.7],[11.0,17.1],[25.6,0],K(KC,KY0-0.8),K(KX1+0.8,KY0+8.0)].map(([u,v])=>[+u.toFixed(2),+v.toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Petrus en Pauluskerk Schaesberg Landgraaf',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0882100000026825'],description:'Rooms-katholieke Sint-Petrus en Pauluskerk in Schaesberg (Landgraaf): eenbeukig classicistisch schip (1663-1666) met dakkapellen en steunberen, bakstenen westtoren (1698) onder een geknikte spits met vierkante voet en achtkante naald, veelhoekige hoekkapellen, dwarsschip met driezijdig gesloten armen en koor met driezijdige sluiting (1914, Jan Stuyt) met achtkante dakruiter, lage aanbouwen en sacristie, ingangsportalen en de kapel uit 1958; oorsprong op de as van het schip bij de westgevel van de hoekkapellen, X-as langs de nok van toren naar koor.',realWorld:{groundNapM:G,streetEastNapM:149.0,towerM:[7.4,8.46],towerEaveNapM:170.5,spireKinkNapM:174.0,spireTopNapM:187.6,naveWidthM:11.86,naveEaveNapM:158.85,naveRidgeNapM:167.75,transeptM:[11.9,27.8],transeptEaveNapM:160.2,transeptRidgeNapM:167.8,choirWidthM:11.5,choirEaveNapM:160.1,crossingTurretTopNapM:177.2,sacristyRidgeNapM:158.1,chapel1958RidgeNapM:155.5,lengthM:51.0,built:'schip 1663-1666, toren 1698, dwarsschip en koor 1914 (Jan Stuyt), kapel 1958'},sources:['https://archimon.nl/limburg/schaesbergpetrus.html','https://religiana.com/node/16726','https://commons.wikimedia.org/wiki/Category:Petrus_en_Pauluskerk_(Schaesberg)','https://www.openstreetmap.org/way/283486484','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0882100000026825','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug);
// De los te printen STL krijgt een vlakke onderkant op het maaiveld.
await writeFile(path.join(dir,`${slug}-1-${scale}.stl`),toStl(solid.trimByPlane([0,0,1],0).translate([0,0,0]),`NederPrint Sint-Petrus en Pauluskerk Schaesberg Landgraaf 1:${scale} mm Z-up`).buffer);
const input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
