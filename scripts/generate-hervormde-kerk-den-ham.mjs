import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-den-ham';
const origin = [230257.25,497956.60];
const angle = -6 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 7.52;
const base = -.72;
const z = nap => nap - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const normal = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/normal,b/normal,-1/normal],-z(c)/normal);
  }, prism(outline,base,z(30)));
}

// Het langsdak en de zuidelijke dwarskap treffen elkaar op gelijke nokhoogte.
const nave = roofed([
  [-13.18,1.56],[15.1,1.44],[15.08,16.98],[-13.15,16.96],
], [[.013,.787,14.10],[-.011,-.784,28.54],[1.063,-.011,29.24],[-1.08,.014,31.48]]);
const southWing = roofed([
  [-7.61,-18.54],[9.2,-18.52],[9.27,8.64],[-7.55,9.24],
], [[.735,-.013,20.609],[-.736,.012,22.089],[.017,1.136,36.57]]);
const southAnnex = roofed([
  [-3.32,-18.33],[-3.33,-24.95],[-1.09,-28.31],[2.06,-28.32],
  [4.57,-25.03],[4.59,-18.29],
], [[.774,.009,14.12],[-.772,.024,15.454],[.36,.63,30.18],[-.607,.611,29.858]]);
const eastAnnex = roofed(rect(14.94,6.42,17.38,11.86),[[.079,.451,6.264],[.111,-.445,13.772]]);

const towerFoot = rect(-20.2,1.73,-12.86,9.55);
const second = rect(-20.06,1.88,-12.91,9.38);
const third = rect(-19.89,2.01,-13.02,9.23);
const belfry = rect(-19.76,2.15,-13.13,9.1);
const cap = rect(-19.97,1.95,-12.93,9.31);

function bevelledCourse(lower, upper, lowNap, highNap) {
  return hull([...ring3(lower,z(lowNap)),...ring3(upper,z(highNap))]);
}

const tower = union([
  prism(towerFoot,base,z(13.13)), bevelledCourse(towerFoot,second,12.85,13.31),
  prism(second,z(13.1),z(18.35)), bevelledCourse(second,third,18.16,18.51),
  prism(third,z(18.44),z(23.16)), bevelledCourse(third,belfry,22.98,23.29),
  prism(belfry,z(23.2),z(26.63)),
  hull([...ring3(belfry,z(26.02)),...ring3(cap,z(26.65)),[-16.22,5.99,z(35.20)]]),
]);
const stairProjection = roofed([[-17.01,.71],[-13.1,.69],[-13.06,2.08],[-17.07,2.02]],
  [[-1.10,.06,4.44]]);
const towerLink = box(-13.11,4.43,base,-11.86,7.44,z(15.96));

function recess(centre, along, inside, width, sill, crown, depth, round = true) {
  const r = width / 2;
  const shoulder = crown - r * 1.65;
  const profile = round ? [[-r,sill],[r,sill],[r,shoulder],
    [.76*r,crown-.92*r],[.37*r,crown-.43*r],[0,crown],
    [-.37*r,crown-.43*r],[-.76*r,crown-.92*r],[-r,shoulder]]
    : [[-r,sill],[r,sill],[r,shoulder],[0,crown],[-r,shoulder]];
  return hull(profile.flatMap(([lateral,nap]) => [-.24,depth].map(d =>
    [centre[0]+lateral*along[0]+d*inside[0],centre[1]+lateral*along[1]+d*inside[1],z(nap)])));
}

const cuts = [];
for (const x of [-10.2,-5.7,-1.23,3.35,7.8,12.32]) {
  cuts.push(recess([x,16.96],[1,0],[0,-1],1.46,9.58,13.89,.44));
}
for (const y of [-14.14,-9.6,-5.04,-.48]) {
  cuts.push(recess([-7.57,y],[0,1],[1,0],1.42,9.59,13.84,.44));
  cuts.push(recess([9.22,y],[0,1],[-1,0],1.42,9.59,13.84,.44));
}
for (const x of [-9.62,11.79]) {
  cuts.push(recess([x,1.52],[1,0],[0,1],1.44,9.55,13.83,.43));
}
cuts.push(recess([-20.19,5.77],[0,1],[1,0],1.4,7.12,10.22,.60,false));
for (const [centre,along,inside] of [
  [[-20.06,5.67],[0,1],[1,0]], [[-16.32,9.37],[1,0],[0,-1]],
  [[-16.32,1.89],[1,0],[0,1]], [[-12.97,5.65],[0,1],[-1,0]],
]) {
  if (inside[1] !== 1) cuts.push(recess(centre,along,inside,1.35,14.12,17.79,.65,false));
  for (const shift of [-.78,.78]) {
    const h = [centre[0]+shift*along[0],centre[1]+shift*along[1]];
    cuts.push(recess(h,along,inside,.94,20.18,22.47,.73,false));
  }
  for (const shift of [-1.77,0,1.77]) {
    const h = [centre[0]+shift*along[0],centre[1]+shift*along[1]];
    cuts.push(recess(h,along,inside,.96,24.07,25.79,.83,false));
  }
}
const chimney = box(12.75,4.05,base,13.72,4.97,z(19.15));
const landmark = union([nave,southWing,southAnnex,eastAnnex,tower,stairProjection,towerLink,chimney])
  .subtract(union(cuts));

console.log('Overhang',downFaces(landmark,base));
if(landmark.decompose().length!==1)throw new Error('Meer dan één verbonden kerkvolume');
await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'Hervormde Kerk (Den Ham)',origin,xAxis,groundHeight:groundNap,groundOffsetMetres:0,
  groundSamplePoints:[[-22,2],[-22,7],[-13.7,11.5],[-10,18.8],[-1,18.8],[8,18.8],[14,18.8],
    [17.6,13],[18.8,7.8],[17,0],[10.8,-8],[11,-17],[-9,-10],[-6,-22],[0,-29.4]],
  replacesBuildings:['NL.IMBAG.Pand.1700100000011071'],
  description:'Neoclassicistische zaalkerk, zuidelijke dwarsbeuk en laatgotische westtoren met vierkante tentkap.',
  realWorld:{churchConstructionFrom:1839,churchConstructionTo:1840,crossWingExpansion:1956,
    bagFootprintM2:912.25,groundNapM:groundNap,naveRidgeNapM:21.34,towerRidgeNapM:35.20},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/19998',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/19999',
    'https://www.openmonumentendag.nl/monument/gemeentetoren-2/',
    'https://www.canonvannederland.nl/nl/overijssel/salland/den-ham-vroomshoop/kerk-',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1700100000011071',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
