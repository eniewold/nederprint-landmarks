// Sint-Antonius van Paduakerk in Oosterhout. Positieve X loopt van het
// straatfront naar het koor. De dakvlakken zijn gemeten in lokale meters en NAP.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-antonius-van-paduakerk-oosterhout';
const origin = [119136,405935];
const angle = 49.80 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 5.85;
const base = -0.55;
const z = (nap) => nap-groundNap;

function roofed(outline, planes) {
  let solid = prism(outline,base,z(46));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

const rectRoof = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);
const nave = roofed([
  [-23.88,-7.12],[-22.13,-9.62],[-7.61,-9.62],[-4.25,-9.62],
  [2.83,-7.92],[6.65,-5.27],[6.56,6.58],[-4.56,6.81],[-21.45,6.82],
  [-21.39,0.70],[-23.66,0.70],
],[[-0.002,-0.976,24.925],[0.001,0.977,27.767]]);
const northTransept = roofed([
  [-1.57,5.30],[-1.87,14.63],[0.10,14.65],[0.10,14.43],
  [13.12,14.44],[13.12,14.66],[15.09,14.67],[15.08,14.21],
  [17.06,14.21],[17.06,9.54],[17.70,7.44],[15.98,4.86],
  [13.22,5.75],[7.60,-1.62],[4.32,-1.76],
],[[0.973,0.006,19.894],[-0.956,-0.003,32.576]]);
const southTransept = roofed([
  [-2.04,-9.34],[-1.53,-17.45],[15.14,-17.48],
  [15.12,-15.48],[17.70,-15.46],[17.69,-10.17],[19.59,-10.21],
  [19.42,-7.73],[14.22,-6.66],[13.41,-8.89],[7.70,-1.40],[4.36,-1.40],
],[[0.970,-0.001,19.921],[-0.958,-0.003,32.621]]);
const northLobby = roofed([
  [-4.78,8.09],[-4.76,11.32],[-3.40,12.78],[-1.86,12.82],
  [-1.86,13.04],[-1.49,13.19],[-1.36,6.49],
],[[-0.003,-0.004,10.081]]);
const southLobby = roofed([
  [-7.62,-9.30],[-7.53,-14.63],[-5.97,-16.19],[-1.81,-16.15],
  [-1.81,-17.45],[-1.33,-17.45],[-1.27,-8.65],[-5.55,-9.20],
],[[-0.006,0.005,10.084]]);

// Koor met afgeschuinde sluiting, steunberen en twee lage aanbouwen.
const apseOutline = [[5.22,-5.25],[10.78,-7.93],[14.45,-9.46],[14.74,-7.05],[19.38,-7.10],
  [22.08,-7.03],[23.16,-6.74],[24.77,-5.78],[25.61,-5.00],
  [26.51,-3.40],[26.86,-2.34],[26.83,-0.49],[26.53,0.58],
  [25.63,2.17],[24.84,2.97],[23.24,4.06],[20.82,4.60],
  [16.12,5.18],[13.26,6.00],[9.81,3.30],[5.28,3.30]];
const choir = roofed(apseOutline,[
  [-0.003,1.409,28.303],[-0.003,-1.425,24.257],
  [-0.718,1.325,43.793],[-1.105,0.754,50.169],
  [-1.338,-0.034,54.113],[-1.095,-0.883,47.900],
]);
const northSacristy = roofed([
  [17.04,6.48],[23.32,6.47],[23.32,6.80],[23.98,6.80],
  [23.98,14.42],[17.06,14.43],[17.06,14.14],[16.92,12.98],
],[
  [-0.009,-1.125,29.062],[0.008,1.085,5.212],
  [1.252,0,-8.613],[-1.227,-0.004,42.023],
]);
const northKnee = rectRoof(16.16,4.40,20.36,6.98,
  [[1.621,0.003,-8.613],[-1.828,0.045,54.408]]);
const northLink = roofed([
  [18.12,5.43],[18.75,4.73],[22.66,4.03],[23.26,3.87],
  [23.36,4.41],[23.32,6.83],[18.16,6.83],
],[[-0.014,-0.016,11.509]]);

const apseButtresses = [
  [22.70,-7.01,0.25,-0.97],[25.00,-5.83,0.69,-0.72],
  [26.71,-3.06,0.96,-0.26],[26.69,0.13,0.96,0.27],[25.06,2.74,0.72,0.69],
];
const sideButtresses = [-20.67,-14.52,-7.88].flatMap(x=>[
  [x,6.79,0,1],[x,-9.60,0,-1],
]);

function buttress([x,y,nx,ny],footHeight,capHeight) {
  const ring = (w,front) => [[-w/2,-0.33],[w/2,-0.33],[w/2,front],[-w/2,front]]
    .map(([s,d])=>[x+nx*d-ny*s,y+ny*d+nx*s]);
  return union([
    prism(ring(0.94,0.59),base,z(footHeight)),
    hull([...ring3(ring(0.94,0.59),z(footHeight-0.1)),
      ...ring3(ring(0.76,0.16),z(capHeight))]),
  ]);
}
const supports = [...apseButtresses.map(b=>buttress(b,15.2,18.05)),
  ...sideButtresses.map(b=>buttress(b,14.7,17.92))];

// Onder de toren staan het portaal, een hoge binnengevel en de ronde kapel.
const porch = roofed([[-27.09,-3.95],[-27.09,0.86],[-23.50,0.86],[-23.46,-4.05]],
  [[-0.016,-1.072,19.131],[-0.005,0.912,22.172]]);
const westFront = rectRoof(-23.90,-6.25,-21.58,2.25,
  [[0,0.988,28.12],[0,-0.988,25.25]]);
const roundChapel = roofed([
  [-27.06,-3.61],[-24.03,-3.64],[-23.46,-5.37],[-27.21,-5.37],[-27.31,-6.50],
  [-26.97,-7.58],[-26.24,-8.45],[-25.24,-8.97],[-24.11,-9.08],
  [-23.03,-8.75],[-22.13,-8.74],[-22.13,-7.52],[-21.44,-7.52],[-21.44,-4.51],
],[
  [0.902,-0.609,32.197],[0.906,0.686,40.337],[-0.402,0.967,9.911],
]);
const towerPlan = rect(-27.31,0.65,-20.89,7.27);
const tower = prism(towerPlan,base,z(30.33));
// De westtoren uit 1959 heeft een kruisend zadeldak met vier klokgevels.
const towerCrossRoof = [
  roofed(towerPlan,[[0.009,-1.677,42.148],[0.005,1.679,28.491]]),
  roofed(towerPlan,[[-1.706,-0.011,-6.061],[1.736,-0.012,77.24]]),
];

const [rx,ry] = [6.63,-1.46];
const oct = (r) => circle([rx,ry],r,8,Math.PI/8);
const flaredTurret = hull([...ring3(oct(7.10),z(19.40)),
  ...ring3(oct(4.29),z(25.28)),...ring3(oct(1.34),z(31.82))]);
const turretDrum = prism(oct(1.11),z(31.33),z(35.08));
const turretCap = hull([...ring3(oct(1.11),z(34.85)),...ring3(oct(1.25),z(35.21)),
  ...ring3(oct(1.19),z(35.58))]);
const spire = hull([...ring3(oct(1.19),z(35.52)),...ring3(oct(0.71),z(37.12)),
  [rx,ry,z(43.08)]]);

function niche([x,y],[nx,ny],width,sill,spring,apex,depth) {
  const w = width/2;
  const shape = apex === spring ? [[-w,sill],[w,sill],[w,apex],[-w,apex]]
    : [[-w,sill],[w,sill],[w,spring],[0.68*w,0.54*(spring+apex)],[0,apex],
      [-0.68*w,0.54*(spring+apex)],[-w,spring]];
  const ring = (d,drop) => shape.map(([s,h],i)=>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2 ? drop : 0))]);
  return hull([...ring(0.32,0),...ring(-depth,1.58*(depth+0.32))]);
}

function oculus([x,y],[nx,ny],nap,r,depth) {
  const ring = (d,radius,drop) => Array.from({length:12},(_,i)=>{
    const a=2*Math.PI*i/12;
    const s=radius*Math.cos(a);
    return [x+nx*d-ny*s,y+ny*d+nx*s,z(nap+radius*Math.sin(a)-drop)];
  });
  return hull([...ring(0.17,r,0),...ring(-depth,r*0.84,1.60*(depth+0.17))]);
}

const towerFaces = [[[-27.31,4.04],[-1,0]],[[-20.89,4.04],[1,0]],
  [[-24.20,7.27],[0,1]],[[-24.20,0.65],[0,-1]]];
const towerWindows = towerFaces.flatMap(([p,[nx,ny]])=>[
  oculus(p,[nx,ny],31.36,1.03,0.33),
  ...[-0.89,0.89].map(d=>niche([p[0]-ny*d,p[1]+nx*d],[nx,ny],1.22,24.40,27.89,29.03,0.55)),
  niche(p,[nx,ny],0.94,13.61,18.72,19.67,0.37),
  ...(nx === 1 ? [] : [-0.58,0.58].map(d=>
    niche([p[0]-ny*d,p[1]+nx*d],[nx,ny],0.92,20.54,22.64,23.33,0.37))),
]);

const frontWindows = [
  niche([-27.09,-1.49],[-1,0],2.42,5.85,9.88,11.20,0.64),
  ...[-2.65,-1.47,-0.29].map((y,i)=>
    niche([-27.09,y],[-1,0],0.95,12.44,15.91,17.07+(i===1?0.88:0),0.48)),
  niche([-26.97,-7.60],[-0.894,-0.448],0.96,7.22,9.43,10.10,0.32),
  niche([-25.64,-8.68],[-0.40,-0.916],0.96,7.22,9.43,10.10,0.35),
  niche([-24.15,-9.01],[0,-1],0.96,7.22,9.43,10.10,0.36),
];

const naveWindows = [-17.62,-10.90,-5.01].flatMap(x=>
  [-1.11,0,1.11].flatMap((d,i)=>[
    niche([x+d,6.81],[0,1],0.95,9.76,14.21,15.27+(i===1?0.85:0),0.46),
    niche([x+d,-9.62],[0,-1],0.95,9.77,14.23,15.28+(i===1?0.83:0),0.46),
  ]));
const transeptWindows = [[14.43,1],[-17.46,-1]].flatMap(([y,s])=>[
  ...[-1.46,0,1.46].map((d,i)=>niche([6.56+d,y],[0,s],1.16,11.68,19.40,
    20.60+(i===1?1.82:0),0.49)),
  niche([6.54,y],[0,s],1.04,23.03,23.87,24.66,0.35),
]);
const choirWindows = [
  [[23.93,-6.27],[0.50,-0.866]],[[25.99,-4.26],[0.872,-0.490]],
  [[26.84,-1.42],[1,0]],[[26.08,1.39],[0.874,0.486]],[[24.06,3.45],[0.50,0.866]],
].map(([p,n])=>niche(p,n,1.20,9.12,15.07,16.58,0.46));
const annexWindows = [
  niche([20.34,14.42],[0,1],1.42,8.67,10.58,11.47,0.32),
  niche([-6.30,-15.78],[-0.72,-0.694],1.16,6.34,8.47,9.20,0.31),
  niche([-4.72,10.15],[-1,0],1.31,6.29,8.59,9.33,0.33),
];
const turretOpenings = Array.from({length:8},(_,i)=>{
  const a=i*Math.PI/4;
  const [nx,ny]=[Math.cos(a),Math.sin(a)];
  const r=1.11*Math.cos(Math.PI/8);
  return niche([rx+r*nx,ry+r*ny],[nx,ny],0.51,32.48,33.85,34.27,0.26);
});

const body = union([nave,northTransept,southTransept,northLobby,southLobby,choir,northSacristy,
  northKnee,northLink,...supports,porch,westFront,roundChapel,tower,...towerCrossRoof,
  flaredTurret,turretDrum,turretCap,spire]);
const model = body.subtract(union([
  ...towerWindows,...frontWindows,...naveWindows,...transeptWindows,...choirWindows,
  ...annexWindows,...turretOpenings,
]));
const parts = model.decompose();
if (model.status() !== 'NoError' || parts.length !== 1 || model.genus() !== 0) {
  throw new Error('Verwacht één gesloten bouwvolume: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk',model]],
  catalog: {
    name: 'Sint-Antonius van Paduakerk (Oosterhout)',
    origin,xAxis,groundOffsetMetres:-0.08,
    groundSamplePoints: [[-32,-4],[-28,-12],[-16,-12],[-4,16],[8,20],[20,20],
      [28,8],[32,-4],[20,-12]],
    replacesBuildings: ['NL.IMBAG.Pand.0826100000003557'],
    description: 'Kruiskerk van Pierre Cuypers met een vierzijdige westtoren, polygonale koorsluiting en slanke vieringsruiter. Sinds 2025 huisvest de kerk MOYA.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:26.34,towerRidgeNapM:35.20,
      crossingSpireTipNapM:43.08,bagFootprintM2:1247.89},
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0826100000003557',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0',
      'https://www.oosterhout.nl/fileadmin/user_upload/Kerkenvisie_Oosterhout_2024_definitief.pdf#page=14',
      'https://lokaleregelgeving.overheid.nl/CVDR744872',
      'https://www.moya.museum/contact/',
      'https://www.bhic.nl/ontdekken/verhalen/rk-kerken-in-oosterhout',
      'https://commons.wikimedia.org/wiki/Category:Sint-Antoniuskerk_(Oosterhout)',
    ],
  },
});
