import { box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'flint-amersfoort';
const origin = [155358, 463482];
const angle = -.47 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.85;
const base = -.8125;
const h = nap => nap - groundNap;
const upperFloor = h(5.75);
const bag = 'NL.IMBAG.Pand.0307100000376037';
const outline = [[28.65,-17.39],[22.36,-17.39],[22.36,-30.04],[6.59,-29.90],
  [6.59,-23.47],[9.63,-23.49],[9.57,-10.75],[28.66,-10.76],[28.69,8.05],
  [34.24,8.03],[34.23,14.68],[28.70,14.67],[28.64,46.31],[15.83,46.31],
  [15.82,52.72],[9.43,52.71],[9.43,59.09],[-16.06,59.09],[-16.04,52.74],
  [-28.83,52.73],[-28.82,14.50],[-35.33,14.43],[-35.20,1.80],[-30.88,1.83],
  [-30.83,-1.45],[-35.17,-1.48],[-35.11,-11.06],[-30.79,-11.06],
  [-30.83,-17.46],[-35.11,-17.49],[-35.11,-23.77],[-30.83,-23.77],
  [-30.80,-30.29],[-35.15,-30.29],[-35.15,-36.48],[-30.71,-36.57],
  [-30.66,-43.15],[-35.15,-43.12],[-35.15,-49.34],[-29.11,-49.39],
  [-29.11,-44.96],[-22.56,-44.99],[-22.56,-49.37],[-16.25,-49.37],
  [-16.28,-44.99],[-9.79,-45.06],[-9.76,-49.34],[-3.40,-49.34],
  [3.17,-54.72],[3.17,-49.35],[9.29,-49.35],[9.31,-43.39],[15.86,-43.40],
  [15.92,-55.81],[41.52,-55.94],[41.47,-30.31],[35.13,-30.31],[35.07,-23.79],[28.70,-23.73]];

function block(x0,y0,x1,y1,nap,floor=upperFloor) {
  return box(x0,y0,floor,x1,y1,h(nap));
}

function module(x,y,eave,peak) {
  const rim = rect(x-3.29,y-3.41,x+3.29,y+3.41);
  return hull([...ring3(rim,upperFloor),...ring3(rim,h(eave)),[x,y,h(peak)]]);
}

// Het raster met de puntkappen uit het ontwerp van Greiner. Iedere reeks
// beschrijft een reeks bouwmodules op dezelfde y-positie.
const height = {
  low:[6.31,7.99], high:[10.93,12.86], cafe:[7.01,9.33],
  south:[9.61,11.44], southCenter:[11.30,13.07],
};
const wingRows = [
  [-52.52,{south:[8,9,10,11]}],
  [-46.12,{low:[0,2,4,6],south:[8,11],southCenter:[9,10]}],
  [-39.72,{high:[1,2,3],south:[8,11],southCenter:[9,10]}],
  [-33.32,{low:[0,4,6,7],high:[1,2,3],south:[8,9,10,11]}],
  [-26.92,{high:[1,2,3],south:[9,10]}],
  [-20.52,{low:[0,6,9],high:[1,2,3,4]}],
  [-14.12,{low:[6],high:[1,2,3]}],
  [-7.72,{low:[0,4,6,7],high:[1,2,3],cafe:[8,9]}],
  [-1.32,{low:[6,7],high:[1,2,3],cafe:[8,9]}],
  [5.08,{low:[0,2,4,6,7],cafe:[8,9]}],
  [17.88,{low:[1,2,8,9]}],
  [24.28,{low:[1,2,8,9]}],
  [30.68,{low:[2,8,9]}],
  [37.08,{high:[1,2],low:[8,9]}],
  [43.48,{high:[1,2],low:[8,9]}],
  [49.88,{high:[1,2]}],
  [56.28,{high:[3,4,5,6]}],
];
const wingRoofs = wingRows.flatMap(([y,row]) =>
  Object.entries(row).flatMap(([key,columns]) =>
    columns.map(i => module(-32+i*6.4,y,...height[key]))));

const plinth = prism(outline,base,h(6.22));
const outlineMask = prism(outline,base-.5,h(32));

// De nieuwe grote zaal heeft een plat zaalblok, een rondom oplopende
// dakrand boven de foyer en een los herkenbare koepel.
const hall = block(-10.15,14.22,9.72,33.52,19.81);
const westHallSide = prism([[-16.06,8.05],[-9.90,8.04],[-9.89,29.24],
  [-14.30,29.21],[-16.03,25.94]],upperFloor,h(16.74));
const eastHallSide = block(9.42,8.06,16.18,19.96,16.63);
const eastHallLink = block(9.46,19.86,16.19,27.22,13.42);
const frontGalleryRoofs = [-12.8,-6.4,0,6.4,12.8]
  .map(x=>module(x,11.48,16.64,18.55));
const frontBridges = [
  block(15.85,7.96,34.34,14.72,9.62),
  block(-16.12,8.11,16.10,15.10,16.68),
  block(-15.27,5.19,-9.41,12.45,7.28),
  block(-28.45,14.30,-16.03,15.61,6.46),
  block(-5.65,-44.43,3.54,-42.87,7.04),
  block(6.49,-31.06,16.12,-29.76,6.77),
];

// De gemeten koepel boven de AFAS Theaterzaal. De vlakken volgen de
// doorsnede vanaf de dakvoet naar de afgeronde kruin.
const domeCenter = [.18,24.01];
const dome = hull([
  ...[[7.23,19.44],[6.77,20.72],[5.84,22.09],[4.57,23.18],
    [3.19,23.85],[1.77,24.17],[.72,24.28]].flatMap(([r,z]) =>
    ring3(circle(domeCenter,r,36),h(z))),
  [...domeCenter,h(24.31)],
]);

const stageTower = prism([[-16.12,33.19],[16.18,33.18],[16.23,52.86],
  [-16.12,52.96]],upperFloor,h(26.47));
const roofLights = [36.92,43.23,49.34].flatMap(y=>
  [-6.15,.22,6.65].map(x=>hull([
    ...ring3(rect(x-1.10,y-1.04,x+1.10,y+1.04),h(26.19)),
    ...ring3(rect(x-.86,y-.80,x+.86,y+.80),h(27.29)),
  ])));

const foyerRoofLights = [
  hull([...ring3(circle([-26.36,10.82],2.20,16),h(6.07)),[-26.36,10.82,h(7.85)]]),
  hull([...ring3(circle([-.04,-46.58],1.90,16),h(6.20)),[-.04,-46.58,h(7.82)]]),
];

const upper = union([...wingRoofs,hall,westHallSide,eastHallSide,eastHallLink,
  ...frontGalleryRoofs,...frontBridges,dome,stageTower,...roofLights,...foyerRoofLights])
  .intersect(outlineMask);
const whole = union([plinth,upper]);
const unsupported = downFaces(whole,base);
console.log('Overhang',unsupported,'verbonden delen',whole.decompose().length,'genus',whole.genus());
if (unsupported.length || whole.decompose().length !== 1 || whole.genus() !== 0) {
  throw new Error('Controleer de aansluiting tussen het dakraster, de zaal en de toneeltoren.');
}

await writeLandmark({
  slug, base, nodes:[['building:theater',whole]], catalog:{
    name:'Flint (Amersfoort)', origin, xAxis, groundOffsetMetres:0,
    groundSamplePoints:[[-37.27,-45.09],[-37.64,-36.87],[-37.32,-28.04],[-37.65,-19.67],
      [-37.33,-11.51],[-37.37,-3.24],[-37.51,7.22],[-37.38,14.61],[-31.09,21.72],
      [-31.26,30.23],[-31.21,39.66],[-31.05,48.48],[-24.15,55.21],[-14.28,61.09],
      [-5.62,61.23],[4.04,61.20],[12.04,55.26],[19.65,48.67],[26.34,48.43],
      [31.19,41.02],[31.25,32.05],[31.20,23.32],[36.78,15.10],[36.64,8.27],
      [31.13,3.95],[31.17,-4.76],[19.03,-13.75],[11.68,-17.25],[12.02,-24.60],
      [13.32,-27.07],[33.05,-20.71],[38.03,-27.41],[43.86,-34.06],[43.87,-43.03],
      [43.75,-51.85],[36.14,-58.63],[26.67,-58.57],[16.77,-58.09],[9.18,-51.96],
      [-3.61,-52.25],[-15.04,-51.74],[-24.93,-51.83],[-34.34,-51.73]],
    replacesBuildings:[bag],
    description:'Theater Flint met het puntdakraster van Onno Greiner, de koepel van de AFAS Theaterzaal, de hoge toneeltoren en de lagere Stadszaal.',
    realWorld:{
      address:'Coninckstraat 60, Amersfoort', bagRegisteredYear:1977, openedYear:1977,
      reopenedYear:1994, architect:'Onno Greiner',
      refurbishmentArchitect:'Greiner Goor Van Huijten Architecten', moduleWidthM:6.4,
      groundNapM:groundNap, bagFootprintM2:6360.06, stageRoofNapM:26.47,
      domeTopNapM:24.31, topAhn5ReturnNapM:29.089, topAhn4ReturnNapM:29.117,
      modelTopNapM:27.29,
    },
    sources:[
      'https://flint.nl/over-flint/',
      'https://flint.nl/content/uploads/sites/2/2025/02/Plattegrond-Flint-totaal-2025.pdf',
      'https://www.ggharchitecten.nl/portfolio/theater-de-flint-amersfoort/',
      'https://www.architectuur.org/bouwwerk/946/Theater_De_Flint.html',
      'https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/c3f74381-05f7-5cf4-9bed-0f0c9b1c93ab',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0307100000376037',
      'https://www.ahn.nl/ahn-viewer',
    ],
  },
});
