import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-jozefkerk-noordwijkerhout';
const origin = [94135,475518];
const angle = 12.95 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 3.87;
const base = -.62;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0576100000001835';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(32)));
}

function facade(start, end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const length = Math.hypot(dx, dy);
  return (u, depth) => [start[0] + (u * dx + depth * dy) / length,
    start[1] + (u * dy - depth * dx) / length];
}

function opening(face, centre, profile, depth) {
  const [x,y] = face(centre,0);
  const [u,v] = face(centre+1,0);
  const tx = u-x;
  const ty = v-y;
  // Het schuine boogplafond kan laag voor laag zonder steun worden geprint.
  return prism(profile.map(([dx,z]) => [dx,height(z)]),-depth,.78).transform([
    tx,ty,0,0, 0,0,1,0, ty,-tx,1.24,0, x,y,0,1,
  ]);
}

function lintel(face, centre, width, sill, head, depth) {
  const r = width / 2;
  return opening(face, centre, [[-r, sill], [r, sill], [r, head], [-r, head]], depth);
}

function roundArch(face, centre, width, sill, spring, rise, depth) {
  const r = width / 2;
  return opening(face,centre,[[-r,sill],[r,sill],[r,spring],
    [r*.71,spring+rise*.70],[0,spring+rise],
    [-r*.71,spring+rise*.70],[-r,spring]],depth);
}

function oculus(face,centre,nap,r,depth) {
  const profile = Array.from({length: 12},(_,i) => {
    const t = i*Math.PI/6;
    return [r*Math.cos(t),nap+r*Math.sin(t)];
  });
  return opening(face,centre,profile,depth);
}

const naveRoof = [[0,1.146,19.748],[-.001,-1.160,22.356]];
const nave = roofed([[-24.40,-4.06],[-23.99,-7.10],[-7.69,-7.10],[-7.42,-8.70],
  [-3.88,-8.54],[11.68,-7.26],[14.58,-7.29],[14.61,-6.27],[15.95,-5.75],
  [15.99,7.23],[14.40,8.74],[11.66,9.28],[-7.75,9.24],[-19.56,9.24],
  [-23.12,6.11],[-24.38,4.16]],naveRoof);

const northTransept = roofed([[-6.22,5.48],[11.84,5.32],[11.84,13.07],
  [6.60,13.14],[-4.67,13.14],[-4.68,10.76],[-6.19,10.75]],[
  [1.169,.010,17.093],[-1.157,.018,24.842],
]);
const southTransept = roofed([[-6.45,-5.72],[11.90,-5.84],[11.92,-11.20],
  [-4.47,-11.20],[-4.48,-8.87],[-6.45,-8.84]],[
  [1.159,-.015,17.065],[-1.160,-.032,24.896],
]);
const westEntrance = roofed(rectangle(-30.13,-23.03,-3.98,6.18),[
  [-.010,-1.254,18.311],[.001,1.251,15.781],
]);
const westGable = roofed(rectangle(-30.21,-29.64,-3.94,6.13),[
  [-.01,-1.254,18.424],[.001,1.251,15.894],
]);
const smallFrontLink = roofed(rectangle(-23.69,-19.83,6.03,9.83),[
  [.025,-.472,12.148],
]);
const baptistery = roofed([[-23.20,7.71],[-19.48,7.73],[-19.50,9.85],[-19.87,9.87],
  [-19.86,11.94],[-21.50,12.19],[-22.89,11.85]],[
  [-.602,-.099,-4.211],[.625,-.108,22.321],
]);
const maryChapel = roofed([[-17.01,8.88],[-13.33,8.84],[-13.40,9.56],
  [-13.74,10.89],[-16.70,10.90],[-16.97,9.15]],[[-.003,0,6.380]]);
const northShortEntry = roofed([[6.59,12.60],[11.83,12.63],[11.70,13.79],
  [11.09,13.78],[11.09,15.16],[7.03,15.16],[7.03,13.84],[6.58,13.79]],[
  [.077,-.053,6.770],
]);
const shortPorch = roofed(rectangle(-7.79,-5.03,9.04,10.76),[[-.073,-.097,6.987]]);

const choir = roofed([[14.22,-3.42],[21.17,-3.43],[21.17,5.35],[20.75,5.83],
  [14.62,5.70]],[
  [.030,1.113,14.563],[.029,-1.110,16.930],
]);
const lowNorthRear = roofed([[14.08,4.92],[21.17,4.98],[20.74,5.91],[20.74,8.74],
  [11.80,9.16],[11.70,7.35]],[[-.012,-.005,7.400]]);
const lowSouthRear = roofed(rectangle(14.55,20.87,-7.95,-3.17),[[-.012,-.005,7.401]]);
const serviceBack = roofed(rectangle(20.64,26.60,-7.99,.081),[[-.003,0,6.377]]);
const serviceSide = roofed(rectangle(14.82,21.03,-13.80,-6.52),[[-.009,-.005,8.330]]);
const serviceTall = roofed(rectangle(20.85,26.59,-13.79,-7.67),[[.003,-.015,10.828]]);
const chimney = roofed(rectangle(20.36,21.26,5.13,6.10),[[0,0,18.43]]);
// De steunberen van de zijmuren en beide transeptgevels lopen door tot bij de kapvoet.
const ribs = [];
for (const x of [-21.88,-18.60,-15.31,-12.02,-8.72]) {
  ribs.push(roofed(rectangle(x-.33,x+.34,-7.45,-6.78),[[0,1.05,19.52]]),
    roofed(rectangle(x-.32,x+.30,9.02,9.58),[[0,-.96,19.50]]));
}
for (const x of [1.10,7.88]) {
  ribs.push(roofed(rectangle(x-.44,x+.40,12.82,13.47),[[0,-.81,30.77]]),
    roofed(rectangle(x-.47,x+.42,-11.53,-10.96),[[0,.83,29.88]]));
}

const shaft = hull([
  ...ring3(rectangle(-26.75,-22.67,-7.13,-2.62),base),
  ...ring3(rectangle(-26.75,-22.69,-7.10,-2.74),height(10.49)),
  ...ring3(rectangle(-27.07,-22.72,-7.29,-2.82),height(15.91)),
  ...ring3(rectangle(-27.08,-22.74,-7.29,-2.82),height(24.10)),
]);
const towerPiers = [];
for (const [x0,x1,y0,y1] of [
  [-27.44,-26.61,-7.11,-6.37],[-26.59,-25.99,-7.91,-6.76],
  [-23.51,-22.63,-7.91,-6.69],[-23.45,-22.55,-3.34,-2.55],
]) {
  towerPiers.push(hull([
    ...ring3(rectangle(x0,x1,y0,y1),base),
    ...ring3(rectangle(x0+.02,x1-.025,y0+.02,y1-.025),height(18.14)),
    ...ring3(rectangle(x0+.12,x1-.13,y0+.11,y1-.13),height(19.14)),
  ]));
}
function course(x0,x1,y0,y1,nap,bevel) {
  return hull([
    ...ring3(rectangle(x0+bevel,x1-bevel,y0+bevel,y1-bevel),height(nap-bevel-.08)),
    ...ring3(rectangle(x0,x1,y0,y1),height(nap)),
    ...ring3(rectangle(x0,x1,y0,y1),height(nap+.105)),
    ...ring3(rectangle(x0+.06,x1-.06,y0+.06,y1-.06),height(nap+.22)),
  ]);
}
const towerCourses = [
  course(-27.19,-22.60,-7.41,-2.68,18.42,.23),
  course(-27.63,-22.42,-7.71,-2.41,24.22,.58),
];
const towerCap = hull([
  ...ring3(rectangle(-27.56,-22.43,-7.66,-2.45),height(24.30)),
  ...ring3(rectangle(-26.89,-23.09,-7.04,-3.11),height(25.26)),
  [-24.948,-5.116,height(28.56)],
]);

const dormers = [];
for (const [x,y,v,nap] of [[-19.85,-4.87,-1,13.68],[-13.63,-4.93,-1,13.68],
  [-7.36,-4.99,-1,13.64],[-20.07,6.57,1,14.44],[-13.83,6.53,1,14.44],
  [-7.61,6.56,1,14.41]]) {
  dormers.push(hull([
    [x-.63,y+.23*v,height(nap-1.10)],[x+.61,y+.23*v,height(nap-1.10)],
    [x-.62,y-1.24*v,height(nap-1.10)],[x+.59,y-1.24*v,height(nap-1.10)],
    [x,y+.19*v,height(nap+1.63)],[x,y-1.23*v,height(nap+1.77)],
  ]));
}
for (const [x,y,f,nap] of [[-2.95,-7.47,-1,13.66],[9.36,-7.38,1,13.98],
  [-2.88,8.55,-1,13.76],[9.34,8.58,1,13.97]]) {
  dormers.push(hull([
    [x+.31*f,y-.59,height(nap-1.24)],[x+.31*f,y+.59,height(nap-1.24)],
    [x-1.08*f,y-.56,height(nap-1.24)],[x-1.08*f,y+.56,height(nap-1.24)],
    [x+.29*f,y,height(nap+1.42)],[x-1.05*f,y,height(nap+1.59)],
  ]));
}

const hollows = [];
const entranceFace = facade([-30.21,6.13],[-30.21,-3.94]);
hollows.push(roundArch(entranceFace,5.03,2.52,4.08,7.33,.68,.59),
  oculus(entranceFace,5.03,14.71,.56,.39));
for (const u of [2.77,5.04,7.31]) hollows.push(lintel(entranceFace,u,.85,9.27,12.68,.46));
for (const u of [1.46,8.62]) hollows.push(lintel(entranceFace,u,1.04,4.07,7.08,.40));
const towerFaces = [
  [facade([-27.07,-2.83],[-27.07,-7.27]),2.19],
  [facade([-22.75,-7.28],[-22.75,-2.83]),2.22],
  [facade([-22.75,-2.83],[-27.07,-2.83]),2.14],
  [facade([-27.07,-7.28],[-22.75,-7.28]),2.14],
];
for (const [face,mid] of towerFaces) {
  for (const shift of [-.61,.61]) {
    hollows.push(roundArch(face,mid+shift,.87,19.20,21.40,.43,.45),
      roundArch(face,mid+shift,.83,11.25,14.84,.46,.40));
  }
  hollows.push(lintel(face,mid,1.51,22.46,23.70,.30));
}
const towerDoor = facade([-26.67,-7.11],[-22.74,-7.11]);
hollows.push(roundArch(towerDoor,1.99,1.13,4.04,7.65,.43,.44));
const south = facade([-23.99,-7.09],[-7.66,-7.11]);
const north = facade([-7.75,9.24],[-22.76,9.24]);
for (const [face,positions] of [[south,[1.15,3.54,5.10,6.86,8.49,10.20,11.82,13.45,14.99]],
  [north,[1.35,3.11,4.77,6.50,8.15,9.91,11.58,13.25]]]) {
  for (const u of positions) hollows.push(roundArch(face,u,.94,5.08,9.18,.54,.42));
}
const transeptN = facade([11.83,13.13],[-4.67,13.14]);
const transeptS = facade([-4.47,-11.20],[11.92,-11.20]);
for (const [face,mid] of [[transeptN,8.44],[transeptS,7.85]]) {
  hollows.push(oculus(face,mid,17.1,.86,.54));
  for (const [shift,z] of [[-4.95,10.33],[-3.66,10.35],[-1.29,11.94],[0,13.05],[1.29,11.94],
    [3.65,10.35],[4.95,10.33]]) {
    hollows.push(roundArch(face,mid+shift,.92,6.90,z,.41,.42));
  }
}
const chapelFront = facade([-13.75,10.88],[-16.70,10.90]);
hollows.push(lintel(chapelFront,1.47,1.26,4.07,6.00,.31));

const building = union([nave,northTransept,southTransept,westEntrance,westGable,smallFrontLink,baptistery,
  maryChapel,northShortEntry,shortPorch,choir,lowNorthRear,lowSouthRear,serviceBack,serviceSide,
  serviceTall,chimney,...ribs,shaft,...towerPiers,...towerCourses,towerCap,...dormers]).subtract(union(hollows));

const unsupported = downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || unsupported.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Sint Jozefkerk (Noordwijkerhout)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-32.03,-3.61],[-32.08,-1.25],[-31.97,1.28],[-31.90,3.94],[-31.73,6.95],
      [-28.57,7.83],[-25.12,8.15],[-24.53,10.75],[-23.66,13.22],[-20.53,13.65],
      [-18.23,11.85],[-15.04,12.35],[-12.17,10.76],[-9.25,10.70],[-8.37,12.31],
      [-6.19,12.71],[-5.58,14.73],[-2.08,14.72],[1.25,14.77],[4.98,14.73],
      [7.28,16.59],[10.61,16.64],[12.72,15.13],[13.17,10.79],[16.29,10.44],
      [19.43,10.32],[22.19,8.83],[22.60,6.18],[22.70,2.28],[25.50,1.64],[28.17,.71],
      [28.16,-2.49],[28.07,-6.01],[28.04,-9.60],[28.09,-12.66],[12.95,-12.88],
      [10.77,-12.87],[7.40,-12.83],[3.82,-12.83],[.27,-12.79],[-3.43,-12.74],
      [-5.62,-10.77],[-7.31,-10.46],[-9.37,-8.74],[-12.67,-8.74],[-16.04,-8.81],
      [-19.10,-8.78],[-22.35,-9.28],[-25.85,-9.33],[-29.00,-8.49],[-29.33,-5.53]],
    replacesBuildings: [bag],
    description: 'Eenbeukige kruiskerk met lage voorbouw, twee hoge transeptkoppen en halfingebouwde zuidwesttoren met koperen piramidekap.',
    realWorld: {
      address: 'Herenweg 13, Noordwijkerhout', bagRegisteredYear: 1916,
      bagFootprintM2: 1086.92, groundNapM: groundNap, ridgeNapM: 21.35,
      nearTowerRoofPeakAhn5NapM: 28.343, modelTowerRoofPeakNapM: 28.56,
    },
    sources: ['https://parochiesintmaarten.nl/onze-kerken/sint-jozef/over-de-kerk-sint-jozef/',
      'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0120.php',
      'https://commons.wikimedia.org/wiki/Category:Sint-Jozefkerk,_Noordwijkerhout',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0576100000001835',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
