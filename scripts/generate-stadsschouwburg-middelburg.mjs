import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'stadsschouwburg-middelburg';
const origin = [32067,392120];
const angle = -7.31 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.64;
const base = -.72;
const z = nap => nap-groundNap;
const box = (x0,x1,y0,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const section = (plan,nap) => ring3(plan,z(nap));

const floorPlan = [[-20.889,-6.959],[3.014,-6.958],[3.014,-13.410],[31.251,-13.407],
  [31.247,25.142],[-20.891,25.345]];
const stageAnnex = [[-25.489,16.232],[-20.731,16.231],[-20.763,23.602],[-25.489,23.601]];
const west = prism(stageAnnex,base,z(8.27));
const baseShell = prism(floorPlan,base,z(18));

function roof(plan,[a,b,c]) {
  const size=Math.hypot(a,b,1);
  return prism(plan,base,z(22)).trimByPlane([a/size,b/size,-1/size],-z(c)/size).intersect(baseShell);
}

// Lage foyer en brede omlopende platte dakplaat.
const outer = roof(floorPlan,[.0015,-.00285,11.44]);
const foyerRoof = roof([[3.04,-13.53],[31.4,-13.53],[31.39,-5.24],[3.06,-5.14]],
  [.0003,.012,11.59]);

// Zaalvolume en de hogere toneeltoren met de kenmerkende omgezette inspringing.
const hallRoof = roof([[-4.50,.63],[15.52,.62],[16.18,15.98],[15.47,17.78],
  [6.36,17.68],[7.74,15.09],[5.50,15.07],[3.70,17.97],[-4.00,17.79],
  [-2.57,15.78],[-4.34,15.08]],[-.001,.001,14.105]);
const flyPlan = [[-17.26,.59],[-4.489,.61],[-4.351,15.021],[-4.095,15.407],
  [-2.681,15.759],[-4.024,17.759],[-17.18,17.439]];
const flyTower = prism(flyPlan,base,z(22.84));

const roofServices = [
  prism(box(-11.704,-10.65,15.622,16.73),z(22.69),z(23.43)),
  prism(box(-14.67,-12.56,13.50,15.00),z(22.68),z(22.98)),
  prism(box(6.35,8.0,15.51,17.47),z(11.22),z(15.10)),
  prism(box(-.96,2.1,20.11,22.78),z(11.25),z(12.88)),
  roof([[.98,21.98],[.89,20.2],[4.12,19.34],[3.64,17.82],[5.56,18.42],
    [6.73,18.04],[5.76,21.06]],[.082,-.037,13.45]),
  roof([[5.36,24.33],[6.58,23.16],[7.54,20.43],[8.49,20.07],
    [11.77,19.94],[11.52,20.87],[9.69,20.39],[9.12,21.45],[9.50,25.18]],
    [-.010,.0001,12.37]),
  roof([[18.48,3.10],[18.89,9.45],[22.48,8.52],[23.10,6.11],[24.93,5.63],
    [27.87,10.64],[26.62,6.12],[26.58,-2.14],[23.48,-4.05],[16.39,-.87]],
    [.005,.006,12.16]),
  prism(box(23.86,26.57,-1.91,3.77),z(11.28),z(13.11)),
  prism(box(21.02,23.33,1.97,6.14),z(11.37),z(13.19)),
  prism(box(22.44,25.60,6.38,8.58),z(11.35),z(12.59)),
  prism(box(26.29,30.52,-4.04,-2.92),z(11.21),z(12.29)),
];

const panelBanks=[];
for(const [x0,x1] of [[4.29,10.88],[11.73,16.97],[17.78,22.94],[23.71,30.28]]) {
  for(const [y0,y1] of [[-12.40,-11.08],[-10.56,-9.22],[-8.75,-7.39]]) {
    panelBanks.push(prism(box(x0,x1,y0,y1),z(11.32),z(11.74)));
  }
}
for(const [x0,x1] of [[-16.49,-12.40],[-11.46,-6.01],[3.13,8.91],[9.84,15.37]]) {
  panelBanks.push(prism(box(x0,x1,-6.09,-4.94),z(11.30),z(11.92)));
}

// Behoud de buiten de BAG geprojecteerde luifel. De gesloten, oplopende
// onderzijde volgt in de print de werkelijk horizontale luifel als schuine terugval.
const canopy = hull([
  ...section(box(8.64,17.08,-13.64,-12.65),3.29),
  ...section(box(8.75,16.99,-16.370,-12.78),6.81),
  ...section(box(8.86,16.91,-16.298,-12.85),7.04),
]);
const landing = hull([...ring3(box(6.21,21.12,-17.080,-12.65),base),
  ...section(box(6.33,21.07,-17.005,-12.71),3.35),
  ...section(box(7.05,20.54,-15.58,-12.84),3.79)]);

function reveal([x,y],[nx,ny],width,sill,head,depth,lift) {
  const edge=(distance,top)=>[-width/2,width/2].flatMap(t=>
    [sill,top].map(nap=>[x+distance*nx+t*ny,y+distance*ny-t*nx,z(nap)]));
  return hull([...edge(-depth,head),...edge(.58,head+lift)]);
}
const cuts=[];
for(const x of [6.75,9.82,12.87,15.94,19.01,22.08,25.14]) {
  cuts.push(reveal([x,-13.405],[0,-1],2.65,4.17,8.99,.53,1.39));
}
for(const x of [-18.23,-15.39,-12.55,-9.71,-6.87,-4.03,-1.19,1.16]) {
  cuts.push(reveal([x,-6.956],[0,-1],x>0?1.54:2.22,3.82,8.71,.51,1.37));
}
for(const [y,width,sill,head] of [[-10.63,1.61,4.27,5.92],[-10.81,1.65,7.68,8.94],
  [-3.61,1.75,4.13,6.48],[6.02,2.17,4.25,6.88],[15.18,1.81,4.21,6.23],
  [21.72,1.36,5.72,7.81]]) {
  cuts.push(reveal([31.245,y],[1,0],width,sill,head,.48,1.29));
}
for(const nap of [16.95,19.29]) {
  cuts.push(reveal([-10.84,.60],[0,-1],11.46,nap,nap+.37,.142,.791),
    reveal([-17.224,9.01],[-1,0],15.7,nap+.013,nap+.389,.138,.778));
}
for(const y of [-4.02,-.52,2.97,6.45,9.94,13.43]) {
  cuts.push(reveal([-20.886,y],[-1,0],1.66,4.02,6.69,.48,1.35));
}
for(const x of [-17.62,-14.43,-11.22,-8.08,-4.92,1.13,4.3,7.47,10.64,13.82,17.0,20.17,23.35,26.53]) {
  cuts.push(reveal([x,25.274-x*.00387],[0,1],1.82,4.17,7.56,.54,1.39));
}

const building=union([outer,west,foyerRoof,hallRoof,flyTower,...roofServices,...panelBanks,
  canopy,landing]).subtract(union(cuts)).simplify(.00042);
const unsupported=downFaces(building,base);
if(building.status()!=='NoError'||building.genus()!==0
  ||building.decompose().length!==1||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:theater',building]],catalog:{
  name:'Stadsschouwburg Middelburg (Middelburg)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-19,-11],[-14,-10],[0,-15],[6,-19],[10,-19],[14,-19],[19,-19],
    [24,-19],[28,-19],[33,-17],[34,-10],[34,-5],[-24,10],[-24,5],[-24,0],
    [-24,-5],[-12,29],[-5,29],[5,29]],
  replacesBuildings:['NL.IMBAG.Pand.0687100000030724'],
  description:'De stadsschouwburg aan het Molenwaterpark, met de hoge toneeltoren, het lagere zaalblok en de in 2018 vernieuwde glazen entree.',
  realWorld:{address:'Molenwater 99, Middelburg',bagYear:1964,
    openedYear:1965,renovationYear:2018,bagFootprintM2:1894.95,
    groundNapM:groundNap,highestModelPointNapM:23.43},
  sources:['https://tenbraswestinga.nl/project/stadsschouwburg-middelburg/',
    'https://www.fierloos.nl/stadsschouwburg-middelburg',
    'https://www.zeelandtheaters.nl/informatie/theaters/schouwburg-middelburg/techniek',
    'https://bipvnederland.nl/projecten/solarix-stadschouwburg-middelburg/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0687100000030724',
    'https://www.ahn.nl/dataroom'],
}});
