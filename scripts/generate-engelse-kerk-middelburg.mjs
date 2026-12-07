import { Manifold, downFaces, hull, prism, rect, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'engelse-kerk-middelburg';
const origin = [31597,391522];
const angle = 38.30 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.759;
const base = -.72;
const relative = nap => nap - groundNap;

const mainPlanes = [[0,-1.60,18.362],[-.004,1.638,18.332]];
function withRoof(outline, planes) {
  return planes.reduce((mesh, [a,b,d]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(d)/n);
  },prism(outline,base,relative(30)));
}

function recess(x, y, tx, ty, ix, iy, width, lo, hi, depth, pointed = true) {
  const r = width / 2;
  const contour = pointed
    ? [[-r,lo],[r,lo],[r,hi-1.48*r],[.62*r,hi-.75*r],[0,hi],[-.62*r,hi-.75*r],[-r,hi-1.48*r]]
    : [[-r,lo],[r,lo],[r,hi],[-r,hi]];
  return hull(contour.flatMap(([u,z], i) => [-.23,depth].map(d =>
    [x + u*tx + d*ix,y + u*ty + d*iy,relative(!pointed && i >= 2 ? z - 1.15*(d+.23) : z)])));
}

const nave = withRoof([[-6.94,4.01],[-6.66,-4.09],[7.64,-4.02],[7.36,4.04]],mainPlanes);
const choir = withRoof([[6.72,-4.02],[7.64,-4.02],[9.94,-1.89],[9.66,1.92],[7.36,4.04],[6.68,4.04]], [
  ...mainPlanes,[-1.08,1.436,25.394],[-2.363,-.277,34.839],[-1.277,-1.395,27.058],
]);
const westCoping = withRoof([[-6.95,4.01],[-6.66,-4.09],[-6.06,-4.09],[-6.33,4.01]], [
  [0,-1.60,18.60],[-.004,1.638,18.60],
]);
const roofHatch = withRoof(rect(.84,-2.14,2.34,-.92), [
  [1.01,0,14.61],[-1.07,0,17.92],[0,1.74,19.82],
]);
const portalJamb = withRoof(rect(-6.48,-4.29,-4.58,-3.87), [[.83,0,12.02],[-.89,0,2.56]]);

const openings = [recess(-5.52,-4.29,1,0,0,1,1.17,2.81,5.57,.52),
  recess(-5.52,-4.29,1,0,0,1,.97,5.67,7.36,.41),
  recess(1.59,-2.14,1,0,0,1,.86,15.28,16.56,.31,false)];
for (const x of [-2.84,.58,4.22]) {
  const y=-4.09+.07*(x+6.66)/14.30;
  openings.push(recess(x,y,1,0,0,1,1.96,5.94,11.44,.55));
}
openings.push(recess(8.76,-2.99,.735,.678,-.678,.735,1.68,5.97,11.37,.52),
  recess(9.80,.025,-.073,.997,-.997,-.073,1.79,5.97,11.11,.48),
  recess(8.46,3.03,-.735,.678,-.678,-.735,1.58,5.97,11.01,.50));
for (const x of [-2.83,.56,4.20]) openings.push(recess(x,4.03,1,0,0,-1,1.55,5.96,10.94,.39));

const detailedChurch = union([nave,choir,westCoping,roofHatch,portalJamb]).subtract(union(openings));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus:church.genus(), parts:church.decompose().map(part=>part.boundingBox())}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Engelse Kerk (Middelburg)', origin, xAxis, groundOffsetMetres:0,
  groundSamplePoints:[[-7.55,-4.55],[-5.65,-4.95],[-2.78,-5.00],[.12,-4.95],[3.14,-4.93],[6.64,-4.91],[8.46,-4.65],
    [10.33,-2.60],[10.82,-.26],[10.62,2.14],[8.23,4.86],[5.32,4.93],[2.12,4.94],[-1.08,4.92],[-4.37,4.89],[-6.79,4.85]],
  replacesBuildings:['NL.IMBAG.Pand.0687100000026454'],
  description:'Laatgotische voormalige kloosterkapel met steile leien kap, drie hoge straatvensters, een verdiept straatportaal en driezijdig koor.',
  realWorld:{address:'Simpelhuisstraat 10, Middelburg',year:1480,monument:29491,groundNapM:groundNap,naveRidgeNapM:18.36},
  sources:['https://www.openmonumentendag.nl/monument/engelse-kerk/','https://monumentenregister.cultureelerfgoed.nl/monumenten/29491',
    'https://www.zeeuwseankers.nl/verhaal/de-wandtapijten-van-de-staten-van-zeeland',
    'https://www.zeeland.com/nl-nl/visit/8742_nl/de-engelse-kerk-art-26-culture',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0687100000026454','https://www.ahn.nl/ahn-viewer'],
}});
