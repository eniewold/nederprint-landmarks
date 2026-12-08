import { downFaces, prism, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'deventer-schouwburg';
const origin = [207871,474437];
const angle = 42.39 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 8.32;
const base = -.8125;
const h = nap => nap-groundNap;
const upperFloor = h(12);
const bag = 'NL.IMBAG.Pand.0150100000000604';
const garageUnderbouw = 'NL.IMBAG.Pand.0150100000059448';

// De twee bogen volgen de BAG-contour van de foyer. De deurstap
// aan de kant van de Gedempte Gracht ligt terug tussen de bogen.
const grachtCurve = [[37.82,-3.85],[37.38,-.98],[36.86,1.78],[36.23,4.51],
  [35.47,7.23],[34.60,9.89],[33.62,12.53],[32.52,15.11],[31.33,17.66],
  [30.02,20.14],[28.61,22.57],[27.12,24.95],[25.50,27.24],[23.83,29.45]];
const stationCurve = [[22.55,24.23],[12.84,24.89],[8.85,24.83],[4.50,24.27],
  [.61,23.39],[-1.65,22.65],[-6.72,20.74]];
const outline = [...stationCurve,[-7.32,21.68],[-6.98,22.26],[-17.13,17.27],
  [-16.84,15.42],[-19.54,15.51],[-19.77,15.97],[-26.76,12.54],[-41.10,5.33],
  [-41.10,-19.18],[-28.62,-19.18],[-17.75,-19.34],[-17.63,-22.97],
  [-11.56,-23.09],[-10.61,-20.03],[-6.79,-21.21],[-6.27,-19.53],
  [12.62,-19.56],[15.21,-23.10],[31.43,-23.10],[31.77,-21.17],
  [32.40,-16.31],[32.41,-13.85],[32.17,-8.94],[31.92,-4.49],[31.74,-2.58],
  ...grachtCurve,[23.67,29.07]];

function roofed(outline, [a,b,c],floor=upperFloor) {
  const n = Math.hypot(a,b,1);
  return prism(outline,floor,h(40)).trimByPlane([a/n,b/n,-1/n],-h(c)/n);
}

const plinth = prism(outline,base,h(12.73));
const mask = prism(outline,base-.5,h(40));

const foyer = roofed([[-7.22,21.98],[-5.34,22.72],[12.9,25.26],[22.31,24.74],
  [23.65,29.87],[24.21,29.76],...grachtCurve.toReversed()
    .map(([x,y])=>[x+.45,y-.12]),[31.22,-4.45],[27.3,-6.14],
  [24.19,-3.78],[-2.65,-3.87],[-3.89,5.83],[-.32,10.48],[-4.71,18.43]],
  [-.010,.002,21.00]);

const mainHall = roofed([[-3.91,-3.61],[24.94,-4.20],[26.54,-1.7],[26.34,4.45],
  [27.64,5.26],[23.75,9.89],[27.01,18.53],[22.84,19.96],[18.22,20.89],
  [12.80,21.52],[7.75,21.05],[2.50,20.26],[-2.90,18.62],[-.30,13.55],
  [-1.40,11.11],[.26,8.48],[-3.62,5.81]], [.001,.0004,23.439]);

const stage = roofed([[-3.70,-19.69],[12.62,-19.64],[12.86,-19.84],[23.80,-19.90],
  [23.87,-19.24],[24.93,-19.31],[25.26,-18.45],[24.08,-3.22],
  [21.54,-3.04],[-3.57,-1.56]],[-.0015,.0002,31.839]);
const stageLink = roofed([[1.89,1.81],[2.53,-1.47],[21.4,-1.74],[21.38,-3.44],
  [24.13,-3.46],[24.26,-1.48],[26.79,-1.56],[27.84,-1.35],[28.11,.82],
  [27.32,1.16],[26.37,1.08]],[.012,-.007,24.644]);
const stageEast = roofed([[24.47,-19.06],[27.43,-19.16],[29.21,-10.82],
  [28.26,-9.16],[27.32,-10.13],[26.65,-1.17],[23.73,-1.11]],[-.005,.002,22.14]);
const eastWing = roofed([[26.85,-19.67],[32.26,-20.55],[32.73,-12.56],
  [32.55,-4.16],[31.62,-3.03],[29.07,-5.51],[28.26,-9.56],
  [27.74,-14.13],[25.69,-17.94]],[-.021,.001,20.403]);
const rearService = roofed([[11.91,-19.10],[14.93,-23.46],[31.84,-23.45],
  [32.28,-19.57],[26.17,-18.62],[23.92,-19.13]], [.000,.003,14.427]);
const eastOverrun = roofed([[29.98,-12.18],[32.64,-12.55],[32.65,-3.35],
  [31.74,-3.18],[29.73,-5.90]],[.050,.019,21.551]);

const westWing = roofed([[-41.50,-19.68],[-20.77,-19.74],[-20.94,5.12],
  [-17.15,5.24],[-17.15,7.47],[-6.99,7.58],[-6.45,22.58],[-19.25,17.2],
  [-28.36,13.16],[-41.55,6.17]],[-.001,-.00015,23.428]);
const westTop = roofed([[-41.36,-11.72],[-36.59,-11.66],[-36.46,-11.52],
  [-31.37,-11.16],[-31.15,-7.72],[-29.41,-2.63],[-30.73,2.38],
  [-30.67,5.1],[-32.61,5.26],[-41.24,3.07]],[-.011,.001,24.419]);
const leftLobby = roofed([[-21.74,7.52],[-6.95,7.58],[-6.70,14.32],
  [-7.93,13.93],[-11.26,18.02],[-21.55,12.93]], [.006,.010,26.718]);
const lowerHall = roofed([[-21.36,-19.43],[-3.57,-19.47],[-3.44,5.77],
  [-1.31,8.23],[-4.91,8.62],[-5.46,5.45],[-20.98,5.42]],[-.003,.0002,19.77]);
const lowLink = roofed([[-6.91,6.54],[-1.90,6.60],[.47,8.21],[-.38,11.21],
  [-.37,13.76],[-2.62,18.87],[-6.45,21.47]], [.002,-.010,21.052]);

// Laag techniekvolume en brede dakopstanden boven de beide zijvleugels.
const technical = [
  roofed([[-27.52,2.98],[-26.47,-6.32],[-24.79,-6.74],[-23.94,3.16]],
    [-.040,.004,24.142]),
  roofed([[-30.64,4.86],[-25.93,4.69],[-25.89,6.95],[-30.53,7.06]], [0,.061,24.987]),
  roofed([[-17.06,5.21],[-6.46,5.21],[-5.82,7.50],[-17.02,7.58]], [0,-.139,25.352]),
  roofed([[-14.28,1.24],[-4.77,.84],[-4.58,2.13],[-11.85,3.93],[-14.19,2.40]],
    [.007,-.021,22.552]),
  roofed([[12.31,13.26],[13.31,11.51],[14.04,13.43],[13.92,14.97],[12.77,15.26]],
    [-.012,.003,25.302]),
];

const shell = union([foyer,mainHall,stage,stageLink,stageEast,eastWing,rearService,
  eastOverrun,westWing,westTop,leftLobby,lowerHall,lowLink,...technical]).intersect(mask);

function facadeRecess([ax,ay],[bx,by],width,low,head,depth) {
  const length = Math.hypot(bx-ax,by-ay);
  const x = (ax+bx)/2;
  const y = (ay+by)/2;
  const tx = (bx-ax)/length;
  const ty = (by-ay)/length;
  const r = width/2;
  const opening = [[-r,h(low)],[r,h(low)],[r,h(head)],[-r,h(head)]];
  return prism(opening,-depth,.8).transform([
    tx,ty,0,0, 0,0,1,0, ty,-tx,1.25,0, x,y,0,1,
  ]);
}

// Langs de boog blijven de glasstroken tussen stevige, verticale ribben.
// Een oplopende bovenzijde houdt de ondiepe nissen steunvrij.
const glass = grachtCurve.slice(2,12).map((point,i)=>
  facadeRecess(point,grachtCurve[i+3],1.61,12.75,18.78,.53));
const entry = [
  facadeRecess([12.84,24.89],[8.85,24.83],2.08,9.02,13.12,.64),
  facadeRecess([8.85,24.83],[4.50,24.27],2.16,9.02,13.12,.64),
  facadeRecess([4.50,24.27],[.61,23.39],2.61,12.62,18.55,.63),
];

const solid = union([plinth,shell]).subtract(union([...glass,...entry]));
const unsupported = downFaces(solid,base);
console.log('Overhang',unsupported,'verbonden delen',solid.decompose().length,'genus',solid.genus());
if (unsupported.length || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error('Controleer de aansluiting van foyer, zalen en toneeltoren.');
}

await writeLandmark({
  slug, base, nodes:[['building:theater',solid]], catalog:{
    name:'Deventer Schouwburg (Deventer)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-39.34,8.58],[-34.24,11.23],[-29.24,13.52],[-23.74,16.20],
      [-18.98,18.66],[-13.73,21.30],[-8.75,24.82],[-3.51,25.65],[1.84,26.40],
      [7.03,27.60],[12.54,27.57],[17.71,27.36],[21.52,28.42],[24.58,32.11],
      [27.81,30.09],[31.55,25.95],[34.88,21.30],[37.57,16.25],[39.34,10.70],
      [40.60,5.00],[41.18,-.78],[40.83,-5.17],[35.10,-7.31],[35.72,-12.71],
      [35.78,-18.44],[34.33,-24.99],[28.08,-25.72],[21.20,-25.78],[14.22,-25.48],
      [7.83,-22.90],[1.52,-22.71],[-4.91,-23.61],[-11.81,-25.84],[-18.50,-25.81],
      [-25.28,-22.71],[-32.29,-22.59],[-39.06,-22.55]],
    // PDOK toont de ondergrondse stallingsgarage ook bovengronds. De
    // afzonderlijke woon- en kantoorbovenbouw (0617) blijft kaartgeometrie.
    replacesBuildings:[bag,garageUnderbouw],
    description:'Deventer Schouwburg aan de Leeuwenbrug met gebogen glazen foyer, de zaalvolumes en de rechthoekige toneeltoren.',
    realWorld:{
      address:'Leeuwenbrug 2, Deventer', bagRegisteredYear:1995, openedYear:1995,
      groundNapM:groundNap, bagFootprintM2:2980.62, stageRoofNapM:31.84,
      largeHallRoofNapM:23.45, foyerRoofNapM:20.8, sourceAhn4HighestReturnNapM:32.98,
    },
    sources:[
      'https://deventerschouwburg.nl/',
      'https://deventerschouwburg.nl/techniek',
      'https://deventer202602.bestuursrapportage.nl/p27054/podiumkunsten-onder-een-dak',
      'https://www.im-architecten.nl/project/schouwburg-deventer',
      'https://www.mplusr.nl/portfolio/deventer-schouwburg',
      'https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/8a5c1a9d-7b84-5670-904e-32a9421283ca',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0150100000000604',
      'https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/652dc881-73ad-5fed-bbf0-6e06d6c1bd85',
      'https://natuurlijkmakelaars.nl/wp-content/uploads/realworks/wonen/9.338.704/244871582.pdf#page=4',
      'https://www.ahn.nl/ahn-viewer',
    ],
  },
});
