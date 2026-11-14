import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Evangelisch-Lutherse kerk Culemborg (Achterstraat 2, hoek Goilberdingerstraat, rijksmonument 11525): neoclassicistische
// zaalkerk uit 1839 op de plaats van de kapel van het Sint-Pietersgasthuis (1386 vermeld, in 1676 lutherse hofkapel).
// Schilddak met het schild aan de straatgevel (oost) en een recht einde tegen het hogere buurpand in het westen, zeshoekig
// houten koepeltorentje op een vierkante voet boven de top van het schild, spitsboogvensters tussen lisenen, kroonlijst,
// voorgevel met oculus en ingang in een empire-omlijsting; lage aanbouw met lessenaarsdak achter de noordwesthoek.
// Stelsel: u langs de nok (west -> straatgevel, 28,3 graden in RD), v haaks daarop naar het noordwesten; u=0,v=0 is de
// zuidwesthoek (RD 143706,6; 441092,6). Maten: BAG-pand 0216100000005021 en AHN dsm_05m (goot NAP 12,0, nok 17,25,
// torentje 21,16 in een cel van 0,5 m), maaiveld NAP 5,25. Gevelindeling, kroonlijst en torentje geschat uit foto's.
// De kerk staat tegen buurpanden (west 0216100000002505, noord 0216100000005022): alleen het eigen pand is gemodelleerd.
const slug='evangelisch-lutherse-kerk-culemborg',B=-.3,O=[143713.2,441101.43],axis=[.8805,.4741],U0=10,V0=4.65;
const L=20.15,W=9.3,RIDGE=12.0,K=1.13,EAVE=RIDGE-K*W/2,HIP=L-W/2; // goot 6,75 m, dakhelling 48,5 graden
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Zaal: westgevel volgt de BAG (0,73 m scheef over de breedte), schild aan de straatgevel.
const wx=v=>.0785*v;
const HALL=[[0,0],[L,0],[L,W],[wx(W),W]];
const hall=roofed(HALL,[[0,K,RIDGE-K*W/2],[0,-K,RIDGE+K*W/2],[-K,0,RIDGE+K*HIP]]);
// Kroonlijst rondom (niet tegen het westelijke buurpand): 0,35 m uit de gevel op een kraag van 45 graden.
const D=.35,C0=6.05,C1=EAVE;
const corniceRing=(d,z)=>[[wx(-d),-d,z],[L+d,-d,z],[L+d,W+d,z],[wx(W+d),W+d,z]];
const cornice=hull([...corniceRing(0,C0),...corniceRing(D,C0+D),...corniceRing(D,C1)]);
// Lisenen langs de zuidgevel (zes traveeën van 3,3 m, de oostelijke zonder venster) en brede hoeklisenen aan de voorgevel.
const pil=[];for(const u of [3.6,6.9,10.2,13.5,16.8])pil.push(prism(rect(u-.28,-.3,u+.28,.1),B,C0+.2));
for(const u of [6.9,10.2])pil.push(prism(rect(u-.28,W-.1,u+.28,W+.3),B,C0+.2));
pil.push(prism(rect(L-.8,-.3,L+.3,.8),B,C0+.2),prism(rect(L-.1,W-.8,L+.3,W),B,C0+.2));
// Ingangsomlijsting (2,4 m breed, kroonlijstje op 4,15 m) midden in de voorgevel.
const portal=union([prism(rect(L-.1,V0-1.2,L+.3,V0+1.2),B,3.9),hull([[L-.1,V0-1.2,3.85],[L+.3,V0-1.2,3.85],[L+.3,V0+1.2,3.85],[L-.1,V0+1.2,3.85],[L-.1,V0-1.35,4.0],[L+.45,V0-1.35,4.0],[L+.45,V0+1.35,4.0],[L-.1,V0+1.35,4.0],[L-.1,V0-1.35,4.2],[L+.45,V0-1.35,4.2],[L+.45,V0+1.35,4.2],[L-.1,V0+1.35,4.2]])]);
// Aanbouw achter de noordwesthoek (BAG), lessenaarsdak van 4,1 m naar 2,5 m (AHN 9,2 en 7,9 NAP), aflopend naar het oosten.
const annex=roofed([[.85,9],[4.06,9],[4.56,17.56],[.48,17.7],[.16,12.07],[.95,12.06]],[[-.35,0,4.1]],8);
// Koepeltorentje boven de top van het schild: vierkante voet 1,8 m met kraag, zeshoekige lantaarn, hoofdgestel, koepel en makelaar.
const TU=15.5,TV=V0,hex=(r,z,ph=0)=>Array.from({length:6},(_,k)=>{const a=ph+k*Math.PI/3;return [TU+r*Math.cos(a),TV+r*Math.sin(a),z]});
const sq=(h,z)=>[[TU-h,TV-h,z],[TU+h,TV-h,z],[TU+h,TV+h,z],[TU-h,TV+h,z]];
const tBase=union([prism(rect(TU-.9,TV-.9,TU+.9,TV+.9),9,12.6),hull([...sq(.9,12.6),...sq(1.08,12.78),...sq(1.08,12.95)])]);
const lantern=hull([...hex(.95,12.9),...hex(.95,14.55)]);
const entab=hull([...hex(.95,14.5),...hex(1.1,14.65),...hex(1.1,14.95)]);
const cupola=union([hull([...hex(1.0,14.9),...hex(.97,15.15),...hex(.82,15.4),...hex(.55,15.6),...hex(.25,15.75)]),hull([...hex(.16,15.7),[TU,TV,16.8]])]);
let solid=union([hall,cornice,...pil,portal,annex,tBase,lantern,entab,cupola]);
// Blinde nissen: spitsboogvensters (zuid vijf, noord twee in de open travee, voorgevel twee), ingang, oculus, galmbogen.
const niche=([pu,pv],[nu,nv],w,z0,z1,depth=.35)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-.1,depth])p.push([pu-nv*a-nu*d,pv+nu*a-nv*d,b]);return hull(p)};
const cuts=[];
for(const u of [1.95,5.25,8.55,11.85,15.15])cuts.push(niche([u,0],[0,-1],1.25,2.1,5.8));
for(const u of [5.25,8.55])cuts.push(niche([u,W],[0,1],1.25,2.1,5.8));
for(const v of [V0-2.5,V0+2.5])cuts.push(niche([L,v],[1,0],1.35,2.3,5.95));
cuts.push(niche([L+.3,V0],[1,0],1.4,.05,3.3,.65));
// Oculus (1,1 m): onderste helft rond, bovenkant met een spitse top van 45 graden, zodat de nis zonder steun print.
{const r=.55,zc=5.15,p=[];for(let k=0;k<=8;k++){const a=Math.PI+k*Math.PI/8;for(const d of [-.1,.35])p.push([L-d,V0+r*Math.cos(a),zc+r*Math.sin(a)])}for(const d of [-.1,.35])p.push([L-d,V0,zc+r*1.35]);cuts.push(hull(p))}
for(let k=0;k<6;k++){const a=Math.PI/6+k*Math.PI/3,r=.82;cuts.push(niche([TU+r*Math.cos(a),TV+r*Math.sin(a)],[Math.cos(a),Math.sin(a)],.55,13.15,14.35,.3))}
solid=solid.subtract(union(cuts)).translate([-U0,-V0,0]);
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
// Maaiveldpunten 0,7-0,9 m buiten de vrije gevels: Goilberdingerstraat (zuid), Achterstraat (voorgevel), binnenplaats (noord).
const GS=[[-8,-5.45],[-3,-5.45],[2,-5.45],[7,-5.45],[10.95,-2],[10.95,2],[-4.5,5.45],[-1.5,5.45],[-4.8,9.35]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Evangelisch-Lutherse Kerk Culemborg',origin:O,xAxis:axis,groundOffsetMetres:-.4,groundSamplePoints:GS,replacesBuildings:['NL.IMBAG.Pand.0216100000005021'],description:'Neoclassicistische zaalkerk uit 1839 met schilddak, zeshoekig koepeltorentje, spitsboogvensters tussen lisenen en kroonlijst; straatgevel aan +X, buurpanden in het westen en noorden blijven PDOK; gevelindeling en torentje geschat uit foto\'s.',realWorld:{groundNapM:5.25,eaveNapM:12.0,ridgeNapM:17.25,turretDomeNapM:21.1,turretFinialNapM:22.05,lengthM:20.15,widthM:9.3},sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/11525','https://nl.wikipedia.org/wiki/Lutherse_kerk_(Culemborg)','https://commons.wikimedia.org/wiki/Category:Evangelische_Lutherse_Kerk,_Culemborg','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
