import { Manifold, circle, downFaces, hull, prism, rect, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'stadstheater-zoetermeer';
const origin = [93779,453064];
const angle = 21.62 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = -3.70;
const base = Math.fround(-1.05);
const rel = nap => nap-groundNap;

const plan = [
  [55.75,-8.26],[56.95,-.30],[58.58,9.70],[57.53,15.68],[56.45,17.73],[55.13,19.54],
  [55.22,23.90],[40.43,23.76],[-4.87,23.71],[-4.87,23.96],[-52.94,24.01],
  [-52.97,22.53],[-54.01,22.54],[-54.01,16.49],[-51.93,16.49],[-51.96,14.59],
  [-55.14,14.60],[-55.46,-.01],[-54.03,.30],[-52.95,-4.93],[-51.75,-10.07],[-50.70,-14.32],
  [-48.50,-18.54],[-47.04,-21.51],[-45.71,-26.88],[-46.20,-26.88],[-46.19,-27.88],
  [-5.29,-27.92],[-5.67,-26.83],[-.57,-26.84],[-.57,-28.96],[-1.30,-29.13],
  [27.57,-28.87],[37.50,-27.98],[46.47,-27.76],[48.45,-27.38],[50.29,-26.53],
  [51.86,-25.26],[53.08,-23.65],[53.87,-21.79],[57.68,-7.31],[57.45,-7.21],[57.19,-8.29],
];
function above(outline,planes,bottom=base) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,bottom,rel(36)));
}

function alongWall([x,y],[nx,ny],shape,offset) {
  return shape.map(([w,z]) => [x-w*ny+offset*nx,y+w*nx+offset*ny,rel(z)]);
}

function recess(point,n,shape,depth) {
  const bottom=Math.min(...shape.map(([,z])=>z));
  const inner=shape.map(([w,z])=>[w*.96,z>bottom+.10? z-1.42*depth:z]);
  const outer=shape.map(([w,z])=>[w*1.02,z>bottom+.10? z+.65:z]);
  return hull([...alongWall(point,n,inner,-depth),...alongWall(point,n,shape,0),
    ...alongWall(point,n,outer,.62)]);
}

function window(p,n,width,sill,head,depth) {
  return recess(p,n,rect(-width/2,sill,width/2,head),depth);
}


const limits = prism(plan,base,rel(36));
const inPlan = mesh => mesh.intersect(limits);

const hallGlassOutline = [
  [-53.98,.02],[-53.50,-3.71],[-52.59,-8.68],[-50.62,-14.50],[-27.93,-14.40],
  [-27.91,16.29],[-49.31,16.32],[-50.40,15.87],[-51.99,10.45],[-53.20,5.08],
];
const foyer = inPlan(above(hallGlassOutline,[[-.004,.001,7.705]]));
const lowerEntrance = inPlan(above([
  [-55.55,-.15],[-52.89,-.42],[-48.94,16.50],[-54.70,16.55],[-56.05,13.50],
],[[-.041,.004,2.094]]));
const highEntrance = inPlan(above([
  [-51.22,-14.37],[-5.75,-14.46],[-5.86,-28.04],[-46.42,-27.97],
  [-46.06,-26.66],[-47.18,-21.36],[-49.89,-16.70],
],[[.002,.014,4.677]]));
const theaterCrown = above([
  [-48.48,-10.29],[-49.03,-7.92],[-49.35,-4.13],[-49.38,-.29],[-49.46,3.54],
  [-48.77,7.09],[-47.41,10.44],[-28.12,10.72],[-28.16,-10.52],
],[[.001,0,12.868]]);
const flyTower = above([
  [-28.17,-14.52],[-13.43,-14.54],[-13.46,14.05],[-28.11,14.06],
],[[-.001,-.001,17.774]]);
const redCanopy = hull([
  [-38.56,-24.12,rel(2.42)],[-27.20,-24.07,rel(2.52)],[-27.19,-26.34,rel(4.79)],
  [-38.50,-26.40,rel(4.79)],[-38.55,-24.10,rel(5.15)],[-27.19,-24.07,rel(5.15)],
  [-27.19,-26.31,rel(5.15)],[-38.51,-26.38,rel(5.15)],
]);
const canopyWall = inPlan(prism(rect(-38.54,-24.11,-27.19,-22.81),base,rel(4.92)));
const officeWing = inPlan(above([
  [-53.01,16.31],[-24.82,16.27],[-24.59,24.03],[-53.05,24.10],
],[[0,-.014,10.879]]));
const officeLinks = [
  above(rect(-37.10,15.98,-34.82,19.62),[[-.002,-.007,11.072]]),
  above([[-32.88,16.29],[-32.38,13.1],[-30.25,13.64],[-30.61,16.28]],[[0,0,10.50]]),
  above([[-44.01,10.59],[-33.09,10.65],[-35.93,14.28],[-44.01,14.38]],[[.006,.008,9.532]]),
].map(inPlan);
const backstage = inPlan(above([
  [-24.87,-14.62],[-9.73,-14.61],[-9.75,23.98],[-24.64,24.09],
],[[-.013,0,4.8]]));
const linkToCinema = inPlan(above(rect(-10.16,-14.64,-5.95,24.02),[[-.001,-.004,1.403]]));

// The film complex shares the BAG registration. Keep its own roof lines and street front.
const cinemaWestRoof = inPlan(above([
  [-6.10,-27.92],[19.25,-29.04],[18.89,-8.32],[16.29,7.74],[9.69,7.87],
  [9.78,23.88],[-6.06,24.0],
],[[.011,-.006,16.244]]));
const cinemaSouthRoof = inPlan(above([
  [-3.46,-29.82],[39.61,-28.08],[39.31,-8.27],[-3.47,-8.35],
],[[0,.001,20.197]]));
const cinemaNorthRoof = inPlan(above([
  [16.12,7.78],[18.31,-8.31],[55.26,-8.43],[55.31,24.09],[33.30,23.93],[33.08,7.25],
],[[.017,.003,16.798]]));
const cinemaNorthInfill = inPlan(above([
  [9.66,7.70],[33.12,7.26],[33.37,23.84],[9.74,23.82],
],[[-.054,0,16.541]]));
const cinemaCurve = inPlan(above([
  [39.34,-8.27],[39.57,-28.23],[47.81,-28.34],[53.49,-25.11],[55.24,-20.71],[58.01,-7.32],
],[[0,0,21.478]]));
const cinemaEastPlinth = inPlan(above([
  [54.84,-8.58],[57.37,-8.29],[58.79,9.88],[56.55,17.68],[55.12,19.66],[54.70,18.05],
],[[-.036,.001,5.532]]));
const cinemaPlant = [
  above([[34.10,-3.41],[35.14,-9.48],[38.01,-9.08],[39.30,-8.23],[40.74,-8.78],[40.47,-3.22]],
    [[-.002,-.002,24.062]]),
  above([[30.37,-7.21],[32.29,-10.41],[35.24,-9.42],[34.28,-3.42],[33.65,-3.41]],
    [[.279,-.134,12.099]]),
  prism(rect(32.20,-13.02,36.98,-11.46),rel(20.03),rel(22.40)),
  prism(rect(35.52,-8.14,38.85,-5.09),rel(23.86),rel(25.71)),
  above(rect(6.78,18.88,9.78,23.79),[[0,.008,18.798]]),
];

function baysAlong(outline,sill,head,depth,maxWidth=4) {
  return outline.slice(0,-1).flatMap(([x,y],i)=>{
    const [u,v]=outline[i+1];
    const dx=u-x, dy=v-y;
    const length=Math.hypot(dx,dy);
    const n=[dy/length,-dx/length];
    const count=Math.max(1,Math.round(length/maxWidth));
    return Array.from({length:count},(_,j)=>{
      const t=(j+.5)/count;
      return window([x+t*dx,y+t*dy],n,length/count*.72,sill,head,depth);
    });
  });
}

const foyerBands = [
  [-53.81,-.19],[-52.74,-6.78],[-50.89,-13.78],[-48.45,-18.38],[-46.86,-21.83],
];
const crownBands = [
  [-47.46,10.41],[-48.70,7.0],[-49.38,3.48],[-49.39,-.30],[-49.29,-4.12],[-48.49,-10.20],
];
const cinemaBands = [
  [43.84,-27.81],[46.47,-27.76],[48.45,-27.38],[50.29,-26.53],[51.86,-25.26],
  [53.08,-23.65],[53.87,-21.79],[55.01,-17.20],[56.57,-11.31],
];
const facade = [
  ...baysAlong(foyerBands,.26,3.18,.57,3.5),
  ...baysAlong(foyerBands,3.83,6.53,.39,4.86),
  ...baysAlong([...crownBands].reverse(),8.30,9.20,.27,5.7),
  recess([-49.40,-1.98],[-1,0],circle([0,10.94],.89,12,Math.PI/12),.34),
  recess([-49.46,2.95],[-1,0],circle([0,10.99],.93,12,Math.PI/12),.36),
  recess([-48.72,7.10],[-1,0],circle([0,10.96],.78,12,Math.PI/12),.34),
  ...baysAlong([[-44.80,-27.88],[-6.71,-27.92]],.79,3.21,.55,4.2),
  ...baysAlong([[-52.78,24.15],[-24.86,23.98]],-.05,1.83,.77,4.3),
  ...baysAlong([[-52.78,24.15],[-24.86,23.98]],2.64,4.16,.47,4.3),
  ...baysAlong([[-52.78,24.15],[-24.86,23.98]],5.27,6.71,.47,4.3),
  ...baysAlong([[-52.78,24.15],[-24.86,23.98]],7.93,9.38,.47,4.3),
  ...baysAlong([[-3.19,-29.08],[37.11,-28.03]],1.37,5.92,.76,5.25),
  ...baysAlong([[-3.19,-29.08],[37.11,-28.03]],7.10,11.65,.57,6.22),
  ...baysAlong(cinemaBands,1.32,6.28,.75,3.1),
  ...baysAlong(cinemaBands,7.35,11.53,.54,3.1),
  ...baysAlong(cinemaBands,15.51,17.19,.40,3.4),
  ...baysAlong([[54.87,23.90],[-5.01,23.80]],.13,3.37,.58,6.53),
  ...baysAlong([[54.87,23.90],[-5.01,23.80]],5.01,7.30,.53,6.53),
];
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
const built = union([prism(plan,base,rel(-1.96)),foyer,lowerEntrance,highEntrance,theaterCrown,flyTower,
  redCanopy,canopyWall,officeWing,...officeLinks,backstage,linkToCinema,cinemaWestRoof,cinemaSouthRoof,
  cinemaNorthRoof,cinemaNorthInfill,cinemaCurve,cinemaEastPlinth,...cinemaPlant]);
const venue = weldExportSolid(built.subtract(union(facade)).simplify(.0015));
const unsupported = downFaces(venue,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if (venue.status() !== 'NoError' || venue.decompose().length !== 1 || venue.genus() !== 0) {
  throw new Error(JSON.stringify(venue.decompose().map(part=>[part.volume(),part.boundingBox(),part.genus()])));
}

await writeLandmark({slug, base, nodes:[['building:theater',venue]], catalog:{
  name:'Stadstheater Zoetermeer (Zoetermeer)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-57.60,17.43],[-56.72,24.89],[-48.49,26.61],[-41.31,26.60],
    [-33.64,26.61],[-24.80,26.81],[-15.72,26.80],[-7.79,26.61],[2.67,26.74],
    [12.49,26.61],[21.21,26.77],[30.77,26.62],[40.85,26.86],[51.20,26.62],
    [57.58,24.17],[60.12,18.15],[61.75,9.26],[60.18,-1.47],[58.91,-8.87],
    [57.46,-15.73]],
  replacesBuildings:['NL.IMBAG.Pand.0637100000137147'],
  description:'Stadstheater Zoetermeer met golvende glasfoyer, twee entreeniveaus, toneeltoren en de aangrenzende bioscoop en kantoren binnen hetzelfde BAG-pand.',
  realWorld:{address:'Theaterplein 10, Zoetermeer',architect:'Hans van Beek, atelier PRO',theaterOpening:1992,
    bagConstructionYear:1990,theaterRefurbishment:2017,cinemaOpening:1998,groundNapM:groundNap,
    foyerRoofNapM:7.92,mainAuditoriumCapNapM:12.85,theaterFlyTowerNapM:17.80,cinemaRoofInstallationNapM:25.71},
  sources:['https://www.atelierpro.nl/en/projecten/theater-zoetermeer',
    'https://stadstheater.nl/over-ons/geschiedenis/',
    'https://www.architectuurpuntzoetermeer.nl/gebouw-van-de-maand-stadstheater-zoetermeer/',
    'https://business.kinepolis.nl/kinepolis-zoetermeer',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0637100000137147',
    'https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0/'],
}});
