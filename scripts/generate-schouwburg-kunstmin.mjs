import { Manifold, downFaces, hull, prism, rect, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'schouwburg-kunstmin';
const origin = [105990,425271];
const angle = 60.31 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .05;
const base = Math.fround(-.90);
const rel = nap => nap-groundNap;

const foyerOutline = [
  [-19.80,-12.44],[-19.89,-17.75],[-19.36,-20.64],[-18.10,-23.52],[-16.82,-25.34],
  [-15.27,-26.88],[-12.84,-28.53],[-10.83,-29.46],[-8.68,-29.94],[-6.50,-30.10],
  [-4.29,-29.93],[-2.17,-29.45],[-.14,-28.52],[1.70,-27.32],[3.35,-25.85],
  [5.11,-23.51],[6.71,-19.42],[7.05,-15.53],[12.00,-15.50],[12.02,-12.71],
  [12.13,-11.91],[-19.95,-11.84],
];
const historicalOutline = [
  [-35.66,-12.55],[12.02,-12.71],[26.65,-12.76],[26.65,-12.42],[29.39,-12.42],[29.39,-12.74],
  [38.28,-12.74],[38.34,19.16],[26.73,19.18],[26.73,18.88],[23.98,18.88],[23.98,19.26],
  [-23.97,18.98],[-23.98,19.24],[-35.47,19.27],[-35.13,6.41],[-35.68,6.46],[-35.67,5.36],
  [-35.48,4.15],[-35.13,4.13],[-35.15,2.46],[-35.48,2.47],[-35.68,1.24],[-35.67,.14],
  [-35.18,.10],[-35.20,-6.82],[-35.56,-6.79],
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

function arch(width,sill,spring) {
  const r=width/2;
  return [[-r,sill],[r,sill],...Array.from({length:9},(_,i) => [
    r*Math.cos(i*Math.PI/8),spring+r*Math.sin(i*Math.PI/8),
  ])];
}

function window(p,n,width,sill,head,depth) {
  return recess(p,n,rect(-width/2,sill,width/2,head),depth);
}


const boundingWalls = prism(historicalOutline,base,rel(36));
const historicalWalls = prism(historicalOutline,base,rel(9.20));
const entranceWing = above(rect(-35.86,-12.70,-24.60,19.39),[
  [.850,-.003,42.591],[-.801,-.004,-6.492],[-.007,-1.687,44.836],[-.003,1.660,33.378],
]).intersect(boundingWalls);
const frontConnector = above(rect(-25.58,-12.80,-19.43,19.31),[
  [-.463,-.003,1.604],[-.013,-.002,13.648],
]).intersect(boundingWalls);
const auditorium = above(rect(-20.67,-8.16,12.76,14.79),[
  [-.002,.429,17.36],[-.001,-.432,20.233],
]);
const sideGalleries = [
  above(rect(-20.09,-13.02,25.79,-7.76),[[-.001,.517,17.158],[-.002,-.536,6.608]]),
  above(rect(-19.33,13.93,26.01,19.33),[[-.001,-.529,20.775],[-.001,.553,2.767]]),
].map(mesh=>mesh.intersect(boundingWalls));
const sideTowers = [
  above(rect(-20.74,-13.00,-19.19,-9.76),[[.004,-.007,12.885]]),
  above(rect(-20.37,14.76,-18.68,19.15),[[.028,.006,13.301]]),
].map(mesh=>mesh.intersect(boundingWalls));
const chimneys = [
  prism(rect(-19.80,13.91,-18.39,14.81),base,rel(19.89)),
  prism(rect(-14.18,4.68,-12.96,5.92),rel(16.0),rel(19.15)),
  prism(rect(3.38,-8.11,4.62,-6.94),rel(11.8),rel(13.45)),
];

function halfEllipse(cx,cy,rx,ry,segments=16) {
  return Array.from({length:segments+1},(_,i)=>{
    const theta=i*Math.PI/segments;
    return [cx+rx*Math.cos(theta), cy-ry*Math.sin(theta)];
  });
}

const foyer = prism(foyerOutline,base,rel(3.61));
const foyerRoof = prism(halfEllipse(-7.07,-12.74,8.85,11.86),rel(3.05),rel(4.69));
const foyerInner = prism(rect(-16.1,-13.53,1.95,-11.76),base,rel(4.69));
const flyTower = above(rect(11.80,-7.58,26.76,14.44),[[.0003,-.0002,24.521]]);
const backstageShoulders = [
  above(rect(23.50,13.92,28.22,19.29),[[-.419,.017,21.528]]),
  above(rect(23.55,-12.90,27.92,-7.78),[[-.447,-.009,22.411]]),
  above(rect(26.47,-8.83,30.09,15.82),[[-.016,0,11.702]]),
].map(mesh=>mesh.intersect(boundingWalls));
const backstage = above(rect(27.78,-12.84,38.39,19.23),[[-.006,.001,10.206]])
  .intersect(boundingWalls);
const rooftopVents = [
  prism(rect(18.34,-3.45,20.30,-1.92),rel(24.03),rel(24.71)),
  prism(rect(18.31,9.43,20.34,11.02),rel(24.03),rel(24.69)),
];

function steppedGable(y,width,baseNap,capNap) {
  const x = -35.68;
  const steps = [[.50,.36],[.36,.58],[.25,.77],[.14,1]];
  // A continuous front pier supports each stepped screen where it projects from the roof.
  const pier = prism(rect(x,y-width/2,-32.60,y+width/2),base,rel(baseNap+.55));
  const stone = steps.map(([half,fraction])=>prism(
    rect(x,y-half*width,-32.60,y+half*width),rel(baseNap-.65),
    rel(baseNap+fraction*(capNap-baseNap)),
  ));
  return union([pier,...stone]);
}
const dormers = [
  steppedGable(-9.77,3.8,13.73,17.82),
  steppedGable(3.35,5.2,13.64,19.86),
  steppedGable(16.27,3.7,13.70,17.52),
];

const relief = [];
for (const y of [-10.49,-7.45,-4.40,-1.36,1.49,4.88,8.04,11.14,14.23,17.27]) {
  relief.push(recess([-35.30,y],[-1,0],arch(1.63,2.10,4.22),.63));
  relief.push(recess([-35.32,y],[-1,0],arch(1.64,7.44,10.50),.57));
}
for (const y of [-9.77,3.35,16.27]) {
  relief.push(recess([-35.67,y],[-1,0],arch(1.69,13.6,15.4),.45));
}
for (const x of [-32.40,-28.91,-25.39,-18.42,-14.45,-10.50,-6.55,-2.61,1.34,5.28,9.22,13.17,17.12,21.07]) {
  relief.push(recess([x,19.15],[0,1],arch(1.43,2.40,4.82),.46));
  relief.push(window([x,19.15],[0,1],1.46,7.27,9.23,.41));
}
for (const x of [-32.54,-28.98,-25.41,12.99,17.22,21.42,25.22]) {
  relief.push(recess([x,-12.60],[0,-1],arch(1.58,2.45,4.66),.51));
  relief.push(window([x,-12.63],[0,-1],1.42,7.24,9.26,.49));
}
for (const x of [30.40,32.89,35.42]) {
  relief.push(window([x,19.16],[0,1],.91,2.04,5.70,.47));
  relief.push(window([x,19.16],[0,1],.91,6.48,8.64,.42));
  relief.push(window([x,-12.74],[0,-1],1.11,2.04,5.70,.49));
  relief.push(window([x,-12.74],[0,-1],1.05,6.40,8.60,.45));
}
relief.push(window([38.32,-7.84],[1,0],5.26,1.06,5.79,.65));
for (const y of [-2.49,.72,3.93,7.14,10.35,13.56,16.77]) {
  relief.push(window([38.32,y],[1,0],1.12,1.61,5.57,.51));
  relief.push(window([38.32,y],[1,0],1.11,6.69,8.77,.46));
}
for (const [a,b] of foyerOutline.slice(1,17).map((a,i)=>[a,foyerOutline[i+2]])) {
  const dx=b[0]-a[0], dy=b[1]-a[1];
  const n=Math.hypot(dx,dy);
  const mid=[(a[0]+b[0])/2,(a[1]+b[1])/2];
  relief.push(window(mid,[dy/n,-dx/n],n*.62,1.29,3.07,.42));
}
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
const solid = union([historicalWalls,entranceWing,frontConnector,auditorium,...sideGalleries,
  ...sideTowers,...chimneys,foyer,foyerRoof,foyerInner,flyTower,...backstageShoulders,backstage,
  ...rooftopVents,...dormers]).subtract(union(relief));
const theater = weldExportSolid(solid.simplify(.0015));
const unsupported = downFaces(theater,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if (theater.status() !== 'NoError' || theater.decompose().length !== 1 || theater.genus() !== 0) {
  throw new Error(JSON.stringify(theater.decompose().map(part=>[part.volume(),part.boundingBox(),part.genus()])));
}

await writeLandmark({slug, base, nodes:[['building:theater',theater]], catalog:{
  name:'Schouwburg Kunstmin (Dordrecht)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-37.41,-11.6],[-37.76,-5.27],[-38.33,2.12],[-37.85,10.14],
    [-37.72,18.63],[-31.55,21.61],[-21.45,21.62],[-12.20,21.54],[-2.15,21.43],
    [8.44,21.8],[17.55,21.59],[27.87,21.96],[36.83,21.36],[40.72,16.44],
    [40.46,7.62],[40.70,-2.51],[40.28,-10.88],[33.83,-15.89],[24.69,-15.33],
    [15.33,-16.43],[8.95,-19.98],[2.28,-29.81],[-6.65,-32.28],[-15.72,-29.97],
    [-21.79,-22.77],[-23.06,-15.0],[-30.46,-15.13]],
  replacesBuildings:['NL.IMBAG.Pand.0505100000019192'],
  description:'Schouwburg Kunstmin met de neorenaissance voorbouw van Jan Verheul, de lage afgeronde zijentree, de zaalkap en het verhoogde moderne toneelhuis.',
  realWorld:{address:'Sint Jorisweg 76, Dordrecht',constructionYear:1889,vanRavesteynRenovation:'1938–1940',
    majorRestoration:2014,architects:['Jan Verheul Dzn.','Sybold van Ravesteyn','Greiner Van Goor Huijten Architecten'],
    rijksmonument:522321,registerDate:'2001-12-24',groundNapM:groundNap,auditoriumRidgeNapM:18.82,
    flyTowerRoofNapM:24.50},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/522321',
    'https://www.ggharchitecten.nl/portfolio/restauratie-en-uitbreiding-schouwburg-kunstmin-dordrecht/',
    'https://indordrecht.nl/locaties/schouwburg-kunstmin/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0505100000019192',
    'https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0/'],
}});
