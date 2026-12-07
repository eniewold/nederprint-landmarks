import { Manifold, downFaces, hull, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'gereformeerde-gemeente-rilland';
const origin = [71383, 381542];
const angle = 62.65 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.52;
const base = -.72;
const relative = nap => nap - groundNap;

const naveRoof = [[.005,-.674,9.266],[.006,.691,9.689]];

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,base,relative(14)));
}

function recess(x, y, tx, ty, ix, iy, width, lo, hi, depth, arched = false) {
  const r = width / 2;
  const contour = arched
    ? [[-r,lo],[r,lo],[r,hi-.5*r],[.65*r,hi-.17*r],[0,hi],[-.65*r,hi-.17*r],[-r,hi-.5*r]]
    : [[-r,lo],[r,lo],[r,hi],[-r,hi]];
  return hull(contour.flatMap(([u,z],i) =>
    [-.24,depth].map(d => [x+u*tx+d*ix,y+u*ty+d*iy,
      relative(i<2 ? z : z-1.17*(d+.24))])));
}

const nave = roofed([[-15.31,4.84],[-15.29,-5.39],[6.58,-5.16],[6.52,4.64],[-9.44,4.60]],naveRoof);
const frontGable = roofed([[-15.40,4.84],[-15.38,-5.41],[-14.93,-5.40],[-14.94,4.82]],[
  [.005,-.674,9.356],[.006,.691,9.779],
]);
const sideHall = roofed([[-14.81,4.59],[-9.99,4.60],[-10.00,6.97],[-14.81,6.95]],[
  [-.54,-.034,-.879],[.534,-.017,12.22],
]);
const consistory = roofed([[6.18,-6.36],[17.26,-6.34],[17.24,4.65],[6.11,4.64]],[[.018,.004,4.515]]);
const frontLanding = prism(rect(-15.65,-2.16,-14.92,1.43),base,relative(1.70));
const frontTurret = roofed(rect(-15.45,-.91,-14.44,.32),[[.11,0,11.91],[-.1,0,9.16]]);
const rearVent = hull(rect(5.70,-.77,6.53,.19).flatMap(([x,y])=>[[x,y,relative(8.76)],
  [(x-6.11)*.98+6.28,(y+.29)*.83-.29,relative(10.37)]]));
const cutouts = [
  recess(-15.40,-.42,0,1,1,0,3.54,1.69,4.20,.83),
  recess(-15.40,-3.73,0,1,1,0,1.25,2.50,3.95,.36),
  recess(-15.40,3.01,0,1,1,0,1.35,2.54,4.04,.36),
  recess(-15.40,-.34,0,1,1,0,2.12,5.63,7.23,.42),
  recess(-14.81,5.83,0,1,1,0,.91,2.66,4.13,.37),
  recess(-12.15,6.96,1,0,0,-1,.95,1.67,3.68,.37),
  recess(11.25,4.64,1,0,0,-1,1.48,1.83,3.89,.32),
];
for (const x of [-11.50,-7.43,-3.40,.64,4.11]) {
  const y=-5.39+.23*(x+15.29)/21.87;
  cutouts.push(recess(x,y,1,0,0,1,1.41,2.63,5.05,.32,true));
}
for (const x of [-7.01,-3.07,.83,4.31]) {
  cutouts.push(recess(x,4.62,1,0,0,-1,1.48,2.64,5.05,.35,true));
}
for (const y of [-4.47,-1.80,.92,3.46]) {
  cutouts.push(recess(17.25,y,0,1,-1,0,1.37,2.36,3.87,.31));
}

const detailedChurch = union([nave,frontGable,sideHall,consistory,frontLanding,frontTurret,rearVent])
  .subtract(union(cutouts));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus:church.genus(),
    parts:church.decompose().map(part=>part.boundingBox())}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Gereformeerde Gemeente (Rilland)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-16.65,-5.07],[-16.67,-3.21],[-16.66,-.83],[-16.69,1.59],[-16.65,3.83],[-16.64,5.47],
    [-13.03,7.74],[-10.83,7.72],[-6.74,5.55],[-2.63,5.60],[1.68,5.55],[8.93,5.49],[13.17,5.51],[16.81,5.52]],
  replacesBuildings:['NL.IMBAG.Pand.0703100000021584'],
  description:'Bakstenen zaalkerk aan de Swaanhilstraat met een sobere vernieuwde voorgevel, kleine nokbekroning, zijaanbouw en de lage vergaderzaal achter het schip.',
  realWorld:{address:'Swaanhilstraat 13, Rilland',construction:1889,bagYear:1890,frontRenovation:1958,
    groundNapM:groundNap,bagFootprintM2:344.67,ridgeNapM:9.51,ahnRoofVentNapM:10.37},
  sources:['https://www.gergemrilland.nl/alg/onze-gemeente/onze-geschiedenis',
    'https://breda-en-omgeving.nl/fotos-rilland-deel-3.htm',
    'https://theologienet.nl/bestanden/krabbendijke-geref-gemeente-m-j-goud-j-p-sinke.pdf',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0703100000021584','https://www.ahn.nl/ahn-viewer'],
}});
