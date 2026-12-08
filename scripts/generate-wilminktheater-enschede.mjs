import { Manifold, downFaces, hull, prism, rect, union, writeLandmark }
  from './efteling-kit.mjs';

const slug = 'wilminktheater-enschede';
const origin = [258040,471554];
const angle = 10.31 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 42.21;
const base = Math.fround(-1.25);
const rel = nap => nap-groundNap;

const theaterPlan = [
  [-49.73,16.67],[-49.50,17.78],[-26.28,6.90],[-26.72,5.94],[-7.93,-2.65],
  [-4.25,-4.06],[-.52,-5.14],[3.22,-5.88],[7.00,-6.30],[10.75,-6.42],[14.49,-6.28],
  [18.22,-5.84],[21.84,-5.14],[25.43,-4.22],[28.50,-3.45],[33.87,-2.10],[33.94,16.34],
  [35.17,16.87],[35.66,18.12],[35.40,18.99],[33.95,19.81],[33.94,20.27],[35.45,20.49],
  [35.41,61.34],[-65.83,61.33],[-65.82,45.34],[-92.86,45.32],[-92.86,37.03],
  [-91.21,36.99],[-55.48,20.53],[-56.09,19.57],[-55.05,18.80],[-52.76,17.57],
];
const concertPlan = [
  [14.12,-11.45],[5.79,-40.69],[-1.98,-38.48],[-3.86,-45.07],[-5.67,-46.09],
  [-9.18,-58.21],[2.98,-61.68],[4.83,-60.63],[11.44,-62.51],[13.59,-54.86],
  [36.43,-61.36],[34.24,-69.02],[76.56,-81.07],[96.28,-11.78],[95.35,-10.56],
];
function above(outline,planes,bottom=base) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-rel(c)/n);
  },prism(outline,bottom,rel(80)));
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


const theaterLimit = prism(theaterPlan,base,rel(80));
const concertLimit = prism(concertPlan,base,rel(80));

const westFoyer = above([
  [-93,35.14],[-54,16.9],[-26.16,6.68],[-26.12,24.63],[-68.45,35.47],[-93,40.28],
],[[.233,.319,60.953],[.318,.556,60.053],[.175,.026,66.443]]).intersect(theaterLimit);
const popRoof = above([
  [-68.61,34.80],[-66.54,32.21],[-26.63,24.52],[-26.43,22.26],[-17,23.20],[-8.37,25.39],
  [-8.04,45.88],[-26.60,45.63],[-69.05,45.54],
],[[.175,.026,66.443]]).intersect(theaterLimit);
const centerFoyer = above([
  [-26.57,6.30],[-7.91,-2.99],[3.30,-6.36],[19.63,-6.0],[19.45,-3.40],[6.22,7.36],
  [9.56,14.01],[10.53,18.79],[6.52,23.26],[3.91,25.98],[-10.15,26.80],
  [-17.32,23.46],[-26.65,22.64],
],[[.057,.540,57.477],[.154,.377,58.956],[.065,.226,60.172],[.186,.593,58.277]])
  .intersect(theaterLimit);
const centerShoulder = above([
  [-8.60,3.8],[5.1,5.6],[10.45,11.73],[13.72,20.92],[10.1,25.88],[-8.10,25.96],[-17.63,21.52],
],[[.037,.349,58.658],[.065,.226,60.172]]).intersect(theaterLimit);
const eastFoyer = above([
  [6.19,7.0],[19.15,-3.67],[28.48,-4.52],[34.63,-2.52],[35.93,19.94],[34.0,20.43],
  [35.6,32.98],[27.75,33.52],[27.97,25.88],[12.33,26.00],[12.32,23.84],[14.21,20.63],
  [10.33,18.62],[8.65,12.15],
],[
  [-.051,.400,59.087],[-.081,.258,61.084],[-.122,.097,65.058],
]).intersect(theaterLimit);

const foyerInfill = [
  above(rect(-92.99,33.8,-65.90,45.55),[[.014,0,50.684]]),
  above(rect(-88.15,34.44,-26.35,45.64),[[0,0,51.02]]),
  above(rect(-26.79,22.07,33.96,45.62),[[0,0,58.48]]),
  above(rect(15.90,-4.85,34.01,18.97),[[0,0,55.25]]),
].map(mesh=>mesh.intersect(theaterLimit));

const rearServices = above(rect(-65.88,44.36,-24.86,61.49),[[0,-.003,65.724]])
  .intersect(theaterLimit);
const stageSchool = above(rect(-26.05,32.26,35.47,61.37),[[0,-.003,60.312]])
  .intersect(theaterLimit);
const stageTower = above([
  [-8.85,25.64],[27.88,25.96],[28.09,36.71],[29.00,36.75],[32.34,52.51],
  [23.32,52.39],[22.36,53.42],[20.94,49.94],[21.55,45.92],[13.77,45.91],
  [13.81,47.23],[10.65,49.14],[11.46,51.30],[8.41,51.50],[-8.12,45.90],[-9.53,41.52],
],[[.001,-.001,73.351]]);
const rooftop = [
  prism(rect(-18.86,51.49,-6.35,54.29),rel(59.56),rel(61.58)),
  prism(rect(-18.83,47.61,-6.48,50.22),rel(59.56),rel(61.60)),
  prism(rect(-86.96,38.67,-84.20,41.41),rel(48.50),rel(53.76)),
  prism(rect(22.40,41.02,26.85,44.95),rel(72.19),rel(73.48)),
];

const concertHall = above([
  [25.69,-20.66],[18.09,-47.51],[64.33,-60.78],[73.13,-34.16],
],[[0,0,61.31]]);
const concertNorth = above([
  [-2.58,-46.64],[13.97,-49.30],[24.73,-42.20],[40.07,-23.53],[50.53,-16.11],
  [51.23,-10.97],[14.10,-11.31],[5.56,-40.08],[-2.00,-38.31],
],[[.002,0,50.00]]).intersect(concertLimit);
const concertEast = above([
  [50.31,-10.90],[46.80,-21.50],[26.73,-15.60],[17.04,-47.40],
  [57.35,-64.35],[61.73,-66.55],[79.02,-73.22],[96.77,-11.23],
],[[0,0,53.68]]).intersect(concertLimit);
const concertWest = [
  above([[-8.1,-58.61],[10.58,-62.62],[13.94,-45.12],[-2.44,-40.55]],[[.001,0,55.76]]),
  above([[-9.25,-62.19],[11.43,-62.67],[12.35,-51.81],[-.87,-39.96],[-2.33,-39.83],
    [-5.91,-46.02]],[[0,0,52.32]]),
  above([[11.98,-52.20],[18.24,-47.31],[64.31,-60.62],[62.98,-65.50],[36.32,-64.24],[11.58,-59.16]],
    [[-.005,-.020,53.129]]),
].map(mesh=>mesh.intersect(concertLimit));
const concertSouth = above([[34.21,-69.31],[37.18,-58.13],[58.11,-63.93],[79.01,-72.47],
  [77.30,-81.55]],[[.188,.66,84.269],[-.003,-.009,55.274]]).intersect(concertLimit);
const concertFront = above([[35.40,-70.48],[34.19,-69.08],[35.74,-62.12],[58.62,-66.53],
  [78.99,-72.53],[76.58,-81.22]],[[0,0,55.80]]).intersect(concertLimit);
const concertRoofing = [
  above([[69.82,-23.32],[80.85,-26.38],[84.29,-15.06],[72.95,-11.48]],[[.004,.011,56.736]]),
  above([[25.69,-20.66],[27.15,-15.48],[44.79,-20.10],[43.43,-25.71]],[[.002,.016,54.334]]),
  above([[45.59,-26.32],[71.91,-33.81],[73.59,-28.70],[47.53,-21.21]],[[.003,.011,54.199]]),
  prism(rect(59.10,-48.42,61.63,-46.62),rel(60.9),rel(62.03)),
  prism(rect(26.77,-36.92,29.03,-35.39),rel(60.9),rel(61.78)),
];

function bridge() {
  const shape = [[22.94,-12.07],[28.18,-12.0],[28.51,-3.09],[25.43,-3.85]];
  const shell = prism(shape,base,rel(49.52));
  // The eased soffit keeps a clear opening while growing out of both end walls.
  const soffit = [[0,1.22,57.22],[0,-1.22,38.04]];
  const opening = above(rect(20,-13.21,31,-2.80),soffit,rel(39.8));
  return shell.subtract(opening);
}

function intervalRecess(a,b,z0,z1,{spacing=7,depth=.46,ends=.12}={}) {
  const dx=b[0]-a[0], dy=b[1]-a[1];
  const length=Math.hypot(dx,dy);
  const normal=[dy/length,-dx/length];
  const count=Math.max(1,Math.round(length/spacing));
  return Array.from({length:count},(_,i)=>{
    const t=(i+.5)/count;
    const point=[a[0]+t*dx,a[1]+t*dy];
    return window(point,normal,length/count*(1-2*ends),z0,z1,depth);
  });
}

function theaterRelief() {
  // Glazed bands, recessed into the south foyer. Upper bands follow the rising eaves.
  const frontSegments = [
    [[-91.21,36.99],[-55.48,20.53],50.3],
    [[-49.50,17.78],[-26.28,6.90],52.5],
    [[-26.72,5.94],[-7.93,-2.65],54.49],
    [[-7.93,-2.65],[-.52,-5.14],54.41],[[-.52,-5.14],[7.00,-6.30],54.15],
    [[7.00,-6.30],[14.49,-6.28],54.95],[[14.49,-6.28],[21.84,-5.14],55.55],
    [[28.50,-3.45],[33.87,-2.10],55.87],
  ];
  const cuts=frontSegments.flatMap(([a,b,top])=>{
    const groundBand=intervalRecess(a,b,43.32,46.18,{spacing:3.9,depth:.63,ends:.12});
    const bands=Array.from({length:Math.floor((top-47.4)/1.32)},(_,i)=>{
      const z=46.91+i*1.32;
      return intervalRecess(a,b,z,z+.63,{spacing:10.4,depth:.35,ends:.04});
    }).flat();
    return [...groundBand,...bands];
  });
  const east=[35.41,61.21],south=[35.44,20.56];
  for (const z of [44.1,47.5,50.9,54.3,57.7]) {
    cuts.push(...intervalRecess(south,east,z,z+1.62,{spacing:4.7,depth:.52}));
  }
  for(const z of [44.22,47.72,51.20,54.70,58.15]) {
    cuts.push(...intervalRecess([35.22,61.45],[-64.66,61.44],z,z+1.70,{spacing:7.6,depth:.56,ends:.14}));
  }
  return cuts;
}
function concertRelief() {
  const east=[96.28,-11.78],corner=[76.56,-81.07];
  const cuts=intervalRecess(corner,east,43.28,46.74,{spacing:5.25,depth:.58,ends:.15});
  cuts.push(...intervalRecess(corner,east,49.04,51.31,{spacing:7.1,depth:.40,ends:.20}));
  cuts.push(...intervalRecess([95.03,-10.48],[14.13,-11.37],43.23,46.9,{spacing:6.25,depth:.51,ends:.19}));
  cuts.push(...intervalRecess([34.27,-69.02],corner,43.31,46.19,{spacing:5.5,depth:.65,ends:.12}));
  for(const [a,b] of [
    [[-9.16,-58.21],[2.98,-61.68]],[[4.83,-60.63],[11.44,-62.51]],[[13.59,-54.86],[36.43,-61.36]],
  ]) {
    cuts.push(...intervalRecess(a,b,43.28,46.10,{spacing:3.35,depth:.47}));
  }
  return cuts;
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
const wilmink = union([prism(theaterPlan,base,rel(48.69)),westFoyer,popRoof,centerFoyer,centerShoulder,
  eastFoyer,...foyerInfill,rearServices,stageSchool,stageTower,...rooftop]).subtract(union(theaterRelief()));
const music = union([prism(concertPlan,base,rel(49.50)),concertHall,concertNorth,concertEast,
  ...concertWest,concertSouth,concertFront,...concertRoofing]).subtract(union(concertRelief()));
const complex = weldExportSolid(union([wilmink,music,bridge()]).simplify(.0015));
const unsupported = downFaces(complex,base);
if (unsupported.length) throw new Error(JSON.stringify(unsupported.slice(0,20)));
if (complex.status() !== 'NoError' || complex.decompose().length !== 1 || complex.genus() !== 0) {
  throw new Error(JSON.stringify(complex.decompose().map(part=>[part.volume(),part.boundingBox(),part.genus()])));
}

await writeLandmark({slug, base, nodes:[['building:theater',complex]], catalog:{
  name:'Wilminktheater en Muziekcentrum (Enschede)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-93.5,33.87],[-82.59,29.76],[-70.57,24.21],[-56.01,15.06],
    [-41.96,11.28],[-29.38,4.99],[-17.05,-2.38],[-7.79,-5.53],[1.53,-8.0],
    [11.14,-8.5],[18.74,-8.0],[31.66,-7.2],[37.52,6.22],[38.16,22.42],
    [37.99,44.22],[38.31,59.72],[34.31,63.26],[17.20,63.46],[.13,63.81],
    [-17.04,63.47],[-34.30,63.49],[-51.66,63.12],[-64.73,63.22],
    [5.02,-37.72],[-.53,-47.11],[-10.24,-54.37],[1.94,-64.10],[14.96,-58.86],
    [26.43,-62.12],[32.44,-69.58],[45.33,-74.00],[62.07,-78.59],[76.88,-83.12],
    [84.33,-68.05],[89.32,-49.71],[93.53,-32.62],[98.66,-13.02],[89.89,-8.51]],
  replacesBuildings:['NL.IMBAG.Pand.0153100000273027','NL.IMBAG.Pand.0153100000274940'],
  description:'Het Wilminktheater met gebogen glazen foyer en hoge toneeltoren, en het oudere Muziekcentrum met de hoekige concertzaal, verbonden door de loopbrug uit 2011.',
  realWorld:{theaterAddress:'Wenninkgaarde 40, Enschede',theaterOpening:2008,theaterArchitect:'Ector Hoogstad Architecten',
    musicCentreAddress:'Noorderhagen 27, Enschede',musicCentreOpening:1988,musicCentreArchitect:'IAA Architecten',
    musicCentreBAGConstructionYear:1992,bridgeOpening:2011,groundNapM:groundNap,stageRoofNapM:73.48,
    concertHallRoofNapM:61.31,bridgeRoofNapM:49.52},
  sources:['https://www.ectorhoogstad.com/nl/project/muziekkwartier-enschede',
    'https://www.shsel.nl/wp-content/uploads/2023/07/1988-herfst-15-2.pdf',
    'https://www.wilminktheater.nl/nl/geschiedenis-8y4s',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0153100000273027',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0153100000274940',
    'https://service.pdok.nl/rws/actueel-hoogtebestand-nederland/wcs/v1_0/'],
}});
