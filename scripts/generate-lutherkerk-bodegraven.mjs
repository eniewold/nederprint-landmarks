import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'lutherkerk-bodegraven';
const origin = [111162,455429];
const angle = 63.95 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .63;
const base = -.52;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0497100000004963';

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




function oculus(face,centre,nap,r,depth) {
  const profile = Array.from({length: 12},(_,i) => {
    const t = i*Math.PI/6;
    return [r*Math.cos(t),nap+r*Math.sin(t)];
  });
  return opening(face,centre,profile,depth);
}

const left = [-11.318,4.689];
const right = [-10.043,-4.509];
const front = facade(left,right);
const westRoof = [[.004,.947,13.572],[-.003,-.940,13.783]];
const nave = roofed([right,[5.728,-4.509],[5.717,4.614],left],westRoof);
const back = roofed([[5.62,-4.504],[10.974,-4.507],[10.982,4.593],[5.61,4.605]],[
  [.003,.962,9.670],[.006,-.975,9.796],
]);

function bay(u0,u1,inside,outside) {
  return [front(u0,inside),front(u1,inside),front(u1,outside),front(u0,outside)];
}
const frontGable = roofed(bay(.018,9.268,-.24,.17),[
  [.002,.958,13.94],[.005,-.938,14.20],
]);
const pilasters = [
  roofed(bay(.058,.773,-.11,.247),[[.002,.958,13.83],[.005,-.938,14.12]]),
  roofed(bay(2.84,3.54,-.12,.257),[[.002,.958,13.91],[.005,-.938,14.16]]),
  roofed(bay(5.77,6.45,-.12,.253),[[.002,.958,13.90],[.005,-.938,14.15]]),
  roofed(bay(8.48,9.200,-.10,.239),[[.002,.958,13.80],[.005,-.938,14.10]]),
];
const collar = hull([
  ...ring3(bay(3.553,5.749,.092,.146),height(5.639)),
  ...ring3(bay(3.545,5.76,.085,.348),height(5.96)),
  ...ring3(bay(3.558,5.743,.086,.341),height(6.10)),
]);

const approach = hull([
  ...ring3(bay(2.18,7.15,-.38,1.22),base),
  ...ring3(bay(2.24,7.09,-.37,1.19),height(.44)),
  ...ring3(bay(2.51,6.80,-.34,.86),height(.69)),
  ...ring3(bay(2.90,6.39,-.31,.53),height(.84)),
]);

function roseRing(r,depth) {
  return Array.from({length: 16},(_,i) => {
    const t=i*Math.PI/8;
    return [...front(4.64+r*Math.cos(t),depth),height(8.47+r*Math.sin(t))];
  });
}
const medallion = hull([...roseRing(1.05,.11),...roseRing(.83,.30)]);
const outerFront = facade(front(0,.17),front(1,.17));
const windows = [
  roundArch(outerFront,4.64,1.98,.83,3.47,1.04,.49),
  roundArch(outerFront,1.28,.73,6.10,7.74,.44,.32),
  roundArch(outerFront,2.14,.73,6.10,7.74,.44,.32),
  roundArch(outerFront,7.14,.73,6.10,7.74,.44,.32),
  roundArch(outerFront,8.00,.73,6.10,7.74,.44,.32),
  oculus(facade(front(0,.30),front(1,.30)),4.64,8.50,.47,.105),
  oculus(outerFront,4.63,11.38,.29,.19),
  lintel(facade([10.98,-4.50],[10.98,4.58]),4.87,1.27,1.23,3.65,.32),
];
const sideNorth = facade([5.66,4.617],left);
const sideSouth = facade(right,[5.64,-4.509]);
for (const [i,position] of [2.78,6.75,10.72,14.69].entries()) {
  windows.push(roundArch(sideNorth,position,1.60,2.38+.015*i,7.24,.78,.39),
    roundArch(sideSouth,position+.14,1.48,2.40+.019*i,7.18,.79,.38));
}

const building = union([nave,back,frontGable,...pilasters,collar,approach,medallion]).subtract(union(windows));
const overhangs = downFaces(building,base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Lutherkerk (Bodegraven)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-13.11,-4.25],[-13.49,-1.85],[-13.75,.72],[-13.53,3.00],
      [-12.71,5.84],[-9.66,6.20],[-5.48,6.13],[-.97,6.14],[3.91,6.14],
      [7.07,6.01],[10.18,6.08],[12.47,3.63],[12.81,-.15],[12.69,-3.39],
      [7.80,-5.70],[3.80,-5.84],[-2.25,-5.81],[-7.03,-5.88]],
    replacesBuildings: [bag],
    description: 'Eclectische zaalkerk met een pilastergevel, Lutherroos en lagere achterbouw.',
    realWorld: {
      address: 'Noordstraat 2, Bodegraven', firstUseYear: 1871, bagRegisteredYear: 1871,
      bagFootprintM2: 198.69, groundNapM: groundNap, naveRidgeNapM: 13.67,
      rearRidgeNapM: 9.79, frontGableNapM: 14.03, ornamentPeakAhn5NapM: 17.723,
    },
    sources: ['https://pge.nu/index.php/gebouwen/lutherkerk',
      'https://commons.wikimedia.org/wiki/Category:Lutherkerk,_Noordstraat,_Bodegraven',
      'https://bodegraven.jouwweb.nl/kerken-en-pastorieen',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0497100000004963',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
