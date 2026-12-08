import { Manifold, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='dorpskerk-boskoop';
const origin=[105082,454276];
const angle=-2.50*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.37;
const base=-1.85;
const relative=nap=>nap-groundNap;

function roofed(outline, planes, lo = base) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-relative(c)/n);
  },prism(outline,lo,relative(46)));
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


const nave=roofed([[-13.20,-8.44],[-13.05,-12.33],[-12.60,-12.82],[-4.55,-12.67],
  [2.67,-12.59],[2.67,.43],[-4.62,.82],[-12.72,.69],[-12.88,-.47],[-12.45,-.66],[-13.18,-3.47]],[
  [-.016,1.207,26.335],[-.017,-1.214,11.647],
]);
const choir=roofed([[2.05,-12.55],[14.49,-12.55],[15.54,-12.08],[17.6,-9.36],
  [17.55,-3.96],[17.16,-3.86],[17.43,-1.97],[17.01,-1.05],[15.18,.31],[15.25,.72],[14.33,1.08],
  [13.82,.70],[9.18,1.03],[2.12,.87]],[
  [.025,-1.202,11.623],[.011,1.218,26.385],[-1.337,-.026,34.304],
  [-.501,-.946,18.913],[-.623,.901,31.561],
]);
const southCross=roofed([[-4.56,-12.62],[-3.95,-15.31],[-1.21,-17.40],[6.06,-17.24],
  [7.17,-16.88],[8.73,-15.14],[9.30,-12.55],[9.08,-6.02],[-4.55,-6.08]],[
  [1.21,0,16.235],[-1.209,.001,21.94],[-.003,1.544,37.947],
  [.718,.966,28.999],[-.709,.987,32.686],
]);
const northCross=roofed([[-4.68,-6.20],[9.47,-6.11],[9.20,1.89],[6.42,4.24],[3.42,5.75],
  [-2.32,5.54],[-4.25,3.54],[-4.65,.84]],[
  [-1.209,.001,21.939],[1.21,-.001,16.234],[0,-1.533,19.244],
  [-.637,-1.064,20.522],[.767,-.927,17.286],
]);
const hall=roofed([[-3.72,4.40],[-2.40,5.18],[3.25,5.38],[7.92,1.95],[9.12,3.42],
  [14.23,5.90],[15.05,6.42],[15.73,7.99],[16.08,10.79],[15.13,15.62],
  [4.94,15.89],[4.88,17.37],[-4.67,17.43]],[[.002,-.001,5.644],[.002,-1.016,19.772]]);
const choirLink=roofed([[8.22,.72],[13.88,.75],[13.44,2.81],[14.34,6.44],[8.22,5.50]],
  [[-.009,.003,2.6]]);
const porch=roofed([[-17.52,-3.10],[-17.07,-2.53],[-16.29,-3.13],[-14.16,-3.12],
  [-14.21,-2.43],[-13.15,-2.46],[-13.06,-4.47],[-16.69,-4.35]],[[ -.009,-.095,2.253]]);
const westTowerOutline=[[-17.26,-8.38],[-13.15,-8.44],[-13.08,-3.47],[-16.24,-3.45],
  [-16.80,-3.30],[-17.01,-4.16],[-16.69,-5.06],[-16.68,-6.88],[-17.24,-7.76]];
const tower=prism(westTowerOutline,base,relative(14.55));
const midTower=taper(rect(-16.65,-8.31,-12.44,-3.60),rect(-16.68,-8.33,-12.45,-3.58),13.58,18.45);
const belfry=prism(rect(-17.05,-8.23,-12.07,-3.75),relative(18.47),relative(21.22));
const belfrySkirt=taper(rect(-16.55,-8.20,-12.49,-3.68),rect(-17.10,-8.30,-12.01,-3.69),17.59,18.49);
const belfryRim=taper(rect(-17.02,-8.20,-12.12,-3.78),rect(-17.18,-8.44,-11.97,-3.59),20.80,21.27);
const towerX=-14.47,towerY=-6.07;
function octagon(x,y,r){
  return Array.from({length:8},(_,i) => [x+r*Math.cos((i+.5)*Math.PI/4),y+r*Math.sin((i+.5)*Math.PI/4)]);
}
const spireFoot=taper(rect(-16.95,-8.19,-12.15,-3.79),octagon(towerX,towerY,1.97),21.1,22.07);
const spire=hull([...ring3(octagon(towerX,towerY,1.93),relative(21.92)),
  ...ring3(octagon(towerX,towerY,1.32),relative(28.08)),[-14.10,-6.22,relative(39.27)]]);
const cornerPiers=[];
for(const x of [-16.63,-12.45]) for(const y of [-7.88,-4.12]) {
  const b=rect(x-.34,y-.33,x+.34,y+.33);
  cornerPiers.push(prism(b,relative(20.24),relative(22.61)));
  cornerPiers.push(hull([...ring3(b,relative(22.51)),[x,y,relative(23.62)]]));
}
const ridgeRider=prism(octagon(2.36,-6.11,.84),relative(17.65),relative(21.28));
const ridgeRiderCap=hull([...ring3(octagon(2.36,-6.11,.77),relative(21.18)),[2.36,-6.11,relative(22.08)]]);
const openings=[
  recess(-16.72,-6.23,0,1,1,0,2.11,.39,4.51,.49),
  recess(-16.68,-6.22,0,1,1,0,1.08,10.32,13.09,.43),
  recess(17.55,-6.48,0,1,-1,0,1.70,.47,4.11,.52),
  recess(17.54,-6.55,0,1,-1,0,1.74,5.54,10.34,.49),
  recess(16.60,-10.65,.59,.81,-.81,.59,1.43,5.58,10.31,.53),
  recess(16.16,-.37,.79,-.61,-.61,-.79,1.45,5.52,10.38,.50),
  recess(-16.68,-6.11,0,1,1,0,1.26,14.61,16.04,.36),
  recess(2.43,-17.36,1,0,0,1,2.46,5.34,10.79,.56),
  recess(-.20,-17.36,1,0,0,1,1.00,2.27,5.05,.44),
  recess(5.20,-17.27,1,0,0,1,1.00,2.27,5.05,.44),
];
for(const x of [-10.55,-7.18,11.53,14.01]){
  openings.push(recess(x,-12.63,1,0,0,1,1.62,4.4,10.4,.51));
}
for(const shift of [-.61,.62]){
  openings.push(recess(-17.06,towerY+shift,0,1,1,0,1.0,18.42,20.87,.46));
  openings.push(recess(-12.07,towerY+shift,0,1,-1,0,1.0,18.42,20.87,.45));
  openings.push(recess(towerX+shift,-8.25,1,0,0,1,1.0,18.42,20.87,.45));
  openings.push(recess(towerX+shift,-3.73,1,0,0,-1,1.0,18.42,20.87,.45));
}
const structure=union([nave,choir,southCross,northCross,hall,choirLink,porch,tower,midTower,
  belfrySkirt,belfry,belfryRim,spireFoot,spire,...cornerPiers,ridgeRider,ridgeRiderCap]);
const church=new Manifold(structure.subtract(union(openings)).getMesh());
const unsupported=downFaces(church,base);
if(unsupported.length || church.decompose().length!==1 || church.genus()!==0) {
  throw new Error(JSON.stringify({unsupported,parts:church.decompose().map(part=>part.boundingBox()),genus:church.genus()}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Dorpskerk (Boskoop)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-14,-14],[-9,-14],[-6,-15],[0,-19],[6,-19],[13,-15],[-19,-6],[-19,-8]],
  replacesBuildings:['NL.IMBAG.Pand.0499100002014236'],
  description:'Neorenaissance-kruiskerk aan het Kerkplein, met veelhoekig koor, westtoren met naaldspits en lage noordelijke uitbreiding.',
  realWorld:{address:'Kerkplein 5, Boskoop',construction:'kerk 1896, H.J. Nederhorst; historische gemeentetoren 1781–1783 met herbouw na brand',monument:'rijksmonument 511500 voor het orgel; gemeentelijk monument WN097 voor de toren',bagFootprintM2:769.76,groundNapM:groundNap,nokNapM:19.2,ahn5SpireNapM:39.97},
  sources:['https://www.pgboskoop.nl/gebouw-dorpskerk/',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/511500',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Boskoop)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0499100002014236','https://www.ahn.nl/ahn-viewer'],
}});
