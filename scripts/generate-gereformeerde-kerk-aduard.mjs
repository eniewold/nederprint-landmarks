import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Gereformeerde Kerk (sinds de PKN Rehobothkerk) Aduard, Burgemeester Seinenstraat 58 (gemeente Westerkwartier): kruiskerk uit
// 1913-1914 van Y. van der Veen, uitgebreid in 1939-1940 (gevelsteen "Rehoboth 1940" boven de ingang). Schip met zadeldak van
// 47,7° en een trapsgewijs getande voorgevel met hoekpijlers; een vierkante toren midden in de voorgevel met een witte,
// per zijde opgezwaaide kroonlijst en een vierzijdige leien naaldspits met uitgezwaaide voet; dwarsarmen met een
// halfzeshoekige sluiting (zijden van 5,66 m) onder een driezijdig schild; achter het schip een lager blok met een afgeknot
// zadeldak en een platte zaal (1939); lage platte aanbouwen met witte boeiboorden naast de voorgevel en aan de zuidoostkant.
// Alles is BAG-pand 0056100000004281.
// Stelsel: u langs de nok van het schip naar achteren (RD 26,8° vanaf oost: dakvlaknormalen in de 3D BAG en de BAG-gevels),
// v haaks naar het noordwesten; (u, v) = (0, 0) op RD 226551,0 / 586164,0. De oorsprong van het model ligt op de kruising van
// de nokken (u, v) = (0,8, -0,16); z boven NAP +2,10 (AHN-DTM rondom 2,05..2,4, 3D BAG-maaiveld 2,07).
const slug='gereformeerde-kerk-aduard',B=-.3,G=2.1,U0=.8,V0=-.16,O=[226551.786,586164.218],axis=[.892586,.450878];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-G;
// Dakvlak dat vanaf een gevellijn P->Q (binnenkant links) met helling s oploopt vanaf goothoogte E.
const edgePlane=([pu,pv],[qu,qv],E,s)=>{const du=qu-pu,dv=qv-pv,L=Math.hypot(du,dv),a=-s*dv/L,b=s*du/L;return [a,b,E-a*pu-b*pv]};

// Schip (BAG, 3D BAG): u -10,8 (voorgevel) .. 9,8 (achtergevel), v -5,55 .. 5,5. Nok op v -0,16, NAP +14,47 (3D BAG 14,45..14,48,
// AHN-DSM 14,2..14,4); helling 1,10 per m (47,7°, 3D BAG-vlakken 146 en 148), goot NAP +8,4..8,5.
const S=1.10,R=nap(14.47),VC=-.16,UF=-10.8,UR=9.8,VS=-5.55,VN=5.5;
const side=(d=0)=>[[0,S,R+d-S*VC],[0,-S,R+d+S*VC]];
const nave=roofed(rect(UF,VS,UR,VN),side());
// Dwarsarmen: zadeldak haaks op het schip (nok op u 0,81, NAP +14,48, helling 1,12) dat aan beide kanten eindigt in een
// halve zeshoek met zijden van 5,66 m rond het midden (0,8, -5,65) en (0,8, 5,3) op de lijn van de schipgevels (BAG-hoeken
// (-2,12, -10,52), (3,51, -10,61), (6,45, -6,18), (6,6, 5,55), (3,67, 10,18), (-1,77, 10,19), (-3,02, 8,31); 3D BAG-schildvlakken
// 128..137 met helling 1,09..1,14). Goot van de zeshoek NAP +8,13 (3D BAG 8,05..8,31).
const UT=.81,ST=1.12,ET=nap(8.13),SH=1.11,RAD=5.66,HS=RAD*Math.sqrt(3)/2;
const hexS=[[UT-RAD,-5.65],[UT-RAD/2,-5.65-HS],[UT+RAD/2,-5.65-HS],[UT+RAD,-5.65]];
const hexN=[[UT+RAD,5.3],[UT+RAD/2,5.3+HS],[UT-RAD/2,5.3+HS],[UT-RAD,5.3]];
const hexPlanes=[];for(const h of [hexS,hexN])for(let i=0;i<3;i++)hexPlanes.push(edgePlane(h[i],h[i+1],ET,SH));
const transept=roofed([...hexS,...hexN],[[ST,0,R-ST*UT],[-ST,0,R+ST*UT],...hexPlanes]);

// Toren midden in de voorgevel (BAG u -11,84 .. , v -1,61 .. 1,64; 1 m voor de gevel), vierkant van 3,25 m. Romp tot NAP +17,95
// (witte band onder de kroonlijst: foto's 2013 en 2016), kroonlijst 0,35 m uit op een kraag van 45° tot NAP +18,55, per zijde
// opgezwaaid tot NAP +19,05 in het midden. Vierzijdige naaldspits met uitgezwaaide voet tot NAP +26,0 (AHN-DSM 25,9; de
// windvaan erop is weggelaten).
const TU0=-11.85,TU1=-8.6,TV0=-1.62,TV1=1.63,TC=[(TU0+TU1)/2,(TV0+TV1)/2],TH=(TU1-TU0)/2,TS=nap(17.95),TK=nap(18.55),CO=.35;
const sq=(h,z)=>[[TC[0]-h,TC[1]-h,z],[TC[0]+h,TC[1]-h,z],[TC[0]+h,TC[1]+h,z],[TC[0]-h,TC[1]+h,z]];
const tower=prism(rect(TU0,TV0,TU1,TV1),B,TS);
const cornice=hull([...sq(TH,TS-.05),...sq(TH+CO,TS+CO),...sq(TH+CO,TK)]);
const gablets=[];for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const tx=-dy,ty=dx,o=TH+CO,p=[];
  for(const d of [o,o-.7])for(const [s,z] of [[-o,TK-.1],[o,TK-.1],[0,nap(19.05)]])p.push([TC[0]+dx*d+tx*s,TC[1]+dy*d+ty*s,z]);gablets.push(hull(p))}
const spire=hull([...sq(TH+CO-.05,TK-.05),...sq(TH-.1,nap(19.45)),[TC[0],TC[1],nap(26.0)]]);

// Trapsgewijs getande voorgevel: vijf treden per kant van de goot naar de toren (foto's 2016: 5 treden), elk 0,79 m breed en
// 0,87 m hoog (de helling van het dak), tot een trede boven het dakvlak; muur 0,5 m dik.
const steps=[];const NS=5;for(const sgn of [-1,1]){const vEdge=sgn<0?VS:VN,vTower=sgn<0?TV0:TV1,run=Math.abs(vEdge-vTower)/NS,rise=run*S,eave=R-S*Math.abs(vEdge-VC);
  for(let i=0;i<NS;i++){const vo=vEdge-sgn*i*run;steps.push(prism(rect(UF,Math.min(vo,vTower),UF+.5,Math.max(vo,vTower)),B,eave+(i+1)*rise))}}
// Hoekpijlers van de voorgevel, 0,9 m in het vierkant, tot NAP +9,9 (foto's 2013 en 2016: 1,3 m boven de goot).
const piers=[prism(rect(UF-.15,VS-.15,UF+.75,VS+.75),B,nap(9.9)),prism(rect(UF-.15,VN-.75,UF+.75,VN+.15),B,nap(9.9))];

// Achter het schip (3D BAG-vlakken 141, 142, 147; AHN-DSM 11,7..11,8): lager blok u 9,8 .. 12,75, v -3,25 .. 2,8, goten NAP +9,4,
// dakvlakken van 47° afgeknot op een plat dak NAP +11,77. Daarachter de platte zaal uit 1939 (u tot 20,1, dak NAP +6,58) en aan
// de zuidoostkant een platte aanbouw (dak NAP +5,39).
const RB=nap(9.4);
const rearBlock=roofed(rect(UR-.1,-3.25,12.75,2.8),[[0,S,RB+S*3.25],[0,-S,RB+S*2.8],[0,0,nap(11.77)]]);
const hall=prism(rect(UR-.1,-2.5,20.1,5.3),B,nap(6.58));
const seAnnex=prism([[6.0,-6.17],[9.66,-6.17],[9.66,-5.88],[14.0,-5.88],[14.0,-2.5],[UR-.1,-2.5],[UR-.1,-5.5],[6.0,-5.5]],B,nap(5.39));
// Lage platte aanbouwen naast de voorgevel (BAG u -9,5 .. -3,5, tot v -8,4 en 8,3; 3D BAG-dak NAP +5,05).
const A=nap(5.05);
const lowS=prism(rect(-9.5,-8.4,-3.5,VS+.05),B,A),lowN=prism(rect(-9.5,VN-.05,-3.5,8.3),B,A);
// Witte boeiboorden: 0,25 m buiten de gevel op een kraag van 45°.
const edge=(poly,z,o=.25)=>{const c=[poly.reduce((s,p)=>s+p[0],0)/poly.length,poly.reduce((s,p)=>s+p[1],0)/poly.length];
  const grow=([x,y])=>[x+Math.sign(x-c[0])*o,y+Math.sign(y-c[1])*o];
  return hull([...poly.map(([x,y])=>[x,y,z-.6]),...poly.flatMap(p=>{const [x,y]=grow(p);return [[x,y,z-o-.1],[x,y,z]]})])};
const edges=[edge(rect(-9.5,-8.4,-3.5,VS),A),edge(rect(-9.5,VN,-3.5,8.3),A),edge(rect(UR,-2.5,20.1,5.3),nap(6.58)),edge(rect(UR,-5.88,14.0,-2.5),nap(5.39))];

// Dakkapelletjes met een wit galmbord, een op elk dakvlak van het schip bij de toren (luchtfoto: u -6,1; foto's 2009 en 2016):
// 1,3 m breed, voorkant 3,1 m uit de nok, zijwanden 0,5 m en top 1,2 m boven het dakvlak.
const dormer=(u,sd)=>{const vf=VC+sd*3.1,zf=R-S*3.1,zt=zf+1.2,vb=VC+sd*(R-zt)/S;
  return hull([[u-.65,vf,zf-.6],[u+.65,vf,zf-.6],[u-.65,vf,zf+.5],[u+.65,vf,zf+.5],[u,vf,zt],[u,vb,zt],[u,vb,zt-1.0]])};

let solid=union([nave,transept,tower,cornice,...gablets,spire,...steps,...piers,rearBlock,hall,seAnnex,lowS,lowN,...edges,dormer(-6.1,-1),dormer(-6.1,1)]);

// Blinde nissen (c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP): rondboogvensters als spitse top (50°), zodat de
// nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const W_=[-1,0],E_=[1,0],N_=[0,1],S_=[0,-1],cuts=[];
// Toren: rondboogdeur met bovenlicht, gekoppeld tweelichtvenster, enkel venster (foto's 2016), galmgat op elke zijde.
cuts.push(niche([TU0,TC[1]],W_,1.8,2.15,5.4),niche([TU0,TC[1]-.5],W_,.8,8.3,11.0),niche([TU0,TC[1]+.5],W_,.8,8.3,11.0),niche([TU0,TC[1]],W_,.9,12.4,14.8));
for(const [c,n] of [[[TU0,TC[1]],W_],[[TU1,TC[1]],E_],[[TC[0],TV0],S_],[[TC[0],TV1],N_]])cuts.push(niche(c,n,.8,16.5,17.5,.3));
// Voorgevel: twee gekoppelde rondboogvensters aan elke kant van de toren (foto's 2016).
for(const vc of [-3.45,3.45])for(const d of [-.55,.55])cuts.push(niche([UF,vc+d],W_,.85,4.3,7.6));
// Zijgevels van het schip boven de lage aanbouwen: gekoppeld venster (foto 2016 zuidkant; noordkant geschat).
for(const [vv,n] of [[VS,S_],[VN,N_]])for(const d of [-.55,.55])cuts.push(niche([-7.0+d,vv],n,.85,5.5,8.0,.3));
// Dwarsarmen: een hoog rondboogvenster in elke schuine zijde, voorbij de lage aanbouwen naar de kop geschoven, en twee in de
// kopse zijde (foto's 2016; kopse kant geschat).
for(const h of [hexS,hexN])for(let i=0;i<3;i++){const [p,q]=[h[i],h[i+1]],du=q[0]-p[0],dv=q[1]-p[1],L=Math.hypot(du,dv),n=[dv/L,-du/L],t=[.65,.5,.35][i],m=[p[0]+du*t,p[1]+dv*t];
  if(i===1)for(const d of [-.7,.7])cuts.push(niche([m[0]+du/L*d,m[1]+dv/L*d],n,.9,3.2,7.4));else cuts.push(niche(m,n,1.0,3.2,7.4))}
solid=solid.subtract(union(cuts)).translate([-U0,-V0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels rondom (straat voor de toren, tuinen en paden langs de zijkanten en achter).
const gp=[[-12.7,0],[-11.6,-4.2],[-11.6,4.2],[-6.5,-9.2],[.8,-11.4],[5.4,-9.6],[12,-6.8],[-6.5,9.1],[.8,11.0],[5.4,9.3],[12,6.1],[20.9,1.5]].map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Gereformeerde Kerk (Rehobothkerk) Aduard',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0056100000004281'],description:'Kruiskerk uit 1914 (Y. van der Veen), uitgebreid in 1939-1940: zadeldak van 47,7° met trapsgewijs getande voorgevel en hoekpijlers, vierkante toren midden in de voorgevel met witte opgezwaaide kroonlijst en vierzijdige naaldspits, dwarsarmen met halfzeshoekige sluiting onder een driezijdig schild, dakkapelletjes, lager achterblok met afgeknot dak, platte zaal en lage aanbouwen met witte boeiboorden; oorsprong op de kruising van de nokken, X-as oostnoordoost langs de nok van het schip (van de voorgevel naar achteren).',realWorld:{groundNapM:G,naveRidgeNapM:14.47,naveEaveNapM:8.45,roofPitchDeg:47.7,transeptEaveNapM:8.13,transeptApseSideM:RAD,towerCorniceNapM:18.55,spireTopNapM:26.0,rearBlockRoofNapM:11.77,hallRoofNapM:6.58,annexRoofNapM:[5.05,5.39],built:1914,extended:1940,architect:'Y. van der Veen'},sources:['https://reliwiki.nl/index.php/Aduard,_Burgemeester_Seinenstraat_58_-_Rehobothkerk','https://commons.wikimedia.org/wiki/File:Aduard,_de_gereformeerde_kerk_foto5_2013-08-04_16.32.jpg','https://commons.wikimedia.org/wiki/File:Aduard,_straatzicht_met_twee_kerken_foto5_2013-08-04_16.29.jpg','https://www.openstreetmap.org/way/278845034','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0056100000004281','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
