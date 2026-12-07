import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'maria-minor-utrecht';
const origin = [136390, 455849];
const angle = 23 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 3.849;
const base = -.72;
const relative = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0344100000025433';

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  }, prism(outline,base,relative(23)));
}

function facadeFrame(start, end) {
  const dx = end[0] - start[0];
  const dy = end[1] - start[1];
  const length = Math.hypot(dx,dy);
  const along = [dx / length,dy / length];
  const outside = [along[1],-along[0]];
  return {
    length,
    point: (width, depth = 0) => [
      start[0] + width*along[0] + depth*outside[0], start[1] + width*along[1] + depth*outside[1],
    ],
  };
}

function recess(frame, centre, profile, depth) {
  return hull(profile.flatMap(([lateral,nap,header]) => [-depth,.52].map(d => [
    ...frame.point(centre + lateral,d), relative(nap + (header ? 1.24*d : 0)),
  ])));
}

function lintel(frame, centre, width, sill, head, depth) {
  const r = width / 2;
  return recess(frame,centre,[[-r,sill],[r,sill],[r,head,true],[-r,head,true]],depth);
}

function arch(frame, centre, width, sill, spring, tip, depth, round = false) {
  const r = width / 2;
  const profile = [[-r,sill],[r,sill],[r,spring,true]];
  if (round) profile.push([.63*r,spring + (tip - spring)*.78,true]);
  profile.push([0,tip,true]);
  if (round) profile.push([-.63*r,spring + (tip - spring)*.78,true]);
  profile.push([-r,spring,true]);
  return recess(frame,centre,profile,depth);
}

function strip(frame, lo, hi, inside, outside) {
  return [frame.point(lo,inside),frame.point(hi,inside),frame.point(hi,outside),frame.point(lo,outside)];
}

function cornice(frame, lo, hi, projection, sill, head) {
  return hull([
    ...ring3(strip(frame,lo,hi,-.42,-.08),relative(sill)),
    ...ring3(strip(frame,lo,hi,-.36,projection),relative(head-.12)),
    ...ring3(strip(frame,lo,hi,-.36,projection),relative(head)),
  ]);
}

const hall = roofed([[-13.86,-1.72],[7.35,-1.72],[8.65,-1.69],[11.00,-1.71],[12.97,-.29],
  [14.30,-1.23],[16.36,-.43],[12.22,10.79],[-13.75,10.06]],
  [[.001,.671,17.221],[.010,-.666,23.458],[-.696,-.238,26.030]]);
const entry = roofed([[7.18,-3.02],[17.88,-3.03],[16.33,-.37],[14.27,-1.18],
  [12.95,-.22],[11.01,-1.63],[7.19,-1.64]], [[.016,-.682,12.473],[1.353,-.096,2.054]]);
const westLink = roofed([[-13.91,-2.72],[-8.75,-2.76],[-8.75,-1.62],[-13.90,-1.64]],
  [[.002,.006,12.236]]);
const southLink = roofed([[-8.80,-3.40],[3.07,-3.15],[3.09,-2.72],[7.42,-2.94],[7.42,-1.62],[-8.78,-1.60]],
  [[.002,.005,12.236]]);
const annex = roofed([[-9.16,-11.08],[-3.29,-11.65],[.93,-10.96],[3.64,-10.90],
  [2.78,-8.70],[3.10,-2.61],[-8.79,-2.67]],
  [[.353,-.012,16.954],[-.301,.034,15.197],[.041,1.126,25.992],
    [.003,-.951,10.586],[.003,.339,17.991]]);
const courtyardWing = roofed([[2.73,-8.65],[3.66,-10.93],[3.56,-12.47],[6.93,-12.57],
  [6.96,-7.46],[5.94,-7.44],[5.87,-8.72]],
  [[.036,.685,16.247],[-.051,-.624,3.797]]);

const streetStart = [16.34,-.39];
const mainFace = facadeFrame(streetStart,[12.22,10.79]);
const gothicFace = facadeFrame([17.88,-3.03],streetStart);
const northFace = facadeFrame([12.22,10.79],[-13.75,10.06]);
const mainMoulding = cornice(mainFace,.07,mainFace.length-.06,.24,14.53,15.19);
const gothicMoulding = cornice(gothicFace,.43,gothicFace.length-.20,.21,14.29,15.00);

const mainDoor = 4.38;
const doorSurround = prism(strip(mainFace,mainDoor-1.10,mainDoor+1.10,-.23,.16),base,relative(7.23));
const doorLedge = cornice(mainFace,mainDoor-1.17,mainDoor+1.17,.23,7.00,7.52);
const gothicCentre = gothicFace.length / 2;
const gothicWall = prism(strip(gothicFace,.07,gothicFace.length-.06,-.55,.026),base,relative(14.79));
const gothicLedge = cornice(gothicFace,.42,gothicFace.length-.17,.15,8.48,8.88);

const details = [
  lintel(mainFace,mainDoor,1.54,3.60,7.42,.61),
  arch(gothicFace,gothicCentre,1.60,3.63,6.76,8.02,.52),
  arch(gothicFace,gothicCentre,1.78,9.17,11.86,13.43,.44),
];
for (const centre of [1.46,4.38,7.30,10.12]) {
  details.push(lintel(mainFace,centre,1.63,11.98,13.84,.38));
  details.push(lintel(mainFace,centre,1.75,8.32,11.31,.40));
  if (centre !== mainDoor) details.push(lintel(mainFace,centre,1.82,4.18,7.16,.41));
}
for (const centre of [2.98,7.04,11.13,15.21,19.36,23.33]) {
  details.push(arch(northFace,centre,1.77,12.74,14.13,15.20,.32,true));
}

const building = union([hall,entry,westLink,southLink,annex,courtyardWing,
  mainMoulding,gothicWall,gothicMoulding,doorSurround,doorLedge,gothicLedge]).subtract(union(details));
const overhangs = downFaces(building,base);
console.log('Overhang',overhangs,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || overhangs.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Maria Minor (Utrecht)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[19.45,-2.0],[18.65,-.60],[17.72,1.33],[17.17,2.91],[16.89,4.35],
      [16.39,5.69],[15.9,7.00],[15.35,8.28],[14.83,9.50],[14.28,10.98],[13.62,12.10]],
    replacesBuildings: [bag],
    description: 'Voormalige oudkatholieke schuilkerk achter een negentiende-eeuwse straatgevel met neogotisch portaal, hoge zaalkap en lagere hofaanbouwen.',
    realWorld: {
      address: 'Achter Clarenburg 6–6A, Utrecht', monument: 36061, construction: '1860–1863',
      bagRegisteredYear: 1860, bagFootprintM2: 497.58, groundNapM: groundNap,
      mainRidgeNapM: 20.388, nearRidgeAhn5NapM: 20.510,
    },
    sources: ['https://monumentenregister.cultureelerfgoed.nl/monumenten/36061',
      'https://www.dbnl.org/tekst/dolf001utre02_01/dolf001utre02_01_0005.php',
      'https://commons.wikimedia.org/wiki/Category:Maria_Minor',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000025433',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
