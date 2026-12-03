// Grote of Sint-Nicolaaskerk, Monnickendam: drie hallenkappen en westtoren.
import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-nicolaaskerk-monnickendam';
const origin = [130905, 496614];
const angle = 2.04 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .585;
const base = -.74;
const z = nap => nap - groundNap;
const outline = [
  [14.32,19.71], [14.35,20.2], [-2.19,19.76], [-2.2,20.05], [-7.04,20.34],
  [-7.4,14.37], [-11.57,14.32], [-11.58,15.42], [-12.58,15.41], [-12.56,14.31],
  [-16.35,14.27], [-16.37,15.37], [-17.36,15.36], [-17.34,14.26], [-21.19,14.22],
  [-21.21,15.31], [-22.2,15.3], [-22.18,14.2], [-25.77,14.16], [-25.79,15.26],
  [-26.78,15.25], [-26.76,14.15], [-30.65,14.11], [-30.66,15.21], [-31.66,15.2],
  [-31.5,5.81], [-32.2,5.24], [-32.45,5.6], [-33.54,5.7], [-34.37,5.01],
  [-34.45,4.18], [-40.08,4.74], [-39.97,5.84], [-41.58,5.99], [-41.69,4.9],
  [-43.04,4.73], [-43.19,3.14], [-42.2,3.04], [-42.38,1.25], [-41.72,0.73],
  [-42,-2.03], [-42.74,-2.41], [-42.91,-4.11], [-43.9,-4.02], [-44.06,-5.62],
  [-42.76,-6.05], [-42.86,-7.12], [-41.28,-7.28], [-41.17,-6.2], [-32.71,-7.04],
  [-33.26,-17.53], [-32.17,-17.5], [-32.2,-16.4], [-28.37,-16.28], [-28.32,-17.38],
  [-27.32,-17.33], [-27.37,-16.24], [-23.56,-16], [-23.49,-17.1], [-22.5,-17.04],
  [-22.56,-15.96], [-18.67,-15.87], [-18.65,-16.97], [-17.65,-16.95], [-17.67,-15.85],
  [-13.77,-15.77], [-13.75,-16.87], [-12.75,-16.85], [-12.77,-15.75], [-8.91,-15.72],
  [-8.9,-16.82], [-7.9,-16.81], [-7.91,-15.71], [-4,-15.68], [-3.99,-16.78],
  [-2.99,-16.77], [-3,-15.69], [0.8,-15.76], [0.78,-16.86], [1.78,-16.87],
  [1.8,-15.78], [7.55,-15.88], [7.5,-19.6], [13.96,-19.55], [13.92,-22.75],
  [20.08,-22.72], [19.98,-15.92], [25.95,-15.9], [25.93,-17.01], [26.93,-17.03],
  [26.95,-15.93], [31.64,-16.08], [31.6,-17.18], [32.6,-17.21], [32.63,-16.11],
  [33.74,-16.11], [33.74,-15.11], [32.63,-15.11], [32.62,-7.14], [34.43,-8.34],
  [35.11,-7.46], [33.25,-6.16], [35.78,-3.89], [37.26,-4.41], [37.6,-3.47],
  [36.03,-2.93], [35.98,0.58], [37.4,1.16], [37.02,2.14], [35.7,1.52],
  [32.83,4.35], [32.45,13.05], [33.55,13.1], [33.51,14.09], [32.41,14.04],
  [32.42,15.15], [31.28,15.16], [31.27,14.05], [26.17,14.08], [26.18,15.23],
  [25.54,15.23], [25.73,19.18],
];
const footprint = prism(outline, base, z(26));

function roof([x0, y0, x1, y1], planes) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -z(c) / n);
  }, footprint.intersect(box(x0, y0, base - .1, x1, y1, z(26))));
}

const northPlanes = [[.0004, 1.5742, 5.8983], [-.0027, -1.58, 34.9565]];
const middlePlanes = [[-.0034, 1.5115, 22.9007], [-.004, -1.581, 19.8302]];
const southPlanes = [[-.0078, 1.8151, 41.0837], [-.0017, -1.4943, 3.5052]];
const hallRoofs = [
  roof([-31.80, 4.85, -7.49, 15.46], northPlanes),
  roof([-7.60, 4.85, 25.40, 14.49], northPlanes),
  roof([25.35, 4.85, 33.65, 15.33], northPlanes),
  roof([-32.28, -5.99, 31.0, 3.99], middlePlanes),
  roof([30.75, -7.0, 37.73, 4.88], [
    ...middlePlanes, [-1.1223,-.947,53.9618], [-.9872,1.065,52.2357], [-1.4523,.0536,65.1055],
  ]),
  roof([-33.4, -17.63, 7.64, -7.13], southPlanes),
  roof([7.47, -16.08, 25.90, -7.13], southPlanes),
  roof([25.81, -17.26, 34.0, -7.13], southPlanes),
  roof([-32.55, -7.40, 32.98, -5.65], [[.0015,.2316,15.3865]]),
  roof([-32.35, 3.23, 33.12, 4.98], [[-.0017,.197,12.8279]]),
];

const annexRoofs = [
  roof([-7.55,14.22,-1.84,20.44], [[1.6646,-.0647,19.5478],[-1.6479,.0215,3.2893]]),
  roof([-2.28,14.20,8.64,20.19], [[1.4078,-.0466,10.6966],[-1.404,.0061,18.5996]]),
  roof([8.46,14.30,14.59,20.25], [[1.5649,-.143,-4.3733],[-1.7951,.0754,30.2538]]),
  roof([13.99,13.98,26.24,19.78], [[-.0065,-.1376,5.9421]]),
  roof([7.41,-19.67,14.08,-15.60], [[.0047,.5432,14.4273]]),
  roof([13.84,-22.92,20.2,-15.63], [[1.4037,-.0114,-12.6936],[-1.4248,.0002,36.0376]]),
];

// De westtoren staat 5,14 graden gedraaid ten opzichte van de drie nokken.
const towerX = -37.06;
const towerY = -.96;
const towerAngle = -5.14 * Math.PI / 180;
const towerCos = Math.cos(towerAngle);
const towerSin = Math.sin(towerAngle);
function towerPoint(x, y) {
  return [towerX + x * towerCos - y * towerSin, towerY + x * towerSin + y * towerCos];
}
const towerRing = (hx, hy, height) => ring3(
  [[-hx,-hy],[hx,-hy],[hx,hy],[-hx,hy]].map(([x,y])=>towerPoint(x,y)), z(height),
);
function towerLoft(sections) {
  return union(sections.slice(1).map((next, i) => hull([
    ...towerRing(...sections[i]), ...towerRing(...next),
  ])));
}
const towerBase = towerLoft([[5.7,5.61,groundNap+base],[5.47,5.4,2.4],[5.12,5.12,21.8]]);
const bellStage = towerLoft([[4.97,4.96,21.1],[4.92,4.91,38.50]]);
const sillBands = [
  towerLoft([[5.13,5.13,20.50],[5.54,5.50,21.19],[5.45,5.43,21.61],[5.02,5.02,21.92]]),
  towerLoft([[4.92,4.91,37.88],[5.26,5.24,38.47],[5.27,5.25,39.16],[4.73,4.71,39.64]]),
];
const towerSpire = towerLoft([
  [4.67,4.65,39.20],[4.46,4.44,40.16],[3.07,3.06,42.80],
  [1.73,1.72,47.78],[.52,.52,53.64],[.09,.09,55.66],
]);

function towerPier(x, y) {
  const section = (half, height) => ring3(
    [[x-half,y-half],[x+half,y-half],[x+half,y+half],[x-half,y+half]]
      .map(([u,v])=>towerPoint(u,v)), z(height),
  );
  return hull([...section(.63, groundNap+base),...section(.55,10.1),...section(.44,20.50)]);
}
const cornerPiers = [[-5.22,-4.76],[-5.22,4.76],[4.9,-4.83],[4.9,4.83]].map(([x,y])=>towerPier(x,y));

const ruiter = [7.77, -.87];
const bellRing = (r, height) => ring3(circle(ruiter, r, 8, Math.PI/8), z(height));
const lantern = [
  hull([...bellRing(1.34,18.3),...bellRing(1.42,22.85),...bellRing(1.61,23.36)]),
  hull([...bellRing(1.30,23.12),...bellRing(1.16,26.33)]),
  hull([...bellRing(1.15,26.11),...bellRing(1.37,26.54),...bellRing(1.21,26.93)]),
  hull([...bellRing(1.12,26.66),...bellRing(.91,27.23),...bellRing(.49,28.13),...bellRing(.22,28.86)]),
];

const wall = (x,y,nx,ny) => (u,d) => [x+nx*d-ny*u, y+ny*d+nx*u];
const towerWall = (x,y,angle) => (u,d) => towerPoint(
  x + d*Math.cos(angle) - u*Math.sin(angle), y + d*Math.sin(angle) + u*Math.cos(angle),
);
function lintelAt(project, shape, depth, outside) {
  const section = (d,drop) => shape.map(([u,h],i)=>[...project(u,d),z(h-(i>=2?drop:0))]);
  return hull([...section(outside,-outside-.1),...section(-depth,depth+.12)]);
}
function arch(project, width, sill, shoulder, head, depth, outside=.58) {
  const r = width / 2;
  const shape = [[-r,sill],[r,sill],[r,shoulder],[.56*r,head-.38*(head-shoulder)],
    [0,head],[-.56*r,head-.38*(head-shoulder)],[-r,shoulder]];
  return lintelAt(project,shape,depth,outside);
}
function oculus(project,height,radius,depth) {
  const shape = (d,shift) => Array.from({length:14},(_,i)=>{
    const a=2*Math.PI*i/14;
    return [...project(radius*Math.cos(a),d),z(height+radius*Math.sin(a)-Math.max(0,Math.sin(a))*shift)];
  });
  return hull([...shape(.6,-.68),...shape(-depth,depth+.1)]);
}

const naveNiches = [];
for (const x of [-29.13,-24.29,-19.55,-14.72,-9.88,-4.95,-.61,23.16,28.90]) {
  const y = x < -20 ? -16.15 : -15.85;
  naveNiches.push(arch(wall(x,y,0,-1),2.87,3.29,9.91,12.02,.52));
}
for (const x of [-29.07,-24.24,-19.5,-14.68,-9.86,28.87]) {
  const y = x>20?14.12:14.26;
  naveNiches.push(arch(wall(x,y,0,1),2.90,3.31,9.52,11.99,.53));
}
naveNiches.push(
  arch(wall(32.62,-11.25,1,0),3.12,3.92,11.37,14.60,.53),
  arch(wall(32.44,9.14,1,0),3.05,3.84,11.35,14.59,.48),
  arch(wall(36.03,-1.13,1,0),2.55,3.87,9.70,11.88,.45),
  arch(wall(-32.68,-11.52,-1,0),2.76,3.51,9.11,12.13,.53),
  arch(wall(-31.61,9.1,-1,0),2.76,3.51,9.31,12.24,.53),
  arch(wall(-4.42,20.14,0,1),1.96,.41,3.48,4.62,.45),
  arch(wall(11.62,20.10,0,1),1.98,.41,3.56,4.67,.43),
  arch(wall(16.99,-22.73,0,-1),1.93,.40,3.12,4.63,.37),
  oculus(wall(3.08,19.93,0,1),11.10,.83,.3),
);
for (const x of [1.1,3.1,5.05]) {
  naveNiches.push(arch(wall(x,19.93,0,1),1.1,3.75,5.27,5.44,.30));
  naveNiches.push(arch(wall(x,19.93,0,1),1.03,6.70,8.36,8.55,.28));
}
naveNiches.push(arch(wall(3.1,19.93,0,1),1.36,.40,2.44,2.78,.40));

const towerNiches = [
  arch(towerWall(-5.45,0,Math.PI),2.42,.28,4.52,5.59,.68),
  arch(towerWall(-5.31,0,Math.PI),2.96,6.17,13.64,16.23,.62),
];
for (const a of [0,Math.PI/2,Math.PI,3*Math.PI/2]) {
  const nx=Math.cos(a),ny=Math.sin(a);
  for (const k of [-2.7,0,2.7]) {
    const f=towerWall(4.91*nx-k*ny,4.91*ny+k*nx,a);
    towerNiches.push(arch(f, k===0?2.16:1.55, k===0?23.03:24.11,34.06,36.26,.59));
  }
  for(const k of [-2.74,2.74]) {
    const f=towerWall(5.15*nx-k*ny,5.15*ny+k*nx,a);
    towerNiches.push(arch(f,1.30,10.85,17.80,19.34,.40));
  }
  const f=wall(ruiter[0]+1.02*nx,ruiter[1]+1.02*ny,nx,ny);
  towerNiches.push(arch(f,.75,24.02,25.39,26.08,.40));
}

const silhouette = union([
  prism(outline,base,z(3.18)), ...hallRoofs, ...annexRoofs,
  towerBase,bellStage,...sillBands,towerSpire,...cornerPiers,...lantern,
]);
const landmark = silhouette.subtract(union([...naveNiches,...towerNiches]));
const parts = landmark.decompose();
if (landmark.status() !== 'NoError' || parts.length !== 1 || landmark.genus() !== 0) {
  throw Error(JSON.stringify({g:landmark.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep = downFaces(landmark,base);
if (steep.length) throw Error(JSON.stringify(steep));

await writeLandmark({
  slug, base, nodes: [['building:kerk',landmark]],
  catalog: {
    name: 'Sint Nicolaaskerk (Monnickendam)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-46,-5],[-46,3],[-37,-9],[-36,7],[-34,-16],[-26,-19],[-21,-18],
      [-13,-18],[-7,-18],[-1,-18],[5,-18],[10,-21],[16,-24],[22,-23],[26,-18],[32,-19],
      [36,-13],[38,-8],[40,-2],[39,4],[36,9],[35,14],[32,17],[26,22],[19,22],
      [11,22],[4,23],[-3,22],[-10,17],[-16,17],[-24,17],[-31,17]],
    replacesBuildings: ['NL.IMBAG.Pand.0852100000003846'],
    description: 'Grote Kerk met drie evenwijdige hallenkappen, driezijdig koor, dakruiter met galmnissen en vierkante laatgotische westtoren.',
    realWorld: {
      nationalMonument: 30026, construction: 'vanaf vroege vijftiende eeuw tot 1644', bagFootprintM2: 2379.15,
      groundNapM:groundNap, churchRoofRidgesNapM:[20.62,21.51,20.45], towerCopingNapM:39.16,
      towerRoofTipNapM:55.66, ahnHighestTowerReturnNapM:57.53, roofTurretTopNapM:28.86,
    },
    sources: [
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/30026',
      'https://www.grotekerkmonnickendam.nl/Bezoek-de-Grote-Kerk/Historie.html',
      'https://commons.wikimedia.org/wiki/Category:Grote_of_Sint-Nicolaaskerk,_Monnickendam',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0852100000003846',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
