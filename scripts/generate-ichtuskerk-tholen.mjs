import { Manifold, downFaces, hull, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'ichtuskerk-tholen';
const origin = [74068, 394486];
const angle = -60.10 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .45;
const base = -.90;
const relative = nap => nap - groundNap;

const mainPlanes = [[-.016,-.973,9.917],[-.009,1.001,10.074]];
const rearPlanes = [[.003,-.688,4.525],[.004,.701,7.385]];

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(19)));
}

function recess(x, y, tx, ty, ix, iy, outline, depth) {
  return hull(outline.flatMap(([u,z],i) =>
    [-.22,depth].map(d => [x+u*tx+d*ix,y+u*ty+d*iy,
      relative(i<2 ? z : z-1.17*(d+.22))])));
}

function rectangle(width, lo, hi) {
  const r = width/2;
  return [[-r,lo],[r,lo],[r,hi],[-r,hi]];
}

const hall = roofed([[-.62,-5.66],[19.53,-5.66],[19.57,5.35],[5.41,5.54],[-.47,5.64]],mainPlanes);
const gable = roofed(rect(19.08,-5.68,19.65,5.37),[[ -.016,-.973,10.02],[-.009,1.001,10.17]]);
const rear = roofed(rect(-19.68,-5.67,-3.04,2.52),rearPlanes);
const transept = roofed(rect(-6.34,-5.66,-.41,5.59),[
  [-1.043,.010,2.696],[.960,.017,8.841],[0,.94,9.14],[0,-.8,9.05],
]);
const rearFlat = roofed([[-22.47,-5.67],[-19.45,-5.67],[-19.42,1.36],[-22.68,1.36]],[[.024,.001,4.024]]);
const roofedRearEnd = roofed([[-22.68,1.05],[-17.63,1.05],[-17.57,3.83],[-22.77,3.82]],[
  [.03,-.734,6.772],[-.013,.739,2.346],
]);
const gardenHall = roofed(rect(-17.72,1.59,-5.94,3.83),[[.007,-.013,2.933]]);
const northWing = roofed(rect(5.43,5.19,15.12,9.83),[[.882,.014,-1.055],[-.923,.013,18.221]]);
const linkWing = roofed([[-.54,5.25],[5.89,5.25],[5.89,9.86],[-.48,9.90]],[[.004,-.002,3.253]]);
const tower = roofed(rect(16.53,-2.39,19.66,.08),[[.003,.002,14.817]]);
const entryLanding = prism(rect(19.25,-5.05,19.85,-2.39),base,relative(.54));

const cutouts = [
  recess(19.65,-3.96,0,1,-1,0,rectangle(2.42,.63,4.51),.32),
  recess(19.65,2.88,0,1,-1,0,rectangle(2.28,1.81,2.93),.36),
  recess(-.62,.24,0,1,1,0,[[-.43,6.69],[.43,6.69],[.64,7.10],[.49,7.59],[0,7.73],[-.49,7.59],[-.64,7.10]],.29),
  recess(12.3,9.81,1,0,0,-1,rectangle(2.54,.69,3.03),.36),
  recess(3.21,9.89,1,0,0,-1,rectangle(2.38,.73,2.58),.24),
];
for (const x of [3.7,7.7,11.67,15.55]) {
  cutouts.push(recess(x,-5.65,1,0,0,1,rectangle(1.47,1.87,3.83),.31));
}

const openingProfile = [[17.19,10.29],[18.82,10.29],[18.82,13.23],
  [18.005,14.24],[17.19,13.23]];
const bellOpening = hull(openingProfile.flatMap(([x,z]) => [-2.65,.32].map(y => [x,y,relative(z)])));
const detailedChurch = union([hall,gable,rear,transept,rearFlat,roofedRearEnd,gardenHall,
  northWing,linkWing,tower,entryLanding]).subtract(union([...cutouts,bellOpening]));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 1) {
  throw new Error(JSON.stringify({unsupported, genus:church.genus(),
    parts:church.decompose().map(part=>part.boundingBox())}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Ichthuskerk (Tholen)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[20.62,-5.20],[20.65,-3.21],[20.64,-.83],[20.61,1.59],[20.64,3.83],[20.65,5.45],
    [16.54,6.00],[14.60,10.66],[11.68,10.69],[7.12,10.64],[3.32,10.69]],
  replacesBuildings:['NL.IMBAG.Pand.0716100000214333'],
  description:'Gereformeerde zaalkerk aan de Doelweg met een modernistische gevel uit 1964, open betonnen klokkenstoel, zadeldak en lagere achtervleugels.',
  realWorld:{address:'Doelweg 7, Tholen',originalYear:1889,rebuildingYear:1964,groundNapM:groundNap,bagFootprintM2:499.48,
    roofNapM:10,concreteTowerNapM:14.87,metalCrestAhnNapM:16.742},
  sources:['https://www.erfgoedzeeland.nl/media/3xnnaw2g/kerkenvisie-tholen-aangepast-20042023.pdf#page=80',
    'https://www.nederland-in-beeld.nl/Zeeland/Tholen/Doelweg.html',
    'https://www.tholen.nl/sport-recreatie-en-cultuur/kunst-en-cultuur/gemeentelijke-monumentenlijst',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0716100000214333','https://www.ahn.nl/ahn-viewer'],
}});
