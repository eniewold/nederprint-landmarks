import {union,hull,prism,rect,writeLandmark,scale,downFaces,Manifold} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Sint-Agathakerk Eys (Wittemerweg, gemeente Gulpen-Wittem): rooms-katholieke kerk, rijksmonument 39168, Luiks-Akense barok
// van 1732-1734 naar een ontwerp van J.C. Schlaun onder toezicht van J.J. Couven. Bakstenen westtoren met een klokvormige kap
// en een achtkante naald, aan de voet verbreed met holle schouders naar de westgevel; eenbeukig schip van drie traveeën onder
// een schilddak en een smaller koor van één travee, buiten rechtgesloten met hol gebogen hoeken, onder een lager schilddak. In
// 1934-1935 (Nic Ramakers) vergroot met twee vierkante zijruimten met holle hoeken onder tentdaken naast het koor, lage
// aanbouwen tussen schip en zijruimten, een lessenaarsgang achter de zijruimten en een sacristie in het verlengde van het koor.
// Stelsel: u langs de nok van het schip van de toren (west) naar het koor (oost), 1,5° vanaf oost (BAG-langsmuren van het schip
// 1,4..1,5°, 3D BAG-dakvlakken op azimut -2 en 178); v haaks naar het noorden; (0, 0) op RD 193595,5 / 315197,7, op de
// lengteas van het schip bij de derde travee. z boven NAP +108,6: de kerk staat op een ommuurde kerkheuvel (AHN-DTM +108,6
// aan de westkant tot +110,0 in het noordoosten; de straat ten zuiden en westen ligt op +107,3..107,9).
const slug='sint-agathakerk-eys',B=-.45,G=108.6,O=[193595.5,315197.7],ANG=1.5*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)];
const nap=z=>z-G;
const roofed=(poly,planes,z=40,z0=B)=>{let s=prism(poly,z0,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const at=(r,z)=>r.map(([x,y])=>[x,y,z]);
const grow=([x0,y0,x1,y1],d)=>rect(x0-d,y0-d,x1+d,y1+d);
const cyl=(c,r,z0,z1,n=24)=>prism(Array.from({length:n},(_,k)=>[c[0]+r*Math.cos(2*Math.PI*k/n),c[1]+r*Math.sin(2*Math.PI*k/n)]),z0,z1);
// Achthoek met afgeschuinde hoeken rond c: halve breedte h, afschuining k.
const chamf=(c,h,k)=>[[h,-h+k],[h,h-k],[h-k,h],[-h+k,h],[-h,h-k],[-h,-h+k],[-h+k,-h],[h-k,-h]].map(([x,y])=>[c[0]+x,c[1]+y]);
const oct=(c,r,ph=Math.PI/8)=>Array.from({length:8},(_,k)=>[c[0]+r*Math.cos(ph+k*Math.PI/4),c[1]+r*Math.sin(ph+k*Math.PI/4)]);
// Kroonlijst op een kraag van 45°: e is de bovenkant van de muur, s de kant (1 = +v, -1 = -v), langs u0..u1.
const corV=(s,u0,u1,w,E,o=.35)=>{const i=w-s*.05,x=w+s*o;return hull([[u0,i,E-o-.1],[u1,i,E-o-.1],[u0,w,E-o-.1],[u1,w,E-o-.1],[u0,x,E-.1],[u1,x,E-.1],[u0,x,E+.1],[u1,x,E+.1],[u0,i,E+.1],[u1,i,E+.1]])};
const corU=(s,v0,v1,w,E,o=.35)=>{const i=w-s*.05,x=w+s*o;return hull([[i,v0,E-o-.1],[i,v1,E-o-.1],[w,v0,E-o-.1],[w,v1,E-o-.1],[x,v0,E-.1],[x,v1,E-.1],[x,v0,E+.1],[x,v1,E+.1],[i,v0,E+.1],[i,v1,E+.1]])};

// Schip (BAG: westgevel u -15,27, langsmuren v -5,70 en 6,04): tot het koor op u 6,8 (AHN-DSM: de dakrand springt daar in van
// v ±5,9 naar ±4,4). Schilddak met helling 1,087 per m (AHN; 3D BAG 47,5°), nok NAP +127,45 van u -11,0 tot 3,25 (AHN 127,4..127,5),
// goot daardoor op NAP +121,07; westschild 1,1 per m (AHN 125,3 op u -13), oostschild 1,2 per m tot in het koordak.
const NC=.17,NH=5.87,NU=[-15.27,6.8],NR=nap(127.45),KN=1.087,NE=NR-KN*NH,RW=-11.0,RE=3.25;
const nave=roofed(rect(NU[0],NC-NH,NU[1],NC+NH),[[0,KN,NR-KN*NC],[0,-KN,NR+KN*NC],[1.1,0,NR-1.1*RW],[-1.2,0,NR+1.2*RE]]);
// Koor (AHN-DSM: goot NAP +121,1 op v -4,3..4,4, nok +125,15 tot u 12,5): u 6,8 .. 16,6 (oostgevel: daar zakt het DSM naar de
// lage aanbouwen), 8,7 m breed, schilddak 0,93 per m (3D BAG 44°), oostschild 1,0 per m. Holle hoeken van 1,8 m aan de oostkant
// (de dakrand loopt op u 15 en 16 tot v ±3,4 en ±2,7; 3D BAG-hoekvlakken op azimut 52 en 130).
const CC=.1,CH=4.35,CU=[6.6,16.6],CR=nap(125.15),KC=(CR-NE)/CH,CE=NE;
const choirPlan=prism(rect(CU[0],CC-CH,CU[1],CC+CH),B,40).subtract(union([cyl([CU[1],CC-CH],1.8,B-1,41,32),cyl([CU[1],CC+CH],1.8,B-1,41,32)]));
const choir=[[0,KC,CR-KC*CC],[0,-KC,CR+KC*CC],[-1.0,0,CR+1.0*(CU[1]-(CR-CE)/1.0)]].reduce((s,[a,b,c])=>{const n=Math.hypot(a,b,1);return s.trimByPlane([a/n,b/n,-1/n],-c/n)},choirPlan);
const cornices=[corV(1,NU[0],NU[1],NC+NH,NE),corV(-1,NU[0],NU[1],NC-NH,NE),corV(1,CU[0],CU[1]-1.8,CC+CH,CE),corV(-1,CU[0],CU[1]-1.8,CC-CH,CE),corU(1,CC-CH+1.8,CC+CH-1.8,CU[1],CE)];
// Nave-pilasters: hoeklisenen en twee tussenlisenen per langsgevel (drie traveeën van 7,36 m), 1,0 m breed en 0,3 m dik.
const pil=[];for(const u of [NU[0]+.5,-7.91,-.55])for(const s of [1,-1]){const w=NC+s*NH;pil.push(prism(rect(u-.5,s>0?w-.1:w-.3,u+.5,s>0?w+.3:w+.1),B,NE-.5))}

// Dakkapellen (luchtfoto en foto van 1930 vanaf het zuiden): drie op het noordschild en één op het zuidschild van het schip,
// één per zijde op het koor; 1,2 m breed met een zadeldakje.
const dormer=(u,s,{c=NC,K=KN,R=NR,d=4.3}={})=>{const vf=c+s*d,zf=R-K*d,vb=c+s*(d-2.2),pts=[];for(const du of [-.6,.6])for(const v of [vf,vb])pts.push([u+du,v,zf-.3],[u+du,v,zf+.9]);for(const v of [vf,vb])pts.push([u,v,zf+1.5]);return hull(pts)};
const dormers=[...[-10.9,-4.4,1.9].map(u=>dormer(u,1)),dormer(-4.4,-1),...[1,-1].map(s=>dormer(11.0,s,{c:CC,K:KC,R:CR,d:3.4}))];

// Lage aanbouwen tussen schip en zijruimten (BAG u -0,13 .. 5,16 tot v -9,69 en 10,07): plat dak op NAP +114,15 (AHN 114,1..114,2
// op v ±7..9,5) met een schild naar het westen (AHN 112,7 op u 0, 114,1 op u 2).
const WZ=nap(114.15),wings=[[-9.69,NC-NH+.1],[NC+NH-.1,10.07]].map(([v0,v1])=>roofed(rect(-.13,v0,5.3,v1),[[.7,0,nap(112.7)+.7*.13]],WZ));
// Zijruimten van 1934 (BAG u 5,16 .. 15,5, buitenmuur v 15,27 noord en -14,89 zuid, holle hoeken van 1,55 m): tentdak (schilddak
// met een korte nok) van 1,0 per m vanaf de goot op NAP +115,0 (AHN rondom 114,9..115,3; 3D BAG-top 119,97 en 119,8), aan de
// koorkant een goot op v ±5,3 (AHN-kil 115,4).
const RU=[5.16,15.5],RZ=nap(115.0);
const room=(v0,v1)=>{const cu=(RU[0]+RU[1])/2,cv=(v0+v1)/2,hu=(RU[1]-RU[0])/2,hv=Math.abs(v1-v0)/2,lo=Math.min(v0,v1),hi=Math.max(v0,v1);
  let p=prism(rect(RU[0],lo,RU[1],hi),B,40);const outer=Math.abs(v1)>Math.abs(v0)?v1:v0;for(const u of RU)p=p.subtract(cyl([u,outer],1.55,B-1,41,32));
  // z = RZ + hu - |u - cu| en RZ + hv - |v - cv|: vier vlakken met helling 1 als a u + b v + c.
  const pl=[[1,0,RZ+hu-cu],[-1,0,RZ+hu+cu],[0,1,RZ+hv-cv],[0,-1,RZ+hv+cv]];
  return pl.reduce((s,[a,b,c])=>{const n=Math.hypot(a,b,1);return s.trimByPlane([a/n,b/n,-1/n],-c/n)},p)};
const roomN=room(5.3,15.27),roomS=room(-5.3,-14.89);
const roomLinks=[prism(rect(RU[0],CC+CH-.2,RU[1],5.5),B,RZ),prism(rect(RU[0],-5.5,RU[1],CC-CH+.2),B,RZ)];
// Lessenaarsgang achter de zijruimten (BAG u 15,5 .. 17,45, v -9,63 .. 10,06): van NAP +114,1 tegen de zijruimten naar +112,4
// aan de oostgevel (AHN 114,7 / 113,2 / 112,5), met twee halfronde uitbouwen van 0,9 m straal (BAG, AHN tot 112,6).
const GZ=nap(112.4),gang=roofed(rect(14.6,-9.63,17.45,10.06),[[-.75,0,GZ+.75*17.45]]);
const bays=[-6.55,6.85].map(v=>{const c=[17.45,v];return union([cyl(c,.9,B,GZ-.6,16).intersect(prism(rect(17.0,v-1,18.5,v+1),B-1,40)),hull([...Array.from({length:9},(_,k)=>{const a=-Math.PI/2+Math.PI*k/8;return [c[0]+.9*Math.cos(a),c[1]+.9*Math.sin(a),GZ-.6]}),[c[0],c[1]-.9,GZ+.2],[c[0],c[1]+.9,GZ+.2]])])});
// Sacristie in het verlengde van het koor (BAG u 17,42 .. 21,7, v -2,55 .. 3,06): schilddak 1,1 per m vanaf de goot op NAP
// +114,3 tot de nok op +117,4 (AHN 117,3..117,4 tot u 19,5; 3D BAG 117,3..117,7).
const SC=.25,SH=2.8,SZ=nap(114.3),SX=21.7;
const sacristy=roofed(rect(16.2,SC-SH,SX,SC+SH),[[0,1.1,SZ+1.1*SH-1.1*SC],[0,-1.1,SZ+1.1*SH+1.1*SC],[-1.1,0,SZ+1.1*SX]]);

// Toren (BAG u -19,65 .. -14,35, v -2,5 .. 2,8, 5,3 m in het vierkant; top van de kap in het DSM boven u -17, v 0): onderbouw
// tot de terugsprong op NAP +127,85, klokverdieping 0,3 m smaller tot de kroonlijst op +135,0 (3D BAG-kapvlakken vanaf 134,9),
// klokvormige kap met afgeschuinde hoeken tot de hals op +138,95 (3D BAG 138,9), achtkante naald tot +146,45 (AHN-DSM 146,8
// met de bol). Hoogtes van de banden en de terugsprong geschaald op een frontale foto van de zuidwestkant.
const TU=[-19.65,-14.35],TV=[-2.5,2.8],TC=[(TU[0]+TU[1])/2,(TV[0]+TV[1])/2],TR=[TU[0],TV[0],TU[1],TV[1]],TS=nap(127.85),TE=nap(135.0),TB=[TU[0]+.3,TV[0]+.3,TU[1]-.3,TV[1]-.3];
const shaft=prism(rect(...TR),B,TS),belfry=prism(rect(...TB),TS-.2,TE);
const plinth=hull([...at(grow(TR,.2),B),...at(grow(TR,.2),.7),...at(rect(...TR),.9)]);
const bands=[nap(119.9),nap(122.3)].map(z=>hull([...at(rect(...TR),z-.3),...at(grow(TR,.25),z-.05),...at(grow(TR,.25),z+.2),...at(rect(...TR),z+.2)]));
const setback=hull([...at(rect(...TR),TS-.4),...at(grow(TR,.15),TS-.25),...at(grow(TR,.15),TS),...at(rect(...TB),TS+.15)]);
const crown=hull([...at(rect(...TB),TE-.45),...at(grow(TB,.4),TE-.05),...at(grow(TB,.4),TE+.15)]);
const H=(TB[2]-TB[0])/2+.4,bell=hull([[0,H,.55],[.6,H-.05,.45],[1.5,H-.35,.75],[2.5,H-1.0,.85],[3.3,1.15,.5],[nap(138.95)-TE-.15,.85,.35]].flatMap(([dz,h,k])=>at(chamf(TC,h,k*h/1.2),TE+.15+dz)));
const needle=hull([...at(oct(TC,.85),nap(138.95)-.2),...at(oct(TC,.62),nap(139.6)),[TC[0],TC[1],nap(146.45)]]);
// Holle schouders naast de toren (BAG u -16,8 .. -15,27 tot v -4,04 en 4,33, kwartcirkels van 1,55 m naar de hoeken van de
// westgevel; 3D BAG-vlakken 121,2..122,8 onder 28..30°): de onderbouw verbreedt tot de westgevel van het schip.
let wing=roofed(rect(-16.8,NC-NH,-15.0,NC+NH),[[0,-.55,nap(122.8)+.55*(TC[1]+2.65)],[0,.55,nap(122.8)+.55*(2.65-TC[1])]],40);
wing=wing.subtract(union([cyl([-16.8,-5.6],1.55,B-1,41,32),cyl([-16.76,5.9],1.55,B-1,41,32)]));

let solid=union([nave,choir,...cornices,...pil,...dormers,...wings,roomN,roomS,...roomLinks,gang,...bays,sacristy,shaft,belfry,plinth,...bands,setback,crown,bell,needle,wing]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 boven het model-nul; spitsboog, rondboog, ovaal, rond of
// recht, met een plafond dat onder 45° de muur in loopt zodat de nis zonder steun print.
const opening=(c,n,w,z0,z1,{depth=.3,out=.1,arch='round'}={})=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  const zc=(z0+z1)/2,hh=(z1-z0)/2;
  const prof=arch==='oval'||arch==='circle'?Array.from({length:16},(_,k)=>{const a=2*Math.PI*k/16;return [r*Math.cos(a),zc+hh*Math.sin(a),Math.sin(a)>0?1:0]}):arch==='round'?[[-r,z0,0],[r,z0,0],...Array.from({length:9},(_,k)=>{const a=Math.PI*k/8;return [r*Math.cos(a),z1-r+r*Math.sin(a),1]})]:[[-r,z0,0],[r,z0,0],[r,z1,1],[-r,z1,1]];
  for(const [dd,dz] of [[-out,out],[depth,-depth]])for(const [s,z,up] of prof)pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,up?z+dz:z]);return hull(pts)};
const N=[0,1],S=[0,-1],E=[1,0],W=[-1,0],cuts=[];
// Schip: in de eerste en tweede travee een staand ovaal venster (1,7 bij 2,9 m), in de derde boven de lage aanbouwen een kleiner
// ovaal; koor: één ovaal per zijde boven de zijruimten (foto's van het zuiden, het zuidwesten en het noorden).
for(const s of [1,-1]){const w=NC+s*NH,n=[0,s];
  for(const u of [-11.6,-4.25])cuts.push(opening([u,w],n,1.7,5.9,8.8,{arch:'oval'}));
  cuts.push(opening([3.1,w],n,1.4,7.0,9.3,{arch:'oval'}));
  cuts.push(opening([11.0,CC+s*CH],n,1.5,7.1,9.6,{arch:'oval'}))}
// Toren west: deur met een rechte omlijsting, rond venster erboven, klein venster in de tweede geleding; klokverdieping op elke
// zijde een rondboogvenster (galmgat met wijzerplaat) van 1,3 m.
cuts.push(opening([TU[0],TC[1]],W,1.7,.1,3.8,{arch:'flat',depth:.45,out:.25}),opening([TU[0],TC[1]],W,1.9,6.2,8.1,{arch:'circle'}),opening([TU[0],TC[1]],W,.9,15.2,16.8,{arch:'flat'}));
for(const s of [1,-1])cuts.push(opening([TC[0],TB[s>0?3:1]],[0,s],1.3,20.0,25.0));
cuts.push(opening([TB[0],TC[1]],W,1.3,20.0,25.0),opening([TB[2],TC[1]],E,1.3,20.0,25.0));
// Zijruimten: rond venster in de oost- en westgevel, twee rondboogvensters in de buitengevel; gang: twee deuren in de oostgevel;
// sacristie: deur in de oostgevel.
for(const [vo,s] of [[15.27,1],[-14.89,-1]]){const vc=(vo+s*5.3)/2;
  cuts.push(opening([RU[1],vc],E,1.5,2.4,3.9,{arch:'circle'}),opening([RU[0],vc],W,1.5,2.4,3.9,{arch:'circle'}));
  for(const du of [-1.6,1.6])cuts.push(opening([10.33+du,vo],[0,s],.9,1.4,4.4))}
cuts.push(opening([17.45,-3.6],E,1.1,.1,2.4,{arch:'flat'}),opening([17.45,4.0],E,1.1,.1,2.4,{arch:'flat'}),opening([SX,SC],E,1.2,.1,2.6,{arch:'flat'}));
solid=solid.subtract(union(cuts));
solid=union(solid.decompose().filter(c=>c.volume()>.05));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6 tot 1 m buiten de toren, de schouders, beide langsgevels, de zijruimten, de gang en de sacristie, alle op
// de kerkheuvel (AHN-DTM +108,6 aan de westkant tot +110,0 ten noordoosten van de zijruimten). De heuvel loopt 1,4 m op onder de
// kerk; met groundOffsetMetres -0,05 ligt het model-nul vrijwel op het laagste punt (zuidwesthoek, G) en zakt de oostkant mee
// in de heuvel zoals in het echt; met -0,3 lag het PDOK-maaiveld binnen de muren in de mediaan 1,4 m boven de voet.
const gp=[[-20.5,0],[-17.6,-4.6],[-17.6,5],[-9,-6.5],[-9,6.9],[2.5,-10.5],[2.5,10.8],[10.3,-15.8],[10.3,16.1],[18.3,-9],[18.3,9],[22.5,.3]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Agathakerk Eys',origin:O,xAxis:axis,groundOffsetMetres:-.05,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.1729100001036464'],description:'Barokke rooms-katholieke kerk in Eys (1732-1734, J.C. Schlaun en J.J. Couven): bakstenen westtoren met holle schouders, banden, een terugspringende klokverdieping, een klokvormige kap en een achtkante naald, een eenbeukig schip onder een schilddak met dakkapellen, een smaller koor met holle hoeken onder een lager schilddak, en de uitbreiding van 1934-1935 met twee vierkante zijruimten onder tentdaken, lage aanbouwen, een lessenaarsgang en een sacristie; oorsprong op de as van het schip bij de derde travee, X-as langs de nok van de toren naar het koor (oost).',realWorld:{groundNapM:G,naveRidgeNapM:127.45,naveEaveNapM:+(G+NE).toFixed(2),naveRoofSlopeDeg:47.4,naveM:[22.1,11.74],choirRidgeNapM:125.15,choirM:[10.0,8.7],sideRoomTopNapM:[119.97,119.8],sideRoomEaveNapM:115.0,sacristyRidgeNapM:117.4,towerM:[5.3,5.3],towerCorniceNapM:135.0,bellCapTopNapM:138.95,spireTopNapM:146.45,spireTopAhnNapM:146.76,built:'1732-1734 (kerk), 1934-1935 (zijruimten, Nic Ramakers)'},sources:['https://nl.wikipedia.org/wiki/Sint-Agathakerk_(Eys)','https://monumentenregister.cultureelerfgoed.nl/monumenten/39168','https://commons.wikimedia.org/wiki/Category:Sint-Agathakerk,_Eys','https://www.wikidata.org/wiki/Q7477193','https://www.openstreetmap.org/way/276774492','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1729100001036464','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
