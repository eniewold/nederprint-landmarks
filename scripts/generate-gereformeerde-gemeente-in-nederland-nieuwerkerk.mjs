import { Manifold, downFaces, hull, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'gereformeerde-gemeente-in-nederland-nieuwerkerk';
const origin = [59261,407510];
const angle = -2.87 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -.51;
const base = -.7;
const relative = nap => nap - groundNap;

const northRoof = [-.002,-.937,6.316];
const southRoof = [-.001,1.031,10.484];
const frontHip = [.87,0,20.54];

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(14)));
}

function recess(x, y, tx, ty, ix, iy, width, lo, hi, depth) {
  return hull([[-width/2,lo],[width/2,lo],[width/2,hi],[-width/2,hi]].flatMap(([u,z],i) =>
    [-.24,depth].map(d => [x+u*tx+d*ix,y+u*ty+d*iy,
      relative(i<2 ? z : z-1.17*(d+.24))])));
}

const formerSchool = roofed([[-15.85,-5.70],[6.58,-5.61],[6.57,2.52],[-15.89,2.52]],
  [northRoof,southRoof,frontHip]);
const widenedHall = roofed(rect(-14.35,2.21,6.40,5.25),
  [[-.004,-.585,5.404],[.723,.001,13.962],northRoof]);
const rearWing = roofed([[6.27,-5.60],[13.08,-5.57],[13.06,.12],[16.24,.14],[16.27,5.13],[6.21,5.24]],
  [[.001,.009,2.556]]);
const dormer = roofed(rect(-14.41,-2.61,-10.04,-.03),[[.004,-.17,7.99]]);
const roofVent = hull([[5.47,-2.83,7.53],[6.33,-2.83,7.53],[6.33,-2.04,7.53],[5.47,-2.04,7.53],
  [5.66,-2.64,8.85],[6.12,-2.64,8.85],[6.12,-2.20,8.85],[5.66,-2.20,8.85]]
  .map(([x,y,z])=>[x,y,relative(z)]));
const frontStep = prism(rect(-16.29,-3.86,-15.60,-2.35),base,relative(-.03));

const cutouts = [
  recess(-15.87,-3.07,0,1,1,0,1.18,-.07,2.14,.28),
  recess(-15.87,-.84,0,1,1,0,1.40,.56,2.62,.24),
  recess(-15.87,1.32,0,1,1,0,1.14,.52,2.56,.23),
  recess(-15.88,-1.62,0,1,1,0,1.06,3.54,5.99,.29),
  recess(-15.88,-2.69,0,1,1,0,.92,3.46,4.96,.29),
  recess(-15.88,-.57,0,1,1,0,.92,3.46,4.96,.29),
  recess(-13.08,-.03,1,0,0,-1,1.27,6.94,8.23,.27),
  recess(-11.29,-.03,1,0,0,-1,1.27,6.94,8.23,.27),
  recess(-14.32,4.25,0,1,1,0,1.45,-.04,2.25,.25),
];
for (const x of [-14.04,-9.41,-4.68,.02,4.66]) {
  cutouts.push(recess(x,-5.66,1,0,0,1,1.38,.40,3.33,.26));
}
for (const x of [-10.49,-7.42,-3.57,.14,3.58]) {
  cutouts.push(recess(x,5.24,1,0,0,-1,1.16,.41,1.98,.24));
}

const detailedChurch = union([formerSchool,widenedHall,rearWing,dormer,roofVent,frontStep]).subtract(union(cutouts));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus:church.genus(),
    parts:church.decompose().map(part=>part.boundingBox())}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Gereformeerde Gemeente in Nederland (Nieuwerkerk)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17.01,-5.03],[-17.04,-2.78],[-17.05,.14],[-16.97,2.38],[-16.98,4.72],[-12.25,6.22],
    [-8.71,6.21],[-4.23,6.31],[.79,6.20],[5.56,6.23],[10.49,6.12],[14.79,6.07]],
  replacesBuildings:['NL.IMBAG.Pand.1676100000453884'],
  description:'Voormalige School met de Bijbel, herkenbaar aan de bakstenen voorgevel met wolfseind en dakkapel, het doorlopende dak over de zijbeuk en de lage platte achterbouw.',
  realWorld:{street:'Stationsstraat, Nieuwerkerk',bagYear:1905,groundNapM:groundNap,bagFootprintM2:331.82,
    mainRidgeNapM:8.32,ahnVentNapM:8.94},
  sources:['https://www.rd.nl/artikel/1101662-onopvallende-kerken-van-ggin-nieuwerkerk-tot-doopsgezind-workum',
    'https://020apps.nl/mip/beschrijvingen/Duiveland.pdf','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1676100000453884',
    'https://www.ahn.nl/ahn-viewer'],
}});
