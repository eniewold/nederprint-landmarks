import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "nederlands-hervormde-kerk-loosdrecht";
const origin = [133758, 468840];
const angle = -6.1 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .40;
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

const west = -11.15;
const east = 13.22;
const front = -5.91;
const back = 4.81;
const axisV = -.50;
const mainRoof = [
  [0, 1.397, 17.45], [0, -1.394, 16.15],
  [0, .654, 14.72], [0, -.644, 14.06],
];
const hippedMansard = [...mainRoof, [-.586, .023, 19.95]];
const nave = roofed(rect(west, front, east, back), hippedMansard);

// Rechte kroonlijst gedragen door de pilasters. Afgeschuinde onderzijde voor FDM.
const eaves = loft(rect(west + .12, front + .10, east - .13, back - .10), 8.82,
  rect(west - .25, front - .27, east + .22, back + .25), 9.29);
const roofEdge = roofed(rect(west + .05, front - .25, east + .13, back + .22),
  hippedMansard).trimByPlane([0, 0, 1], z(9.26));
const gableProfile = Array.from({length: 19}, (_, i) => {
  const a = i * Math.PI / 18;
  return [axisV + 5.34 * Math.cos(a), 9.28 + 5.20 * Math.sin(a)];
});
const westBow = hull([
  ...gableProfile.map(([v, h]) => [west - .08, v, z(h)]),
  ...gableProfile.map(([v, h]) => [west + .48, v, z(h)]),
  ...ring3(rect(west - .08, axisV - 5.34, west + .48, axisV + 5.34), z(9.09)),
]);
const eastGable = roofed(rect(east - .23, front + .04, east + .09, back - .04),
  [...mainRoof.map(([a, b, c]) => [a,b,c + .48]), [0, 0, 12.64]]);

// Het wijkgebouw verving in 1928 de consistorie. De drie lagere ruimten
// volgen BAG en zichtbare dakranden in AHN en de luchtfoto.
const annex = roofed(rect(12.94, -5.89, 18.72, 4.67), [[.004, .001, 6.213]]);
const northLow = roofed(rect(6.92, 4.57, 17.70, 6.86), [[.001, -.042, 3.704]]);
const southWestLow = roofed(rect(-5.76, -7.64, -2.27, -5.68), [[.018, .004, 3.489]]);
const southEastLow = roofed(rect(3.65, -7.72, 7.03, -5.70), [[.001, .036, 3.658]]);
const chimney = loft(rect(-.60, -.99, .56, .04), 13.75,
  rect(-.55, -.94, .51, .01), 15.58);

const bayCentres = [-8.71, -3.82, 1.04, 5.91, 10.77];
const pilasters = [-10.84, -6.25, -1.39, 3.49, 8.36, 12.98].flatMap(u => [
  prism(rect(u - .34, front - .24, u + .34, front + .14), base, z(9.03)),
  prism(rect(u - .34, back - .14, u + .34, back + .23), base, z(9.03)),
]);
const portalPilasters = [axisV - 1.32, axisV + 1.32].map(v =>
  prism(rect(west - .34, v - .29, west + .04, v + .29), base, z(4.80)));
const portalPediment = loft(rect(west + .06, axisV - 1.58, west + .16, axisV + 1.58), 4.25,
  rect(west - .45, axisV - 1.69, west + .16, axisV + 1.69), 4.89);

const tx = -9.60;
const ty = -.47;
function towerFoot(ru, rv = ru) {
  return rect(tx - ru, ty - rv, tx + ru, ty + rv);
}
// Houten geveltoren met brede voet, galmnissen en uitkragende omloop.
const towerBase = loft(towerFoot(1.50, 1.45), 12.69, towerFoot(1.44, 1.38), 15.20);
const belfry = loft(towerFoot(1.22, 1.19), 14.84, towerFoot(1.20, 1.15), 18.19);
const balcony = loft(towerFoot(1.19, 1.14), 17.68, towerFoot(1.63, 1.57), 18.26);
const balconyRim = loft(towerFoot(1.53, 1.46), 18.19, towerFoot(1.56, 1.50), 18.50);
const oct = (r) => circle([tx, ty], r, 8, Math.PI / 8);
const spireFoot = loft(towerFoot(1.11, 1.09), 18.30, oct(1.18), 18.84);
const spire = hull([...ring3(oct(1.16), z(18.81)), [tx, ty, z(24.47)]]);
const finial = hull([
  ...ring3(circle([tx, ty], .14, 8), z(23.42)),
  [tx, ty, z(24.94)],
]);

const sideCuts = bayCentres.flatMap(u => [
  niche([u, front], [0, 1], 2.15, 3.69, 8.26, .48, 1.19),
  niche([u, back], [0, -1], 2.15, 3.61, 8.24, .48, 1.19),
]);
const frontCuts = [
  niche([west, axisV], [1, 0], 1.87, .50, 4.42, .62, .80),
  niche([west - .08, axisV], [1, 0], 2.11, 10.07, 12.34, .41, .96),
];
const annexCuts = [
  ...[-3.61, -.59, 2.45].map(v => niche([18.72, v], [-1, 0], 1.20, 1.82, 4.18, .34)),
  niche([15.54, -5.89], [0, 1], 1.15, .55, 2.75, .32),
  niche([17.32, -5.89], [0, 1], 1.12, 1.42, 3.79, .37),
  niche([-4.02, -7.64], [0, 1], 1.47, .61, 2.82, .34),
  niche([5.35, -7.72], [0, 1], 1.47, .61, 2.83, .34),
];
const towerCuts = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([nx, ny]) =>
  niche([tx - nx * 1.214, ty - ny * 1.174], [nx, ny], 1.40, 15.25, 17.53, .42, .42));
const church = union([nave, roofEdge, eaves, westBow, eastGable, annex, northLow,
  southWestLow, southEastLow, chimney, ...pilasters, ...portalPilasters, portalPediment,
  towerBase, belfry, balcony, balconyRim, spireFoot, spire, finial])
  .subtract(union([...sideCuts, ...frontCuts, ...annexCuts, ...towerCuts])).simplify(.001);
const overhangs = downFaces(church, base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | delen ${church.decompose().length} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}

console.log("Volume", church.volume(), "grenzen", church.boundingBox());
await writeLandmark({ slug, base, nodes: [["building:kerk", church]], catalog: {
  name: "Nederlands Hervormde Kerk", origin, xAxis, groundOffsetMetres: 0,
  groundSamplePoints: [[-12.5,-4],[-12.6,0],[-12.7,3],[-13,5],[16,8],[20,5],[20,2],
    [20,-2],[20,-5],[18,-8],[1,-13],[-5,-12],[-12,-11]],
  replacesBuildings: ["NL.IMBAG.Pand.1696100000001306"],
  description: "Hervormde zaalkerk in Oud-Loosdrecht uit 1843–1844 met geknikt mansardedak, houten westelijke daktoren en het oostelijke wijkgebouw uit 1928.",
  realWorld: { heightMetres: 24.54, construction: "1843–1844" },
  sources: [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/26225",
    "https://kennis.cultureelerfgoed.nl/index.php/Monumenten/26225",
    "https://www.dbnl.org/tekst/sten009monu01_01/sten009monu01_01_0048.php",
    "https://lichtbaken-loosdrecht.nl/steun-het-lichtbaken-en-doneer/",
    "https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Oud-Loosdrecht",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1696100000001306",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&REQUEST=GetCapabilities",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetCapabilities",
  ],
} });
