import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'gereformeerde-kerk-bruinisse';
const origin = [65615,409190];
const angle = 45.94 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .665;
const base = -.72;
const relative = nap => nap - groundNap;

const mainPlanes = [[.007,-.896,11.595],[-.006,.892,12.888]];
function withRoof(outline, planes) {
  return planes.reduce((mesh, [a,b,d]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(d)/n);
  },prism(outline,base,relative(25)));
}

function recess(x, y, tx, ty, ix, iy, width, lo, hi, depth, arched = true) {
  const r = width / 2;
  const contour = arched
    ? [[-r,lo],[r,lo],[r,hi-1.42*r],[.62*r,hi-.73*r],[0,hi],[-.62*r,hi-.73*r],[-r,hi-1.42*r]]
    : [[-r,lo],[r,lo],[r,hi],[-r,hi]];
  return hull(contour.flatMap(([u,z], i) => [-.23,depth].map(d =>
    [x + u*tx + d*ix,y + u*ty + d*iy,relative(!arched && i >= 2 ? z - 1.15*(d+.23) : z)])));
}

const nave = withRoof([[-8.37,-6.55],[11.34,-6.52],[11.32,5.49],[-8.36,5.46]],mainPlanes);
const choir = withRoof([[-7.85,-6.54],[-11.02,-4.64],[-13.06,-1.89],[-13.03,1.76],
  [-10.94,4.77],[-7.91,5.46]], [...mainPlanes,[.656,-.609,16.408],[.891,.099,18.582],[.556,.727,16.754]]);
const forwardWall = withRoof(rect(10.94,-6.25,11.55,5.22),[[0,-.912,11.79],[0,.91,13.07]]);
const towerSill = withRoof(rect(9.54,-1.96,11.42,.82),[[.08,0,12.20]]);
const tower = prism(rect(9.62,-1.85,11.44,.68),relative(10.27),relative(14.98));
const cornice = hull([
  ...ring3(rect(9.64,-1.85,11.44,.68),relative(14.47)),
  ...ring3(rect(9.39,-2.05,11.70,.90),relative(14.92)),
  ...ring3(rect(9.39,-2.05,11.70,.90),relative(15.09)),
]);
const spire = hull([
  ...ring3(rect(9.42,-2.02,11.67,.87),relative(15.06)),
  ...ring3(rect(9.72,-1.63,11.35,.49),relative(15.81)),
  [10.60,-.53,relative(18.35)],
]);
const buttresses = [];
for (const x of [-7.65,-3.39,.89,5.19,9.40]) {
  buttresses.push(withRoof(rect(x-.47,-6.86,x+.47,-6.34),[[0,1.13,14.46]]));
  buttresses.push(withRoof(rect(x-.47,5.27,x+.47,5.82),[[0,-1.13,12.85]]));
}
for (const [x,y,a] of [[-11.13,-4.79,128],[-13.08,-1.72,90],[-13.05,1.61,80],[-10.86,4.65,33]]) {
  buttresses.push(hull([...ring3(rect(-.49,-.41,.49,.43),base),...ring3(rect(-.43,-.29,.43,.32),relative(6.43))])
    .rotate([0,0,a]).translate([x,y,0]));
}

const openings = [recess(11.55,-.56,0,1,-1,0,1.98,.63,3.54,.56,false),
  recess(11.55,-.55,0,1,-1,0,1.58,4.35,10.36,.51)];
for (const y of [-3.93,2.77]) openings.push(recess(11.55,y,0,1,-1,0,1.26,2.84,8.07,.42));
for (const x of [-5.47,-1.20,3.08,7.36]) {
  openings.push(recess(x,-6.54,1,0,0,1,1.62,3.10,7.57,.48));
  openings.push(recess(x,5.48,1,0,0,-1,1.62,3.10,7.57,.48));
}
for (const [x,y,tx,ty,ix,iy] of [[11.44,-.58,0,1,-1,0],[9.62,-.58,0,1,1,0],[10.53,-1.85,1,0,0,1],
  [10.53,.68,1,0,0,-1]]) {
  openings.push(recess(x,y,tx,ty,ix,iy,.96,12.94,14.74,.34));
}

const detailedChurch = union([nave,choir,forwardWall,towerSill,tower,cornice,spire,...buttresses]).subtract(union(openings));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus:church.genus(), parts:church.decompose().map(part=>part.boundingBox())}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Gereformeerde Kerk (Bruinisse)', origin, xAxis, groundOffsetMetres:0,
  groundSamplePoints:[[-14.28,-2.47],[-14.38,-.16],[-14.27,2.39],[-12.56,4.19],[-11.11,6.00],[-8.88,6.70],
    [-5.60,6.83],[-1.95,6.82],[2.12,6.81],[5.98,6.8],[9.98,6.79],[12.52,6.43],[12.65,3.18],[12.63,-.43],
    [12.61,-4.1],[12.6,-7.41],[8.79,-7.89],[4.42,-7.89],[.24,-7.89],[-3.72,-7.91],[-8.07,-7.87],[-11.17,-6.33],[-12.91,-4.85]],
  replacesBuildings:['NL.IMBAG.Pand.1676100000449837'],
  description:'Neoclassicistische zaalkerk aan de Noorddijk met een vijfzijdige sluiting en een kleine houten geveltoren.',
  realWorld:{address:'Noorddijk 4, Bruinisse',architect:'A. van den Broek',year:1904,groundNapM:groundNap,highestAhnNapM:18.155},
  sources:['https://erfgoedschouwenduiveland.nl/erfgoed-themaopen-monumentendag/bruinisse',
    'https://www.dbnl.org/tekst/sten009monu09_01/sten009monu09_01.pdf#page=150',
    'https://whichmuseum.nl/plaats/bruinisse-421','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1676100000449837',
    'https://www.ahn.nl/ahn-viewer'],
}});
