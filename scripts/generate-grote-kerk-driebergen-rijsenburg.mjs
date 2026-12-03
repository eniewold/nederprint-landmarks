// Grote Kerk aan de Hoofdstraat. +X loopt van de straat naar het zalencomplex Nieuw Salem.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "grote-kerk-driebergen-rijsenburg";
const origin = [147816,451571];
const angle = 52.53805806759823 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 5.21;
const base = -0.57;
const z = nap => nap - groundNap;
const foot = (west, east, south, north) => rect(west,south,east,north);

function roofed(outline, planes) {
  return planes.reduce((solid, [a,b,c]) => {
    const length = Math.hypot(a,b,1);
    return solid.trimByPlane([a / length,b / length,-1 / length],-z(c) / length);
  }, prism(outline,base,44));
}

const hall = roofed(foot(-27.09,0.10,-3.86,8.44), [
  [0.002,1.083,18.103], [0.001,-1.087,23.472],
]);
const northShoulder = roofed(foot(-24.63,-3.95,8.34,11.59), [
  [0.001,-1.087,23.472], [-2.424,-0.023,2.096],
]);
const southShoulder = roofed(foot(-5.69,0.09,-6.76,-3.70), [
  [0.01,1.095,18.057], [-2.352,-0.049,2.057],
]);
const transept = roofed(foot(-17.23,-5.51,-6.76,11.59), [
  [1.052,-0.006,31.89], [-1.017,-0.003,9.706],
]);
const sidePorch = roofed(foot(-23.70,-17.16,-6.76,-3.73), [[-0.003,0.009,12.10]]);
const towerLink = roofed(foot(-23.92,-17.23,7.79,11.59), [[-0.010,-0.037,12.501]]);
const rearRoof = roofed(foot(-0.15,6.03,-3.14,9.05), [
  [-0.053,1.85,17.035], [-0.006,1.001,16.35], [-0.006,-1.004,21.393], [-0.025,-2.323,29.513],
]);

const salemLower = roofed([
  [-4.25,-6.76],[-0.31,-6.76],[-0.31,-8.39],[10.61,-8.40],[19.90,-14.55],
  [22.92,-15.41],[24.80,-15.25],[27.12,-14.27],[28.94,-12.54],[29.84,-10.87],
  [30.26,-9.03],[30.29,-5.60],[29.76,-5.60],[29.76,9.63],[23.45,8.36],
  [23.45,9.61],[17.15,8.34],[17.15,9.60],[10.54,8.49],[10.53,5.52],
  [6.02,5.53],[6.03,9.04],[2.09,9.05],[2.09,9.93],[0.13,9.93],
  [0.13,11.58],[-4.25,11.58],
], [[0.001,0.022,8.512]]);
const salemWalk = roofed([[-4.25,-6.76],[-0.31,-6.76],[-0.31,-8.39],[26.73,-8.40],
  [26.73,-2.82],[-4.25,-2.81]], [[0.008,0.003,9.289]]);
const salemNorth = roofed([[-4.37,8.69],[2.09,8.67],[2.09,9.93],[0.13,9.93],[0.13,11.58],[-4.37,11.60]],
  [[0.005,-0.014,9.433]]);
const salemHalls = [
  roofed([[6.02,-3.19],[17.54,-3.17],[17.15,9.57],[10.54,8.43],[10.53,5.53],[6.02,5.53]],
    [[0.141,-0.003,7.175]]),
  roofed([[17.03,-8.42],[23.74,-8.46],[23.45,9.61],[17.15,8.34],[17.03,8.33]],
    [[0.165,0,5.803]]),
  roofed([[23.55,-8.66],[30.29,-8.66],[30.29,-5.60],[29.76,-5.60],[29.76,9.63],[23.45,8.36]],
    [[0.173,-0.001,4.557]]),
  roofed(foot(5.47,7.25,-3.19,5.82), [[-0.62,0.032,12.811]]),
];

const towerCentre = [-22.42,10.22];
const shaftFoot = foot(-24.61,-20.20,8.54,12.47);
const shaftTop = foot(-24.48,-20.36,8.05,12.41);
const rim = foot(-24.63,-20.20,7.90,12.55);
const helm = [[32.67,1.77],[34.71,1.43],[36.61,1.00],[37.77,0.58]];
const apex = [-22.43,10.14,z(39.02)];
const tower = union([
  hull([...ring3(shaftFoot,base),...ring3(shaftTop,z(30.04))]),
  hull([...ring3(foot(-24.44,-20.40,8.10,12.37),z(29.72)),...ring3(rim,z(30.31))]),
  hull([...ring3(rim,z(30.31)),
    ...helm.flatMap(([nap,r]) => ring3(foot(towerCentre[0]-r,towerCentre[0]+r,towerCentre[1]-r,towerCentre[1]+r),z(nap))),
    apex]),
]);
const crossingCentre = [-10.91,2.44];
const crossingFoot = foot(-12.03,-9.79,1.32,3.56);
const crossing = union([
  prism(crossingFoot,z(18.65),z(22.40)),
  hull([...ring3(crossingFoot,z(22.40)),
    ...ring3(foot(-11.82,-10.01,1.53,3.35),z(23.41)),
    ...ring3(foot(-11.40,-10.42,1.96,2.92),z(24.70)),
    [...crossingCentre,z(25.47)]]),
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



const pierRows = [
  [-27.09,[-2.80,6.55],[-1,0],0.90,10.76,0.34],
  [-6.76,[-16.45,-6.24],[0,-1],0.91,12.39,0.38],
  [11.59,[-16.54,-6.46],[0,1],0.91,10.57,0.33],
];
const piers = pierRows.flatMap(([edge,positions,normal,width,head,reach]) =>
  positions.map(value => buttress(normal[0] ? [edge,value] : [value,edge],normal,width,head,reach)));

const recesses = [
  opening([-27.09,2.37],[-1,0],4.08,9.28,17.69,1.89,0.62,true),
  opening([-27.09,2.39],[-1,0],2.65,5.25,8.68,0.96,0.55,true),
  opening([-10.81,11.59],[0,1],4.19,8.31,17.81,1.89,0.64,true),
  opening([-10.77,-6.76],[0,-1],4.25,8.59,18.02,1.75,0.64,true),
  opening([-10.65,-6.76],[0,-1],1.68,5.29,8.00,0.44,0.47),
  opening([-10.92,11.59],[0,1],1.76,5.31,7.87,0.38,0.43),
  opening([-23.73,-6.76],[0,-1],1.78,5.31,8.75,0.55,0.40),
];
for (const x of [-21.95,-19.27]) {
  recesses.push(opening([x,-6.76],[0,-1],1.33,8.65,11.36,0.60,0.42,true));
  recesses.push(opening([x,-6.76],[0,-1],1.10,5.40,7.80,0.52,0.36));
}
for (const [point,normal] of [
  [[-24.50,10.24],[-1,0]],[[-20.32,10.24],[1,0]],
  [[-22.42,8.11],[0,-1]],[[-22.42,12.42],[0,1]],
]) {
  recesses.push(opening(point,normal,1.46,27.23,29.82,0.39,0.61));
  recesses.push(opening(point,normal,0.90,15.15,23.88,0.62,0.35,true));
  recesses.push(cutProfile(point,normal,circle([0,24.76],0.71,24),0.28,() => true));
}
for (const [point,normal] of [
  [[-12.03,2.44],[-1,0]],[[-9.79,2.44],[1,0]],
  [[-10.91,1.32],[0,-1]],[[-10.91,3.56],[0,1]],
]) {
  recesses.push(opening(point,normal,0.92,21.16,22.17,0.31,0.28,true));
}
for (const x of [3.14,7.04,10.92,14.74,18.58,22.24]) {
  recesses.push(opening([x,-8.41],[0,-1],1.65,6.06,8.01,0.38,0.35));
}

const solid = union([hall,northShoulder,southShoulder,transept,sidePorch,towerLink,rearRoof,
  salemLower,salemWalk,salemNorth,...salemHalls,tower,crossing,...piers]).subtract(union(recesses));
if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
  throw new Error(`Ongeldig kerkvolume: ${solid.status()}, ${solid.decompose().length} delen, genus ${solid.genus()}`);
}
const overhangs = downFaces(solid,base);
if (overhangs.length) throw new Error(`Overhang boven de voet: ${JSON.stringify(overhangs)}`);

await writeLandmark({
  slug, base, nodes: [["building:kerk",solid]],
  catalog: {
    name: "Grote Kerk (Driebergen-Rijsenburg)",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-29,-3],[-30,3],[-29,10],[-24,14],[-15,13.5],[-5,13.5],
      [2,12],[13,13],[25,12.5],[32,8],[33,-2],[32,-10],[28,-16],[21,-18],
      [17,-17],[7,-12],[0,-11],[-8,-10],[-16,-9],[-24,-9]],
    replacesBuildings: ["NL.IMBAG.Pand.1581100000000540"],
    description: "Bakstenen kruiskerk met paraboolvormige spits op de straattoren, vieringtoren en het lage zalencomplex Nieuw Salem.",
    realWorld: { schipnokM:15.57, hoofdtorenDakM:33.81, vieringtorenDakM:20.26, ahnMaaiveldNAP:groundNap,
      lidarHoofdtorenDakNAP:38.131, lidarBekroningNAP:41.554 },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1581100000000540",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://viewer.pointclouds.nl/",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://pg-driebergen.nl/grote-kerk-driebergen/",
      "https://www.openmonumentendag.nl/wp-content/uploads/2024/08/Programmaboekje-OMD-Driebergen-Rijsenburg-2024.pdf",
      "https://www.heuvelrugtopografie.nl/home/monumenten/hoofdstraat-115/",
      "https://commons.wikimedia.org/wiki/File:Driebergen,_de_Grote_Kerk_in_straatzicht_foto1_2012-05-27_16.54.jpg",
    ],
  },
});
