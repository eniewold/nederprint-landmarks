import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "bonifaciuskerk-medemblik";
const origin = [135868, 531807];
const angle = 7.15 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.65;
const base = -1;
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

function ridge(v, height, southSlope, northSlope) {
  return [[0, southSlope, height - southSlope * v], [0, -northSlope, height + northSlope * v]];
}

// Twee hoge langskappen. De zuidbeuk ligt onder de verlengde zuidhelling van de middenbeuk.
const middle = roofed([[-17.85, -13.27], [15.62, -12.98], [19.25, -8.13],
  [19.30, -3.60], [16.95, -.03], [-17.79, -.09]],
  [...ridge(-5.90, 21.05, 1.177, 1.296), [-1.25, 1.24, 46.93], [-1.80, -.13, 47.40], [-1.067, -1.249, 30.02]]);
const lowAisle = roofed([[-17.36, -16.98], [15.55, -16.39], [15.87, -12.38], [-17.64, -12.42]],
  [[-.010, .789, 23.30]]);
const north = roofed([[-18.08, -.36], [16.50, -.36], [19.29, 2.67], [19.32, 7.53],
  [15.89, 11.19], [15.86, 10.57], [6.10, 10.61], [3.66, 10.56],
  [-6.48, 10.78], [-18.02, 11.32]],
  [...ridge(5.00, 20.94, 1.263, 1.285), [1.262, 0, 36.49],
    [-.970, 1.290, 28.57], [-1.797, -.060, 48.10], [-.955, -1.231, 41.45]]);
const middleGutter = roofed(rect(-17.90, -1.04, 16.65, .60), [[-.005, .066, 14.49]]);

const foyer = roofed([[15.35, -11.11], [24.75, -11.14], [24.26, 12.57],
  [19.48, 7.65], [16.40, 4.96], [15.35, 4.94]], [[.020, 0, 5.65]]);
const westPortal = roofed([[-21.45, -.67], [-17.70, -.57], [-17.90, 4.90], [-21.45, 4.86]],
  [[.492, .004, 15.62]]);
const southeast = roofed([[14.83, -16.36], [27.05, -16.84], [26.96, -10.52], [15.40, -10.53]],
  [[-.062, -1.448, -8.28], [.088, 1.44, 28.54]]);
const southeastCross = roofed([[24.73, -17.48], [30.88, -17.35], [30.64, -5.93], [24.60, -6.06]],
  [[-1.285, -.021, 45.63], [.012, -1.309, -1.54], [1.255, .000, -24.21], [.076, 1.379, 28.03]]);

function buttress([u, v], [nx, ny], width, projection, shoulder, top) {
  const section = (reach, span) => [
    [-.36, -span / 2], [reach, -span / 2], [reach, span / 2], [-.36, span / 2],
  ].map(([d, t]) => [u + nx * d - ny * t, v + ny * d + nx * t]);
  return hull([...ring3(section(projection, width), base),
    ...ring3(section(projection, width), z(shoulder)),
    ...ring3(section(projection * .43, width * .89), z(top))]);
}
const southPairs = [
  [-16.68,-16.97],[-11.41,-16.86],[-6.28,-16.77],[-1.05,-16.69],[4.02,-16.58],[9.24,-16.49],[14.98,-16.39],
];
const northPairs = [[-12.23,11.06],[-6.96,10.81],[-1.89,10.67],[3.25,10.58]];
const piers = [
  ...southPairs.map(point => buttress(point,[0,-1],.91,.85,5.63,9.85)),
  ...northPairs.map(point => buttress(point,[0,1],.98,1.30,7.36,13.07)),
  buttress([-17.98,10.98],[-Math.SQRT1_2,Math.SQRT1_2],1.09,1.32,7.77,13.14),
  buttress([-17.35,-15.99],[-1,0],.88,1.06,5.97,9.06),
  buttress([15.76,10.73],[.69,.72],.89,.57,9.04,13.55),
];
const southWall = (u) => -16.68 + .0175 * (u + 1);
function northWall(u) {
  if (u < -6.48) return 11.34 - .047 * (u + 18.02);
  if (u < 3.66) return 10.81 - .0217 * (u + 6.48);
  return 10.65;
}
const sideCuts = [
  ...[-14.13,-8.84,-3.73,1.48,6.59,12.06].map(u =>
    niche([u,southWall(u)],[0,1],2.08,3.54,8.96,.68,1.01)),
  ...[-15.04,-9.62,-4.43,.68,5.64,10.79].map(u =>
    niche([u,northWall(u)],[0,-1],2.41,4.14,12.76,.49,1.58)),
];
const endCuts = [
  ...[2.05,7.74].map(v => niche([-18.03,v],[1,0],2.35,4.00,12.44,.55,1.35)),
  niche([-17.35,-14.06],[1,0],2.26,3.84,8.99,.61,1.02),
  niche([17.57,9.58],[-.65,-.76],1.96,5.92,12.74,.61,1.24),
  niche([19.32,5.14],[-1,0],1.98,6.14,12.90,.72,1.15),
  niche([18.05,1.25],[-.73,.68],1.88,6.17,12.79,.73,1.13),
  niche([19.25,-5.58],[-1,0],2.11,6.18,13.37,.60,1.20),
  niche([17.56,-10.51],[-.77,.64],1.98,6.78,12.97,.59,1.26),
  ...[-15.00,-12.24,-9.44,-7.10].map(v =>
    niche([30.79,v],[-1,0],1.05,3.11,5.62,.55,.41)),
  ...[-3.4,.11,3.54,7.27].map(v =>
    niche([24.62 - (v + 6) * .0206,v],[-1,0],1.59,2.95,5.53,.39)),
];

// De rechthoekige torenschacht helt licht uit het lood. De middeleeuwse
// gemetselde achtkant eindigt onder de latere houten lantaarn met appel.
const tx = -22.56;
const ty = -5.73;
const centre = (height) => [tx + .009 * height, ty + .032 * height];
function towerRect(height, halfU, halfV = halfU) {
  const [u,v] = centre(height);
  return rect(u-halfU,v-halfV,u+halfU,v+halfV);
}
function towerOct(height, radius) {
  return circle(centre(Math.min(height, 53)), radius, 8, Math.PI / 8);
}
const towerBase = loft(towerRect(0,4.92,4.81), groundNap + base, towerRect(7.32,4.80,4.70), 7.32);
const towerShaft = loft(towerRect(7.04,4.76,4.65), 7.04, towerRect(20.24,4.60,4.45), 20.24);
const bellStorey = loft(towerRect(19.93,4.57,4.42), 19.93, towerRect(33.54,4.40,4.33), 33.54);
const ledge = loft(towerRect(19.72,4.56,4.40), 19.72, towerRect(20.26,4.71,4.53), 20.26);
const crownCornice = loft(towerRect(32.70,4.34,4.26), 32.70, towerRect(33.91,4.84,4.74), 33.91);
const baseCornice = loft(towerRect(6.76,4.71,4.62), 6.76, towerRect(7.35,4.84,4.74), 7.35);
const masonrySpire = loft(towerOct(33.72,4.23), 33.72, towerOct(48.95,2.01), 48.95);
const lanternFoot = loft(towerOct(48.29,2.02), 48.29, towerOct(49.83,2.26), 49.83);
const lantern = loft(towerOct(49.79,1.82), 49.79, towerOct(54.95,1.51), 54.95);
const lanternCornice = loft(towerOct(54.37,1.49), 54.37, towerOct(55.42,1.81), 55.42);
const apple = loft(towerOct(55.37,1.52), 55.37, towerOct(57.45,1.82), 57.45);
const appleTop = loft(towerOct(57.42,1.80), 57.42, towerOct(59.45,.64), 59.45);
const peak = hull([...ring3(towerOct(59.33,.55), z(59.33)), [...centre(53), z(61.68)]]);

const [stairU,stairV] = [-18.21,-.92];
const turretBase = loft(circle([stairU,stairV],1.36,8,Math.PI / 8), groundNap + base,
  circle([stairU+.20,stairV+.61],1.24,8,Math.PI / 8), 34.18);
const turretRoof = hull([...ring3(circle([stairU+.20,stairV+.61],1.23,8,Math.PI/8), z(34.15)),
  [stairU+.22,stairV+.66,z(37.09)]]);

const faces = [[1,0],[-1,0],[0,1],[0,-1]];
function onTower(h,[nx,ny],offset,radius) {
  const [u,v] = centre(h);
  return [u-nx*radius-ny*offset,v-ny*radius+nx*offset];
}
const towerCuts = faces.flatMap(([nx,ny]) => {
  const normal = [nx,ny];
  const lowerOffsets = nx === -1 ? [] : [-1.85,1.85];
  const lower = lowerOffsets.map(offset =>
    niche(onTower(14.5,normal,offset,nx ? 4.74 : 4.61),normal,1.90,9.23,19.02,.55,1.06));
  const louvres = [-2.49,0,2.49].map((offset,i) =>
    niche(onTower(29.10,normal,offset,nx ? 4.51 : 4.38),normal,1.58,21.98,
      i===1 ? 30.04 : 32.27,.83,.73));
  const clock = roundNiche(onTower(31.62,normal,0,nx ? 4.62 : 4.51),normal,1.05,31.62,.43);
  const lanternCuts = [-.52,.52].map(offset =>
    niche(onTower(52.35,normal,offset,1.54),normal,.59,50.57,54.71,.41,.38));
  return [...lower,...louvres,clock,...lanternCuts];
});
// De doorgaande torenpoort blijft open. Schuine boogkruin en vrijstaande
// penanten van ruim 2,8 m houden de doorgang op 1:1000 zelfdragend.
const passage = hull([-11.9,1.45].flatMap(v => [
  [-24.36,v,base-.12],[-20.79,v,base-.12],[-20.79,v,z(3.63)],
  [-21.24,v,z(4.36)],[-22.54,v,z(5.89)],[-23.89,v,z(4.37)],[-24.36,v,z(3.63)],
]));
const stairsCuts = [
  niche([-20.02,4.87],[0,-1],1.08,1.09,3.42,.47,.54),
  niche([-21.45,2.21],[1,0],1.35,1.09,3.48,.49,.59),
];

const church = union([middle, lowAisle, north, middleGutter, foyer, westPortal,
  southeast, southeastCross, ...piers, towerBase,towerShaft,bellStorey,ledge,crownCornice,
  baseCornice,masonrySpire,lanternFoot,lantern,lanternCornice,apple,appleTop,peak,turretBase,turretRoof])
  .subtract(union([...sideCuts,...endCuts,...towerCuts,passage,...stairsCuts])).simplify(.001);
const overhangs = downFaces(church, base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length) {
  throw new Error(`Ongeldig of niet steunvrij: ${church.status()} | delen ${JSON.stringify(church.decompose().map(part => [part.volume(), part.boundingBox()]))} | genus ${church.genus()} | ${JSON.stringify(overhangs)}`);
}
console.log("Volume", church.volume(), "grenzen", church.boundingBox());
await writeLandmark({ slug, base, nodes: [["building:kerk", church]], catalog: {
  name: "Bonifaciuskerk", origin, xAxis, groundOffsetMetres: 0,
  groundSamplePoints: [[-34,-11],[-33,-7],[-34,-3],[-32,2],[-29,11],[-25,12],
    [-16,14],[-7,14],[1,15],[10,14],[21,12],[28,10],[34,0]],
  replacesBuildings: ["NL.IMBAG.Pand.0420100000010699"],
  description: "Laatgotische hallenkerk met twee langskappen, drie beuken en een scheefstaande westtoren met open poort, gemetselde spits en houten bekroning.",
  realWorld: { heightMetres: 60.03, construction: "1404–15e eeuw (toren), vanaf 1555 (kerk), 1860–1866 ingekort" },
  sources: [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/28363",
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/28362",
    "https://www.bonifaciuskerkmedemblik.nl/historie_kerk",
    "https://vawr.nl/wp-content/uploads/2021/12/Archivolt_2031_Bonifaciuiskerk_VAWR_211124_def.pdf",
    "https://www.dbnl.org/tekst/berg229west01_01/berg229west01_01_0016.php",
    "https://commons.wikimedia.org/wiki/Category:Grote_of_Sint-Bonifaciuskerk,_Medemblik",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0420100000010699",
    "https://service.pdok.nl/rws/ahn/wcs/v1_0?SERVICE=WCS&REQUEST=GetCapabilities",
    "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetCapabilities",
  ],
} });
