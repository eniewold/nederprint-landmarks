import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hoofdstraatkerk-leiderdorp';
const origin = [96009,462470];
const angle = 25.31 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .30;
const base = -.60;
const height = nap => nap - groundNap;
const bag = 'NL.IMBAG.Pand.0547100000293111';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor = base) {
  return planes.reduce((mesh, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -height(c) / n);
  }, prism(outline, floor, height(38)));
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

function oculus(face,centre,nap,r,depth) {
  const profile = Array.from({length: 12},(_,i) => {
    const t = i*Math.PI/6;
    return [r*Math.cos(t),nap+r*Math.sin(t)];
  });
  return opening(face,centre,profile,depth);
}

// De gebroken kap heeft aan weerszijden van het middenschip een zichtbare knik.
const aisle = roofed([[-13.27,-9.27],[10.61,-9.27],[10.64,-8.70],[10.52,8.49],[-13.27,8.63]],[
  [.001,.932,18.525],[.002,-.957,17.886],[0,0,14.18],
]);
const upperNave = roofed([[-13.25,-5.24],[10.61,-5.24],[10.55,3.98],[-13.23,3.96]],[
  [-.001,.979,19.234],[.003,-1.035,18.160],[-.881,-.006,23.972],
]);
const shoulder = roofed([[-13.24,-5.52],[10.69,-5.46],[10.55,4.27],[-13.28,4.24]],[
  [-.001,1.08,19.35],[.003,-1.102,18.65],[-.88,0,24.24],[0,0,14.43],
]);


const vestry = roofed([[9.99,-6.84],[12.35,-6.77],[12.38,-8.35],[15.11,-8.37],
  [15.11,-6.71],[15.74,-6.70],[15.74,5.92],[12.33,5.94],[12.33,7.97],
  [10.40,7.98],[10.42,2.18]],[
  [-.928,.003,20.318],[-.023,-.887,11.112],[-.041,.946,12.827],[0,0,8.96],
]);
const vestryLow = roofed(rectangle(12.22,15.10,-8.70,-6.78),[[.021,.032,3.926]]);
const rearLink = roofed(rectangle(9.88,12.48,-9.23,-6.66),[[-1.028,.146,17.799]]);
const entryNorth = roofed(rectangle(-15.80,-12.97,1.34,3.81),[[.786,-.105,17.084]]);
const entrySouth = roofed(rectangle(-15.81,-12.97,-5.04,-2.62),[[.731,.120,16.455]]);

function extrudeCrossSection(x,depth,points) {
  return prism(points.map(([y,z])=>[y,height(z)]),0,depth).transform([
    0,1,0,0, 0,0,1,0, 1,0,0,0, x,0,0,1,
  ]);
}
const steppedGable = extrudeCrossSection(-13.51,.64,[
  [-9.16,groundNap+base],[-9.16,9.85],[-8.37,9.85],[-8.37,10.72],[-7.44,10.72],
  [-7.44,11.76],[-6.50,11.76],[-6.50,12.84],[-5.58,12.84],[-5.58,14.08],
  [-4.62,14.08],[-4.62,15.30],[-3.63,15.30],[-3.63,16.54],[-2.64,16.54],
  [-2.64,17.71],[-1.60,17.71],[-1.60,18.81],[.37,18.81],[.37,17.53],
  [1.50,17.53],[1.50,16.26],[2.46,16.26],[2.46,15.12],[3.44,15.12],[3.44,14.00],
  [4.42,14.00],[4.42,12.76],[5.41,12.76],[5.41,11.71],[6.40,11.71],[6.40,10.68],
  [7.39,10.68],[7.39,9.64],[8.49,9.64],[8.49,groundNap+base],
]);
// Afzonderlijke doorlopende bouwdelen voor de gemetselde schacht, dakvoet en klokkenstoel.
const lowerTower = hull([
  ...ring3(rectangle(-17.12,-12.72,-2.74,1.45),base),
  ...ring3(rectangle(-17.11,-12.79,-2.72,1.43),height(6.78)),
  ...ring3(rectangle(-16.53,-12.83,-2.54,1.29),height(15.85)),
]);
const upperTower = hull([
  ...ring3(rectangle(-16.23,-12.98,-2.27,1.03),height(15.58)),
  ...ring3(rectangle(-16.15,-12.92,-2.19,1.02),height(22.40)),
]);
function rectangleCourse(x0,x1,y0,y1,nap,bevel) {
  return hull([
    ...ring3(rectangle(x0+bevel,x1-bevel,y0+bevel,y1-bevel),height(nap-bevel-.08)),
    ...ring3(rectangle(x0,x1,y0,y1),height(nap)),
    ...ring3(rectangle(x0,x1,y0,y1),height(nap+.12)),
    ...ring3(rectangle(x0+.08,x1-.08,y0+.08,y1-.08),height(nap+.22)),
  ]);
}
const towerCourses = [
  rectangleCourse(-17.23,-12.68,-2.83,1.55,6.70,.20),
  rectangleCourse(-16.75,-12.55,-2.73,1.48,15.97,.31),
  rectangleCourse(-16.61,-12.49,-2.70,1.53,22.46,.56),
];
const centre = [-14.551,-.579];
function octagon(x,y,r,corner=r*.415) {
  return [[x-r,y-corner],[x-corner,y-r],[x+corner,y-r],[x+r,y-corner],
    [x+r,y+corner],[x+corner,y+r],[x-corner,y+r],[x-r,y+corner]];
}
const ring = (r,z) => ring3(octagon(...centre,r),height(z));
const skirt = hull([
  ...ring3(rectangle(-16.51,-12.60,-2.62,1.45),height(22.63)),
  ...ring(1.09,24.84),...ring(.94,25.06),
]);
const lantern = hull([
  ...ring(.875,24.79),...ring(1.00,25.39),...ring(.995,27.50),
]);
const lanternCap = hull([
  ...ring(.91,27.24),...ring(1.12,27.59),...ring(1.10,27.77),
  ...ring(.88,28.28),...ring(.63,28.80),...ring(.46,29.28),
]);
const knob = hull([
  ...ring(.39,29.11),...ring(.43,29.66),...ring(.64,29.88),
  ...ring(.63,30.23),...ring(.52,30.48),...ring(.39,30.67),...ring(.30,30.83),
]);
// De smalle stang en vaan zijn voor de schaal als één korte spits vereenvoudigd.
const tip = hull([
  ...ring(.41,30.38),...ring(.40,31.02),...ring(.29,31.94),[-14.56,-.564,height(34.15)],
]);

const hollows = [];
const naveSouth = facade([-13.28,-9.27],[10.60,-9.27]);
const naveNorth = facade([10.51,8.54],[-13.27,8.63]);
for (const face of [naveSouth,naveNorth]) {
  for (const centre of [2.28,6.11,9.97,13.87,17.79,21.32]) {
    hollows.push(roundArch(face,centre,1.56,2.26,6.47,.85,.53));
  }
}
const mainDoor = facade([-17.11,1.44],[-17.11,-2.75]);
hollows.push(roundArch(mainDoor,2.08,2.31,.88,4.15,1.10,.47));
const middleFace = facade([-16.72,1.34],[-16.72,-2.61]);
hollows.push(roundArch(middleFace,1.99,1.27,8.32,12.39,.75,.49));
const gableFace = facade([-13.51,8.49],[-13.51,-9.16]);
for (const u of [2.99,14.32]) hollows.push(roundArch(gableFace,u,1.24,2.46,6.18,.77,.53));
const towerFront = facade([-16.18,1.02],[-16.18,-2.20]);
for (const shift of [-.38,.38]) hollows.push(roundArch(towerFront,1.61+shift,.60,16.73,18.31,.41,.42));
hollows.push(oculus(towerFront,1.61,20.22,.55,.31));
const northFace = facade([-12.94,1.02],[-16.18,1.02]);
const southFace = facade([-16.19,-2.19],[-12.94,-2.19]);
for (const face of [northFace,southFace]) {
  hollows.push(roundArch(face,1.64,1.14,16.94,20.03,.67,.40));
}
const timberFaces = octagon(...centre,.993);
for (const [i,a] of timberFaces.entries()) {
  const b = timberFaces[(i+1)%timberFaces.length];
  const mid = Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  hollows.push(roundArch(facade(a,b),mid,.52,25.56,26.86,.34,.15));
}
const rearFace = facade([15.73,-6.70],[15.74,5.92]);
for (const centre of [1.94,4.79,7.68,10.68]) hollows.push(lintel(rearFace,centre,1.11,1.42,4.22,.36));

const churchMesh = union([aisle,upperNave,shoulder,vestry,vestryLow,rearLink,entryNorth,entrySouth,
  steppedGable,lowerTower,upperTower,...towerCourses,skirt,lantern,lanternCap,knob,tip]);
const building = churchMesh.subtract(union(hollows));

const unsupported = downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if (building.decompose().length !== 1 || building.genus() !== 0 || unsupported.length > 0) {
  throw new Error('Controleer openingen, verbonden delen en steunvrije onderkanten');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name: 'Hoofdstraatkerk (Leiderdorp)', origin,xAxis,groundOffsetMetres: 0,
    groundSamplePoints: [[-18.87,-5.90],[-18.72,-3.22],[-18.77,-.78],[-18.68,1.74],[-18.54,4.25],
      [-16.70,5.55],[-14.82,7.97],[-14.58,9.93],[-11.26,9.99],[-8.68,10.17],
      [-5.47,10.04],[-2.42,10.12],[.48,10.14],[3.64,10.06],[6.71,10.04],
      [9.58,10.02],[11.52,9.24],[13.62,7.46],[15.51,7.30],[17.31,5.62],
      [17.12,2.71],[17.13,-.31],[17.22,-3.09],[17.12,-6.59],[16.71,-8.44],
      [15.56,-9.93],[12.24,-10.28],[9.81,-10.68],[6.48,-10.71],[3.21,-10.66],
      [-.51,-10.75],[-4.11,-10.59],[-7.21,-10.65],[-10.56,-10.62],
      [-14.66,-10.38],[-14.66,-7.95],[-14.73,-6.47]],
    replacesBuildings: [bag],
    description: 'Neorenaissance kerk met getrapte voorgevel, gebroken langskap, consistorie en een ingebouwde toren met achtkante klokkenstoel.',
    realWorld: {
      address: 'Hoofdstraat 73, Leiderdorp', bagRegisteredYear: 1890, openedYear: 1891,
      bagFootprintM2: 531.78, groundNapM: groundNap, ridgeNapM: 18.70,
      towerCorniceNapM: 22.46, topAhn5NapM: 35.867, topAhn4NapM: 33.562, modelTopNapM: 34.15,
    },
    sources: ['https://www.ggleiderdorp.nl/index.php?Itemid=106&catid=12&id=16%3Ageschiedenis-van-het-kerkgebouw&option=com_content&view=article',
      'https://commons.wikimedia.org/wiki/Category:Hoofdstraatkerk,_Leiderdorp',
      'https://www.rd.nl/artikel/stormen-kregen-hoofdstraatkerk-leiderdorp-niet-weg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0547100000293111',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
