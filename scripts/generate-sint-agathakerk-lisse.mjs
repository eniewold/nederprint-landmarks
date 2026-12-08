import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-agathakerk-lisse';
const origin = [98068,474661];
const angle = -6.80 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .76;
const base = -.65;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0553100000000158';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(64)));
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

function pointed(face,centre,width,sill,spring,tip,depth) {
  const r = width/2;
  return opening(face,centre,[[-r,sill],[r,sill],[r,spring],
    [.72*r,spring+.55*(tip-spring)],[0,tip],
    [-.72*r,spring+.55*(tip-spring)],[-r,spring]],depth);
}

function oculus(face,centre,nap,r,depth) {
  const profile = Array.from({length: 12},(_,i) => {
    const t = i*Math.PI/6;
    return [r*Math.cos(t),nap+r*Math.sin(t)];
  });
  return opening(face,centre,profile,depth);
}

const nave = roofed([[-30.83,-5.27],[5.50,-5.68],[11.03,-6.00],[11.05,6.25],
  [-27.22,6.78],[-30.84,4.87]],[ [.057,1.700,27.433],[-.052,-1.737,27.816] ]);
const southAisle = roofed([[-28.85,-5.03],[6.36,-4.75],[6.31,-8.29],[4.42,-9.54],
  [-22.90,-9.44],[-22.90,-11.19],[-25.54,-11.63],[-28.70,-9.23]],[
  [.019,.680,16.516],
]);
const northAisle = roofed([[-27.39,5.34],[6.44,4.80],[6.43,9.33],[5.14,10.64],
  [-23.00,10.80],[-23.05,12.58],[-26.23,12.75]],[
  [-.017,-.713,16.954],
]);
const westPortal = roofed([[-30.86,-2.80],[-28.61,-2.80],[-28.65,4.85],[-31.13,4.85],
  [-32.40,2.25],[-31.08,-1.13]],[
  [0,1.55,9.50],[0,-1.51,13.43],
]);
const baptistery = roofed([[-35.24,-6.66],[-34.30,-4.40],[-33.27,-3.56],[-31.70,-2.79],
  [-30.19,-2.79],[-28.68,-4.56],[-29.20,-7.16],[-31.75,-9.00],[-33.28,-8.25]],[
  [1.605,.178,64.886],[.244,1.698,32.820],[-1.42,.25,-24.29],[.062,-1.47,12.84],
]);
const porchConnect = roofed([[-29.72,-9.14],[-27.19,-9.30],[-22.77,-9.95],[-22.75,-11.17],
  [-23.68,-12.91],[-27.43,-11.40],[-30.16,-10.07]],[
  [-.006,-.008,3.836],
]);
const towerSideChapel = roofed([[-27.32,11.44],[-25.08,11.07],[-23.02,11.43],[-22.95,12.65],
  [-21.93,13.63],[-23.47,15.11],[-25.13,14.96],[-26.84,13.69]],[
  [1.287,-1.827,65.208],[-1.214,-1.239,-3.404],[.310,1.51,-.47],
]);

const transept = roofed([[4.40,-16.04],[8.22,-16.04],[8.22,-16.25],
  [11.36,-16.25],[11.37,-16.09],[14.57,-16.08],[14.63,-10.48],
  [17.36,-9.06],[17.31,9.26],[14.87,10.92],[14.83,16.88],[12.42,16.88],
  [12.42,17.04],[8.72,17.04],[8.72,16.80],[5.12,16.80],
  [5.14,10.59],[3.92,9.16],[3.91,-8.52],[4.39,-9.63]],[
  [1.711,-.044,10.47],[-1.733,.047,45.02],
]);
const northTranseptDoor = roofed([[3.91,14.71],[10.49,14.70],[15.91,14.69],[15.93,16.47],
  [12.42,16.50],[12.41,17.65],[8.72,17.65],[8.71,16.81],[3.92,15.66]],[
  [-.037,-1.591,30.796],[-1.483,.153,20.334],[1.45,.12,-8.70],
]);
const southTranseptDoor = roofed([[3.76,-13.92],[4.42,-16.02],[8.21,-16.01],[8.22,-16.76],
  [11.38,-16.78],[11.40,-16.09],[14.73,-16.08],[14.70,-14.53],[3.77,-14.43]],[
  [.048,1.695,32.021],[-1.31,-.004,27.46],[1.57,.026,-1.16],
]);

const choir = roofed([[10.12,-6.00],[24.46,-6.02],[26.77,-5.02],[28.38,-3.70],
  [29.06,-2.23],[29.10,1.49],[27.58,3.40],[24.86,5.18],[23.69,6.81],[9.90,6.99]],[
  [.028,1.734,27.786],[-.061,-1.712,28.006],[-.823,1.483,47.852],
  [-1.514,.835,63.948],[-1.668,.044,67.101],[-1.403,-.995,60.295],
]);
const northChoirAisle = roofed([[14.83,4.60],[25.03,4.58],[26.52,6.92],
  [26.43,8.52],[25.49,9.79],[25.10,10.61],[18.80,10.59],[18.83,12.65],
  [16.61,15.39],[14.32,15.80]],[
  [-.017,-.682,16.628],[-.013,-1.757,26.709],[-1.115,-1.156,44.004],
]);
const northeastChapel = roofed([[21.35,6.12],[24.74,5.77],[26.52,7.00],
  [26.45,8.56],[25.48,9.77],[25.05,10.65],[21.52,10.58]],[
  [-.013,-1.757,26.709],[-1.835,-.390,61.370],[1.67,.54,-30.99],
]);
const southChoirAisle = roofed([[14.35,-6.10],[24.77,-6.06],[26.10,-7.54],
  [25.87,-9.16],[25.07,-10.55],[23.89,-11.56],[14.23,-11.23]],[
  [.020,.669,16.362],[-1.959,.142,62.188],
]);
const southeastChapel = roofed([[21.79,-7.18],[23.82,-6.88],[26.06,-7.48],[26.13,-9.06],
  [24.89,-10.77],[25.15,-11.54],[24.04,-11.53],[21.91,-10.84]],[
  [.036,1.920,28.984],[-1.959,.142,62.188],[1.716,.665,-21.039],
]);
const sacristy = roofed([[14.47,-20.62],[23.58,-20.71],[23.85,-10.86],[20.26,-10.69],
  [14.57,-10.76],[14.41,-15.88]],[ [1.731,-.063,-20.035],[-1.694,.033,50.351],[-.028,-1.491,-5.708] ]);
const sacristyLink = roofed([[10.68,-16.03],[15.21,-16.14],[15.18,-19.80],
  [16.03,-19.77],[16.65,-9.95],[13.93,-10.83]],[
  [-1.288,.076,31.788],[.640,-.025,-4.845],[0,.14,10.70],
]);

const towerCentre = [-29.015,8.646];
const hexagonalBase = [[-33.44,8.65],[-31.43,4.83],[-26.64,4.86],[-24.62,8.65],
  [-26.77,12.02],[-31.14,11.95]];
const scaledHex = (factor,z,centre=towerCentre) => ring3(hexagonalBase.map(([x,y])=>[
  centre[0]+(x-towerCentre[0])*factor,centre[1]+(y-towerCentre[1])*factor,
]),height(z));
const towerMasonry = hull([
  ...scaledHex(1.0,base+groundNap),...scaledHex(.996,22.30),
  ...scaledHex(.948,28.32),...scaledHex(.928,38.74),
]);
const towerCourses = [];
for (const [z,r] of [[11.3,1.045],[21.28,1.020],[29.82,.983],[38.61,.987]]) {
  towerCourses.push(hull([
    ...scaledHex(r-.101,z-.60),...scaledHex(r,z),...scaledHex(r,z+.16),
    ...scaledHex(r-.024,z+.33),
  ]));
}
const capCentre = [-28.823,8.889];
const copperRing = (r,z) => scaledHex(r,z,capCentre);
// De drie gebogen koperen kappen vormen opeenvolgende bouwdelen boven de zeshoekige schacht.
const copperSkirt = hull([
  ...copperRing(.862,38.55),...copperRing(.957,39.17),...copperRing(.957,39.54),
  ...copperRing(.866,40.21),...copperRing(.894,41.25),...copperRing(.817,42.57),
  ...copperRing(.715,43.72),...copperRing(.618,44.36),
]);
const lowerLantern = hull([
  ...copperRing(.594,44.18),...copperRing(.592,46.14),...copperRing(.593,46.61),
]);
const centralCupola = hull([
  ...copperRing(.568,46.25),...copperRing(.650,46.87),...copperRing(.657,47.32),
  ...copperRing(.585,48.31),...copperRing(.490,49.34),...copperRing(.427,49.70),
]);
const upperLantern = hull([ ...copperRing(.419,49.49),...copperRing(.418,51.58) ]);
const upperCupola = hull([
  ...copperRing(.398,51.37),...copperRing(.476,51.98),...copperRing(.481,52.45),
  ...copperRing(.419,53.35),...copperRing(.333,54.29),...copperRing(.278,54.83),
  ...copperRing(.272,55.55),
]);
const crown = hull([
  ...copperRing(.257,55.22),...copperRing(.258,55.79),...copperRing(.276,56.18),
  ...copperRing(.198,57.47),[-28.685,9.050,height(59.78)],
]);

function octagon(x,y,r,corner=r*.415) {
  return [[x-r,y-corner],[x-corner,y-r],[x+corner,y-r],[x+r,y-corner],
    [x+r,y+corner],[x+corner,y+r],[x-corner,y+r],[x-r,y+corner]];
}
const steeples = [];
for (const [x,y,r,z1,z2,z3] of [[10.14,-.27,1.02,25.89,31.60,36.98],
  [15.52,-15.99,.99,groundNap+base,22.60,28.92],[15.43,14.70,.81,groundNap+base,21.82,25.39],
  [4.76,-15.13,.77,groundNap+base,20.57,24.83],[4.89,15.43,.57,groundNap+base,18.48,21.08]]) {
  steeples.push(hull([
    ...ring3(octagon(x,y,r),height(z1)),...ring3(octagon(x,y,r*.94),height(z2)),
  ]),hull([
    ...ring3(octagon(x,y,r*.87),height(z2-.25)),...ring3(octagon(x,y,r*.94),height(z2+.36)),
    ...ring3(octagon(x,y,r*.63),height(z2+1.25)),[x+.06,y-.04,height(z3)],
  ]));
}
// Ingebonden schoren bewaren de lijn van de luchtbogen zonder vrij overspannend metselwerk.
const aisleBraces = [];
for (const [ys,side,xs] of [[-9.60,-1,[-19.62,-16.55,-13.30,-9.76,-5.72,-2.81,.65]],
  [10.80,1,[-19.93,-16.90,-13.30,-9.61,-6.06,-2.87,.36]]]) {
  const edge = ys+side*.86;
  for (const x of xs) {
    aisleBraces.push(roofed(rectangle(x-.57,x+.55,Math.min(edge,ys-.32*side),Math.max(edge,ys-.32*side)),
      [[0,0,14.36]]));
    const points = [[-4.99,groundNap+base],[.08,groundNap+base],[.08,13.01],
      [-1.32,13.54],[-2.63,15.33],[-4.82,18.29],[-4.99,18.45]];
    aisleBraces.push(prism(points.map(([u,z])=>[u,height(z)]),-.51,.51)
      .transform([0,side,0,0, 0,0,1,0, side,0,0,0, x,ys,0,1]));
  }
}

const hollows = [];
const southSide = facade([-22.89,-9.44],[4.38,-9.54]);
const northSide = facade([5.08,10.65],[-23.00,10.79]);
for (const [face,positions] of [[southSide,[1.59,4.81,7.94,11.36,15.15,18.63,21.81,25.41]],
  [northSide,[2.36,6.33,9.55,12.91,16.53,20.16,23.50,26.53]]]) {
  for (const mid of positions) hollows.push(pointed(face,mid,1.69,3.49,7.66,9.35,.62));
}
const upperSouth = facade([-28.71,-5.29],[4.23,-5.67]);
const upperNorth = facade([4.36,6.37],[-26.88,6.76]);
for (const face of [upperSouth,upperNorth]) {
  for (const mid of [3.25,8.10,13.52,18.73,23.78,28.61]) {
    hollows.push(pointed(face,mid,2.39,13.76,16.52,18.59,.48));
  }
}
const front = facade([-30.84,4.84],[-30.84,-2.74]);
hollows.push(pointed(front,3.87,3.39,9.45,14.86,18.25,.78),
  pointed(front,3.83,1.91,1.17,4.00,6.17,.69));
const towerFaces = hexagonalBase.map(([x,y])=>[towerCentre[0]+(x-towerCentre[0])*.946,
  towerCentre[1]+(y-towerCentre[1])*.946]);
for (const [i,a] of towerFaces.entries()) {
  const b = towerFaces[(i+1)%towerFaces.length];
  const face = facade(a,b);
  const mid = Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  for (const shift of [-.67,.67]) {
    hollows.push(pointed(face,mid+shift,1.00,31.02,34.77,36.72,.60));
    hollows.push(pointed(face,mid+shift,.91,23.32,25.30,27.02,.52));
  }
  if (i%2===0) hollows.push(oculus(face,mid,37.19,.76,.35));
}
for (const [a,b] of [[[-33.42,8.65],[-31.43,4.84]],[[-31.14,11.95],[-33.42,8.65]]]) {
  const face = facade(a,b); const mid = Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  hollows.push(pointed(face,mid,1.81,10.92,16.85,19.02,.60),
    pointed(face,mid,1.77,1.03,5.48,7.43,.54));
}
const northTransept = facade([14.82,16.87],[5.10,16.80]);
const southTransept = facade([4.40,-16.04],[14.55,-16.08]);
for (const face of [northTransept,southTransept]) {
  hollows.push(pointed(face,4.86,2.41,6.82,16.32,20.58,.81));
  for (const u of [2.22,7.72]) hollows.push(pointed(face,u,1.22,7.66,13.33,15.07,.59));
}
for (const [a,b] of [[[28.38,-3.70],[29.06,-2.23]],[[29.06,-2.23],[29.10,1.49]],
  [[29.10,1.49],[27.58,3.40]],[[27.58,3.40],[24.86,5.18]]]) {
  const face = facade(a,b);const width = Math.hypot(b[0]-a[0],b[1]-a[1]);
  hollows.push(pointed(face,width*.5,Math.min(1.65,width*.67),5.78,14.84,17.04,.46));
}
const sacristyFront = facade([14.47,-20.62],[23.58,-20.71]);
hollows.push(lintel(sacristyFront,2.75,1.13,2.17,6.72,.40),
  lintel(sacristyFront,6.44,1.11,2.17,6.72,.37));

const building = union([nave,southAisle,northAisle,westPortal,baptistery,porchConnect,towerSideChapel,
  transept,northTranseptDoor,southTranseptDoor,choir,northChoirAisle,northeastChapel,
  southChoirAisle,southeastChapel,sacristy,sacristyLink,towerMasonry,...towerCourses,copperSkirt,
  lowerLantern,centralCupola,upperLantern,upperCupola,crown,...steeples,...aisleBraces]).subtract(union(hollows));

const unsupported = downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || unsupported.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Sint-Agathakerk (Lisse)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-36.91,-7.07],[-36.23,-3.63],[-34.56,-.27],[-34.85,3.33],
      [-35.57,7.28],[-34.91,11.55],[-31.25,14.76],[-27.69,16.35],[-24.66,17.51],
      [-20.56,13.19],[-17.77,13.45],[-14.28,13.41],[-10.38,13.25],[-6.93,13.49],
      [-3.48,13.42],[-.71,13.15],[1.96,12.61],[2.46,15.14],[3.68,17.63],[7.25,19.31],
      [10.99,19.21],[14.88,18.92],[18.19,18.09],[20.47,15.62],[20.69,12.23],
      [23.68,12.92],[27.81,12.55],[28.39,8.51],[28.81,5.96],[30.71,3.42],
      [31.51,.63],[31.69,-3.02],[29.57,-6.15],[28.66,-9.17],[27.04,-11.87],
      [25.73,-15.79],[25.37,-21.74],[21.10,-22.37],[16.57,-22.38],[12.88,-21.18],
      [12.82,-18.48],[7.91,-18.39],[4.13,-17.57],[2.05,-14.07],[1.15,-12.33],
      [-2.49,-12.46],[-6.13,-12.48],[-10.13,-12.32],[-13.33,-12.37],
      [-16.98,-12.45],[-20.81,-12.20],[-22.80,-14.54]],
    replacesBuildings: [bag],
    description: 'Neogotische kruisbasiliek met zeszijdige toren, neobarokke koperen bovenbouw, vieringsruiter, luchtbogen en veelhoekig koor.',
    realWorld: {
      address: 'Heereweg 273, Lisse', bagRegisteredYear: 1902, bagFootprintM2: 1519.37,
      groundNapM: groundNap, ridgeNapM: 27.70, crossingSpireAhn5NapM: 36.886,
      nearTowerCrownAhn5NapM: 60.671, modelCrownNapM: 59.78,
      towerCapRedesignYear: 1929,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/516102',
      'https://www.openmonumentendag.nl/monument/st-agathakerk/',
      'https://commons.wikimedia.org/wiki/Category:Sint-Agathakerk,_Lisse',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0553100000000158',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
