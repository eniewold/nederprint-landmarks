// Sint-Willibrorduskerk Vlierden met het wederopbouwfront van J. Deltrap.
// De lokale x-as volgt de schipnok vanaf de straat naar het koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-willibrorduskerk-vlierden';
const origin = [180786,384039];
const angle = 62.45 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 23.72;
const base = -.58;
const z = nap => nap - groundNap;

function roofed(plan, planes) {
  let solid = prism(plan,base,z(47));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const range = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);

// De twee vlakke kaphelften en de licht afgeschuinde sluiting boven het koor.
const nave = roofed([
  [-16.03,-7.80],[-9.65,-7.80],[-9.65,-6.57],[11.52,-6.58],
  [11.42,-5.14],[11.96,-4.08],[15.78,-3.86],[16.16,-4.49],[17.01,-3.79],
  [17.51,-3.77],[18.65,-2.31],[18.65,1.18],[17.10,2.68],[16.51,2.83],
  [11.66,2.84],[11.56,5.40],[-9.73,5.41],[-9.73,6.45],[-16.03,6.45],
],[
  [.003,-.951,37.754],[.002,.970,39.018],[-.875,.906,53.673],[-1.026,-.878,55.160],
]);

// Twee lage kooruitbouwen. Hun schildjes en het korte platte einde hebben eigen vlakken.
const southVestry = range(11.37,-6.58,18.64,-3.77,[
  [.013,.981,34.096],[.006,-.788,25.081],[-1.243,-.028,49.138],
  [.908,0,18.76],
]);
const northVestry = range(11.52,2.74,17.20,5.40,[
  [0,-1.016,33.246],[.009,1.117,24.924],[-1.269,-.014,49.814],
  [.981,0,17.87],
]);
const rearCap = range(17.48,-6.58,18.64,-2.31,[[-.007,-.010,27.118]]);

const frontWall = roofed([
  [-16.78,-7.80],[-15.65,-7.80],[-15.65,6.45],[-16.78,6.45],
],[[-.035,.002,39.814]]);
const frontLobby = range(-16.78,-7.80,-9.62,6.45,[[0,0,28.28]]);
const frontColumns = [
  range(-16.95,-7.80,-16.46,-7.31,[[0,0,40.44]]),
  range(-16.95,5.97,-16.47,6.45,[[0,0,40.46]]),
];
const facadeBand = hull([
  ...ring3(rect(-16.75,-7.73,-9.72,6.38),z(27.27)),
  ...ring3(rect(-16.92,-7.89,-9.56,6.54),z(27.60)),
  ...ring3(rect(-16.92,-7.89,-9.56,6.54),z(28.28)),
]);

// De rechthoekige klokkenstoel heeft een doorlopende opening en verdikte posten.
const belfry = hull([
  ...ring3(rect(-16.71,-2.36,-15.86,.87),z(40.23)),
  ...ring3(rect(-16.87,-2.36,-15.86,.87),z(40.55)),
  ...ring3(rect(-16.87,-2.36,-15.86,.87),z(44.06)),
]);
const bellHoleProfile = [
  [-1.40,40.74],[-.08,40.74],[-.08,42.29],[-.74,43.10],[-1.40,42.29],
];
const bellHole = hull(
  [-17.15,-15.55].flatMap(x=>bellHoleProfile.map(([y,nap])=>[x,y,z(nap)])),
);

const portalBack = range(-17.23,-2.23,-16.46,.78,[[0,0,30.95]]);
const portalFrame = hull([
  ...ring3(rect(-17.20,-2.22,-16.53,.76),z(27.27)),
  ...ring3(rect(-17.58,-2.27,-16.49,.81),z(28.10)),
  ...ring3(rect(-17.57,-2.27,-16.49,.81),z(30.92)),
]);
const entryStep = range(-17.63,-1.86,-16.88,.42,[[0,0,24.01]]);
const chimney = prism(rect(14.86,-4.88,15.78,-3.92),z(26.50),z(37.72));

function buttress([x,y],[nx,ny],width,reach,knee,top) {
  const shape = [[-.27,base],[reach,base],[reach,z(knee)],[-.21,z(top)]];
  return hull(shape.flatMap(([offset,h])=>[-width/2,width/2].map(s=>[
    x+nx*offset-ny*s,y+ny*offset+nx*s,h,
  ])));
}
const piers = [];
for (const x of [-8.75,-4.98,-1.16,2.66,6.49,10.26]) {
  piers.push(buttress([x,-6.58],[0,-1],.91,.37,29.03,32.02));
  piers.push(buttress([x,5.40],[0,1],.91,.35,29.05,32.03));
}

function niche([x,y],[nx,ny],width,sill,spring,apex,depth=.34) {
  const w = width/2;
  const profile = [[-w,sill],[w,sill],[w,spring],[.87*w,spring+.49*(apex-spring)],
    [.50*w,spring+.87*(apex-spring)],[0,apex],[-.50*w,spring+.87*(apex-spring)],
    [-.87*w,spring+.49*(apex-spring)],[-w,spring]];
  const ring = (d,drop) => profile.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.25,0),...ring(-depth,1.64*(depth+.25))]);
}
function roundNiche([x,y],[nx,ny],nap,r,depth) {
  const ring = (d,radius,drop)=>circle([0,nap-drop],radius,12).map(([s,h])=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h),
  ]);
  return hull([...ring(.22,r,0),...ring(-depth,r*.91,1.59*(depth+.22))]);
}

const relief = [
  niche([-17.23,-.74],[-1,0],1.61,23.96,26.06,27.13,.37),
  roundNiche([-16.78,-.74],[-1,0],36.45,1.01,.22),
  // Het brede kunstwerk boven de entree als verdiept vlak in zijn betonnen lijst.
  hull([-17.81,-17.11].flatMap((x,i)=>[
    [x,-1.97,z(28.45)],[x,.54,z(28.45)],
    [x,-1.97,z(i ? 29.51 : 30.58)],[x,.54,z(i ? 29.51 : 30.58)],
  ])),
];
for (const y of [-5.62,-4.37,3.04,4.30]) {
  relief.push(roundNiche([-16.78,y],[-1,0],26.70,.47,.30));
}
for (const x of [-14.04,-12.59,-11.03,-9.78]) {
  relief.push(roundNiche([x,-7.80],[0,-1],30.92,.41,.29));
  relief.push(roundNiche([x,6.45],[0,1],30.91,.41,.29));
}
for (const x of [-6.88,-3.07,.75,4.57,8.39]) {
  const sill = x < -5.0 ? 25.65 : 27.01;
  relief.push(niche([x,-6.575],[0,-1],1.47,sill,30.03,31.08,.40));
  relief.push(niche([x,5.404],[0,1],1.45,sill,30.04,31.10,.40));
}
for (const x of [12.90,15.01]) {
  relief.push(niche([x,-4.08+(x-11.96)*.22/3.82],[0,-1],1.22,29.88,32.20,33.52,.38));
  relief.push(niche([x,2.84],[0,1],1.23,29.80,32.16,33.48,.38));
}
for (const x of [13.32,15.39]) {
  relief.push(niche([x,-6.58],[0,-1],.93,24.61,26.19,27.20,.31));
  relief.push(niche([x,5.40],[0,1],.93,24.62,26.15,27.20,.31));
}
for (const y of [-1.40,-.12,.91]) {
  relief.push(niche([18.64,y],[1,0],.83,29.42,33.26,34.53,.39));
}

const model = union([nave,southVestry,northVestry,rearCap,frontWall,frontLobby,facadeBand,
  ...frontColumns,belfry,portalBack,portalFrame,entryStep,chimney,...piers])
  .subtract(union([bellHole,...relief]));
const parts = model.decompose();
// De doorlopende opening in de klokkenstoel levert precies één topologisch gat op.
if (model.status() !== 'NoError' || model.genus() !== 1 || parts.length !== 1) {
  throw new Error('Gesloten kerk met één klokkenstoelopening verwacht: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk',model]],
  catalog: {
    name: 'Sint-Willibrorduskerk (Vlierden)',
    origin,xAxis,groundOffsetMetres:-.24,
    groundSamplePoints: [[-20,-1],[-20,5],[-19,-10],[-14,-9.6],[-8,-8.6],[-3,-8.5],
      [15,-8.5],[21,-4],[21,0],[20,5],[1,7.1],[-7,7.0],[-19,7.5]],
    replacesBuildings: ['NL.IMBAG.Pand.0762100000023432'],
    description: 'Vlierdense Waterstaatskerk met naoorlogs rechthoekig front, open betonnen klokkenstoel en twee lage kooruitbouwen.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:38.42,
      frontScreenNapM:40.42,belfryTopNapM:44.06,bagFootprintM2:436.63},
    sources: [
      'https://www.deurne.nl/overzicht-gemeentelijke-monumenten',
      'https://www.heiligewillibrorddeurne.nl/parochie/geschiedenis/',
      'https://www.heiligewillibrorddeurne.nl/agenda/vieringen/',
      'https://www.dbnl.org/tekst/sten009monu02_01/sten009monu02_01_0183.php',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0762100000023432',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0',
      'https://commons.wikimedia.org/wiki/Category:Sint-Willibrorduskerk_(Vlierden)',
    ],
  },
});
