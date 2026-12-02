// Sint Willibrorduskerk in Demen, met de middeleeuwse noordwesttoren.
// +X volgt de schipnok naar het koor, +Y wijst naar de Maasdijk.
import { box, downFaces, hull, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-willibrorduskerk-demen';
const origin = [171815, 425307];
const angle = 0.90 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 7.75;
const base = -0.50;
const nap = (z) => z - groundNap;

function roofed(outline, planes, bottom = base) {
  let solid = prism(outline, bottom, 48);
  for (const [a, b, c] of planes) {
    const length = Math.hypot(a, b, 1);
    solid = solid.trimByPlane([a / length, b / length, -1 / length], -nap(c) / length);
  }
  return solid;
}

function gable(axis, crest, ridge, slope) {
  return axis === 'x'
    ? [[0, slope, ridge - slope * crest], [0, -slope, ridge + slope * crest]]
    : [[slope, 0, ridge - slope * crest], [-slope, 0, ridge + slope * crest]];
}

function hipPlane(a, b, eave, inside, slope) {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  let nx = (a[1] - b[1]) / length;
  let ny = (b[0] - a[0]) / length;
  if (nx * (inside[0] - a[0]) + ny * (inside[1] - a[1]) < 0) { nx = -nx; ny = -ny; }
  return [slope * nx, slope * ny, eave - slope * (nx * a[0] + ny * a[1])];
}

const ridge = 26.46;
const naveRoof = gable('x', 0, ridge, 1.24);
const nave = roofed(rect(-12.72, -5.77, 8.64, 5.80), naveRoof);
const westGable = roofed(rect(-12.91, -5.88, -12.43, 5.65), gable('x', 0, 27.01, 1.30));
const choirOutline = [[8.36,-3.93],[13.74,-3.96],[16.42,-1.23],
  [16.42,1.22],[13.77,3.98],[8.36,4.00]];
const choir = roofed(choirOutline, [
  ...naveRoof,
  ...[1, 2, 3].map((i) => hipPlane(choirOutline[i], choirOutline[i + 1], 21.59, [11,0], 1.42)),
]);

const southSacristy = roofed([[7.84,-8.22],[11.52,-8.22],[11.64,-3.59],[7.89,-3.61]],
  gable('y',9.76,15.23,1.02));
const northSacristy = roofed([[7.54,8.48],[11.46,8.56],[11.57,3.84],[7.55,3.68]],
  gable('y',9.51,15.27,0.98));
const southConnection = roofed(rect(3.90,-8.23,8.02,-5.54), [[0,0.53,15.76]]);
const northVestibule = roofed([[3.87,5.55],[7.54,5.51],[7.54,8.58],[4.26,8.45],[4.26,6.83],[3.87,6.83]],
  [[0,-0.56,16.08]]);
const confessional = roofed(rect(-3.78,-6.42,-1.42,-5.56), gable('y',-2.60,13.43,0.93));

function regularRing(cx, cy, sides, radius, phase = Math.PI / sides) {
  return Array.from({length: sides}, (_,i) => {
    const t = phase + 2 * Math.PI * i / sides;
    return [cx + radius * Math.cos(t), cy + radius * Math.sin(t)];
  });
}

function loft([z0, p0], [z1, p1]) {
  return hull([...p0.map(([x,y])=>[x,y,nap(z0)]), ...p1.map(([x,y])=>[x,y,nap(z1)])]);
}

function spire(cx, cy, sides, shaft, crown, foot, end, phase) {
  const footRing = regularRing(cx, cy, sides, foot, phase);
  const midRing = regularRing(cx, cy, sides, foot * 0.7, phase);
  return union([
    prism(footRing, nap(shaft), nap(crown)+0.04),
    loft([crown, footRing], [crown + 0.27, midRing]),
    loft([crown + 0.26, midRing], [end, [[cx,cy]]]),
  ]);
}

const ridgeTurret = spire(8.24,0,6,25.39,28.01,0.65,33.18);
const organTurrets = [-4.47, 4.46].map((v) =>
  spire(-12.47,v,5,groundNap+base,14.75,0.78,16.76));
const westEntryWall = box(-13.11,-5.32,base,-12.52,5.41,nap(12.54));
const westLanding = box(-13.52,-1.35,base,-12.78,1.36,nap(8.32));

const towerCentre = [-13.84,9.58];
const [tx,ty] = towerCentre;
const towerSquare = (half) => rect(tx-half,ty-half,tx+half,ty+half);
const towerOctagon = (half, cut) => [
  [tx-half+cut,ty-half],[tx+half-cut,ty-half],[tx+half,ty-half+cut],[tx+half,ty+half-cut],
  [tx+half-cut,ty+half],[tx-half+cut,ty+half],[tx-half,ty+half-cut],[tx-half,ty-half+cut],
];
const towerBody = prism(towerSquare(2.84), base, nap(30.06));
const towerCrown = loft([29.43,towerSquare(2.76)],[30.24,towerSquare(3.06)]);
const towerSpire = union([
  loft([30.19,towerSquare(3.02)],[31.50,towerOctagon(2.39,0.47)]),
  loft([31.50,towerOctagon(2.39,0.47)],[33.68,towerOctagon(1.81,0.58)]),
  loft([33.68,towerOctagon(1.81,0.58)],[50.18,[[tx,ty]]]),
]);
const towerEntry = roofed(rect(tx-3.68,ty-1.28,tx-2.55,ty+1.28),gable('x',ty,13.74,1.14));
const towerStep = box(tx-3.94,ty-1.21,base,tx-3.39,ty+1.21,nap(8.22));
const stairTower = spire(-11.82,6.25,8,groundNap+base,22.64,1.00,27.50);

// De steunberen versmallen bij de afzaten. Het eigen dak rust op
// de brede schacht en de verbredende tufstenen lijst loopt schuin.
function facadePier(x,y,dx,dy,width,reach,shoulder) {
  const tangent=[-dy,dx];
  const profile = [[-0.18,base],[reach,base],[reach,nap(11.62)],
    [reach-0.18,nap(12.03)],[reach-0.18,nap(shoulder-0.68)],[-0.14,nap(shoulder)]];
  return hull(profile.flatMap(([offset,z]) => [-width/2,width/2].map((span) =>
    [x+offset*dx+span*tangent[0],y+offset*dy+span*tangent[1],z])));
}
const navePiers = [-11.20,-7.40,-3.51,0.34,4.20,8.39].flatMap((x) =>
  [-1,1].map((s) => facadePier(x,s*5.77,0,s,0.72,0.94,18.55)));
const choirPiers = [[11.75,-3.94,0,-1],[13.84,-3.90,0.42,-0.91],
  [16.36,-1.23,0.91,-0.42],[16.37,1.23,0.91,0.42],[13.86,3.90,0.42,0.91],
  [11.77,3.96,0,1]].map(([x,y,dx,dy])=>facadePier(x,y,dx,dy,0.64,1.0,19.65));
const towerPiers = [-1,1].flatMap((sx) => [-1,1].map((sy) => {
  const dirX = sx * Math.SQRT1_2;
  const dirY = sy * Math.SQRT1_2;
  const centre = [tx + sx * 2.68, ty + sy * 2.68];
  const profile = [[-0.24,base],[0.92,base],[0.92,nap(14.03)],[0.73,nap(14.37)],
    [0.73,nap(20.24)],[0.54,nap(20.57)],[0.54,nap(25.30)],
    [0.37,nap(25.63)],[0.37,nap(28.48)],[-0.22,nap(29.20)]];
  return hull(profile.flatMap(([offset,z]) => [-0.38,0.38].map((span) =>
    [centre[0]+offset*dirX-span*dirY,centre[1]+offset*dirY+span*dirX,z])));
}));

// De vier kleine dakkapellen aan de voet van de torenspits.
const towerDormers = [0,90,180,270].map((rotation) =>
  roofed(rect(-0.67,-2.89,0.67,-1.53),gable('y',0,33.64,1.0),nap(29.95))
    .rotate([0,0,rotation]).translate([tx,ty,0]));

// Nissen krijgen aan hun bovenzijde een schuine dagkant.
function recess(center, tangent, inward, width, sill, head, rise, depth = 0.35) {
  const half = width / 2;
  const profile = [[-half,sill],[half,sill],[half,head-rise],
    [half*0.68,head-rise*0.40],[half*0.35,head-rise*0.14],[0,head],
    [-half*0.35,head-rise*0.14],[-half*0.68,head-rise*0.40],[-half,head-rise]];
  const rim = (offset, bevel) => profile.map(([u,z]) => [
    center[0]+u*tangent[0]+offset*inward[0], center[1]+u*tangent[1]+offset*inward[1],
    nap(z === sill ? sill : z-bevel),
  ]);
  return hull([...rim(-0.17,0), ...rim(depth,(depth+0.17)*1.48)]);
}

function roundRecess(center, tangent, inward, height, radius, depth) {
  function rim(offset, bevel) {
    return Array.from({length: 16}, (_,i) => {
      const t = i * Math.PI / 8;
      const span = radius * Math.cos(t);
      const vertical = Math.sin(t);
      return [center[0]+span*tangent[0]+offset*inward[0],
        center[1]+span*tangent[1]+offset*inward[1],
        nap(height + radius*vertical - bevel*(1+vertical)/2)];
    });
  }
  return hull([...rim(-0.15,0), ...rim(depth,(depth+0.15)*1.48)]);
}

const naveWindows = [-9.27,-5.45,-1.56,2.29,6.08].flatMap((x) => [-1,1].map((s) =>
  recess([x,s*5.77],[1,0],[0,-s],1.66,11.50,17.87,1.34)));
const choirWindows = [];
for (const [i,j,ratios] of [[0,1,[0.25,0.73]],[1,2,[0.53]],[2,3,[0.50]],[3,4,[0.50]],[4,5,[0.26,0.73]]]) {
  const a = choirOutline[i];
  const b = choirOutline[j];
  const len = Math.hypot(b[0]-a[0],b[1]-a[1]);
  const tangent = [(b[0]-a[0])/len,(b[1]-a[1])/len];
  for (const f of ratios) choirWindows.push(recess([a[0]+f*(b[0]-a[0]),a[1]+f*(b[1]-a[1])],
    tangent,[-tangent[1],tangent[0]],1.54,12.03,19.27,1.24));
}
const westWindows = [
  recess([-12.88,0],[0,1],[1,0],2.96,12.67,22.05,1.99,0.38),
  roundRecess([-12.88,0],[0,1],[1,0],24.06,0.60,0.35),
  recess([-13.10,0],[0,1],[1,0],1.78,7.99,12.03,1.15),
];
const towerNiches = [];
for (const [dx,dy] of [[-1,0],[0,-1],[1,0],[0,1]]) {
  const cx = tx + dx*2.84;
  const cy = ty + dy*2.84;
  const tangent = [-dy,dx];
  const inward = [-dx,-dy];
  towerNiches.push(recess([cx,cy],tangent,inward,2.59,14.61,19.35,1.76,0.35));
  const twoBells = dx === 0 && dy === -1 ? [0.49] : [-0.62,0.62];
  for (const offset of twoBells) {
    towerNiches.push(recess([cx+offset*tangent[0],cy+offset*tangent[1]],tangent,inward,
      0.96,20.72,25.07,0.72,0.39));
  }
  towerNiches.push(recess([cx,cy],tangent,inward,1.75,25.80,28.49,1.10,0.16));
  towerNiches.push(roundRecess([cx,cy],tangent,inward,26.99,0.64,0.39));
}
const towerPortal = recess([tx-3.68,ty],[0,1],[1,0],1.29,7.94,12.48,1.04,0.32);
const sacristyWindows = [8.98,10.38].flatMap((x) => [
  recess([x,-8.21],[1,0],[0,1],0.65,9.77,12.54,0.43),
  recess([x,8.50],[1,0],[0,-1],0.61,9.79,12.47,0.39),
]);

const architecture = union([
  nave, westGable, choir, southSacristy, northSacristy, southConnection, northVestibule,
  confessional, ridgeTurret, ...organTurrets, westEntryWall, westLanding, towerBody, towerCrown,
  towerSpire, towerEntry, towerStep, stairTower, ...navePiers, ...choirPiers, ...towerPiers, ...towerDormers,
]);
const model = architecture.subtract(union([
  ...naveWindows, ...choirWindows, ...westWindows, ...towerNiches, towerPortal, ...sacristyWindows,
]));
if (model.status() !== 'NoError' || model.decompose().length !== 1) {
  throw new Error('Ongeldige kerkgeometrie: '+JSON.stringify(
    [model.status(),model.decompose().map(part => [part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model, base);
if (overhangs.length) throw new Error('Steile ondervlakken: ' + JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk-en-toren', model]],
  catalog: {
    name: 'Sint Willibrorduskerk',
    origin, xAxis, groundOffsetMetres: -0.13,
    groundSamplePoints: [[-13,-8],[-8,-8],[0,-8],[17,-4],[18,1]],
    replacesBuildings: ['NL.IMBAG.Pand.0828100001487852'],
    description: 'Neogotische zaalkerk met 5/8-gesloten koor, slanke dakruiter en ommantelde middeleeuwse noordwesttoren aan de voet van de Maasdijk.',
    realWorld: { naveRidgeMetresAboveNap: ridge, towerEaveMetresAboveNap: 30.24,
      towerSpireMetresAboveNap: 50.18, ridgeTurretMetresAboveNap: 33.18 },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/32378',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0828100001487852',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://commons.wikimedia.org/wiki/File:2025_Demen,_Sint-Willibrordtsjerke.jpg',
      'https://commons.wikimedia.org/wiki/File:Overzicht_westgevel_met_kerktoren_-_Demen_-_20348521_-_RCE.jpg',
      'https://commons.wikimedia.org/wiki/File:Overzicht_zuidwestgevel_met_kerktoren_-_Demen_-_20348522_-_RCE.jpg',
      'https://commons.wikimedia.org/wiki/File:WLM_-_23dingenvoormusea_-_kerk_in_Demen_(NB)_aan_de_Maas_(1).jpg',
    ],
  },
});
