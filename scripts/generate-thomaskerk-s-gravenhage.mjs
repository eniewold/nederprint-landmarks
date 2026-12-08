import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'thomaskerk-s-gravenhage';
const origin = [79949,455732];
const angle = 26 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.73;
const base = -.72;
const relative = nap => nap - groundNap;

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(21)));
}

function taper(lower,upper,start,end) {
  return hull([...ring3(lower,relative(start)),...ring3(upper,relative(end))]);
}

function pointed(width,lo,hi) {
  const r = width / 2;
  return [[-r,lo],[r,lo],[r,hi-1.42*r],[.62*r,hi-.65*r],[0,hi],[-.62*r,hi-.65*r],[-r,hi-1.42*r]];
}

function recess(x,y,tx,ty,ix,iy,width,lo,hi,depth) {
  return hull(pointed(width,lo,hi).flatMap(([u,z],i) =>
    [-.25,depth].map(d => [x+u*tx+d*ix,y+u*ty+d*iy,
      relative(i<2 ? z : z-1.12*(d+.25))])));
}


const houseFootprint = [[-10.62,-5.43],[-5.01,-5.40],[-5.08,9.85],[-10.60,9.67]];
const villa = roofed(houseFootprint,[[.0,-1.9,30.50],[-.025,.008,16.854],
  [-1.823,-.05,5.93],[-.009,2.025,20.36]]);
const rearVillaWing=roofed(rect(-10.44,-5.43,-6.32,-2.16),[[-.039,.077,15.335]]);
const villaGable = roofed(rect(-9.57,8.73,-6.38,9.73),[
  [1.12,-.64,29.28],[-1.12,-.64,11.50],[0,-1.9,31.0],
]);
const hallOutline=[[-7.05,-5.41],[2.43,-5.37],[3.02,-4.77],[3.14,-1.63],
  [2.33,2.88],[2.34,4.76],[.24,5.52],[-5.76,5.54],[-7.05,4.40]];
const hall = roofed(hallOutline,[[-.001,.528,16.667],[.012,-.534,16.153]]);
const hallEndGable = roofed([[1.56,-4.94],[2.50,-5.41],[3.27,-1.69],[2.96,2.36],[2.52,4.85],[1.51,4.90]],
  [[.0,.528,16.80],[.009,-.534,16.31]]);
const chapelHallWing = roofed([[2.29,-5.44],[7.72,-5.37],[10.37,-3.85],[10.43,3.54],
  [7.56,6.18],[2.18,7.29],[-.28,5.42]],[
  [-.098,.488,9.32],[-.080,-.423,8.737],
]);
const entryOutline=[[-4.34,4.84],[2.30,4.64],[10.63,-.20],[12.10,2.79],[13.74,3.83],
  [2.31,9.74],[1.54,9.45],[1.30,10.22],[-3.23,12.58],[-4.44,9.68]];
const entrance=roofed(entryOutline,[[.220,-.21,6.96],[-.08,-.423,8.82],[-.264,-.293,7.87]]);
const entranceGable = roofed([[-4.30,9.70],[-3.21,10.34],[-2.81,12.23],[-3.24,12.58]],[
  [.025,-.53,12.21],[.21,.86,-3.47],
]);
const vestibule = roofed([[-4.72,5.03],[-.10,4.89],[.17,8.39],[-2.37,9.58],[-4.6,9.65]],[
  [-.020,-.061,6.109],
]);
const chapelOutline=[[9.40,-3.95],[11.68,-3.17],[14.0,-3.16],[14.77,-1.69],[14.5,1.44],
  [13.87,2.95],[13.40,2.91],[13.27,3.85],[13.59,3.87],[10.37,5.51],[9.90,3.11]];
const chapel = roofed(chapelOutline,[[-.499,-.012,16.583],[.503,.01,4.544],[0,-.55,12.68]]);
const chapelSide = roofed([[10.65,2.43],[12.89,1.98],[13.47,3.44],[13.74,3.82],[10.79,5.37]],[
  [.203,.013,6.289],[0,-1.23,14.61],
]);
const chimneys = [
  prism(rect(-10.29,-.25,-9.43,.68),relative(16.48),relative(18.22)),
  prism(rect(-7.73,3.49,-6.82,4.38),relative(16.51),relative(17.92)),
];
const dormers = [
  roofed(rect(-10.05,7.85,-8.84,8.79),[[1.54,0,29.72],[-1.54,0,.61]],relative(12.99)),
  roofed(rect(-7.58,7.74,-6.36,8.67),[[1.56,0,26.24],[-1.56,0,4.64]],relative(13.13)),
];
const villaStair = hull([
  ...ring3(rect(-8.66,9.52,-6.76,11.31),base),
  ...ring3(rect(-8.66,9.51,-6.76,9.95),relative(3.13)),
  ...ring3(rect(-8.66,11.16,-6.76,11.30),relative(1.97)),
]);
const openings = [
  recess(-7.71,9.78,1,0,0,-1,.88,6.20,7.06,.32),
  recess(-3.43,5.55,1,0,0,-1,1.04,8.48,11.76,.38),
  recess(-1.91,5.55,1,0,0,-1,1.04,8.48,11.76,.38),
  recess(-.38,5.55,1,0,0,-1,1.04,8.48,11.76,.38),
  recess(-7.67,9.77,1,0,0,-1,1.60,2.69,6.0,.47),
  recess(-7.73,9.77,1,0,0,-1,1.64,7.14,10.96,.45),
  recess(-9.74,9.72,1,0,0,-1,1.02,7.48,10.75,.36),
  recess(-5.95,9.82,1,0,0,-1,1.04,7.48,10.79,.36),
  recess(3.7,9.02,.889,-.458,-.458,-.889,1.86,1.80,4.23,.56),
  recess(-2.2,12.07,.892,-.45,-.45,-.892,1.01,3.49,5.22,.39),
  recess(14.55,.62,.08,-.997,-.997,-.08,1.08,5.74,8.40,.41),
];
for (const x of [-4.62,-2.23,.15]) {
  openings.push(recess(x,-5.42,1,0,0,1,1.16,6.46,12.26,.39));
}
const structure=union([villa,rearVillaWing,villaGable,hall,hallEndGable,chapelHallWing,
  entrance,entranceGable,vestibule,chapel,chapelSide,villaStair,...chimneys,...dormers]);
const church = new Manifold(structure.subtract(union(openings)).getMesh());
const unsupported=downFaces(church,base);
if (unsupported.length || church.decompose().length!==1 || church.genus()!==0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:"Thomaskerk ('s-Gravenhage)",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-1,15],[3,12],[7,10],[12,9],[16,5],[16,-1],[-7,-8]],
  replacesBuildings:['NL.IMBAG.Pand.0518100000321598'],
  description:'Antroposofische kerk met een schuine entreevleugel, lagere kapeltoren en gepleisterde negentiende-eeuwse villa onder steile kap.',
  realWorld:{address:'Groot Hertoginnelaan 2–4, Den Haag',monument:'gemeentelijk sinds 18 september 2026',construction:'villa 1893; kerk 1935–1936; uitbreiding 1980–1981',bagFootprintM2:337.31,groundNapM:groundNap,hallRoofNapM:16.42},
  sources:['https://monumentenzorgdenhaag.nl/monumenten/groot-hertoginnelaan-2-4-voorbescherming',
    'https://den-haag.christengemeenschap.nl/','https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0518100000321598','https://www.ahn.nl/ahn-viewer'],
}});
