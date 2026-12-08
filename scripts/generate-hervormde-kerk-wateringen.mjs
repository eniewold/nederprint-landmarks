import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'hervormde-kerk-wateringen';
const origin = [78639, 449006];
const angle = 9.06 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = .78;
const base = -.72;
const z = nap => nap - groundNap;
const box = (x0, x1, y0, y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];

function roof(outline, planes) {
  return planes.reduce((mesh, [a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length], -z(height)/length);
  }, prism(outline, base, z(27)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

const northSlope = [.009,-1.125,17.037];
const southSlope = [-.005,1.176,17.82];

// De driebeukige kerk eindigt in een driezijdige oostgevel.
const main = roof([[-12.475,-4.40],[-12.48,-4.02],[-8.37,-4.02],[-8.37,-5.24],
  [11.77,-5.64],[12.205,-5.626],[15.673,-2.927],[15.555,2.911],
  [12.10,5.50],[-6.57,5.57],[-6.57,4.23],[-12.673,4.23]], [
  northSlope,southSlope,[-1.386,-.003,32.354],[-.845,.868,26.601],[-.805,-1.005,25.966],
]);
const southAisle = roof([[-12.31,-9.69],[-6.58,-9.622],[-1.32,-9.558],[3.10,-9.527],
  [7.417,-9.417],[11.274,-9.432],[11.179,-5.652],[11.08,-4.657],[-12.46,-4.657]], [
  [.001,.891,15.965],[1.631,.14,28.521],southSlope,
]);
const northAisle = roof([[-6.334,3.951],[-6.274,8.951],[-4.184,9.074],
  [2.67,9.002],[11.523,8.892],[11.68,6.212],[12.974,5.033],[13.74,3.29]], [northSlope]);
const westPorch = roof([[-12.654,3.94],[-12.648,9.665],[-12.915,10.031],[-13.716,9.269],
  [-12.780,8.180],[-12.657,8.148],[-12.654,11.466],[-6.016,11.473],
  [-6.016,9.05],[-6.061,4.173]], [[1.509,.057,26.83],[.014,-.78,14.446]]);
const lowNorthPorch = roof(box(-6.202,-4.173,8.833,11.478), [[.004,-.027,3.414]]);
const southChapel = roof([[-10.607,-9.22],[-10.611,-10.995],[-9.417,-12.188],[-7.970,-12.157],
  [-6.998,-11.018],[-6.996,-10.420],[-6.467,-10.449],[-6.519,-9.26]], [
  [.89,0,16.12],[-.91,0,.276],[.707,.686,21.04],[-.664,.710,8.750],[.011,1.181,21.49],[0,0,8.13],
]);

const northSacristyLink = roof([[11.441,3.071],[14.23,2.94],[14.23,8.817],[11.519,8.894]], [[.011,.185,3.104],[0,0,4.63]]);
// De consistorie en de lagere verbindingsbouw blijven herkenbaar aan de oostzijde.
const sacristyBase = roof(box(13.612,17.303,2.863,5.490),[[0,.184,2.82]]);
const sacristy = roof([[13.68,5.02],[17.302,5.02],[17.301,11.027],[13.616,11.055]],[
  [-1.347,.014,27.151],[1.269,-.007,-12.621],[-.028,1.452,-2.749],[-.009,-1.349,18.93],
]);

function buttress(x0,x1,y0,y1,topNap) {
  const centre = (x0+x1)/2;
  const outer = y0 < 0 ? y0 : y1;
  const inner = y0 < 0 ? y1 : y0;
  return loft([
    [base+groundNap,box(x0,x1,y0,y1)],
    [topNap-1.11,box(x0+.024,x1-.024,y0+.018,y1-.018)],
    [topNap,box(centre-.255,centre+.255,Math.min(inner,outer*.15+inner*.85),Math.max(inner,outer*.15+inner*.85))],
  ]);
}
const buttresses = [
  [-12.31,-11.606,-10.602,-9.55,6.59],[-2.441,-1.345,-10.382,-9.32,6.93],
  [2.103,3.110,-10.395,-9.39,7.13],[6.359,7.441,-10.312,-9.3,7.13],
  [10.637,11.289,-10.236,-9.23,7.23],[-1.689,-.859,8.748,9.825,6.70],
  [2.278,3.070,8.751,9.822,6.73],[6.464,7.211,8.749,9.792,6.75],
  [10.699,11.575,8.651,9.768,6.92],
].map(params => buttress(...params));

// De terrastoren heeft een vierkante romp met een smalle, achtzijdige spits.
const shaft = loft([
  [base+groundNap,box(-12.476,-5.154,-3.602,3.326)],
  [3.25,box(-12.463,-5.185,-3.565,3.298)],
  [8.14,box(-12.452,-5.215,-3.53,3.279)],
  [8.56,box(-12.418,-5.240,-3.510,3.253)],
  [15.32,box(-12.411,-5.270,-3.481,3.231)],
  [15.57,box(-12.499,-5.181,-3.570,3.318)],
  [15.72,box(-12.447,-5.225,-3.542,3.276)],
  [20.68,box(-12.434,-5.231,-3.51,3.249)],
  [21.21,box(-12.648,-4.997,-3.705,3.460)],
  [21.59,box(-12.637,-5.006,-3.695,3.449)],
  [22.024,box(-12.590,-5.047,-3.655,3.412)],
]);
const tx = -8.97, ty = -.185;
const oct = radius => Array.from({length:8}, (_,i) => {
  const a = i * Math.PI / 4;
  return [tx + radius*Math.cos(a), ty + radius*Math.sin(a)];
});
const tipNap = 41.778;
const spire = loft([
  [21.71,oct(2.575)],[22.38,oct(2.491)],[24.62,oct(2.005)],
  [30.07,oct(1.331)],[36.79,oct(.553)],[40.73,oct(.132)],
  [tipNap,[[-8.916,-.350]]],
]);

function niche([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const w = width/2;
  const profile = [[-w,sill],[w,sill],[w,spring],[.72*w,spring+.58*rise],[.36*w,spring+.89*rise],
    [0,spring+rise],[-.36*w,spring+.89*rise],[-.72*w,spring+.58*rise],[-w,spring]];
  const surface = (off,raise) => profile.map(([along,h]) =>
    [x+off*nx-along*ny,y+off*ny+along*nx,z(h+(h>=spring?raise:0))]);
  return hull([...surface(-depth,0),...surface(.43,depth+.53)]);
}
const cuts = [
  niche([-12.471,-.14],[-1,0],1.70,.96,2.91,.56,.47),
  niche([-12.423,-.15],[-1,0],1.36,5.78,8.34,.66,.28),
  niche([-12.418,-.15],[-1,0],1.39,11.02,13.50,.69,.31),
  niche([-12.435,-.13],[-1,0],1.98,16.20,18.66,.91,.53),
  niche([-5.235,-.137],[1,0],1.97,16.21,18.64,.92,.52),
  niche([-8.796,-3.544],[0,-1],1.95,16.20,18.67,.88,.53),
  niche([-8.794,3.245],[0,1],1.95,16.21,18.65,.90,.48),
  niche([-8.835,-3.575],[0,-1],1.26,10.07,12.76,.70,.30),
  niche([-8.818,3.262],[0,1],1.28,10.08,12.78,.65,.26),
  niche([15.616,-.03],[1,.021],2.42,5.51,10.27,1.21,.48),
  niche([-8.756,-12.167],[0,-1],.91,3.37,5.21,.25,.26),
  niche([-12.652,10.596],[-1,0],1.16,1.04,3.31,.10,.29),
  niche([17.305,8.21],[1,0],2.37,1.97,3.76,.14,.32),
];
for (const [x,y] of [[-4.32,-9.609],[.42,-9.545],[4.62,-9.487],[8.95,-9.422]]) {
  cuts.push(niche([x,y],[.014,-1],1.79,3.01,5.84,1.02,.47));
}
for (const [x,y] of [[-2.94,9.039],[.58,9.013],[4.71,8.988],[8.99,8.964]]) {
  cuts.push(niche([x,y],[.002,1],1.81,3.03,5.84,1.04,.47));
}

const building = union([main,southAisle,northAisle,westPorch,lowNorthPorch,southChapel,northSacristyLink,
  sacristyBase,sacristy,shaft,spire,...buttresses]).subtract(union(cuts)).simplify(.00023);
const unsupported = downFaces(building,base);
if (building.status()!=='NoError' || building.genus()!==0 || building.decompose().length!==1 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',building]],catalog:{
  name:'Hervormde Kerk (Wateringen)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-14.64,-11.37],[-13.19,-13.75],[-10.93,-13.95],[-8.60,-13.74],
    [-6.33,-12.26],[-3.14,-11.49],[-.31,-11.89],[3.25,-11.87],[6.41,-11.54],
    [8.51,-11.18],[11.12,-11.38],[12.78,-10.03],[13.11,-7.10],[14.64,-5.72],
    [16.87,-4.55],[17.45,-2.34],[17.54,.20],[18.64,2.14],[18.90,4.48],[18.86,7.20],
    [18.79,10.70],[16.83,12.49],[14.03,12.57],[11.51,11.42],[8.96,10.68],[6.11,11.05],
    [3.43,11.18],[.46,10.57],[-2.38,11.12],[-5.58,12.76],[-8.13,13.10],[-11.26,12.75],
    [-14.04,11.91],[-14.93,9.92],[-14.28,7.31],[-14.04,4.20],[-14.21,1.53],[-14.03,-1.77],
    [-13.94,-4.34],[-14.11,-7.25]],
  replacesBuildings:['NL.IMBAG.Pand.1783100000000148'],
  description:'Wateringse dorpskerk aan het Plein met een driebeukig schip, een afgeschuinde oostgevel, doopkapel en een middeleeuwse terrastoren onder een hoge leien spits.',
  realWorld:{address:'Plein 9, Wateringen',rijksmonumenten:[38410,38411],groundNapM:groundNap,
    bagFootprintM2:555.1,highestAHN5NapM:41.778,highestAHN4NapM:39.847,spireApexNapM:tipNap},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/38410',
    'https://monumentenregister.cultureelerfgoed.nl/monumenten/38411',
    'https://www.monumentaalwestland.nl/monumenten/hervormde-kerk/',
    'https://www.openmonumentendag.nl/monument/nh-kerk-wateringen/',
    'https://hervormdegemeentewateringen.nl/onze-gemeente/',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Wateringen',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1783100000000148',
    'https://www.ahn.nl/ahn-viewer'],
}});
