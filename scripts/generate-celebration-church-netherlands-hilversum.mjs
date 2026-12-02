import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "celebration-church-netherlands-hilversum";
const origin = [140224, 469740];
const angle = 5.27 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 13.28;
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

// De expressionistische kruiskerk heeft twee veelhoekige dwarsarmen en een getrapte langskap.
const eastRoof = [[0, 1.291, 29.60], [0, -1.299, 29.60]];
const westRoof = [[0, 1.29, 26.53], [0, -1.30, 26.53]];
const nave = roofed(rect(-4.55, -7.43, 25.76, 7.43), eastRoof);
const west = roofed(rect(-15.94, -6.79, -4.46, 6.67), westRoof);
const northOutline = [[-.65, 0], [15.16, 0], [15.16, 9.84], [10.33, 14.41],
  [4.72, 14.41], [-.65, 9.81]];
const southOutline = [[-.65, 0], [-.65, -9.83], [4.72, -14.43], [10.35, -14.43],
  [15.16, -9.82], [15.16, 0]];
const transverseRoof = [[1.292, 0, 19.65], [-1.292, 0, 39.334]];
const northArm = roofed(northOutline, [...transverseRoof,
  [-.007, -1.283, 38.40], [-.908, -.939, 43.081], [.933, -.878, 28.493]]);
const southArm = roofed(southOutline, [...transverseRoof,
  [.047, 1.263, 37.828], [-.884, .908, 42.423], [.893, .927, 29.199]]);
const wingRoof = [[.583, 0, 27.29], [-.58, 0, 15.66]];
const southWing = roofed(rect(-15.78, -20.84, -4.45, -3.49), wingRoof);
const northWing = roofed(rect(-15.66, 3.48, -4.43, 12.65), wingRoof);
const passages = [
  prism(rect(-4.52, -12.95, -1.48, -8.67), base, z(15.48)),
  prism(rect(-4.55, 8.86, -1.43, 12.59), base, z(15.46)),
  prism(rect(-4.49, -9.78, .35, -7.22), base, z(16.22)),
  prism(rect(-4.53, 7.21, .29, 9.68), base, z(16.21)),
];

function between([x1, y1], [x2, y2], offset, inset) {
  const size = Math.hypot(x2 - x1, y2 - y1);
  const nx = (y2 - y1) / size, ny = (x1 - x2) / size;
  return [[x1 - inset * nx, y1 - inset * ny], [x2 - inset * nx, y2 - inset * ny],
    [x2 + offset * nx, y2 + offset * ny], [x1 + offset * nx, y1 + offset * ny]];
}
function belt(a, b, low, high, width = .20) {
  return loft(between(a, b, -.024, .17), low,
    between(a, b, width, .17), high);
}
function wallBand(outline, low, high) {
  return outline.slice(0, -1).map((a, i) => belt(a, outline[i + 1], low, high));
}
const northOutside = [[15.13, 7.43], [15.13, 9.78], [10.32, 14.36],
  [4.72, 14.36], [-.61, 9.78], [-.61, 7.45]];
const southOutside = [[-.61, -7.46], [-.61, -9.78], [4.72, -14.39],
  [10.35, -14.39], [15.13, -9.79], [15.13, -7.46]];
const wallBelts = [
  ...wallBand(northOutside, 18.57, 19.06),
  ...wallBand(southOutside, 18.56, 19.04),
  belt([15.12, -7.43], [25.64, -7.43], 18.95, 19.43),
  belt([25.64, 7.43], [15.12, 7.43], 18.95, 19.43),
];

function support([u, v], [nx, ny], width, projection, top) {
  const section = (reach, span) => [
    [-.25, -span / 2], [reach, -span / 2], [reach, span / 2], [-.25, span / 2],
  ].map(([d, t]) => [u + nx * d - ny * t, v + ny * d + nx * t]);
  return loft(section(projection, width), groundNap + base, section(.11, width * .85), top);
}
const shoulders = [-1, 1].flatMap(side => [
  ...[[20.71, 7.43], [25.40, 7.43]].map(([u, v]) => support([u, side * v], [0, side], .71, .91, 19.51)),
  support([4.49, side * 14.24], [-.36, side * .93], .76, .93, 19.68),
  support([10.61, side * 14.24], [.36, side * .93], .76, .91, 19.66),
  support([14.92, side * 9.97], [.94, side * .35], .79, .84, 19.53),
  support([-.45, side * 9.91], [-.94, side * .34], .76, .78, 19.41),
]);

// In het AHN bereikt de vierkante bakstenen toren de voorzijde. De bekroning is een scherpe vierzijdige spits.
const tx = 24.86, ty = -.03;
function square(half, cx = tx, cy = ty) {
  return rect(cx - half, cy - half, cx + half, cy + half);
}
const tower = loft(rect(22.40, -2.31, 27.11, 2.32), groundNap + base,
  rect(22.70, -2.08, 26.99, 2.12), 33.25);
const towerCap = loft(square(2.06, 24.85, .01), 32.65, square(2.54, 24.85, .01), 33.26);
const spire = hull([
  ...ring3(square(2.40), z(33.18)),
  ...ring3(square(2.06), z(36.91)),
  ...ring3(square(1.59), z(39.94)),
  ...ring3(square(1.10), z(42.59)),
  ...ring3(square(.62), z(44.93)),
  ...ring3(square(.24), z(47.20)),
  [tx, ty, z(47.72)],
]);
const towerFins = [-1, 1].map(s => support([26.51, s * 1.92], [.707, s * .707], .79, 1.78, 26.2));
const chimney = loft(rect(-12.12, -.46, -11.10, .45), 25.82,
  rect(-12.08, -.41, -11.15, .41), 28.02);
const mass = union([nave, west, northArm, southArm, southWing, northWing, ...passages,
  ...wallBelts, ...shoulders, tower, towerCap, spire, ...towerFins, chimney]);

function faces(wall, reference, width, step, count, sill, head, depth) {
  const dx = wall[1][0] - wall[0][0], dy = wall[1][1] - wall[0][1];
  const size = Math.hypot(dx, dy), tangent = [dx / size, dy / size];
  const normal = [-tangent[1], tangent[0]];
  return Array.from({ length: count }, (_, i) => {
    const d = (i - (count - 1) / 2) * step;
    return niche([reference[0] + tangent[0] * d, reference[1] + tangent[1] * d],
      normal, width, sill, head, depth);
  });
}
function tallWindows(outline) {
  return [1, 2, 3].flatMap(i => {
    const a = outline[i], b = outline[i + 1];
    const center = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    return faces([a, b], center, .64, .88, i === 2 ? 6 : 5, 15.02, 17.93, .38);
  });
}
const eastSide = [-1, 1].flatMap(s => [
  ...faces(s === -1 ? [[15, -7.43], [25.6, -7.43]] : [[25.6, 7.43], [15, 7.43]],
    [17.90, s * 7.43], .63, .84, 5, 14.91, 17.91, .38),
  ...faces(s === -1 ? [[21, -7.43], [25.6, -7.43]] : [[25.6, 7.43], [21, 7.43]],
    [23.38, s * 7.43], .43, .64, 3, 17.11, 18.24, .32),
  niche([23.43, s * 7.43], [0, -s], 1.61, 13.35, 16.20, .41, .70),
]);
const westWindows = [
  ...faces([[-4.45, -20.84], [-4.45, -8.65]], [-4.45, -15.85], 1.37, 1.69, 5, 14.02, 16.76, .34),
  ...faces([[-15.72, -20.84], [-4.45, -20.84]], [-10.12, -20.84], 1.34, 1.57, 5, 14.05, 16.72, .31),
  ...faces([[-4.44, 8.64], [-4.44, 12.54]], [-4.44, 10.77], 1.42, 1.69, 2, 14.0, 16.68, .35),
  ...faces([[-4.49, 12.65], [-15.67, 12.65]], [-10.11, 12.65], 1.39, 1.66, 5, 14.12, 16.62, .32),
];
const towerWindows = [
  ...faces([[27.0, -2.15], [27.0, 2.15]], [27.0, .01], .55, .77, 3, 30.75, 32.21, .40),
  ...faces([[22.5, -2.12], [27.0, -2.12]], [tx, -2.12], .54, .77, 3, 30.75, 32.20, .40),
  ...faces([[27.0, 2.15], [22.5, 2.15]], [tx, 2.15], .54, .77, 3, 30.75, 32.20, .40),
  ...faces([[22.67, 2.15], [22.67, -2.15]], [22.67, 0], .54, .77, 3, 30.75, 32.20, .40),
  roundNiche([27.02, 0], [-1, 0], .79, 28.63, .45),
  niche([27.06, 0], [-1, 0], .43, 19.70, 25.76, .39),
  niche([27.10, 0], [-1, 0], 1.87, 13.33, 16.36, .62, .83),
];
const church = mass.subtract(union([
  ...tallWindows(northOutside), ...tallWindows(southOutside), ...eastSide, ...westWindows, ...towerWindows,
])).simplify(.001);
const overhangs = downFaces(church, base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part => [part.volume(), part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume", church.volume(), "grenzen", church.boundingBox());
await writeLandmark({ slug, base, nodes: [["building:kerk", church]], catalog: {
  name: "Celebration Church Netherlands (Zuiderkerk)", origin, xAxis, groundOffsetMetres: 0,
  groundSamplePoints: [[-18, 0], [-18, 9], [-17, -10], [5, -16], [11, -17], [19, -9], [28, -7],
    [30, 0], [28, 7], [12, 17], [-4, 13], [-12, 14], [-18, 14]],
  replacesBuildings: ["NL.IMBAG.Pand.0402100001491335"],
  description: "Hilversumse Zuiderkerk met een brede kruisplattegrond, veelhoekige dwarsarmen, westelijke vleugels en hoge vierzijdige torenspits.",
  realWorld: { heightMetres: 34.44, architect: "Andries de Maaker", construction: "1922–1923" },
  sources: [
    "https://dudokarchitectuurcentrum.nl/andere-werken/zuiderkerk/",
    "https://www.gooienvechtstreek.info/kerken/zuiderkerk.php",
    "https://www.celebrationchurch.nl/nl/hilversum/",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0402100001491335",
  ],
}});
