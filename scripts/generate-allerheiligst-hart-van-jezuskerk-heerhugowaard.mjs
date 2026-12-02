import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "allerheiligst-hart-van-jezuskerk-heerhugowaard";
const origin = [118761, 524491];
const angle = -3.18 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -1.51;
const base = -.5;
const z = (nap) => nap - groundNap;

function loft(foot,low,top,high) {
  return hull([...ring3(foot,z(low)),...ring3(top,z(high))]);
}

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(44)));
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

function rectangleSlope(outline, height, planes) {
  return roofed(outline, [[0, 0, height], ...planes]);
}

function round(u, v, radius, sides = 28) {
  return Array.from({ length: sides }, (_, i) => {
    const a = i * 2 * Math.PI / sides;
    return [u + radius * Math.cos(a), v + radius * Math.sin(a)];
  });
}

function halfRound(u, v, length, radius, end) {
  const part = Array.from({ length: 17 }, (_, i) => {
    const a = -Math.PI / 2 + i * Math.PI / 16;
    return [u + end * length * Math.cos(a), v + radius * Math.sin(a)];
  });
  return [[u - end * .62, v - radius], ...part, [u - end * .62, v + radius]];
}

// Lichtbeuk en twee lagere zijbeuken. De voorgevel staat aan het oostelijke uiteinde.
const mainRoof = [[0, .933, 17.99], [0, -.933, 10.403]];
const nave = roofed(rect(-8.23, -10.10, 30.98, 2.24), mainRoof);
const front = roofed(rect(30.58, -9.91, 31.03, 2.39),
  [[0, .933, 18.11], [0, -.933, 10.511]]);
const southAisle = roofed(rect(-3.31, -12.68, 28.0, -9.57), [[0, .525, 10.79]]);
const northAisle = roofed(rect(-4.84, 1.83, 30.98, 3.39), [[0, -.506, 6.35]]);
function cornice(x1, x2, y, side, height) {
  const section = (reach) => rect(x1, Math.min(y - side * .20, y + side * reach),
    x2, Math.max(y - side * .20, y + side * reach));
  return loft(section(-.05), height - .36, section(.21), height);
}
const eaves = [
  cornice(-8.21, 30.94, -10.10, -1, 8.56),
  cornice(-8.20, 30.99, 2.24, 1, 8.28),
  cornice(-3.17, 27.3, -12.68, -1, 4.12),
  cornice(-4.83, 30.94, 3.39, 1, 4.55),
];

const choirWall = halfRound(-8.15, -4.31, 6.08, 3.88, -1);
const choir = union([
  prism(choirWall, base, z(8.42)),
  hull([...ring3(choirWall, z(8.35)), ...ring3(rect(-9.68, -4.43, -7.88, -4.19), z(12.26))]),
]);
const baptisteryWall = halfRound(30.96, 1.55, 1.63, 1.62, 1);
const baptistery = hull([...ring3(baptisteryWall, base),
  ...ring3(baptisteryWall, z(3.43)), [30.74, 1.55, z(5.52)]]);

// Sacristie, entree naast de toren, portaalverbinding en pastorie binnen dezelfde BAG-contour.
const sacristy = roofed(rect(-13.08, -.42, -7.23, 6.20),
  [[.91, -.009, 14.346], [-.936, -.001, -3.736], [.020, -.785, 8.882]]);
const rearRoom = roofed(rect(-15.49, -.41, -12.98, 3.55),
  [[.44, 0, 9.02], [0, -.74, 5.84]]);
const eastPorch = roofed(rect(22.89, -14.33, 27.34, -12.45), [[0, .655, 11.282]]);
const westLink = roofed(rect(-7.83, .25, -4.70, 2.43), [[0, 0, 1.65]]);
const eastLink = union([
  roofed(rect(21.28, 3.28, 28.40, 6.83), [[0, 0, 1.50]]),
  roofed(rect(25.34, 3.27, 30.26, 7.01), [[.014, -.004, 3.692]]),
]);
const rectory = rectangleSlope(rect(21.20, 6.55, 32.65, 17.83), 8.76,
  [[.959, -.007, -13.916], [-.965, -.006, 38.022], [.010, .943, .065], [-.001, -.941, 23.641]]);

const bays = [-2.91, 1.42, 5.69, 10.05, 14.29, 18.59, 22.88];
function pier(u, y, side, half, depth, foot, head) {
  const ys = (d) => [y - .29 * side, y + d * side].sort((a, b) => a - b);
  const section = (d, w) => rect(u - w, ys(d)[0], u + w, ys(d)[1]);
  return hull([...ring3(section(depth, half), z(foot)),
    ...ring3(section(depth, half), z(head - 1.05)),
    ...ring3(section(.07, half * .85), z(head))]);
}
const piers = bays.flatMap((u) => [
  pier(u, -12.68, -1, .30, .58, groundNap + base, 3.98),
  pier(u, 3.38, 1, .29, .45, groundNap + base, 4.48),
  pier(u, -10.10, -1, .34, .60, 5.08, 8.32),
  pier(u, 2.22, 1, .32, .39, 5.02, 8.13),
]);
piers.push(pier(-8.0, -10.10, -1, .28, .53, groundNap + base, 8.34));

// Vier dakkapellen aan elke kant van het schip. De voorkant staat tegen de hogere dakvlakken.
const dormers = [-1.40, 7.22, 15.72, 24.20].flatMap((u) => {
  const width = .64;
  return [
    roofed(rect(u - width, -7.49, u + width, -5.43),
      [[0, 0, 13.14], [1.035, .085, 13.70 - 1.035 * u], [-1.035, .085, 13.70 + 1.035 * u]]),
    roofed(rect(u - width, -2.57, u + width, -.47),
      [[0, 0, 13.14], [1.035, -.085, 13.04 - 1.035 * u], [-1.035, -.085, 13.04 + 1.035 * u]]),
  ];
});

// Vierkante toren, natuurstenen lijsten, ronde lantaarn met hoekpenanten en leien koepel.
const tx = 29.40, ty = -10.33;
const towerFoot = rect(27.15, -12.73, 31.72, -8.07);
const towerTop = rect(27.18, -12.66, 31.65, -8.15);
const tower = loft(towerFoot, groundNap + base, towerTop, 18.83);
const towerCornice = loft(rect(27.18, -12.65, 31.64, -8.16), 18.21,
  rect(26.99, -12.86, 31.90, -7.93), 18.72);
const lantern = prism(round(tx, ty, 2.04), z(18.14), z(24.67));
const lanternTrim = loft(round(tx, ty, 2.00), 23.34, round(tx, ty, 2.21), 23.78);
const domeEaves = loft(round(tx, ty, 2.03), 24.10, round(tx, ty, 2.31), 24.67);
const dome = hull([
  ...ring3(round(tx, ty, 2.28), z(24.63)),
  ...ring3(round(tx, ty, 2.26), z(25.28)),
  ...ring3(round(tx, ty, 2.04), z(26.28)),
  ...ring3(round(tx, ty, 1.59), z(27.25)),
  ...ring3(round(tx, ty, .98), z(28.02)),
  ...ring3(round(tx, ty, .31), z(28.56)),
  [tx, ty, z(28.75)],
]);
const finial = hull([...ring3(round(tx, ty, .37, 12), z(28.36)), [tx, ty, z(29.08)]]);
const cornerPiers = [-1, 1].flatMap((dx) => [-1, 1].map((dy) => {
  const u = tx + 1.78 * dx;
  const v = ty + 1.75 * dy;
  return loft(rect(u - .49, v - .49, u + .49, v + .49), 18.51,
    rect(u - .39, v - .39, u + .39, v + .39), 22.08);
}));

const mass = union([nave, front, southAisle, northAisle, choir, baptistery, sacristy,
  rearRoom, eastPorch, westLink, eastLink, rectory, ...eaves, ...piers, ...dormers,
  tower, towerCornice, lantern, lanternTrim, domeEaves, dome, finial, ...cornerPiers]);

function archedTriplet(point, normal, width, sill, head, depth, rightLeft = .92) {
  return [-rightLeft, 0, rightLeft].map((offset) => {
    const [nx, ny] = normal;
    return niche([point[0] - offset * ny, point[1] + offset * nx], normal,
      width, sill, head - (offset === 0 ? 0 : .76), depth, .40);
  });
}
const longWalls = [-.78, 3.50, 7.88, 12.17, 16.44, 20.76, 25.04].flatMap((u) => [
  ...archedTriplet([u, -10.10], [0, 1], .59, 5.23, 7.91, .30),
  ...archedTriplet([u, 2.24], [0, -1], .58, 5.20, 7.73, .29),
  ...(u > 22 ? [] : archedTriplet([u, -12.68], [0, 1], .56, .56, 3.06, .31)),
  ...(u > 21 ? [] : archedTriplet([u, 3.39], [0, -1], .57, .55, 3.17, .30)),
]);
const facade = [
  roundNiche([31.03, -3.87], [-1, 0], 1.79, 7.24, .45),
  roundNiche([-5.72, -10.10], [0, 1], .99, 6.86, .36),
  roundNiche([-5.72, 2.24], [0, -1], .99, 6.86, .36),
  niche([31.03, -3.94], [-1, 0], 4.15, -1.30, 4.15, .81, 1.92),
  ...[-.74, .74].map(d => niche([30.34, -3.94 + d], [-1, 0], 1.26, -1.45, 2.48, .37, .66)),
  ...[-3, -2, -1, 0, 1, 2, 3].map(i => niche([31.03, -4.03 + i * 1.0], [-1, 0],
    i === 0 ? .75 : .55, 9.65 - Math.abs(i) * .54, 13.13 - Math.abs(i) * .91, .29, .40)),
];
const apsidalWindows = [-.84, -.42, 0, .42, .84].map((a) => {
  const u = -Math.cos(a), v = Math.sin(a);
  return niche([-8.15 + 6.06 * u, -4.31 + 3.86 * v], [-u, -v], .78, 2.38, 7.85, .66, .72);
});
const barrelWindows = [-.83, 0, .83].map(a =>
  niche([30.96 + 1.62 * Math.cos(a), 1.55 + 1.61 * Math.sin(a)],
    [-Math.cos(a), -Math.sin(a)], .51, .17, 2.48, .29, .32));
const towerFaces = [[[31.67, ty], [-1, 0]], [[27.18, ty], [1, 0]],
  [[tx, -12.68], [0, 1]], [[tx, -8.14], [0, -1]]];
const clockPanels = towerFaces.flatMap(([p, n], i) => [
  ...(i === 0 || i === 2 ? [
    niche(p, n, 2.06, 14.56, 17.13, .32),
    roundNiche([p[0] + .23 * n[0], p[1] + .23 * n[1]], n, .83, 15.86, .49),
  ] : []),
  ...[-.59, .59].map((d) => niche([p[0] - n[1] * d, p[1] + n[0] * d], n,
    .82, 9.22, 14.14, .43, .46)),
]);
const bells = Array.from({ length: 12 }, (_, i) => {
  const a = i * 2 * Math.PI / 12;
  const u = Math.cos(a), v = Math.sin(a);
  return [
    niche([tx + 2.03 * u, ty + 2.03 * v], [-u, -v], .56, 19.33, 22.10, .53, .42),
    roundNiche([tx + 2.03 * u, ty + 2.03 * v], [-u, -v], .27, 22.88, .25),
  ];
}).flat();
const rectoryWindows = [
  ...[8.31, 11.07, 14.05, 16.54].flatMap((v) =>
    [0, 3.94].map(h => niche([32.65, v], [-1, 0], 1.30, h, h + 2.48, .30, .24))),
  ...[23.18, 26.92, 30.58].flatMap((u) =>
    [0, 3.91].map(h => niche([u, 17.83], [0, -1], 1.31, h, h + 2.53, .29, .19))),
];
const church = mass.subtract(union([
  ...longWalls, ...facade, ...apsidalWindows, ...barrelWindows, ...clockPanels, ...bells,
  ...rectoryWindows, niche([31.72, ty], [-1, 0], 1.24, -1.39, 2.80, .41, .61),
]));
const overhangs = downFaces(church, base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part => [part.volume(), part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume", church.volume(), "grenzen", church.boundingBox());
await writeLandmark({ slug, base, nodes: [["building:kerk", church]], catalog: {
  name: "Allerheiligst Hart van Jezuskerk", origin, xAxis, groundOffsetMetres: 0,
  groundSamplePoints: [[-17, 0], [-13, -8], [5, -15], [13, -16], [20, -17], [29, -18],
    [34, -13], [35, -4], [36, 16], [18, 10]],
  replacesBuildings: ["NL.IMBAG.Pand.0398100000000532"],
  description: "Driebeukige basiliek met ronde apsis, acht dakvensters, aangebouwde pastorie en ronde koepel op de zijtoren.",
  realWorld: { heightMetres: 30.59, architect: "C.P.W. Dessing", construction: "1910" },
  sources: [
    "https://www.dijkenwaard.nl/wonen-en-leven/bouwen-en-verbouwen/monument-verbouwen/erfgoedregister-dijk-en-waard",
    "https://heilighartdenoord.nl/over-ons/historie/",
    "https://heilighartdenoord.nl/over-ons/contact/",
    "https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0076.php",
    "https://www.ontdekdijkenwaard.nl/heilig-hart-van-jezus-parochie-66c35d7e0fdbfe2746fb2249",
    "https://westfriesgenootschap.nl/heilig-hart-van-jezuskerk-in-de-noord",
    "https://www.rodi.nl/dijkenwaard/187654/heilige-hart-kerk-kleurt-rood-op-redwednesday",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0398100000000532",
  ],
}});
