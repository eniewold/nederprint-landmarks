// Sint-Bavokerk, Nuth (Beekdaelen).
// Westtoren en schip van 1763 (in de trant van Laurenz Mefferdatis), in 1923 door Nic. Ramakers uitgebreid met
// lage zijbeuken, een transept met forse vierkante vieringtoren, een lager koor met halfronde apsis en een lage
// kooromgang. De toren heeft een kroonlijst, een klokvormige voet met vier uurwerken en een achtkante naald; de
// vieringtoren een achtzijdig tentdak met schilden op de hoeken. De lage delen (zijbeuken, de hoeken bij het
// transept, de strook voor de transeptgevels, de koorzijbeuken en de omgang) hebben lessenaarsdaken met schilden.
// Bouwstelsel (x, y): x langs de as van de toren (west) naar de apsis (oost), 7,405 graden linksom van RD-oost
// (gemeten aan de BAG-gevels en de nokken), y naar het noordnoordwesten; oorsprong midden in de vieringtoren.
// z = 0 op NAP +86,0 m (maaiveld op de kerkheuvel 86,3 m min de groundOffset).
// Maten uit BAG (contour), 3D BAG (dakhellingen), AHN dsm_05m/dtm_05m (nokken, goten, torens, spits) en foto's
// (vensters, galmgaten, uurwerken, dakkapellen, schoorsteen, deuren).
import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
const slug='sint-bavokerk-nuth';
const Z0=86.0,h=nap=>+(nap-Z0).toFixed(3),B=-.3;
const TH=7.405*Math.PI/180,EX=[Math.cos(TH),Math.sin(TH)],EY=[-EX[1],EX[0]];
// hart van de vieringtoren: 7,25 m langs de as en 0,85 m dwars vanaf RD (189966, 325582)
const O=[189966+7.25*EX[0]-.85*EY[0],325582+7.25*EX[1]-.85*EY[1]].map(c=>+c.toFixed(2));
// z <= a x + b y + c voor elk vlak [a,b,c]
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// blinde nis met ronde (hier: spitse, >= 50 graden) top in een gevel: c op het geveloppervlak, n buitennormaal
const niche=([cx,cy],[nx,ny],w,z0,z1,depth=.35)=>{const l=Math.hypot(nx,ny);nx/=l;ny/=l;const r=w/2,t=[-ny,nx],p=[];for(const [a,z] of [[-r,z0],[r,z0],[r,z1-.9*r],[-r,z1-.9*r],[r*.45,z1-.25*r],[-r*.45,z1-.25*r],[0,z1]])for(const d of [.3,-depth])p.push([cx+a*t[0]+d*nx,cy+a*t[1]+d*ny,z]);return hull(p)};
// rechthoekige nis (lage vensters, deuren, uurwerken)
const square=([cx,cy],[nx,ny],w,z0,z1,depth=.3)=>{const l=Math.hypot(nx,ny);nx/=l;ny/=l;const t=[-ny,nx],p=[];for(const a of [-w/2,w/2])for(const z of [z0,z1])for(const d of [.3,-depth])p.push([cx+a*t[0]+d*nx,cy+a*t[1]+d*ny,z]);return hull(p)};
const sq=(cx,cy,hx,hy,z)=>[[cx-hx,cy-hy,z],[cx+hx,cy-hy,z],[cx+hx,cy+hy,z],[cx-hx,cy+hy,z]];
const oct=(cx,cy,a,z)=>Array.from({length:8},(_,k)=>{const ang=(22.5+45*k)*Math.PI/180,r=a/Math.cos(Math.PI/8);return [cx+r*Math.cos(ang),cy+r*Math.sin(ang),z]});
const ring=(cx,cy,r,z,n=48)=>Array.from({length:n},(_,k)=>{const ang=2*Math.PI*k/n;return [cx+r*Math.cos(ang),cy+r*Math.sin(ang),z]});
const SIDES=[1,-1];

// Schip (1763) met voortzetting als koortravee tot de oostgevel op x 12,45: muren y ±7,0, nok NAP 105,0;
// dakvlakken 1,17 (49,5 graden) met een flauwere opschieter 0,6 vanaf y ±6 tot de goot op 97,4.
const NW=7.0,NX0=-28.85,NX1=12.45,NR=h(105.0),NS=1.17,NE=h(97.4),NK=.6;
const nave=union([
  roofed(rect(NX0,-NW,NX1,NW),[[0,-NS,NR],[0,NS,NR]]),
  roofed(rect(NX0,-NW,NX1,NW),[[0,-NK,NE+NK*NW],[0,NK,NE+NK*NW]]),
]);
// Transept (1923): muren x ±6,5, gevels op y ±11,75, nok langs y op NAP 105,1, dakvlakken 1,25 (51 graden).
const TW=6.5,TL=11.75,TR=h(105.1),TS=1.25;
const transept=roofed(rect(-TW,-TL,TW,TL),[[-TS,0,TR],[TS,0,TR]]);
// Vieringtoren: 12,1 m in het vierkant, goot NAP 107,2, achtzijdig tentdak met hoekschilden tot 114,4.
const CW=6.05,CE=h(107.2),CA=h(114.4);
const crossing=union([
  prism(rect(-CW,-CW,CW,CW),B,CE),
  hull([...sq(0,0,CW,CW,CE-.05),...oct(0,0,3.4,CA-1.22*3.4),[0,0,CA]]),
]);
// Lager koor: muren y ±5,9 van x 12,45 tot 17,9, nok NAP 102,2, dakvlakken 1,08 (47 graden), goot 95,8;
// halfronde apsis (straal 5,9) met kegeldak tot dezelfde nok.
const KW=5.9,KX0=12.45,KX1=17.9,KR=h(102.2),KS=1.08,KE=KR-KS*KW;
const choir=roofed(rect(KX0-.5,-KW,KX1,KW),[[0,-KS,KR],[0,KS,KR]]);
const apse=hull([...ring(KX1,0,KW,B),...ring(KX1,0,KW,KE),[KX1,0,KR]]).trimByPlane([1,0,0],KX1-.01);
// Schoorsteen op de top van de oostgevel van de koortravee (NAP 106,6).
const chimney=prism(rect(11.5,-.65,12.75,.75),h(101.0),h(106.6));

// Westtoren (1763): 6,35 m in het vierkant (x -34,25..-27,9), kroonlijst NAP 110,3 op een kraag, klokvormige
// voet tot 110,9 en 112,4, achtkante naald tot NAP 122,0 (AHN 120,3 in een cel van 0,5 m; foto's).
const WX=-31.075,WH=3.175,WC=h(110.3);
const tower=union([
  prism(rect(WX-WH,-WH,WX+WH,WH),B,WC),
  hull([...sq(WX,0,WH,WH,WC-.62),...sq(WX,0,WH+.28,WH+.28,WC-.3),...sq(WX,0,WH+.28,WH+.28,WC)]),
  hull([...sq(WX,0,WH+.28,WH+.28,WC-.05),...sq(WX,0,2.75,2.75,h(110.9)),...sq(WX,0,2.75,2.75,WC-.05)]),
  hull([...sq(WX,0,2.75,2.75,h(110.9)-.05),...oct(WX,0,1.65,h(112.4))]),
  hull([...oct(WX,0,1.65,h(112.4)-.05),[WX,0,h(122.0)]]),
]);
// Uurwerken op de klokvoet: kastje 1,6 m breed met zadeldakje, één per zijde.
const clocks=[];
for(const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]){const t=[-ny,nx],p=[];
  for(const d of [3.25,1.6])for(const a of [-.8,.8])for(const z of [WC-.1,h(111.9)])p.push([WX+d*nx+a*t[0],d*ny+a*t[1],z]);
  for(const d of [3.25,1.6])p.push([WX+d*nx,d*ny,h(112.5)]);clocks.push(hull(p))}

// Lage delen met lessenaarsdaken (goot NAP 89,4..89,6):
// zijbeuken en westelijke aanbouwen naast de toren (x -31,65..-11,39, tot y ±9,5), schild naar het westen;
const aisles=roofed(rect(-31.65,-9.5,-11.39,9.5),[[0,-.6,h(89.4)+.6*9.5],[0,.6,h(89.4)+.6*9.5],[.59,0,h(89.4)+.59*31.65]]);
// hoeken bij het transept en de strook voor de transeptgevels (x -11,39..11,69, tot y ±13,1), schild naar het westen;
const wings=roofed(rect(-11.39,-13.1,11.69,13.1),[[0,-.5,h(89.6)+.5*13.1],[0,.5,h(89.6)+.5*13.1],[.5,0,h(89.6)+.5*11.39]]);
// koorzijbeuken (x 11,69..17,9, tot y ±11,94), boven vlak op NAP 91,8, schild naar het oosten;
const choirAisles=roofed(rect(11.69,-11.94,KX1,11.94),[[0,-.63,h(89.6)+.63*11.94],[0,.63,h(89.6)+.63*11.94],[-.6,0,h(89.6)+.6*KX1],[0,0,h(91.8)]]);
// kooromgang: halve ring tot straal 7,57 met kegeldak van 89,6 aan de buitenmuur.
const AR=7.57;
const ambulatory=hull([...ring(KX1,0,AR,B),...ring(KX1,0,AR,h(89.6)),[KX1,0,h(89.6)+.7*AR]]).trimByPlane([1,0,0],KX1-.01);

// Dakkapelletjes met zadeldakje (1,2 m breed): twee per zijde op het schip, één per zijde op de koortravee.
const dormer=(x,s,vf,w=1.2,hgt=1.3)=>{const zf=NR-NS*vf,z0=zf-.35,z1=z0+hgt,vb=vf-1.6,p=[];
  for(const dx of [-w/2,w/2])for(const v of [vb,vf])p.push([x+dx,s*v,z0-.8],[x+dx,s*v,z1]);
  for(const v of [vb,vf])p.push([x,s*v,z1+.55]);return hull(p)};
const dormers=[];for(const s of SIDES)for(const x of [-25.05,-8.85,9.5])dormers.push(dormer(x,s,5.0));

let solid=union([nave,transept,crossing,choir,apse,chimney,tower,...clocks,aisles,wings,choirAisles,ambulatory,...dormers]);

const cuts=[];
for(const s of SIDES){
  // schip: drie rondboogvensters en een tweelicht per zijde boven de zijbeuk
  for(const x of [-25.52,-20.13,-14.65])cuts.push(niche([x,s*NW],[0,s],2.1,h(91.2),h(94.0)));
  for(const x of [-9.43,-8.27])cuts.push(niche([x,s*NW],[0,s],.75,h(92.6),h(93.9)));
  // zijbeuken: lage rechthoekige vensters onder de schipvensters
  for(const x of [-25.52,-20.13,-14.65])cuts.push(square([x,s*9.5],[0,s],1.8,h(87.4),h(88.3)));
  // transeptgevels: drielicht en een klein drielicht in de top
  for(const dx of [-1.55,0,1.55])cuts.push(niche([dx,s*TL],[0,s],1.2,h(91.1),h(94.7)));
  for(const dx of [-1.05,0,1.05])cuts.push(niche([dx,s*TL],[0,s],.8,h(99.1),h(100.7)));
  // lage strook voor het transept: deur (zuid) en vensters
  if(s<0)cuts.push(square([-9.05,s*13.1],[0,s],1.5,B-.1,h(88.8)));else cuts.push(square([-9.05,s*13.1],[0,s],1.6,h(87.4),h(88.3)));
  for(const x of [-3,3])cuts.push(square([x,s*13.1],[0,s],1.6,h(87.4),h(88.3)));
  // koor: rondboogvenster in de rechte travee, koorzijbeuk met twee lage vensters
  cuts.push(niche([15.2,s*KW],[0,s],1.4,h(92.0),h(95.0)));
  for(const x of [14,16.5])cuts.push(square([x,s*11.94],[0,s],1.6,h(87.4),h(88.3)));
  // westelijke aanbouwen naast de toren: deur (noord) en venster (zuid)
  cuts.push(s>0?niche([-31.65,6.3],[-1,0],1.4,B-.1,h(88.9)):niche([-31.65,-6.3],[-1,0],1.4,h(87.2),h(89.0)));
}
// apsis: drie rondboogvensters; omgang: vijf lage vensters
for(const a of [0,50,-50]){const r=a*Math.PI/180,n=[Math.cos(r),Math.sin(r)];cuts.push(niche([KX1+KW*n[0],KW*n[1]],n,1.4,h(91.4),h(95.1)))}
for(const a of [0,40,-40,75,-75]){const r=a*Math.PI/180,n=[Math.cos(r),Math.sin(r)];cuts.push(square([KX1+AR*n[0],AR*n[1]],n,1.6,h(87.4),h(88.3)))}
// westtoren: portaal, galmgaten op alle vier zijden
cuts.push(niche([WX-WH,0],[-1,0],1.8,B-.1,h(89.6),.4));
for(const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]])cuts.push(niche([WX+WH*nx,WH*ny],[nx,ny],1.7,h(106.4),h(108.9)));
// vieringtoren: twee rondboogvensters per zijde
for(const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]){const t=[-ny,nx];for(const a of [-3.6,3.6])cuts.push(niche([CW*nx+a*t[0],CW*ny+a*t[1]],[nx,ny],1.0,h(104.3),h(106.4)))}
// uurwerken: wijzerplaat als ondiepe nis
for(const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]])cuts.push(square([WX+3.25*nx,3.25*ny],[nx,ny],1.0,h(110.6),h(111.6),.2));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Sint-Bavokerk Nuth',origin:O,xAxis:[+EX[0].toFixed(5),+EX[1].toFixed(5)],groundOffsetMetres:-.3,
  groundSamplePoints:[[-34.9,0],[-26,-10.2],[-16,-10.2],[-6,-13.9],[3,-13.9],[15,-12.7],[-26,10.2],[-16,10.2],[-6,13.9],[3,13.9],[15,12.7],[26.2,0]],
  replacesBuildings:['NL.IMBAG.Pand.0951100000003208'],
  description:'Westtoren en schip van 1763 met de uitbreiding van Ramakers (1923): lage zijbeuken, transept met vierkante vieringtoren onder een achtzijdig tentdak, lager koor met halfronde apsis en kooromgang; oorsprong midden in de vieringtoren, +X langs de as naar de apsis (oostnoordoost).',
  realWorld:{groundNapM:86.3,modelZeroNapM:Z0,naveRidgeNapM:105.0,naveEavesNapM:97.4,transeptRidgeNapM:105.1,crossingEavesNapM:107.2,crossingTopNapM:114.4,choirRidgeNapM:102.2,choirEavesNapM:95.8,aisleEavesNapM:89.4,towerCorniceNapM:110.3,spireTopNapM:122.0,lengthM:60.5,widthTransseptM:26.2},
  sources:['https://nl.wikipedia.org/wiki/Sint-Bavokerk_(Nuth)','https://www.openstreetmap.org/way/277864438','https://commons.wikimedia.org/wiki/Category:Sint-Bavokerk_(Nuth)','https://service.pdok.nl/lv/bag/wfs/v2_0','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0951100000003208','https://service.pdok.nl/rws/ahn/wcs/v1_0','https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
