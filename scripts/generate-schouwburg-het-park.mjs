import { downFaces, prism, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'schouwburg-het-park';
const origin = [132220,517194];
const angle = -13.51 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.13;
const base = -1.125;
const h = nap => nap-groundNap;
const upperFloor = h(2.68);
const bag = 'NL.IMBAG.Pand.0405100000551444';

const waterside = [[-57.80,-4.78],[-53.13,-8.85],[-48.89,-12.08],[-44.27,-15.03],
  [-39.55,-17.57],[-34.53,-19.83],[-29.69,-21.51],[-25.81,-22.56],
  [-20.33,-23.60],[-14.70,-24.33],[-7.89,-24.52],[-2.50,-24.19],
  [2.95,-23.43],[8.21,-22.28],[13.37,-20.69],[18.42,-18.73],[23.25,-16.38],
  [28.07,-13.54],[30.78,-11.71]];
const cafeCurve = [[38.77,-18.52],[38.66,-19.21],[42.36,-20.60],[45.34,-21.51],
  [48.37,-22.09],[49.91,-22.27],[53.01,-22.34],[56.10,-22.08],[59.12,-21.50],
  [61.94,-20.62],[64.42,-19.58],[66.89,-18.24],[68.19,-17.39]];
const townCurve = [[43.04,2.35],[44.12,4.87],[44.41,5.74],[44.99,8.42],[45.15,10.25],
  [45.12,12.10],[44.92,13.39],[44.53,14.81],[43.79,16.48],[43.31,17.26],
  [42.09,18.68],[40.72,19.95],[39.17,20.99],[37.63,21.74],[34.84,22.49],
  [32.11,22.93],[29.41,23.03],[25.76,22.77],[24.53,22.60],[21.63,21.98]];
const outline = [[21.00,21.73],[12.39,21.72],[10.63,18.16],[4.12,21.75],
  [-47.87,21.74],[-46.60,21.21],[-46.59,18.50],[-57.78,16.77],
  [-57.81,4.71],...waterside,...cafeCurve,[67.78,-11.48],[64.72,-10.50],
  [61.97,-3.78],[60.31,-3.53],[49.93,.85],[50.55,1.78],[48.98,.49],
  [47.52,-.91],[45.83,-2.75],[43.10,-.37],[44.05,.82],...townCurve];

function roofed(outline, planes, floor=upperFloor) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-h(c)/n);
  },prism(outline,floor,h(38)));
}

const mask = prism(outline,base-.5,h(38));
const foundation = roofed(outline,[[.0008,-.0002,2.98]],base);

// De plaats van het westelijke laaddok begrenst de hoge bouwdelen.
// De platte toneeltoren staat tussen drie gemeten schuine zijvlakken.
const westApron = roofed([[-48.07,21.96],[-34.08,21.92],[-33.83,17.36],
  [-45.46,17.22],[-47.84,18.36]], [[-.001,-.014,9.96]]);
const rearRooms = roofed([[-38.96,17.92],[-33.86,18.25],[-33.41,4.93],[-38.61,7.44]],
  [[.357,.00254,21.973]]);
const stage = roofed([[-28.82,17.76],[-17.13,17.82],[-16.97,18.65],[-13.76,18.71],
  [-13.61,17.80],[-3.05,17.83],[-2.28,17.47],[-2.28,1.22],[-3.15,-1.69],
  [-7.36,-2.01],[-8.23,-.83],[-11.47,-1.58],[-12.21,-.83],
  [-22.35,-1.71],[-26.65,-2.25],[-28.77,-1.24]],
  [[-.00186,.00022,30.21766]]);
const liftOverrun = roofed([[-19.34,6.26],[-12.24,6.56],[-12.02,11.44],[-19.13,11.62]],
  [[-.00218,.00153,30.68084]],h(29.88));
const westStageSlope = roofed([[-35.04,.73],[-28.75,.95],[-28.48,18.46],
  [-30.41,21.90],[-34.87,21.88]],[[.640,-.001,35.42]]);
const eastStageSlope = roofed([[-2.77,.97],[3.22,.81],[3.27,21.77],[-3.61,21.72]],
  [[-.639,-.002,15.53]]);
const behindStageSlope = roofed([[-33.33,21.91],[3.22,21.91],[-2.51,16.78],
  [-29.52,16.81]],[[-.00082,-.86748,32.1357]]);

// De afgeronde Hamletzaal wordt op de waterzijde door koperen dakvlakken
// omsloten. De kniklijnen zijn de snijdingen tussen de dakvlakken.
const hamlet = roofed([[-30.08,-20.84],[-26.09,-23.07],[-20.33,-23.95],
  [-14.45,-24.78],[-7.79,-24.89],[-2.28,-23.47],[-2.15,-11.56],
  [-7.19,-2.04],[-21.45,-.58],[-27.17,-1.04],[-29.62,-10.27]],[
  [.03264,-.19158,17.05245],[-.00023,.27903,23.65576],[.02327,.65879,31.80499],
  [.47328,.11773,31.37959],[-.4498,-.24655,11.40099],
]);
const hamletSide = roofed([[-34.38,1.35],[-26.52,1.35],[-25.26,-3.48],
  [-28.23,-13.06],[-34.45,-10.36]], [[.1567,-.00106,13.53874]]);
const waterFoyer = roofed([[-31.5,-11.4],[-28.46,-18.65],[-26.37,-23.11],
  [-17.19,-24.47],[-7.71,-24.75],[-2.40,-24.56],[8.42,-22.54],[13.48,-20.92],
  [18.53,-18.88],[23.49,-16.55],[30.89,-11.71],[24.25,-7.42],
  [12.87,-7.09],[6.36,-9.82],[-2.01,-15.54],[-21.34,-17.94],[-26.49,-10.30]],
  [[0,.057,12.488]]);
const foyerEastRoof = roofed([[-10.19,-2.32],[4.33,-.77],[10.16,-10.32],
  [14.41,-15.96],[10.39,-22.39],[2.20,-24.09],[-3.37,-23.71],
  [-4.33,-17.47],[-2.14,-13.50],[-3.24,-9.36]],
  [[.07772,.14938,17.60031],[.03263,.19208,17.99775],[.00269,-.00481,15.19406]]);
const foyerFold = roofed([[8.11,-11.68],[17.71,-9.04],[24.03,-5.08],[28.68,-3.11],
  [31.40,-11.75],[24.02,-16.30],[18.42,-18.93],[13.37,-20.9],[10.65,-19.07]],
  [[-.32287,.14663,21.17239],[-.17161,.22985,16.06585]]);

const othello = roofed([[3.09,3.54],[19.17,14.00],[32.63,22.98],[37.97,22.03],
  [43.02,18.23],[45.39,12.84],[45.29,8.55],[44.70,6.55],[42.78,5.44],
  [28.63,-3.01],[20,-8.22],[17.68,-9.69],[10.87,-11.89],[4.15,-1.51],[3.02,1.15]],
  [[-.14238,.07709,19.19602],[.01106,-.17396,17.0283],
    [-.3487,-.05785,24.26406],[-.12871,-.35387,20.05065]]);
const forecourt = roofed([[2.83,22.01],[12.54,22.05],[21.71,22.39],[26.10,23.00],
  [33.06,23.25],[25.82,17.91],[19.93,13.95],[2.84,3.23]],
  [[.00155,-.00114,11.4984],[.00001,-.24403,13.75783]]);
const townSide = roofed([[30.07,-11.85],[38.09,-17.78],[45.72,-2.54],[43.08,-.24],
  [43.57,2.84],[43.54,6.35],[35.06,1.18],[29.36,-5.35]], [[.00731,.00989,6.59573]]);
const townFold = roofed([[27.62,-6.76],[28.61,-2.90],[43.00,5.79],[43.81,3.62],
  [42.27,-.28],[33.38,-10.92],[30.89,-11.86]], [[-.2474,.20515,18.32617]]);

// De gebogen cafévleugel wisselt een lage stadsentree af met een reeks
// vlakken boven het terras. Het hoogste deel is op de foto's roodbruin.
const cafeLow = roofed([[38.62,-17.27],[46.09,-1.15],[50.64,1.89],[60.46,-3.39],
  [62.32,-3.66],[65.05,-10.37],[68.35,-11.41],[68.60,-17.63],[66.97,-18.43],
  [62.42,-20.79],[59.25,-21.78],[52.98,-22.61],[46.33,-22.02],[41.81,-20.64]],
  [[.00382,-.09875,5.79327]]);
const cafeEast = roofed([[50.31,-3.58],[59.89,-3.03],[62.03,-3.76],[64.72,-10.33],
  [68.05,-11.3],[68.53,-17.58],[61.48,-21.27],[60.61,-17.86],[52.17,-14.12]],
  [[.00708,-.01105,9.48025]]);
const cafeCentral = roofed([[39.37,-14.84],[45.51,-2.42],[47.21,-1.13],[50.69,-3.68],
  [51.64,-10.24],[52.09,-14.23],[49.44,-17.20],[43.78,-18.07]],
  [[.00362,.00176,12.85773]]);
const cafeWaterside = roofed([[38.74,-17.42],[42.98,-19.50],[48.17,-22.27],
  [49.86,-22.63],[53.03,-22.60],[56.32,-22.35],[59.25,-21.71],[61.47,-21.12],
  [61.30,-18.62],[60.46,-15.62],[51.57,-13.89],[48.32,-13.60],[44.02,-14.79]],
  [[-.14552,-.33396,16.29537],[-.15269,.26006,27.70721],
    [.19376,.24485,10.19989],[0,0,15.21]]);

const shell = union([westApron,rearRooms,stage,liftOverrun,westStageSlope,eastStageSlope,
  behindStageSlope,hamlet,hamletSide,waterFoyer,foyerEastRoof,foyerFold,othello,
  forecourt,townSide,townFold,cafeLow,cafeEast,cafeCentral,cafeWaterside]).intersect(mask);

function recess([x,y], [u,v], width, low, top, depth) {
  const size = Math.hypot(u-x,v-y);
  const tx = (u-x)/size;
  const ty = (v-y)/size;
  const r = width/2;
  const shape = [[-r,h(low)],[r,h(low)],[r,h(top)],[-r,h(top)]];
  return prism(shape,-depth,.8).transform([
    tx,ty,0,0, 0,0,1,0, ty,-tx,1.25,0, (x+u)/2,(y+v)/2,0,1,
  ]);
}

// Ondiepe nissen tekenen de glaspuien aan beide kanten van het theater.
const glass = waterside.slice(9,17).map((point,i)=>
  recess(point,waterside[10+i],2.96,3.73,9.27,.64));
const entry = [
  recess(townCurve[3],townCurve[5],2.44,3.30,6.56,.68),
  recess(townCurve[6],townCurve[8],2.37,3.32,6.58,.65),
  recess(townCurve[9],townCurve[11],2.69,3.35,6.63,.67),
  recess(cafeCurve[4],cafeCurve[6],2.55,3.37,7.48,.57),
  recess(cafeCurve[7],cafeCurve[9],2.55,3.34,7.49,.55),
];

const towerReveals = [
  recess([-6.10,17.82],[-9.90,17.81],.92,18.55,29.24,.47),
  recess([-20.64,17.80],[-24.55,17.78],.94,18.58,29.21,.48),
];
const solid = union([foundation,shell]).subtract(union([...glass,...entry,...towerReveals]));
const unsupported = downFaces(solid,base);
console.log('Overhang',unsupported,'verbonden delen',solid.decompose().length,'genus',solid.genus());
if (unsupported.length || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error('Controleer de aansluiting van toneeltoren, organische zalen en de lage plint.');
}

await writeLandmark({
  slug, base, nodes:[['building:theater',solid]], catalog:{
    name:'Schouwburg Het Park (Hoorn)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-59,11],[-54,20],[-49,24],[-42,24],[-35,24],[-28,24],
      [-21,24],[-14,24],[-7,24],[0,24],[8,24],[15,24],
      [22,25],[28,26],[34,26],[48,13],[47,7],[48,1],
      [51,3],[57,1],[62,-1],[66,-5],[68,-9],[70,-16],
      [-52,-13],[-47,-16],[-42,-19],[-37,-22],[-32,-24.9],[-27,-26.5],
      [-21,-27.1],[-15,-28.2],[-9,-28.4],[-3,-28],[3,-27.2],[9,-26],
      [15,-24.1],[21,-21.9],[27,-18.8],[34,-17.8],[45,-25.1],[51,-26],
      [57,-25.5],[63,-23.8]],
    replacesBuildings:[bag],
    description:'Schouwburg Het Park aan de Westerdijk met organische zaalkappen, glazen foyer aan het Markermeer, toneeltoren en cafévleugel.',
    realWorld:{
      address:'Westerdijk 4, Hoorn', bagRegisteredYear:2003, openedYear:2004,
      architect:'Alberts & Van Huut', groundNapM:groundNap, bagFootprintM2:4516.62,
      stageRoofNapM:30.26, sourceAhn5HighestReturnNapM:32.064,
      sourceAhn4HighestReturnNapM:30.990,
    },
    sources:[
      'https://hetpark.nl/over-ons/over-het-park/',
      'https://hetpark.nl/over-ons/techniek-artiesten/',
      'https://www.maxvanhuut.nl/dev/portfolio-items/theater-en-schouwburg-t-park/',
      'https://architectenweb.nl/projecten/project.aspx?id=2562',
      'https://api.pdok.nl/kadaster/bag/ogc/v2/collections/pand/items/3cfde20d-4a85-51d9-b500-60243091e4aa',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0405100000551444',
      'https://www.ahn.nl/ahn-viewer',
    ],
  },
});
