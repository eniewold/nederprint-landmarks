// H. Jacobuskerk aan de Cabauwsekade. +X loopt van de westtoren naar het koor en de pastorie.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "h-jacobuskerk-lopik";
const origin = [121454,441986];
const angle = 38.666 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 0.08;
const base = -0.65;
const z = nap => nap - groundNap;
const foot = (west,east,south,north) => rect(west,south,east,north);

function roofed(outline, planes) {
  return planes.reduce((solid, [a,b,c]) => {
    const length = Math.hypot(a,b,1);
    return solid.trimByPlane([a / length,b / length,-1 / length],-z(c) / length);
  }, prism(outline,base,54));
}

const nave = roofed(foot(-21.11,9.42,-9.27,6.37), [
  [0.005,1.414,23.062],[-0.002,-1.419,18.873],
]);
const southAisle = roofed([[-25.35,-11.63],[-21.20,-11.63],[-21.20,-11.91],[-11.52,-11.91],
  [-11.52,-13.77],[-3.44,-13.77],[-3.43,-14.59],[0.44,-14.58],[0.44,-16.02],
  [11.63,-16.02],[11.62,-9.12],[-25.35,-9.12]], [[0.003,0.023,6.13]]);
const northAisle = roofed([[-25.50,5.75],[9.20,5.75],[9.25,10.53],[0.84,10.62],
  [0.84,11.71],[-3.56,11.71],[-3.56,10.63],[-11.28,10.63],[-11.28,8.79],[-25.50,8.55]],
[[0.001,-0.021,5.899]]);
const westSouth = roofed(foot(-25.35,-20.71,-11.76,-4.75), [[0.019,1.428,20.376]]);
const westNorth = roofed([[-25.51,1.95],[-20.01,1.95],[-20.01,8.64],[-25.51,8.55]],
  [[0.006,-1.425,15.958]]);
const southTransept = roofed([[-7.28,-13.77],[-3.43,-13.78],[-3.43,-14.59],[0.36,-14.58],
  [0.36,-15.86],[2.65,-15.87],[4.32,-13.72],[4.33,-5.85],[-7.24,-5.85]], [
  [1.576,-0.002,16.691],[-1.584,-0.010,13.844],
]);
const northTransept = roofed([[-6.43,3.0],[4.17,3.0],[4.16,10.60],[0.84,10.62],[0.84,11.71],
  [-3.56,11.71],[-3.56,10.63],[-6.42,10.63]], [
  [1.565,-0.001,16.598],[-1.586,-0.006,14.024],
]);
const choir = roofed([[8.83,-7.44],[12.10,-7.44],[14.27,-5.61],[15.31,-3.96],
  [15.32,1.13],[13.93,2.96],[12.17,3.91],[8.93,4.90]], [
  [-0.865,1.297,28.180],[-0.938,-1.237,25.041],[-1.726,-0.005,35.133],
]);
const sideChapels = [
  roofed([[2.58,-14.59],[8.57,-13.49],[10.63,-12.56],[11.55,-9.65],
    [9.34,-8.92],[2.58,-9.89]], [[-0.025,1.452,27.234],[-0.022,-1.489,-5.572],[-1.51,0.025,24.053]]),
  roofed([[2.62,6.90],[8.98,6.25],[11.23,7.27],[11.93,9.30],[9.22,10.54],
    [2.62,10.61]], [[-0.04,-1.525,23.665],[-0.016,1.483,-1.116],[-1.626,0.222,23.275]]),
];
const sacristy = roofed([[10.65,-16.02],[11.62,-16.02],[11.62,-16.78],[17.34,-16.78],
  [17.34,-7.16],[16.59,-7.16],[16.61,-6.69],[10.64,-6.69]], [
  [1.4,-0.004,-12.543],[-1.425,-0.001,29.832],[0.006,1.612,31.049],[0.004,-1.567,-6.19],
]);
const outbuildings = [
  prism(foot(9.15,11.22,4.14,7.36),base,z(4.10)),
  prism(foot(9.28,11.24,-9.31,-7.31),base,z(4.10)),
  roofed(foot(11.04,17.41,-6.90,4.10), [[-0.007,-0.001,4.403]]),
  roofed([[11.04,3.82],[17.56,2.83],[18.75,-0.99],[19.16,3.22],[19.55,3.23],
    [20.29,8.06],[19.28,8.30],[18.35,12.58],[15.96,12.94],[14.94,12.19],[14.50,9.20],
    [11.07,9.36]], [[-0.004,0.005,3.425]]),
];
const presbytery = roofed([[18.34,8.29],[33.18,6.05],[34.02,11.55],[34.33,16.70],
  [19.32,19.03],[18.35,12.58]], [
  [0.173,1.17,-5.083],[-0.176,-1.138,33.013],[0.842,-0.129,-5.915],[-1.165,0.172,45.525],
  [-0.005,0.005,9.873],
]);
const presbyteryWing = roofed([[33.42,11.61],[36.44,11.17],[37.27,16.15],[34.14,16.65]],
  [[-0.004,0.004,4.434]]);

const shaft = foot(-27.94,-20.33,-5.14,2.13);
const upperShaft = foot(-27.48,-20.80,-4.74,1.85);
const head = foot(-27.28,-21.04,-4.58,1.71);
const roofFoot = foot(-27.38,-20.96,-4.66,1.77);
const apex = [-24.14,-1.38,z(46.95)];
const tower = union([
  hull([...ring3(shaft,base),...ring3(shaft,z(23.40)),...ring3(upperShaft,z(24.67))]),
  hull([...ring3(upperShaft,z(24.30)),...ring3(head,z(32.10))]),
  hull([...ring3(foot(-27.21,-21.12,-4.52,1.64),z(31.73)),...ring3(roofFoot,z(32.26))]),
  hull([...ring3(roofFoot,z(32.26)),apex]),
]);

function faceProfile([x, y], [nx, ny], profile, d) {
  return profile.map(([w, h]) => [x + d * nx - w * ny, y + d * ny + w * nx, z(h)]);
}

function cutProfile(point, normal, profile, depth, isTop) {
  const inner = profile.map(([w, h], i) => [w, isTop(i) ? h - 1.45 * depth : h]);
  const outer = profile.map(([w, h], i) => [w, isTop(i) ? h + 0.62 : h]);
  return hull([...faceProfile(point, normal, inner, -depth), ...faceProfile(point, normal, profile, 0),
    ...faceProfile(point, normal, outer, 0.40)]);
}

function opening(point, normal, width, sill, head, rise, depth, pointed = false) {
  const half = width / 2;
  const profile = [[-half, sill], [half, sill]];
  for (let i = 0; i <= 12; i++) {
    const angle = Math.PI * i / 12;
    const curve = Math.sin(angle);
    profile.push([half * Math.cos(angle), head - rise + rise * (pointed ? curve ** 1.9 : curve)]);
  }
  return cutProfile(point, normal, profile, depth, i => i >= 2);
}

function buttress(point, normal, width, head, reach) {
  const half = width / 2;
  const bottom = base + groundNap;
  return hull([
    ...faceProfile(point, normal, [[-half, bottom], [half, bottom], [half, head], [-half, head]], -0.27),
    ...faceProfile(point, normal, [[-half, bottom], [half, bottom],
      [half, head - reach * 1.44], [-half, head - reach * 1.44]], reach),
  ]);
}



const piers = [];
for (const [locations,normal,width,head,reach] of [
  [[[-17.13,-9.25],[-12.82,-9.25],[-8.23,-9.25]],[0,-1],1.13,9.78,1.03],
  [[[-17.13,6.36],[-12.74,6.36],[-8.30,6.36]],[0,1],1.12,9.78,0.95],
  [[[-19.32,-11.91],[-15.04,-11.91],[-11.90,-11.91]],[0,-1],0.92,5.46,0.53],
  [[[-18.52,8.65],[-14.28,8.72],[-9.12,10.64]],[0,1],0.92,5.37,0.47],
  [[[12.16,-7.37],[14.12,-5.66]],[0.46,-0.89],0.92,7.86,0.52],
  [[[15.27,-3.51],[15.27,0.74]],[1,0],0.90,8.72,0.56],
  [[[13.93,2.93]],[0.63,0.78],0.92,8.66,0.52],
  [[[-26.23,-5.13],[-21.55,-5.13]],[0,-1],0.92,8.13,0.54],
]) {
  for (const point of locations) piers.push(buttress(point,normal,width,head,reach));
}

const openings = [
  opening([-27.94,-1.47],[-1,0],3.05,0.13,5.50,1.24,0.84,true),
  cutProfile([-27.94,-1.45],[-1,0],circle([0,8.66],1.17,24),0.60,() => true),
  opening([-27.94,-1.48],[-1,0],0.92,13.63,21.14,0.61,0.43,true),
  opening([-25.36,-8.34],[-1,0],1.46,0.25,3.53,0.64,0.51),
  opening([-25.51,5.92],[-1,0],1.35,0.24,3.38,0.62,0.49),
  opening([15.31,-1.42],[1,0],1.35,5.20,9.07,0.83,0.47,true),
];
for (const [x,side,y] of [[-1.11,1,11.70],[-1.48,-1,-14.59]]) {
  openings.push(cutProfile([x,y],[0,side],circle([0,8.66],1.58,24),0.57,() => true));
  for (const offset of [-1.23,0,1.23]) {
    openings.push(opening([x+offset,y],[0,side],0.91,11.54,12.94,0.34,0.34,true));
  }
}
for (const [side,aisleWall,lanternWall] of [[-1,-11.90,-9.25],[1,8.71,6.37]]) {
  for (const x of [-18.40,-14.86,-10.65]) {
    openings.push(opening([x,lanternWall],[0,side],1.60,6.45,9.28,0.73,0.48,true));
  }
  for (const x of [-17.32,-13.82]) {
    openings.push(opening([x,aisleWall],[0,side],1.31,1.58,4.64,0.63,0.44));
  }
}
for (const [point,[nx,ny]] of [
  [[-27.40,-1.45],[-1,0]],[[-20.92,-1.45],[1,0]],
  [[-24.16,-4.66],[0,-1]],[[-24.16,1.78],[0,1]],
]) {
  for (const offset of [-1.45,0,1.45]) {
    openings.push(opening([point[0]-offset*ny,point[1]+offset*nx],[nx,ny],0.99,24.30,28.63,0.50,0.60));
  }
  openings.push(cutProfile(point,[nx,ny],circle([0,30.40],0.95,24),0.36,() => true));
}
for (const [point,normal] of [
  [[-24.18,-5.10],[0,-1]],[[-24.20,2.11],[0,1]],
]) {
  openings.push(opening(point,normal,0.93,12.90,20.68,0.73,0.53,true));
}
for (const x of [22.25,25.58,28.79,31.57]) {
  const edge = 19.03-(x-19.32)*0.141;
  openings.push(opening([x,edge],[0.14,0.990],1.31,1.09,3.07,0.36,0.49));
  openings.push(opening([x,edge],[0.14,0.990],1.26,4.19,6.31,0.32,0.45));
}

const solid = union([nave,southAisle,northAisle,westSouth,westNorth,southTransept,northTransept,choir,
  ...sideChapels,sacristy,...outbuildings,presbytery,presbyteryWing,tower,...piers]).subtract(union(openings));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid,base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk",solid]],
  catalog: {
    name: "H. Jacobuskerk (Lopik)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-31,-7],[-31,-1],[-29,7],[-23,10],[-17,11],[-10,13],
      [-3,14],[7,13],[15,15],[18,21],[25,21],[34,20],[39,16],[39,10],
      [34,4],[26,5],[21,1],[19,-7],[19,-13],[17,-19],[8,-18],[-3,-17],[-12,-16],[-22,-14]],
    replacesBuildings: ["NL.IMBAG.Pand.0331100000250715"],
    description: "Basilikale kruiskerk in Cabauw met hoge vierkante naaldspits, roosvensters, zijkapellen en aangebouwde pastorie.",
    realWorld: { schipnokM:20.89, torenspitsM:46.87, ahnMaaiveldNAP:groundNap, lidarBekroningNAP:50.138 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0331100000250715",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://www.monumenten.nl/monument/512125",
      "https://rhcrijnstreek.nl/bronnen/lokale-historie/lopik/cabauw/rooms-katholieke-jacobuskerk/",
      "https://3eenheidparochie.nl/kerken/h-jacobus-kerk/",
      "https://commons.wikimedia.org/wiki/Category:Sint_Jacobus_(Cabauw)",
    ],
  },
});
