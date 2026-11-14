import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Poststraatkerk Stadskanaal, Poststraat 30 (rijksmonument 516259, Reliwiki 00413): gereformeerde kruiskerk uit 1908-1909
// van aannemer-architect C. Linzel, sinds de fusie van de Protestantse Gemeente Stadskanaal. Rode baksteen, een
// samengesteld zadeldak met vier topgevels (afdekrand en tuit, behalve aan de voorzijde), steunberen en
// spitsboogvensters. In de voorgevel (zuidwest) een zich verjongende toren op vierkante grondslag: een onderbouw met
// rondboogfries en hoektorentjes, een smallere klokkenverdieping met vier keperboogvormige topjes en een zeskantige
// leien spits; ervoor een uitgebouwd portaal met tuitgevel. Achter de kerk de aanbouwen van 1952 en later (zalencentrum
// Eendracht) met platte daken en een zadeldak; ze horen bij hetzelfde BAG-pand 0037100000017199.
// Stelsel: x langs de nok van het schip naar de voorgevel (RD -134,7° vanaf oost, uit de BAG-gevels; de nokken in het
// AHN-DSM lopen evenwijdig), y haaks naar het zuidoosten; (0, 0) is het midden van de viering op RD 259624,604 /
// 557274,161; z boven NAP +6,5 (AHN-DTM rond de kerk 6,4..6,7).
// Het AHN ligt hier ongeveer 0,55 m noordwestelijk van de BAG-contouren (nokken, goten en randen van de aanbouw); de
// contouren komen uit de BAG, de hoogtes uit het AHN.
const slug='protestantse-gemeente-poststraatkerk-stadskanaal',G=6.5,B=-1.4,ANG=-134.7*Math.PI/180;
const axis=[+Math.cos(ANG).toFixed(6),+Math.sin(ANG).toFixed(6)],O=[259624.604,557274.161];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>+(z-G).toFixed(3);
const box=(x0,y0,x1,y1,z0,z1)=>prism(rect(x0,y0,x1,y1),z0,z1);

// Kruisvormig hoofdvolume (BAG): schip x 5,85..15,46 en koorarm x -9,2..-5,85 op y ±5,83, dwarsschip x ±5,85 van
// y -11,5 (noordwestgevel) tot 12,35 (zuidoostgevel). Alle armen onder een zadeldak van 49° (1,15 per m; AHN-vlakfit
// 1,15, 3D BAG 49,5°) met de nokken op NAP +21,05 (AHN 20,9..21,2, 3D BAG 21,04..21,12); goot op NAP +14,35.
const W=5.83,T=5.85,XF=15.46,XB=-9.2,YN=-11.5,YS=12.35,R=nap(21.05),S=1.15,ZE=+(R-S*W).toFixed(3);
const nave=roofed(rect(XB,-W,XF,W),[[0,S,R],[0,-S,R]]);
const transept=roofed(rect(-T,YN,T,YS),[[S,0,R],[-S,0,R]]);
// Gepleisterde afdekranden: de topgevels steken 0,35 m boven het dakvlak uit (foto's).
const CP=.35;
const copings=[roofed(rect(XF-.5,-W,XF,W),[[0,S,R+CP],[0,-S,R+CP]]),roofed(rect(XB,-W,XB+.5,W),[[0,S,R+CP],[0,-S,R+CP]]),
  roofed(rect(-T,YN,T,YN+.5),[[S,0,R+CP],[-S,0,R+CP]]),roofed(rect(-T,YS-.5,T,YS),[[S,0,R+CP],[-S,0,R+CP]])];
// Goot op gemetselde klossen: 0,35 m uit de muur, onderkant onder 45° terug in de muur.
const cornice=([x0,y0],[x1,y1],[nx,ny])=>hull([[x0,y0],[x1,y1]].flatMap(([x,y])=>[
  [x-nx*.05,y-ny*.05,ZE-.85],[x-nx*.05,y-ny*.05,ZE+.08],[x+nx*.35,y+ny*.35,ZE-.45],[x+nx*.35,y+ny*.35,ZE+.08]]));
const cornices=[cornice([T,-W],[XF-.6,-W],[0,-1]),cornice([T,W],[XF-.6,W],[0,1]),cornice([XB,-W],[-T,-W],[0,-1]),cornice([XB,W],[-T,W],[0,1]),
  cornice([T,YN],[T,-W],[1,0]),cornice([T,W],[T,YS],[1,0]),cornice([-T,YN],[-T,-W],[-1,0]),cornice([-T,W],[-T,YS],[-1,0])];
// Tuiten op de drie topgevels met afdekrand (niet de voorgevel): 0,9 m breed, tot NAP +22,2 (AHN 21,8 op de
// dwarsschipgevels; foto's tonen een getrapte tuit van circa 1,4 m boven de top).
const tuit=(x0,y0,x1,y1)=>{const r=rect(x0,y0,x1,y1),cx=(x0+x1)/2,cy=(y0+y1)/2;return union([prism(r,R-1,nap(21.85)),
  hull([...r.map(([x,y])=>[x,y,nap(21.85)]),[cx,cy,nap(22.2)]])])};
const tuits=[tuit(-.45,YN,.45,YN+.6),tuit(-.45,YS-.6,.45,YS),tuit(XB,-.45,XB+.6,.45)];

// Steunberen (BAG): 0,6 m breed en 0,75 m diep tot 4,0 m met een afzaat van 45°, daarboven 0,4 m diep tot onder de
// goot met een afdekking van 45° tegen de muur (foto's van de zuidoostgevel).
const buttress=(x,y,[nx,ny],w=.6)=>{const tx=-ny,ty=nx,pt=(s,d)=>[x+tx*s+nx*d,y+ty*s+ny*d],q=(d0,d1)=>[pt(-w/2,d0),pt(w/2,d0),pt(w/2,d1),pt(-w/2,d1)];
  const lo=q(-.1,.75),hi=q(-.1,.4);return union([prism(lo,B,4),hull([...lo.map(([a,b])=>[a,b,4]),...hi.map(([a,b])=>[a,b,4.35])]),prism(hi,4,6.6),
    hull([...hi.map(([a,b])=>[a,b,6.6]),...q(-.1,0).map(([a,b])=>[a,b,7.1])])])};
const buttresses=[buttress(8.72,-W,[0,-1]),buttress(11.58,-W,[0,-1]),buttress(8.8,W,[0,1]),buttress(11.7,W,[0,1]),
  buttress(T,-8.62,[1,0]),buttress(T,8.58,[1,0]),buttress(-T,-8.45,[-1,0])];
// Diagonale steunberen op de vier buitenhoeken van het dwarsschip (BAG-contour), tot 5,5 m met een afdekking naar de hoek.
const diag=(poly,corner)=>{const pts=[...poly,[corner[0]-Math.sign(corner[0])*.3,corner[1]-Math.sign(corner[1])*.3]];
  return union([hull([B,5.5].flatMap(z=>pts.map(([a,b])=>[a,b,z]))),hull([...pts.map(([a,b])=>[a,b,5.5]),[corner[0],corner[1],6.3]])])};
const diagonals=[diag([[5.51,-11.46],[6.18,-12.22],[6.58,-11.87],[5.79,-10.99]],[T,YN]),diag([[-5.81,-11.22],[-6.3,-11.86],[-5.99,-12.1],[-5.42,-11.53]],[-T,YN]),
  diag([[6.16,11.88],[6.73,12.39],[6.34,12.94],[5.77,12.5]],[T,YS]),diag([[-5.34,12.22],[-5.65,12.64],[-6.25,12.08],[-5.87,11.62]],[-T,YS])];

// Voorgevel: hoekpijlers (BAG) tot NAP +16,9 en twee pijlers naast de toren (BAG 0,33 m uit de gevel) tot NAP +20,8, met
// gepleisterde bekroning (frontale foto's, 24,5 px/m op de goot en de torenhoogtes in het AHN).
const pier=(poly,z)=>{const xs=poly.map(p=>p[0]),ys=poly.map(p=>p[1]),cx=(Math.min(...xs)+Math.max(...xs))/2,cy=(Math.min(...ys)+Math.max(...ys))/2;
  return union([prism(poly,B,z),hull([...poly.map(([a,b])=>[a,b,z]),[cx,cy,z+.45]])])};
const piers=[pier(rect(14.74,-6.1,15.56,-5.2),nap(16.9)),pier(rect(14.92,5.17,15.69,6.06),nap(16.9)),
  pier(rect(15.2,-2.5,15.79,-1.82),nap(20.8)),pier(rect(15.2,1.82,15.79,2.5),nap(20.8))];
// Portaal (BAG 0,57 m voor de gevel, 3,66 m breed) met tuitgevel: schouders op NAP +11,15, top NAP +13,4.
const PX=16.03,PY=1.83,portal=hull([XF-.1,PX].flatMap(x=>[[x,-PY,B],[x,PY,B],[x,PY,nap(11.15)],[x,0,nap(13.4)],[x,-PY,nap(11.15)]]));

// Toren in de voorgevel, 3,75 m in het vierkant (tussen de pijlers; diepte aangenomen gelijk aan de breedte).
// Onderbouw tot de rondboogfries op NAP +22,75 met een kraag van 45° en vier hoektorentjes van 0,9 m (AHN 22,6..23,0
// op de hoeken); klokkenverdieping 2,1 m breed tot NAP +27,1 met vier keperboogtopjes tot NAP +28,1 (AHN-max 28,1);
// zeskantige spits tot NAP +34,25 (frontale foto; het DSM heeft gaten op de leien). Kruis en windwijzer zijn weggelaten.
const TX0=XF-3.75,TX1=XF,TY=1.875,TC=(TX0+TX1)/2,TZ=nap(22.75);
const stage1=box(TX0,-TY,TX1,TY,B,TZ-.4);
const kraag=hull([...rect(TX0,-TY,TX1,TY).map(([x,y])=>[x,y,TZ-.65]),...rect(TX0-.25,-TY-.25,TX1+.25,TY+.25).flatMap(([x,y])=>[[x,y,TZ-.4],[x,y,TZ]])]);
const turret=(x,y)=>{const r=rect(x-.45,y-.45,x+.45,y+.45);return union([prism(r,TZ-.1,TZ+.45),hull([...r.map(([a,b])=>[a,b,TZ+.45]),[x,y,TZ+.95]])])};
const turrets=[turret(TX0+.2,-TY+.2),turret(TX0+.2,TY-.2),turret(TX1-.2,-TY+.2),turret(TX1-.2,TY-.2)];
const BW=1.05,BZ=nap(27.1),BG=nap(28.1),belfry=box(TC-BW,-BW,TC+BW,BW,TZ-.1,BZ);
const sq=rect(TC-BW,-BW,TC+BW,BW).map(([x,y])=>[x,y,BZ]);
const gables=[hull([...sq,[TC-BW,0,BG],[TC+BW,0,BG]]),hull([...sq,[TC,-BW,BG],[TC,BW,BG]])];
const spire=hull([...Array.from({length:6},(_,k)=>{const a=Math.PI/2+k*Math.PI/3;return [TC+BW*Math.cos(a),BW*Math.sin(a),BZ]}),[TC,0,nap(34.25)]]);

// Aanbouwen (1952 en later, BAG en AHN): plat dak op NAP +10,0, het hoge platte dak met zonnepanelen op NAP +12,05
// (AHN 12,0..12,1, 3D BAG 11,9..12,1) en een zadeldak van 45° met de nok op NAP +14,39 (3D BAG; AHN 14,3..14,4).
const low=[box(-30.47,-14.06,XB+.3,14.05,B,nap(10.0)),box(-17.98,-15.48,XB+.3,-14.0,B,nap(10.0)),box(-11.1,W-.1,-6.27,15.45,B,nap(10.1)),box(-6.5,W-.1,-T+.05,11.62,B,nap(10.1))];
const high=box(-30.47,.83,-11.25,14.05,B,nap(12.05));
const saddle=roofed(rect(-30.47,-14.06,-17.85,-7.07),[[0,.99,nap(14.39)+.99*11.12],[0,-.99,nap(14.39)-.99*11.12]]);
// Schoorsteen in de binnenhoek van koorarm en dwarsschip (AHN-DSM 21,1, circa 0,9 m breed).
const chimney=box(-6.05,5.7,-5.15,6.6,B,nap(21.1));

let solid=union([nave,transept,...copings,...cornices,...tuits,...buttresses,...diagonals,...piers,portal,stage1,kraag,...turrets,belfry,...gables,spire,...low,high,saddle,chimney]);

// Blinde nissen met spitse top (50°), c op de gevel, n uitwendige normaal, z in modelhoogte.
const niche=([cx,cy],[nx,ny],w,z0,z1,depth=.35)=>{const r=w/2,tx=-ny,ty=nx,pts=[];
  for(const d of [-.4,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([cx+tx*s-nx*d,cy+ty*s-ny*d,z]);return hull(pts)};
const F=[1,0],K=[-1,0],NW=[0,-1],SE=[0,1],cuts=[];
// Voorgevel: deur in het portaal (2 m, tot NAP +10,6), het grote venster boven het portaal (1,8 m, NAP 13,6..17,5),
// de vensters naast de toren (1,4 m, NAP 8,7..12,6) en drie klimmende spitsboognissen per gevelhelft.
cuts.push(niche([PX,0],F,2.0,.15,nap(10.6)),niche([XF,0],F,1.8,nap(13.6),nap(17.5)));
for(const s of [-1,1]){cuts.push(niche([XF,s*3.85],F,1.4,nap(8.7),nap(12.6)));
  for(const y of [2.95,3.75,4.55])cuts.push(niche([XF,s*y],F,.6,8.15,R-S*y-.6,.3));}
// Toren: twee nissen boven het venster, smalle vensters in de zijkanten boven het dak, galmgaten in de klokkenverdieping.
cuts.push(niche([XF,-.45],F,.6,nap(19.0),nap(20.6),.3),niche([XF,.45],F,.6,nap(19.0),nap(20.6),.3));
for(const s of [-1,1])cuts.push(niche([TC,s*TY],[0,s],.6,nap(19.5),nap(21.7),.3),niche([TC,s*BW],[0,s],.75,nap(23.3),nap(26.2),.3));
for(const s of [-1,1])cuts.push(niche([TC+s*BW,0],[s,0],.75,nap(23.3),nap(26.2),.3));
// Schip: twee vensters per zijgevel in de traveeën bij het dwarsschip; in de noordwestgevel een deur in de derde travee.
for(const x of [7.15,10.1])cuts.push(niche([x,-W],NW,.95,2.1,6.3),niche([x,W],SE,.95,2.1,6.3));
cuts.push(niche([13.3,-W],NW,1.6,.15,3.4));
// Dwarsschip: twee vensters per zuidwestzijde, dichtgezette vensters aan de noordoostzijde van de noordwestarm; in de
// topgevels een deur met vier kleine vensters en een groot drielichtvenster; dichtgezet drielichtvenster in de achtergevel.
for(const y of [-7.08,-9.96,7.03,10.4])cuts.push(niche([T,y],F,1.1,2.1,6.3));
for(const y of [-7.08,-9.96])cuts.push(niche([-T,y],K,1.0,2.1,6.3,.25));
for(const [y,n] of [[YN,NW],[YS,SE]]){cuts.push(niche([0,y],n,1.3,.15,3.3),niche([0,y],n,2.6,8.3,12.2));
  for(const x of [-2.65,-1.55,1.55,2.65])cuts.push(niche([x,y],n,.6,1.9,3.6,.3));}
cuts.push(niche([XB,0],K,2.4,8.3,11.7,.25));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));

// Maaiveld: punten 0,6..1 m buiten de voorgevel, de zijgevels van het schip en het dwarsschip (AHN-DTM 6,4..6,7).
// Achter de aanbouw ligt de tuin op NAP +5,2..5,7; daar staan bewust geen punten, de voet loopt 1,4 m onder het
// modelmaaiveld door.
const gp=[[16.8,0],[16.4,-3.6],[16.4,3.6],[10,-7.2],[13.3,-6.8],[10,7.2],[13.3,6.8],[7.2,-10],[7.2,10.3],[0,-12.5],[0,13.3]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Poststraatkerk Stadskanaal',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,
  replacesBuildings:['NL.IMBAG.Pand.0037100000017199'],
  description:'Gereformeerde kruiskerk uit 1909 onder zadeldaken van 49° met afdekranden, tuiten, steunberen en spitsboognissen, de verjongende voorgeveltoren met hoektorentjes, klokkenverdieping met keperboogtopjes en zeskantige spits, het portaal met tuitgevel, en de platte aanbouwen met zadeldak achter de kerk; oorsprong in de viering, X-as langs de nok naar de voorgevel (zuidwest).',
  realWorld:{groundNapM:G,ridgeNapM:21.05,eaveNapM:14.35,roofSlopeDeg:49,towerCorniceNapM:22.75,belfryGableNapM:28.1,spireTipNapM:34.25,annexFlatNapM:[10.0,12.05],annexRidgeNapM:14.39,naveM:[24.66,11.66],transeptM:[23.85,11.7],built:'1908-1909',architect:'C. Linzel',rijksmonument:516259,reliwiki:'00413'},
  sources:['https://reliwiki.nl/index.php/Stadskanaal,_Poststraat_30_-_Poststraatkerk','https://monumentenregister.cultureelerfgoed.nl/monumenten/516259',
    'https://commons.wikimedia.org/wiki/Category:Gereformeerde_Kerk_(Stadskanaal)','https://www.openstreetmap.org/way/286574054',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0037100000017199','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
