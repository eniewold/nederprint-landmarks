// Heilige Familiekerk in 't Kruis. +X loopt vanaf de straat naar het koor.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'h-familiekerk-heerhugowaard';
const origin = [118254,518163];
const angle = -48.5*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -2.75;
const base = -.47;
const z = nap => nap-groundNap;

function roofed(plan,planes) {
  let solid = prism(plan,base,z(25));
  for (const [a,b,c] of planes) {
    const n=Math.hypot(a,b,1);
    solid=solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

const naveRoof = [[-.017,1.227,9.484],[.022,-1.232,20.78]];
const nave = roofed([
  [-18.16,-3.50],[-12.90,-3.50],[-12.91,-4.99],[3.73,-4.86],
  [3.74,12.39],[.32,12.39],[.33,13.90],[-13.27,13.94],[-13.31,12.44],[-18.19,12.31],
],naveRoof);
const crossingSides = [
  roofed([[-9.12,-4.97],[2.78,-4.87],[2.75,.91],[-8.75,1.01]],
    [[1.253,-.012,17.039],[-1.230,-.039,6.927]]),
  roofed([[-9.58,6.68],[.46,6.68],[.33,13.90],[-9.56,13.93]],
    [[1.235,.019,16.891],[-1.230,.003,6.800]]),
];
const chancel = roofed([
  [3.43,-1.68],[9.41,-2.81],[10.35,-2.79],[10.89,-.12],[12.28,.53],
  [14.81,1.94],[15.96,4.49],[14.67,7.78],[12.06,8.63],[12.20,9.65],
  [10.56,11.87],[8.78,12.04],[3.51,12.09],
],[
  [-.051,1.502,7.876],[.013,-1.509,21.432],[-1.382,-.705,34.143],[-1.324,.792,26.454],
]);
const smallChapels = [
  roofed([[9.41,-2.80],[10.35,-2.79],[12.19,-2.16],[12.45,-.68],[12.28,.53],[10.62,1.18],[9.34,.40]],
    [[.905,-.731,-.739],[-1.669,.723,27.415],[.32,1.61,5.84],[-.31,-1.48,12.71]]),
  roofed([[8.46,9.38],[11.74,8.78],[12.06,8.63],[12.48,9.99],[11.92,11.33],[10.56,11.87],[8.77,12.03]],
    [[1.366,.813,-14.118],[.734,-1.571,16.822],[-1.863,-.679,35.845],[-.56,1.48,.76]]),
];
const boiler = roofed(rect(4.78,11.53,10.57,15.44),[[.004,-.027,1.13]]);
const sideEntry = roofed(rect(5.22,10.72,10.55,13.18),[[.01,-.76,14.18]]);
const connector = roofed([
  [-1.46,-8.26],[3.05,-8.22],[3.01,-4.30],[3.92,-3.19],[8.65,-1.03],[9.37,-2.70],[9.63,-16.68],[-1.45,-13.31],
],[[.81,-.005,.937],[-.735,-.033,11.55],[.016,-.779,-1.923]]);
const rectory = roofed([
  [-2.99,-21.91],[10.12,-21.77],[10.01,-16.58],[9.63,-16.58],
  [9.58,-9.41],[-1.46,-8.5],[-1.41,-13.14],[-2.95,-13.18],
],[[.788,.001,5.754],[-.006,.785,21.629],[-.735,-.033,11.55],[.016,-.779,-1.923]]);
const rectoryWing = roofed([
  [-2.99,-21.91],[6.36,-21.80],[6.25,-16.45],[3.21,-13.14],[-2.95,-13.18],
],[[.782,.015,7.098],[.006,-.781,-5.716],[-.006,.785,21.629],[-.76,0,10.73]]);
const masonryConnection = roofed([
  [2.78,-6.32],[9.50,-6.30],[9.41,-2.62],[3.80,-1.30],[2.78,-3.65],
],[[0,.165,2.50]]);
const roofConnector = roofed(rect(7.10,-4.67,9.62,-2.65),[[-.735,-.033,11.55]]);
const chimney = prism(rect(3.21,-10.51,4.16,-9.58),z(4.98),z(7.88));

const porch = roofed([
  [-18.09,1.81],[-18.13,7.02],[-19.62,7.03],[-22.12,4.54],[-22.12,4.22],[-19.52,1.75],
],[[1.24,0,30.77],[.19,1.27,3.55],[.19,-1.32,15.27]]);
const porchMast = hull([
  ...ring3(rect(-22.68,3.96,-21.67,4.87),base),
  ...ring3(rect(-22.62,4.03,-21.65,4.77),z(5.71)),
]);
const frontTop = roofed(rect(-17.96,3.00,-16.30,5.79),[
  [0,1.58,10.33],[0,-1.58,24.21],
]);
const frontOpening = hull([
  ...[-18.38,-15.98].flatMap(x=>
    [[3.91,13.72],[4.90,13.72],[4.90,15.42],[4.404,16.39],[3.91,15.42]].map(([y,h])=>[x,y,z(h)])),
]);

const [tx,ty] = [11.77,4.63];
const towerFoot = rect(tx-.72,ty-.75,tx+.72,ty+.75);
const towerShaft = prism(towerFoot,z(12.38),z(15.71));
const towerSpire = hull([
  ...ring3(rect(tx-.66,ty-.69,tx+.66,ty+.69),z(15.45)),
  ...ring3(rect(tx-.83,ty-.85,tx+.83,ty+.85),z(15.91)),
  [tx,ty,z(18.38)],
]);

function pier([x,y],[nx,ny],width,reach,knee,top) {
  return hull([[-.20,base],[reach,base],[reach,z(knee)],[-.19,z(top)]].flatMap(([d,h])=>
    [-width/2,width/2].map(s=>[x+nx*d-ny*s,y+ny*d+nx*s,h])));
}

const piers = [
  ...[-13.26,-9.48,-4.10,-.04].map(x=>pier([x,13.93],[0,1],.91,.73,1.74,4.66)),
  ...[-12.47,-8.94,-4.03,.22].map(x=>pier([x,-4.98],[0,-1],.92,.56,1.81,3.63)),
  ...[-2.22,11.16].map(y=>pier([-18.16,y],[-1,0],.93,.48,1.76,4.80)),
  pier([14.79,1.96],[.58,-.81],.92,.58,2.77,6.76),
  pier([15.86,4.51],[1,0],.93,.64,2.95,6.92),
  pier([14.67,7.75],[.50,.86],.93,.51,2.95,6.55),
];

function niche([x,y],[nx,ny],width,sill,spring,apex,depth) {
  const w = width/2;
  const points = [[-w,sill],[w,sill],[w,spring],[.69*w,(spring+apex)/2],
    [0,apex],[-.69*w,(spring+apex)/2],[-w,spring]];
  const ring=(d,drop)=>points.map(([s,h],i)=>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2 ? drop : 0))]);
  return hull([...ring(.23,0),...ring(-depth,2.15*(depth+.23))]);
}

const relief = [
  ...[-11.47,-6.84,-1.96].map(x=>niche([x,13.92],[0,1],1.63,.02,3.17,4.36,.41)),
  ...[-10.93,-6.62,-1.68].map(x=>niche([x,-4.97],[0,-1],1.64,.04,2.97,4.05,.40)),
  niche([-4.15,13.92],[0,1],1.28,5.97,7.96,8.76,.39),
  niche([-4.15,-4.96],[0,-1],1.28,5.74,7.71,8.57,.39),
  niche([15.39,3.17],[.91,-.41],1.37,.68,5.27,6.72,.38),
  niche([15.32,6.14],[.92,.39],1.31,.80,5.23,6.68,.37),
  niche([13.54,8.14],[.31,.95],1.27,.79,5.20,6.63,.36),
  niche([13.46,1.19],[.48,-.88],1.23,.81,4.95,6.18,.36),
  niche([12.37,-1.29],[1,-.15],.95,.31,3.48,4.47,.36),
  niche([12.17,-2.16],[.27,-.96],.93,.31,3.37,4.46,.36),
  niche([12.42,10.20],[1,.23],.93,.18,3.37,4.18,.35),
  niche([11.39,11.55],[.38,.93],.95,.21,3.25,4.16,.33),
  niche([-20.64,2.87],[-.70,-.71],1.07,-2.12,.28,.35,.33),
  niche([-20.75,5.88],[-.70,.71],1.13,-2.12,.28,.35,.33),
  ...[-20.25,-17.35,-14.50].flatMap(y=>[
    niche([-2.96,y],[-1,0],1.22,-1.62,.35,.42,.29),
    niche([-2.96,y],[-1,0],1.24,1.52,3.54,3.61,.28),
  ]),
  ...[-11.75,-9.62].flatMap(y=>[
    niche([-1.43,y],[-1,0],1.22,-1.60,.31,.40,.29),
    niche([-1.43,y],[-1,0],1.23,1.51,3.48,3.57,.28),
  ]),
  ...[-.8,2.27,5.55,8.45].flatMap(x=>[
    niche([x,-21.86],[0,-1],1.36,-1.45,.42,.49,.32),
    niche([x,-21.86],[0,-1],1.33,1.49,3.50,3.58,.29),
  ]),
  ...[-18.86,-15.58,-11.89,-8.64,-5.51].flatMap(y=>[
    niche([9.93,y],[1,0],1.25,-1.55,.40,.48,.30),
    niche([9.93,y],[1,0],1.27,1.55,3.50,3.58,.28),
  ]),
  niche([tx,ty-.75],[0,-1],.71,14.50,15.37,15.51,.18),
  niche([tx,ty+.75],[0,1],.71,14.50,15.37,15.51,.18),
  niche([tx-.72,ty],[-1,0],.70,14.50,15.37,15.51,.18),
  niche([tx+.72,ty],[1,0],.70,14.50,15.37,15.51,.18),
];

const facadeCross = union([
  hull([...ring3(rect(-18.15,4.18,-17.96,4.64),z(6.32)),
    ...ring3(rect(-18.25,4.18,-17.96,4.64),z(6.59)),
    ...ring3(rect(-18.25,4.18,-17.96,4.64),z(11.13))]),
  hull([...ring3(rect(-18.15,3.20,-17.96,5.62),z(9.27)),
    ...ring3(rect(-18.25,3.20,-17.96,5.62),z(9.47)),
    ...ring3(rect(-18.25,3.20,-17.96,5.62),z(9.79))]),
]);

const model=union([nave,...crossingSides,chancel,...smallChapels,boiler,sideEntry,connector,rectory,
  rectoryWing,masonryConnection,roofConnector,chimney,porch,porchMast,frontTop,towerShaft,towerSpire,
  ...piers,facadeCross]).subtract(union([...relief,frontOpening]));
const parts=model.decompose();
if(model.status()!=='NoError'||model.genus()!==1||parts.length!==1) {
  throw new Error('Verwacht één gesloten bouwvolume met één frontopening: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs=downFaces(model,base);
if(overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));
console.log(JSON.stringify({ bounds:model.boundingBox(), volume:model.volume() }));

await writeLandmark({
  slug,base,nodes:[['building:kerk',model]],
  catalog:{
    name:'H. Familiekerk (Heerhugowaard)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-24,-8],[-23,-4],[-25,0],[-25,4],[-24,9],[-21,12],[-19,15],[-16,17],
      [-12,17],[-6,17],[0,17],[4,18],[8,18],[12,16],[15,12],[17,9],[18,1],[17,-5],
      [17,-10],[13,-16],[12,-22],[5,-24],[-3,-24],[-6,-19],[-5,-12],[-10,-11],[-16,-9],[-20,-8]],
    replacesBuildings:['NL.IMBAG.Pand.0398100000000583'],
    description:'Witgepleisterde kruiskerk in ’t Kruis met de overhoekse entree, open voorste dakruiter, koorruiter en aangebouwde pastorie.',
    realWorld:{groundNapM:groundNap,naveRidgeNapM:15.13,chancelTipNapM:18.38,
      frontBellGableNapM:17.27,bagFootprintM2:771.35},
    sources:[
      'https://www.dijkenwaard.nl/fileadmin/bestanden/Wonen_en_leven/Bouwen_en_verbouwen/Concept_erfgoedbeleid_DenW_Erfgoed_voor_onze_toekomst_120225KL.pdf#page=54',
      'https://www.ontdekdijkenwaard.nl/storage/uploads/Routes/Kerkenroute%20boekje.pdf#page=2',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0076.php',
      'https://commons.wikimedia.org/wiki/File:Heilige_Familiekerk_en_pastorie,_t_Kruis.jpg',
      'https://www.rodi.nl/dijkenwaard/nieuws/477813/kerstvieringen-in-de-familieparochie-in-t-kruis',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0398100000000583',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
