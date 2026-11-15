import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Centrumkerk (tot 2003 Gereformeerde Kerk, zalen "Ons Centrum") Winsum, Hoofdstraat W 36 (gemeente Het Hogeland): kerk uit
// 1870-1871 van G. Schotanus zonder toren, in 2013-2014 (Zilt Architecten) ontdaan van alle aanbouw, naar het westen verlengd
// onder hetzelfde dak en energieneutraal gemaakt. Hoofdzaal met zadeldak (38,6°) en schilden, in het midden een dwarsschip met
// een afgeplat schilddak en afgeschuinde hoeken aan beide uiteinden, een vooruitspringend middendeel (risaliet) met een
// afgeknotte topgevel en zinken kap in de oostgevel aan het plein, platte bouwdelen naast het dwarsschip en een platte
// aanbouw van twee lagen aan de zuidwestkant (verbouwing 2013). Alles is BAG-pand 0053100000005569 (BAG-bouwjaar 1924).
// De kerk staat op de rand van de wierde: plein en straat aan de oost- en noordkant liggen op NAP +3,7..4,4, de zuid- en
// westkant op NAP +1,8..2,0 (AHN-DTM). Het model staat op het lage maaiveld (G = NAP +1,8); de onderste 2 m van de oostgevel
// verdwijnt in het plein, zoals in het echt (souterrain met de jeugdsoos aan de lage kant).
// Stelsel: u langs de nok naar het oosten (RD 5,95° vanaf oost: BAG-gevels 5,93..6,03°, nok in 3D BAG 5,4°, AHN 5,2°), v haaks
// naar het noorden; (u, v) = (0, 0) op RD 230150 / 594360. Oorsprong van het model op de kruising van schip en dwarsschip
// (u, v) = (4,35, 3,37). Alle hoogtes hieronder in m NAP; het model schuift aan het eind G omlaag.
const slug='centrumkerk-winsum',B=-.3,G=1.8,TH=5.95*Math.PI/180,RD0=[230150,594360],U0=4.35,V0=3.37;
const O=[+(RD0[0]+U0*Math.cos(TH)-V0*Math.sin(TH)).toFixed(3),+(RD0[1]+U0*Math.sin(TH)+V0*Math.cos(TH)).toFixed(3)];
const axis=[+Math.cos(TH).toFixed(6),+Math.sin(TH).toFixed(6)];
const BASE=G+B;
const roofed=(poly,planes,z=30)=>{let s=prism(poly,BASE,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};

// Hoofdzaal (BAG): u -14,6 (westgevel, 2013) .. 16,95 (oostgevel), v -2,33 .. 9,07. Nok NAP +15,7 op v 3,37 (AHN-DSM 15,55..15,7,
// 3D BAG 15,81), dakvlakken 38,5° (3D BAG 38,6°), goot op de muur NAP +11,2 (AHN 11,2). Westschild 55° (3D BAG 55,0°, AHN: nok
// tot u -11,5), oostschild 47° (3D BAG 46,6..47,4°) tot achter het risaliet.
const UW=-14.6,UE=16.95,VS=-2.33,VN=9.07,VC=(VS+VN)/2,R=15.7,S=.795,E=R-S*(VN-VC),SW=1.43,SE=1.07;
const hallPlanes=[[0,S,R-S*VC],[0,-S,R+S*VC],[SW,0,E-SW*UW],[-SE,0,E+SE*UE]];
const hall=roofed(rect(UW,VS,UE,VN),hallPlanes);

// Dwarsschip: u 0,3 .. 8,4, v -5,33 (zuidgevel) .. 12,05 (noordgevel), 3 m buiten de zaalmuren, met afgeschuinde hoeken van
// 1,5 m aan beide uiteinden (BAG-hoek noordwest, luchtfoto, foto's 2008). Goot NAP +11,15, zijvlakken 49° (AHN 1,0..1,2 per m),
// kopse en schuine vlakken 42° (3D BAG 41,3..44,3°), afgeplat op NAP +13,9 (AHN 13,8..14,0 over 3 m breed, 3D BAG 13,86 en
// 13,75..14,0); het platte deel loopt dwars over het schip tot het de hoofdkap raakt.
const T0=0.3,T1=8.4,TS=-5.33,TN=12.05,C=1.5,ET=11.15,TTOP=13.9,SS=1.15,SK=.9;
const tPoly=[[T0,TS+C],[T0+C,TS],[T1-C,TS],[T1,TS+C],[T1,TN-C],[T1-C,TN],[T0+C,TN],[T0,TN-C]];
const edgePlanes=(poly,eave,slopeOf)=>poly.map((p,i)=>{const q=poly[(i+1)%poly.length],dx=q[0]-p[0],dy=q[1]-p[1],L=Math.hypot(dx,dy),n=[dy/L,-dx/L],s=slopeOf(n);
  return [-s*n[0],-s*n[1],eave+s*(n[0]*p[0]+n[1]*p[1])]});
// tPoly loopt linksom, dus (dy, -dx) is de uitwendige normaal.
const tPlanes=edgePlanes(tPoly,ET,n=>Math.abs(n[0])>.99?SS:SK);
const transept=roofed(tPoly,tPlanes,TTOP);

// Platte bouwdelen naast de oostkant van het dwarsschip (3D BAG NAP +10,06, AHN 10,0..10,1; foto 2018: lagere witte lijst).
const flatN=prism([[T1-.1,VN-.1],[9.9,VN-.1],[9.9,11.5],[9.3,TN],[T1-.1,TN]],BASE,10.1);
const flatS=prism([[T1-.1,VS+.1],[9.98,VS+.1],[9.98,-4.72],[9.35,TS],[T1-.1,TS]],BASE,10.1);
// Platte aanbouw van twee lagen aan de zuidwestkant (verbouwing 2013): BAG u -14,6 .. 2,2 (2,62 aan de zuidkant), v -9,4 .. VS;
// dak NAP +8,3 (3D BAG 8,15..8,41, AHN 8,2..8,4).
const AN=8.3,annexRects=[[UW,-9.4,2.2,VS+.1],[2.1,-9.35,2.62,-8.89]];
const annex=union(annexRects.map(([a,b,c,d])=>prism(rect(a,b,c,d),BASE,AN)));

// Risaliet in de oostgevel (BAG v 1,27 .. 5,62, 0,6 m voor de gevel): afgeknotte topgevel, schouders van 45° vanaf NAP +13,2 naar
// een vlakke top van 1,6 m op NAP +14,55 (3D BAG 14,12..14,50, AHN 14,4..14,6; foto 2018), met een zinken kap die doorloopt tot in
// het oostschild.
const RV0=1.27,RV1=5.62,RU=17.54,RS=13.2,RT=14.55,RW=(RV1-RV0-1.6)/2;
const rProf=[[RV0,BASE],[RV1,BASE],[RV1,RS],[RV1-RW,RT],[RV0+RW,RT],[RV0,RS]];
const risalit=hull([13.0,RU].flatMap(u=>rProf.map(([v,z])=>[u,v,z])));
// Grijze gebosseerde pilasters aan weerszijden van het risaliet tot NAP +8,0 (foto 2018: tot boven de deur), 0,25 m voor de
// gevel met een schuine kop van 45°.
const pil=(v0,v1)=>hull([...rect(RU-.1,v0,RU+.25,v1).map(([u,v])=>[u,v,BASE]),...rect(RU-.1,v0,RU+.25,v1).map(([u,v])=>[u,v,7.75]),...rect(RU-.1,v0,RU,v1).map(([u,v])=>[u,v,8.0])]);
const pilasters=[pil(RV0,RV0+.9),pil(RV1-.9,RV1)];
// Grijze plint langs de oostgevel naast het risaliet tot NAP +5,6 (foto 2018), 0,2 m voor de gevel met een kraag van 45°.
const plinth=(v0,v1)=>hull([...rect(UE-.1,v0,UE+.2,v1).map(([u,v])=>[u,v,BASE]),...rect(UE-.1,v0,UE+.2,v1).map(([u,v])=>[u,v,5.4]),...rect(UE-.1,v0,UE,v1).map(([u,v])=>[u,v,5.6])]);
const plinths=[plinth(VS,RV0),plinth(RV1,VN)];

// Witte bakgoten en lijsten: kraag van 47° tot 0,35 m buiten de muur langs alle goten (foto's 2008 en 2018).
const gut=([a0,a1],[b0,b1],n,e)=>{const p=[];for(const [x,y] of [[a0,a1],[b0,b1]])for(const [d,z] of [[-.3,e-.85],[.35,e-.2],[.35,e+.1],[-.3,e+.1]])p.push([x+n[0]*d,y+n[1]*d,z]);return hull(p)};
const N_=[0,1],S_=[0,-1],E_=[1,0],W_=[-1,0],D=Math.SQRT1_2;
const gutters=[
  gut([UW,VN],[T0+.4,VN],N_,E),gut([T1-.4,VN],[UE,VN],N_,E),gut([UW,VS],[T0+.4,VS],S_,E),gut([T1-.4,VS],[UE,VS],S_,E),
  gut([UW,VS],[UW,VN],W_,E),gut([UE,VS],[UE,RV0],E_,E),gut([UE,RV1],[UE,VN],E_,E),
  // dwarsschip: alleen buiten de zaal
  gut([T0,VN-.4],[T0,TN-C],W_,ET),gut([T0,TN-C],[T0+C,TN],[-D,D],ET),gut([T0+C,TN],[T1-C,TN],N_,ET),gut([T1-C,TN],[T1,TN-C],[D,D],ET),gut([T1,TN-C],[T1,VN-.4],E_,ET),
  gut([T0,VS+.4],[T0,TS+C],W_,ET),gut([T0,TS+C],[T0+C,TS],[-D,-D],ET),gut([T0+C,TS],[T1-C,TS],S_,ET),gut([T1-C,TS],[T1,TS+C],[D,-D],ET),gut([T1,TS+C],[T1,VS+.4],E_,ET),
  // platte bouwdelen en aanbouw: lijst op de dakrand
  gut([T1,TN],[9.3,TN],N_,10.1),gut([9.9,VN],[9.9,11.5],E_,10.1),gut([T1,TS],[9.35,TS],S_,10.1),gut([9.98,VS],[9.98,-4.72],E_,10.1),
  gut([UW,-9.4],[2.62,-9.35],S_,AN),gut([UW,-9.4],[UW,VS],W_,AN),gut([2.2,-8.89],[2.2,TS],E_,AN),
];

let solid=union([hall,transept,flatN,flatS,annex,risalit,...pilasters,...plinths,...gutters]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP; rondboog als spitse top (50°), rechthoekig venster
// met een bovenkant onder 50° naar binnen, zodat de nis zonder steun print.
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const win=(c,n,w,z0,z1,depth=.3)=>{const t=[-n[1],n[0]],r=w/2,pts=[];
  for(const [dd,zt] of [[-.3,z1+.36],[depth,z1-1.2*depth]])for(const [s,z] of [[-r,z0],[r,z0],[r,zt],[-r,zt]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const cuts=[];
// Oostgevel (foto 2018): hoge rondboogvensters naast het risaliet, deur met rondboog en hoog venster in het risaliet.
cuts.push(niche([UE,(VS+RV0)/2],E_,1.5,5.8,9.9),niche([UE,(RV1+VN)/2],E_,1.5,5.8,9.9));
cuts.push(niche([RU,(RV0+RV1)/2],E_,1.4,4.4,7.2),niche([RU,(RV0+RV1)/2],E_,1.4,9.2,12.9));
// Noord- en zuidgevel van de zaal oostelijk van het dwarsschip: twee hoge rondboogvensters (foto 2018 noordkant; zuidkant
// gespiegeld, foto's 2008).
for(const u of [11.4,15.3])cuts.push(niche([u,VN],N_,1.3,5.0,9.9),niche([u,VS],S_,1.3,5.0,9.9));
// Westelijk deel (verlengd in 2013): drie rondboogvensters in de noordgevel, twee in de westgevel (geschat, geen foto).
for(const u of [-11.6,-7.6,-3.6])cuts.push(niche([u,VN],N_,1.3,5.0,9.9));
for(const v of [.6,6.2])cuts.push(niche([UW,v],W_,1.3,5.0,9.9));
// Dwarsschip: groot rondboogvenster in elke kopgevel en een smaller venster in elke schuine hoek (foto's 2008).
for(const [v,n,dz] of [[TN,N_,5.6],[TS,S_,5.0]]){cuts.push(niche([(T0+T1)/2,v],n,1.6,dz,10.2));
  const sg=Math.sign(n[1]);for(const su of [-1,1])cuts.push(niche([su<0?T0+C/2:T1-C/2,v-sg*C/2],[su*D,sg*D],.9,dz+.4,9.9))}
// Platte aanbouw: twee lagen rechthoekige vensters in de zuid- en westgevel (geschat).
for(const u of [-12,-8,-4,0])for(const [z0,z1] of [[2.6,4.4],[5.4,7.3]])cuts.push(win([u,-9.4],S_,1.8,z0,z1));
for(const [z0,z1] of [[2.6,4.4],[5.4,7.3]])cuts.push(win([UW,-5.9],W_,1.8,z0,z1));
solid=solid.subtract(union(cuts)).translate([-U0,-V0,-G]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels rondom; de laagste (zuid- en westkant, AHN-DTM 1,8..2,0) bepaalt de hoogte.
const gp=[[-15.4,0],[-15.4,6.5],[-15.4,-6],[-10,-10.2],[-2,-10.2],[5,-6.2],[13,-3.2],[17.9,-1],[18.4,3.4],[17.9,8],[12,9.9],[4.35,12.9]].map(([u,v])=>[+(u-U0).toFixed(2),+(v-V0).toFixed(2)]);
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Centrumkerk Winsum',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.0053100000005569'],description:'Kerk zonder toren uit 1870-1871 (G. Schotanus), in 2013-2014 verlengd en energieneutraal verbouwd: zadeldak van 38,5° met schilden, dwarsschip met afgeplat schilddak en afgeschuinde hoeken, risaliet met afgeknotte topgevel aan het plein, platte aanbouw aan de zuidwestkant; staat op de rand van de wierde, model op het lage maaiveld (NAP +1,8); oorsprong op de kruising, X-as oost langs de nok.',realWorld:{groundNapM:G,plazaNapM:3.9,eaveNapM:+E.toFixed(2),ridgeNapM:R,roofPitchDeg:+(Math.atan(S)*180/Math.PI).toFixed(1),transeptTopNapM:TTOP,risalitTopNapM:RT,annexRoofNapM:AN,hallM:[+(UE-UW).toFixed(2),+(VN-VS).toFixed(2)],transeptM:[T1-T0,+(TN-TS).toFixed(2)],built:1871,rebuilt:2014,architect:'G. Schotanus; verbouwing Zilt Architecten'},sources:['https://reliwiki.nl/index.php/Winsum,_Hoofdstraat_Winsum_36_-_Centrumkerk','https://pgwh.nl/wp-content/uploads/2025/05/20250320-Korte-achtergrond-info-Centrumkerk-Winsum-energieneutraal.pdf','https://commons.wikimedia.org/wiki/File:Winsum_-_Centrumkerk.jpg','https://www.openstreetmap.org/way/270976568','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0053100000005569','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
