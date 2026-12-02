import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "lutherse-kerk-hoorn";
const origin = [132740, 517158];
const angle = 18 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .47;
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

const datum = [
  [-5.69, -9.88, 11.15], [-5.10, -9.94, 11.15], [-4.72, -9.90, 11.07],
  [-4.32, -9.58, 10.99], [-3.88, -9.38, 10.90], [-3.40, -9.23, 10.84],
  [-2.90, -9.16, 10.79], [-2.20, -9.25, 10.77], [-1.32, -9.37, 10.77],
  [-.66, -9.72, 10.84], [-.10, -9.80, 11.18], [.54, -9.88, 11.47],
  [1.18, -9.97, 11.59], [1.80, -10.05, 11.55], [2.41, -10.13, 11.34],
  [2.97, -10.19, 11.04], [3.47, -10.08, 10.80], [4.23, -10.01, 10.79],
  [4.99, -10.14, 10.81], [5.66, -10.29, 10.84], [6.18, -10.66, 10.91],
  [6.66, -10.87, 11.01], [7.07, -11.28, 11.15], [7.51, -11.40, 11.20],
  [8.14, -11.44, 11.20],
];

// De twee langsnokken omsluiten een zakgoot. Aan de uiteinden sluiten schuine schilden de kap.
const eavesEnds = [[1.222, .147, 22.519], [-1.392, .004, 34.99]];
const southRoof = roofed([[-9.86, -5.75], [17.90, -5.75], [18.00, 1.19],
  ...datum.filter(([v]) => v <= 1.18).reverse().map(([v, u]) => [u + .07, v])],
  [[-.004, 1.400, 16.598], [.001, -1.070, 14.671], ...eavesEnds]);
const northRoof = roofed([[-9.89, 1.14], [18.00, 1.14], [18.08, 7.87], [-11.37, 7.87],
  ...datum.filter(([v]) => v >= 1.18 && v < 7.87).reverse().map(([v, u]) => [u + .07, v])],
  [[-.003, 1.090, 12.175], [.002, -1.396, 19.864], ...eavesEnds]);
const westValleyHood = roofed(rect(-6.19, -.72, -4.13, 3.02), [
  [-1.091, -.099, 9.021], [1.222, .147, 22.519], [0, 1.40, 16.71], [0, -1.396, 20.08],
]);
const eastValleyHood = roofed(rect(12.12, -.77, 14.28, 3.11), [
  [1.125, .048, -.321], [-1.392, .004, 34.99], [0, 1.40, 16.75], [0, -1.396, 20.04],
]);
const valley = roofed(rect(-5.40, .78, 13.72, 1.54), [[0, 0, 13.42]]);
// De gezwenkte rococogevel staat aan de straatkant. De kroonlijst volgt zowel
// de golving van het metselwerk in plan als de gebogen bekroning boven het middenraam.
const front = [], cornice = [];
for (let i = 1; i < datum.length; i++) {
  const a = datum[i - 1], b = datum[i];
  const face = (dx, dz) => [a, b].map(([v, u, h]) => [u + dx, v, z(h + dz)]);
  const cross = (frontX, backX, frontZ, backZ) =>
    [...face(frontX, frontZ), ...face(backX, backZ)];
  front.push(hull([...ring3([[a[1], a[0]], [b[1], b[0]], [-7.05, b[0]], [-7.05, a[0]]], base),
    ...cross(.0, 2.92, -.16, -.16)]));
  cornice.push(hull([...cross(.12, .43, -.72, -.72), ...cross(-.17, .36, -.34, -.34),
    ...cross(-.22, .43, 0, 0)]));
}
const pilasters = [
  [[-9.91, -5.47], .69], [[-9.42, -4.13], .48], [[-9.66, -.71], .36],
  [[-10.12, 3.30], .33], [[-10.49, 5.94], .46], [[-11.39, 7.78], .67],
].map(([[u, v], width]) =>
  loft(rect(u - .15, v - width / 2, u + .69, v + width / 2), groundNap + base,
    rect(u - .11, v - width / 2, u + .70, v + width / 2), 10.37));
const streetFront = union([...front, ...cornice, ...pilasters]);

// Lage bakstenen lisenen van de zichtbare noordgevel en de hogere achtergevel uit de verkorting.
const northPiers = [-4.60, 1.05, 6.61, 12.22, 17.18].map(u =>
  loft(rect(u - .57, 7.54, u + .57, 8.16), groundNap + base,
    rect(u - .56, 7.55, u + .56, 7.90), 9.43));
const backWall = roofed([[17.61, -5.72], [17.91, -5.70], [18.10, 7.80], [17.69, 7.80]],
  [[-1.355, .004, 34.90]]);
const rearCornice = loft([[17.65, -5.60], [17.85, -5.60], [18.01, 7.72], [17.69, 7.72]], 9.98,
  [[17.64, -5.62], [18.13, -5.62], [18.26, 7.75], [17.69, 7.75]], 10.30);

// Nissen liggen op de plaats van de drie hoge rondboogvensters en het portaal.
const openings = [
  niche([-9.33, -2.29], [.993, .115], 1.55, 3.26, 9.56, .48, .85),
  niche([-10.00, 1.13], [.993, .115], 1.89, 4.93, 10.00, .47, 1.00),
  niche([-10.04, 4.66], [.99, .14], 1.55, 3.26, 9.50, .47, .83),
  ...[-1.85, 3.87, 9.40, 14.68].flatMap(u => [
    niche([u, 7.87], [0, -1], 1.44, 5.38, 8.65, .34, .68),
    niche([u, 7.87], [0, -1], 1.39, 2.19, 4.77, .35),
  ]),
];
const ornament = loft(rect(-10.29, .15, -9.74, 2.25), 3.40,
  rect(-10.35, .29, -9.67, 2.09), 4.83);
const doorSurround = loft(rect(-10.19, -.13, -9.61, 2.44), groundNap + base,
  rect(-10.44, -.14, -9.59, 2.44), 3.83);
const doorCrown = loft(rect(-9.96, -.10, -9.62, 2.52), 3.35,
  rect(-10.53, -.30, -9.61, 2.66), 4.04);
const door = niche([-10.39, 1.16], [1, 0], 1.70, .52, 4.13, .52, .69);
const roofLights = [[4.41, 5.77, 12.0], [-4.35, -3.69, 12.11]].map(([u, v, h]) =>
  loft(rect(u - .58, v - .76, u + .58, v + .76), h - 2.22,
    rect(u - .55, v - .51, u + .53, v + .52), h));

const mass = union([southRoof, northRoof, westValleyHood, eastValleyHood, valley,
  streetFront, ...northPiers, backWall, rearCornice, ornament, doorSurround, doorCrown, ...roofLights]);
const church = mass.subtract(union([...openings, door])).simplify(.001);
const overhangs = downFaces(church, base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part => [part.volume(), part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume", church.volume(), "grenzen", church.boundingBox());
await writeLandmark({ slug, base, nodes: [["building:kerk", church]], catalog: {
  name: "Lutherse kerk", origin, xAxis, groundOffsetMetres: 0,
  groundSamplePoints: [[-17, -7], [-17, -4], [-17, 0], [-17, 4], [-17, 7], [-19, 0], [-20, 4],
    [-10, 9], [-6, 9], [0, 9], [5, 9], [12, 9]],
  replacesBuildings: ["NL.IMBAG.Pand.0405100000547317"],
  description: "Hoornse Lutherse zaalkerk met gezwenkte rococogevel, geprofileerde kroonlijst en twee langsnokken boven een zakgoot.",
  realWorld: { heightMetres: 15.08, construction: "1768–1769; ingekort in 1922" },
  sources: [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/pdf/22548",
    "https://luthermuseum.nl/luthers/gemeenschap/hoorn",
    "https://www.dbnl.org/tekst/berg229west01_01/berg229west01_01_0015.php",
    "https://elghoorn.jimdofree.com/",
    "https://www.openmonumentendag.nl/monument/evangelisch-lutherse-kerk-9/",
    "https://commons.wikimedia.org/wiki/Category:Lutherse_Kerk,_Hoorn",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0405100000547317",
  ],
}});
