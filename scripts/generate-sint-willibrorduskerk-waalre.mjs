import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "sint-willibrorduskerk-waalre";
const origin = [158939, 377503];
const angle = 101.44 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 22.16;
const base = -.60;
const z = (nap) => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((solid, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n], -z(c)/n);
  }, prism(outline, base, z(70)));
}
function across(u, h, slope) {
  return [[slope,0,h-slope*u],[-slope,0,h+slope*u]];
}
function along(v, h, slope) {
  return [[0,slope,h-slope*v],[0,-slope,h+slope*v]];
}
function footingCap(wall, shoulder, corner, lower, upper) {
  return hull([...ring3(wall,z(shoulder)),...ring3(corner,z(lower)),...ring3(corner,z(upper))]);
}
const tower = [-6.71,9.98];
const towerFoot = rect(-9.15,7.53,-4.27,12.43);
const towerFace = prism(towerFoot, base, z(50.79));
const towerCornice = footingCap(towerFoot,50.43,rect(-9.29,7.39,-4.13,12.56),50.72,50.96);
const towerTop = 60.60;
const towerSpire = hull([...ring3(rect(-9.10,7.58,-4.32,12.38), z(50.88)), [...tower,z(towerTop)]]);

// De rechthoekige hoofdkap en het dwarsschip snijden elkaar in de viering.
const ridgeV = -1.96;
const ridgeU = 1.94;
const naveRidge = 40.48;
const crossingRidge = 40.45;
const nave = roofed(rect(-21.85,-8.92,12.99,4.96), along(ridgeV,naveRidge,1.001));
const crossOutline = [
  [-4.94,-15.58],[-.04,-15.58],[-.04,-16.43],[3.64,-16.43],[3.64,-15.59],
  [8.88,-15.59],[8.88,11.55],[3.90,11.55],[3.90,12.62],[-.14,12.55],
  [-.15,11.53],[-4.94,11.57],
];
const transept = roofed(crossOutline, across(ridgeU,crossingRidge,1.012));
const westAisle = roofed(rect(-21.84,4.73,-4.84,8.15), [[0,-.572,32.66]]);
const eastAisle = roofed(rect(-21.85,-12.14,-4.84,-8.60), [[0,.570,34.87]]);
const backWestAisle = roofed(rect(8.67,4.77,12.99,11.55), [...across(10.60,30.12,.86)]);
const backEastAisle = roofed(rect(8.59,-15.52,13.97,-8.86), [...across(10.57,30.09,.86)]);
const eastSide = roofed(rect(3.63,-21.08,15.82,-15.25), [
  ...along(-18.10,29.89,.962),[.948,0,24.32],[-.94,0,42.09],
]);
const smallEastBay = roofed(rect(-8.72,-16.50,-4.14,-11.89), [
  ...across(-6.62,30.88,1.20),...along(-14.21,30.88,1.343),
]);
const pastorieLink = roofed(rect(-19.80,-15.64,-17.34,-12.07), [[.037,-.009,25.478]]);

// Halfronde kooromloop en afzonderlijke hoge absis onder een halve kegel.
const choir = [12.94, -2.05];
const ambulatoryArc = Array.from({length:39}, (_,i) => {
  const phi = (-90+i*180/38)*Math.PI/180;
  const r = Math.sin(phi) > .56 ? 9.77 + .25*(Math.sin(phi)-.56)/.44 : 9.72;
  return [choir[0]+r*Math.cos(phi),choir[1]+(Math.sin(phi)<0?10.05:10.00)*Math.sin(phi)];
});
const ambulatoryOutline = [[12.47,ambulatoryArc[0][1]],...ambulatoryArc,[12.47,ambulatoryArc.at(-1)[1]]];
const ambulatory = roofed(ambulatoryOutline, [[-.031,0,27.61]]);
const apseRadius = 7.24;
const apseOutline = [
  [12.40,choir[1]-apseRadius],...Array.from({length:31},(_,i) => {
    const a = (-90+i*6)*Math.PI/180;
    return [choir[0]+apseRadius*Math.cos(a),choir[1]+apseRadius*Math.sin(a)];
  }),[12.40,choir[1]+apseRadius],
];
const apse = hull([...ring3(apseOutline,base),...ring3(apseOutline,z(32.45)),
  [...choir,z(40.37)],[12.40,choir[1],z(40.37)]]);
const apseEastJoint = roofed(rect(9.71,-12.10,13.12,-6.87), [[.018,.98,39.88]]);
const apseWestJoint = roofed(rect(11.45,3.98,13.14,8.11), [[0,-.98,38.67]]);

// De doorlopende voorhal ligt onder een lessenaarsdak met een hoge middenkruin.
const porchFront = -25.63;
const porch = roofed(rect(porchFront,-12.14,-21.76,8.14), [[.328,0,34.80]]);
const porchCentre = roofed(rect(-26.09,-4.50,-21.77,.67), [
  ...along(-1.93,29.12,.91),[.39,0,39.17],
]);

function opening([u,v],[nx,ny],w,sill,apex,depth,curve=w/2) {
  const half = w/2;
  const section = (d,drop) => [[-half,sill],[half,sill],...Array.from({length:15},(_,i) => {
    const a = i*Math.PI/14;
    return [half*Math.cos(a),apex-curve+curve*Math.sin(a)-drop];
  })].map(([t,h]) => [u+nx*d-ny*t,v+ny*d+nx*t,z(h)]);
  return hull([...section(.37,-.43),...section(0,0),...section(-depth,1.39*depth)]);
}
function openArch([u,v],[nx,ny],w,top,depth) {
  const half = w/2;
  const spring = top-half*1.12-.46;
  const profile = [[-half,base-1],[half,base-1],[half,z(spring)],
    [half*.58,z(top-half*.65)], [0,z(top)],[-half*.58,z(top-half*.65)],[-half,z(spring)]];
  return hull([.19,-depth].flatMap(d=>profile.map(([t,h])=>[u+nx*d-ny*t,v+ny*d+nx*t,h])));
}
function beltPier([u,v],[nx,ny],w,depth,shoulder,cap) {
  const edge=(d,h)=>[-w/2,w/2].map(t=>[u+nx*d-ny*t,v+ny*d+nx*t,h]);
  return hull([...edge(-.23,base),...edge(depth,base),...edge(depth,z(shoulder)),...edge(-.23,z(cap))]);
}

const front=[-1,0],back=[1,0],left=[0,1],right=[0,-1];
const openings = [
  opening([-21.85,-1.92],front,5.63,27.93,33.48,.61,2.38),
  opening([-21.85,-1.92],front,1.71,35.04,38.03,.39,.86),
  openArch([-26.09,-1.93],front,2.78,26.65,4.37),
  ...[-10.37,-7.38,-4.66,.77,3.50,6.51].map(v=>openArch([porchFront,v],front,1.71,25.39,3.98)),
  openArch([-23.92,8.14],left,1.75,25.44,1.04),
  openArch([-23.95,-12.14],right,1.75,25.44,1.04),
];
for (const [site,normal] of [[[-9.15,tower[1]],front],[[-4.27,tower[1]],back],[[tower[0],12.43],left],[[tower[0],7.53],right]]) {
  for (const t of [-1.17,0,1.17]) openings.push(opening(
    [site[0]-normal[1]*t,site[1]+normal[0]*t],normal,.81,47.02,49.19,.47,.29));
}
for (const h of [32.44,37.88,42.52]) {
  openings.push(opening([-9.15,tower[1]],front,.87,h,h+2.42,.34,.45));
  openings.push(opening([tower[0],12.43],left,.87,h,h+2.42,.34,.45));
}
for (const u of [-18.55,-14.53,-10.51,-6.49,9.93]) {
  for (const [v,normal] of [[-8.92,right],[4.96,left]]) {
    openings.push(opening([u,v],normal,2.14,30.41,32.87,.47,1.07));
  }
}
for (const u of [-19.15,-15.14,-11.08]) {
  for (const [v,normal] of [[-12.14,right],[8.15,left]]) {
    openings.push(opening([u,v],normal,1.40,24.05,27.08,.40,.70));
  }
}
for (const [v,normal] of [[12.60,left],[-16.41,right]]) {
  openings.push(opening([1.92,v],normal,2.07,29.86,35.26,.49,1.04));
}
for (const s of [-1,1]) {
  for (const t of [29,56,81]) {
    const a=s*t*Math.PI/180;
    const nx=Math.cos(a),ny=Math.sin(a);
    openings.push(opening([choir[0]+apseRadius*nx,choir[1]+apseRadius*ny],
      [nx,ny],1.27,28.28,31.54,.47,.64));
  }
}
for (const t of [-63,-36,-8,20,48,70]) {
  const a=t*Math.PI/180;
  const nx=Math.cos(a),ny=Math.sin(a);
  openings.push(opening([choir[0]+9.72*nx,choir[1]+10.02*ny],
    [nx,ny],1.04,23.53,26.11,.40,.52));
}
const braces = [-16.59,-12.64,-8.63].flatMap(u=>[
  beltPier([u,8.15],left,.93,.35,27.40,28.37),
  beltPier([u,-12.14],right,.93,.32,27.41,28.38),
]);
const church = union([nave,transept,westAisle,eastAisle,backWestAisle,backEastAisle,
  eastSide,smallEastBay,pastorieLink,ambulatory,apse,apseEastJoint,apseWestJoint,porch,porchCentre,
  towerFace,towerCornice,towerSpire,...braces]).subtract(union(openings)).simplify(.004);
const overhangs = downFaces(church,base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || overhangs.length > 0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, overhang ${JSON.stringify(overhangs)}`);
}
const bag = "NL.IMBAG.Pand.0866100000005821";
await writeLandmark({
  slug, base, nodes: [["building:kerk",church]],
  catalog: {
    name: "Sint-Willibrorduskerk", origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-26,1],[-26,13],[0,-19],[19,-16],[24,-9],[25,0],[24,8],[12,17],[-1,17],[-12,16]],
    replacesBuildings: [bag],
    description: "Neoromaanse kruisbasiliek met een hoge vierkante torenspits, open voorhal en halfronde kooromloop.",
    realWorld: {groundNapM:groundNap,naveRidgeNapM:naveRidge,crossingRidgeNapM:crossingRidge,
      towerTipNapM:towerTop,towerCentreLocalMetres:tower},
    sources: [
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/513711",
      "https://commons.wikimedia.org/wiki/Category:Sint-Willibrorduskerk_(Waalre)",
      "https://www.bhic.nl/ontdekken/verhalen/de-h-willibrorduskerk-in-waalre",
    ],
  },
});
