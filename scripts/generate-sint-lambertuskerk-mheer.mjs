// Sint-Lambertuskerk, Mheer (Eijsden-Margraten).
// Neogotische eenbeukige kruiskerk van Pierre Cuypers (1876-1881) in baksteen, omgekeerd georiënteerd:
// toren met ingesnoerde achtkante naaldspits en traptorentje aan de oostzijde (ingang), driezijdig gesloten
// koor naar het westen. Het koor wordt geflankeerd door lage zijkapellen onder een lessenaarsdak met
// afgeschuinde westhoeken; aan de noordzijde (kapel van de familie De Loë) staat daarop een smalle
// kapelvleugel met eigen zadeldak, naast het noordelijke transept een laag portaal. Dakruiter op de
// kruising, dakkapelletjes op schip, koor en zuidkapel.
// Bouwstelsel (u, v): u langs de as van het koor (west) naar de toren (oost), 18,5 graden linksom van
// RD-oost (gemeten aan de BAG-gevels en de nok), v naar het noordnoordwesten; oorsprong op de as bij de
// oostmuur van het transept. z = 0 op NAP +165,1 m (laagste maaiveldpunt langs de zijgevels 165,5 m min
// de groundOffset); het terrein loopt van 166,0 m op het kerkhof (noord) af naar 165,05 m voor de toren.
// Maten uit BAG (contour), AHN dsm_05m/dtm_05m (nokken, goten, dakhellingen, toren, spits en traptoren)
// en foto's (vensters, galmgaten, uurwerk, dakkapellen, dakruiter, versnijding van de toren).
import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='sint-lambertuskerk-mheer';
const Z0=165.1,h=nap=>+(nap-Z0).toFixed(3),B=h(164.7);
const TH=18.5*Math.PI/180,EX=[Math.cos(TH),Math.sin(TH)];
const O=[183529.64,310139.07];
// z <= a u + b v + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// dakvlak boven de muur door p met buitennormaal (nu,nv): goothoogte e, helling s naar binnen
const face=(nu,nv,pu,pv,e,s)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;return [-s*nu,-s*nv,e+s*(pu*nu+pv*nv)]};
// blinde nis met spitse top in een gevel: c op het geveloppervlak, n buitennormaal
const niche=([cu,cv],[nu,nv],w,z0,z1,depth=.35)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const r=w/2,t=[-nv,nu],p=[];for(const [a,z] of [[-r,z0],[r,z0],[r,z1-1.1*r],[-r,z1-1.1*r],[0,z1]])for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// rechthoekige nis (uurwerk)
const square=([cu,cv],[nu,nv],w,z0,z1,depth=.3)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const t=[-nv,nu],p=[];for(const a of [-w/2,w/2])for(const z of [z0,z1])for(const d of [.3,-depth])p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
// profiel (d, z) loodrecht op een gevel, breedte w langs de gevel: steunberen
const profile=([cu,cv],[nu,nv],w,pts)=>{const l=Math.hypot(nu,nv);nu/=l;nv/=l;const t=[-nv,nu],p=[];for(const a of [-w/2,w/2])for(const [d,z] of pts)p.push([cu+a*t[0]+d*nu,cv+a*t[1]+d*nv,z]);return hull(p)};
const oct=(cu,cv,a,z)=>Array.from({length:8},(_,k)=>{const ang=(22.5+45*k)*Math.PI/180,r=a/Math.cos(Math.PI/8);return [cu+r*Math.cos(ang),cv+r*Math.sin(ang),z]});
const sq=(cu,cv,hu,hv,z)=>[[cu-hu,cv-hv,z],[cu+hu,cv-hv,z],[cu+hu,cv+hv,z],[cu-hu,cv+hv,z]];
const mirror=poly=>poly.map(([u,v])=>[u,-v]).reverse();

// Alle hoofddaken hebben de nok op NAP +180,3 m (AHN; 3D BAG 180,29).
const RIDGE=h(180.3);
// Schip: muren v ±5,6 van het transept (u -0,4) tot de toren (u 14,27); dakvlakken 1,24 (51 graden).
const NW=5.6,NS=1.24;
const nave=roofed(rect(-3.75,-NW,14.27,NW),[[0,-NS,RIDGE],[0,NS,RIDGE]]);
// Transept u -7,1..-0,4 (as -3,75), armen tot v ±9,3 met schilden; dakvlakken 1,7 (60 graden), goot 174,6.
const TC=-3.75,TH2=3.35,TS=1.7,TE=RIDGE-TS*TH2,TL=9.3;
const transept=roofed(rect(TC-TH2,-TL,TC+TH2,TL),[[-TS,0,RIDGE+TS*TC],[TS,0,RIDGE-TS*TC],[0,-TS,TE+TS*TL],[0,TS,TE+TS*TL]]);
// Koor: v ±4,05 met driezijdige sluiting tot u -15,25; dakvlakken 1,55 (57 graden), goot 174,0.
const CW=4.05,CS=1.55,CE=RIDGE-CS*CW;
const choirPoly=[[TC,-CW],[-13.1,-CW],[-15.25,-1.75],[-15.25,1.75],[-13.1,CW],[TC,CW]];
const choir=roofed(choirPoly,[[0,-CS,RIDGE],[0,CS,RIDGE],face(-1,0,-15.25,0,CE,CS),face(-2.3,2.15,-13.1,CW,CE,CS),face(-2.3,-2.15,-13.1,-CW,CE,CS)]);
// Zijkapellen naast het koor (u -13,9..-7,1, tot v ±8,95): lessenaarsdak 0,65 met goot 170,1 en
// schilden op de twee afgeschuinde westgevels.
const LE=h(170.1),LS=.65,LW=8.95;
const southPoly=[[TC-TH2,-CW],[TC-TH2,-LW],[-12.89,-LW],[-13.98,-6.31],[-13.1,-CW]];
// sg: -1 zuid, +1 noord
const chapelRoof=sg=>[[0,-sg*LS,LE+LS*LW],face(-2.69,1.09*sg,-12.89,sg*LW,LE,LS),face(-2.26,-.88*sg,-13.98,sg*6.31,LE,LS)];
const chapels=union([roofed(southPoly,chapelRoof(-1)),roofed(mirror(southPoly),chapelRoof(1))]);
// Kapelvleugel De Loë op de noordkapel: u -9,9..-7,0, nok 176,5 langs v, dakvlakken 1,4, schild noord.
const WC=-8.45,WH=1.45,WS=1.4,WR=h(176.5),WE=WR-WS*WH;
const wing=roofed(rect(WC-WH,CW-.1,WC+WH,LW),[[-WS,0,WR+WS*WC],[WS,0,WR-WS*WC],[0,-WS,WE+WS*LW]]);
// Laag portaal tegen het noordelijke transept: u -0,4..4,42, v 5,6..9,39, lessenaarsdak 0,2 (168,65 bij v 6,2).
const porch=roofed(rect(TC+TH2-.3,NW-.2,4.42,9.39),[[0,-.2,h(168.65)+.2*6.2]]);

// Toren: onderbouw u 14,27..18,83 x v ±3,26 tot 181,6 m met een schuine versnijding naar de schacht
// u 13,3..18,6 x v ±2,7 tot de kroonlijst op 191,0 m; daarop een ingesnoerde achtkante naaldspits:
// vierkant op 191,0, achtkant met apothema 1,55 op 196,0, top 211,3 m (AHN-max 210,86 in een cel van 0,5 m).
const TU0=13.3,TU1=18.6,TV=2.7,TCU=(TU0+TU1)/2,TOP=h(191.0),LB=h(181.6);
const tower=union([
  prism(rect(TU0,-TV,TU1,TV),B,TOP),
  hull([...sq(16.55,0,2.28,3.26,B),...sq(16.55,0,2.28,3.26,LB),...sq(16.55-.12,0,2.16,TV,LB+.56)]),
  hull([...sq(TCU,0,(TU1-TU0)/2,TV,TOP-.05),...oct(TCU,0,1.55,h(196.0))]),
  hull([...oct(TCU,0,1.55,h(196.0)-.05),[TCU,0,h(211.3)]]),
]);
// Traptoren in de noordwesthoek van toren en schip: achtkant met apothema 1,05 tot 178,7, spits tot 184,5.
const ST=[15.45,3.92];
const stair=union([hull([...oct(ST[0],ST[1],1.05,B),...oct(ST[0],ST[1],1.05,h(178.7))]),hull([...oct(ST[0],ST[1],1.05,h(178.7)-.05),[ST[0],ST[1],h(184.5)]])]);
// Dakruiter op de kruising: achtkante lantaarn (apothema 0,6) tot 181,8 en naald tot 185,9 (foto's).
const ridgeTurret=union([hull([...oct(TC,0,.6,RIDGE-1.2),...oct(TC,0,.6,h(181.8))]),hull([...oct(TC,0,.6,h(181.8)-.05),[TC,0,h(185.9)]])]);

// Dakkapelletjes met zadeldakje (1,0 m breed): drie per zijde op het schip, één per zijde op het koor,
// één op de zuidkapel.
const dormer=(u,s,vf,slope,w=1.0,hgt=1.3)=>{const zf=RIDGE-slope*vf,z0=zf-.35,z1=z0+hgt,vb=vf-1.6,p=[];
  for(const du of [-w/2,w/2])for(const v of [vb,vf])p.push([u+du,s*v,z0-.8],[u+du,s*v,z1]);
  for(const v of [vb,vf])p.push([u,s*v,z1+.55]);return hull(p)};
const dormers=[];
for(const s of [1,-1]){for(const u of [1.8,6.4,11.1])dormers.push(dormer(u,s,3.4,NS));dormers.push(dormer(-9.8,s,2.6,CS))}
{const zf=LE+LS*(LW-7.4),p=[];for(const du of [-.5,.5])for(const v of [-5.8,-7.4])p.push([-9.8+du,v,zf-.9],[-9.8+du,v,zf+.85]);p.push([-9.8,-5.8,zf+1.35],[-9.8,-7.4,zf+1.35]);dormers.push(hull(p))}

// Steunberen: schip (twee per zijde), diagonaal op de hoeken schip-toren, koorsluiting en transeptkoppen,
// op de kopgevels van transept en kapelvleugel.
const bpro=(top)=>[[-.3,B],[.85,B],[.85,top-2.2],[.3,top-.6],[-.3,top]];
const dn=(a,b)=>{const l=Math.hypot(a,b);return [a/l,b/l]};
const buttresses=[
  ...[4.0,8.85].flatMap(u=>[[[u,NW],[0,1]],[[u,-NW],[0,-1]]]).map(([c,n])=>profile(c,n,.95,bpro(h(172.0)))),
  ...[[14.24,-NW],[14.24,NW]].map(([u,v])=>profile([u,v],dn(1,Math.sign(v)),.95,bpro(h(172.6)))),
  ...[[-15.25,-1.75],[-15.25,1.75]].map(([u,v])=>profile([u,v],dn(-1,Math.sign(v)),.85,bpro(h(172.2)))),
  ...[-6.6,-1.5].flatMap(u=>[[[u,TL],[0,1]],[[u,-TL],[0,-1]]]).map(([c,n])=>profile(c,n,.95,bpro(h(173.0)))),
  ...[[TC+TH2,-TL]].map(([u,v])=>profile([u,v],dn(1,-1),.9,bpro(h(173.0)))),
  ...[-9.5].map(u=>profile([u,LW],[0,1],.9,bpro(h(170.0)))),
];

let solid=union([nave,transept,choir,chapels,wing,porch,tower,stair,ridgeTurret,...dormers,...buttresses]);

const cuts=[];
// schip: een spitsboogvenster per travee (noordelijk eerste travee achter het portaal: hoger, korter)
for(const u of [1.8,6.4,11.1])cuts.push(niche([u,-NW],[0,-1],1.7,h(167.8),h(172.2)));
for(const u of [6.4,11.1])cuts.push(niche([u,NW],[0,1],1.7,h(167.8),h(172.2)));
cuts.push(niche([1.8,NW],[0,1],1.5,h(169.4),h(172.2)));
// transeptkoppen: groot venster; oostwand zuidarm: venster
for(const s of [1,-1])cuts.push(niche([TC,s*TL],[0,s],2.2,h(167.6),h(173.4)));
cuts.push(niche([TC+TH2,-7.45],[1,0],1.2,h(168.0),h(172.8)));
// koorsluiting: drie spitsboogvensters
cuts.push(niche([-15.25,0],[-1,0],1.2,h(167.6),h(172.6)));
for(const s of [1,-1])cuts.push(niche([-14.18,s*2.9],[-2.3,s*2.15],1.2,h(167.6),h(172.6)));
// zijkapellen: twee vensters in de lange gevel, één in elke schuine westgevel
for(const s of [1,-1]){
  for(const u of [-8.3,-11.6])if(!(s>0&&u===-8.3))cuts.push(niche([u,s*LW],[0,s],1.1,h(166.8),h(169.4),.3));
  cuts.push(niche([-13.43,s*7.65],[-2.69,-1.09*s],.9,h(166.8),h(169.2),.3));
}
// kapelvleugel: hoog venster in de noordkop
cuts.push(niche([WC,LW],[0,1],1.1,h(167.4),h(173.6)));
// portaal: deur in de noordgevel
cuts.push(niche([2.0,9.39],[0,1],1.4,h(165.2),h(167.8),.35));
// toren: portaalnis tussen de lisenen en deur, gekoppelde vensters op de onderbouw, drie galmgaten en
// een uurwerk per zijde
cuts.push(niche([18.83,0],[1,0],2.4,B-.1,h(171.0),.63));
cuts.push(niche([18.2,0],[1,0],1.5,B-.1,h(169.0),.4));
cuts.push(niche([18.83,0],[1,0],1.6,h(172.6),h(176.8),.35));
for(const s of [1,-1])cuts.push(niche([16.55,s*3.26],[0,s],1.4,h(172.6),h(177.0),.35));
for(const [n,c] of [[[1,0],[TU1,0]],[[-1,0],[TU0,0]],[[0,1],[TCU,TV]],[[0,-1],[TCU,-TV]]]){
  const t=[-n[1],n[0]];
  for(const a of [-1.2,0,1.2])cuts.push(niche([c[0]+a*t[0],c[1]+a*t[1]],n,.75,h(182.6),h(186.8),.35));
  cuts.push(square(c,n,1.5,h(187.6),h(189.1)));
}
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Lambertuskerk Mheer',origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.4,
  groundSamplePoints:[[2,-6.4],[7,-6.4],[12,-6.4],[-3.5,-10.1],[-10,-9.7],[7,6.4],[12,6.4],[-3.5,10.1],[-10,9.7],[-14.5,-7.5],[-16.2,0],[-14.5,7.5]],
  replacesBuildings:['NL.IMBAG.Pand.0936100000004383'],
  description:'Neogotische kruiskerk van Cuypers (1876-1881) met oosttoren, ingesnoerde naaldspits en traptorentje, driezijdig westkoor tussen lage zijkapellen en dakruiter op de kruising; oorsprong op de as bij de oostmuur van het transept, +X langs de as naar de toren (oostnoordoost).',
  realWorld:{groundNapM:165.5,modelZeroNapM:Z0,ridgeNapM:180.3,naveEavesNapM:173.36,transeptEavesNapM:174.6,choirEavesNapM:174.02,chapelEavesNapM:170.1,towerEavesNapM:191.0,spireTopNapM:211.3,stairTurretTopNapM:184.5,ridgeTurretTopNapM:185.9,lengthM:34.1,widthTranseptM:18.6},
  sources:['https://nl.wikipedia.org/wiki/Sint-Lambertuskerk_(Mheer)','https://www.openstreetmap.org/way/274554120','https://commons.wikimedia.org/wiki/Category:Sint-Lambertuskerk,_Mheer','https://service.pdok.nl/lv/bag/wfs/v2_0','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0936100000004383','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
