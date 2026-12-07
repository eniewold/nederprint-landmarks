import { Manifold, downFaces, hull, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-augustinuskerk-middelburg';
const origin = [31877, 391937];
const groundNap = 2.79;
const base = -.72;
const relative = nap => nap - groundNap;

const walls = [[-7.73,-12.32],[-7.57,-12.65],[6.46,-12.96],[6.62,12.48],
  [1.38,12.79],[.94,12.19],[-1.63,12.22],[-2.09,12.85],[-7.37,12.71]];
const wallCornice = [[-7.88,-13.02],[6.70,-13.26],[6.90,12.75],[1.55,13.07],
  [1.04,12.53],[-1.77,12.55],[-2.15,13.19],[-7.63,13.02]];
const roofOutline = [[-7.75,-12.97],[6.52,-13.07],[6.68,12.52],[5.50,12.76],[-7.43,12.79]];
const roofPlanes = [[-.886,.004,24.796],[.933,-.006,26.172],
  [-.014,-.003,23.337],[.009,.982,31.495],[-.022,-.913,30.737]];
const roof = roofPlanes.reduce((mesh, [a,b,c]) => {
  const scale = Math.hypot(a,b,1);
  return mesh.trimByPlane([a/scale,b/scale,-1/scale],-relative(c)/scale);
},prism(roofOutline,relative(19.05),relative(25)));

function moulding(inner, outer, start, top) {
  return hull([...inner.map(([x,y])=>[x,y,relative(start)]),
    ...outer.map(([x,y])=>[x,y,relative(top-.19)]),
    ...outer.map(([x,y])=>[x,y,relative(top)])]);
}

function panel(x, y, tx, ty, ix, iy, width, lo, hi, depth, arch = true) {
  const r = width / 2;
  const ring = arch
    ? [[-r,lo],[r,lo],[r,hi-r],[.86*r,hi-.49*r],[.5*r,hi-.14*r],
      [0,hi],[-.5*r,hi-.14*r],[-.86*r,hi-.49*r],[-r,hi-r]]
    : [[-r,lo],[r,lo],[r,hi],[-r,hi]];
  return hull(ring.flatMap(([u,z], i) => [-.26,depth].map(d =>
    [x + u*tx + d*ix,y + u*ty + d*iy,relative(i < 2 ? z : z - 1.16*(d+.26))])));
}

const body = prism(walls,base,relative(19.28));
const cornice = moulding([[-7.10,-11.89],[6.24,-12.39],[6.36,11.86],[-7.02,11.86]],
  [[-7.97,-13.06],[6.76,-13.30],[6.93,12.77],[-7.66,13.09]],17.68,19.42);
const lowerTrim = prism(wallCornice,base,relative(4.79));
const portal = prism(rect(-2.51,11.86,1.79,13.14),base,relative(10.03));
const upperFrame = moulding(rect(-2.42,12.01,1.68,13.01),rect(-2.50,12.02,1.78,13.32),9.11,10.03);
const exteriorArchFrame = hull([[-2.01,12.00],[1.35,12.00],[1.35,13.04],[-2.01,13.04]].flatMap(([x,y])=>
  [[x,y,relative(9.89)],[x,y,relative(14.86 - Math.abs(x+.33)*.50)]]));
const stairs = union([
  prism(rect(-2.64,12.27,1.94,14.18),base,relative(3.21)),
  prism(rect(-2.53,12.25,1.83,13.92),base,relative(3.48)),
  prism(rect(-2.44,12.21,1.74,13.66),base,relative(3.74)),
]);
const westernPilaster = prism([[-7.58,10.91],[-7.34,10.91],[-7.26,12.61],[-7.55,12.66]],base,relative(18.91));

const openings = [
  panel(-.35,13.14,1,0,0,-1,2.24,3.83,8.64,.52),
  panel(-.33,13.04,1,0,0,-1,2.38,10.28,15.08,.46),
];
for (const y of [7.28,1.69,-3.90,-9.41]) {
  const x = -7.73 + .36*(y+12.32)/25.03;
  openings.push(panel(x,y,0,1,1,0,2.58,5.25,16.33,.56));
}
for (const y of [6.91,1.43,-4.06,-9.21]) {
  const x = 6.46 + .16*(y+12.96)/25.44;
  openings.push(panel(x,y,0,1,-1,0,2.40,6.11,15.52,.38));
}

const detailedChurch = union([body,roof,cornice,lowerTrim,portal,upperFrame,exteriorArchFrame,
  stairs,westernPilaster]).subtract(union(openings));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus:church.genus(),
    parts:church.decompose().map(part=>part.boundingBox())}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Sint-Augustinuskerk (Middelburg)', origin, xAxis:[1,0], groundOffsetMetres:0,
  groundSamplePoints:[[-7.97,13.95],[-6.05,14.18],[-3.72,14.37],[3.58,14.21],[5.27,13.92],[7.49,13.80],
    [-8.84,10.4],[-8.93,6.9],[-8.85,3.4],[-9.01,.2],[-9.10,-3.5],[-9.22,-7.2],[-9.33,-11.65]],
  replacesBuildings:['NL.IMBAG.Pand.0687100000028453'],
  description:'Achttiende-eeuwse Oud-Katholieke zaalkerk, voorheen luthers, met breed afgeplat schilddak, omlopende kroonlijst, barok portaal en hoge rondboogvensters.',
  realWorld:{address:'Zuidsingel 70, Middelburg',year:1742,monument:29713,groundNapM:groundNap,bagFootprintM2:355.70,
    pdokRoofNapM:23.40,ahnRoofNapM:23.58},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/29713',
    'https://middelburg.oudkatholiek.nl/st-augustinuskerk/verhuur/','https://www.uitinmiddelburg.nl/zien-en-doen-kaart',
    'https://luthermuseum.nl/luthers/gemeenschap/middelburg',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0687100000028453','https://www.ahn.nl/ahn-viewer'],
}});
