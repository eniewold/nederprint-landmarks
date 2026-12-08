import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nederlandse-protestanten-bond-schiedam';
const origin = [86774, 436850];
const angle = 103.71 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.64;
const base = -.72;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0606100000000384';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(27)));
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

// De hoge zaal en de lagere korte gevel aan de Walvisstraat hebben eigen kappen.
const main = roofed([[-11.39,-7.97],[9.78,-8.01],[9.61,6.17],[-11.13,6.12],[-11.67,1.35]],[
  [-.001,.988,20.26],[-.001,-.997,18.351],
]);
const south = roofed([[-14.52,-4.77],[-11.11,-4.76],[-10.77,1.89],[-14.48,1.76]],[
  [-.013,.988,15.857],[-.013,-1.008,13.938],
]);
const cross = roofed([[-12.75,2.31],[-4.77,2.21],[-4.77,6.15],[-12.75,6.13]],[
  [.948,-.003,24.552],[-.987,.008,7.472],
]);

const courtWing = roofed([[5.25,5.95],[11.79,5.95],[11.74,18.73],[5.50,18.77],[5.32,8.13]],[
  [-.915,-.015,19.616],[1.025,-.013,3.92],[.007,.963,1.302],
]);
const wingGable = roofed([[5.53,17.04],[11.57,17.05],[11.58,21.78],[5.53,21.79]],[
  [-.001,.901,-6.268],[.007,-.943,31.045],
]);
const lowRear = roofed([[9.46,-8.01],[11.81,-8.01],[11.77,8.24],[9.41,7.78]],[
  [.042,.001,4.496],
]);
const rearWing = roofed(rectangle(9.42,11.76,6.08,8.34),[[-.019,.043,5.57]]);
const apseOutline = [[9.52,-2.62],[10.78,-2.65],[11.80,-2.19],
  [11.82,-.09],[10.79,.65],[9.52,.82]];
const apse = hull([...ring3(apseOutline,base),...ring3(apseOutline,height(6.78)),
  [9.58,-.91,height(9.34)]]);
const northTrim = roofed(rectangle(9.58,9.95,-3.56,1.92),[[0,0,11.91]]);
const northLisenes = [-3.61,1.51].map(y => roofed(rectangle(9.72,10.05,y,y+.40),[[0,0,11.86]]));

const mainPortico = roofed(rectangle(-10.22,-7.29,5.73,6.91),[
  [.91,.015,15.04],[-.94,.008,-1.23],
]);
const wingPortico = roofed(rectangle(4.65,5.71,19.30,21.24),[
  [.01,1.07,-17.01],[.018,-1.03,25.58],
]);
const approach = hull([...ring3(rectangle(-10.24,-7.25,6.25,7.46),base),
  ...ring3(rectangle(-10.19,-7.34,6.28,7.43),height(1.62)),
  ...ring3(rectangle(-10.10,-7.43,6.27,7.20),height(1.90))]);
const wingStep = hull([...ring3(rectangle(4.31,5.56,19.34,21.23),base),
  ...ring3(rectangle(4.34,5.52,19.38,21.19),height(1.68)),
  ...ring3(rectangle(4.56,5.51,19.43,21.13),height(1.93))]);

const towerBounds = [-14.45,-10.73,2.18,5.94];
const tower = roofed(rectangle(...towerBounds),[[0,0,18.33]]);
const trim = hull([
  ...ring3(rectangle(-14.34,-10.84,2.31,5.84),height(17.83)),
  ...ring3(rectangle(-14.60,-10.58,2.03,6.10),height(18.34)),
  ...ring3(rectangle(-14.57,-10.60,2.05,6.08),height(18.55)),
]);
// Het uitwaaierende klokdak heeft aflopende, gefacetteerde hoeken.
const bellRoof = hull([
  ...ring3(rectangle(-14.53,-10.65,2.10,6.01),height(18.50)),
  ...ring3(rectangle(-14.26,-10.92,2.38,5.76),height(19.15)),
  ...ring3(rectangle(-13.71,-11.43,2.94,5.37),height(21.05)),
  ...ring3(rectangle(-13.10,-12.06,3.67,4.77),height(22.13)),
  [-12.58,4.35,height(22.80)],
]);
const top = hull([
  ...ring3(rectangle(-12.81,-12.35,4.12,4.58),height(22.43)),
  ...ring3(rectangle(-12.73,-12.43,4.20,4.50),height(22.91)),
  [-12.58,4.35,height(23.12)],
]);
const rearChimney = roofed(rectangle(4.94,5.81,-1.33,-.57),[[0,0,20.53]],height(18.01));
const streetChimney = roofed(rectangle(-11.39,-10.30,-6.63,-5.60),[[0,0,20.16]]);

function oculus(face,mid,nap,r,depth) {
  return opening(face,mid,Array.from({ length: 10 },(_,i) => {
    const t=i*Math.PI/5; return [r*Math.cos(t),nap+r*Math.sin(t)];
  }),depth);
}
const details = [];
const west = facade([9.60,6.17],[-11.12,6.12]);
const east = facade([-11.38,-7.97],[9.76,-8.01]);
for (const [face,positions] of [[west,[2.28,6.43,10.57,14.53]],[east,[2.17,6.21,10.40,14.61,18.83]]]) {
  for (const centre of positions) {
    details.push(roundArch(face,centre,1.75,4.85,9.80,1.01,.50));
  }
}
const entrance = facade([-4.78,6.15],[-12.73,6.13]);
details.push(roundArch(entrance,4.01,1.04,7.85,9.20,.60,.45),
  oculus(entrance,4.01,12.76,.66,.42));
const lowDoor = facade([-7.30,6.91],[-10.22,6.91]);
details.push(roundArch(lowDoor,1.47,1.72,2.01,4.08,.82,.59));
const southFront = facade([-14.49,1.76],[-14.52,-4.77]);
for (const u of [.86,2.45,4.07,5.67]) {
  details.push(roundArch(southFront,u,.87,3.12,5.98,.49,.43),
    roundArch(southFront,u,.85,8.25,10.87,.49,.42));
}
details.push(oculus(southFront,3.25,12.42,.58,.43));
const northFront = facade([9.78,-7.99],[9.61,6.17]);
details.push(oculus(northFront,7.05,16.33,.45,.43),
  oculus(facade([9.96,-3.54],[9.96,1.91]),2.64,10.68,.64,.40));

const court = facade([5.53,21.79],[5.31,8.13]);
for (const u of [4.43,6.75,9.07,11.69]) {
  details.push(roundArch(court,u,1.29,2.42,5.02,.52,.45),
    lintel(court,u,1.14,6.22,7.77,.44));
}
const annexDoor = facade([4.65,21.24],[4.65,19.30]);
details.push(roundArch(annexDoor,.97,1.34,1.84,3.72,.60,.46),
  roundArch(court,1.49,1.35,5.68,8.84,.77,.49));
const annexEnd = facade([11.58,21.78],[5.53,21.79]);
for (const u of [1.50,3.13,4.73]) {
  details.push(oculus(annexEnd,u,3.75,.41,.38),roundArch(annexEnd,u,.87,6.21,8.28,.45,.39));
}
const fourFaces = [
  facade([-14.45,5.94],[-14.45,2.18]),facade([-14.45,2.18],[-10.73,2.18]),
  facade([-10.73,2.18],[-10.73,5.94]),facade([-10.73,5.94],[-14.45,5.94]),
];
for (const [i,face] of fourFaces.entries()) {
  for (const offset of [-.40,.41]) details.push(roundArch(face,1.85+offset,.63,14.96,16.09,.39,.45));
  if (i===0 || i===3) details.push(roundArch(face,1.88,.42,7.15,11.65,.20,.43));
}

const solid = union([main,south,cross,courtWing,wingGable,lowRear,rearWing,apse,northTrim,...northLisenes,
  mainPortico,wingPortico,approach,wingStep,tower,trim,bellRoof,top,rearChimney,streetChimney]);
const building = solid.subtract(union(details));
const unsupported = downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || unsupported.length) {
  throw new Error('Controleer de aansluitingen, vensters en het klokdak');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Nederlandse Protestanten Bond (Schiedam)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-16.04,-3.63],[-16.09,-.46],[-15.98,2.33],[-15.98,5.44],[-14.31,7.47],
      [-11.11,8.51],[-7.42,8.56],[-3.40,7.58],[.25,7.56],[2.98,7.77],[4.10,12.67],
      [4.13,16.77],[3.77,20.69],[5.79,23.05],[9.40,23.10],[12.52,22.72],[13.17,18.03],
      [13.16,12.54],[13.11,7.07],[13.20,3.38],[13.26,-.98],[13.21,-4.51],[13.17,-8.01],
      [9.75,-9.41],[6.06,-9.37],[1.76,-9.40],[-2.15,-9.35],[-6.06,-9.33],[-10.22,-9.31]],
    replacesBuildings: [bag],
    description: 'Westvestkerk uit 1909 van Henri Evers met vierkante hoektoren, klokdak, rondboogvensters en aangebouwde kosterswoning. In gebruik als concertpodium Westvest90.',
    realWorld: {
      address: 'Westvest 90–92, Schiedam', bagRegisteredYear: 1909, openedYear: 1909,
      monumentNumber: 525398, annexMonumentNumber: 525399, monumentComplexNumber: 525397,
      currentUse: 'Concerten, opnames en andere culturele activiteiten', bagFootprintM2: 456.03,
      groundNapM: groundNap, ridgeNapM: 19.32, topAhn5NapM: 23.756, topAhn4NapM: 23.112, modelTopNapM: 23.12,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/525398',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/525399',
      'https://www.westvest90.nl/geschiedenis/','https://www.westvest90.nl/agenda/',
      'https://commons.wikimedia.org/wiki/Category:Complex_Zaalkerk_(Schiedam)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0606100000000384',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
