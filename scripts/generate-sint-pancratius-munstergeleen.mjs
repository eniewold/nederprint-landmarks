// Sint-Pancratiuskerk, Munstergeleen (Sittard-Geleen).
// Expressionistische driebeukige bakstenen kruiskerk van Nic. Ramakers (1924-1925): schip onder één steil
// zadeldak met smalle, lage zijbeuken onder lessenaarsdaken, een dwarsschip met een knik in de dakvoet,
// een koor met driezijdige sluiting en een lage kooromgang, een laag portaal over de hele voorgevel en
// rechts van de voorgevel een vierkante toren met klokkenverdieping en een steile vierzijdige spits
// (tentdak). Aan de noordoostzijde een laag tussenlid naar het huis aan de straatkant (zelfde BAG-pand).
// Bouwstelsel (u, v): u langs de as van de voorgevel naar het koor (noordoost, 45,66 graden linksom van
// RD-oost, gemeten aan de BAG-gevels en de nok), v naar het noordwesten; oorsprong op de as van het
// schip (v = 0 onder de nok), 0,3 m voor de westwand van het dwarsschip; z = 0 op NAP +57,2 m (AHN-maaiveld rond de kerk 57,5-58,0 m, aan de
// straatkant bij het huis 56,6 m).
// Maten uit BAG (contour), 3D BAG en AHN dsm_05m/dtm_05m (nokken, goten, dakhellingen, toren, spits)
// en foto's (geledingen van de toren, vensters, portaal, steunberen, dakkapellen).
import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='sint-pancratius-munstergeleen',B=-1.4;
const TH=45.66*Math.PI/180,EX=[Math.cos(TH),Math.sin(TH)];
// RD van (u, v) = (0, 0): BAG-stelsel (188455, 331705) plus -5,3 m langs v
const O=[188458.791,331701.296];
// z <= a u + b v + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z=60)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// dakvlak dat op de rand door (pu,pv) met buitennormaal (nu,nv) op hoogte e ligt en met helling s naar binnen stijgt
const face=(nu,nv,pu,pv,e,s)=>[-s*nu,-s*nv,e+s*(pu*nu+pv*nv)];
const unit=(a,b)=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const edgeFace=(p,q,e,s)=>{const [nu,nv]=unit(q[1]-p[1],-(q[0]-p[0]));return face(nu,nv,p[0],p[1],e,s)};
// blinde nis met spitse top in een gevel: c op het geveloppervlak, n buitennormaal
const niche=([cu,cv],[nu,nv],w,z0,z1,depth=.35)=>{[nu,nv]=unit(nu,nv);const r=w/2,t=[-nv,nu],p=[];for(const [a,z] of [[-r,z0],[r,z0],[r,z1-1.1*r],[-r,z1-1.1*r],[0,z1]])for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// profiel (d, z) loodrecht op een gevel, breedte w langs de gevel: steunberen, lisenen
const profile=([cu,cv],[nu,nv],w,pts)=>{[nu,nv]=unit(nu,nv);const t=[-nv,nu],p=[];for(const a of [-w/2,w/2])for(const [d,z] of pts)p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
const sq=(cu,cv,h,z)=>[[cu-h,cv-h,z],[cu+h,cv-h,z],[cu+h,cv+h,z],[cu-h,cv+h,z]];

// Schip: voorgevel u -25,8, oostgevel u 17,5 (daarachter het smallere koor); muren v ±7,2, nok 20,1 m
// (NAP 77,3), dakvlakken 1,27 (51,8 graden, 3D BAG), goot 10,96 m.
const NW=7.2,RIDGE=20.1,NS=1.27;
const nave=roofed(rect(-25.8,-NW,17.5,NW),[[0,-NS,RIDGE],[0,NS,RIDGE]]);
// Dwarsschip: u 0,3..9,6, v ±12,2, nok 16,5 m langs v; dakvlakken 1,2 met een geknikte voet (0,62 over de
// onderste 1,5 m, AHN), goot 11,8 m; topgevels aan beide einden.
const TC=4.95,TR=16.5;
const tpoly=rect(.3,-12.2,9.6,12.2);
const transept=union([roofed(tpoly,[[1.2,0,TR-1.2*TC],[-1.2,0,TR+1.2*TC]]),roofed(tpoly,[[.62,0,14.673-.62*TC],[-.62,0,14.673+.62*TC]])]);
// Koor: u 17,5..21,5 tussen muren v ±5,9, driezijdige sluiting tot u 24,5 (eindvlak v ±2,7); nok 18,45 m,
// goot 11,9 m, dakvlakken en schilden 1,11 (AHN).
const CE=11.9,CS=1.11;
const choirPoly=[[17.0,-5.9],[21.5,-5.9],[24.5,-2.7],[24.5,2.7],[21.5,5.9],[17.0,5.9]];
const choirPlanes=[[0,-CS,CE+CS*5.9],[0,CS,CE+CS*5.9]];
for(const [a,b] of [[1,2],[2,3],[3,4]])choirPlanes.push(edgeFace(choirPoly[a],choirPoly[b],CE,CS));
const choir=roofed(choirPoly,choirPlanes);
// Hoge travee tussen voorgevel en toren aan de zuidoostzijde: u -25,8..-21,0, dwars zadeldak met nok
// 14,9 m op u -23,4 die in het schipdak loopt (3D BAG), goot 11,2 m.
const bay=roofed(rect(-25.8,-9.6,-21.0,-5),[[1.54,0,14.9+1.54*23.4],[-1.54,0,14.9-1.54*23.4]]);

// Lage delen onder lessenaarsdaken (goot 3,5 m, 3D BAG): zijbeuken tot v ±9,5, portaal voor de hele
// voorgevel (u -27,5..-25,8) met een schild aan de noordwestkant, omgangen om de dwarsschiparmen
// (tot u -2,9 en 12,67, v ±14,25), langs het koor aan de zuidoostzijde en om de koorsluiting.
const lowSE=roofed(rect(-21.0,-9.5,.3,-NW+.05),[[0,.87,3.5+.87*9.5]]);
const lowNW=roofed(rect(-25.8,NW-.05,.3,9.5),[[0,-.87,3.5+.87*9.5]]);
const porch=roofed(rect(-27.5,-9.6,-25.7,9.5),[[.94,0,3.53+.94*27.5],[0,-.94,3.53+.94*9.5]]);
const armRing=(s)=>roofed(rect(-2.9,s>0?NW-.05:-14.25,12.67,s>0?14.25:-NW+.05),[[.68,0,3.5+.68*2.9],[-.66,0,3.55+.66*12.67],[0,-s*.91,3.5+.91*14.25]]);
const choirSE=roofed(rect(9.5,-9.5,19.25,-5.6),[[0,.87,3.5+.87*9.5],[-.8,0,3.5+.8*19.25]]);
const ambPoly=[[17.5,-6.9],[21.52,-6.9],[25.58,-2.85],[25.58,2.85],[21.41,6.95],[17.5,6.95]];
const ambPlanes=[];for(let k=0;k<5;k++)ambPlanes.push(edgeFace(ambPoly[k],ambPoly[k+1],3.45,.8));
const ambulatory=roofed(ambPoly,ambPlanes);

// Toren: u -28,07..-21,07, v -16,54..-9,54 (BAG); schacht tot de kroonlijst op 28,2 m met verdiepte
// velden tussen hoeklisenen, klokkenverdieping (iets ingesprongen, kraagband, drie galmgaten per zijde)
// tot de kroonlijst op 32,0 m, vierzijdige spits (78 graden) tot 47,3 m (NAP 104,5; AHN), dakkapelletjes
// in de spits.
const TU=-24.57,TV=-13.04,TH2=3.5;
const tower=union([
  prism(rect(TU-TH2,TV-TH2,TU+TH2,TV+TH2),B,27.75),
  hull([...sq(TU,TV,TH2,27.6),...sq(TU,TV,TH2+.3,27.9),...sq(TU,TV,TH2+.3,28.25)]),
  prism(rect(TU-3.3,TV-3.3,TU+3.3,TV+3.3),28.2,31.4),
  hull([...sq(TU,TV,3.3,28.85),...sq(TU,TV,3.5,29.05),...sq(TU,TV,3.5,29.6),...sq(TU,TV,3.3,29.6)]),
  hull([...sq(TU,TV,3.3,31.3),...sq(TU,TV,3.65,31.65),...sq(TU,TV,3.65,32.0)]),
  hull([...sq(TU,TV,3.1,31.95),[TU,TV,47.3]]),
]);
const lucarnes=[];
for(const [nu,nv] of [[1,0],[-1,0],[0,1],[0,-1]]){const t=[-nv,nu],p=[];for(const [d,a,z] of [[3.0,-.5,33.9],[3.0,.5,33.9],[3.0,0,35.4],[2.2,-.5,32.9],[2.2,.5,32.9],[2.0,0,35.4]])p.push([TU+d*nu+a*t[0],TV+d*nv+a*t[1],z]);lucarnes.push(hull(p))}

// Steunpijlers van de lichtbeuk: lisene op de muur tot onder de goot en een gratvormige wig over het
// zijbeukdak tot de buitenmuur (foto's); traveeën van 5,15 m.
const piers=[];
const pier=(u,s)=>{piers.push(profile([u,s*NW],[0,s],.9,[[-.3,5.0],[.4,5.0],[.4,10.4],[-.3,10.9]]));
  const p=[];for(const a of [-.45,.45])p.push([u+a,s*NW,6.2],[u+a,s*9.5,3.55],[u+a,s*NW,3.0],[u+a,s*9.5,3.0]);p.push([u,s*NW,6.8],[u,s*9.5,4.05]);piers.push(hull(p))};
for(const u of [-15.85,-10.7,-5.55])for(const s of [1,-1])pier(u,s);
pier(-21.0,1);
// steunberen op de hoeken van de topgevels van het dwarsschip
const tbut=[];for(const s of [1,-1])for(const u of [.75,9.15])tbut.push(profile([u,s*12.2],[0,s],.9,[[-.3,B],[.6,B],[.6,8.5],[-.3,9.4]]));
// pinakels op de topgevels van het dwarsschip en kruis op de oostgevel van het schip
const finial=(u,v,z0,z1,top)=>union([prism(rect(u-.45,v-.45,u+.45,v+.45),z0,z1),hull([...sq(u,v,.45,z1),[u,v,top]])]);
const finials=[finial(TC,11.75,15.6,16.9,17.6),finial(TC,-11.75,15.6,16.9,17.6),finial(17.0,0,19.4,20.5,21.1)];
// portaal: V-vormige pijlers tussen de deuren
const porchPiers=[-2.0,2.0].map(v=>prism([[-27.35,v-.5],[-27.95,v],[-27.35,v+.5]],B,3.0));
// driehoekige dakkapelletjes op het schip
const dormers=[];
for(const u of [-18.4,-10.7,-3.0])for(const s of [1,-1]){const p=[];for(const d of [0,2.0]){const v=s*(4.4-d);p.push([u-.5,v,14.0],[u+.5,v,14.0],[u,v,15.4])}dormers.push(hull(p))}

// Tussenlid naar het huis: u 12,66..21,0, v 6,95..26,3, zadeldak langs v met nok 6,6 m op u 16,84,
// dakvlakken 0,7 (3D BAG, AHN).
const link=roofed(rect(12.66,6.9,21.0,26.35),[[.7,0,6.6-.7*16.84],[-.7,0,6.6+.7*16.84]]);
// Huis aan de straat: u 12,67..26,7, v 26,3..36,8, zadeldak langs u met nok 11,7 m op v 31,55, dakvlakken
// 1,22, goot 5,3 m; brede dakkapel en ingangspartij aan de straatkant (foto), dakkapel en schoorsteen op
// het achterschild (luchtfoto).
const HV=31.55,HS=1.22,HR=11.7;
const house=roofed(rect(12.67,26.3,26.7,36.8),[[0,-HS,HR+HS*HV],[0,HS,HR-HS*HV]]);
const hDormer=prism(rect(17.9,32.4,21.5,34.3),7.0,9.6);
const hDormer2=(()=>{const p=[];for(const d of [0,2.0]){const v=29.3+d;p.push([19.7,v,8.4],[21.3,v,8.4],[19.7,v,9.6],[21.3,v,9.6],[20.5,v,10.4])}return hull(p)})();
const entrance=prism(rect(18.0,36.75,21.6,37.35),B,3.9);
const chimney=prism(rect(23.9,31.0,24.8,31.9),10.0,12.7);

let solid=union([nave,transept,choir,bay,lowSE,lowNW,porch,armRing(1),armRing(-1),choirSE,ambulatory,tower,...lucarnes,...piers,...tbut,...finials,...porchPiers,...dormers,link,house,hDormer,hDormer2,entrance,chimney]);

const cuts=[];
// lichtbeuk: spitse vensters per travee (aan de noordwestzijde ook in de voorste travee) en in het
// stuk van het schip achter het dwarsschip
for(const s of [1,-1])for(const u of [-18.4,-13.3,-8.1,-3.0,13.55])cuts.push(niche([u,s*NW],[0,s],2.4,6.3,10.3));
cuts.push(niche([-23.4,NW],[0,1],2.4,6.3,10.3));
// zijbeuken: paren kleine spitse venstertjes
for(const u of [-18.4,-13.3,-8.1])for(const s of [1,-1])for(const a of [-.8,.8])cuts.push(niche([u+a,s*9.5],[0,s],.6,1.5,2.7,.3));
for(const a of [-.8,.8])cuts.push(niche([-23.4+a,9.5],[0,1],.6,1.5,2.7,.3));
for(const u of [12.5,14.8,17.1])cuts.push(niche([u,-9.5],[0,-1],.6,1.5,2.7,.3));
for(const s of [1,-1])for(const u of [2.5,4.95,7.4])cuts.push(niche([u,s*14.25],[0,s],.6,1.5,2.7,.3));
// voorgevel: groot spits venster, drie venstertjes in de top, twee in de hoge travee
cuts.push(niche([-25.8,0],[-1,0],5.0,5.6,11.8,.4));
for(const v of [-1.1,0,1.1])cuts.push(niche([-25.8,v],[-1,0],.7,14.0,15.3,.3));
for(const v of [-8.85,-7.85])cuts.push(niche([-25.8,v],[-1,0],.6,8.0,9.3,.3));
// portaal: drie deuren en twee venstertjes
cuts.push(niche([-27.5,0],[-1,0],2.0,.2,2.9,.35));
for(const v of [-4.0,4.0])cuts.push(niche([-27.5,v],[-1,0],1.0,.2,2.7,.35));
for(const v of [6.5,7.9])cuts.push(niche([-27.5,v],[-1,0],.6,1.3,2.5,.3));
// dwarsschip: groot venster in elke topgevel, een venster in elke zijwand van de armen
for(const s of [1,-1]){cuts.push(niche([TC,s*12.2],[0,s],3.0,5.8,10.8,.4));for(const [u,n] of [[.3,-1],[9.6,1]])cuts.push(niche([u,s*9.7],[n,0],2.0,6.4,10.6))}
// koor en koorsluiting
for(const s of [1,-1])cuts.push(niche([20.4,s*5.9],[0,s],1.5,5.4,10.4));
cuts.push(niche([24.5,0],[1,0],1.5,5.4,10.4));
for(const s of [1,-1])cuts.push(niche([23.0,s*4.3],[3.2,s*3.0],1.5,5.4,10.4));
// toren: verdiepte velden tussen hoeklisenen, galmgaten, sleuven en een venster onderin
const TW=-28.07,TE=-21.07,TS=-16.54,TN=-9.54;
for(const [nu,nv,cu,cv,z0] of [[-1,0,TW,TV,1.5],[1,0,TE,TV,1.5],[0,-1,TU,TS,1.5],[0,1,TU,TN,15.6]]){
  const t=[-nv,nu],p=[];for(const a of [-2.5,2.5])for(const d of [.3,-.3])for(const z of [z0,27.3])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);cuts.push(hull(p));
  for(const a of [-1.4,0,1.4])cuts.push(niche([TU+3.3*nu+a*t[0],TV+3.3*nv+a*t[1]],[nu,nv],.9,29.75,31.1,.4));
}
for(const [nu,nv,cu,cv] of [[-1,0,TW,TV],[0,-1,TU,TS]])for(const z of [12.0,18.0])cuts.push(niche([cu,cv],[nu,nv],.4,z,z+1.6,.6));
cuts.push(niche([TW,TV],[-1,0],1.0,3.2,4.7,.6));
// huis: ramen als nissen aan de straatkant
for(const u of [14.6,24.8])for(const [z0,z1] of [[1.0,2.6],[3.6,4.8]])cuts.push(prism(rect(u-.8,36.5,u+.8,37.1),z0,z1));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Pancratiuskerk Munstergeleen',origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.3,
  groundSamplePoints:[[-28.3,0],[-28.3,6.0],[-24.5,-17.4],[-20,10.3],[-10,10.3],[5,15.1],[11,15.3],[-15,-10.3],[-6,-10.3],[5,-15.1],[15,-10.3],[24.0,-6.2]],
  replacesBuildings:['NL.IMBAG.Pand.1883100000049325'],
  description:'Expressionistische driebeukige kruiskerk van Nic. Ramakers (1924-1925) met steil zadeldak, lage zijbeuken en omgangen, koor met driezijdige sluiting, portaal over de voorgevel, toren met klokkenverdieping en vierzijdige spits rechts van de voorgevel, en tussenlid met huis aan de straat; oorsprong op de as van het schip 0,3 m voor de westwand van het dwarsschip op NAP +57,2 m, +X langs de as naar het koor (noordoost).',
  realWorld:{groundNapM:57.6,modelZeroNapM:57.2,naveRidgeNapM:77.3,naveEavesNapM:68.16,transeptRidgeNapM:73.7,choirRidgeNapM:75.65,towerCorniceNapM:85.4,spireBaseNapM:89.2,spireTopNapM:104.5,houseRidgeNapM:68.9,lengthM:52.6,widthNaveM:14.4,widthTranseptM:28.5,towerM:7.0},
  sources:['https://nl.wikipedia.org/wiki/Sint-Pancratiuskerk_(Munstergeleen)','https://www.reliwiki.nl/index.php/Munstergeleen,_Kerkstraat_5_-_Pancratius','https://www.openstreetmap.org/way/274639121','https://commons.wikimedia.org/wiki/Category:Saint_Pancratius_Church_(Munstergeleen)','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1883100000049325','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
