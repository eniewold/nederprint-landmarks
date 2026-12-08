import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'gereformeerde-gemeente-stolwijk';
const origin = [112742, 442690];
const angle = 17.67 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -1.27;
const base = -.67;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0623100001971545';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(22)));
}

function facade(start, end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const length = Math.hypot(dx, dy);
  return (u, depth) => [start[0] + (u * dx + depth * dy) / length,
    start[1] + (u * dy - depth * dx) / length];
}

function opening(face, centre, profile, depth) {
  const [x,y] = face(centre,0);
  const [u,v] = face(centre+1,0);
  const tx = u-x;
  const ty = v-y;
  // Het schuine boogplafond kan laag voor laag zonder steun worden geprint.
  return prism(profile.map(([dx,z]) => [dx,height(z)]),-depth,.78).transform([
    tx,ty,0,0, 0,0,1,0, ty,-tx,1.24,0, x,y,0,1,
  ]);
}

function lintel(face, centre, width, sill, head, depth) {
  const r = width / 2;
  return opening(face, centre, [[-r, sill], [r, sill], [r, head], [-r, head]], depth);
}

function roundArch(face, centre, width, sill, spring, rise, depth) {
  const r = width / 2;
  return opening(face,centre,[[-r,sill],[r,sill],[r,spring],
    [r*.71,spring+rise*.70],[0,spring+rise],
    [-r*.71,spring+rise*.70],[-r,spring]],depth);
}

// Twee evenwijdige kappen, met de verhoogde strook aan de voet van de naald.
const westHall = roofed([[-25.81,-8.81],[-24.15,-8.80],[-24.18,-9.67],[-18.55,-9.65],
  [-18.56,-8.89],[-16.17,-8.89],[-16.18,3.83],[-23.81,3.88],[-23.82,4.90],[-25.81,4.88]],
  [[.566,-.003,17.879],[-.661,.006,-5.262]]);
const eastHall = roofed([[-17.42,-8.88],[-15.26,-8.88],[-15.25,-9.65],[-9.77,-9.67],
  [-9.76,-8.70],[-8.46,-8.74],[-8.18,-6.61],[-7.55,-5.36],[-7.16,3.87],
  [-8.28,3.86],[-8.11,4.69],[-10.07,4.69],[-9.88,3.85],[-17.44,3.81]],
  [[.51,.007,14.759],[-.565,-.002,-1.272]]);
const valley = roofed(rectangle(-17.48,-16.10,-8.81,3.78),[[0,0,5.98]]);
const topLight = roofed([[-17.77,-3.22],[-16.10,-3.15],[-16.03,3.79],[-17.8,3.78]],[
  [.009,.004,7.71],
]);
const northWing = roofed([[-22.20,3.32],[-11.68,3.45],[-11.68,24.63],[-22.24,24.81]],[
  [.567,.001,14.66],[-.568,.002,-4.559],
]);

// De glazen entree uit 2014 verbindt de kerkzaal met twee gekapte straatvleugels.
const upperLink = roofed([[-8.29,-5.70],[-6.93,-5.78],[-3.57,-4.37],[-2.65,-5.34],
  [3.21,.84],[3.02,1.98],[.42,1.97],[.41,3.92],[-5.44,3.88],[-5.27,4.71],[-7.23,4.69],
  [-7.04,3.87],[-8.29,3.86]],[
  [.008,-.011,2.889],
]);
const hallLink = roofed([[-3.69,-5.64],[-1.95,-5.82],[-.72,-10.98],[17.86,-10.94],
  [17.86,-11.46],[18.20,-11.45],[18.14,3.56],[17.89,3.56],[17.9,2.02],[2.99,1.98]],
  [[0,.001,2.547]]);
const lowLink = roofed([[-8.48,-9.15],[-5.99,-11.29],[-.67,-11.47],[-.65,-10.91],
  [-1.04,-4.96],[-2.60,-4.18],[-3.67,-4.16],[-5.86,-4.82],[-7.65,-5.16],[-8.15,-7.77]],[
  [0,.026,2.17],
]);
const oldDoor = roofed([[-25.81,2.71],[-24.42,2.74],[-23.80,3.99],[-23.83,4.90],[-25.81,4.88]],
  [[.029,-.008,2.166]]);
const tentNorth = roofed([[17.94,-4.08],[28.44,-4.07],[28.65,-3.58],[28.63,3.55],[17.87,3.56]],[
  [.002,1.068,6.885],[0,-1.065,6.965],
]);
const tentSouth = roofed([[17.98,-11.46],[28.65,-11.44],[28.64,-4.27],
  [28.43,-3.94],[17.98,-3.90]],[[.003,-1.07,-1.514],[-.001,1.064,15.323]]);
const streetChimney = roofed(rectangle(18.14,18.90,-.46,.40),[[0,0,7.64]],height(5.15));
const gableChimney = roofed(rectangle(28.02,28.61,-8.19,-7.49),[[0,0,7.58]],height(6.10));

const capX = -16.643;
const capY = 2.94;
const support = roofed(rectangle(capX-.59,capX+.59,capY-.56,capY+.58),[[0,0,9.33]],height(6.96));
const needle = hull([
  ...ring3(rectangle(capX-.47,capX+.47,capY-.45,capY+.45),height(8.81)),
  ...ring3(rectangle(capX-.61,capX+.61,capY-.56,capY+.56),height(9.37)),
  [capX,capY,height(16.46)],
]);

function dormer(y) {
  return hull([
    ...ring3(rectangle(-11.33,-9.55,y-.56,y+.56),height(3.13)),
    [-9.43,y-.55,height(4.05)],[-9.43,y+.55,height(4.05)],
    [-9.45,y,height(4.59)],[-11.34,y,height(4.65)],
  ]);
}
const dormers = [-5.98,-3.78,-1.48].map(dormer);

// In het platte bouwdeel markeren nissen het ritme van de glazen entree.
const details = [];
const glass = facade([17.90,2.02],[3.02,1.98]);
for (const u of [1.50,3.26,5.03,6.78,8.52,10.26,12.03,13.66]) {
  details.push(lintel(glass,u,1.28,-.45,1.78,.40));
}
const back = facade([-.66,-10.95],[17.86,-10.94]);
for (const u of [3.11,6.61,10.11,13.45,16.51]) details.push(lintel(back,u,1.52,-.30,1.55,.37));

const nearStreet = facade([28.64,-11.44],[28.63,3.55]);
for (const u of [1.45,3.63,5.78,9.28,11.50,13.69]) {
  details.push(lintel(nearStreet,u,1.0,-.34,2.27,.46));
}
for (const u of [3.63,11.50]) details.push(lintel(nearStreet,u,.92,3.72,5.29,.43));
const gardenRoom = facade([28.63,3.55],[17.99,3.56]);
for (const u of [2.19,4.77,7.30]) details.push(lintel(gardenRoom,u,1.09,-.42,2.34,.42));
const hallSouthWest = facade([-24.18,-9.67],[-18.55,-9.65]);
const hallSouthEast = facade([-15.25,-9.65],[-9.77,-9.67]);
details.push(lintel(hallSouthWest,1.52,.91,-.10,2.86,.46),
  lintel(hallSouthEast,3.83,.91,-.10,2.86,.46));
const longWest = facade([-22.24,24.81],[-22.20,4.20]);
for (const u of [1.37,4.51,7.82,11.23,14.44,17.86]) {
  details.push(lintel(longWest,u,1.34,-.32,1.48,.43));
}
const northEnd = facade([-11.68,24.63],[-22.24,24.81]);
for (const u of [2.12,5.27,8.44]) details.push(lintel(northEnd,u,1.30,-.24,1.75,.41));
const towerWindow = facade([capX+.59,capY+.58],[capX-.59,capY+.58]);
details.push(lintel(towerWindow,.59,.63,7.78,8.83,.40));
const oldFace = facade([-25.81,4.87],[-25.81,2.74]);
details.push(lintel(oldFace,1.04,1.12,-.57,.96,.41));

const solid = union([westHall,eastHall,valley,topLight,northWing,upperLink,hallLink,lowLink,oldDoor,
  tentNorth,tentSouth,streetChimney,gableChimney,support,needle,...dormers]);
const building = solid.subtract(union(details));
const unsupported = downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || unsupported.length) {
  throw new Error('Controleer de aansluiting van kappen, entreehal en daknaald');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Gereformeerde Gemeente (Stolwijk)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-27.03,-7.98],[-27.18,-3.38],[-27.06,.69],[-27.13,4.63],[-23.77,6.37],
      [-23.54,10.47],[-23.57,15.23],[-23.62,20.18],[-23.59,24.77],[-19.71,26.15],
      [-15.69,26.18],[-11.75,25.89],[-10.36,22.17],[-10.3,17.93],[-10.28,13.07],
      [-10.26,8.56],[-6.31,6.06],[-1.63,5.45],[3.34,3.49],[8.22,3.45],[13.17,3.46],
      [18.36,4.86],[22.90,4.94],[27.50,4.91],[30.08,1.48],[30.09,-3.35],[30.06,-8.21],
      [28.64,-12.86],[23.69,-12.86],[18.68,-12.82],[13.68,-12.34],[8.75,-12.45],
      [3.73,-12.53],[-1.10,-12.79],[-5.89,-12.61],[-10.69,-11.02],[-15.62,-10.95],
      [-20.47,-11.03],[-24.88,-10.39]],
    replacesBuildings: [bag],
    description: 'Kerkcomplex aan Tentweg 14 met twee parallelle kappen, een smalle daknaald, glazen entreehal en het dubbele zalengebouw uit 2014.',
    realWorld: {
      address: 'Tentweg 14, Stolwijk', bagRegisteredYear: 1880, currentHallPeriod: '1978–1979',
      extensionYear: 2014, currentUse: 'Gereformeerde Gemeente Stolwijk', bagFootprintM2: 973.81,
      groundNapM: groundNap, ridgeNapM: 7.18, topAhn5NapM: 16.473, modelTopNapM: 16.46,
    },
    sources: ['https://www.gergeminfo.nl/gemeenten/stolwijk',
      'https://www.gergeminfo.nl/nieuwsberichten/stolwijk-bestaat-75-jaar',
      'https://www.rd.nl/artikel/760110-gereformeerde-gemeente-stolwijk-is-echte-streekgemeente',
      'https://www.rd.nl/artikel/ingebruikname-vergrote-kerk-gg-stolwijk',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0623100001971545',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
