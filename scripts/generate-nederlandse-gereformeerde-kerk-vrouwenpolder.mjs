import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nederlandse-gereformeerde-kerk-vrouwenpolder';
const origin = [32331, 399963];
const angle = -15.23 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.31;
const base = -.72;
const relative = nap => nap - groundNap;

const mainPlanes = [[.001,-.523,10.466],[-.001,.516,13.246],
  [-.001,-1.810,11.811],[.015,1.957,22.471]];

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(19)));
}

function taper(lower,upper,start,end) {
  return hull([...ring3(lower,relative(start)),...ring3(upper,relative(end))]);
}

function pointed(width,lo,hi) {
  const r = width / 2;
  return [[-r,lo],[r,lo],[r,hi-1.42*r],[.62*r,hi-.65*r],[0,hi],[-.62*r,hi-.65*r],[-r,hi-1.42*r]];
}

function recess(x, y, tx, ty, ix, iy, outline, depth) {
  return hull(outline.flatMap(([u,z],i) =>
    [-.24,depth].map(d => [x+u*tx+d*ix,y+u*ty+d*iy,
      relative(i<2 ? z : z-1.13*(d+.24))])));
}

const nave = roofed([[-13.63,-7.96],[6.58,-7.94],[6.58,-.80],[2.81,-.80],[2.81,2.77],[-13.63,2.76]],mainPlanes);
const upperGable = roofed(rect(-13.83,-5.70,-13.21,.42),[[0,1.09,15.11],[0,-1.13,9.23],[0,0,12.95]]);
const outerGable = roofed(rect(-13.80,-7.96,-13.19,2.78),[[0,.35,12.95],[0,-.35,11.03]]);
const entrance = roofed(rect(-14.14,-4.13,-13.34,-1.21),[[0,1.22,8.35],[0,-1.22,1.88]]);
const step = prism(rect(-14.39,-3.96,-13.86,-1.41),base,relative(1.53));

const rearHall = roofed([[6.29,-7.95],[12.68,-7.94],[12.68,-1.55],[13.74,-1.54],[13.76,-.85],[6.19,-.84]],
  [[.008,.688,10.702],[-.004,-.684,4.682]]);
const link = roofed([[2.72,-1.20],[12.67,-1.57],[14.09,-1.57],[14.09,5.04],[2.79,5.05]],[[ -.003,-.004,4.473]]);
const assembly = roofed([[.02,4.93],[13.07,4.94],[13.07,12.25],[.02,12.24]],
  [[.003,.701,2.103],[-.001,-.705,14.189]]);

const details = [
  recess(-14.14,-2.67,0,1,1,0,pointed(1.58,1.53,4.80),.37),
  recess(-13.81,-2.65,0,1,1,0,pointed(2.40,5.35,10.26),.54),
  recess(-13.82,-6.27,0,1,1,0,pointed(1.48,3.55,8.48),.43),
  recess(-13.82,1.04,0,1,1,0,pointed(1.47,3.55,8.44),.43),
  recess(-13.83,-2.65,0,1,1,0,[[-.38,11.08],[.38,11.08],[.65,11.47],[.42,11.93],[0,12.12],
    [-.42,11.93],[-.65,11.47]],.27),
];
const masonry = [];
for (const [y, pierTop, finialTop] of [[-7.66,10.37,11.18],[-4.83,11.95,12.87],[-.44,11.72,12.57],[2.49,10.35,11.09]]) {
  masonry.push(taper(rect(-14.10,y-.44,-13.09,y+.44),rect(-13.99,y-.35,-13.17,y+.35),groundNap+base,pierTop+.03));
  masonry.push(taper(rect(-13.95,y-.34,-13.23,y+.34),rect(-13.84,y-.13,-13.36,y+.13),pierTop-.15,finialTop));
}
for (const side of [-1,1]) {
  const y=side===1 ? 2.76 : -7.95;
  for (const x of [-10.06,-6.82,-3.55,-.28]) {
    details.push(recess(x,y,1,0,0,-side,pointed(1.63,3.51,7.63),.43));
  }
  for (const x of [-11.66,-8.43,-5.18,-1.97,1.26]) {
    const y0=Math.min(y-.21*side,y+.18*side);
    const y1=Math.max(y-.21*side,y+.18*side);
    masonry.push(taper(rect(x-.21,y0,x+.21,y1),rect(x-.17,y0,x+.17,y1-.09*side),groundNap+base,6.99));
  }
}
for (const x of [-8.39,-1.57]) {
  masonry.push(taper(rect(x-.48,-3.10,x+.48,-2.20),rect(x-.33,-2.98,x+.33,-2.33),11.42,12.60));
}
const detailedChurch = union([nave,upperGable,outerGable,entrance,step,rearHall,link,assembly,...masonry])
  .subtract(union(details));
const church = new Manifold(detailedChurch.getMesh());
const unsupported = downFaces(church,base);
if (unsupported.length || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error(JSON.stringify({unsupported, genus:church.genus(),
    parts:church.decompose().map(part=>part.boundingBox())}));
}

await writeLandmark({slug, base, nodes:[['building:kerk',church]], catalog:{
  name:'Nederlandse Gereformeerde Kerk (Vrouwenpolder)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-15.04,-6.60],[-15.06,-4.51],[-15.04,-.73],[-15.04,1.93],[-12.56,3.77],[-8.23,3.78],
    [-5.47,3.72],[-2.23,3.80],[-1.10,7.51],[-1.22,11.09]],
  replacesBuildings:['NL.IMBAG.Pand.0717100000001305'],
  description:'Neogotische zaalkerk aan de Schoolstraat met mansardekap en hoge schermgevel, vier bekroonde pilasters en een lage aangebouwde vergadervleugel.',
  realWorld:{address:'Schoolstraat 9, Vrouwenpolder',year:1903,architect:'G. Guillaume',groundNapM:groundNap,bagFootprintM2:407.71,
    ridgeNapM:11.87,ahnRoofVentNapM:12.65},
  sources:['https://cuatro.sim-cdn.nl/veere/uploads/kerkenvisie_veere.pdf?cb=9C7sDhW_#page=76',
    'https://gereformeerdekerken.info/2017/10/19/de-gereformeerde-kerk-te-vrouwenpolder/',
    'https://ngk.nl/kerken/ngk-vrouwenpolder/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0717100000001305','https://www.ahn.nl/ahn-viewer'],
}});
