// Sint-Victorkerk aan de Dorpsstraat in Obdam.
import { box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-victorkerk-obdam';
const origin = [122681, 521066];
const angle = -42.57 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -1.05;
const base = -1.32;
const z = nap => nap - groundNap;
const outline = [
  [-7.99,-9.63],[15.23,-9.78],[15.32,-8.40],[18.29,-8.32],[18.32,-8.86],
  [18.88,-8.82],[19.29,-7.88],[18.93,-7.86],[18.96,-4.69],[19.35,-4.14],
  [18.84,-3.68],[20.06,-2.14],[20.99,-1.55],[20.25,-1.29],[20.77,1.39],
  [20.21,1.15],[18.80,3.00],[19.27,3.62],[18.80,3.98],[18.67,7.58],[19.35,8.16],
  [12.10,8.11],[12.24,8.72],[11.33,8.75],[11.27,10.08],[2.37,10.04],
  [2.35,7.85],[-.11,7.91],[0,8.34],[-.66,8.31],[-.65,7.90],[-3.96,7.87],
  [-4.02,8.40],[-4.61,8.41],[-4.68,7.86],[-8.08,8.03],[-8.11,8.38],
  [-8.54,7.87],[-12.17,8.08],[-12.54,8.45],[-12.61,7.93],[-15.99,7.99],
  [-15.91,8.42],[-16.51,8.45],[-16.59,7.87],[-17.06,7.90],[-16.68,6.85],
  [-17.97,5.33],[-17.40,2.75],[-19.14,3.62],[-19.93,2.82],[-22.12,3.44],
  [-22.08,2.78],[-22.78,2.79],[-22.80,2.12],[-22.07,2.08],[-22.01,-2.59],
  [-22.66,-2.67],[-22.65,-3.33],[-21.95,-3.42],[-21.95,-4.02],[-21.34,-3.97],
  [-21.29,-3.37],[-18.32,-3.40],[-18.29,-4.55],[-17.27,-4.49],[-18.10,-5.57],
  [-18.08,-6.60],[-16.33,-9.01],[-15.86,-9.02],[-15.90,-8.61],[-12.35,-8.60],
  [-12.30,-9.08],[-11.85,-8.52],[-8.51,-8.53],
];
const footprint = prism(outline, base, z(46));

function roof([x0, y0, x1, y1], planes, mask = footprint) {
  return planes.reduce((mesh, [a, b, c]) => {
    const length = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / length, b / length, -1 / length], -z(c) / length);
  }, mask.intersect(box(x0, y0, base - .1, x1, y1, z(46))));
}

const axialRoof = [[-.007, 1.342, 17.322], [.006, -1.332, 16.701]];
const nave = roof([-17.90,-4.63,9.20,4.24], axialRoof);
const choir = roof([7.98,-4.74,21.02,4.47], [
  ...axialRoof, [-1.352,-.044,38.757], [-1.077,.836,34.683], [-1.038,-.849,33.673],
]);
const transept = roof([2.02,-8.94,13.08,8.25], [[1.351,0,6.315],[-1.364,.002,27.875]]);
const aisles = [
  roof([-18.25,-9.77,4.55,-4.24],[[-.001,.520,9.628]]),
  roof([-18.25,4.02,4.08,8.47],[[.004,-.511,9.332]]),
];
for (const [cx, side, y0, y1] of [
  [-10.30,1,4.42,8.47],[-2.28,1,5.65,8.44],[-10.28,-1,-9.09,-5.51],[-2.28,-1,-8.59,-5.77],
]) {
  const peak = 7.30;
  aisles.push(roof([cx-2.37,y0,cx+2.35,y1], [
    [.947,0,peak-.947*cx],[-.947,0,peak+.947*cx],
  ]));
}
const lowRoofs = [
  roof([12.00,-8.88,19.37,-4.06],[[-.021,.946,13.470],[-.008,-.909,1.796],[-.951,-.025,23.123]]),
  roof([12.06,4.14,19.40,8.47],[[0,-.938,12.753],[.004,.921,1.916],[-.935,.02,22.835]]),
  roof([7.63,-9.81,18.75,-6.61],[[-.016,.003,3.878]]),
  roof([-9.04,-9.81,2.52,-8.43],[[-.002,.106,3.343]]),
  roof([2.35,7.70,7.94,10.1],[[.008,-.050,2.062]]),
  roof([7.86,8.02,12.25,10.11],[[.003,-.028,2.633]]),
];

const tx = -19.08, ty = -.30;
function square(cx,cy,hx,hy,height) {
  return ring3(rect(cx-hx,cy-hy,cx+hx,cy+hy), z(height));
}
function octagon(cx,cy,hx,hy,cut,height) {
  return ring3([
    [cx+hx,cy+hy-cut],[cx+hx-cut,cy+hy],[cx-hx+cut,cy+hy],[cx-hx,cy+hy-cut],
    [cx-hx,cy-hy+cut],[cx-hx+cut,cy-hy],[cx+hx-cut,cy-hy],[cx+hx,cy-hy+cut],
  ], z(height));
}
const tower = hull([
  ...square(tx,ty,3.00,2.91,groundNap+base),...square(tx,ty,2.93,2.81,10.45),
  ...square(tx,ty,2.88,2.79,25.64),
]);
function cornice(height, projection) {
  return hull([
    ...square(tx,ty,2.84,2.76,height-projection-.07),
    ...square(tx,ty,2.89+projection,2.81+projection,height),
    ...square(tx,ty,2.89+projection,2.81+projection,height+.24),
  ]);
}
const crown = hull([
  ...square(tx,ty,2.87,2.78,25.03),...square(tx,ty,3.14,3.06,25.38),
  ...square(tx,ty,3.14,3.06,26.77),
]);
const spire = hull([
  ...octagon(tx,ty,2.31,2.12,.70,26.48),
  ...octagon(tx,ty,1.23,1.11,.36,34.48),
  ...octagon(tx,ty,.53,.48,.15,40.58),
  [-19.12,-.26,z(43.40)],
]);
const finials = [];
for (const [x,y] of [[-21.70,-2.83],[-21.70,2.25],[-16.44,-2.83],[-16.44,2.25]]) {
  finials.push(hull([
    ...square(x,y,.48,.48,26.08),...square(x,y,.46,.46,27.01),[x,y,z(28.55)],
  ]));
}
const turrets = [];
for (const [x,y,r,tip] of [[-18.89,2.43,1.23,17.62],[-17.78,-3.69,1.00,13.88]]) {
  const section = (size,height) => ring3(circle([x,y],size,8,Math.PI/8),z(height));
  turrets.push(hull([
    ...section(r,groundNap+base),...section(r,tip-3.63),...section(r+.09,tip-3.43),
    [x,y,z(tip)],
  ]));
}
const portal = hull([
  ...square(-22.07,ty,.86,1.83,groundNap+base),
  ...square(-22.04,ty,.82,1.83,4.03),
  [-22.85,ty,z(6.11)],[-21.20,ty,z(6.11)],
]);
const piers = [];
for (const [x,y] of [[-21.92,-3.29],[-21.94,2.67],[-16.29,-3.32],[-16.24,2.65]]) {
  piers.push(hull([
    ...square(x,y,.50,.53,groundNap+base),
    ...square(x,y,.49,.50,10.10),
    ...square(x,y,.35,.37,11.50),
    ...square(x,y,.32,.34,25.69),
  ]));
}
for (const [x,y,h] of [
  [-16.1,-8.56,5.0],[-12.25,-8.59,5.07],[-8.54,-8.34,5.10],[-4.44,-8.33,5.15],
  [-.33,-8.26,5.22],[-16.16,7.92,5.02],[-12.33,7.95,5.06],[-8.25,7.86,5.12],
  [-4.32,7.86,5.11],[-.37,7.89,5.09],[3.91,-8.92,10.96],[12.12,-8.47,11.17],
  [3.88,8.02,11.48],[12.06,8.03,11.53],[18.68,-4.31,10.92],[18.58,3.56,10.96],
  [20.10,-1.78,11.20],[20.04,1.13,11.15],
]) {
  piers.push(hull([
    ...square(x,y,.51,.51,groundNap+base),...square(x,y,.49,.48,h-1.11),
    ...square(x,y,.28,.29,h),
  ]));
}

function facade(x,y,nx,ny) {
  return (u,d) => [x - ny*u + nx*d, y + nx*u + ny*d];
}
function arched(at,width,sill,spring,rise,depth) {
  const r = width/2;
  const contour = [[-r,sill],[r,sill],...Array.from({ length: 7 },(_,i) => [
    r*Math.cos(i*Math.PI/6), spring+rise*Math.sin(i*Math.PI/6),
  ])];
  const section = (d,drop) => contour.map(([u,h],i) => [...at(u,d),z(h-(i>=2 ? drop : 0))]);
  return hull([...section(.37,-.43),...section(-depth,depth+.14)]);
}
function roundNiche(at,width,height,depth) {
  return hull([.28,-depth].flatMap(d => Array.from({length: 12},(_,i) => {
    const t = i*Math.PI/6;
    return [...at(width/2*Math.cos(t),d),z(height+width/2*Math.sin(t)-(d<0 ? depth+.39 : 0))];
  })));
}
const cutouts = [arched(facade(-22.91,ty,-1,0),2.43,-.72,2.20,1.28,.61)];
for (const [nx,ny] of [[-1,0],[1,0],[0,-1],[0,1]]) {
  const at = facade(tx+nx*2.88,ty+ny*2.79,nx,ny);
  for (const shift of [-1.12,1.12]) {
    const atOffset = (u,d) => at(u+shift,d);
    cutouts.push(arched(atOffset,1.48,18.28,21.23,.86,.54));
  }
  cutouts.push(roundNiche(at,1.65,23.73,.42));
}
const front = facade(tx-2.95,ty,-1,0);
cutouts.push(roundNiche(front,2.05,15.83,.48));
for (const shift of [-.90,.90]) cutouts.push(arched((u,d)=>front(u+shift,d),.96,6.5,11.37,.59,.40));
for (const [side,wall,eave] of [[1,7.93,4.18],[-1,-8.52,-4.61]]) {
  for (const x of [-14.14,-10.28,-6.32,-2.28,1.56]) {
    cutouts.push(arched(facade(x,wall,0,side),1.71,1.48,3.95,.72,.40));
    for (const dx of [-.82,.82]) {
      cutouts.push(arched(facade(x+dx,eave,0,side),1.10,8.26,10.18,.58,.35));
    }
  }
}
for (const [y,side] of [[8.23,1],[-8.93,-1]]) {
  const at = facade(7.99,y,0,side);
  for (const dx of [-1.49,0,1.49]) cutouts.push(arched((u,d)=>at(u+dx,d),1.10,6.30,11.47,.66,.48));
  cutouts.push(roundNiche(at,2.08,13.52,.47));
}
for (const [x,y,nx,ny] of [
  [15.15,-4.62,0,-1],[15.02,4.40,0,1],[19.36,-2.88,.75,-.66],
  [20.29,-.23,1,-.03],[19.54,2.05,.80,.60],
]) cutouts.push(arched(facade(x,y,nx,ny),1.45,7.05,9.71,.73,.47));
for (const [x,y,side] of [[16.45,-8.34,-1],[15.02,8.13,1],[17.31,8.14,1]]) {
  cutouts.push(arched(facade(x,y,0,side),1.04,1.42,3.72,.52,.33));
}

const dormers = [];
for (const x of [-13.48,-4.60]) {
  for (const side of [-1,1]) {
    const y = side<0 ? -3.25 : 2.98;
    const h = side<0 ? 13.00 : 12.87;
    const near = y-.08*side, far = y-1.55*side;
    dormers.push(hull([
      [x-.62,near,z(h-.50)],[x+.62,near,z(h-.50)], [x-.62,near,z(h+.42)],
      [x+.62,near,z(h+.42)],[x,near,z(h+1.03)],
      [x-.55,far,z(h+.49)],[x+.55,far,z(h+.49)],[x,far,z(h+1.02)],
    ]));
  }
}
const body = union([
  prism(outline,base,z(1.47)),nave,choir,transept,...aisles,...lowRoofs,tower,
  cornice(11.45,.14),cornice(17.91,.17),crown,spire,...finials,...turrets,portal,...piers,...dormers,
]).subtract(union(cutouts));
const parts = body.decompose();
if (body.status() !== 'NoError' || body.genus() !== 0 || parts.length !== 1) {
  throw new Error(JSON.stringify({
    genus: body.genus(), parts: parts.map(part => [part.volume(),part.boundingBox()]),
  }));
}
const steepFaces = downFaces(body,base);
if (steepFaces.length) throw new Error(JSON.stringify(steepFaces));

await writeLandmark({
  slug,base,nodes:[['building:kerk',body]],
  catalog: {
    name: 'Sint-Victorkerk (Obdam)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-25,-5],[-25,0],[-25,5],[-21,7],[-19,9],[-14,10],[-10,10],
      [-5,10],[0,11],[4,12],[9,12],[14,10],[18,10],[22,7],[23,3],[23,-2],
      [22,-6],[19,-10],[13,-11.2],[9,-11.4],[2,-10.8],[-14,-10.3],[-19,-7.8]],
    replacesBuildings: ['NL.IMBAG.Pand.1598100000021544'],
    description: 'Kruisbasiliek van A.C. Bleys met fronttoren in drie geledingen, hoekpinakels, achtkante naaldspits en vijfzijdig koor.',
    realWorld: {
      construction:'1891–1892, A.C. Bleys', protection:'provinciaal monument 5956',
      groundNapM:groundNap,naveRidgeNapM:17.02,towerTipNapM:43.40,bagFootprintM2:690.99,
    },
    sources: [
      'https://sintvictorparochie.nl/geschiedenis-en-interieur-van-de-kerk/',
      'https://raad.koggenland.nl/Documenten/Kerkenvisie-Koggenland.pdf#page=61',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0124.php',
      'https://kerkfotografie.nl/sint-victor-obdam/',
      'https://commons.wikimedia.org/wiki/File:Zuid-oost_gevel_-_Obdam_-_20170563_-_RCE.jpg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1598100000021544',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
