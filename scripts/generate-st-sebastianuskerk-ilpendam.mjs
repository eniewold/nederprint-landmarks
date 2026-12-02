import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "st-sebastianuskerk-ilpendam";
const origin = [125399, 497177];
const angle = 47.50 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .155;
const base = -1;
const z = (nap) => nap - groundNap;

function loft(foot,low,top,high) {
  return hull([...ring3(foot,z(low)),...ring3(top,z(high))]);
}

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(35)));
}

function faceProfile([u,v],[nx,ny],profile,d) {
  return profile.map(([w,h]) => [u+d*nx-w*ny,v+d*ny+w*nx,z(h)]);
}

function niche(point,normal,width,sill,head,depth,rise=0) {
  const half=width/2;
  const profile=[[-half,sill],[half,sill]];
  if(rise) {
    for(let i=0;i<=12;i++) {
      const t=i*Math.PI/12;
      profile.push([half*Math.cos(t),head-rise+rise*Math.pow(Math.sin(t),.89)]);
    }
  } else {
    profile.push([half,head],[-half,head]);
  }
  return hull([
    ...faceProfile(point,normal,profile,-.14),
    ...faceProfile(point,normal,profile.map(([w,h])=>[w,h>sill?h-1.42*(depth+.14):h]),depth),
  ]);
}

function roundNiche(point,normal,radius,height,depth) {
  const profile=Array.from({length:24},(_,i) => {
    const a=2*Math.PI*i/24;
    return [radius*Math.cos(a),height+radius*Math.sin(a)];
  });
  return hull([
    ...faceProfile(point,normal,profile,-.14),
    ...faceProfile(point,normal,profile.map(([w,h])=>[.97*w,h-1.42*(depth+.14)]),depth),
  ]);
}

function outward([a, b]) {
  const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return [(b[1] - a[1]) / d, (a[0] - b[0]) / d];
}

const east = 11.69;
const churchProfile = [[.002, -.950, 12.73], [.002, .950, 12.896]];
const nave = roofed([[-10.19, -5.52], [1.01, -5.52], [east, -5.91],
  [east, 5.25], [-10.19, 5.07]], churchProfile);
const front = roofed([[11.49, -5.91], [11.77, -5.91], [11.77, 5.29], [11.49, 5.29]],
  [[.002, -.950, 12.96], [.002, .950, 13.10]]);
// Driezijdig gesloten koor met drie dakvlakken aan het kanaal.
const choirWall = [[-10.00, -3.32], [-14.14, -3.32], [-16.16, -1.50],
  [-16.18, 1.24], [-14.24, 3.10], [-10.00, 3.10]];
const choir = roofed(choirWall, [...churchProfile,
  [.534, -.667, 19.44], [.778, .417, 22.66], [1.05, .02, 26.82]]);
const sacristy = roofed(rect(-14.21, -7.50, -9.72, -3.08), [[-.020, -.011, 3.603]]);
const smallBay = [[12.89, 1.84], [13.66, 1.84], [14.41, 3.27],
  [13.66, 4.65], [12.93, 4.65]];
const chapel = union([
  prism(smallBay, base, z(3.35)),
  hull([...ring3(smallBay, z(3.22)), [12.52, 3.28, z(4.22)]]),
  roofed(rect(11.57, 1.49, 13.18, 4.96), [[.014, -.013, 3.73]]),
]);

function edgeBand(a, b, low, high, width) {
  const [nx, ny] = outward([a, b]);
  const strip = (reach) => [[a[0] - .23 * nx, a[1] - .23 * ny], [b[0] - .23 * nx, b[1] - .23 * ny],
    [b[0] + reach * nx, b[1] + reach * ny], [a[0] + reach * nx, a[1] + reach * ny]];
  return loft(strip(-.04), low, strip(width), high);
}
const eaves = [
  edgeBand([-9.91, -5.53], [1.05, -5.53], 7.24, 7.64, .16),
  edgeBand([1.54, -5.55], [11.56, -5.90], 7.14, 7.52, .16),
  edgeBand([11.60, 5.22], [-10.04, 5.07], 7.45, 7.86, .17),
];
function pier([u, v], [nx, ny], width, projection, top) {
  function section(reach, span) {
    return [[-.25, -span / 2], [reach, -span / 2], [reach, span / 2], [-.25, span / 2]]
      .map(([d, t]) => [u + nx * d - ny * t, v + ny * d + nx * t]);
  }
  return hull([...ring3(section(projection, width), base),
    ...ring3(section(projection - .08, width * .91), z(top - .84)),
    ...ring3(section(.07, width * .83), z(top))]);
}
const bays = [-9.88, -5.56, -1.14, 3.18, 7.43, 11.30];
const pierVolumes = [
  ...bays.flatMap(u => [pier([u, 5.07 + (u + 10) * .007], [0, 1], .75, .41, 7.44),
    pier([u, u < 1 ? -5.52 : -5.52 - (u - 1) * .037], [0, -1], .76, .35, 7.33)]),
  ...[[-16.12, -1.48, -.82, -.57], [-16.13, 1.20, -.85, .53],
    [-14.20, 3.07, -.46, .88], [-14.10, -3.26, -.46, -.88]].map(([u, v, nx, ny]) =>
    pier([u, v], [nx, ny], .72, .29, 9.16)),
];

// Half ingebouwde bakstenen geveltoren met een ingesnoerde achtzijdige spits.
const tx = 11.48, ty = .04;
const foot = rect(9.55, -1.77, 13.19, 1.86);
const upper = rect(9.62, -1.73, 13.15, 1.81);
const shaft = loft(foot, groundNap + base, upper, 13.22);
const plinth = loft(rect(9.45, -1.91, 13.31, 1.98), groundNap + base,
  rect(9.51, -1.81, 13.25, 1.92), 2.12);
const frontEdges = [-1.61, 1.68].map(v =>
  pier([13.15, v], [1, 0], .51, .25, 12.92));
const towerBelts = [3.96, 7.95, 12.47].map(h => loft(rect(9.62, -1.68, 13.12, 1.75), h - .34,
  rect(9.48, -1.79, 13.35, 1.88), h));
const bellFoot = rect(9.74, -1.64, 13.08, 1.75);
function oct(radius) { return circle([tx, ty], radius, 8, Math.PI / 8); }
const bellTransition = loft(bellFoot, 12.60, oct(1.95), 13.21);
const belfry = loft(oct(1.91), 13.13, oct(1.82), 17.04);
const towerCornice = loft(oct(1.78), 16.65, oct(2.07), 17.18);
const cap = loft(oct(2.015), 17.12, oct(1.66), 17.57);
const spire = hull([...ring3(oct(1.65), z(17.53)),
  ...ring3(oct(1.29), z(19.62)), [tx + .03, ty, z(28.08)]]);
const finial = hull([...ring3(circle([tx + .03, ty], .078, 8), z(27.30)),
  [tx + .03, ty, z(28.44)]]);
const spireLouvres = [0, 2, 4, 6].map(i => {
  const a = i * Math.PI / 4;
  const nx = Math.cos(a), ny = Math.sin(a);
  const x = tx + 1.22 * nx, y = ty + 1.22 * ny;
  const strip = (reach, width) => [[-.14, -width], [reach, -width], [reach, width], [-.14, width]]
    .map(([d,t]) => [x + nx * d - ny * t, y + ny * d + nx * t]);
  return { mass: loft(strip(.24, .39), 17.81, strip(.15, .34), 19.19),
    recess: niche([x + nx * .20, y + ny * .20], [-nx, -ny], .43, 18.16, 18.96, .22, .21) };
});

const northWindows = bays.slice(0, -1).map((u, i) => {
  u = (u + bays[i + 1]) / 2;
  return niche([u, 5.08 + (u + 10) * .007], [0, -1], 1.52, 2.88, 6.95, .41, .67);
});
const southWindows = bays.slice(0, -1).map((u, i) => {
  u = (u + bays[i + 1]) / 2;
  return niche([u, u < 1 ? -5.52 : -5.52 - (u - 1) * .037], [0, 1], 1.48, 2.85, 6.89, .41, .67);
});
const choirWindows = choirWall.slice(1, 4).map((a, i) => {
  const b = choirWall[i + 2], [nx, ny] = outward([b, a]);
  return niche([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
    [-nx, -ny], 1.48, 2.59, 8.15, .44, .64);
});
const chapelWindows = smallBay.slice(1, -1).map((a, i) => {
  const b = smallBay[i + 2], [nx, ny] = outward([a, b]);
  return niche([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2],
    [-nx, -ny], .61, 1.01, 2.85, .32, .35);
});
const towerWindows = [
  niche([13.18, .03], [-1, 0], 1.53, .42, 3.43, .56, .54),
  niche([13.37, .03], [-1, 0], 1.43, 4.13, 10.63, .67, .62),
  ...[-.58, .62].map(v => niche([13.14, v], [-1, 0], .34, 10.93, 11.81, .22)),
  ...[0, 2, 4, 6].map(i => {
    const a = i * Math.PI / 4, nx = Math.cos(a), ny = Math.sin(a);
    return niche([tx + 1.71 * nx, ty + 1.71 * ny], [-nx, -ny], .85, 13.67, 16.04, .50, .72);
  }),
  roundNiche([tx + 1.70, ty], [-1, 0], .43, 16.58, .22),
];
const dormers = [-3.23, 5.00].map(u => roofed(rect(u - .54, -3.93, u + .54, -2.22),
  [[1.03, .04, 11.80 - 1.03 * u], [-1.03, .04, 11.80 + 1.03 * u]]));

const church = union([nave, front, choir, sacristy, chapel, ...eaves, ...pierVolumes, shaft,
  plinth, ...frontEdges, ...towerBelts, bellTransition, belfry, towerCornice, cap, spire, finial,
  ...spireLouvres.map(louvre => louvre.mass), ...dormers])
  .subtract(union([...northWindows, ...southWindows, ...choirWindows, ...chapelWindows, ...towerWindows,
    ...spireLouvres.map(louvre => louvre.recess)])).simplify(.001);
const overhangs = downFaces(church, base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part => [part.volume(), part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume", church.volume(), "grenzen", church.boundingBox());
await writeLandmark({ slug, base, nodes: [["building:kerk", church]], catalog: {
  name: "St. Sebastianuskerk", origin, xAxis, groundOffsetMetres: 0,
  groundSamplePoints: [[14, -1], [14, 0], [15, 2], [15, 4], [12, 6], [9, 6], [3, 6], [-3, 6],
    [-12, 5], [-15, 5], [-17, 2], [-8, -7], [-2, -7], [13, -7]],
  replacesBuildings: ["NL.IMBAG.Pand.0852100000011565"],
  description: "Eenbeukige katholieke kerk met driezijdig koor, een kleine vooraanbouw en achtzijdige spits op de ingebouwde geveltoren.",
  realWorld: { heightMetres: 28.285, construction: "1870–1871", architect: "Theo Asseler" },
  sources: [
    "https://www.waterland.nl/file/monumentenlijst-waterland-2024#page=2",
    "https://groot-waterland.nl/wp-content/uploads/2024/05/16.05.2024-Kerkenvisie-Waterland09klein-002.pdf#page=72",
    "https://hsebastianus.nl/",
    "https://www.openmonumentendag.nl/monument/dorpsstraat-58/",
    "https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0090.php",
    "https://commons.wikimedia.org/wiki/Category:Sint-Sebastianuskerk,_Ilpendam",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0852100000011565",
  ],
}});
