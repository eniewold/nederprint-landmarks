import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'gereformeerde-gemeente-in-nederland-s-gravendeel';
const origin = [102079, 421420];
const angle = 128.65 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .32;
const base = -.72;
const relative = nap => nap - groundNap;
const roofPlanes = [[.004,-.852,10.555],[0,.818,11.746]];

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(19)));
}

function frontRecess(x, y, outline, depth) {
  return hull(outline.flatMap(([u,z],i) =>
    [-.25,depth].map(d => [x-d,y+u,relative(i<2 ? z : z-1.15*(d+.25))])));
}

function arch(width,lo,hi) {
  const r = width / 2;
  return [[-r,lo],[r,lo],[r,hi-r],[.86*r,hi-.48*r],[.52*r,hi-.17*r],[0,hi],
    [-.52*r,hi-.17*r],[-.86*r,hi-.48*r],[-r,hi-r]];
}

function rosette(y, z, radius, depth) {
  const d=.71*radius;
  const r=.64*radius;
  return union([[0,d],[0,-d],[d,0],[-d,0]].map(([u,v]) =>
    frontRecess(16.29,y+u,arch(2*r,z+v-r,z+v+r),depth)));
}

const nave = roofed([[-1.88,-6.52],[16.19,-6.57],[16.18,5.43],[-1.51,5.31]],roofPlanes);
const gable = roofed(rect(15.80,-6.61,16.29,5.49),[[.004,-.852,10.77],[0,.818,11.95]]);
const rearExtension = roofed([[-13.71,9.75],[-4.45,-14.89],[-3.40,-14.85],[-3.10,-9.43],
  [.75,-9.46],[.68,-6.44],[.28,5.38],[.23,7.26],[.77,7.18],[.77,9.96]],[[.004,.002,3.992]]);
const sideHome = roofed([[-4.45,-14.89],[1.35,-14.76],[1.32,-9.47],[-4.46,-9.43]],[
  [1.042,.001,8.529],[.008,-1.039,-5.43],[-1.036,.004,5.938],[.013,1.039,19.856],
]);
const threshold = prism(rect(16.16,-1.89,16.69,.55),base,relative(.54));
const crest = hull([...ring3(rect(15.24,-1.18,16.05,-.28),relative(10.49)),
  ...ring3(rect(15.44,-.91,15.95,-.53),relative(12.20))]);
const pilasters = [-6.25,-2.61,1.30,5.13].map(y=>
  roofed(rect(15.91,y-.29,16.45,y+.29),[[.004,-.852,10.81],[0,.818,11.99]]));
const details = [
  frontRecess(16.29,-.71,arch(2.22,.51,5.61),.65),
  frontRecess(16.29,-4.40,arch(1.59,1.58,5.52),.41),
  frontRecess(16.29,3.22,arch(1.59,1.58,5.52),.40),
  rosette(-.70,8.56,.81,.54),
  frontRecess(16.29,-4.40,arch(.91,5.84,6.83),.39),
  frontRecess(16.29,3.22,arch(.91,5.84,6.83),.39),
];
for(const x of [1.46,4.89,8.38,11.78,14.61]){
  for (const [y,side] of [[-6.55,1],[5.40,-1]]){
    const outline=arch(1.30,2.52,6.04);
    details.push(hull(outline.flatMap(([u,z],i)=>[-.26,.33].map(d=>
      [x+u,y+side*d,relative(i<2?z:z-1.14*(d+.26))]))));
  }
}
const detailed = union([nave,gable,rearExtension,sideHome,threshold,crest,...pilasters]).subtract(union(details));
const church = new Manifold(detailed.getMesh());
const unsupported=downFaces(church,base);
if (unsupported.length || church.decompose().length!==1 || church.genus()!==0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:"Gereformeerde Gemeente in Nederland ('s-Gravendeel)",origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[17.13,-5.59],[17.31,-3.49],[17.27,-1.92],[17.36,1.14],[17.14,3.28],[17.09,4.85],
    [14.55,6.28],[11.27,6.26],[7.35,6.27],[3.58,6.29]],
  replacesBuildings:['NL.IMBAG.Pand.0585100001328024'],
  description:'Zaalkerk met drie rondboognissen, vierpasvenster en een lage aangesloten consistorievleugel aan de Rijkestraat.',
  realWorld:{address:"Rijkestraat 8, 's-Gravendeel",year:1869,bagFootprintM2:429.11,groundNapM:groundNap,nokNapM:11.19},
  sources:['https://www.rd.nl/artikel/de-ggi-n-te-s-gravendeel-bestaat-vijftig-jaar',
    'https://commons.wikimedia.org/wiki/File:%27s-Gravendeel_-_Rijkestraat_8.jpg','https://kerkatlas.nl/gemeenten/gereformeerde-gemeente-in-nederland-s-gravendeel/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0585100001328024','https://www.ahn.nl/ahn-viewer'],
}});
