import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'rk-st-joseph-hooglanderveen';
const origin = [158109, 466616];
const angle = 20.9 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 3.483;
const base = -.72;
const relative = height => height - groundNap;

function roofed(outline, planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n], -relative(c)/n);
  }, prism(outline, base, relative(25)));
}
function gable(outline, along, ridge, height, pitch) {
  const [a,b] = along === 'x' ? [pitch,0] : [0,pitch];
  return roofed(outline, [[a,b,height-pitch*ridge],[-a,-b,height+pitch*ridge]]);
}
function arch(x,y,along,inside,width,bottom,top,depth) {
  const r = width / 2;
  const outline = [[-r,bottom],[r,bottom],[r,top-1.11*r],[0,top],[-r,top-1.11*r]];
  return hull(outline.flatMap(([lateral,nap]) => [-.24,depth].map(d =>
    [x+lateral*along[0]+d*inside[0], y+lateral*along[1]+d*inside[1], relative(nap)])));
}
function flat(outline, height) {
  return prism(outline, base, relative(height));
}

const nave = roofed(rect(-8.98, 1.06, 14.76, 17.0),
  [[-.005,-1.255,33.601],[.004,1.214,10.737]]);
const porch = gable(rect(-14.01,3.61,-10.03,14.61),'y',9.17,17.90,1.25);
const chapelSouth = roofed([[-13.36,3.61],[-12.69,2.54],[-9.08,2.53],[-8.26,3.64],[-8.26,6.21],[-13.38,6.24]],
  [[1.398,.039,34.263],[.12,1.27,8.6],[-.663,.924,4.247], [0,0,14.30]]);
const chapelNorth = roofed([[-11.68,13.66],[-11.67,17.29],[-9.19,18.63],[-6.72,16.99],[-6.64,13.58]],
  [[-1.20,-.014,1.916],[1.129,-.118,24.71],[-.556,-1.13,25.738],[0,0,13.3]]);
const choir = gable(rect(14.55,5.64,18.19,12.77),'y',9.21,15.77,1.28);
const eastVestry = union([
  flat(rect(14.59,1.08,19.81,6.02),7.66),
  flat(rect(15.05,5.96,19.80,12.29),7.13),
  flat(rect(14.64,12.22,19.78,16.99),7.65),
]);

const towerFoot = rect(-11.56,6.51,-6.49,11.75);
const towerDrum = rect(-11.47,6.67,-6.65,11.59);
const towerCap = rect(-11.61,6.56,-6.53,11.70);
const tower = union([
  flat(towerFoot,23.53),
  hull([...ring3(towerFoot,relative(23.43)), ...ring3(towerDrum,relative(23.82))]),
  prism(towerDrum,relative(23.78),relative(27.30)),
  hull([...ring3(towerDrum,relative(27.10)), ...ring3(towerCap,relative(27.42))]),
  hull([...ring3(towerCap,relative(27.42)),[-9.08,9.12,relative(41.18)]]),
]);
const stairRoofs = [
  gable(rect(-11.7,4.55,-6.67,6.79),'x',-9.09,21.45,1.24),
  gable(rect(-11.7,11.42,-6.63,13.73),'x',-9.09,21.50,1.24),
];

const rectory = roofed([[-16.44,-11.23],[-15.4,-11.23],[-15.4,-16.37],[-.31,-16.38],
  [-.31,-5.17],[-11.43,-4.83],[-16.44,-4.84]], [
  [0,-1.126,5.965],[-.006,1.111,29.362],[1.14,.002,30],[-1.092,.003,6.644],[0,0,14.95],
]);
const rectoryStreetWing = roofed(rect(-16.44,-11.23,-11.49,-4.84),[
  [1.14,.002,30],[.186,.946,24.806],[0,-1.126,5.965],[0,0,14.65],
]);
const rectoryLink = flat([[-11.53,-5.30],[3.42,-5.17],[3.44,-.53],[3.17,-.53],[3.17,1.08],
  [-9.83,1.08],[-9.83,3.05],[-11.65,3.05]],6.75);
const linkRecessFill = flat(rect(-10.01,.92,-8.79,2.77),6.75);
const rectoryYardWing = union([
  flat(rect(-3.43,-16.38,-.29,-4.96),7.8),
  flat(rect(-15.0,-20.60,-9.73,-16.34),7.61),
  flat(rect(-15.42,-16.55,-9.73,-15.91),10.75),
]);

const buttresses = [];
for (const [x,y,dir,depth,width] of [
  [-.06,16.69,1,1.22,.92],[7.06,16.69,1,1.22,.92],[14.17,16.69,1,1.22,.92],
  [7.09,1.36,-1,1.23,.92],[14.22,1.36,-1,1.24,.92],
]) {
  const foot=rect(x-.12,Math.min(y,y+dir*depth),x+width-.12,Math.max(y,y+dir*depth));
  const top=rect(x-.06,y-.16,x+width-.20,y+.16);
  buttresses.push(union([flat(foot,9.54),hull([...ring3(foot,relative(9.50)),...ring3(top,relative(10.69))])]));
}

const dormers = [];
for (const x of [.27,7.44,14.43]) {
  for (const y of [5.08,13.49]) {
    const lower = y < 9 ? [[.004,1.214,12.39]] : [[-.005,-1.255,35.18]];
    dormers.push(roofed(rect(x-.65,y-.57,x+.65,y+.57), [
      ...lower,[1.25,0,19.34-1.25*x],[-1.25,0,19.34+1.25*x],
    ]));
  }
}
const recesses = [
  arch(-14.01,9.16,[0,1],[1,0],2.42,3.45,7.98,.49),
  arch(-14.01,9.16,[0,1],[1,0],2.86,8.52,13.63,.37),
  arch(18.19,9.19,[0,1],[-1,0],2.42,7.84,12.95,.36),
];
for (const x of [-3.44,3.52,10.86]) {
  recesses.push(arch(x,16.99,[1,0],[0,-1],1.53,6.37,11.64,.33));
  recesses.push(arch(x,1.06,[1,0],[0,1],1.53,6.37,11.64,.33));
}
for (const [x,y,axis,into] of [
  [-11.47,9.11,[0,1],[1,0]],[-6.65,9.11,[0,1],[-1,0]],
  [-9.08,11.59,[1,0],[0,-1]],[-9.08,6.67,[1,0],[0,1]],
]) {
  for (const offset of [-.84,.84]) {
    recesses.push(arch(x+axis[0]*offset,y+axis[1]*offset,axis,into,1.05,23.91,26.61,.31));
  }
}
const structure = union([nave, porch, chapelSouth, chapelNorth, choir, eastVestry, tower,
  rectory, rectoryStreetWing, rectoryLink, linkRecessFill, rectoryYardWing, ...stairRoofs, ...buttresses, ...dormers]);
const landmark = structure.subtract(union(recesses));
console.log('Overhang', downFaces(landmark,base));
if (landmark.decompose().length !== 1 || landmark.genus() !== 0) throw new Error('Meer dan één verbonden kerkvolume');

await writeLandmark({slug,base,nodes:[['building:kerk',landmark]],catalog:{
  name:'RK St. Joseph (Hooglanderveen)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17,-21],[-12,-22],[-7,-20],[-3,-18],[1,-17],[5,-7],[5,-1],
    [12,-1.6],[18.8,-1],[21,2.3],[21,7],[21,11],[21,16.6],[18,18.8],[13,19.5],
    [8,19.5],[3,19],[-3,19],[-8,20.2],[-13,18.7],[-15.3,14],[-15.3,8.4],
    [-16,2],[-18,-4],[-18,-10],[-17,-16]],
  replacesBuildings:['NL.IMBAG.Pand.0307100000362914'],
  description:'Neogotische Sint-Josephkerk, met een steile vierkante westtoren, brede schipkap, laag koor en verbonden pastorie.',
  realWorld:{address:'Van Tuyllstraat, Hooglanderveen',architect:'Wolter te Riele',construction:'1917–1918',
    municipalMonument:true,bagRegisteredYear:1925,bagFootprintM2:831.50,groundNapM:groundNap,
    highestAhnReturnNapM:40.671,modelSpireTipNapM:41.18},
  sources:['https://www.amersfoort.nl/ro-online/NL.IMRO.0307.BP00066-0201/t_NL.IMRO.0307.BP00066-0201_2.3.html',
    'https://bulletin.knob.nl/index.php/knob/en/article/download/Kolks101/617/666#page=4',
    'https://www.archimon.nl/utrecht/hooglanderveenjoseph.html',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0307100000362914',
    'https://service.pdok.nl/rws/ahn/wcs/v1_0'],
}});
