import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-zonnemaire';
const origin = [55804,414787];
const angle = 3.435 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.01;
const base = -.54;
const height = nap => nap - groundNap;
const churchBag = 'NL.IMBAG.Pand.1676100000461866';
const towerBag = 'NL.IMBAG.Pand.1676100000428858';
const annexBag = 'NL.IMBAG.Pand.1676100000541207';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(39)));
}

function facade(start, end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const length = Math.hypot(dx, dy);
  return (u, depth) => [start[0] + (u * dx + depth * dy) / length,
    start[1] + (u * dy - depth * dx) / length];
}

function opening(face, centre, profile, depth) {
  return hull(profile.flatMap(([dx, z, header]) => [-depth, .78].map(d =>
    [...face(centre + dx, d), height(z + (header ? 1.24 * d : 0))])));
}

function lintel(face, centre, width, sill, head, depth) {
  const r = width / 2;
  return opening(face, centre, [[-r, sill], [r, sill], [r, head, true], [-r, head, true]], depth);
}

function roundArch(face, centre, width, sill, spring, rise, depth) {
  const r = width / 2;
  const profile = [[-r,sill],[r,sill]];
  for (let i = 0; i <= 8; i++) {
    const theta = i * Math.PI / 8;
    profile.push([r*Math.cos(theta),spring+rise*Math.sin(theta),true]);
  }
  return opening(face,centre,profile,depth);
}

const sideRoof = [[.004,.731,14.903],[.004,-.732,15.524]];
const hall = roofed([[-20.04,-6.17],[-18.78,-6.17],[-18.78,-6.94],[8.20,-6.94],
  [8.20,7.29],[-18.76,7.29],[-18.76,5.70],[-19.32,5.70],[-20.66,2.36],
  [-21.12,.64],[-21.28,-1.05],[-20.04,-3.56]],sideRoof);
const eastGable = roofed(rectangle(7.84,8.35,-6.94,7.29),
  sideRoof.map(([a,b,c])=>[a,b,c+.36]));
const westSouth = roofed([[-26.85,-6.95],[-20.48,-6.94],[-20.48,-6.15],[-19.82,-6.16],
  [-19.60,-3.38],[-19.05,-2.43],[-20.51,2.36],[-22.41,2.37],[-26.85,2.21]],
  [[1.179,.002,37.345],[-1.170,-.001,-18.679],[.008,1.168,13.55],[.001,-1.163,8.24]]);
const westNorth = roofed([[-26.00,1.58],[-21.12,1.55],[-21.12,5.71],[-26.00,5.70]],
  [[1.257,.024,37.38],[-1.196,-.023,-21.052],[.027,-1.311,13.488]]);
const westLink = roofed([[-21.29,1.77],[-19.29,2.29],[-18.61,5.69],[-21.29,5.71]],
  [[-.034,-.009,3.472]]);
const northAnnex = roofed([[-7.16,7.18],[.91,7.18],[1.04,11.54],[-3.03,11.54],
  [-3.07,10.46],[-7.16,10.46]], [[-.005,-.039,4.038]]);

const towerX = -18.72;
const towerY = .34;
const shaftOutline = rectangle(-21.05,-16.39,-2.00,2.68);
const shaft = prism(shaftOutline,base,height(22.58));
function octagon(radius, corner) {
  return [[towerX-radius,towerY-corner],[towerX-corner,towerY-radius],
    [towerX+corner,towerY-radius],[towerX+radius,towerY-corner],
    [towerX+radius,towerY+corner],[towerX+corner,towerY+radius],
    [towerX-corner,towerY+radius],[towerX-radius,towerY+corner]];
}
const spire = hull([
  ...ring3(octagon(2.23,1.04),height(21.86)),
  ...ring3(octagon(2.12,.95),height(23.01)),
  [towerX,towerY,height(35.58)],
]);
const towerFaces = shaftOutline.map((point,index)=>facade(point,shaftOutline[(index+1)%shaftOutline.length]));
const frontals = towerFaces.map((face,index)=>{
  const middle = index%2===0 ? 2.33 : 2.34;
  return hull([
    ...ring3([face(.08,-1.45),face(2*middle-.10,-1.45),
      face(2*middle-.11,-.019),face(.083,-.021)],height(22.24)),
    [...face(middle,-.035),height(27.27)],
    [...face(middle+.009,-1.28),height(26.72)],
  ]);
});

function moulding(face, from, to, start, lip, end, projection) {
  const section = (inside,outside) =>
    [face(from,inside),face(to,inside),face(to,outside),face(from,outside)];
  return hull([
    ...ring3(section(-.27,-.052),height(start)),
    ...ring3(section(-.265,projection),height(lip)),
    ...ring3(section(-.261,projection-.014),height(end)),
  ]);
}

const cornerCaps = [];
for (const [x,y,z] of [[7.91,-6.56,11.64],[7.92,6.94,11.70],
  [-18.52,-6.57,11.51],[-18.49,6.92,11.69]]) {
  const pier = rectangle(x-.50,x+.50,y-.46,y+.46);
  cornerCaps.push(hull([
    ...ring3(pier,base),...ring3(pier,height(z-.87)),
    ...ring3(rectangle(x-.29,x+.29,y-.27,y+.28),height(z-.39)),
    [x+.015,y-.009,height(z+.67)],
  ]));
}
const capPinnacles = [];
for (const [x,y] of [[-20.55,-1.51],[-16.90,-1.51],[-16.90,2.18],[-20.55,2.18]]) {
  capPinnacles.push(hull([
    ...ring3(rectangle(x-.469,x+.461,y-.463,y+.455),height(22.32)),
    ...ring3(rectangle(x-.462,x+.456,y-.455,y+.451),height(23.15)),
    [x+.012,y+.01,height(25.02)],
  ]));
}

const south = facade([-18.72,-6.94],[8.19,-6.94]);
const north = facade([8.19,7.29],[-18.72,7.29]);
const east = facade([8.35,-6.94],[8.35,7.29]);
const recesses = [
  roundArch(east,7.32,4.03,4.83,10.93,2.01,.57),
  roundArch(towerFaces[3],2.34,1.80,1.98,5.08,.88,.48),
  lintel(facade([-3.03,11.54],[-7.16,11.09]),1.47,1.56,1.25,2.89,.34),
];
for (const x of [-14.14,-8.32,-2.42,3.71]) {
  recesses.push(roundArch(south,x+18.72,2.15,3.77,7.50,1.03,.54));
  recesses.push(roundArch(north,8.19-x,2.15,3.76,7.54,1.03,.54));
}
for (const [index,face] of towerFaces.entries()) {
  const middle = index%2===0 ? 2.33 : 2.34;
  recesses.push(roundArch(face,middle,1.06,15.69,20.06,.53,.44));
  const bore = Array.from({length:12},(_,step)=>{
    const a=step*Math.PI/6;
    return [.77*Math.cos(a),23.48+.77*Math.sin(a),step>0&&step<6];
  });
  const upperFace = (u,depth)=>face(u,depth-.044);
  recesses.push(opening(upperFace,middle,bore,.29));
}

const eaves = [
  moulding(south,.14,26.80,9.12,9.55,9.76,.21),
  moulding(north,.13,26.79,9.46,9.88,10.05,.21),
];
const belt = towerFaces.map((face,index)=>
  moulding(face,.045,index%2===0 ? 4.613 : 4.635,14.64,15.15,15.31,.15));

const building = union([hall,eastGable,westSouth,westNorth,westLink,northAnnex,shaft,spire,
  ...frontals,...cornerCaps,...capPinnacles,...eaves,...belt]).subtract(union(recesses));
const overhangs = downFaces(building,base);
console.log('Overhang', overhangs, 'verbonden delen', building.decompose().length, 'genus', building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Hervormde Kerk (Zonnemaire)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-25.3,-8.10],[-18.3,-7.95],[-12.7,-8.08],[-8.26,-8.16],[-1.55,-8.23],
      [5.66,-8.43],[9.41,-5.22],[9.56,1.39],[9.50,6.41],[5.16,8.38],[1.80,11.51],
      [-4.26,12.41],[-10.56,8.32],[-15.46,8.31],[-22.77,7.28]],
    replacesBuildings: [churchBag,towerBag,annexBag],
    description: 'Eclectische zaalkerk uit 1867, met half ingebouwde westtoren, vier klokfrontons en een achtzijdige spits.',
    realWorld: {
      address: 'Prof. Zeemanstraat 2, Zonnemaire', rijksmonument: 11212, constructionYear: 1867,
      bagFootprintM2: 511.70, groundNapM: groundNap, ridgeNapM: 15.26,
      highestAhn5ReturnNapM: 35.119, spirePeakNapM: 35.58, northAnnexRoofNapM: 3.65,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/11212',
      'https://www.dbnl.org/tekst/sten009monu09_01/sten009monu09_01_0115.php',
      'https://commons.wikimedia.org/wiki/Category:Hervormde_kerk_(Zonnemaire)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1676100000461866',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1676100000428858',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1676100000541207',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
