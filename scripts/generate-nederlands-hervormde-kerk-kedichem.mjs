// Nederlands Hervormde kerk aan de Kerkstraat. +X loopt van de westtoren naar het schip.
import { circle, downFaces, hull, prism, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "nederlands-hervormde-kerk-kedichem";
const origin = [131776,430178];
const angle = 22.44686147322457 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.43;
const base = -0.55;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((solid, [a,b,c]) => {
    const length = Math.hypot(a,b,1);
    return solid.trimByPlane([a / length,b / length,-1 / length],-z(c) / length);
  }, prism(outline,base,40));
}

const hallOutline = [[-14.79,-7.97],[-13.08,-8.24],[-11.75,-8.71],[2.67,-8.73],
  [4.27,-8.69],[4.49,-7.96],[4.51,3.83],[2.65,4.05],[2.65,3.74],[-12.87,3.90],
  [-12.88,2.85],[-14.71,2.86]];
const hall = roofed(hallOutline, [[0.01,0.994,17.196],[-0.005,-1.015,12.586]]);

// De gecementeerde sokkel volgt de muurvoet en wijkt aan de bovenkant terug.
const plinthOutside = [[-14.90,-8.10],[-13.11,-8.41],[-11.75,-8.83],[2.67,-8.85],
  [4.39,-8.82],[4.62,-7.98],[4.64,3.95],[2.63,4.18],[2.63,3.86],[-12.97,4.03],
  [-12.99,2.98],[-14.83,2.99]];
const plinth = roofed(plinthOutside, [[0,0,4.96]]);

const shaftBase = [[-16.16,-4.79],[-12.73,-4.94],[-12.68,-0.38],[-16.16,-0.31]];
const shaftTop = [[-16.59,-4.43],[-12.92,-4.48],[-12.82,-0.42],[-16.57,-0.36]];
const insetShaft = [[-16.46,-4.32],[-13.03,-4.38],[-12.95,-0.51],[-16.44,-0.48]];
const towerRim = [[-16.89,-4.60],[-12.81,-4.59],[-12.71,-0.27],[-16.80,-0.23]];
const octagon = circle([-14.87,-2.43],1.61,8,Math.PI / 8);
const apex = [-15.10,-2.48,z(22.91)];
const mainShaft = hull([...ring3(shaftBase,base),...ring3(shaftTop,z(17.10))]);
const tower = union([
  mainShaft,
  hull([...ring3(insetShaft,z(16.58)),...ring3(towerRim,z(17.27))]),
  hull([...ring3(towerRim,z(17.27)),...ring3(octagon,z(18.64))]),
  hull([...ring3(octagon,z(18.64)),apex]),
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
  [[[-11.71,3.89],[-7.81,3.91],[-4.04,3.85],[-0.41,3.77]],[0,1],1.08,8.35,0.39],
  [[[-11.70,-8.71],[-7.91,-8.72],[-4.33,-8.72],[-0.60,-8.73],[3.22,-8.73]],[0,-1],1.04,8.29,0.40],
  [[[4.50,-7.39],[4.51,-4.14],[4.52,-0.93],[4.51,2.39]],[1,0],1.00,9.42,0.44],
]) {
  for (const point of locations) piers.push(buttress(point,normal,width,head,reach));
}

const recesses = [
  opening([-16.24,-2.44],[-1,0],1.22,2.50,5.21,0.42,0.58),
  opening([-16.32,-2.43],[-1,0],1.12,6.20,8.63,0.60,0.49,true),
  opening([-14.71,1.52],[-1,0],1.22,2.51,5.32,0.49,0.47),
  opening([-2.47,-8.84],[0,-1],1.45,2.49,5.58,0.56,0.63),
  cutProfile([-2.46,-8.73],[0,-1],circle([0,6.75],0.63,20),0.38,() => true),
];
for (const x of [-10.05,-6.10,1.14]) {
  recesses.push(opening([x,-8.72],[0,-1],1.40,5.09,8.52,0.60,0.48));
}
for (const x of [-9.74,-5.88,-2.18,1.46]) {
  recesses.push(opening([x,3.83],[0,1],1.45,4.94,8.53,0.62,0.48));
}
for (const y of [-5.67,1.01]) {
  recesses.push(opening([4.51,y],[1,0],1.22,5.00,8.15,0.73,0.41,true));
}

const clocks = [];
for (const [point,[nx,ny],hasClock] of [
  [[-16.50,-2.43],[-1,0],true],[[-12.89,-2.46],[1,0],false],
  [[-14.65,-4.51],[0,-1],true],[[-14.71,-0.36],[0,1],true],
]) {
  for (const offset of [-0.73,0.73]) {
    const at = [point[0]-ny*offset,point[1]+nx*offset];
    recesses.push(opening(at,[nx,ny],0.98,12.91,15.92,0.62,0.61));
  }
  if (nx !== 1) recesses.push(opening(point,[nx,ny],2.20,9.31,12.43,0.52,0.25,true));
  if (hasClock) {
    clocks.push(hull([
      ...faceProfile(point,[nx,ny],circle([0,16.28],0.59,22),-0.18),
      ...faceProfile(point,[nx,ny],circle([0,16.28],0.30,22),0.07),
    ]));
  }
}

const solid = union([hall,plinth,tower,...piers,...clocks]).subtract(union(recesses));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid,base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk",solid]],
  catalog: {
    name: "Nederlands Hervormde Kerk (Kedichem)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-18,-7],[-18,-2],[-17,2],[-16,6],[-10,6],[-3,6],[3,6],
      [6,4],[7,0],[7,-6],[5,-11],[-1,-11],[-8,-11],[-14,-10]],
    replacesBuildings: ["NL.IMBAG.Pand.0545100000341088"],
    description: "Eenbeukige kerk op verhoogde sokkel met zadeldak en een middeleeuwse westtoren onder een smalle spits.",
    realWorld: { schipnokM:12.42, torenspitsM:20.48, ahnMaaiveldNAP:groundNap, lidarBekroningNAP:23.650 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0545100000341088",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/347960",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/23542",
      "https://www.openmonumentendag.nl/monument/hervormde-kerk-kedichem/",
      "https://commons.wikimedia.org/wiki/Category:Hervormde_kerk,_Kedichem",
    ],
  },
});
