import { Manifold, circle, downFaces, hull, prism, rect, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'schouwburg-amphion';
const origin = [216904,442642];
const angle = 55.41 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 13.68;
const base = Math.fround(-2.95);
const rel = nap => nap-groundNap;

const plan = [
  [-51.24,-20.89],[15.16,-21.14],[32.29,-21.14],[32.30,-20.76],[46.65,-20.85],
  [46.75,13.68],[47.06,13.64],[47.09,26.11],[-51.17,16.04],
];

function above(outline,planes,bottom=base) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,bottom,rel(51)));
}

const limit = prism(plan,base,rel(51));
const inside = mesh => mesh.intersect(limit);

// Each face describes the inward draft of the exterior and its position at maaiveld.
const faces = {
  front:{normal:[-1,0], slope:.113, point:y=>[-51.20,y]},
  rear:{normal:[1,0], slope:.123, point:y=>[46.79,y]},
  southeast:{normal:[0,-1], slope:.128, point:x=>[x,-20.98]},
  northwest:{normal:[-.1015,.9948], slope:.120, point:x=>[x,21.26+.1025*x]},
};

function battered(mesh) {
  return Object.values(faces).reduce((body,{normal:[nx,ny],slope,point})=>{
    const [x,y]=point(0);
    const n=Math.hypot(nx,ny,slope);
    return body.trimByPlane([-nx/n,-ny/n,-slope/n],-(nx*x+ny*y)/n);
  },mesh);
}

// The three public and technical wings sit under the same gently inclined roof.
const commonRoof = [.048,0,28.193];
const smallHallAndFoyer = battered(inside(above([
    [-51.25,-21.13],[-12.52,-21.15],[-12.58,20.44],[-19.87,19.06],[-20.32,13.11],
  [-42.62,13.32],[-42.53,16.31],[-45.99,16.55],[-51.17,16.22],
],[commonRoof])));
const auditorium = battered(inside(above([
  [20.02,-21.18],[47.13,-20.88],[47.11,26.12],[19.97,23.41],
],[commonRoof])));
const connectingZone = battered(inside(above([
  [-12.66,-21.16],[20.33,-21.22],[20.28,23.65],[-12.68,20.26],
],[commonRoof])));
const loadingBase = inside(above([
  [44.23,-21.05],[47.14,-20.88],[47.14,26.12],[43.99,25.79],
],[[-.038,.034,14.995]]));
const foyerGardenStrip = inside(above([
  [-51.27,13.73],[-20.09,17.38],[28.93,22.07],[45.34,23.69],[47.13,26.13],[-51.33,16.03],
],[[.024,.174,16.768]]));
const northwestFoyer = inside(above([
  [-44.10,12.25],[-19.40,12.75],[-18.68,20.18],[-43.88,17.92],
],[[0,-.009,22.231]]));
const flyLoft = above([
  [-.21,14.78],[20.33,16.88],[22.91,-7.51],[20.32,-7.72],[19.13,-9.01],[19.35,-10.14],
  [2.63,-11.79],
],[[.001,.001,42.481]]);
const stairsOverrun = above([[19.13,-9.01],[19.35,-10.14],[23.15,-9.76],[22.91,-7.51],[20.32,-7.72]],
  [[-.001,.002,43.213]]);
const roofInstallations = [
  prism(circle([10.56,4.52],1.29,12,Math.PI/12),rel(42.35),rel(43.83)),
  prism(rect(-46.47,5.51,-44.12,8.07),rel(25.21),rel(26.63)),
  prism(rect(16.39,12.41,17.81,14.34),rel(42.32),rel(43.06)),
];

function wallPoints(face,location,width,height,z,offset) {
  const {normal:[nx,ny],slope,point} = face;
  return [[-width/2,-height/2],[width/2,-height/2],[width/2,height/2],[-width/2,height/2]]
    .map(([u,w])=>{
      const depth=offset-slope*rel(z+w);
      const [x,y]=point(location);
      return [x-u*ny+depth*nx,y+u*nx+depth*ny,rel(z+w)];
    });
}

function panel(face,location,width,sill,head,depth) {
  const h=head-sill;
  return hull([
    ...wallPoints(face,location,width,h,(head+sill)/2,.12),
    ...wallPoints(face,location,width*1.03,h+.53,(head+sill)/2+.24,.80),
    ...wallPoints(face,location,width*.96,h-1.6*depth,(head+sill)/2-.80*depth,-depth),
  ]);
}

function foyerCut(outline,depth) {
  const lower = Math.min(...outline.map(([,z])=>z));
  const section = (offset,upperChange)=>outline.map(([x,z])=>{
    const height=z>lower+.25?z+upperChange:z;
    return [x,-20.98+.128*rel(height)-offset,rel(height)];
  });
  return hull([...section(.72,.60),...section(.05,0),...section(-depth,-1.62*depth)]);
}

const glassIncision = [
  foyerCut([[-52.22,13.83],[-16.95,13.83],[-16.95,18.55],[-52.22,18.55]],1.37),
  foyerCut([[-17.13,13.83],[5.75,19.82],[5.75,25.30],[-17.13,18.55]],1.28),
  foyerCut([[5.56,19.77],[9.18,20.78],[9.18,28.46],[5.56,28.10]],1.17),
  foyerCut([[10.06,20.95],[14.61,21.13],[14.61,28.65],[10.06,28.49]],1.14),
];
const incisions = [
  panel(faces.front,-10.94,17.69,13.83,18.98,1.66),
  ...glassIncision,
  panel(faces.rear,-11.10,7.88,11.67,18.04,1.12),
  panel(faces.rear,.54,8.31,11.72,18.12,1.16),
  panel(faces.rear,12.8,7.90,11.68,17.98,1.16),
];
const frontWindows = [
  // The squares are staggered in elevation and vary in width as on the zinc facade.
  [-17.9,21.05,1.75],[-17.26,22.63,1.23],[-16.65,23.63,.93],[-13.0,22.26,1.50],
  [-11.56,20.45,1.86],[-10.74,23.75,1.47],[-6.0,22.19,3.33],[-4.59,24.00,.97],
  [-3.02,21.28,2.38],[-.50,20.12,2.21],[1.00,16.60,1.01],[3.16,16.24,1.23],
  [4.51,17.08,.94],[6.36,20.63,.97],[7.82,16.71,1.17],[9.28,15.92,1.04],
  [10.33,19.0,1.75],[11.68,19.63,1.18],[12.52,16.29,1.33],[14.12,18.56,.95],
];
const southeastWindows = [
  [-43.90,21.40,1.90],[-43.51,24.10,1.28],[-41.68,23.58,1.30],[-39.19,22.31,.99],
  [-35.29,24.37,.99],[-31.98,22.37,2.51],[-30.41,24.50,1.19],[-26.47,21.60,1.73],
  [-23.64,23.86,1.24],[-20.88,22.19,1.36],[-17.16,23.08,1.18],[-13.02,23.68,1.22],
  [-9.40,22.27,1.09],[-5.65,24.03,1.34],[1.91,22.13,1.68],[6.51,24.25,1.10],
  [11.43,23.49,1.47],[13.93,21.16,1.38],[17.71,22.58,1.03],[24.10,24.84,1.44],
  [31.15,21.41,.98],[35.40,24.94,1.49],[38.14,22.52,1.26],[42.28,26.14,1.57],
];
const northwestWindows = [
  [-45.54,23.01,1.09],[-40.68,24.31,1.24],[-34.82,23.53,1.51],[-30.29,25.05,1.05],
  [-26.69,23.75,1.37],[-20.06,24.84,1.01],[-15.17,22.26,1.76],[-8.26,23.13,2.06],
  [-4.26,20.94,.97],[.08,25.86,1.43],[8.46,24.31,1.27],[11.58,26.19,1.04],
  [16.97,23.96,1.45],[22.09,25.43,1.81],[28.06,21.64,1.44],[34.36,24.87,1.52],
  [39.78,26.69,1.06],[42.44,23.65,1.69],
];
const rearWindows = [[-15.15,23.36,1.31],[-6.58,24.13,1.19],[4.18,23.49,1.67],[9.98,24.61,1.22],
  [15.42,25.21,1.73],[19.08,23.31,1.25]];
const facadeNiches = [
  [faces.front,frontWindows],[faces.southeast,southeastWindows],
  [faces.northwest,northwestWindows],[faces.rear,rearWindows],
].flatMap(([face,bays])=>bays.map(([position,z,width])=>
  panel(face,position,width,z-width/2,z+width/2,.27)));
function weldExportSolid(solid) {
  const mesh = solid.getMesh();
  const vertices = [];
  const vertexIndices = new Map();
  const remap = [];
  for (let i=0;i<mesh.vertProperties.length;i+=mesh.numProp) {
    const point = [0,1,2].map(axis => Math.round(mesh.vertProperties[i+axis]*1e5)/1e5);
    const key = point.join(',');
    if (!vertexIndices.has(key)) {
      vertexIndices.set(key,vertices.length/3);
      vertices.push(...point);
    }
    remap.push(vertexIndices.get(key));
  }
  const triangles = [];
  for (let i=0;i<mesh.triVerts.length;i+=3) {
    const ids = Array.from(mesh.triVerts.subarray(i,i+3),index => remap[index]);
    if (new Set(ids).size === 3) triangles.push(...ids);
  }
  return new Manifold(new mesh.constructor({
    numProp:3,vertProperties:Float32Array.from(vertices),triVerts:Uint32Array.from(triangles),
  }));
}
const built = union([prism(plan,base,rel(14.52)),smallHallAndFoyer,auditorium,connectingZone,loadingBase,foyerGardenStrip,
  northwestFoyer,flyLoft,stairsOverrun,...roofInstallations]);
const theater = weldExportSolid(built.subtract(union([...incisions,...facadeNiches])).simplify(.0015));
const unsupported = downFaces(theater,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if (theater.status() !== 'NoError' || theater.decompose().length !== 1 || theater.genus() !== 0) {
  throw new Error(JSON.stringify(theater.decompose().map(part=>[part.volume(),part.boundingBox(),part.genus()])));
}

await writeLandmark({slug, base, nodes:[['building:theater',theater]], catalog:{
  name:'Schouwburg Amphion (Doetinchem)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-54.52,-17.67],[-54.42,-9.06],[-54.95,-.47],[-54.57,9.12],
    [-52.03,18.33],[-43.00,19.65],[-31.80,20.81],[-20.00,22.14],[-9.11,23.17],
    [1.73,24.36],[12.28,25.46],[23.45,26.60],[34.91,27.75],[44.91,28.81],
    [49.61,23.30],[49.06,-17.54],[45.80,-23.46],[35.40,-24.25],[24.81,-24.31],
    [14.08,-24.40],[3.46,-24.25],[-7.88,-24.77],[-19.28,-24.25],
    [-29.89,-24.30],[-40.73,-24.03],[-49.82,-23.82]],
  replacesBuildings:['NL.IMBAG.Pand.0222100000590451'],
  description:'Het Amphiontheater met naar binnen hellende zinken gevels, verspringende vierkante vensters, ingesneden glazen foyer en hoge toneeltoren.',
  realWorld:{address:'Hofstraat 159, Doetinchem',opening:2010,bagConstructionYear:2011,architect:'Mecanoo Architecten',
    refurbishmentCompletion:2022,groundNapM:groundNap,flyLoftRoofNapM:42.51,roofInstallationNapM:43.83,
    hallRoofNapRangeM:[25.82,30.34]},
  sources:['https://www.mecanoo.nl/Projects/project/48/Amphion-Theatre',
    'https://www.iagroep.com/project/schouwburg-amphion/',
    'https://adsgroep.nl/project/herstel-gevel-theater-amphion-doetinchem/',
    'https://www.nedzink.com/en/referenties/nedzink-nova-en/amphion-theater/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0222100000590451',
    'https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0/'],
}});
