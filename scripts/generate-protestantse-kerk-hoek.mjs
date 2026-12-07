import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'protestantse-kerk-hoek';
const origin = [42776,370108];
const angle = 1.04 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.526;
const base = -.72;
const relative = nap => nap - groundNap;

const mainPlanes = [[-.001,-1.112,11.209],[.002,1.129,23.205]];
function withRoof(outline, planes) {
  return planes.reduce((mesh, [a,b,d]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(d)/n);
  },prism(outline,base,relative(40)));
}

function recess(x, y, tx, ty, ix, iy, width, lo, hi, depth, arched = true) {
  const r = width / 2;
  const contour = arched
    ? [[-r,lo],[r,lo],[r,hi-1.42*r],[.62*r,hi-.73*r],[0,hi],[-.62*r,hi-.73*r],[-r,hi-1.42*r]]
    : [[-r,lo],[r,lo],[r,hi],[-r,hi]];
  return hull(contour.flatMap(([u,z], i) => [-.23,depth].map(d =>
    [x + u*tx + d*ix,y + u*ty + d*iy,relative(!arched && i >= 2 ? z - 1.15*(d+.23) : z)])));
}

const nave = withRoof([[-9.17,-12.58],[14.92,-12.60],[14.89,1.90],[-9.17,1.88]],mainPlanes);
const upperGableEnds = [
  withRoof(rect(-9.31,-12.56,-8.87,1.86),[[-.001,-1.112,11.45],[.002,1.129,23.446]]),
  withRoof(rect(14.68,-12.58,15.10,1.89),[[-.001,-1.112,11.45],[.002,1.129,23.446]]),
];
const rearWing = withRoof([[-19.68,-10.41],[-9.06,-10.07],[-8.99,-.48],[-19.68,-.27]],
  [[-.002,-1.108,7.474],[-.009,1.106,19.057]]);
const parishHall = withRoof([[-15.25,-.73],[-.83,-.27],[-.84,1.88],[-1.25,4.69],[-.18,4.70],[-.17,5.10],
  [-.93,5.10],[-.90,12.38],[-.17,12.93],[-15.23,9.90]], [[-.001,.019,5.993]]);
const solarGroup = withRoof(rect(-5.65,-11.78,13.07,-6.00), [[.002,1.129,23.355]]);
const frontPiers = [-8.84,-5.01,-1.09,2.83,6.75,10.67,14.60].map(x=>
  withRoof(rect(x-.31,-13.02,x+.31,-12.46), [[0,1.1,22.72]]));
const northPiers = [-5.0,-1.1,2.83,6.74,10.65,14.56].map(x=>
  withRoof(rect(x-.28,1.73,x+.28,2.35), [[0,-1.1,11.11]]));
const tower = union([
  prism(rect(14.65,-7.57,18.86,-3.17),base,relative(9.68)),
  prism(rect(14.71,-7.52,18.82,-3.22),relative(9.52),relative(17.39)),
  prism(rect(14.73,-7.52,18.80,-3.22),relative(17.24),relative(24.39)),
]);
const horizontalCourses = [[8.24,8.75],[15.33,15.86],[17.31,17.92],[23.87,24.38]].map(([lo,hi])=>hull([
  ...ring3(rect(14.79,-7.48,18.78,-3.26),relative(lo)),
  ...ring3(rect(14.54,-7.70,19.0,-3.04),relative(hi-.13)),
  ...ring3(rect(14.54,-7.70,19.0,-3.04),relative(hi)),
]));
const spire = hull([
  ...ring3(rect(15.44,-6.81,18.13,-3.88),relative(24.26)),
  ...ring3(rect(15.65,-6.61,17.98,-4.06),relative(25.28)),
  [16.93,-5.27,relative(31.62)],
]);

const openings = [recess(18.86,-5.37,0,1,-1,0,1.80,2.59,6.82,.60)];
const clockAngles = Array.from({length:12},(_,i)=>i*Math.PI/6);
for (const [x,y,tx,ty,ix,iy] of [[18.80,-5.36,0,1,-1,0],[16.77, -7.52,1,0,0,1],[16.77,-3.22,1,0,0,-1]]) {
  openings.push(recess(x,y,tx,ty,ix,iy,1.30,18.33,21.08,.44));
  openings.push(recess(x,y,tx,ty,ix,iy,.96,12.00,15.12,.42));
  openings.push(hull(clockAngles.flatMap(a=>[[-.20,.60],[.26,.12]].map(([d,r])=>[
    x+d*ix+r*Math.cos(a)*tx,y+d*iy+r*Math.cos(a)*ty,relative(22.64+r*Math.sin(a)),
  ]))));
}
for (const x of [-6.91,-3.01,.90,4.79,8.71,12.58]) {
  openings.push(recess(x,-12.59,1,0,0,1,2.27,3.50,7.57,.48,false));
  if (x>.5) openings.push(recess(x,1.89,1,0,0,-1,2.17,3.57,7.57,.45,false));
}
for (const y of [-.16,-10.64]) openings.push(recess(15.10,y,0,1,-1,0,1.26,4.12,9.15,.42));
for (const x of [-12.66,-9.81,-7.11,-4.31,-2.28]) {
  const y=9.9+(x+15.23)*(12.93-9.90)/(15.23-.17);
  openings.push(recess(x,y,.980,.197,.197,-.98,1.25,3.04,5.29,.43,false));
}
for (const y of [-8.67,-5.86,-3.02]) openings.push(recess(-19.68,y,0,1,1,0,1.46,3.38,7.24,.39));

const detailedChurch = union([nave,...upperGableEnds,rearWing,parishHall,solarGroup,...frontPiers,...northPiers,
  tower,...horizontalCourses,spire]).subtract(union(openings));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus:church.genus(), parts:church.decompose().map(part=>part.boundingBox())}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Protestantse Kerk (Hoek)', origin, xAxis, groundOffsetMetres:0,
  groundSamplePoints:[[-20.85,-10.44],[-20.87,-7.10],[-20.87,-3.54],[-20.79,.74],[-16.52,1.08],[-16.49,4.62],[-16.49,8.62],
    [-15.48,11.14],[-11.26,11.95],[-7.32,12.73],[-3.13,13.57],[.90,13.72],[.28,10.32],[.27,6.84],
    [1.50,3.12],[5.41,3.52],[9.36,3.60],[13.31,3.55],[16.34,2.83],[16.42,-1.92],[19.63,-1.97],
    [20.27,-4.23],[20.21,-6.37],[19.72,-8.76],[16.13,-9.0],[16.09,-13.8],[13.15,-14.21],[9.31,-14.21],
    [5.36,-14.21],[1.28,-14.21],[-2.81,-14.21],[-6.85,-14.23],[-10.39,-14.16],[-10.41,-11.40],
    [-14.45,-11.60],[-18.51,-11.77]],
  replacesBuildings:['NL.IMBAG.Pand.0715100000030474'],
  description:'Herbouwde zaalkerk met de bewaarde historische torenvoet, nieuwe bovenbouw met naaldspits, steile moderne zaalkap en lage nevencentrum.',
  realWorld:{address:'Langestraat 6, Hoek',reopened:2016,architect:'RoosRos architecten',groundNapM:groundNap,highestAhn5NapM:31.047},
  sources:['https://www.terneuzen.nl/app/uploads/2026/02/2024-10-30-Kerkenvisie-Terneuzen.pdf#page=82',
    'https://www.feyter.com/faktor-civilengineering/nl/project/kerkgebouw-hoek/',
    'https://www.kerkrentmeester.nl/app/uploads/2020/06/ZEELAND.pdf#page=115',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0715100000030474','https://www.ahn.nl/ahn-viewer'],
}});
