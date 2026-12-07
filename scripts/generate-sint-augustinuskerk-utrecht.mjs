import { Manifold, downFaces, dome, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-augustinuskerk-utrecht';
const origin = [136409, 456237];
const angle = 4.56 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 4.81;
const base = -.72;
const relative = nap => nap - groundNap;

function withRoof(outline, planes) {
  return planes.reduce((mesh, [a, b, d]) => {
    const n = Math.hypot(a, b, 1);
    return mesh.trimByPlane([a / n, b / n, -1 / n], -relative(d) / n);
  }, prism(outline,base,relative(33)));
}
function slope(from,to,lo,hi) {
  return hull([...ring3(from,relative(lo)),...ring3(to,relative(hi))]);
}
function niche(x,y,tx,ty,ix,iy,w,lo,hi,depth,pointed=true) {
  const r=w/2;
  const outline=pointed
    ?[[-r,lo],[r,lo],[r,hi-1.17*r],[0,hi],[-r,hi-1.17*r]]
    :[[-r,lo],[r,lo],[r,hi],[-r,hi]];
  return hull(outline.flatMap(([u,z])=>[-.24,depth].map(d=>
    [x+u*tx+d*ix,y+u*ty+d*iy,relative(z-(pointed?0:1.16*(d+.24)))])));
}

const gable = [[.004,-1.006,31.119],[.003,.999,29.885]];
const hall = withRoof([[-26.65,-8.84],[23.53,-8.33],[24.24,9.78],[-26.40,10.17]], [
  ...gable,[-.695,.162,42.863],[-.78,-.346,45.833],
]);
const frontHall = withRoof([[22.57,-8.35],[25.28,-8.35],[25.20,9.30],[22.36,9.72]], [
  ...gable,[-.695,.162,42.863],[-.78,-.346,45.833],[-.868,.344,47.583],
]);

// Onder de gevelbalk loopt het reliëf schuin terug naar de dragende zaalmuren.
const porticoUnder = slope(rect(23.61,-8.22,24.38,9.20),rect(23.91,-8.43,28.28,9.32),16.21,21.68);
const entablature = slope(rect(24.07,-8.38,27.49,9.28),rect(23.89,-8.66,28.47,9.56),20.78,21.96);
const pediment = hull([
  ...ring3(rect(24.20,-8.48,28.28,9.47),relative(21.81)),
  [23.67,.62,relative(26.14)],[28.24,.62,relative(26.02)],
]);
const stairs = prism(rect(23.75,-8.53,28.49,9.49),base,relative(5.14));
const outerPiers = [-7.36,8.35].map(y => union([
  prism(rect(24.28,y-.65,28.06,y+.65),base,relative(19.89)),
  hull([
    ...ring3(rect(25.48,y-.55,27.89,y+.56),relative(19.57)),
    ...ring3(rect(25.32,y-.78,28.28,y+.79),relative(20.32)),
    ...ring3(rect(25.32,y-.78,28.28,y+.79),relative(21.82)),
  ]),
]));
const columns = [-2.26,3.38].map(y => dome([0,0],[
  [.81,base],[.81,relative(5.63)],[.67,relative(5.94)],[.62,relative(18.86)],
  [.72,relative(19.43)],[.86,relative(19.73)],[.86,relative(22.18)],
],16).translate([27.42,y,0]));

const towerFoot = rect(16.37,-3.22,22.58,4.52);
const towerTop = rect(16.56,-3.02,22.38,4.30);
const towerCrown = rect(16.21,-3.40,22.79,4.72);
const tower = union([
  prism(towerFoot,relative(24.0),relative(33.83)),
  prism(towerTop,relative(33.50),relative(34.84)),
  slope(rect(16.75,-2.83,22.21,4.12),towerCrown,33.91,35.04),
  dome([0,0],[
    [2.26,relative(34.93)],[2.12,relative(36.26)],[1.84,relative(37.10)],
    [1.71,relative(40.76)],[2.04,relative(41.38)],[2.01,relative(41.97)],
    [1.72,relative(43.02)],[1.23,relative(43.92)],[.49,relative(44.43)],[0,relative(44.71)],
  ],16).translate([19.58,.65,0]),
]);
const cuts = [];
for (const y of [-5.47,.56,6.35]) {
  const width = Math.abs(y-.56)<1 ? 2.45 : 1.67;
  cuts.push(niche(25.25,y,0,1,-1,0,width,5.19,10.01,.60,false));
  cuts.push(niche(25.25,y,0,1,-1,0,1.71,14.06,16.22,.45,false));
}
cuts.push(niche(28.35,.64,0,1,-1,0,1.42,22.53,24.25,.25,true));
for (const [x,y,tx,ty,ix,iy] of [[22.59,.66,0,1,-1,0],[16.36,.63,0,1,1,0],[19.49,-3.22,1,0,0,1],[19.48,4.52,1,0,0,-1]]) {
  cuts.push(niche(x,y,tx,ty,ix,iy,1.47,28.42,33.17,.54));
}
for (const [x,y,tx,ty,ix,iy] of [[21.35,.65,0,1,-1,0],[17.82,.65,0,1,1,0],[19.58,-1.10,1,0,0,1],[19.58,2.4,1,0,0,-1]]) {
  cuts.push(niche(x,y,tx,ty,ix,iy,1.08,37.40,41.01,.49));
}
for (const x of [-21.06,-14.25,-7.41,-.49,6.44,13.31]) {
  cuts.push(niche(x,-8.58,1,0,0,1,2.15,10.43,19.92,.52));
  cuts.push(niche(x,9.96,1,0,0,-1,2.15,10.42,19.91,.54));
}

const detailedChurch = union([hall,frontHall,porticoUnder,entablature,pediment,stairs,...outerPiers,...columns,tower])
  .subtract(union(cuts));
const church = new Manifold(detailedChurch.getMesh());
const unsupported=downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1) {
  throw new Error(JSON.stringify({unsupported, genus: church.genus(), parts: church.decompose().length}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Sint-Augustinuskerk (Utrecht)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[29.41,-7.42],[29.24,-5.00],[29.18,-2.75],[29.42,-.45],[29.45,1.60],[29.40,3.89],[29.35,6.15],
    [29.21,8.31],[30.91,-6.84],[30.83,-4.41],[30.94,-2.01],[30.69,.75],[30.99,3.47],[30.87,5.66],[30.91,8.01],
    [32.49,-6.37],[32.37,-2.93],[32.57,.82],[32.47,4.55],[32.33,7.88]],
  replacesBuildings:['NL.IMBAG.Pand.0344100000030973'],
  description:'Neoclassicistische zaalkerk met hoge zuilenportiek, driehoekig fronton en opengewerkte koepellantaarn aan de Oudegracht.',
  realWorld:{address:'Oudegracht 69, Utrecht',monument:36499,groundNapM:groundNap,highestAhn5NapM:44.771,lanternRoofNapM:44.71},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/36499',
    'https://commons.wikimedia.org/wiki/Category:Sint-Augustinuskerk,_Utrecht',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000030973','https://www.ahn.nl/ahn-viewer'],
}});
