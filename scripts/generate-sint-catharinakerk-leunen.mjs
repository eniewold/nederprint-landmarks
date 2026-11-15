import {union,hull,prism,rect,circle,ring3,writeLandmark,scale,downFaces,CrossSection,Manifold,ccw} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Catharinakerk Leunen (Venray, Kapelweg 1): rooms-katholieke kerk met een laatgotisch koor van de kapel uit 1433
// (rijksmonument 37219; driezijdige sluiting met steunberen, gerestaureerd 1904), een eenbeukig neogotisch schip van
// E. Corbey uit 1889 met steunberen en dakkapellen, een westtoren van Corbey uit 1907 met hoeksteunberen, galmgaten en
// een achtkante leien spits met vier dakkapellen, een achtkante traptoren met spitsje tegen de zuidkant van de toren en
// een lessenaarsaanbouw tegen de noordkant, sacristie en kapellen uit 1935 aan beide kanten van het koor, en aan de
// zuidkant de moderne zijvleugel van A. Swinkels (1965-1966): een glazen hal onder betonnen vouwschalen die als zigzag
// boven de west- en oostgevel uitkomen.
// Stelsel: u langs de nok van het schip van de toren naar het koor (2,05° boven de RD-x-as; BAG-gevels en 3D BAG-nokken),
// v haaks naar het noorden; (0, 0) op RD 196089,946 / 391366,499 op de as van het schip. z boven NAP +25,2 (AHN-DTM rond
// de kerk 25,0 tot 25,4; het terras voor de zijvleugel 25,7).
const slug='sint-catharinakerk-leunen',G=25.2,B=-.3,O=[196089.946,391366.499],TH=2.05*Math.PI/180;
const axis=[+Math.cos(TH).toFixed(6),+Math.sin(TH).toFixed(6)];
const nap=z=>+(z-G).toFixed(3);
const roofed=(poly,planes,z=45,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Dakvlak dat op hoogte E op de muurlijn door p (uitwendige normaal n) begint en met k per meter naar binnen stijgt.
const pl=(p,n,E,k)=>{const l=Math.hypot(...n),m=[n[0]/l,n[1]/l];return [-k*m[0],-k*m[1],E+k*(p[0]*m[0]+p[1]*m[1])]};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);
const oct=(c,a,ph=Math.PI/8)=>circle(c,a/Math.cos(Math.PI/8),8,ph); // achthoek met apothema a, zijden haaks op de assen
const S=[0,-1],N=[0,1],W=[-1,0],E=[1,0];
// Kroonlijst langs de muur p0→p1 met uitwendige normaal n: bovenkant E+0,1, uitkraging o op een kraag van 45°.
const cor=(p0,p1,n,E,o=.25)=>{const l=Math.hypot(...n),m=[n[0]/l,n[1]/l],pts=[];for(const e of [p0,p1]){const P=(d,z)=>[e[0]+m[0]*d,e[1]+m[1]*d,z];
  pts.push(P(-.05,E-o-.1),P(0,E-o-.1),P(o,E-.1),P(o,E+.1),P(-.05,E+.1))}return hull(pts)};
// Lijstband om een rechthoekige schacht: bovenkant z+0,05, uitkraging o op een kraag van 45°.
const band=(r,z,o=.25)=>hull([...at(grow(r,-.05),z-o-.1),...at(grow(r,o),z-.1),...at(grow(r,o),z+.05),...at(grow(r,-.05),z+.05)]);
// Steunbeer op de muur door p met uitwendige normaal n, breedte w; elke trap [top, diepte] eindigt in een afzaat van 45°.
const butt=(p,n,w,tiers)=>{const l=Math.hypot(...n),m=[n[0]/l,n[1]/l],t=[-m[1],m[0]];
  return union(tiers.map(([zt,d])=>{const pts=[];for(const s of [-w/2,w/2]){const P=(dd,z)=>[p[0]+t[0]*s+m[0]*dd,p[1]+t[1]*s+m[1]*dd,z];
    pts.push(P(-.15,B),P(d,B),P(d,zt-d),P(-.15,zt+.15))}return hull(pts)}))};
// Dakkapel: front op de plek p0 waar het dakvlak hoogte zf heeft, d de richting naar binnen; zadeldakje van 45°.
const dormer=(p0,d,zf,w=1.1,h=.9,len=1.8)=>{const t=[-d[1],d[0]],pts=[];for(const dd of [0,len]){const b=[p0[0]+d[0]*dd,p0[1]+d[1]*dd];
  for(const s of [-w/2,w/2])pts.push([b[0]+t[0]*s,b[1]+t[1]*s,zf-.15],[b[0]+t[0]*s,b[1]+t[1]*s,zf+h]);pts.push([b[0],b[1],zf+h+w/2])}return hull(pts)};

// ---------- Schip (1889) ----------
// BAG en 3D BAG: muren v ±5,05 van de toren (u -14,3) tot de oostgevel (u 8,1); goten NAP +34,3, nok +41,6 (AHN-DSM
// 41,5 tot 41,6), helling 55°.
const NV=5.05,NU0=-14.3,NU1=8.1,NE_=nap(34.3),NR=nap(41.6),NK=(NR-NE_)/NV;
const nave=roofed(rect(NU0,-NV,NU1,NV),[pl([0,NV],N,NE_,NK),pl([0,-NV],S,NE_,NK)]);

// ---------- Koor (1433) ----------
// Smaller koor met driezijdige sluiting (BAG-gevels, 3D BAG-dakvlakken): muren v -4,0 en 3,4, sluiting van een achthoek
// met apothema 3,7 rond (14,2, -0,3), oostzijde op u 17,9; goten NAP +35,0, nok +40,4 en de top van het schilddak boven het
// middelpunt van de sluiting.
const CC=[14.2,-.3],CA=3.7,CE=nap(35.0),CK=(nap(40.4)-CE)/CA;
const cv=k=>{const a=Math.PI/8+k*Math.PI/4,r=CA/Math.cos(Math.PI/8);return [CC[0]+r*Math.cos(a),CC[1]+r*Math.sin(a)]};
const [cNE,cE1,cE0,cSE]=[cv(1),cv(0),cv(-1),cv(-2)]; // hoekpunten van noord naar zuid
const choirPoly=[[NU1-.1,CC[1]-CA],cSE,cE0,cE1,cNE,[NU1-.1,CC[1]+CA]];
const facet=a=>[Math.cos(a),Math.sin(a)];
const choir=roofed(choirPoly,[pl([0,CC[1]+CA],N,CE,CK),pl([0,CC[1]-CA],S,CE,CK),
  ...[Math.PI/4,0,-Math.PI/4].map(a=>{const n=facet(a);return pl([CC[0]+n[0]*CA,CC[1]+n[1]*CA],n,CE,CK)})]);

// ---------- Westtoren (1907) ----------
// AHN-DSM en 3D BAG: schacht u -18,7 .. -13,5, v -2,5 .. 2,5, goot NAP +48,5; achtkante leien spits, onderaan uitlopend
// over de vierkante goot (tot +51,0), top NAP +66,0 (DSM-piek 65,7 op 0,5 m).
const TW=[-18.7,-2.5,-13.5,2.5],TC=[-16.1,0],TT=nap(48.5),TS=nap(51.0),TA=1.95,TTOP=nap(66.0);
const tower=prism(rect(...TW),B,TT);
const tCornice=band(TW,TT-.05,.3);
const spireFoot=hull([...at(grow(TW,.3),TT),...ring3(oct(TC,TA),TS)]);
const spire=hull([...ring3(oct(TC,TA),TS-.01),[TC[0],TC[1],TTOP]]);
// Vier dakkapellen met zadeldakje op de voet van de spits (foto's van west en zuidwest).
const sp=2.45,sz=nap(48.5+(2.9-sp)*(51.0-48.5)/(2.9-TA));
const spireDormers=[[1,0],[-1,0],[0,1],[0,-1]].map(([a,b])=>dormer([TC[0]+a*sp,TC[1]+b*sp],[-a,-b],sz,1.2,1.0,1.6));
// Hoeksteunberen aan de westkant met drie afzaten, de bovenste onder de galmgaten (foto van het westen).
const TB=[[nap(30.5),.75],[nap(36.5),.5],[nap(42.0),.3]];
const towerButt=[butt([TW[0],2.0],W,1.0,TB),butt([TW[0],-2.0],W,1.0,TB),butt([-18.2,TW[3]],N,1.0,TB),butt([-18.2,TW[1]],S,1.0,TB)];
// Lessenaarsaanbouw tegen de noordkant van de toren (3D BAG: NAP +33,5 tegen de toren, +31,2 aan de noordmuur).
const towerLean=roofed(rect(-18.0,TW[3]-.1,NU0+.1,4.6),[pl([0,4.6],N,nap(31.2),(33.5-31.2)/2.2)]);
// Achtkante traptoren tegen de zuidkant (BAG-veelhoek, apothema 1,0): schacht tot NAP +35,8, spitsje tot +39,3.
const ST=[-15.9,-3.0],SA=1.0,STE=nap(35.8);
const stair=union([prism(oct(ST,SA),B,STE),hull([...ring3(oct(ST,SA+.15),STE-.25),...ring3(oct(ST,SA+.15),STE),...ring3(oct(ST,SA-.05),STE-.4)]),
  hull([...ring3(oct(ST,SA+.15),STE-.01),[ST[0],ST[1],nap(39.3)]])]);

// ---------- Sacristie en kapellen (1935) ----------
// Noord (3D BAG): plat deel u 3,2 .. 7,2 op NAP +28,2, daarachter een schilddak met goten +29,4 en nok +32,0 (v 6,3).
const sacFlat=prism(rect(3.2,4.6,7.2,8.5),B,nap(28.2));
const sacN=roofed(rect(7.2,3.0,14.9,8.5),[pl([0,8.5],N,nap(29.4),1.18),pl([14.9,0],E,nap(29.4),1.2),pl([7.2,0],W,nap(29.4),1.18),pl([0,4.1],S,nap(29.4),1.18)]);
// Zuid (3D BAG): nok NAP +32,0 op v -6,7 van de zijvleugel tot u 18,65, schild naar het oosten tot u 21,2 (goot +28,9),
// zuidgoot +29,4 (u < 12,2) en +27,6, noordvlak tot +28,9 tegen het koor; achter de sluiting een lessenaar van +31,3 naar +27,7.
const annexPoly=[[7.9,-4.0],[7.9,-8.9],[12.2,-8.9],[12.2,-10.4],[21.2,-10.4],[21.2,-4.0]];
const annexEast=pl([18.65,0],E,nap(32.0),1.22);
const annex=roofed(annexPoly,[pl([0,-6.7],N,nap(32.0),1.15),pl([0,-6.7],S,nap(32.0),1.2),annexEast]);
const annexBack=roofed(rect(15.6,-4.1,21.2,-.8),[pl([0,-2.3],N,nap(29.5),1.2),annexEast]);

// ---------- Zijvleugel (1965-1966) ----------
// Glazen hal onder betonnen vouwschalen. Dakrand uit AHN-DSM en luchtfoto: u -9,9 .. 8,9, v -5,0 .. -31,75 (de BAG-contour
// ligt 1 tot 1,4 m binnen de dakrand). Tegen het schip een platte strook op NAP +32,5 tot v -6,6, dan de vouwen: nokken
// NAP +34,0 om de 2,8 m (eerste +33,8 op v -6,6), kilgoten +33,15 daartussen; ze lopen evenwijdig aan het schip en tekenen
// zich als zigzag af boven de west- en oostgevel.
const XU0=-9.9,XU1=8.9,XV0=-31.75,XV1=-5.0,RID=[-6.6,...Array.from({length:9},(_,k)=>-9.15-2.8*k)],VAL=RID.slice(1).map(r=>r+1.4);
const hall=prism(rect(XU0,XV0,XU1,XV1),B,nap(32.5));
const fold=(()=>{const top=[[-6.6,nap(33.8)]];for(let k=1;k<RID.length;k++)top.push([VAL[k-1],nap(33.15)],[RID[k],nap(34.0)]);top.push([XV0,nap(34.0)]);
  const sec=[[-6.6,nap(32.3)],...top,[XV0,nap(32.3)]];
  return Manifold.extrude(new CrossSection([ccw(sec)]),XU1-XU0).rotate([90,0,90]).translate([XU0,0,0])})();

let solid=union([nave,choir,tower,tCornice,spireFoot,spire,...spireDormers,...towerButt,towerLean,stair,sacFlat,sacN,annex,annexBack,hall,fold]);

// Steunberen van het schip (vijf traveeën van 4,48 m; noord drie vrij, zuid één naast de zijvleugel) en op de hoeken van de
// koorsluiting, twee afzaten (foto's van noordoost en oostzuidoost).
const BAY=4.48,NB=[[nap(29.5),.75],[nap(32.6),.45]],CB=[[nap(30.0),.8],[nap(33.2),.5]];
const parts=[];
for(const u of [NU0+BAY,NU0+2*BAY,NU0+3*BAY])parts.push(butt([u,NV],N,.9,NB));
parts.push(butt([-10.4,-NV],S,.9,NB));
for(const [p,k] of [[cNE,1],[cE1,0],[cE0,-1],[cSE,-2]]){const a=Math.PI/8+k*Math.PI/4;parts.push(butt(p,[Math.cos(a),Math.sin(a)],.9,CB))}
// Dakkapellen: schip twee op het zuidvlak en één op het noordvlak, koor één op het zuidvlak en één op de oostzijde van de
// sluiting (luchtfoto; oude foto's van het koor).
const DZ=nap(37.0),dn=NV-(DZ-NE_)/NK,dc=(DZ-CE)/CK;
parts.push(dormer([-7.6,-dn],N,DZ),dormer([.2,-dn],N,DZ),dormer([.2,dn],S,DZ),
  dormer([11.6,CC[1]-CA+dc],N,DZ,1.0,.8,1.6),dormer([CC[0]+CA-dc,CC[1]],W,DZ,1.0,.8,1.6));
// Kroonlijsten op een kraag van 45° langs de goten van schip en koor.
parts.push(cor([NU0,NV],[NU1,NV],N,NE_),cor([NU0,-NV],[NU1,-NV],S,NE_),cor([NU1,CC[1]+CA],cNE,N,CE),cor([NU1,CC[1]-CA],cSE,S,CE),
  cor(cNE,cE1,[1,1],CE),cor(cE1,cE0,E,CE),cor(cE0,cSE,[1,-1],CE));
solid=union([solid,...parts]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1; spits (50°), recht of met een puntje (hg hoog),
// met een plafond dat onder 45° de muur in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch='pointed',hg=0}={})=>{const l=Math.hypot(...n),m=[n[0]/l,n[1]/l],t=[-m[1],m[0]],r=w/2,pts=[];
  const h=arch==='pointed'?1.2*r:arch==='gable'?hg:0;
  const prof=arch==='flat'?[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]]:[[-r,z0,0],[r,z0,0],[r,z1-h,1],[0,z1,1],[-r,z1-h,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-m[0]*dd,c[1]+t[1]*s-m[1]*dd,up?z+dz:z]);return hull(pts)};
const cuts=[];
// Schip: spitsboogvensters in de vier westelijke traveeën aan de noordkant (de oostelijke zit achter de sacristie) en in de
// westelijke travee aan de zuidkant.
for(const k of [0,1,2,3])cuts.push(opening([NU0+BAY*(k+.5),NV],N,1.1,nap(28.2),nap(32.9)));
cuts.push(opening([NU0+BAY/2,-NV],S,1.1,nap(28.2),nap(32.9)));
// Koor: hoge spitsboogvensters in de oost- en noordoostzijde van de sluiting, de zuidoostzijde boven de aanbouw.
const fc=(p,q)=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
cuts.push(opening(fc(cE1,cE0),E,1.5,nap(29.2),nap(34.0)),opening(fc(cNE,cE1),[1,1],1.5,nap(28.2),nap(34.0)),opening(fc(cE0,cSE),[1,-1],1.3,nap(31.4),nap(34.0)));
// Toren: spitsboogportaal en twee vensters erboven in de westgevel, twee blinde lancetten in de middelste geleding van west,
// noord en zuid, en twee galmgaten op elke zijde.
cuts.push(opening([TW[0],0],W,2.0,0,nap(29.6),{depth:.45}));
for(const s of [-.55,.55])cuts.push(opening([TW[0],s],W,.7,nap(31.2),nap(34.6)));
const tf=[[[TW[0],TC[1]],W,[0,1]],[[TW[2],TC[1]],E,[0,1]],[[TC[0],TW[1]],S,[1,0]],[[TC[0],TW[3]],N,[1,0]]];
for(const [c,n,t] of tf)for(const s of [-.6,.6]){const p=[c[0]+t[0]*s,c[1]+t[1]*s];cuts.push(opening(p,n,.8,nap(42.8),nap(46.2),{depth:.4}));
  if(n!==E)cuts.push(opening(p,n,.7,nap(37.6),nap(41.4)))}
// Traptoren: drie smalle vensters op de zuidzijde.
for(const z of [27.6,30.8,33.6])cuts.push(opening([ST[0],ST[1]-SA],S,.35,nap(z),nap(z+1.1),{depth:.25,arch:'flat'}));
// Zijvleugel: glaswanden tussen betonnen kolommen (0,5 m) onder elke kilgoot, op een bakstenen plint tot NAP +27,9; het glas
// loopt onder elke vouw op tot een punt. West over de hele gevel, oost waar de zuidelijke aanbouw de gevel niet afdekt.
for(const r of RID.slice(1)){const half=1.15,top=nap(33.55),hg=.8;
  cuts.push(opening([XU0,r],W,2*half,nap(27.9),top,{arch:'gable',hg,depth:.35}));
  if(r<-11)cuts.push(opening([XU1,r],E,2*half,nap(27.9),top,{arch:'gable',hg,depth:.35}))}
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,7 tot 1 m buiten de toren, de aanbouwen, het schip, de sacristie, de koorsluiting en de zijvleugel.
const gp=[[-19.5,0],[-18.8,3.5],[-16,5.4],[-10,5.9],[-2,5.9],[9,9.3],[17.0,3.2],[22.0,-2.5],[16,-11.2],[0,-32.5],[-10.7,-18],[9.7,-20],[-17.5,-4.6]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Catharinakerk Leunen',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0984100000409561'],
  description:'Rooms-katholieke Sint-Catharinakerk in Leunen: laatgotisch koor (1433) met driezijdige sluiting en steunberen, neogotisch eenbeukig schip (1889) met steunberen en dakkapellen, westtoren (1907) met hoeksteunberen, galmgaten en achtkante leien spits met dakkapellen, achtkante traptoren, aanbouwen uit 1935 en de zijvleugel van 1965-1966 onder betonnen vouwschalen; oorsprong op de as van het schip, X-as langs de nok van toren naar koor.',
  realWorld:{groundNapM:G,terraceWestNapM:25.7,towerM:[5.2,5.0],towerEaveNapM:48.5,spireTopNapM:66.0,naveM:[22.4,10.1],naveEaveNapM:34.3,naveRidgeNapM:41.6,choirWidthM:7.4,choirEaveNapM:35.0,choirRidgeNapM:40.4,stairTurretTopNapM:39.3,sacristyRidgeNapM:32.0,wingM:[18.8,26.75],wingFoldRidgeNapM:34.0,wingFoldValleyNapM:33.15,wingFoldPitchM:2.8,lengthM:40.6,built:'koor 1433 (restauratie 1904, C. Franssen), schip 1889 en toren 1907 (E. Corbey), sacristie en kapellen 1935, zijvleugel 1965-1966 (A. Swinkels)'},
  sources:['https://nl.wikipedia.org/wiki/Sint-Catharinakerk_(Leunen)','https://monumentenregister.cultureelerfgoed.nl/monumenten/37219','https://commons.wikimedia.org/wiki/Category:Sint_Catharinakerk_(Leunen)','https://www.openstreetmap.org/way/268213325','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0984100000409561','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
