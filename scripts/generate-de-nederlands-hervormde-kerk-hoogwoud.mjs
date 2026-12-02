import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "de-nederlands-hervormde-kerk-hoogwoud";
const origin = [124411, 525636];
const angle = 7.24 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.86;
const base = -.5;
const z = (nap) => nap - groundNap;

function loft(foot,low,top,high) {
  return hull([...ring3(foot,z(low)),...ring3(top,z(high))]);
}

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(55)));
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

const north = 6.30, south = -6.23;
const nave = roofed(rect(-8.41, south, 11.41, north), [[0, 1.447, 18.86], [0, -1.404, 18.87]]);
const choirOutline = [[10.98, south], [11.46, south], [14.93, -4.72], [16.97, -1.69],
  [17.02, 1.55], [15.01, 4.65], [11.47, north], [10.98, north]];
const choirEaves = 10.08;
const choir = union([
  prism(choirOutline, base, z(choirEaves)),
  hull([...ring3(choirOutline, z(choirEaves - .11)), [11.39, .03, z(18.86)], [10.99, .03, z(18.86)]]),
]);
function edgeBand(a, b, low, high, width) {
  const [nx, ny] = outward([a, b]);
  const strip = (reach) => [[a[0] - .23 * nx, a[1] - .23 * ny], [b[0] - .23 * nx, b[1] - .23 * ny],
    [b[0] + reach * nx, b[1] + reach * ny], [a[0] + reach * nx, a[1] + reach * ny]];
  return loft(strip(-.04), low, strip(width), high);
}
const eaves = [
  edgeBand([-8.39, south], [11.35, south], 9.40, 9.76, .18),
  edgeBand([11.35, north], [-8.39, north], 9.57, 9.93, .18),
  ...choirOutline.slice(1, -2).map((a, i) => edgeBand(a, choirOutline[i + 2], 9.68, 10.07, .16)),
];
function buttress([u, v], [nx, ny], width, projection, top) {
  function section(reach, span) {
    return [[-.25, -span / 2], [reach, -span / 2], [reach, span / 2], [-.25, span / 2]]
      .map(([d, t]) => [u + nx * d - ny * t, v + ny * d + nx * t]);
  }
  return hull([...ring3(section(projection, width), base),
    ...ring3(section(projection - .14, width * .91), z(top - 1.24)),
    ...ring3(section(.07, width * .85), z(top))]);
}
const bayEnds = [-8.16, -5.14, -1.94, 1.31, 4.62, 7.94, 11.33];
const supports = [
  ...bayEnds.flatMap(u => [buttress([u, south], [0, -1], .89, .91, 9.46),
    buttress([u, north], [0, 1], .91, .86, 9.58)]),
  ...[[14.87, -4.68, .68, -.733], [16.90, -1.69, .945, -.327],
    [16.95, 1.54, .945, .327], [14.95, 4.62, .68, .733]].map(([u, v, nx, ny]) =>
    buttress([u, v], [nx, ny], .90, .64, 9.70)),
];
const apseDormer = roofed(rect(12.33, -.44, 13.42, .62), [
  [-.53, 0, 23.45], [0, 1.05, 17.28], [0, -1.05, 17.45],
]);

// Bakstenen toren met blindnissen, de balustrade uit 1886 en de naaldspits.
const tx = -11.71, ty = .19;
const towerFoot = rect(-15.06, -3.46, -8.30, 3.94);
const towerTop = rect(-15.04, -3.41, -8.30, 3.86);
const tower = loft(towerFoot, groundNap + base, towerTop, 28.83);
const towerBase = loft(rect(-15.24, -3.55, -8.20, 4.05), groundNap + base,
  rect(-15.04, -3.38, -8.30, 3.89), 3.66);
function towerBelt(height, width) {
  return loft(rect(-14.99, -3.34, -8.33, 3.79), height - .35,
    rect(-15.04 - width, -3.41 - width, -8.30 + width, 3.86 + width), height);
}
const belts = [8.50, 17.75, 26.95, 28.60].map(h => towerBelt(h, h > 25 ? .22 : .13));
const ledge = loft(rect(-14.97, -3.35, -8.38, 3.82), 27.03,
  rect(-15.22, -3.63, -8.12, 4.05), 27.73);
const parapet = loft(rect(-15.14, -3.55, -8.21, 3.99), 27.69,
  rect(-15.13, -3.54, -8.22, 3.98), 29.49);
const coping = loft(rect(-15.10, -3.51, -8.24, 3.95), 29.22,
  rect(-15.23, -3.65, -8.11, 4.07), 29.58);
const cornerPiers = [-14.91, -8.37].flatMap(u => [-3.34, 3.78].map(v => {
  const a = u + (u < tx ? .25 : -.23);
  const b = v + (v < ty ? .24 : -.25);
  const shaft = loft(rect(a - .19, b - .19, a + .19, b + .19), 25.52,
    rect(u - .40, v - .40, u + .40, v + .40), 30.21);
  return shaft.add(hull([...ring3(rect(u - .31, v - .31, u + .31, v + .31), z(30.16)), [u, v, z(30.80)]]));
}));
const spireFoot = circle([tx, ty], 2.78, 8, Math.PI / 8);
const spire = hull([...ring3(spireFoot, z(29.33)), [tx, ty, z(48.03)]]);
const finial = hull([...ring3(circle([tx, ty], .14, 8), z(46.80)), [tx, ty, z(48.29)]]);

const longNiches = bayEnds.slice(0, -1).flatMap((a, i) => {
  const u = (a + bayEnds[i + 1]) / 2;
  return [niche([u, south], [0, 1], 1.82, 5.08, 9.11, .43, .91),
    niche([u, north], [0, -1], 1.83, 5.07, 9.19, .43, .94)];
});
const choirNiches = choirOutline.slice(1, -2).map((a, i) => {
  const b = choirOutline[i + 2], [nx, ny] = outward([a, b]);
  const u = (a[0] + b[0]) / 2, v = (a[1] + b[1]) / 2;
  return niche([u, v], [-nx, -ny], 1.87, 5.19, 9.47, .44, .99);
});
const portals = [
  niche([17.0, -.02], [-1, 0], 1.56, 1.99, 4.47, .53, .59),
  niche([-15.06, .20], [1, 0], 1.66, 1.91, 5.16, .64, .89),
  niche([-15.05, .20], [1, 0], 1.28, 4.64, 7.84, .43, .71),
  niche([-7.14, north], [0, -1], 1.12, 1.91, 4.25, .48, .47),
];
const towerFaces = [[[-15.04, ty], [1, 0]], [[-8.30, ty], [-1, 0]],
  [[tx, -3.42], [0, 1]], [[tx, 3.88], [0, -1]]];
function shift(p, [nx, ny], offset, inward = 0) {
  return [p[0] - offset * ny + inward * nx, p[1] + offset * nx + inward * ny];
}
const towerWindows = towerFaces.flatMap(([p, n], i) => [
  ...(i === 1 ? [] : [-1.96, 0, 1.96].map(v =>
    niche(shift(p, n, v), n, .91, 8.67, 16.83, .39, .87))),
  ...[-1.88, 0, 1.88].map(v => niche(shift(p, n, v), n, 1.04, 17.93,
    v === 0 ? 25.71 : 24.79, v === 0 ? .56 : .37, v === 0 ? 1.03 : .91)),
  ...[-2.65, -1.98, -1.31, -.66, 0, .66, 1.31, 1.98, 2.65].map(v =>
    niche(shift(p, n, v, -.09), n, .43, 28.70, 29.33, .28, .30)),
]);
const clockNiches = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([nx, ny]) =>
  roundNiche([tx - nx * 2.36, ty - ny * 2.36], [nx, ny], .75, 30.83, .32));

const church = union([nave, choir, ...eaves, ...supports, apseDormer, tower, towerBase,
  ...belts, ledge, parapet, coping, ...cornerPiers, spire, finial])
  .subtract(union([...longNiches, ...choirNiches, ...portals, ...towerWindows, ...clockNiches])).simplify(.001);
const overhangs = downFaces(church, base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part => [part.volume(), part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume", church.volume(), "grenzen", church.boundingBox());
await writeLandmark({ slug, base, nodes: [["building:kerk", church]], catalog: {
  name: "De Nederlands Hervormde Kerk", origin, xAxis, groundOffsetMetres: 0,
  groundSamplePoints: [[-17, 0], [-17, 5], [-10, 7], [0, 7], [4, 7], [14, 6], [16, -6], [4, -8],
    [-1, -8], [-6, -8]],
  replacesBuildings: ["NL.IMBAG.Pand.0432100000005456"],
  description: "Kerk op de Terp met een eenbeukig schip, vijfzijdige koorsluiting en hoge torenspits boven een balustrade.",
  realWorld: { heightMetres: 46.43, construction: "na 1472; circa 1680; 1886" },
  sources: [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/31794",
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/31795",
    "https://cuatro.sim-cdn.nl/opmeer/uploads/kerkenvisie_2025.pdf?cb=B7rJJgyO#page=59",
    "https://www.pkn-middenwestfriesland.nl/hoogwoud",
    "https://midden-westfriesland.protestantsekerk.net/default.aspx?lIntNavId=13836",
    "https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Hoogwoud",
    "https://opmeergewoonanders.nl/locatie/hervormde-kerk-hoogwoud/",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0432100000005456",
  ],
}});
