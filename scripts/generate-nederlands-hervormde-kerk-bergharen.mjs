import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde kerk Bergharen (Veldsestraat 16): laatgotische pseudobasiliek (1475-1525) onder één kap met knik
// (middenschip 53,6 graden, zijbeuken 41,4 graden), oostgevel van het schip met dichtgezette koorboog (koor
// gesloopt 1826), zijbeuken met steil schild aan de oostkant, en een veertiende-eeuwse westtoren die door de
// zijbeuken wordt omsloten, met achtzijdige ingesnoerde spits. Stelsel: u langs de as (west -> oost), v naar het noorden.
// Maten: BAG-pand 0296100000026493 (20,46 x 16,66 m), AHN dsm_05m (vlakken per beuk gefit), maaiveld NAP 8,7 m.
const slug='nederlands-hervormde-kerk-bergharen',B=-.3,O=[174095.41,428872.27],axis=[.99746,.0710];
const L=10.23,W=8.33;                                   // halve lengte en breedte van de BAG-contour
const RIDGE=15.3,KNIK=10.4,EAVE=6.2,KV=3.6;            // nok, knik bij |v|=3,6 en goot (m boven maaiveld)
const UP=(RIDGE-KNIK)/KV,LO=(KNIK-EAVE)/(W-KV);         // hellingen middenschip en zijbeuken
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
// Middenschip: steile vlakken tot de nok, rechte oostgevel. Zijbeuken: flauwere vlakken, steil schild aan de oostkant.
const nave=roofed(rect(-4.23,-KV,L,KV),[[0,UP,RIDGE],[0,-UP,RIDGE]]);
const HIP=2.2;
const aisles=roofed(rect(-L,-W,L,W),[[0,LO,KNIK+LO*KV],[0,-LO,KNIK+LO*KV],[-HIP,0,EAVE+HIP*L]]);
// Westtoren: schacht tot 14,45 m (NAP 23,15), spits van vierkant via achtkant (apothema 2,4 m op 16,3 m) tot 28,8 m.
const T0=-L,T1=-4.23,TV=3.2,TC=(T0+T1)/2,TOP=14.45;
const tower=prism(rect(T0,-TV,T1,TV),B,TOP);
const oct=[];for(let k=0;k<8;k++){const a=Math.PI/8+k*Math.PI/4,R=2.4/Math.cos(Math.PI/8);oct.push([TC+R*Math.cos(a),R*Math.sin(a),16.3])}
const spire=hull([[T0,-TV,TOP-.05],[T1,-TV,TOP-.05],[T1,TV,TOP-.05],[T0,TV,TOP-.05],...oct,[TC,0,28.8]]);
// Steunberen: tussen de traveeën en dubbel op de hoeken, met een versnijding op 2 m en schuine afdekking.
const but=(c,side,ori)=>{ // ori 'v': op een langsgevel (side=+-1), 'u': op een kopgevel
  const part=(dep,h)=>{const p=[];for(const a of [-.45,.45])for(const [d,z] of [[-.1,B],[dep,B],[dep,h-dep],[-.1,h]])p.push(ori==='v'?[c+a,side*(W+d),z]:[side*(L+d),c+a,z]);return hull(p)};
  return union([part(.9,2.4),part(.6,5.6)]);};
const buttresses=[];
for(const s of [-1,1]){for(const u of [-4.23,-.6,3,6.6,-9.78,9.78])buttresses.push(but(u,s,'v'));for(const v of [-7.88,7.88])buttresses.push(but(v,s,'u'))}
let solid=union([nave,aisles,tower,spire,...buttresses]);
// Blinde nissen: spitsboogvensters per travee, deur in de vierde travee van de zuidgevel, galmgaten (twee per kant),
// westdeur in de toren, dichtgezette koorboog in de oostgevel en de dichtgezette boogjes van de zijbeukkapellen.
const niche=(x,y,w,z0,z1,angle=0,depth=.7)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [0,depth])p.push([a,d,b]);return hull(p).rotate([0,0,angle]).translate([x,y,0])};
const cuts=[];
for(const u of [-7.2,-2.4,1.2,8.2]){cuts.push(niche(u,-W-.1,1.5,1.8,5.3),niche(u,W-.6,1.5,1.8,5.3))}
cuts.push(niche(4.8,-W-.1,1.5,3.4,5.3),niche(4.8,W-.6,1.5,1.8,5.3),niche(4.8,-W-.1,1.3,.05,2.8));
for(const s of [-1,1])for(const u of [-8.1,-6.4]){cuts.push(niche(u,s<0?-TV-.1:TV-.6,1,11.4,13.7))}
for(const v of [-.85,.85])cuts.push(niche(-L-.1,v,1,11.4,13.7,-90));
cuts.push(niche(-L-.1,0,1.3,.05,2.8,-90),niche(-L-.1,0,.6,7.2,8.6,-90,.5));
cuts.push(niche(L+.1,0,5.6,.05,8,90,.4));for(const v of [-5.9,5.9])cuts.push(niche(L+.1,v,3,.05,5.2,90,.4));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
const G=9.1,GS=[[-7.2,-G],[-2.4,-G],[4.8,-G],[8.2,-G],[-7.2,G],[-2.4,G],[4.8,G],[8.2,G],[-11,-4.5],[-11,4.5],[11,-4.5],[11,4.5]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Nederlands Hervormde Kerk Bergharen',origin:O,xAxis:axis,groundOffsetMetres:-.3,groundSamplePoints:GS,replacesBuildings:['NL.IMBAG.Pand.0296100000026493'],description:'Laatgotische pseudobasiliek onder één geknikte kap met door de zijbeuken omsloten westtoren en achtzijdige spits; toren aan de westkant (-X), nissen en steunberen geschat.',realWorld:{groundNapM:8.7,eaveNapM:14.9,ridgeNapM:24,towerShaftNapM:23.15,spireTipNapM:37.5},sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/9306','https://archimon.nl/gelderland/bergharenherv.html','https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Bergharen','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0296100000026493','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
