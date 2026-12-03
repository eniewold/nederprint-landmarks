// Voormalige Sint-Martinuskerk aan de Vliestraat, Oosterend op Texel.
import { box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-martinuskerk-oosterend';
const origin = [120441, 566558];
const angle = 17.48 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 1.93;
const base = -1.04;
const z = nap => nap - groundNap;
const hallPlan = [[-6.19,-4.41],[10.32,-4.41],[10.33,5.38],[-6.19,5.38]];
const hallPlanes = [[-.002,.989,12.879],[.005,-.997,13.817]];
function roof(plan,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length],-z(c)/length);
  },prism(plan,base,z(20)));
}
const hall = roof(hallPlan,hallPlanes);
const choir = roof([
  [-10.25,-.58],[-9.17,-1.62],[-6.04,-3.09],[-5.91,3.04],[-8.83,2.71],[-10.25,1.45],
], [[.116,1.619,12.345],[.198,-1.656,14.524],[1.614,-.143,24.900]]);
const sideRooms = [
  roof([[-10.69,-6.22],[-5.76,-6.22],[-5.76,-1.62],[-10.70,-1.62]],[[-.022,.001,5.923]]),
  roof(rect(-7.05,2.62,-6.04,5.38),[[.047,-.018,5.398]]),
];

const gablePlanes = hallPlanes.map(([a,b,c]) => [a,b,c+.17]);
const frontGable = roof(rect(10.03,-4.43,10.48,5.40),gablePlanes);
const backGable = roof(rect(-6.34,-4.39,-5.95,5.36),gablePlanes);
function square(x,y,hx,hy,height) {
  return ring3(rect(x-hx,y-hy,x+hx,y+hy),z(height));
}
function pier(x,y,height,halfX=.47,halfY=.49) {
  return hull([
    ...square(x,y,halfX,halfY,groundNap+base),...square(x,y,halfX,halfY,4.24),
    ...square(x,y,halfX*.70,halfY*.67,height-.63),
    ...square(x,y,halfX*.55,halfY*.56,height),
  ]);
}
const supports = [pier(10.37,-4.28,8.75,.55,.49),pier(10.38,5.22,8.80,.55,.49)];
for (const x of [-5.64,-2.36,1.42,5.34,8.84]) {
  supports.push(pier(x,-4.40,6.65),pier(x,5.36,6.75));
}
for (const [x,y] of [[-9.08,-1.61],[-10.14,-.59],[-10.14,1.48],[-8.90,2.66]]) {
  supports.push(pier(x,y,7.15,.42,.42));
}
const finials = [
  hull([...square(10.00,.51,.45,.46,12.40),[10.40,.51,z(14.03)]]),
  hull([...square(10.13,-3.99,.30,.29,8.06),[10.35,-4.28,z(9.43)]]),
  hull([...square(10.13,4.99,.30,.29,8.14),[10.35,5.22,z(9.49)]]),
];
const porch = hull([
  ...square(10.38,.54,.42,1.56,groundNap+base),...square(10.38,.54,.42,1.56,5.60),
  [9.97,.54,z(7.21)],[10.67,.54,z(7.21)],
]);

// De dakruiter bestaat uit een voet, geprofileerde lantaarn en achtkante spits.
const rx = -4.09, ry = .49;
function oct(size,height) {
  return ring3(circle([rx,ry],size,8,Math.PI/8),z(height));
}
const turret = hull([
  ...oct(1.02,12.19),...oct(.91,13.22),...oct(.76,14.51),...oct(.77,14.72),
]);
const turretCap = hull([
  ...oct(.72,14.43),...oct(.91,14.63),...oct(.91,14.87),
  ...oct(.54,15.46),...oct(.24,16.58),[-4.08,.48,z(17.42)],
]);

const dormers = [];
for (const [x,y,side,height] of [[-1.65,4.05,1,11.63],[6.26,4.06,1,11.80],[6.07,-3.34,-1,11.64]]) {
  const section = (v,width,head) => [
    [x-width,v,z(height-2.22)],[x+width,v,z(height-2.22)],
    [x-width,v,z(height-.71)],[x+width,v,z(height-.71)],[x,v,z(head)],
  ];
  dormers.push(hull([...section(y,.58,height),...section(y-1.40*side,.50,height-.09)]));
}

function facade(x,y,nx,ny) {
  return (u,d) => [x - ny*u + nx*d, y + nx*u + ny*d];
}
function arched(at,width,sill,spring,rise,depth) {
  const r = width/2;
  const outline = [[-r,sill],[r,sill],...Array.from({length:7},(_,i) => [
    r*Math.cos(i*Math.PI/6),spring+rise*Math.sin(i*Math.PI/6),
  ])];
  const section = (d,drop) => outline.map(([u,h],i) =>
    [...at(u,d),z(h-(i>=2 ? drop : 0))],
  );
  return hull([...section(.37,-.40),...section(-depth,depth+.13)]);
}
function rose(at,width,height,depth) {
  return hull([.28,-depth].flatMap(d => Array.from({length:16},(_,i) => {
    const theta=i*Math.PI/8, r=width/2;
    return [...at(r*Math.cos(theta),d),z(height+r*Math.sin(theta)-(d<0 ? depth+.43 : 0))];
  })));
}
const front = facade(10.48,.54,1,0);
const recesses = [
  rose(front,2.18,10.57,.45),
  arched(facade(10.80,.54,1,0),1.98,2.17,5.05,1.03,.59),
  arched(facade(10.48,-2.67,1,0),1.00,4.16,6.81,.49,.39),
  arched(facade(10.48,3.71,1,0),1.00,4.15,6.80,.49,.39),
  arched(facade(-10.25,.46,-1,0),1.14,4.56,6.81,.50,.34),
  arched(facade(-9.57,-1.22,-.694,-.720),1.13,4.50,6.75,.53,.35),
  arched(facade(-9.62,2.02,-.663,.749),1.15,4.51,6.75,.55,.35),
];
for (const [y,side] of [[-4.41,-1],[5.38,1]]) {
  for (const x of [7.23,3.38,-.50,-4.03]) {
    recesses.push(arched(facade(x,y,0,side),2.02,4.21,6.43,.82,.39));
  }
}
for (const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]) {
  recesses.push(arched(facade(rx+nx*.65,ry+ny*.65,nx,ny),.48,13.91,14.25,.15,.23));
}

const body = union([
  hall,choir,...sideRooms,frontGable,backGable,...supports,...finials,porch,turret,turretCap,...dormers,
]).subtract(union(recesses));
const parts = body.decompose();
if (body.status() !== 'NoError' || body.genus() !== 0 || parts.length !== 1) {
  throw new Error(JSON.stringify({
    genus: body.genus(), parts: parts.map(part => [part.volume(),part.boundingBox()]),
  }));
}
const steepFaces = downFaces(body,base);
if (steepFaces.length) throw new Error(JSON.stringify(steepFaces));

await writeLandmark({
  slug, base, nodes: [['building:kerk',body]],
  catalog: {
    name: 'Sint-Martinuskerk (Oosterend)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[12.4,-5.2],[12.5,-2.5],[12.4,.4],[12.4,3.0],[12.4,5.8],[10,7.4],[7,7.2],
      [4,7.1],[1,7.3],[-2,7.3],[-5,7.5],[-8.1,5.6],[-11.6,2.9],[-12.2,.3],[-12.1,-3.0],
      [-9.7,-8.0],[-6.3,-7.7],[-2.8,-6.4],[1.2,-6.1],[5.2,-6.3],[8.8,-6.3]],
    replacesBuildings: ['NL.IMBAG.Pand.0448100000005306'],
    description: 'Neogotische voormalige zaalkerk van C.L.M. Robbers, met roosvenster, slanke dakruiter en driezijdig koor.',
    realWorld: {
      construction:'1905, C.L.M. Robbers', groundNapM:groundNap, ridgeNapM:13.33,
      turretTipNapM:17.42, bagFootprintM2:201.59,
    },
    sources: [
      'https://www.texel.nl/wp-content/uploads/2023/12/Kerkpaspoorten-Gemeente-Texel.pdf#page=25',
      'https://reliwiki.nl/index.php/Oosterend_(T),_Vliestraat_9_-_Martinus',
      'https://www.nhnieuws.nl/nieuws/351823/ineke-45-heeft-katholieke-kerk-op-texel-omgebouwd-tot-haar-kantoor',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0448100000005306',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
