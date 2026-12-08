import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='noorderkerk-alphen-aan-den-rijn';
const origin=[105473,461369];
const angle=8.35*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=-.67;
const base=-.91;
const relative=nap=>nap-groundNap;
const roofPlanes=[[.005,.819,10.778],[.006,-.805,12.959]];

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


const nave=roofed([[-14.05,-5.89],[6.79,-5.93],[6.94,8.48],[-13.81,8.75]],roofPlanes);
const gable=roofed(rect(-14.21,-5.90,-13.64,8.76),[[.005,.819,10.98],[.006,-.805,13.16]]);
const rearDwelling=roofed([[6.56,-5.91],[11.68,-5.91],[11.93,8.37],[6.72,8.51]],
  [[-.473,.002,11.245],[-.032,-.806,12.661]]);
const dwellingLink=roofed([[6.53,4.79],[11.87,4.81],[11.85,7.99],[6.66,8.32]],[
  [-.01,-.806,12.93],[-.51,0,11.43],
]);
const rearStair=taper(rect(11.57,4.09,14.95,6.34),rect(11.58,4.11,14.94,6.30),
  groundNap+base,1.19);
const pilasters=[];
for (const [y,w,z] of [[-5.20,.69,6.59],[-.97,.59,10.55],[3.57,.59,10.57],[8.05,.69,6.66]]) {
  pilasters.push(prism(rect(-14.39,y-w/2,-13.74,y+w/2),base,relative(z-.45)));
  pilasters.push(hull([...ring3(rect(-14.38,y-w/2,-13.74,y+w/2),relative(z-.65)),
    ...ring3(rect(-14.21,y-.19,-13.85,y+.19),relative(z))]));
}
const belfryX=-13.30,belfryY=1.28;
const belfry=prism(rect(-14.07,.10,-12.53,2.44),relative(10.25),relative(14.55));
const belfryCrown=taper(rect(-14.06,.12,-12.54,2.43),rect(-14.31,-.04,-12.31,2.58),14.18,14.76);
const belfryRoof=hull([...ring3(rect(-14.27,-.015,-12.36,2.54),relative(14.73)),
  [belfryX,belfryY,relative(16.87)]]);
const frontalSill=prism(rect(-14.48,.21,-13.98,2.41),base,relative(.02));
const openings=[
  recess(-14.22,1.36,0,1,1,0,2.64,4.00,9.12,.54),
  recess(-14.22,-3.36,0,1,1,0,1.19,3.83,6.69,.43),
  recess(-14.22,6.00,0,1,1,0,1.19,3.83,6.69,.43),
  recess(-14.22,1.34,0,1,1,0,.91,9.65,10.54,.36),
  recess(-14.22,1.35,0,1,1,0,1.75,.01,2.96,.51),
  recess(-14.22,-3.33,0,1,1,0,1.01,.31,2.23,.38),
  recess(-14.22,5.97,0,1,1,0,1.01,.31,2.23,.38),
  recess(-14.07,1.28,0,1,1,0,1.03,12.53,14.23,.42),
  recess(-13.32,.10,1,0,0,1,.93,12.56,14.15,.42),
  recess(-13.32,2.44,1,0,0,-1,.93,12.56,14.15,.42),
  recess(11.85,5.24,0,1,-1,0,1.05,.12,2.32,.36),
];
for (const x of [-10.40,-6.73,-3.04,.64,4.23]) {
  openings.push(recess(x,-5.90,1,0,0,1,1.32,1.24,4.64,.35));
  openings.push(recess(x,8.67,1,0,0,-1,1.24,1.35,4.57,.36));
}
const structure=union([nave,gable,rearDwelling,dwellingLink,rearStair,
  belfry,belfryCrown,belfryRoof,frontalSill,...pilasters]);
const church=new Manifold(structure.subtract(union(openings)).getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length || church.decompose().length!==1 || church.genus()!==0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Noorderkerk (Alphen aan den Rijn)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-16,-5.7],[-16,-3],[-16,0],[-16,3],[-16,6],[-16,8],[-15.9,10]],
  replacesBuildings:['NL.IMBAG.Pand.0484100000018705'],
  description:'Zaalkerk aan de Hooftstraat met neorenaissance-tuitgevel, kleine geveldakruiter en verbonden woondeel.',
  realWorld:{address:'Hooftstraat 240 en 240A, Alphen aan den Rijn',construction:'1904, Jan Hengeveld Jzn.',bagFootprintM2:375.26,groundNapM:groundNap,nokNapM:11.91,ahnRoofRiderNapM:16.59},
  sources:['https://www.dbnl.org/tekst/sten009monu10_01/sten009monu10_01_0011.php',
    'https://www.orgelsinalphenaandenrijn.nl/oud-gereformeerde-gemeente-in-nederland',
    'https://gereformeerdekerken.info/2018/03/01/de-doleantie-van-1887-te-oudshoorn-en-daarna/',
    'https://www.rd.nl/artikel/de-deuren-van-het-statige-oud-gereformeerde-kerkgebouw-in-alphen-aan-den-rijn-gingen-voorgoed-dicht',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0484100000018705','https://www.ahn.nl/ahn-viewer'],
}});
