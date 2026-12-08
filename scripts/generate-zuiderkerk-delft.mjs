import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'zuiderkerk-delft';
const origin = [84573,447049];
const angle = 27.215 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .62;
const base = -.52;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0503100000021914';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(16)));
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


const frontRoof = [[.001,.881,18.629],[-.008,-.898,6.311],[1.202,0,24.456]];
const hall = roofed(rectangle(-14.15,11.284,-12.410,-1.16),frontRoof);
const backRoof = [[.822,.004,13.751],[-.823,.003,11.401]];
const rearHall = roofed([[-7.425,-6.92],[5.709,-6.91],[5.72,5.69],
  [4.57,5.69],[4.57,11.75],[4.64,16.84],[-7.74,16.84],
  [-7.74,16.21],[-7.40,16.21],[-7.40,5.46],[-7.46,5.45]],backRoof);
const westWing = roofed(rectangle(-13.66,-7.24,-1.34,5.56),[[.025,.005,7.234]]);
const eastWing = roofed(rectangle(5.43,10.711,-1.38,5.62),[[-.332,.012,9.069]]);
const passage = roofed(rectangle(4.39,6.972,5.49,11.89),[[-.028,-.014,3.432]]);
const rearExtension = roofed(rectangle(4.38,6.971,11.79,16.84),[[-.001,.005,7.647]]);

const front = facade([11.29,-12.41],[11.29,-1.16]);
function frontBand(u0,u1,start,end) {
  return [front(u0,start),front(u1,start),front(u1,end),front(u0,end)];
}
const gable = roofed(frontBand(.026,11.226,-.14,.161),[
  [.001,.896,18.940],[-.001,-.910,6.39],
]);
const pilasters = [
  roofed(frontBand(.14,.81,-.15,.231),[[0,0,7.86]]),
  roofed(frontBand(3.43,4.03,-.15,.236),[[0,0,7.70]]),
  roofed(frontBand(7.23,7.84,-.15,.226),[[0,0,7.73]]),
  roofed(frontBand(10.47,11.10,-.15,.226),[[0,0,7.91]]),
];

function cap(u,nap,high) {
  return hull([
    ...ring3(frontBand(u-.43,u+.43,-.66,.08),height(nap)),
    ...ring3(frontBand(u-.45,u+.45,-.75,.24),height(high-.23)),
    ...ring3(frontBand(u-.39,u+.39,-.70,.20),height(high)),
  ]);
}
const capstones = [cap(2.62,8.99,10.48),cap(8.60,8.88,10.59),cap(5.60,11.50,13.56)];
const belt = hull([
  ...ring3(frontBand(.382,10.856,.018,.12),height(7.541)),
  ...ring3(frontBand(.381,10.858,.014,.263),height(7.764)),
  ...ring3(frontBand(.379,10.856,.016,.252),height(7.913)),
]);
const entryApron = hull([
  ...ring3(frontBand(4.27,6.99,-.21,.81),base),
  ...ring3(frontBand(4.35,6.87,-.20,.69),height(.49)),
  ...ring3(frontBand(4.45,6.75,-.19,.47),height(.72)),
]);

const outerFront = facade(front(0,.162),front(1,.162));
const windows = [
  roundArch(outerFront,5.62,1.90,.92,2.77,.27,.54),
  roundArch(outerFront,5.62,2.15,3.27,5.89,.94,.46),
  roundArch(outerFront,2.13,2.11,2.54,5.92,.94,.44),
  roundArch(outerFront,9.09,2.13,2.55,5.92,.94,.44),
  oculus(outerFront,5.62,10.53,1.07,.38),
];
const south = facade([-14.14,-12.41],[11.28,-12.41]);
const north = facade([6.97,16.84],[-7.73,16.84]);
for (const pos of [3.3,8.0,12.8,17.4,22.0]) {
  windows.push(roundArch(south,pos,1.94,2.60,5.77,.83,.36));
}
for (const pos of [4.22,7.40,10.58]) {
  windows.push(roundArch(north,pos,1.54,2.64,5.68,.74,.36));
}
const west = facade([-7.40,16.16],[-7.40,5.59]);
for (const pos of [1.71,5.16,8.54]) {
  windows.push(roundArch(west,pos,1.55,2.70,5.77,.68,.39));
}
const linkSide = facade([6.97,5.65],[6.97,11.77]);
for (const pos of [1.72,4.57]) windows.push(lintel(linkSide,pos,1.24,1.02,2.41,.29));

const building = union([hall,rearHall,westWing,eastWing,passage,rearExtension,
  gable,...pilasters,...capstones,belt,entryApron]).subtract(union(windows));
const overhangs = downFaces(building,base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Zuiderkerk (Delft)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[12.72,-11.27],[13.07,-8.92],[13.66,-6.82],[13.50,-4.41],
      [12.69,-1.63],[12.15,.37],[12.39,3.56],[7.75,11.51],[7.86,15.10],
      [-9.09,9.26],[-11.74,7.34],[-14.99,4.25],[-15.72,.87],[-15.85,-3.35],
      [-15.91,-8.40],[-15.70,-11.61]],
    replacesBuildings: [bag],
    description: 'Neoclassicistische zaalkerk achter de rooilijn van het Achterom, met drie rondboogvensters, een rond venster in het fronton en haaks kruisende daken.',
    realWorld: {
      address: 'Achterom 46, Delft', firstUseYear: 1888, extensionYear: 1916,
      bagRegisteredYear: 1888, bagFootprintM2: 612.54, groundNapM: groundNap,
      ridgeNapM: 12.64, nearFrontPeakAhn5NapM: 13.521, frontPeakNapM: 13.56,
    },
    sources: ['https://nl.wikipedia.org/wiki/Zuiderkerk_(Delft)',
      'https://gereformeerdekerken.info/2019/10/17/afscheiding-en-doleantie-te-delft-en-daarna-4/',
      'https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0030.php',
      'https://commons.wikimedia.org/wiki/Category:Zuiderkerk,_Delft',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0503100000021914',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
