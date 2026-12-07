import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'onze-lieve-vrouw-onbevlekt-ontvangenkerk-hansweert';
const origin = [58990,385338];
const angle = -32.02 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.180;
const base = -.72;
const relative = nap => nap - groundNap;

const mainPlanes = [[-.005,.922,12.788],[-.001,-.935,13.52]];
function withRoof(outline, planes) {
  return planes.reduce((mesh, [a,b,d]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(d)/n);
  },prism(outline,base,relative(29)));
}

function recess(x, y, tx, ty, ix, iy, width, lo, hi, depth, arched = true) {
  const r = width / 2;
  const contour = arched
    ? [[-r,lo],[r,lo],[r,hi-1.42*r],[.62*r,hi-.73*r],[0,hi],[-.62*r,hi-.73*r],[-r,hi-1.42*r]]
    : [[-r,lo],[r,lo],[r,hi],[-r,hi]];
  return hull(contour.flatMap(([u,z], i) => [-.23,depth].map(d =>
    [x + u*tx + d*ix,y + u*ty + d*iy,relative(!arched && i >= 2 ? z - 1.15*(d+.23) : z)])));
}

const nave = withRoof([[-11.36,-5.01],[13.31,-4.87],[13.33,5.64],[-11.31,5.78]],mainPlanes);
const choir = withRoof([[-11.09,-3.56],[-12.78,-2.62],[-14.64,-1.49],[-14.60,2.10],[-13.16,3.38],[-11.09,4.35]],
  [...mainPlanes,[.894,-.057,23.209]]);
const northChapel = withRoof([[-12.59,3.07],[-8.17,3.08],[-8.09,8.32],[-12.57,8.35]],
  [[1.249,.002,20.482],[-1.338,.033,-6.143]]);
const southChapel = withRoof([[-12.69,-7.49],[-8.42,-7.49],[-8.42,-2.5],[-12.71,-2.52]],
  [[1.251,.009,20.591],[-1.304,-.031,-5.815]]);
const passage = withRoof([[-8.41,-8.50],[4.46,-8.51],[4.46,-7.89],[13.24,-7.89],[13.30,-4.55],[-8.41,-4.7]],
  [[0,.008,4.53]]);
const smallBay = withRoof(rect(7.7,5.40,10.39,7.15), [[-.01,-.92,12.98]]);
const southSideWall = withRoof(rect(12.88,-4.91,13.66,-3.75), [[-1.16,0,24.38]]);
const frontShoulder = withRoof(rect(12.84,4.68,13.40,6.40), [[0,-.96,14.18]]);
const towerShaft = union([
  prism(rect(11.13,-1.42,15.22,2.21),base,relative(9.27)),
  prism(rect(11.15,-1.39,15.18,2.18),relative(9.12),relative(14.86)),
  prism(rect(11.26,-1.35,15.11,2.17),relative(14.67),relative(18.64)),
]);
const cornices = [[6.94,7.45],[11.03,11.61],[14.12,14.73],[18.37,18.64]].map(([lo,hi])=>hull([
  ...ring3(rect(11.25,-1.36,15.10,2.18),relative(lo)),
  ...ring3(rect(11.13,-1.54,15.31,2.36),relative(hi-.13)),
  ...ring3(rect(11.13,-1.54,15.31,2.36),relative(hi)),
]));
const tentRoof = hull([
  ...ring3(rect(10.49,-2.15,15.79,2.64),relative(18.54)),
  [13.70,.47,relative(19.79)],
]);
const roofSupport = hull([
  ...ring3(rect(11.29,-1.31,15.07,2.14),relative(17.53)),
  ...ring3(rect(10.49,-2.15,15.79,2.64),relative(18.47)),
  ...ring3(rect(10.49,-2.15,15.79,2.64),relative(18.59)),
]);
const piers = [-1.66,2.35].map(y => hull([
  ...ring3(rect(14.46,y-.46,15.80,y+.46),base),
  ...ring3(rect(14.46,y-.40,15.56,y+.40),relative(7.10)),
  ...ring3(rect(14.39,y-.32,15.22,y+.32),relative(11.77)),
]));
const sidePiers = [-7.75,-3.97,.24,4.04].map(x=>
  withRoof(rect(x-.47,5.49,x+.47,6.39),[[0,-.94,13.29]]));
const choirPiers = [[-14.65,-1.04,-38],[-14.55,1.71,31],[-12.97,3.17,56],[-12.86,-2.77,-30]].map(([x,y,a]) =>
  hull([...ring3(rect(-.47,-.35,.47,.44),base),...ring3(rect(-.42,-.28,.42,.34),relative(8.42))])
    .rotate([0,0,a]).translate([x,y,0]));

const openings = [recess(15.22,.42,0,1,-1,0,1.70,1.25,5.88,.63),
  recess(15.19,.44,0,1,-1,0,.92,6.18,9.95,.43)];
for (const [x,y,tx,ty,ix,iy] of [[15.18,.40,0,1,-1,0],[11.15,.40,0,1,1,0],[13.17,2.18,1,0,0,-1],
  [13.17,-1.39,1,0,0,1]]) {
  for (const shift of [-.61,.61]) openings.push(recess(x+tx*shift,y+ty*shift,tx,ty,ix,iy,.88,11.85,13.99,.41));
}
const clockOutline = Array.from({length:12},(_,i)=>i*Math.PI/6);
openings.push(hull([
  ...clockOutline.map(a=>[15.36,.41+.75*Math.cos(a),relative(16.55+.75*Math.sin(a))]),
  ...clockOutline.map(a=>[14.97,.41+.10*Math.cos(a),relative(16.55+.10*Math.sin(a))]),
]));
for (const x of [-5.91,-1.85,2.04,5.95,9.94]) {
  openings.push(recess(x,5.74,1,0,0,-1,1.53,4.29,9.27,.45));
  openings.push(recess(x,-4.98,1,0,0,1,1.51,4.82,9.31,.45));
}
for (const y of [-.53,.71,1.88]) openings.push(recess(-14.63,y,0,1,1,0,.65,4.22,8.85,.40));
openings.push(recess(-10.40,8.34,1,0,0,-1,1.23,2.70,5.71,.41),
  recess(-10.47,-7.49,1,0,0,1,1.22,2.70,5.69,.41));
for (const x of [1.73,3.76,6.57,8.61]) openings.push(recess(x,x>=4.46?-7.89:-8.51,1,0,0,1,.95,2.08,3.86,.34,false));

const detailedChurch = union([nave,choir,northChapel,southChapel,passage,smallBay,southSideWall,frontShoulder,
  towerShaft,...cornices,tentRoof,roofSupport,...piers,...sidePiers,...choirPiers]).subtract(union(openings));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus:church.genus(), parts:church.decompose().map(part=>part.boundingBox())}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Onze-Lieve-Vrouw Onbevlekt Ontvangenkerk (Hansweert)', origin, xAxis, groundOffsetMetres:0,
  groundSamplePoints:[[-16.14,-1.89],[-16.1,.42],[-16.04,2.88],[-14.41,4.27],[-13.68,6.58],[-13.61,9.46],[-10.74,9.54],
    [-7.25,8.12],[-4.18,7.43],[-.4,7.43],[3.77,7.41],[6.62,7.68],[8.95,8.24],[11.37,7.67],[14.4,7.55],
    [14.81,5.23],[15.27,3.58],[17.04,2.46],[16.95,.44],[16.95,-1.88],[15.55,-3.92],[14.49,-6.85],
    [14.39,-9.17],[11.23,-9.13],[7.25,-9.17],[3.4,-9.64],[-.47,-9.71],[-4.7,-9.62],[-8.65,-9.44],[-11.88,-8.64],[-14.21,-7.57],[-14.35,-4.5]],
  replacesBuildings:['NL.IMBAG.Pand.0703100000012909'],
  description:'Neoromaanse zaalkerk met een hoekige koorsluiting, twee lage zijkapellen en een vierkante klokkentoren met lage koperen tentkap.',
  realWorld:{address:'Kerklaan 9, Hansweert',architect:'Theo Asseler',constructionYears:[1870,1871],groundNapM:groundNap,highestAhnNapM:19.740},
  sources:['https://kerkfotografie.nl/onze-lieve-vrouwe-onbevlekt-ontvangen-hansweert/',
    'https://www.wonenalacarte.nl/nieuws/nieuwe-toekomst-voor-kerklocatie-in-hansweert-stap-dichterbij/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0703100000012909','https://www.ahn.nl/ahn-viewer'],
}});
