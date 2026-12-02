import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "hervormde-kerk-krommeniedijk";
const origin = [111789, 503489];
const angle = -3.48 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .19;
const base = -.5;
const z = (nap) => nap - groundNap;

function loft(foot,low,top,high) {
  return hull([...ring3(foot,z(low)),...ring3(top,z(high))]);
}

function roofed(outline,planes) {
  return planes.reduce((solid,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(30)));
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

const naveRoof = [[-.004, 1.404, 13.965], [-.001, -1.404, 14.333]];
const nave = roofed([[-8.41, -4.96], [6.91, -4.82], [6.94, 5.19], [-8.41, 5.24]], naveRoof);
const west = roofed(rect(-8.52, -4.95, -8.17, 5.23),
  [[-.004, 1.402, 14.16], [-.001, -1.398, 14.55], [0, 0, 13.96]]);
const east = roofed(rect(6.77, -4.82, 7.04, 5.20),
  [[-.004, 1.408, 14.18], [-.001, -1.400, 14.59]]);
const eastCrest = loft(rect(6.74, -.43, 6.99, .80), 12.98,
  rect(6.73, -.40, 7.01, .79), 14.76);
const crestCap = loft(rect(6.77, -.33, 6.99, .73), 14.44,
  rect(6.63, -.52, 7.15, .95), 14.83);

// Twee noordelijke portalen, met voluutgevels, en de zuidelijke consistoriekamer.
const porchRoof = (u, rise) => [[.744, 0, rise - .744 * u], [-.743, 0, rise + .743 * u]];
const northPortals = [[-3.58, 8.25, 4.08], [2.12, 8.22, 4.21]].map(([u, v, h]) =>
  roofed(rect(u - 1.27, 4.94, u + 1.27, v), porchRoof(u, h)));
const portalFronts = [[-3.58, 8.25, 4.35], [2.12, 8.22, 4.48]].map(([u, v, h]) =>
  roofed(rect(u - 1.32, v - .41, u + 1.32, v + .04), porchRoof(u, h)));
const vestry = roofed(rect(.46, -8.86, 3.98, -4.69), [[.466, -.035, 2.57], [-.510, -.052, 4.477]]);
const vestryCrest = loft(rect(1.63, -8.83, 2.50, -8.02), 3.48,
  rect(1.70, -8.79, 2.46, -8.03), 4.76);
const westSill = loft(rect(-8.87, -.81, -8.19, 1.05), groundNap + base,
  rect(-8.67, -.77, -8.19, 1.01), .45);
function eave(u1, u2, y, side, height) {
  function strip(reach) {
    const s = [y - side * .25, y + side * reach].sort((a, b) => a - b);
    return rect(u1, s[0], u2, s[1]);
  }
  return loft(strip(-.10), height - .40, strip(.20), height);
}
const eaves = [eave(-8.29, 6.79, 5.21, 1, 7.11), eave(-8.28, 6.78, -4.90, -1, 7.04)];

function pilaster([u, v], [nx, ny], width, projection, top) {
  const section = (reach, span) => [
    [-.28, -span / 2], [reach, -span / 2], [reach, span / 2], [-.28, span / 2],
  ].map(([d, t]) => [u + nx * d - ny * t, v + ny * d + nx * t]);
  return hull([...ring3(section(projection, width), base),
    ...ring3(section(projection * .87, width * .95), z(1.45)),
    ...ring3(section(.38, width * .88), z(Math.min(3.21, top - .8))),
    ...ring3(section(.38, width * .88), z(top))]);
}
const piers = [
  ...[-7.80, -4.94, -2.05, .73, 3.63, 6.47].flatMap(u => [
    pilaster([u, 5.24 - (u + 8.4) * .0032], [0, 1], 1.13, .80, 6.81),
    pilaster([u, -4.96 + (u + 8.4) * .0091], [0, -1], 1.15, .80, 6.77),
  ]),
  ...[-4.45, -1.40, 1.67, 4.72].flatMap((v, i) => [
    pilaster([-8.52, v], [-1, 0], 1.02, .66, i === 1 || i === 2 ? 10.37 : 7.15),
    pilaster([7.03, v], [1, 0], 1.03, .66, i === 1 || i === 2 ? 10.68 : 7.24),
  ]),
];
const shoulderCurls = [-4.46, 4.72].flatMap(v => [
  loft(rect(-8.80, v - .33, -8.31, v + .33), 6.80,
    rect(-8.89, v - .34, -8.33, v + .33), 7.75),
  loft(rect(6.85, v - .33, 7.34, v + .34), 6.87,
    rect(6.90, v - .32, 7.50, v + .33), 7.91),
]);

// Houten geveltoren met dubbele galmnissen, uurwerkpanelen en ingesnoerde spits.
const tx = -6.73, ty = .07;
function square(r) { return rect(tx - r, ty - r, tx + r, ty + r); }
function oct(r) { return circle([tx, ty], r, 8, Math.PI / 8); }
const tower = loft(square(1.53), 10.75, square(1.43), 18.11);
const towerPlinth = loft(square(1.48), 12.22, square(1.67), 12.74);
const towerCornice = loft(square(1.39), 17.76, square(1.60), 18.18);
const spireFoot = loft(square(1.55), 18.14, oct(1.27), 18.64);
const spireWaist = loft(oct(1.26), 18.61, oct(.76), 19.42);
const spire = hull([...ring3(oct(.765), z(19.40)), [tx + .045, ty + .04, z(24.23)]]);
const finial = hull([...ring3(circle([tx + .042, ty + .038], .086, 8), z(23.58)),
  [tx + .045, ty + .04, z(24.48)]]);

const frontCuts = [
  niche([-8.52, .12], [1, 0], 1.47, .39, 3.20, .43, .48),
  ...[-3.93, -2.84, 2.90, 4.02].map(v => niche([-8.52, v], [1, 0], .52, 1.98, 3.22, .37, .31)),
  niche([-8.52, .15], [1, 0], .89, 11.50, 12.64, .30, .34),
];
const eastCuts = [
  ...[-2.9, 3.14].map(v => niche([7.04, v], [-1, 0], 1.22, 3.56, 6.84, .43, .64)),
  niche([7.04, .16], [-1, 0], 1.34, 6.32, 10.07, .42, .69),
  niche([7.03, .17], [-1, 0], .53, 12.36, 13.21, .29, .31),
];
const sideCuts = [-6.43, -3.56, -.70, 2.18, 5.08].flatMap(u => [
  niche([u, 5.24 - (u + 8.4) * .0032], [0, -1], 1.29, 3.35, 6.52, .40, .58),
  niche([u, -4.96 + (u + 8.4) * .0091], [0, 1], 1.31, 3.34, 6.49, .40, .58),
]);
const porchCuts = [
  niche([2.12, 8.27], [0, -1], 1.28, .42, 2.98, .42, .43),
  niche([-3.58, 8.30], [0, -1], 1.19, .44, 2.88, .43, .42),
  niche([3.39, 7.12], [-1, 0], .82, .42, 2.33, .32, .36),
  niche([.46, -6.75], [1, 0], .89, .42, 2.56, .35),
  niche([3.98, -6.84], [-1, 0], .93, 1.37, 2.89, .34),
];
const towerCuts = [[1, 0], [-1, 0], [0, 1], [0, -1]].flatMap(([nx, ny]) => {
  const u = tx - 1.44 * nx, v = ty - 1.44 * ny;
  return [
    ...[-.53, .53].map(q => niche([u - q * ny, v + q * nx], [nx, ny], .68, 16.53, 17.67, .39, .39)),
    niche([u, v], [nx, ny], 1.86, 14.64, 16.44, .23),
    roundNiche([u + .12 * nx, v + .12 * ny], [nx, ny], .70, 15.50, .26),
  ];
});

const church = union([nave, west, east, eastCrest, crestCap, ...northPortals, ...portalFronts, vestry,
  vestryCrest, westSill, ...eaves, ...piers, ...shoulderCurls, tower, towerPlinth, towerCornice,
  spireFoot, spireWaist, spire, finial])
  .subtract(union([...frontCuts, ...eastCuts, ...sideCuts, ...porchCuts, ...towerCuts])).simplify(.001);
const overhangs = downFaces(church, base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part => [part.volume(), part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume", church.volume(), "grenzen", church.boundingBox());
await writeLandmark({ slug, base, nodes: [["building:kerk", church]], catalog: {
  name: "Hervormde Kerk Krommeniedijk", origin, xAxis, groundOffsetMetres: 0,
  groundSamplePoints: [[-12, -6], [-12, -3], [-12, 0], [-12, 3], [-10, 7], [-7, 6], [0, 8], [10, 0],
    [10, -5], [6, -8], [2, -11], [-3, -9], [-9, -9]],
  replacesBuildings: ["NL.IMBAG.Pand.0479100000004205"],
  description: "Eenbeukige hervormde kerk uit 1755 met twee noordelijke portalen, een consistorie en houten geveltoren met ingesnoerde spits.",
  realWorld: { heightMetres: 24.29, construction: "1755" },
  sources: [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/39970",
    "https://kerkvankrommeniedijk.nl/de-kerk-3/",
    "https://kerkvankrommeniedijk.nl/over-ons-3/",
    "https://www.hgc-krommenie.nl/kerk-van-krommeniedijk/",
    "https://www.ditisdezaanstreek.nl/zaanstad/krommenie/2019/09/07/luchtfoto-hervormde-kerk-krommeniedijk/",
    "https://commons.wikimedia.org/wiki/Category:Nederlandse_Hervormde_Kerk_(Krommeniedijk)",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0479100000004205",
  ],
}});
