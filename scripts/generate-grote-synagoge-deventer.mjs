import {Manifold,CrossSection,union,hull,prism,rect,box,dome,writeLandmark,scale} from './efteling-kit.mjs';
import {readFile,writeFile} from 'node:fs/promises';import path from 'node:path';
// Grote Synagoge Deventer (Golstraat, J.A. Mulock Houwer 1892). Gebouwstelsel: x langs de nok naar het oosten
// (de voorgevel ligt op x = -12,06), y naar het noorden, hart van de zaal op RD 207886,0 474149,9.
// Maten: BAG-contour, 3D BAG LoD2.2 (nok NAP 23,80, helling 0,753) en AHN dsm_05m; geveldetails van frontale foto's (~70 px/m).
const slug='grote-synagoge-deventer',B=-.3,O=[207886,474149.9],axis=[.99875,-.05007],VC=.2;
const roofed=(poly,planes,z=30)=>{let s=prism(poly,B,z);for(const [a,b,c] of planes){const n=Math.hypot(a,b,1);s=s.trimByPlane([a/n,b/n,-1/n],-c/n)}return s};
const mirror=m=>m.mirror([0,1,0]).translate([0,2*VC,0]); // spiegel om de lengteas y = VC
// Cilinder met de as langs x (voor bogen en ronde nissen), van x0 tot x1.
const xCyl=(x0,x1,y,z,r,n=40)=>Manifold.cylinder(x1-x0,r,r,n).rotate([0,90,0]).translate([x0,y,z]);
const yCyl=(y0,y1,x,z,r,n=40)=>Manifold.cylinder(y1-y0,r,r,n).rotate([-90,0,0]).translate([x,y0,z]);
const upper=(m,z)=>m.trimByPlane([0,0,1],z);

// Zaal onder een zadeldak, nok NAP 23,80 (14,56 m), goten ~9,1 m, helling 0,753 (37°); oostgevel recht.
const RIDGE=14.56,SL=.753;
const hall=roofed(rect(-11.3,-7,11.1,7.4),[[0,-SL,RIDGE+SL*VC],[0,SL,RIDGE-SL*VC]]);
// Middenrisaliet: 0,72 m voor de gevel, halfronde geveltop (aanzet 10,2 m, straal 3,85 m).
const SPRING=10.2,R=3.85,RX0=-12.06,RX1=-10.9;
const risalit=union([box(RX0,VC-4.38,B,RX1,VC+4.38,SPRING),upper(xCyl(RX0,RX1,VC,SPRING,R,64),SPRING)]);
// Tuitstuk met drie panelen, schouders en de ronde tafels van de wet (tot 16,9 m; het AHN ziet alleen het brede onderstuk, 15,1 m).
const tuit=union([box(RX0,VC-1.55,13,-11.1,VC+1.55,15.1),
  hull([[RX0,VC-1.35,15.05],[RX0,VC+1.35,15.05],[RX0,VC-1.35,15.2],[RX0,VC+1.35,15.2],[RX0,VC-.82,15.6],[RX0,VC+.82,15.6]].flatMap(([x,y,z])=>[[x,y,z],[-11.16,y,z]])),
  box(RX0,VC-.82,15.1,-11.16,VC+.82,16.1),upper(xCyl(RX0,-11.16,VC,16.1,.82,32),16.1)]);
// Hoekpartijen naast het risaliet (eerste travee van de zijgevels): borstwering met kanteel, klokvormig dak tot 11,4 m.
const sideBlock=()=>{
  const base=box(-11.3,4.58,B,-7.3,7.4,8.65);
  const parapet=union([box(-11.3,4.58,8.6,-10.7,7.4,9.25),box(-11.3,6.8,8.6,-7.3,7.4,9.25)]).subtract(box(-9.75,6.7,8.75,-8.85,7.5,9.4));
  const bell=hull([[-10.7,4.58,8.6],[-7.3,4.58,8.6],[-7.3,6.8,8.6],[-10.7,6.8,8.6],[-10.4,4.58,10.4],[-7.7,4.58,10.4],[-7.7,6.3,10.4],[-10.4,6.3,10.4],[-9.9,4.58,11.4],[-8.5,4.58,11.4],[-8.5,5.6,11.4],[-9.9,5.6,11.4]]);
  return union([base,parapet,bell]);
};
const north=sideBlock(),south=mirror(sideBlock());
// Minaretvormige torentjes: vierkante schacht op een console, lantaarn en uikoepel.
const onion=(x,y,z0,z1)=>{const h=z1-z0;return dome([x,y],[[.4,z0-.05],[.5,z0+.25*h],[.47,z0+.45*h],[.3,z0+.7*h],[.1,z0+.92*h],[.02,z1]],24)};
const sq=(x,y,s,z0,z1)=>box(x-s/2,y-s/2,z0,x+s/2,y+s/2,z1);
const corbel=(x,y,s,z)=>hull([[x-s/2,y-s/2,z],[x+s/2,y-s/2,z],[x+s/2,y+s/2,z],[x-s/2,y+s/2,z],[x-.2,y-.2,z-.65],[x+.2,y-.2,z-.65],[x+.2,y+.2,z-.65],[x-.2,y+.2,z-.65]]);
const cornerTower=(x,y)=>union([corbel(x,y,1,4.6),sq(x,y,1,4.6,8.85),sq(x,y,.9,8.8,9.95),onion(x,y,9.95,10.85)]);
const risalitTower=(x,y)=>union([corbel(x,y,.9,5.5),sq(x,y,.9,5.5,10.15),hull([[x-.45,y-.45,10.1],[x+.45,y-.45,10.1],[x+.45,y+.45,10.1],[x-.45,y+.45,10.1],[x-.5,y-.5,10.15],[x+.5,y-.5,10.15],[x+.5,y+.5,10.15],[x-.5,y+.5,10.15],[x-.5,y-.5,10.5],[x+.5,y-.5,10.5],[x+.5,y+.5,10.5],[x-.5,y+.5,10.5]]),sq(x,y,.9,10.45,12.9),onion(x,y,12.9,14.2)]);
const towers=[cornerTower(-11,7.1),cornerTower(-7.6,7.1),cornerTower(-11,2*VC-7.1),cornerTower(-7.6,2*VC-7.1),risalitTower(-11.75,VC+4.4),risalitTower(-11.75,VC-4.4)];
// Portaal met uitkragende kroonlijst voor de ingang.
const portal=union([box(-12.66,VC-1.8,B,-12.0,VC+1.8,4.3),hull([[-12.66,VC-1.8,4.1],[-12.66,VC+1.8,4.1],[-12.86,VC-2,4.3],[-12.86,VC+2,4.3],[-12.86,VC-2,4.9],[-12.86,VC+2,4.9],[-12,VC-2,4.1],[-12,VC+2,4.1],[-12,VC-2,4.9],[-12,VC+2,4.9]])]);
// Oostzijde: lager koor (aron) met zadeldak, nis van de aron, platte aanbouwen (BAG/AHN 5,64 en 4,36 m).
const apse=roofed(rect(11,-3.2,13.1,3.8),[[0,-.7,10.75+.7*.3],[0,.7,10.75-.7*.3]]);
const aron=box(13,-1.03,B,13.91,1.1,5);
const annexNE=prism([[11,1.1],[16.17,1.09],[16.17,6.51],[11.86,7],[11,7.1]],B,5.64);
const annexSE=box(11,-6.81,B,13.11,-3.21,4.36);
let solid=union([hall,risalit,tuit,north,south,...towers,portal,apse,aron,annexNE,annexSE]);
// Blinde nissen (0,3–0,4 m): drielicht onder hoefijzerbogen, roosvensters, deur, vensters van de noordgevel.
const archNicheX=(x0,x1,y,w,z0,z1)=>union([box(x0,y-w/2,z0,x1,y+w/2,z1-w/2),upper(xCyl(x0,x1,y,z1-w/2,w/2,24),z1-w/2)]);
const archNicheY=(y0,y1,x,w,z0,z1)=>union([box(x-w/2,y0,z0,x+w/2,y1,z1-w/2),upper(yCyl(y0,y1,x,z1-w/2,w/2,24),z1-w/2)]);
const cuts=[];
for(const d of [-1.3,0,1.3])cuts.push(archNicheX(-12.2,-11.7,VC+d,.85,6.6,9.7));
cuts.push(xCyl(-12.2,-11.75,VC,11.6,.9),xCyl(-11.45,-11.0,VC+5.55,7,.65),xCyl(-11.45,-11.0,VC-5.55,7,.65),yCyl(7.1,7.55,-9.3,7,.65));
cuts.push(box(-9.8,7.1,2.8,-8.8,7.55,5.2));
for(const d of [-1.05,0,1.05])cuts.push(box(-12.2,VC+d-.33,14.15,-11.75,VC+d+.33,14.85));
cuts.push(box(-12.8,VC-.63,B-.1,-12.36,VC+.83,3.6));
for(const x of [-5,-.4,4.2,8.8])cuts.push(archNicheY(7.05,7.5,x,1.2,5,7.6));
solid=solid.subtract(union(cuts));
if(process.argv.includes('--components'))for(const c of solid.decompose())console.log('component',c.volume(),c.boundingBox());
await writeLandmark({slug,base:B,nodes:[['building:synagoge',solid]],catalog:{name:'Grote Synagoge Deventer',origin:O,xAxis:axis,groundOffsetMetres:-.3,replacesBuildings:['NL.IMBAG.Pand.0150100000000597'],description:'Zaalsynagoge (1892) met middenrisaliet, halfronde geveltop met wetstafels, minaretvormige torentjes, gekanteelde hoekpartijen en lager oostkoor; gevel naar het westen (Golstraat).',realWorld:{groundNapM:9.24,ridgeNapM:23.8,eavesM:9.14,roofSlope:.753,risalitArchTopM:14.05,tabletTopM:16.92,risalitTowerTopM:14.2,cornerTowerTopM:10.85,sideBlockRoofTopM:11.4,apseRidgeM:10.75,annexNeM:5.64,annexSeM:4.36},sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/510759','https://nl.wikipedia.org/wiki/Grote_Synagoge_van_Deventer','https://commons.wikimedia.org/wiki/Category:Synagogue,_Deventer','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0150100000000597','https://service.pdok.nl/lv/bag/wfs/v2_0','https://service.pdok.nl/rws/ahn/wcs/v1_0']}});
const i=process.argv.indexOf('--out'),root=i>=0&&process.argv[i+1]?path.resolve(process.argv[i+1]):path.join(import.meta.dirname,'../models'),dir=path.join(root,slug),input=await readFile(path.join(dir,`${slug}-1-${scale}.stl`)),n=input.readUInt32LE(80);for(const target of [1000,100]){if(target===scale)continue;const result=Buffer.from(input);result.fill(0,0,80);result.write(`NederPrint ${slug} 1:${target} mm Z-up`.slice(0,79),0,80,'ascii');for(let t=0;t<n;t++)for(let k=0;k<9;k++){const off=84+t*50+12+k*4;result.writeFloatLE(input.readFloatLE(off)*scale/target,off)}await writeFile(path.join(dir,`${slug}-1-${target}.stl`),result)}const mf=path.join(dir,`${slug}.json`),j=JSON.parse(await readFile(mf,'utf8'));j.printFiles=[...new Set([`${slug}-1-${scale}.stl`,`${slug}-1-1000.stl`,`${slug}-1-100.stl`])];await writeFile(mf,JSON.stringify(j,null,2));
