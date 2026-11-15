// Sint-Brigidakerk, Noorbeek (Eijsden-Margraten).
// Romaans-gotische mergelkerk op de kerkheuvel aan de Pley: vierkante westtoren in twee geledingen met
// een geknikte leien spits (vierkante voet met lage schuine rok, daarboven een steile achtkante naald),
// driebeukig schip in vier traveeën (basilicaal: lage lessenaarsdaken op de zijbeuken, een smalle
// lichtbeuk en een hoog zadeldak met dakkapelletjes), driezijdig gesloten koor onder een iets lager
// zadeldak met schilden; bakstenen bijbouwen uit 1847 (portaal en bijruimte naast de toren) en uit
// 1910-1913 (sacristie met schilddak en lage platte aanbouwen aan de noordzijde, bij-sacristie aan de
// zuidzijde van het koor). De Brigidakapel ten oosten van het koor is een eigen BAG-pand en hoort niet
// bij dit model.
// Bouwstelsel (u, v): u langs de as van de toren (west-zuidwest) naar het koor, 30,8 graden linksom van
// RD-oost (gemeten aan de zijbeukmuren in de BAG en de nok in het AHN), v naar het noordnoordwesten;
// oorsprong RD 184766 / 308827 in het schip. z = 0 op NAP +143,7 m: het laagste maaiveld langs de gevels
// (NAP +144,0 m aan de west- en zuidzijde) min de groundOffset; aan de oostkant loopt de kerkheuvel op
// tot NAP +144,6 m.
// Maten uit BAG (contour), AHN dsm_05m/dtm_05m (nokken, goten, dakhellingen, toren, spits, bijbouwen) en
// foto's (vensters, galmgaten, steunberen, dakkapellen, knik in de spits).
import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='sint-brigidakerk-noorbeek';
const Z0=143.7,h=nap=>+(nap-Z0).toFixed(3),B=h(143.4);
const TH=30.8*Math.PI/180,EX=[Math.cos(TH),Math.sin(TH)];
const O=[184766,308827];
// z <= a u + b v + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z=45)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// dakvlak boven de muur door p met buitennormaal (nu,nv): goothoogte e, helling s naar binnen
const face=(nu,nv,pu,pv,e,s)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;return [-s*nu,-s*nv,e+s*(pu*nu+pv*nv)]};
// blinde nis met spitse top in een gevel: c op het geveloppervlak, n buitennormaal
const niche=([cu,cv],[nu,nv],w,z0,z1,depth=.35)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const r=w/2,t=[-nv,nu],p=[];for(const [a,z] of [[-r,z0],[r,z0],[r,z1-1.1*r],[-r,z1-1.1*r],[0,z1]])for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// rechthoekige nis
const square=([cu,cv],[nu,nv],w,z0,z1,depth=.3)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const t=[-nv,nu],p=[];for(const a of [-w/2,w/2])for(const z of [z0,z1])for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// profiel (d, z) loodrecht op een gevel, breedte w langs de gevel: steunberen
const profile=([cu,cv],[nu,nv],w,pts)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const t=[-nv,nu],p=[];for(const a of [-w/2,w/2])for(const [d,z] of pts)p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,k)=>{const ang=(22.5+45*k)*Math.PI/180,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(ang),cv+r*Math.sin(ang),z]});
const sq=(cu,cv,hu,hv,z)=>[[cu-hu,cv-hv,z],[cu+hu,cv-hv,z],[cu+hu,cv+hv,z],[cu-hu,cv+hv,z]];

// Schip: lichtbeukmuren v -1,65..5,75, nok NAP +158,65 m op v 2,05, dakvlakken 1,5 (56 graden), goot 153,1.
// Het schip loopt van de toren (u -10,05) tot het koor (u 5,3), daar een topgevel boven het lagere koordak.
const NV=2.05,NR=h(158.65),NS=1.5;
const nave=roofed(rect(-10.3,-1.65,5.3,5.75),[[0,NS,NR-NS*NV],[0,-NS,NR+NS*NV]]);
// Koor: muren v -1,6..4,5 (as 1,45), driezijdige sluiting tot u 14,0; nok NAP +158,25 m, dakvlakken 1,78
// (61 graden), goot 152,82, schilden op de drie sluitingszijden.
const CV=1.45,CH=3.05,CR=h(158.25),CS=1.78,CE=CR-CS*CH;
const choirPoly=[[5.0,CV-CH],[11.5,CV-CH],[14.0,CV-1.5],[14.0,CV+1.5],[11.5,CV+CH],[5.0,CV+CH]];
const choir=roofed(choirPoly,[[0,CS,CR-CS*CV],[0,-CS,CR+CS*CV],face(1,0,14.0,CV,CE,CS),face(1.55,-2.5,14.0,CV-1.5,CE,CS),face(1.55,2.5,14.0,CV+1.5,CE,CS)]);
// Zuidbeuk: muur v -6,3, lessenaarsdak 0,343 (19 graden) van goot 150,1 tot 151,7 tegen de lichtbeuk.
const southAisle=roofed(rect(-10.2,-6.3,8.9,-1.4),[[0,.343,h(152.27)]]);
// Portaal en bijruimte (1847) naast de toren: v -7,15..-1,45, lessenaarsdak 0,5 m hoger dan de zuidbeuk.
const westAnnex=roofed([[-16.45,-7.15],[-10.05,-7.25],[-10.05,-1.3],[-16.45,-1.3]],[[0,.343,h(152.8)]]);
// Noordbeuk: muur v 9,15, lessenaarsdak 0,6 (31 graden) van goot 149,45 tot 151,5; tussen u 5,3 en 8,9
// loopt hij door tot de koormuur.
const northAisle=roofed([[-9.95,5.6],[5.3,5.6],[5.3,4.3],[9.1,4.3],[9.1,9.15],[-9.95,9.15]],[[0,-.601,h(154.95)]]);
// Sacristie (1910-1913) ten noorden van het koor: schilddak met helling 1,0, goot 147,5, afgeschuinde
// noordoosthoek; platte aanbouwen tussen sacristie, koor en noordbeuk (147,3 en 146,9) en een platte
// bij-sacristie ten zuiden van het koor (147,05).
const sacPoly=[[8.9,7.0],[13.45,7.0],[13.45,10.7],[12.1,12.6],[8.9,12.85]];
const SE=h(147.5),SS=1.0;
const sacristy=roofed(sacPoly,[face(0,-1,11,7.0,SE,SS),face(1,0,13.45,9,SE,SS),face(1.9,1.35,12.8,11.6,SE,SS),face(0,1,10,12.85,SE,SS),face(-1,0,8.9,10,SE,SS)]);
const link=prism(rect(8.6,4.3,11.75,7.05),B,h(147.3));
const annexN=prism([[5.65,9.0],[8.95,9.0],[8.95,12.88],[5.8,13.1]],B,h(146.9));
const annexS=prism([[8.6,-6.27],[12.45,-6.27],[12.47,-3.16],[11.6,-2.6],[11.45,-1.4],[8.6,-1.4]],B,h(147.05));

// Toren: u -16,45..-10,05 x v -1,45..5,2 tot de goot op NAP +163,4 m, met een kraag van 45 graden onder
// de dakvoet. Spits: vierkante rok tot een achthoek (apothema 2,3) op 167,4, daarna een steile naald tot
// 180,9 (AHN-max 180,7 in een cel van 0,5 m).
const TU0=-16.45,TU1=-10.05,TV0=-1.45,TV1=5.2,TCU=(TU0+TU1)/2,TCV=(TV0+TV1)/2,THU=(TU1-TU0)/2,THV=(TV1-TV0)/2,TT=h(163.4);
const tower=union([
  prism(rect(TU0,TV0,TU1,TV1),B,TT),
  hull([...sq(TCU,TCV,THU,THV,TT-.3),...sq(TCU,TCV,THU+.3,THV+.3,TT)]),
  hull([...sq(TCU,TCV,THU+.3,THV+.3,TT-.01),...oct(TCU,TCV,2.3,h(167.4))]),
  hull([...oct(TCU,TCV,2.3,h(167.4)-.05),[TCU,TCV,h(180.9)]]),
]);

// Dakkapelletjes met zadeldakje (1,0 m breed) op schip en koor: f = horizontale afstand van de nok tot
// de voorkant.
const dormer=(u,s,vc,ridge,slope,f,w=1.0,hgt=1.3)=>{const zf=ridge-slope*f,z0=zf-.35,z1=z0+hgt,vb=f-1.6,p=[];
  for(const du of [-w/2,w/2])for(const vv of [vb,f])p.push([u+du,vc+s*vv,z0-.8],[u+du,vc+s*vv,z1]);
  for(const vv of [vb,f])p.push([u,vc+s*vv,z1+.55]);return hull(p)};
const dormers=[
  ...[-6.6,-1.2,3.0].map(u=>dormer(u,-1,NV,NR,NS,2.1)),
  ...[-4.2,1.0].map(u=>dormer(u,1,NV,NR,NS,2.1)),
  dormer(8.4,-1,CV,CR,CS,1.8),dormer(8.4,1,CV,CR,CS,1.8),
];

// Steunberen: zijbeuken (vier per zijde plus de westhoeken), diagonaal op de hoeken van de koorsluiting.
const bpro=(top,d=.9)=>[[-.3,B],[d,B],[d,top-2.0],[.3,top-.5],[-.3,top]];
const dn=(a,b)=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const buttresses=[
  ...[-9.66,-6.83,-2.84,.5,4.05,7.63].map(u=>profile([u,-6.3],[0,-1],.8,bpro(h(149.6),1.0))),
  ...[-9.42,-6.02,-2.47,1.2,5.1].map(u=>profile([u,9.15],[0,1],.75,bpro(h(149.0),.95))),
  ...[[14.0,CV-1.5],[14.0,CV+1.5]].map(([u,v])=>profile([u,v],dn(1,Math.sign(v-CV)),.85,bpro(h(150.5)))),
  ...[[11.5,CV-CH],[11.5,CV+CH]].map(([u,v])=>profile([u,v],dn(.6,Math.sign(v-CV)),.85,bpro(h(150.5),.8))),
];

let solid=union([nave,choir,southAisle,westAnnex,northAisle,sacristy,link,annexN,annexS,tower,...dormers,...buttresses]);

const cuts=[];
// zijbeuken: een spitsboogvenster per travee
for(const u of [-8.24,-4.85,-1.18,2.28,5.83])cuts.push(niche([u,-6.3],[0,-1],1.4,h(145.8),h(149.3)));
for(const u of [-7.74,-4.25,-.65,3.13])cuts.push(niche([u,9.15],[0,1],1.2,h(146.0),h(148.8)));
// lichtbeuk: kleine vensters boven de zijbeukdaken
for(const u of [-8.24,-4.85,-1.18,2.28])cuts.push(square([u,-1.65],[0,-1],.9,h(151.95),h(152.85)));
for(const u of [-7.74,-4.25,-.65,3.13])cuts.push(square([u,5.75],[0,1],.9,h(151.75),h(152.8)));
// koor: spitsboogvensters in de drie sluitingszijden en boven de sacristieën
cuts.push(niche([14.0,CV],[1,0],1.2,h(147.0),h(151.8)));
for(const s of [1,-1])cuts.push(niche([12.75,CV+s*2.275],[1.55,2.5*s],1.2,h(147.0),h(151.8)));
for(const s of [1,-1])cuts.push(niche([10.2,CV+s*CH],[0,s],1.2,h(148.0),h(151.8)));
// toren: twee lichtspleten en gekoppelde galmgaten per zijde
for(const [n,c,half] of [[[1,0],[TU1,TCV],THV],[[-1,0],[TU0,TCV],THV],[[0,1],[TCU,TV1],THU],[[0,-1],[TCU,TV0],THU]]){
  const t=[-n[1],n[0]];
  for(const a of [-.6,.6])cuts.push(niche([c[0]+a*t[0],c[1]+a*t[1]],n,.75,h(159.5),h(162.3)));
  if(n[0]!==1)cuts.push(niche(c,n,.6,h(155.6),h(157.4),.3));
}
// portaal en bijruimte: deur en venster in de westgevel, venster in de zuidgevel
cuts.push(niche([-16.45,-4.4],[-1,0],1.4,h(143.9),h(146.7)));
cuts.push(square([-16.45,-2.5],[-1,0],.9,h(146.6),h(147.8)));
cuts.push(square([-13.2,-7.2],[0,-1],1.0,h(145.2),h(146.6)));
// sacristie, aanbouwen en bij-sacristie: vensters
cuts.push(square([13.45,9.0],[1,0],1.0,h(145.4),h(146.8)));
cuts.push(square([11.0,12.75],[0,1],1.0,h(145.4),h(146.8)));
cuts.push(square([10.5,-6.27],[0,-1],1.0,h(145.0),h(146.4)));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Brigidakerk Noorbeek',origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.3,
  groundSamplePoints:[[-17.2,-4],[-17.2,2],[-13,6],[-12,-7.9],[-4,-7.9],[4,-7.9],[11,-7],[-4,10.8],[3,10.8],[9,13.7],[14.2,8],[14.8,1.4]],
  replacesBuildings:['NL.IMBAG.Pand.0936100000008003'],
  description:'Romaans-gotische driebeukige kerk op de kerkheuvel met westtoren en geknikte spits, basilicaal schip met lichtbeuk, driezijdig koor en bakstenen sacristieën; oorsprong in het schip, +X langs de as van de toren naar het koor (oostnoordoost).',
  realWorld:{groundNapM:144.0,modelZeroNapM:Z0,naveRidgeNapM:158.65,naveEavesNapM:153.1,choirRidgeNapM:158.25,choirEavesNapM:152.82,southAisleEavesNapM:150.1,northAisleEavesNapM:149.45,towerEavesNapM:163.4,spireKinkNapM:167.4,spireTopNapM:180.9,sacristyRidgeNapM:149.8,lengthM:31.1,widthM:16.5},
  sources:['https://nl.wikipedia.org/wiki/Sint-Brigidakerk_(Noorbeek)','https://www.openstreetmap.org/way/274553534','https://commons.wikimedia.org/wiki/Category:Sint-Brigidakerk_(Noorbeek)','https://service.pdok.nl/lv/bag/wfs/v2_0','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0936100000008003','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
