// Sint-Martinuskerk, Hoogland. +X loopt van het westportaal naar het koor.
import { Manifold, CrossSection, ccw, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "sint-martinuskerk-hoogland";
const origin = [154775,466892];
const angle = -8.88370587999071 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.69;
const base = -0.55;
const z = nap => nap - groundNap;
const foot = (west,east,south,north) => rect(west,south,east,north);

function roofed(outline, planes) {
  return planes.reduce((solid, [a,b,c]) => {
    const length = Math.hypot(a,b,1);
    return solid.trimByPlane([a / length,b / length,-1 / length],-z(c) / length);
  }, prism(outline,base,62));
}

const mainRoof = [[-0.044,-1.36,36.838],[0.044,1.379,16.358]];
const nave = roofed([[-16.65,-1.35],[25.72,-2.05],[25.74,15.10],[-16.65,15.87]],mainRoof);
const choir = roofed([[25.15,-1.99],[30.45,0.07],[31.60,3.71],[31.26,7.95],
  [30.71,9.07],[29.39,11.38],[28.64,11.82],[25.15,13.07]], [
  ...mainRoof, [-1.033,-0.944,59.002], [-0.939,1.033,43.412], [-1.377,0.029,61.297],
]);
const southAisle = roofed([[-17.13,-3.15],[16.65,-4.11],[20.33,-5.20],[21.61,-4.31],
  [21.72,1.30],[-17.22,1.62]], [[0.024,0.747,16.35]]);
const northAisle = roofed([[-17.17,14.14],[21.47,13.96],[21.08,19.11],[-14.91,18.97],[-17.23,17.74]],
  [[-0.021,-0.663,26.115]]);
const northChapel = roofed([[20.73,14.93],[24.35,14.65],[25.64,14.08],[26.36,18.90],
  [22.25,19.01],[21.07,19.06]], [[-0.745,0.152,30.38],[-0.93,0.093,30.004],[0,0,15.97]]);
const westSouth = roofed([[-22.41,3.11],[-21.41,2.09],[-20.05,2.09],[-20.04,0.34],
  [-17.04,-3.51],[-15.72,-3.04],[-15.62,5.60],[-22.39,5.09]], [
  [1.046,-0.035,30.868],[0.108,0.954,13.028],[-1.417,1.112,-8.639],[1.58,1.073,51.619],[0,0,15.34],
]);
const westNorth = roofed([[-22.17,12.85],[-21.30,11.83],[-15.46,12.10],[-15.38,17.35],
  [-17.27,17.75],[-20.11,18.20],[-22.14,16.18]], [
  [-0.079,-1.471,35.233],[0.946,0.127,29.329],[0.842,-0.624,38.644],
]);

const choirChapel = roofed([[21.48,-4.22],[25.18,-4.46],[25.03,-8.57],[24.57,-8.92],
  [25.32,-9.20],[31.21,-8.82],[33.65,-3.78],[33.83,3.65],[30.73,3.74],[29.18,1.25],[25.14,1.00],[21.49,0.42]], [
  [-0.024,-0.938,8.417],[0.028,0.907,16.938],[1.067,-0.035,-17.508],[-1.081,0.025,46.688],
  [0,0,12.85],
]);
const eastPorch = roofed([[30.50,-1.79],[33.68,-1.95],[33.83,3.65],[31.78,3.71],[31.30,5.04],[29.63,3.45]], [
  [0.971,-0.044,-22.649],[-1.092,0.053,43.413],[-0.478,-0.774,24.725],
]);
const passage = roofed([[25.21,-11.83],[31.28,-11.79],[34.19,-8.14],[33.65,-3.78],
  [29.18,-5.43],[27.26,-8.30],[25.31,-8.57]], [[0.001,0.904,19.348],[-0.96,0.125,41.824],[0,0,10.76]]);

const house = roofed([[21.14,-25.66],[28.09,-26.29],[34.24,-26.37],[35.74,-24.19],
  [35.74,-14.55],[34.20,-10.51],[25.22,-11.81],[21.95,-11.70]], [
  [0.04,1.663,52.991],[-0.059,-1.71,-20.817],[-1.703,0.045,59.753],[1.694,-0.06,-27.061],
]);
const houseCross = roofed([[21.39,-26.38],[28.03,-25.62],[28.31,-13.82],
  [25.22,-11.83],[21.95,-11.70]], [
  [-1.703,0.045,59.753],[1.694,-0.06,-27.061],[0,0,16.44],
]);
// De trapgevel aan de tuinzijde volgt het opgaande gemetselde front van de pastorie.
const steps = [[-3.49,10.48],[-2.84,10.48],[-2.84,11.67],[-2.13,11.67],
  [-2.13,12.76],[-1.42,12.76],[-1.42,13.87],[-0.74,13.87],[-0.74,15.10],
  [0.74,15.10],[0.74,13.87],[1.42,13.87],[1.42,12.76],[2.13,12.76],
  [2.13,11.67],[2.84,11.67],[2.84,10.48],[3.49,10.48]];
const gableSection = [[-3.49,base],...steps.map(([y,h]) => [y,z(h)]),[3.49,base]];
const westHouseGable = Manifold.extrude(new CrossSection([ccw(gableSection)]),1.53)
  .rotate([90,0,0]).rotate([0,0,90]).translate([21.31,-22.77,0]);
const houseJunction = prism(foot(25.03,28.28,-13.58,-11.62),base,z(10.03));
const houseLink = roofed(foot(27.58,35.74,-24.25,-10.19), [[0.006,-0.017,9.882]]);
const rearHouse = roofed(foot(34.84,40.20,-24.05,-14.37), [
  [-1.687,0.038,77.451],[1.693,-0.05,-50.896],
]);
const houseWings = [
  roofed([[21.36,-30.00],[27.94,-30.13],[28.12,-25.59],[21.52,-25.60]], [[-0.005,-0.01,7.375]]),
  roofed([[34.20,-28.40],[39.87,-28.47],[39.96,-23.66],[34.23,-23.38]], [[0.003,0.193,11.988]]),
  roofed([[34.18,-14.97],[41.96,-14.97],[41.96,-8.39],[34.19,-8.14]], [[-0.051,0,8.451]]),
];

const shaftFoot = [[-24.18,4.25],[-15.44,4.10],[-15.32,12.40],[-23.89,12.23]];
const shaftTop = [[-23.92,4.15],[-15.67,4.04],[-15.53,12.34],[-23.86,12.28]];
const rim = [[-24.27,3.76],[-15.37,3.71],[-15.21,12.72],[-24.23,12.64]];
const insetShaft = [[-23.87,4.24],[-15.75,4.16],[-15.66,12.24],[-23.74,12.20]];
const apex = [-19.78,8.25,z(56.82)];
const octagon = circle([-19.80,8.27],3.24,8,Math.PI / 8);
const tower = union([
  hull([...ring3(shaftFoot,base),...ring3(shaftTop,z(37.19))]),
  hull([...ring3(insetShaft,z(36.76)),...ring3(rim,z(37.56))]),
  hull([...ring3(rim,z(37.56)),...ring3(octagon,z(39.16))]),
  hull([...ring3(octagon,z(39.16)),apex]),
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
for (const [positions,side,yAt] of [
  [[-15.35,-8.45,-1.08,5.90,13.17,19.06],-1,x => -3.58-0.031*x],
  [[-14.62,-7.76,-2.27,6.65,13.87,20.86],1,x => 18.70+0.013*x],
]) {
  for (const x of positions) piers.push(buttress([x,yAt(x)],[0,side],0.94,12.72,0.94));
}
for (const [point,normal] of [
  [[-24.10,4.36],[-0.73,-0.683]],[[-23.92,12.24],[-0.72,0.694]],
  [[31.48,3.79],[0.96,-0.28]],[[30.83,8.96],[0.88,0.475]],[[28.95,11.55],[0.55,0.835]],
]) {
  piers.push(buttress(point,normal,0.98,12.15,0.77));
}

const openings = [
  opening([-24.15,8.25],[-1,0],2.96,2.79,8.85,1.30,0.74,true),
  opening([-23.97,8.25],[-1,0],0.91,15.12,17.81,0.61,0.41,true),
  opening([-20.06,0.35],[-0.71,-0.704],1.27,2.80,5.90,0.57,0.43,true),
  opening([30.81,8.55],[0.92,0.39],1.58,8.45,15.63,1.40,0.50,true),
  opening([28.97,11.55],[0.55,0.835],1.65,8.51,15.32,1.31,0.51,true),
  opening([24.62,18.95],[0,1],1.35,4.95,10.83,0.99,0.48,true),
  opening([27.05,-29.99],[0,-1],1.60,2.81,5.15,0.31,0.48),
];

for (const [positions,side,yAt] of [
  [[-12.14,-4.66,2.54,9.53,16.30],-1,x => -3.55-0.029*x],
  [[-11.46,-5.16,2.94,9.90,17.01],1,x => 19.05+0.004*x],
]) {
  for (const x of positions) openings.push(opening([x,yAt(x)],[0,side],2.23,5.86,12.65,1.31,0.57,true));
}
for (const [point,[nx,ny]] of [
  [[-23.94,8.26],[-1,0]],[[-15.58,8.23],[1,0]],
  [[-19.80,4.10],[0,-1]],[[-19.79,12.34],[0,1]],
]) {
  for (const offset of [-1.38,1.38]) {
    const p = [point[0]-offset*ny,point[1]+offset*nx];
    openings.push(opening(p,[nx,ny],1.45,29.53,35.00,1.06,0.72,true));
  }
  openings.push(cutProfile(point,[nx,ny],circle([0,35.77],0.85,22),0.32,() => true));
}
for (const [point,normal] of [
  [[22.00,-14.06],[-1,0]],[[21.54,-20.00],[-1,0]],[[21.24,-23.65],[-1,0]],
  [[23.45,-11.78],[0,1]],[[29.10,-26.33],[0,-1]],
]) {
  openings.push(opening(point,normal,1.47,4.86,7.91,0.53,0.43));
  openings.push(opening(point,normal,1.51,8.85,10.95,0.48,0.39));
}

const solid = union([nave,choir,southAisle,northAisle,northChapel,westSouth,westNorth,choirChapel,
  eastPorch,passage,house,houseCross,westHouseGable,houseJunction,houseLink,rearHouse,...houseWings,tower,...piers])
  .subtract(union(openings));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid,base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk",solid]],
  catalog: {
    name: "Sint-Martinuskerk (Hoogland)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-27,3],[-27,8],[-26,14],[-22,20],[-13,21],[-6,21],
      [4,21],[14,21],[25,21],[31,14],[34,8],[37,2],[43,-6],[44,-14],[43,-24],
      [33,-31],[23,-32],[16,-26],[17,-18],[15,-11],[8,-7],[0,-7],[-10,-7],[-17,-7]],
    replacesBuildings: ["NL.IMBAG.Pand.0307100000316115"],
    description: "Driebeukige Sint-Martinuskerk met hoge westtoren, polygonale koorsluiting en aangebouwde pastorie.",
    realWorld: { schipnokM:23.98, torenspitsM:54.13, maaiveldNAP:groundNap, lidarBekroningNAP:59.564 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0307100000316115",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://historisch-amersfoort.nl/wp-content/uploads/2023/02/Flehite-Jaarboek-2018-134-149-jaaroverzicht-Monumentenzorg-2017.pdf",
      "https://commons.wikimedia.org/wiki/Category:Martinuskerk_Hoogland",
      "https://www.dorpsbelangenhoogland.nl/2023/05/kerken-in-hoogland-bron-van-activiteiten-ook-in-juni/",
    ],
  },
});
