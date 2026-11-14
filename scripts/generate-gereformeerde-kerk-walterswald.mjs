import {union,hull,prism,rect,writeLandmark,scale,downFaces} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Gereformeerde Kerk Wâlterswâld (Foarwei 27): kerk uit 1922 van architect A. Nauta, op een kruisvormige plattegrond: een
// noordarm met de voorgevel naar de Foarwei, een dwarsschip en een korte zuidarm, alle vier onder even hoge zadeldaken van 54°
// met topgevels, en terzijde voor de voorgevel een vierkante toren met een leien spits met uitgezwenkte voet. Lage aanbouwen:
// een portaal met lessenaarsdak en puntgeveltje voor de voorgevel, een driehoekig portaaltje in de noordwestelijke binnenhoek,
// en aan de zuidkant platte zalen (twee hoogtes) met een smalle lagere strook. Alles is één BAG-pand: 1891100001639963.
// Stelsel: u oost langs de nok van het dwarsschip (RD 1,34° vanaf oost, uit beide nokken in de 3D BAG), v noord langs de nok
// van de noordarm, u = 0 / v = 0 op RD 198180,53 / 589652,93 (snijpunt van de nokken); z boven maaiveld NAP +2,0 (AHN-DTM 1,9..2,1).
const slug='gereformeerde-kerk-walterswald',B=-.3,NAP=2.0,O=[198180.53,589652.93],axis=[.999727,.023385];
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const nap=z=>z-NAP;

// Kruis: nokken NAP +15,38 (AHN-DSM 15,3..15,4, 3D BAG 15,35..15,57), helling 1,38 per m (54°, AHN en 3D BAG 53,7..54,2°).
// Armen 10 m breed (gevels op ±5,0, BAG), dwarsschip u -9,9..9,3 (BAG), noordgevel op v 11,75 (BAG 11,6..11,9), zuidgevel op
// v -7,1 (AHN: einde van de nok, 3D BAG). Goot op ±5,0: NAP +8,48 (3D BAG 8,3..8,9).
const S=1.38,R=nap(15.38),W=5,UW=-9.9,UE=9.3,VN=11.75,VS=-7.1,E=R-S*W;
const NS=[[S,0,R],[-S,0,R]],EW=[[0,S,R],[0,-S,R]];
const north=roofed(rect(-W,-1,W,VN),NS),south=roofed(rect(-W,VS,W,1),NS),transept=roofed(rect(UW,-W,UE,W),EW);
// Bakgoten langs alle langsgevels (foto's: overstek met goot): kraag van 47° tot 0,3 m buiten de muur.
const gut=([a0,a1],[b0,b1],n,E_=E)=>{const p=[],E=E_;for(const [x,y] of [[a0,a1],[b0,b1]])for(const [d,z] of [[-.3,E-.85],[.3,E-.2],[.3,E+.1],[-.3,E+.1]])p.push([x+n[0]*d,y+n[1]*d,z]);return hull(p)};
const gutters=[gut([W,W],[W,VN],[1,0]),gut([-W,W],[-W,VN],[-1,0]),gut([W,-W],[W,VS],[1,0]),gut([-W,-W],[-W,VS],[-1,0]),
  gut([UW,W],[-W,W],[0,1]),gut([W,W],[UE,W],[0,1]),gut([UW,-W],[-W,-W],[0,-1]),gut([W,-W],[UE,-W],[0,-1])];
// Schoorsteen in de zuidwestelijke binnenhoek (foto 2021 uit het zuidwesten, AHN-DSM 13,9 op u -5 / v -5).
const chimney=prism(rect(-5.95,-5.95,-4.95,-4.95),B,nap(13.9));

// Toren (BAG u -5,89..-2,36, v ..15,03; vierkant 3,53 m, 0,9 m buiten de westgevel van de noordarm): schacht met hoeklisenen
// tot NAP +14,0, terugliggende klokkenverdieping met twee galmgaten per zijde, kroonlijst op kraag tot NAP +17,45 en een
// vierkante leien spits met uitgezwenkte voet tot NAP +25,3 (AHN-DSM 24,8 op 0,5 m; foto's: spits 0,57 keer de romp).
const TC=[-4.125,13.265],TH=1.765,TI=TH-.3;
const sq=(r,z)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b])=>[TC[0]+a*r,TC[1]+b*r,z]);
const shaft=prism(rect(TC[0]-TH,TC[1]-TH,TC[0]+TH,TC[1]+TH),B,nap(14.0));
const setback=hull([...sq(TH,nap(13.7)),...sq(TI,nap(14.0))]);
const belfry=prism(rect(TC[0]-TI,TC[1]-TI,TC[0]+TI,TC[1]+TI),nap(13.9),nap(16.95));
const cornice=hull([...sq(TI,nap(16.85)),...sq(TH+.2,nap(17.35)),...sq(TH+.2,nap(17.45))]);
const spire=hull([...sq(TH+.2,nap(17.4)),...sq(TH-.2,nap(17.95)),[TC[0],TC[1],nap(25.3)]]);

// Voorportaal voor de noordgevel (BAG u -2,37..3,26, v ..14,17): lessenaarsdak van 31° van NAP +7,05 tegen de gevel naar
// +5,6 aan de voorkant (AHN-DSM 6,3 op v 13, 5,7 op v 14), met in het midden een puntgeveltje over de ingang (foto's 1990
// en 2022: 2,3 m breed, nok NAP +6,3, AHN 6,0..6,3 op u -0,2).
const LP=.6,porch=roofed(rect(-2.37,VN-.5,3.26,14.17),[[0,-LP,nap(7.05)+LP*VN]]);
const porchEave=gut([-2.37,14.17],[3.26,14.17],[0,1],nap(7.05)-LP*(14.17-VN));
const PC=-.2,portal=roofed(rect(PC-1.15,12.5,PC+1.15,14.3),[[1,0,nap(6.3)-PC],[-1,0,nap(6.3)+PC]]);
// Driehoekig portaaltje in de noordwestelijke binnenhoek (BAG (-7,27, 5,03)..(-4,98, 7,92)), zadeldakje van 40° met de nok
// haaks op de schuine gevel: nok NAP +6,7, goot 5,15 (3D BAG 41°, 5,2..6,6).
const FM=[-6.125,6.475],FD=[.62,.783],FN=[-.783,.62],K=.84,ZR=nap(6.7);
const nwPorch=roofed([[-7.27,5.03],[-4.9,4.9],[-4.98,7.92]].map(([u,v])=>[u,v]),[[-K*FD[0],-K*FD[1],ZR+K*(FD[0]*FM[0]+FD[1]*FM[1])],[K*FD[0],K*FD[1],ZR-K*(FD[0]*FM[0]+FD[1]*FM[1])]]);
// Hoekvulling in de noordoostelijke binnenhoek (BAG (6,67, 4,61)..(4,99, 6,37)): plat, NAP +4,6 (geschat).
const nePorch=prism([[4.9,4.5],[6.67,4.61],[4.99,6.37]],B,nap(4.6));

// Aanbouwen aan de zuidkant (BAG, 3D BAG, AHN): zalen met plat dak NAP +6,3 (u -5..9,43, v -12,07..-5), westelijk deel NAP +5,2
// (u -10,5..-5, v -11,95..-5,2), en een smalle strook NAP +5,45 langs de zuidgevel (u -2,57..8,9, v -13,7..-12,0).
const hall=prism(rect(-5.05,-12.07,9.43,-4.9),B,nap(6.3));
const hallW=prism(rect(-10.5,-11.95,-4.9,-5.1),B,nap(5.2));
const strip=prism(rect(-2.57,-13.7,8.9,-11.9),B,nap(5.45));
// Dakrand van de zalen (foto's uit het zuiden: donkere boeiboord met overstek): 0,25 m buiten de gevel op een kraag van 45°;
// niet aan de zuidkant van het westelijke deel, daar staat het woonhuis ertegenaan.
const edge=(x0,y0,x1,y1,z)=>hull([...[[x0,y0],[x1,y0],[x1,y1],[x0,y1]].map(([x,y])=>[x,y,z-.6]),...[[x0-.25,y0-.25],[x1+.25,y0-.25],[x1+.25,y1+.25],[x0-.25,y1+.25]].flatMap(([x,y])=>[[x,y,z-.35],[x,y,z]])]);
const hallEdge=edge(-5.05,-12.07,9.43,-4.9,nap(6.3)),hallWEdge=edge(-10.5,-11.95,-4.9,-5.1,nap(5.2)).subtract(prism(rect(-11,-13,-4,-11.95),0,9));

let solid=union([north,south,transept,...gutters,chimney,shaft,setback,belfry,cornice,spire,porch,porchEave,portal,nwPorch,nePorch,hall,hallW,strip,hallEdge,hallWEdge]);

// Blinde nissen: c op de gevel, n uitwendige normaal, w breedte, z0..z1 NAP, spitse top (50°).
const niche=(c,n,w,z0,z1,depth=.35)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const dd of [-.3,depth])for(const [s,z] of [[-r,z0],[r,z0],[r,z1-1.2*r],[0,z1],[-r,z1-1.2*r]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
// Rechthoekig venster: bovenkant onder 50° naar binnen, zodat de nis zonder steun print.
const win=(c,n,w,z0,z1,depth=.3)=>{const t=[-n[1],n[0]],r=w/2,pts=[];z0=nap(z0);z1=nap(z1);
  for(const [dd,zt] of [[-.3,z1+.36],[depth,z1-1.2*depth]])for(const [s,z] of [[-r,z0],[r,z0],[r,zt],[-r,zt]])pts.push([c[0]+t[0]*s-n[0]*dd,c[1]+t[1]*s-n[1]*dd,z]);return hull(pts)};
const N_=[0,1],S_=[0,-1],E_=[1,0],W_=[-1,0],cuts=[];
// Noordgevel (foto's 1990, 2022): twee hoge vensters naast de toren boven het portaal.
for(const u of [-1.5,-.6])cuts.push(win([u,VN],N_,.75,7.4,11.4));
// Topgevels van het dwarsschip (foto's uit het noordwesten en zuidwesten: vijf getrapte lichten boven een rij van vijf lage
// vensters); de oostgevel is als de westgevel aangenomen.
const steps=[[-1.6,10.6],[-.8,11.4],[0,12.0],[.8,11.4],[1.6,10.6]];
for(const [u,n] of [[UW,W_],[UE,E_]])for(const [v,top] of steps)cuts.push(win([u,v],n,.55,6.7,top),win([u,v],n,.55,3.6,5.4));
// Zuidgevel boven de zalen: drie getrapte lichten (geschat).
for(const [u,top] of [[-.8,10.6],[0,11.2],[.8,10.6]])cuts.push(win([u,VS],S_,.55,6.9,top));
// Langsgevels van de noordarm (foto 2022 uit het noordwesten): bovenrij van drie vensters, onderrij buiten het portaaltje.
for(const [u,n] of [[-W,W_],[W,E_]]){for(const v of [6.6,8.5,10.4])cuts.push(win([u,v],n,.75,5.7,7.4));for(const v of [8.5,10.4])cuts.push(win([u,v],n,.75,3.0,4.6))}
// Noordgevels van het dwarsschip: twee vensters in de bovenrij.
for(const u of [-8.6,-6.6,6.6,8.2])cuts.push(win([u,W],N_,.75,5.7,7.4));
// Toren: tussen de hoeklisenen (0,6 m breed) liggen de vlakken 0,3 m terug (foto's 2022), met daarin deur en vensters in de
// noordgevel en smalle vensters op de westgevel; twee galmgaten per zijde van de klokkenverdieping.
cuts.push(win([TC[0],TC[1]+TH],N_,TH*2-1.2,2.6,13.4),win([TC[0]-TH,TC[1]],W_,TH*2-1.2,2.6,13.4),win([TC[0]+TH,TC[1]],E_,TH*2-1.2,7.4,13.4));
const TP=TH-.3;
cuts.push(win([TC[0],TC[1]+TP],N_,1.1,2.0,4.6),win([TC[0]-.35,TC[1]+TP],N_,.6,8.6,10.2),win([TC[0]+.35,TC[1]+TP],N_,.6,8.6,10.2),win([TC[0],TC[1]+TP],N_,.6,11.4,12.8));
for(const v of [TC[1]-.4,TC[1]+.4])cuts.push(win([TC[0]-TP,v],W_,.6,8.6,10.2));
cuts.push(win([TC[0]-TP,TC[1]],W_,.6,11.4,12.8));
for(const [c,n] of [[[TC[0],TC[1]+TI],N_],[[TC[0],TC[1]-TI],S_],[[TC[0]-TI,TC[1]],W_],[[TC[0]+TI,TC[1]],E_]]){const t=[-n[1],n[0]];
  for(const s of [-.45,.45])cuts.push(win([c[0]+t[0]*s,c[1]+t[1]*s],n,.65,14.6,16.4))}
// Ingangen: dubbele deur onder het puntgeveltje, venster in het voorportaal, deur in het portaaltje in de noordwesthoek.
cuts.push(niche([PC,14.3],N_,1.5,2.0,4.9),win([2.3,14.17],N_,.9,3.0,4.3),win(FM,FN,1.0,2.0,4.3));
// Zalen: vensters in de oost- en westgevel (foto's uit het zuidwesten).
for(const v of [-7,-9.5])cuts.push(win([9.43,v],E_,1.4,2.9,4.6),win([-10.5,v],W_,1.4,2.9,4.4));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
if(process.argv.includes('--down'))console.log(JSON.stringify(downFaces(solid,B).filter(g=>g.area>.05)));
// Maaiveld: punten 0,6..1 m buiten de gevels rondom (toren, portaal, langs dwarsschip en noordarm, zalen); niet tegen het
// aangebouwde woonhuis aan de zuidwestkant (u -8,5..-2,6, v < -12,1).
const gp=[[-4.1,15.8],[.5,15.1],[4.2,12.3],[5.9,9],[10.1,2],[10.2,-9],[3,-14.5],[-10.2,-12.7],[-11.2,-8],[-10.7,2],[-7.6,6.4],[-6.2,10]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Gereformeerde Kerk Wâlterswâld',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:gp,replacesBuildings:['NL.IMBAG.Pand.1891100001639963'],description:'Kerk uit 1922 (A. Nauta) op een kruisvormige plattegrond met vier even hoge zadeldaken van 54° en topgevels, terzijde voor de noordgevel een vierkante toren met leien spits, voorportaal met puntgeveltje, portaaltje in de noordwesthoek en platte zalen aan de zuidkant; oorsprong op het snijpunt van de nokken, X-as oost langs de nok van het dwarsschip.',realWorld:{groundNapM:NAP,eaveNapM:+(E+NAP).toFixed(2),ridgeNapM:15.38,roofPitchDeg:54,towerCorniceNapM:17.45,spireTopNapM:25.3,porchNapM:[5.6,7.05],hallRoofNapM:[6.3,5.2,5.45],armWidthM:10,transeptLengthM:19.2,lengthM:28.7,built:1922,architect:'A. Nauta'},sources:['https://reliwiki.nl/index.php/W%C3%A2ltersw%C3%A2ld,_Foarwei_27_-_Gereformeerde_Kerk','https://commons.wikimedia.org/wiki/Category:Gereformeerde_kerk,_W%C3%A2ltersw%C3%A2ld','https://commons.wikimedia.org/wiki/File:Grifformearde_tsjerke_fan_W%C3%A2ltersw%C3%A2ld_(2022).jpg','https://commons.wikimedia.org/wiki/File:W%C3%A2ltersw%C3%A2ld,_grifformearde_tsjerke.jpg','https://commons.wikimedia.org/wiki/File:Overzicht_westgevel_met_kerktoren_-_Wouterswoude_-_20345556_-_RCE.jpg','https://www.openstreetmap.org/way/45084064','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1891100001639963','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
