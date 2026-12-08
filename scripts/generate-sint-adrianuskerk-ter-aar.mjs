import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='sint-adrianuskerk-ter-aar';
const origin=[108779,467500];
const angle=134.31*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-1.65;
const base=-.72;
const z=nap=>nap-groundNap;
const box=(x0,x1,y0,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];

function roof(outline,planes) {
  return planes.reduce((mesh,[a,b,h])=>{
    const d=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/d,b/d,-1/d],-z(h)/d);
  },prism(outline,base,z(65)));
}

function loft(stations) {
  return union(stations.slice(1).map(([top,upper],i)=>{
    const [below,lower]=stations[i];
    return hull([...ring3(lower,z(below)),...ring3(upper,z(top))]);
  }));
}
function octagon(x,y,r,rotation=Math.PI/8) {
  return Array.from({length:8},(_,i)=>{
    const a=rotation+i*Math.PI/4;
    return [x+r*Math.cos(a),y+r*Math.sin(a)];
  });
}

// De drie traveeën van het schip en de lagere zijbeuken beginnen achter de toren.
const nave=roof([[-31.09,-13.68],[-14.64,-13.84],[-14.52,-4.65],[-29.57,-4.71],
  [-31.13,-6.29]],[[.008,1.573,35.554],[0,-1.561,6.464]]);
const aislePositive=roof([[-31.28,-4.93],[-14.87,-4.89],[-15.17,-.37],[-24.55,-.37],
  [-27.09,.21],[-30.23,.09],[-30.27,-.32],[-31.28,-.35]],[[.004,-.572,5.618]]);
const aisleNegative=roof([[-32.61,-17.71],[-30.13,-17.89],[-25.12,-17.90],[-20.22,-17.85],
  [-15.29,-17.88],[-14.64,-13.63],[-32.55,-13.59]],[[.004,.575,16.213]]);
const westChapelPositive=roof([[-30.68,.64],[-30.23,-.52],[-29.52,-1.02],
  [-27.49,-1.24],[-25.83,-1.15],[-24.48,.14],[-24.85,1.57],[-25.45,2.77],
  [-26.87,4.07],[-28.68,3.83],[-29.81,2.61]],[
  [.717,-1.742,31.501],[-1.567,.589,-33.481],[1.691,.267,56.236],[.518,1.951,23.099],
]);
const westChapelNegative=roof([[-30.24,-18.80],[-30.60,-19.37],[-29.79,-20.71],
  [-30.21,-21.40],[-28.46,-22.29],[-26.58,-22.08],[-25.06,-21.06],[-24.59,-19.05],
  [-24.49,-17.83],[-27.18,-16.93],[-29.81,-17.91]],[
  [1.116,1.269,65.07],[1.477,-.964,32.187],[-.838,1.611,18.312],[-1.767,-.044,-39.194],
]);
const sidePortalPositive=roof([[-32.74,-.32],[-32.78,-1.10],[-32.68,-6.00],[-30.24,-5.62],
  [-30.11,-.35]],[[ -.16,-1.354,-4.142],[.144,1.41,12.95],[0,0,5.34]]);
const sidePortalNegative=roof([[-32.85,-17.85],[-32.76,-12.17],[-30.37,-12.22],
  [-30.40,-17.90]],[[ -.075,-1.437,-19.693],[-.109,1.31,21.582],[0,0,5.31]]);

// De vier verhoogde kruisingsfronten sluiten aan op de lagere transeptarmen.
const axialCross=roof([[-15.23,-13.76],[-8.75,-13.91],[-5.58,-13.93],[1.62,-13.10],
  [2.77,-9.25],[1.25,-4.76],[-5.55,-4.64],[-9.04,-4.89],[-15.11,-4.88]],[
  [.009,1.571,37.54],[-.005,-1.590,8.35],
]);
const perpendicularCross=roof([[-11.24,-17.36],[-6.93,-17.40],[-2.35,-17.37],
  [-2.30,-12.78],[-2.41,-5.33],[-2.39,-1.06],[-6.82,-.99],[-11.17,-1.04]],[
  [1.579,-.002,33.665],[-1.577,.006,12.303],
]);
const octagonalCross=roof([[-11.12,-6.76],[-8.87,-4.62],[-4.67,-4.74],[-2.47,-6.98],
  [-2.50,-11.64],[-4.74,-13.82],[-8.87,-13.84],[-11.11,-11.58]],[
  [1.555,.003,33.68],[-1.50,.01,14.31],[.005,1.54,39.11],[.003,-1.55,10.36],
]);
const transversePositive=roof([[-11.31,5.29],[-11.26,-1.48],[-2.32,-1.55],
  [-2.29,5.23],[-5.99,5.26]],[[1.572,-.007,31.618],[-1.587,.013,10.052]]);
const transverseNegative=roof([[-11.16,-23.65],[-2.33,-23.62],[-2.35,-17.11],[-11.23,-17.13]],
  [[1.578,-.003,31.692],[-1.57,0,10.083]]);
const transeptSidePositive=roof([[-15.29,2.83],[-15.23,-1.32],[-11.48,-1.66],
  [-11.21,4.79],[-11.35,2.67],[-14.65,2.63],[-14.83,3.28]],[[.585,-.049,14.898]]);
const transeptEastPositive=roof([[-2.44,-1.44],[1.81,-1.75],[2.99,-.48],[1.58,2.88],
  [-2.17,2.83],[-2.33,4.67]],[[ -.594,-.012,6.839]]);
const transeptWestNegative=roof([[-15.42,-20.88],[-15.33,-17.20],[-11.19,-17.05],
  [-11.11,-20.87]],[[.582,.089,16.597]]);
const transeptEastNegative=roof([[-2.48,-20.99],[2.19,-20.89],[1.72,-17.02],[-2.45,-17.15]],
  [[-.606,.012,7.083]]);
const transeptEntrance=roof([[-2.39,-23.64],[.32,-23.51],[1.52,-22.26],[1.47,-21.33],
  [1.97,-20.92],[-2.36,-20.71]],[[-.004,.136,4.393]]);

// Vijfzijdig koor met de lagere zijkoren aan weerszijden van de apsis.
const choir=roof([[1.21,-13.88],[6.91,-13.75],[8.29,-13.44],[10.98,-11.12],
  [11.99,-9.38],[10.81,-7.47],[9.69,-6.42],[9.68,-4.84],[6.64,-4.83],[1.07,-4.75]],[
  [-.052,1.585,35.818],[-.04,-1.596,6.295],[-1.616,.154,33.475],[-1.157,1.01,38.024],
]);
const choirSidePositive=roof([[.27,-2.17],[1.26,-4.96],[6.55,-4.79],[6.75,-3.02],
  [9.56,-4.96],[9.72,-.74],[8.73,-.60],[6.77,-.58],[2.84,-.30],[1.90,-.33]],
  [[-.021,-.587,5.53],[-1.635,-.022,20.147],[.208,-1.614,3.072]]);
const choirSideNegative=roof([[1.64,-17.70],[5.98,-17.76],[6.04,-18.18],[6.46,-18.16],
  [6.57,-17.74],[8.55,-17.61],[8.25,-17.13],[9.04,-16.46],[9.75,-16.63],
  [9.72,-16.13],[9.01,-15.99],[8.98,-14.83],[9.45,-14.39],[9.16,-14.08],
  [8.78,-14.29],[7.95,-13.46],[6.62,-13.51],[2.07,-13.64]],[
  [.029,.574,16.023],[-1.595,-.068,18.69],[.754,1.5,27.611],
]);

// Sacristie, het huis met zijn leien kappen en de lage achterbouwen delen één BAG-voet.
const vestry=roof([[9.54,-8.25],[11.68,-8.29],[18.97,-8.17],[18.97,2.76],
  [12.10,2.68],[11.86,3.63],[9.69,3.17]],[[ -.007,.006,3.154]]);
const vestryCourt=roof([[11.23,-10.51],[12.15,-9.98],[18.96,-10.19],[18.95,-8.07],
  [11.20,-8.09]],[[.001,-.011,1.005]]);
const vestryPassage=roof([[1.63,2.97],[2.80,-.48],[9.76,-.76],[9.82,3.19]],
  [[-.005,.007,2.098]]);
const house=roof([[11.82,3.51],[18.97,2.77],[27.87,2.76],[28.12,8.57],
  [26.71,11.02],[26.83,16.88],[24.24,17.55],[21.21,17.67],[11.40,17.66],
  [11.33,11.55],[11.83,11.49]],[
  [.001,-.002,9.688],[.003,1.867,1.541],[1.911,-.005,-16.020],
  [-1.76,.005,56.23],
]);
const rectoryRidge=roof([[11.32,11.54],[13.07,11.97],[24.50,11.05],[26.74,11.06],
  [26.23,14.21],[26.64,16.84],[24.51,17.50],[21.19,17.68],[11.42,17.66]],[
  [-.002,-1.733,36.814],[.003,1.756,-12.928],[-1.32,-.085,47.79],[1.32,.004,-3.94],
]);
const rectoryShed=roof([[21.17,17.55],[24.37,17.09],[25.94,15.95],[29.37,16.13],
  [29.51,20.62],[21.17,20.68]],[[ -.031,-.12,5.818]]);
const rectoryBack=roof([[25.54,13.55],[26.57,11.00],[27.76,8.57],[29.18,8.86],
  [29.40,16.34],[25.87,16.98]],[[ -.234,.016,9.181]]);
const hallRear=roof([[27.81,2.74],[36.73,2.73],[36.78,8.78],[29.13,8.88],[27.89,8.71]],[
  [-.002,-.54,6.504],[.003,.533,.292],
]);

// Vierkante torengeledingen, vier steile frontalen en de ingesnoerde achtzijdige spits.
const tx=-32.978,ty=-9.195;
const square=(hx,hy)=>box(tx-hx,tx+hx,ty-hy,ty+hy);
const tower=loft([
  [base+groundNap,[[-37.16,-6.18],[-36.86,-7.11],[-36.87,-11.17],[-37.15,-11.41],
    [-37.13,-12.29],[-35.40,-12.24],[-32.77,-12.20],[-32.69,-13.55],
    [-29.87,-13.30],[-28.73,-10.92],[-28.72,-7.39],[-29.29,-5.66],[-32.55,-5.86]]],
  [9.17,square(3.92,3.13)],[16.19,square(3.77,3.13)],[19.71,square(3.55,3.10)],
  [26.71,square(3.47,3.075)],[28.58,square(3.38,3.085)],[29.29,square(3.43,3.13)],
  [29.55,square(3.38,3.076)],
]);
const tipNap=59.56;
const towerSpire=loft([
  [28.85,octagon(tx,ty,3.20)],[31.68,octagon(tx,ty,3.08)],[34.75,octagon(tx,ty,2.69)],
  [39.89,octagon(tx+.04,ty+.018,1.98)],[44.91,octagon(tx+.057,ty-.007,1.47)],
  [49.78,octagon(tx+.06,ty-.038,.93)],[55.41,octagon(tx+.052,ty-.061,.47)],
  [57.87,octagon(tx+.084,ty-.084,.20)],[tipNap,[[-32.767,-9.588]]],
]);
const gableWest=roof(box(-36.36,-32.80,-11.58,-6.81),[[0,2.62,58.98],[0,-2.62,10.85],[2.1,0,108.10]]);
const gableEast=roof(box(-33.12,-29.60,-11.59,-6.82),[[0,2.63,59.15],[0,-2.63,10.91],[-2.0,0,-29.51]]);
const gablePositive=roof(box(-35.33,-30.58,-9.23,-6.17),[[2.68,0,123.51],[-2.68,0,-53.26],[0,-2.03,17.13]]);
const gableNegative=roof(box(-35.34,-30.59,-12.105,-9.17),[[2.64,0,122.11],[-2.65,0,-52.27],[0,2.13,56.26]]);
const westEntry=roof([[-37.19,-12.22],[-37.20,-6.31],[-35.19,-6.39],[-35.19,-12.16]],[
  [0,1.42,20.34],[0,-1.42,-5.75],[1.02,0,45.33],
]);
const stairX=-30.65,stairY=-4.53;
const stairs=loft([
  [base+groundNap,octagon(stairX,stairY,1.55)],[14.67,octagon(stairX,stairY,1.53)],
  [15.32,octagon(stairX,stairY,1.62)],[17.31,octagon(stairX,stairY,.941)],
  [20.29,[[stairX+.07,stairY-.093]]],
]);
const riderX=-6.805,riderY=-9.246;
const riderRing=r=>octagon(riderX,riderY,r);
const roofRider=loft([
  [20.09,riderRing(1.18)],[24.57,riderRing(1.44)],[25.39,riderRing(1.31)],
  [26.20,riderRing(.79)],[28.53,riderRing(.77)],[29.11,riderRing(.64)],
  [32.89,riderRing(.31)],[35.46,[[riderX+.13,riderY-.032]]],
]);

function buttress(x,y,nx,ny,w,d,top) {
  const section=(width,lo,hi)=>[[-width/2,lo],[width/2,lo],[width/2,hi],[-width/2,hi]]
    .map(([along,offset])=>[x+nx*offset-ny*along,y+ny*offset+nx*along]);
  return loft([
    [base+groundNap,section(w,-.52,d)],[top-1.42,section(w,-.52,d)],
    [top-.62,section(w*.91,-.52,d*.78)],[top,section(w*.82,-.52,.04)],
  ]);
}
const piers=[
  ...[-24.53,-20.01,-15.40].flatMap(x=>[
    buttress(x,-17.87,0,-1,.71,.62,7.65),buttress(x,-.37,0,1,.71,.52,7.24),
  ]),
  ...[-11.05,-2.73].flatMap(x=>[
    buttress(x,-23.61,0,-1,.66,.72,12.77),buttress(x,5.24,0,1,.74,.66,12.59),
  ]),
  buttress(-15.27,-20.53,0,-1,.67,.85,6.94),
  buttress(6.26,-17.71,0,-1,.62,.48,6.90),
  buttress(9.03,-16.41,1,0,.70,.70,7.24),
  buttress(8.97,-14.55,1,0,.69,.49,7.20),
  buttress(10.98,-10.99,1,-.12,.68,.70,13.81),
  buttress(10.87,-7.42,1,.12,.68,.71,13.96),
  buttress(-36.07,-12.28,0,-1,.75,.66,12.69),
  buttress(-36.45,-6.17,0,1,.72,.69,12.43),
];

function arch([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const w=width/2;
  const profile=[[-w,sill],[w,sill],[w,spring],[.72*w,spring+.58*rise],[.36*w,spring+.89*rise],
    [0,spring+rise],[-.36*w,spring+.89*rise],[-.72*w,spring+.58*rise],[-w,spring]];
  const surface=(off,raise)=>profile.map(([along,h])=>
    [x+off*nx-along*ny,y+off*ny+along*nx,z(h+(h>=spring?raise:0))]);
  return hull([...surface(-depth,0),...surface(.43,depth+.57)]);
}
const crenels=[12.27,14.01,15.75,17.50].map(x=>
  roof(box(x-.45,x+.45,-8.13,-7.42),[[0,0,3.98]]));
const cuts=[
  arch([-37.20,-9.19],[-1,0],2.65,-.42,3.10,1.48,.67),
  arch([-36.80,-9.19],[-1,0],2.70,8.51,13.98,1.68,.52),
  arch([-32.69,-15.42],[-1,0],1.66,-.34,2.41,.84,.42),
  arch([-32.73,-2.85],[-1,0],1.67,-.39,2.43,.88,.42),
  ...[-22.21,-17.64].flatMap(x=>[
    arch([x,-17.88],[0,-1],1.79,1.72,5.51,1.07,.45),
    arch([x,-.39],[0,1],1.76,1.72,5.53,1.07,.45),
  ]),
  ...[-8.97,-6.78,-4.51].flatMap((x,i)=>[
    arch([x,5.26],[0,1],1.42,4.93,11.56+(i===1?2.16:0),1.08,.47),
    arch([x,-23.61],[0,-1],1.42,4.93,11.56+(i===1?2.16:0),1.08,.47),
  ]),
  ...[-11.12,-9.20,-7.25].flatMap(y=>[
    arch([-36.35,y],[-1,0],1.25,23.89,27.91,.91,.55),
    arch([-29.56,y],[1,0],1.18,23.92,27.94,.90,.48),
  ]),
  ...[-34.83,-32.95,-31.06].flatMap(x=>[
    arch([x,-6.11],[0,1],1.23,23.92,27.94,.91,.51),
    arch([x,-12.27],[0,-1],1.23,23.91,27.94,.91,.50),
  ]),
  ...[14.23,17.82,21.49,24.38].map(x=>
    arch([x,17.59],[0,1],1.10,2.28,4.79,.16,.37)),
];

// De vier hoeken van het kruispunt dragen de lage dakschilden tussen schip, transept en koor.
const joints=[
  roof([[-15.17,-4.98],[-11.10,-4.97],[-11.17,2.85],[-11.46,2.79],[-11.47,-1.52],[-15.20,-1.27]],
    [[.585,-.049,14.898],[.544,-.564,13.708],[-.009,0,8.52]]),
  roof([[-15.22,-17.29],[-11.11,-17.21],[-11.12,-13.68],[-14.73,-13.70]],
    [[.579,.501,23.657],[.004,.575,16.213]]),
  roof([[-2.47,-17.24],[1.84,-17.18],[2.18,-13.73],[1.13,-13.99],[-2.48,-13.65]],
    [[-.435,.478,15.407],[.029,.574,16.023]]),
  roof([[-2.48,-4.94],[1.31,-4.90],[1.11,-1.89],[.81,-1.54],[-2.48,-1.38]],
    [[-.594,-.012,6.839],[-.021,-.587,5.53]]),
  roof([[5.61,-4.95],[9.69,-5.00],[9.75,-3.83],[8.49,-3.94],[6.68,-2.87]],[[0,-.335,6.35]]),
  roof(box(-25.08,-24.76,-.49,-.13),[[0,0,7.36]]),
  roof([[-2.49,-13.99],[1.87,-14.10],[1.50,-13.01],[-2.49,-13.25]],[[.018,1.57,37.559]]),
  roof(box(-11.56,-11.22,-1.69,-1.37),[[0,0,8.35]]),
  roof(box(-11.36,-11.17,2.60,2.84),[[0,0,7.32]]),
];
const pieces=[nave,aislePositive,aisleNegative,westChapelPositive,westChapelNegative,
  sidePortalPositive,sidePortalNegative,axialCross,perpendicularCross,octagonalCross,transversePositive,
  transverseNegative,transeptSidePositive,transeptEastPositive,transeptWestNegative,transeptEastNegative,
  transeptEntrance,choir,choirSidePositive,choirSideNegative,vestry,vestryCourt,vestryPassage,house,
  rectoryRidge,rectoryShed,rectoryBack,hallRear,tower,towerSpire,gableWest,gableEast,gablePositive,
  gableNegative,westEntry,stairs,roofRider,...piers,...joints,...crenels];
const building=union(pieces).subtract(union(cuts)).simplify(.00023);
const unsupported=downFaces(building,base);
if(building.status()!=='NoError'||building.genus()!==0||building.decompose().length!==1||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',building]],catalog:{
  name:'Sint Adrianuskerk (Ter Aar)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-39.34,-12.91],[-39.43,-9.38],[-39.43,-5.75],[-37.91,-3.45],[-35.93,-.62],
    [-34.02,1.97],[-31.15,4.75],[-28.26,6.06],[-25.10,4.98],[-22.08,2.15],[-18.49,1.65],
    [-16.55,4.15],[-13.50,5.21],[-11.32,7.52],[-7.60,7.67],[-4.05,7.49],[-.49,6.93],
    [2.88,5.03],[6.51,5.52],[9.72,6.10],[9.50,9.65],[9.45,13.12],[9.03,16.45],[10.33,19.65],
    [13.88,19.66],[17.42,19.68],[19.76,22.04],[23.36,22.46],[27.08,22.34],[30.99,21.90],
    [31.32,18.45],[31.24,14.81],[31.18,11.18],[34.38,10.58],[38.20,10.28],[38.63,6.88],
    [38.52,3.45],[35.90,.69],[32.54,.59],[29.24,.56],[25.86,.52],[22.60,.55],[20.92,-1.82],
    [20.96,-5.47],[20.44,-9.19],[18.60,-12.02],[14.86,-12.25],[11.52,-12.40],[11.30,-16.41],
    [10.26,-19.27],[6.95,-20.33],[3.79,-21.79],[1.38,-25.23],[-2.39,-26.01],[-6.00,-25.80],
    [-9.74,-26.10],[-13.04,-24.76],[-16.50,-22.88],[-19.83,-20.40],[-23.35,-20.89],
    [-25.22,-23.36],[-28.59,-24.31],[-31.84,-22.58],[-33.83,-19.51],[-34.82,-16.30],[-37.64,-14.98]],
  replacesBuildings:['NL.IMBAG.Pand.0569100000004968'],
  description:'Neogotische kruisbasiliek met westtoren, achtzijdige viering, lagere kapellen, sacristie en aangebouwde pastorie.',
  realWorld:{address:'Langeraarseweg 88–90, Ter Aar (Langeraar)',builtYearBAG:1905,consecrated:1902,
    architects:'J.L. Meester en J. Scheepens',rijksmonumenten:[508274,508276,508277],groundNapM:groundNap,
    bagFootprintM2:1454.4,highestAHN5NapM:59.563,highestAHN4NapM:56.155,spireApexNapM:tipNap,
    crossingSpireApexNapM:35.46},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/508274',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/508276',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/508277',
    'https://rkgroenehart.nl/langeraar/',
    'https://commons.wikimedia.org/wiki/Category:Sint-Adrianuskerk,_Langeraar',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0569100000004968',
    'https://www.ahn.nl/ahn-viewer'],
}});
