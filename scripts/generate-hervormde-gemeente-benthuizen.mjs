import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-gemeente-benthuizen';
const origin = [96954,454644];
const angle = 6.16 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.34;
const base = -.74;
const height = nap => nap - groundNap;
const churchBag = 'NL.IMBAG.Pand.1672100000000855';
const towerBag = 'NL.IMBAG.Pand.1672100000015547';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(28)));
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
  return opening(face, centre, [[-r, sill], [r, sill], [r, head, true], [-r, head, true]], depth);
}

function roundArch(face, centre, width, sill, spring, rise, depth) {
  const r = width / 2;
  return opening(face,centre,[[-r,sill],[r,sill],[r,spring],
    [r*.71,spring+rise*.70],[0,spring+rise],
    [-r*.71,spring+rise*.70],[-r,spring]],depth);
}




function oculus(face,centre,nap,r,depth) {
  const profile = Array.from({length: 12},(_,i) => {
    const t = i*Math.PI/6;
    return [r*Math.cos(t),nap+r*Math.sin(t)];
  });
  return opening(face,centre,profile,depth);
}

const hall = roofed([[-9.87,-2.36],[9.83,-2.40],[9.81,7.88],[9.41,7.89],
  [9.42,8.72],[-9.40,8.73],[-9.41,7.92],[-9.92,7.78]],[
  [-.009,1.10,9.839],[-.017,-1.021,14.861],[1.045,.013,17.345],[-1.033,.011,17.083],
]);
const northWing = roofed([[-6.24,2.38],[6.54,2.36],[6.53,12.64],[-6.26,12.68]],[
  [.002,-1.119,20.967],[-1.081,.030,13.736],[1.086,.014,14.033],[-.005,.033,12.249],
]);
const westPorch = roofed([[-9.435,8.19],[-6.14,8.17],[-6.13,10.81],[-9.433,10.84]],[
  [.023,-.860,12.124],[1.05,.011,14.71],[.002,1.12,-4.00],
]);
const eastPorch = roofed(rectangle(6.39,9.427,7.98,10.685),[
  [-.045,-1.043,14.179],[-1.006,-.033,12.45],[1.04,-.030,-1.56],
]);
const rearLink = roofed([[-13.755,-8.49],[-11.09,-8.47],[-11.00,-6.18],
  [9.24,-6.23],[9.24,-2.21],[-9.88,-2.19],[-9.90,-2.11],[-13.756,-2.13]],[
  [.001,-.003,2.366],
]);
const southMain = roofed(rectangle(-11.013,3.54,-11.466,-5.24),[
  [-.001,.931,15.656],[.001,-.926,.658],[.933,.006,15.203],[-.919,.003,8.532],
]);
const glazedLink = roofed(rectangle(3.21,6.12,-11.465,-6.08),[
  [-.852,.087,7.670],
]);
const southEast = roofed([ [5.78,-13.328],[12.974,-13.315],[12.958,-6.310],[5.782,-6.20] ],[
  [.931,-.001,-2.250],[.002,.907,15.479],[-.011,-.935,-2.633],[-.928,.002,15.336],
]);
const southWest = roofed(rectangle(-13.748,-9.71,-8.50,-5.15),[
  [.042,-.002,5.909],[-.030,.28,7.21],
]);
const rearRoof = roofed(rectangle(-11.12,3.87,-5.95,-4.335),[
  [-.001,-2.312,-7.658],
]);
const rearButtresses = [
  roofed(rectangle(-10.01,-8.83,-2.41,.98),[[1.009,.053,17.082]]),
  roofed(rectangle(-10.02,-8.80,4.52,7.79),[[1.066,-.019,17.651]]),
];

const x0 = -11.144;
const x1 = -7.08;
const y0 = .821;
const y1 = 4.728;
const shaft = prism(rectangle(x0,x1,y0,y1),base,height(14.15));
const foot = [
  roofed(rectangle(-11.700,-10.98,.805,1.466),[[.92,0,20.12]]),
  roofed(rectangle(-11.729,-10.95,4.069,4.731),[[.99,0,20.98]]),
];
const towerRim = hull([
  ...ring3(rectangle(-11.118,-7.10,.855,4.695),height(13.811)),
  ...ring3(rectangle(-11.279,-6.962,.688,4.852),height(14.087)),
  ...ring3(rectangle(-11.268,-6.978,.701,4.834),height(14.239)),
]);

function octagon(x,y,r,corner=r*.415) {
  return [[x-r,y-corner],[x-corner,y-r],[x+corner,y-r],[x+r,y-corner],
    [x+r,y+corner],[x+corner,y+r],[x-corner,y+r],[x-r,y+corner]];
}
const spire = hull([
  ...ring3(octagon(-9.18,2.735,1.58),height(14.025)),
  ...ring3(octagon(-9.20,2.695,1.31),height(15.10)),
  ...ring3(octagon(-9.30,2.630,.78),height(17.91)),
  ...ring3(octagon(-9.26,2.570,.435),height(20.37)),
  [-9.08,2.26,height(23.61)],
]);
const west = facade([x0,y1],[x0,y0]);
const east = facade([x1,y0],[x1,y1]);
const north = facade([x1,y1],[x0,y1]);
const south = facade([x0,y0],[x1,y0]);
const wing = facade([6.53,12.64],[-6.26,12.68]);
const windows = [
  roundArch(west,1.953,1.89,.087,2.07,.73,.60),
  oculus(west,1.96,5.28,.39,.25),
  oculus(west,1.97,10.64,.42,.23),
  lintel(west,1.96,1.26,12.39,13.73,.46),
  lintel(east,1.956,1.27,11.38,13.71,.41),
  lintel(north,2.05,1.29,11.73,13.70,.47),
  lintel(south,2.08,1.26,11.67,13.74,.47),
  roundArch(facade([9.81,-2.33],[9.81,7.84]),4.94,1.66,1.66,4.55,.88,.40),
  roundArch(facade([-4.93,-2.37],[3.83,-2.39]),4.23,1.63,2.06,5.33,.79,.43),
  roundArch(facade([-6.26,12.65],[-6.25,8.62]),2.71,1.33,1.83,4.20,.69,.38),
  roundArch(facade([6.54,8.63],[6.53,12.63]),2.34,1.39,1.89,4.30,.72,.36),
  lintel(facade([-6.13,10.81],[-9.43,10.84]),1.67,1.27,.13,2.37,.33),
  oculus(facade([-9.433,10.84],[-9.435,8.19]),1.27,1.45,.31,.19),
  lintel(facade([9.427,10.685],[6.39,10.685]),1.54,1.21,.06,2.17,.35),
];
for (const pos of [2.28,5.03,7.77,10.52]) {
  windows.push(roundArch(wing,pos,1.24,1.17,4.49,.79,.39));
}
const clock = hull([
  ...ring3(rectangle(-11.086,-10.988,2.18,3.36),height(11.40)),
  ...ring3(rectangle(-11.367,-10.991,2.18,3.36),height(11.70)),
  ...ring3(rectangle(-11.354,-10.988,2.18,3.36),height(12.32)),
  [-11.34,2.77,height(12.57)],[-10.99,2.77,height(12.59)],
]);
windows.push(oculus(facade([-11.355,3.36],[-11.355,2.18]),.59,12.02,.37,.135));
const building = union([hall,northWing,westPorch,eastPorch,rearLink,southMain,
  glazedLink,southEast,southWest,rearRoof,...rearButtresses,shaft,...foot,towerRim,
  spire,clock]).subtract(union(windows));
const overhangs = downFaces(building,base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Hervormde Gemeente Benthuizen (Benthuizen)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-14.11,-.11],[-13.37,2.63],[-13.10,5.50],[-12.38,8.83],
      [-9.74,12.12],[-6.14,14.07],[-3.14,14.20],[.23,14.01],[3.81,14.04],[6.42,14.12],
      [8.44,12.18],[11.00,10.16],[11.34,6.27],[11.25,2.33],[10.49,-4.31]],
    replacesBuildings: [churchBag,towerBag],
    description: 'Zaalkerk van 1796 met kruisende schilddaken, lage aanbouwen en een oudere vierkante westtoren met achtkante spits.',
    realWorld: {
      address: 'Dorpsstraat 48, Benthuizen', firstUseYear: 1796, towerYear: 1672, northWingYear: 1938,
      bagRegisteredYear: 1796, bagFootprintM2: 520.87, groundNapM: groundNap,
      ridgeNapM: 12.52, nearTowerPeakAhn5NapM: 23.31, towerPeakNapM: 23.61,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/8994',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/8995',
      'https://www.openmonumentendag.nl/monument/nh-kerk-benthuizen/',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Benthuizen)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1672100000000855',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1672100000015547',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
