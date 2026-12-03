// Noorderkerk aan de Kerkstraat. +X loopt van de westtoren naar het zalencomplex.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "noorderkerk-bunschoten-spakenburg";
const origin = [154389,473742];
const angle = -12.22 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.04;
const base = -0.55;
const z = nap => nap - groundNap;
const foot = (west, east, south, north) => rect(west,south,east,north);

function roofed(outline, planes) {
  return planes.reduce((solid, [a,b,c]) => {
    const length = Math.hypot(a,b,1);
    return solid.trimByPlane([a / length,b / length,-1 / length],-z(c) / length);
  }, prism(outline,base,40));
}

const hall = roofed([[-36.66,-16.73],[-5.69,-17.07],[-5.66,-0.52],[-36.60,0.10]], [
  [-0.015,-0.653,8.735], [0.006,0.656,20.385],
]);
const southWing = roofed([[-29.37,-25.64],[-10.72,-25.98],[-10.50,-9.20],[-29.52,-9.11]], [
  [-0.597,-0.013,2.467], [0.583,-0.028,25.984],
]);
const flatWing = prism([
  [-5.85,-0.55],[-5.69,-18.08],[-10.54,-18.05],[-10.65,-21.60],[-8.51,-21.63],
  [-6.25,-19.42],[-6.26,-18.89],[-3.41,-18.83],[-3.39,-19.93],[-1.80,-19.90],
  [-1.64,-27.78],[6.99,-27.85],[7.02,-30.85],[5.91,-30.85],[5.96,-36.41],
  [14.50,-36.34],[14.49,-35.23],[16.49,-35.22],[16.52,-39.42],[24.93,-39.47],
  [24.95,-36.29],[27.96,-36.31],[28.05,-30.37],[30.63,-30.40],[30.65,-29.25],
  [32.15,-29.27],[32.15,-30.40],[40.20,-30.43],[40.21,-24.90],[37.26,-24.90],
  [37.26,-23.01],[40.21,-23.01],[40.21,-17.48],[37.28,-17.48],[37.28,-15.58],
  [40.21,-15.58],[40.21,-10.05],[37.26,-10.05],[37.26,-8.17],[40.21,-8.17],
  [40.21,-2.63],[32.46,-2.58],[32.45,-1.58],[17.86,0.28],[17.69,-6.85],
  [10.17,-8.83],[10.18,-12.54],[5.88,-12.52],[5.87,-10.52],[2.91,-10.52],
  [2.95,-12.51],[1.25,-12.50],[1.19,-1.81],[-5.78,-1.75],
],base,z(4.10));

const roomRoofs = [];
for (const [west,east,south,north,ridge,height,slope] of [
  [32.04,40.21,-8.17,-2.63,-5.43,6.32,0.823],
  [32.04,40.21,-15.58,-10.05,-12.86,6.32,0.826],
  [32.04,40.21,-23.01,-17.48,-20.25,6.33,0.829],
  [32.04,40.20,-30.43,-24.90,-27.69,6.33,0.831],
  [16.52,24.93,-39.46,-33.83,-36.62,6.33,0.803],
  [5.94,14.46,-36.40,-30.86,-33.73,6.33,0.800],
  [16.54,30.20,-30.39,-24.98,-27.69,6.32,0.822],
  [-1.64,14.28,-27.76,-19.96,-23.63,7.42,0.823],
  [-5.94,1.19,-6.55,-1.80,-4.12,6.36,0.791],
  [-5.80,1.22,-11.27,-6.50,-8.85,6.36,0.786],
  [-5.65,1.25,-16.41,-11.24,-13.57,6.38,0.799],
]) {
  const withinBAG = flatWing.translate([0,0,z(19)-base]);
  const roof = roofed(foot(west,east,south,north), [
    [0,slope,height-slope*ridge], [0,-slope,height+slope*ridge],
  ]);
  roomRoofs.push(roof.intersect(withinBAG.hull().translate([0,0,base-z(19)]).extrude
    ? roof : roof));
}

// De platte tussenstrook en de twee grotere, afgeschuinde daken van het zalencomplex.
const roomPlateau = prism(foot(-10.51,-5.77,-21.17,-17.40),base,z(7.68));
const westAtrium = roofed([[9.97,-16.45],[12.35,-18.08],[18.80,-19.49],[21.52,-17.86],
  [21.48,-8.00],[17.69,-6.85],[10.17,-8.83]], [
  [0.534,0.001,-0.718], [0.359,1.304,22.44], [0.337,-1.304,-10.513], [0,0,8.48],
]);
const eastAtrium = roofed([[21.10,-18.48],[27.26,-18.28],[30.42,-16.68],[30.84,-8.85],
  [24.17,-6.22],[21.20,-7.22]], [
  [-0.568,0.004,21.605], [-0.34,1.292,36.142], [-0.337,-1.278,3.108], [0,0,7.98],
]);
const atriumLink = roofed(foot(17.70,24.45,-17.92,-7.17), [[0.001,0.002,5.543]]);
const lanternRoof = roofed([[19.32,-15.83],[24.03,-15.53],[24.02,-9.77],[19.42,-9.84]],
  [[0.01,-0.002,7.757]]);

const shaft = foot(-37.32,-33.47,-10.19,-6.37);
const towerLedge = foot(-37.77,-33.05,-10.63,-5.93);
const towerCentre = [-35.38,-8.28];
const spireFoot = circle(towerCentre,1.85,8,Math.PI / 8);
const apex = [-35.39,-8.23,z(29.23)];
const tower = union([
  prism(shaft,base,z(20.64)),
  hull([...ring3(shaft,z(19.86)), ...ring3(towerLedge,z(21.05))]),
  hull([...ring3(towerLedge,z(21.05)), ...ring3(spireFoot,z(22.27))]),
  hull([...ring3(spireFoot,z(22.27)),apex]),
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
for (const x of [-33.49,-28.98,-24.44,-19.91,-15.38,-10.88,-6.38]) {
  piers.push(buttress([x,0.10+(x+36.60)*-0.020],[0,1],0.90,8.50,0.35));
}
for (const x of [-27.91,-24.34,-16.44,-11.54]) {
  piers.push(buttress([x,-25.82],[0,-1],0.91,8.92,0.40));
}
const portalLintel = hull([
  ...faceProfile([-37.32,-8.28],[-1,0],[[-1.25,4.87],[1.25,4.87],[1.25,5.24],[-1.25,5.24]],-0.10),
  ...faceProfile([-37.32,-8.28],[-1,0],[[-1.20,5.14],[1.20,5.14],[1.20,5.29],[-1.20,5.29]],0.16),
]);
const recesses = [
  opening([-37.32,-8.28],[-1,0],1.90,1.07,4.75,0.73,0.44),
  opening([-37.32,-8.28],[-1,0],1.48,7.60,11.86,1.04,0.41),
  opening([-36.66,-13.26],[-1,0],1.52,5.33,10.43,0.83,0.45),
  opening([-36.65,-3.16],[-1,0],1.57,5.27,10.46,0.85,0.45),
  opening([-20.24,-25.81],[0,-1],2.98,5.70,11.67,1.32,0.56),
  opening([-20.23,-25.81],[0,-1],0.90,12.84,14.01,0.31,0.34),
  opening([-20.23,-25.84],[0,-1],1.65,1.09,4.37,0.64,0.50),
];
for (const x of [-31.17,-26.73,-22.12,-17.67,-13.15,-8.55]) {
  const wall = 0.10+(x+36.60)*-0.020;
  recesses.push(opening([x,wall],[0,1],1.81,4.52,8.09,0.79,0.48));
}
for (const y of [-22.13,-18.80]) {
  recesses.push(opening([-29.41,y],[-1,0],1.88,4.83,8.65,0.82,0.52));
}
for (const [x, wall] of [[-25.73,-25.71],[-14.64,-25.91]]) {
  recesses.push(opening([x,wall],[0,-1],2.43,5.70,10.36,0.94,0.51));
  recesses.push(opening([x,wall],[0,-1],2.06,2.40,4.55,0.39,0.38));
}
for (const x of [-34.62,-31.75,-8.18]) {
  recesses.push(opening([x,-16.84],[0,-1],1.62,4.78,8.73,0.80,0.49));
}
for (const [point,normal] of [
  [[-37.32,-8.28],[-1,0]],[[-33.47,-8.28],[1,0]],
  [[-35.38,-10.19],[0,-1]],[[-35.38,-6.37],[0,1]],
]) {
  recesses.push(opening(point,normal,1.36,13.07,16.58,0.78,0.58));
  const dish = circle([0,18.48],0.79,24);
  recesses.push(cutProfile(point,normal,dish,0.27,() => true));
}
for (const y of [-5.43,-12.86,-20.25,-27.69]) {
  recesses.push(opening([40.21,y],[1,0],3.05,1.96,4.55,0.40,0.47));
}

const solid = union([hall,southWing,flatWing,roomPlateau,westAtrium,eastAtrium,atriumLink,lanternRoof,
  ...roomRoofs,tower,portalLintel,...piers]).subtract(union(recesses));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid,base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk",solid]],
  catalog: {
    name: "Noorderkerk (Bunschoten-Spakenburg)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-40,-7],[-40,-16],[-35,-21],[-31,-29],[-22,-29],[-15,-29],[-8,-29],
      [-3,-31],[3,-34],[4,-38],[11,-38],[17,-41],[25,-41],[32,-38],[37,-34],[43,-25],
      [43,-11],[43,-3],[31,2],[13,1],[9,-4],[2,1],[-12,2],[-25,3],[-37,2]],
    replacesBuildings: ["NL.IMBAG.Pand.0313100000208510"],
    description: "Zaalkerk met westtoren, later vergroot met een brede zuidvleugel en een zalencomplex met kleine zadeldaken.",
    realWorld: { hoofdnokM:13.66, zijvleugelnokM:13.86, torenspitsM:28.19, ahnMaaiveldNAP:groundNap, lidarBekroningNAP:30.507 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0313100000208510",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://www.monumentenbunschoten.nl/noorderkerk",
      "https://www.openmonumentendag.nl/wp-content/uploads/2019/01/brochureomdnoorderkerk.pdf",
      "https://www.spakenburg-noord.nl/",
      "https://www.rd.nl/artikel/1144331-kerk-spakenburg-weigert-concert-met-islamitische-gebedsoproep-past-niet-bij-de-christelijke-boodschap",
    ],
  },
});
