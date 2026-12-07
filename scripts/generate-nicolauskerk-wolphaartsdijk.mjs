import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nicolauskerk-wolphaartsdijk';
const origin = [46419, 394712];
const angle = -3.42 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.62;
const base = -.79;
const relative = nap => nap - groundNap;

const mainPlanes = [[-.001,.639,18.813],[.001,-.665,19.164]];

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(45)));
}

function taper(lower,upper,start,end) {
  return hull([...ring3(lower,relative(start)),...ring3(upper,relative(end))]);
}

function octagon(x,y,r,corner) {
  return [[-r,-r+corner],[-r+corner,-r],[r-corner,-r],[r,-r+corner],
    [r,r-corner],[r-corner,r],[-r+corner,r],[-r,r-corner]].map(([u,v])=>[x+u,y+v]);
}

function arch(width,lo,hi) {
  const r = width / 2;
  return [[-r,lo],[r,lo],[r,hi-r],[.86*r,hi-.50*r],[.50*r,hi-.14*r],
    [0,hi],[-.50*r,hi-.14*r],[-.86*r,hi-.50*r],[-r,hi-r]];
}

function recess(x, y, tx, ty, ix, iy, outline, depth) {
  return hull(outline.flatMap(([u,z],i) =>
    [-.25,depth].map(d => [x+u*tx+d*ix,y+u*ty+d*iy,
      relative(i<2 ? z : z-1.11*(d+.25))])));
}

const nave = roofed([[-12.52,-9.36],[4.57,-8.70],[4.58,8.70],[-12.39,9.43]],mainPlanes);
const choir = roofed([[3.36,-8.71],[4.58,-8.70],[8.65,-6.10],[11.27,-2.31],[10.61,2.77],
  [8.62,6.20],[4.57,8.70],[3.36,8.72]],[
  ...mainPlanes,[-.573,-.299,20.028],[-.546,.357,19.947],[-.674,-.015,20.47],[-.333,-.586,19.874],
]);
const choirLink = roofed([[10.43,-2.36],[13.07,-2.43],[13.20,2.51],[10.39,2.69]],[[0,0,6.83]]);
const attachedChapel = roofed([[12.60,-2.44],[14.29,-3.94],[15.76,-3.84],[17.40,-2.94],[17.45,2.68],
  [16.90,2.68],[15.89,3.86],[14.49,3.84],[12.68,2.43]],[
  [.469,-.019,1.238],[-.472,.01,15.344],[.384,.617,3.801],[-.202,-.696,12.937],
]);
const naveFront = roofed([[-15.46,-5.24],[-12.58,-5.17],[-12.46,-8.31],[-12.03,-8.31],
  [-12.04,8.47],[-12.36,8.46],[-12.35,5.11],[-15.24,5.09]],[
  [.010,.588,20.729],[.012,-.540,20.738],[0,0,19.37],
]);
const risalit = roofed(rect(-15.70,-3.16,-9.46,3.28),[[0,.54,21.42],[0,-.54,21.48]]);
const gableLower = rect(-15.63,-3.12,-14.91,3.23);
const gableProfile = roofed(gableLower,[[0,.65,22.07],[0,-.65,22.12]],relative(18.14));

function towerCoping(x0,y0,x1,y1,start,end,lip=.20) {
  return taper(rect(x0+.08,y0+.08,x1-.08,y1-.08),rect(x0-lip,y0-lip,x1+lip,y1+lip),start,end);
}

const towerFoot = taper(rect(-15.36,-3.02,-9.65,3.09),rect(-15.14,-2.56,-10.07,2.81),18.86,23.05);
const dialBand = prism(rect(-15.14,-2.56,-10.07,2.81),relative(22.83),relative(24.28));
const dialFoot = towerCoping(-15.14,-2.56,-10.07,2.81,22.59,23.09);
const dialCrown = towerCoping(-15.14,-2.56,-10.07,2.81,23.73,24.51);
const lanternShoulders = taper(rect(-15.14,-2.56,-10.07,2.81),rect(-14.35,-1.80,-10.82,1.83),24.27,25.64);
const lantern = prism(rect(-14.34,-1.79,-10.83,1.82),relative(25.47),relative(31.37));
const lanternTrim = towerCoping(-14.34,-1.79,-10.83,1.82,30.73,31.42,.16);
const lanternRoof = taper(rect(-14.35,-1.80,-10.82,1.83),octagon(-12.64,.08,1.08,.40),31.28,33.20);
const spire = hull([...ring3(octagon(-12.64,.08,1.13,.42),relative(32.69)),[-12.76,.05,relative(42.15)]]);

const stairs = union([
  prism([[-16.47,-2.38],[-15.67,-3.14],[-15.30,-3.14],[-15.28,3.16],[-15.67,3.16],[-16.46,2.45]],base,relative(1.69)),
  prism([[-16.22,-2.25],[-15.50,-2.96],[-15.22,-2.96],[-15.23,2.98],[-15.52,2.98],[-16.20,2.29]],base,relative(1.93)),
]);

const recesses = [
  recess(-15.70,.03,0,1,1,0,arch(4.53,2.12,17.87),1.37),
  recess(-14.33,.03,0,1,1,0,arch(2.49,7.36,14.04),.35),
  recess(-14.34,.04,0,1,1,0,arch(1.68,2.14,6.67),.36),
  recess(-15.65,-2.66,0,1,1,0,arch(.81,3.07,7.30),.28),
  recess(-15.65,2.68,0,1,1,0,arch(.81,3.07,7.30),.28),
  recess(-15.14,-.01,0,1,1,0,arch(1.39,23.05,24.13),.35),
  recess(-12.61,-2.55,1,0,0,1,arch(1.28,23.10,24.12),.34),
  recess(-14.35,.04,0,1,1,0,arch(1.56,26.35,30.56),.48),
  recess(-12.57,-1.79,1,0,0,1,arch(1.55,26.34,30.55),.45),
  recess(-12.57,1.82,1,0,0,-1,arch(1.55,26.34,30.55),.45),
  recess(-10.83,.04,0,1,-1,0,arch(1.56,26.35,30.56),.39),
];

const details = [];
for (const side of [-1,1]) {
  const ySide=x=> side===1 ? 9.43-(x+12.39)*.73/16.96 : -9.36+(x+12.52)*.66/17.09;
  for (const x of [-10.03,-7.11,-2.82,1.81]) {
    const y=ySide(x);
    recesses.push(recess(x,y,1,0,0,-side,arch(1.66,6.61,12.28),.48));
  }
  for (const x of [-11.74,-5.14,-.36,4.14]) {
    const y=ySide(x);
    const lo=Math.min(y-.24*side,y+.52*side);
    const hi=Math.max(y-.24*side,y+.52*side);
    details.push(taper(rect(x-.32,lo,x+.32,hi),rect(x-.28,y-.20,x+.28,y+.20),groundNap+base,12.71));
  }
}
recesses.push(recess(7.46,6.88,.84,-.54,-.54,-.84,arch(1.52,6.62,12.17),.47),
  recess(9.75,4.19,.47,-.88,-.88,-.47,arch(1.44,6.48,12.06),.41),
  recess(9.66,-4.58,.58,.82,-.82,.58,arch(1.44,6.43,12.06),.46),
  recess(7.00,-7.14,.86,.51,-.51,.86,arch(1.51,6.62,12.23),.46),
  recess(15.09,-3.87,1,0,0,1,arch(1.40,3.77,6.03),.36),
  recess(15.14,3.84,1,0,0,-1,arch(1.37,3.75,6.04),.34),
  recess(17.42,-.19,0,1,-1,0,arch(1.52,3.65,6.04),.36));
for (const x of [-7.02,-2.67,1.82]) {
  for (const side of [-1,1]) {
    const y = side * 4.7;
    details.push(roofed(rect(x-.46,y-.54,x+.46,y+.54),[
      [1.01,0,17.44-1.01*x],[-1.01,0,17.44+1.01*x],
    ],relative(15.18)));
  }
}

const detailedChurch = union([nave,choir,choirLink,attachedChapel,naveFront,risalit,gableProfile,towerFoot,dialBand,
  dialFoot,dialCrown,lanternShoulders,lantern,lanternTrim,lanternRoof,spire,stairs,...details]).subtract(union(recesses));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus:church.genus(),
    parts:church.decompose().map(part=>part.boundingBox())}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Nicolauskerk (Wolphaartsdijk)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17.42,-4.45],[-17.52,-2.12],[-17.56,.04],[-17.50,2.36],[-17.43,4.46],[-15.09,6.37],
    [-13.22,10.48],[-8.26,10.61],[-3.97,10.51],[.44,10.43],[3.99,10.63],[8.22,8.78],[11.31,5.11]],
  replacesBuildings:['NL.IMBAG.Pand.0664100000023918'],
  description:'Waterstaatskerk uit 1862 met een diepe rondboognis in het voorportaal, slanke torengeledingen, veelhoekige koorsluiting en aangebouwde lage oostvleugel.',
  realWorld:{address:'Oostkerkestraat 1, Wolphaartsdijk',year:1862,monument:16450,groundNapM:groundNap,bagFootprintM2:461.09,
    roofNapM:18.99,ahn5SpireNapM:42.095},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/16450','https://www.zeeuwseankers.nl/verhaal/nicolauskerk-in-wolphaartsdijk',
    'https://www.zeelandtravel.nl/dorpen-en-steden/wolphaartsdijk/nicolauskerk/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0664100000023918','https://www.ahn.nl/ahn-viewer'],
}});
