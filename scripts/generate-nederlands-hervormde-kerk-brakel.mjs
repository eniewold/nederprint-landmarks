import {union,hull,prism,rect,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Hervormde kerk Brakel (Marktplein 4, rijksmonument 10066, oorspronkelijk Sint-Maarten): laatgotische dorpskerk.
// Breed schip onder één zadeldak met lage gevels, een smaller en hoger eenbeukig koor met driezijdige sluiting onder
// dezelfde dakvlakken (schild per zijde), en een westtoren met traptoren aan de noordoosthoek en vierzijdige spits.
// Stelsel: u langs de nok (west -> oost), v naar het noorden. Maten: BAG-pand 0297100000000583, 3D BAG LoD2.2 (dakvlakken
// 52 graden, nok NAP 18,5) en AHN dsm_05m (nok 18,65, torenschacht 22,75, spits 28,6 in een cel van 0,5 m), maaiveld NAP 3,65.
const slug='nederlands-hervormde-kerk-brakel',B=-.3,O=[135024.0,425656.3],axis=[.99786,-.0654];
const RIDGE=15.0,K=1.3;                                  // nok boven maaiveld en dakhelling (52 graden) van schip en koor
const roofed=(poly,planes,z=40)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const saddle=[[0,K,RIDGE],[0,-K,RIDGE]];
// Schip: BAG-contour, zuidgevel loopt 0,3 m scheef; west een rechte topgevel tegen de toren, oost een rechte gevel naast het koor.
const nave=roofed([[-17,-8.15],[11.5,-7.81],[11.5,7.92],[-17,8.07]],saddle);
// Koor: 8,4 m breed tot u=19,55, dan drie zijden (hoeken uit de BAG) tot de oostgevel op u=21,58.
const CW=4.2,CE=RIDGE-K*CW,CHOIR=[[11.5,-CW],[19.55,-CW],[21.58,-1.3],[21.58,1.3],[19.55,CW],[11.5,CW]];
const facePlane=([u0,v0],[u1,v1])=>{const L=Math.hypot(u1-u0,v1-v0),nu=(v1-v0)/L,nv=-(u1-u0)/L,d=u0*nu+v0*nv;return [-K*nu,-K*nv,CE+K*d]};
const choir=roofed(CHOIR,[...saddle,facePlane(CHOIR[1],CHOIR[2]),facePlane(CHOIR[2],CHOIR[3]),facePlane(CHOIR[3],CHOIR[4])]);
// Westtoren 5,1 x 5,3 m tot 19,1 m (NAP 22,75) met vierzijdige spits van 66 graden tot 25,35 m (NAP 29,0).
const T0=-21.9,T1=-16.8,V0=-2.25,V1=3.05,TU=(T0+T1)/2,TV=(V0+V1)/2,TOP=19.1;
const tower=prism(rect(T0,V0,T1,V1),B,TOP);
const spire=hull([[T0,V0,TOP-.05],[T1,V0,TOP-.05],[T1,V1,TOP-.05],[T0,V1,TOP-.05],[TU,TV,25.35]]);
// Traptoren aan de noordoosthoek van de toren (driezijdig naar buiten, BAG), schacht tot 13 m met eigen spitsje tot 16 m.
const TT=[[-18.65,3],[-18.65,4.2],[-17.75,4.95],[-16.85,4.2],[-16.85,3]];
const turret=union([prism(TT,B,13),hull([...TT.map(([u,v])=>[u,v,12.95]),[-17.75,3.95,16]])]);
// Noordportaal (BAG 4,0 x 2,5 m) met lessenaarsdak van 29 graden: 4,3 m tegen de gevel, 2,95 m aan de voorkant.
const porch=roofed(rect(-5.76,7.6,-1.75,10.46),[[0,-.55,8.7]],8);
// Steunberen: schuine afdekking op elke versnijding. P = punt op de gevel, n = naar buiten.
const buttress=([pu,pv],[nu,nv],w,parts)=>union(parts.map(([dep,h])=>{const p=[];for(const a of [-w/2,w/2])for(const [d,z] of [[-.3,B],[dep,B],[dep,h-dep],[-.3,h]])p.push([pu-nv*a+nu*d,pv+nu*a+nv*d,z]);return hull(p)}));
const unit=(u,v)=>{const l=Math.hypot(u,v);return [u/l,v/l]};
const nS=unit(2.9,-2.03),nN=[nS[0],-nS[1]],bis=(a,b)=>unit(a[0]+b[0],a[1]+b[1]);
const CB=[[.9,4.5],[.55,7.6]];
const buttresses=[
  buttress([17,-CW],[0,-1],.8,CB),buttress([17,CW],[0,1],.8,CB),
  buttress([19.55,-CW],bis([0,-1],nS),.8,CB),buttress([19.55,CW],bis([0,1],nN),.8,CB),
  buttress([21.58,-1.3],bis([1,0],nS),.8,CB),buttress([21.58,1.3],bis([1,0],nN),.8,CB),
  buttress([-17,-3.97],[-1,0],.85,[[.9,3.8]]),                    // zuidwestelijke steunbeer op de westgevel van het schip
];
let solid=union([nave,choir,tower,spire,turret,porch,...buttresses]);
// Blinde nissen (0,3-0,4 m diep, spitse top): rondboogvensters van het schip, spitsboogvensters van het koor, noorddeur in
// het portaal, westdeur, westvenster, blinde lisenen en galmgaten (twee per zijde) in de toren, vensters in de westgevel.
const niche=([pu,pv],[nu,nv],w,z0,z1,depth=.45)=>{const r=w/2,p=[];for(const [a,b] of [[-r,z0],[r,z0],[r,z1-r],[0,z1],[-r,z1-r]])for(const d of [-.1,depth-.1])p.push([pu-nv*a-nu*d,pv+nu*a-nv*d,b]);return hull(p)};
const vS=u=>-8.15+(u+17)/28.5*.34,vN=u=>8.07-(u+17)/28.5*.15;
const cuts=[];
for(const u of [-13.6,-8.8,1.3,6.5])cuts.push(niche([u,vN(u)],[0,1],1.3,1.3,3.5));
for(const u of [-13.6,-8.8,-3.7,1.3,6.5])cuts.push(niche([u,vS(u)],[0,-1],1.3,1.3,3.5));
cuts.push(niche([-3.75,10.46],[0,1],1.4,.05,2.4));
for(const s of [-1,1])for(const [u,w] of [[14.6,1.5],[18.25,1.2]])cuts.push(niche([u,s*CW],[0,s],w,2.2,7.8));
const mid=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2];
cuts.push(niche(mid(CHOIR[1],CHOIR[2]),nS,1.4,2.2,7.8),niche(mid(CHOIR[3],CHOIR[4]),nN,1.4,2.2,7.8),niche([21.58,0],[1,0],1.3,2.2,7.8));
cuts.push(niche([T0,TV],[-1,0],1.5,.05,3),niche([T0,TV],[-1,0],1.8,4.2,8.6));
for(const s of [-1,1]){const v=s<0?V0:V1;for(const o of [-.8,.8]){cuts.push(niche([TU+o,v],[0,s],.9,15.4,18));if(s<0)cuts.push(niche([TU+o,v],[0,s],.9,9,13.5))}}
for(const o of [-.8,.8])cuts.push(niche([TU+o-.2,V1],[0,1],.9,9,12.4));     // noordzijde naast de traptoren
for(const o of [-.8,.8])cuts.push(niche([T0,TV+o],[-1,0],.9,15.4,18),niche([T1,TV+o],[1,0],.9,15.4,18));
cuts.push(niche([-17,-6.1],[-1,0],1.2,1,3.4),niche([-17,6.6],[-1,0],1.2,1,3.4));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
const GS=[[-14,8.85],[-8,8.85],[1,8.85],[8,8.85],[-14,-8.95],[-8,-8.95],[1,-8.95],[8,-8.95],[14,5],[14,-5],[-22.7,.4],[22.4,0]];
await writeLandmark({slug,base:B,nodes:[['building:kerk',solid]],catalog:{name:'Nederlands Hervormde Kerk Brakel',origin:O,xAxis:axis,groundOffsetMetres:-.45,groundSamplePoints:GS,replacesBuildings:['NL.IMBAG.Pand.0297100000000583'],description:'Laatgotische dorpskerk: breed schip en smaller, hoger koor met driezijdige sluiting onder één doorlopend zadeldak van 52 graden, westtoren met traptoren en vierzijdige spits; toren aan de westkant (-X), nissen en steunberen geschat.',realWorld:{groundNapM:3.65,naveEaveNapM:8.25,choirEaveNapM:13.2,ridgeNapM:18.65,towerShaftNapM:22.75,spireTipNapM:29.0},sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/10066','https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Brakel','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0297100000000583','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
