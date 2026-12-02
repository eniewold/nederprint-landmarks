import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "inc-amsterdam-landsmeer";
const origin = [122798, 493939];
const angle = -1.42 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -.11;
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

// De bakstenen zaalkerk heeft een zadeldak en een lagere consistorie onder schilddak.
const roofPlanes = [[-.003, .659, 11.604], [-.002, -.663, 11.374]];
const nave = roofed([[-1.85, -5.76], [18.23, -5.71], [18.24, 5.47], [-1.76, 5.47]], roofPlanes);
const annexPlanes = [[.004, .738, 7.763], [.005, -.727, 7.503], [1.085, -.004, 20.935]];
const annex = roofed([[-15.75, -5.37], [-1.72, -5.40], [-1.68, 5.13], [-15.76, 5.16]], annexPlanes);
const eastGable = roofed(rect(17.98, -5.69, 18.29, 5.45),
  [[-.003, .663, 11.759], [-.001, -.667, 11.551]]);
const rearGable = roofed(rect(-1.91, -5.68, -1.52, 5.43),
  [[0, .662, 11.703], [0, -.668, 11.474]]);

function eave(u1, u2, y, side, height) {
  function strip(reach) {
    const s = [y - side * .28, y + side * reach].sort((a, b) => a - b);
    return rect(u1, s[0], u2, s[1]);
  }
  return loft(strip(-.11), height - .44, strip(.20), height);
}
const eaves = [
  eave(-1.79, 18.18, -5.75, -1, 7.83),
  eave(-1.73, 18.19, 5.46, 1, 7.85),
  eave(-15.53, -1.80, -5.37, -1, 3.84),
  eave(-15.54, -1.79, 5.13, 1, 3.79),
];

function engagedPier(u, v, side) {
  const shape = (offset, half) => {
    const ys = [v - .21 * side, v + offset * side].sort((a, b) => a - b);
    return rect(u - half, ys[0], u + half, ys[1]);
  };
  return loft(shape(.31, .29), groundNap + base, shape(.29, .27), 7.40);
}
const wallPiers = [-1.53, 2.45, 6.46, 10.37, 14.28, 17.96].flatMap(u => [
  engagedPier(u, -5.749 + .0025 * (u + 1.53), -1),
  engagedPier(u, 5.458, 1),
]);

// Bakstenen middenrisaliet, brede kroonlijst en houten klokkenhuis met aan vier zijden een topgeveltje.
const tx = 16.53, ty = -.09;
const towerFoot = rect(13.78, -2.01, 18.32, 1.77);
const tower = loft(towerFoot, groundNap + base, rect(14.20, -1.92, 18.33, 1.67), 12.35);
const eastRisalit = loft(rect(18.14, -1.89, 18.47, 1.64), groundNap + base,
  rect(18.16, -1.82, 18.43, 1.62), 12.36);
const rim = loft(rect(14.25, -1.84, 18.28, 1.55), 11.96,
  rect(14.06, -2.17, 18.57, 1.88), 12.49);
const plinth = loft(rect(15.27, -1.36, 17.78, 1.18), 12.45,
  rect(15.29, -1.33, 17.75, 1.15), 14.84);
function square(r) { return rect(tx - r, ty - r, tx + r, ty + r); }
const gableBase = ring3(square(1.22), z(14.66));
const belfryGables = [
  hull([...gableBase, [tx - 1.22, ty, z(15.80)], [tx + 1.22, ty, z(15.80)]]),
  hull([...gableBase, [tx, ty - 1.22, z(15.80)], [tx, ty + 1.22, z(15.80)]]),
];
const spireFoot = circle([tx, ty], 1.10, 8, Math.PI / 8);
const spire = hull([...ring3(spireFoot, z(14.78)), [tx + .045, ty + .04, z(22.40)]]);
const finial = hull([...ring3(circle([tx + .04, ty + .034], .064, 8), z(21.83)),
  [tx + .045, ty + .04, z(22.61)]]);
const porchSill = loft(rect(18.19, -1.07, 18.93, .95), groundNap + base,
  rect(18.23, -1.04, 18.79, .92), .38);

// Vlakke daklichten op de vier zichtbare openingen in het schilddak.
const roofLights = [[-10.65, -3.49, 5.27], [-4.84, -3.48, 5.30],
  [-10.63, 2.78, 5.61], [-4.81, 2.72, 5.69]].map(([u, v, h]) =>
  roofed(rect(u - .53, v - .49, u + .53, v + .49),
    v < 0 ? [[.004, .738, 7.97], [0, 0, h + .46]] : [[.005, -.727, 7.72], [0, 0, h + .43]]));

const naveWindows = [.45, 4.46, 8.44, 12.44, 16.35].flatMap((u, i) => [
  niche([u, -5.75 + .0025 * (u + 1.53)], [0, 1], 1.55, 2.11, 6.97, i === 4 ? .23 : .39, .87),
  niche([u, 5.47], [0, -1], 1.55, 2.10, 6.96, .37, .88),
]);
const annexWindows = [-13.03, -10.37, -7.80, -5.15, -2.92].flatMap((u, i) => [
  niche([u, -5.38], [0, 1], i === 2 ? 1.39 : 1.17, i === 2 ? .14 : .70,
    3.44, .36, .51),
  niche([u, 5.14], [0, -1], 1.13, .70, 3.42, .34, .51),
]);
const frontOpenings = [
  ...[-3.73, 3.50].map(v => niche([18.28, v], [-1, 0], 1.52, 2.19, 7.03, .44, .86)),
  niche([18.46, -.15], [-1, 0], 1.60, .28, 3.62, .53, .58),
  niche([18.45, -.13], [-1, 0], 1.46, 4.32, 7.71, .28, .64),
  niche([18.21, -.13], [-1, 0], .75, 4.42, 7.35, .39, .42),
  niche([18.45, -.13], [-1, 0], 2.01, 8.77, 11.52, .23, .95),
  roundNiche([18.26, -.13], [-1, 0], .66, 10.25, .31),
];
const towerWindows = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([nx, ny]) =>
  niche([tx - nx * 1.23, ty - ny * 1.23], [nx, ny], 1.02, 12.92, 14.60, .54, .52));

const church = union([nave, annex, eastGable, rearGable, ...eaves, ...wallPiers, tower, eastRisalit,
  rim, plinth, ...belfryGables, spire, finial, porchSill, ...roofLights])
  .subtract(union([...naveWindows, ...annexWindows, ...frontOpenings, ...towerWindows])).simplify(.001);
const overhangs = downFaces(church, base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | ${JSON.stringify(church.decompose().map(part => [part.volume(), part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume", church.volume(), "grenzen", church.boundingBox());
await writeLandmark({ slug, base, nodes: [["building:kerk", church]], catalog: {
  name: "INC Amsterdam", origin, xAxis, groundOffsetMetres: 0,
  groundSamplePoints: [[-19, -5], [-19, 0], [-10, 7], [-5, 7], [0, 7], [4, 7], [9, 7], [14, 7],
    [20, 5], [22, 2], [22, -3], [20, -8], [12, -8], [6, -8], [0, -8], [-11, -8]],
  replacesBuildings: ["NL.IMBAG.Pand.0415100000002266"],
  description: "Voormalige Hervormde kerk in Landsmeer met houten klokkenhuis, leien naaldspits en een lagere consistorie.",
  realWorld: { heightMetres: 22.72, construction: "1852" },
  sources: [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/23823",
    "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/23823",
    "https://stadsherstel.nl/monumenten/kerk-landsmeer/",
    "https://iglesianicristo.net/directory/locales/amsterdam-netherlands",
    "https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Landsmeer",
    "https://service.pdok.nl/lv/bag/wfs/v2_0",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0415100000002266",
  ],
}});
