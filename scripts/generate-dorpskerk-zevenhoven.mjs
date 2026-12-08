import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'dorpskerk-zevenhoven';
const origin = [113697, 466036];
const angle = 6.79 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = -.43;
const base = -.72;
const z = nap => nap - groundNap;
const box = (x0, x1, y0, y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];

function roof(outline, planes) {
  return planes.reduce((mesh, [a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length], -z(height)/length);
  }, prism(outline, base, z(21)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

// De twee langskappen van het schip hebben een gemeenschappelijke kil en een oostelijk wolfeind.
const eastHip = [-1.119,-.001,17.552];
const southNave = roof([[-10.014,-10.996],[-9.377,-10.976],[-9.377,-10.404],
  [6.101,-10.410],[6.102,-4.601],[-10.021,-4.601]], [
  [-.025,1.457,22.108],[-.034,-.706,7.893],eastHip,
]);
const northNave = roof([[-10.072,-4.685],[6.102,-4.685],[5.914,1.232],[-5.354,1.232],
  [-5.356,2.179],[-6.102,2.177],[-6.089,1.226],[-9.450,1.207],
  [-9.454,1.696],[-10.09,1.688]], [
  [-.024,.760,14.772],[-.026,-1.454,8.419],eastHip,
]);
const southEntry = roof([[-11.512,-8.086],[-9.872,-8.078],[-9.879,-6.32],[-11.506,-6.32]], [
  [.315,-.173,5.63],[0,0,4.41],
]);
const northEntry = roof([[-11.544,-2.733],[-9.929,-2.729],[-9.937,-1.199],[-11.541,-1.21]], [
  [.584,-.012,10.51],[0,0,4.59],
]);

// De oostelijke uitbouw heeft een hoger plat dak. De noordvleugel eindigt in de recente L-vorm.
const eastWing = roof([[5.865,-10.414],[12.187,-10.408],[12.183,1.242],[6.003,1.886]], [
  [-.009,.003,6.859],
]);
const northWing = roof([[-6.117,3.045],[5.807,3.054],[5.907,1.763],[12.172,1.786],
  [12.172,7.303],[12.212,12.604],[5.146,12.742],[5.100,7.286],[-6.120,7.254]], [
  [-.001,-.002,3.872],
]);

// De westtoren bestaat uit de gemetselde schacht, de omgang en een lantaarn met naaldspits.
const tower = loft([
  [base+groundNap,box(-12.968,-8.818,-6.746,-2.542)],
  [4.57,box(-12.952,-8.821,-6.718,-2.568)],
  [6.36,box(-12.870,-8.870,-6.647,-2.649)],
  [14.93,box(-12.771,-8.914,-6.580,-2.681)],
  [15.36,box(-12.944,-8.755,-6.744,-2.526)],
  [15.55,box(-12.913,-8.777,-6.715,-2.559)],
]);
const tx = -10.737, ty = -4.659;
const square = (rx,ry) => box(tx-rx,tx+rx,ty-ry,ty+ry);
const oct = radius => Array.from({length:8}, (_,i) => {
  const a = Math.PI/8+i*Math.PI/4;
  return [tx + radius*Math.cos(a), ty + radius*Math.sin(a)];
});
const lantern = loft([
  [15.38,square(1.448,1.420)],
  [15.86,square(1.523,1.510)],
  [16.59,square(1.385,1.396)],
  [18.12,square(1.349,1.380)],
  [18.56,square(1.570,1.562)],
  [18.72,square(1.503,1.496)],
  [19.25,oct(1.413)],
]);
const tipNap = 28.148;
const spire = loft([
  [19.03,oct(1.491)],
  [19.83,oct(1.305)],
  [20.90,oct(1.016)],
  [24.14,oct(.642)],
  [27.64,oct(.151)],
  [tipNap,[[tx,ty]]],
]);

function niche([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const w = width/2;
  const profile = [[-w,sill],[w,sill],[w,spring],[.79*w,spring+.58*rise],[.45*w,spring+.88*rise],
    [0,spring+rise],[-.45*w,spring+.88*rise],[-.79*w,spring+.58*rise],[-w,spring]];
  const surface = (off,raise) => profile.map(([along,h]) =>
    [x+off*nx-along*ny,y+off*ny+along*nx,z(h+(h>=spring?raise:0))]);
  return hull([...surface(-depth,0),...surface(.37,depth+.46)]);
}
const cuts = [
  niche([-12.936,-4.618],[-1,0],1.53,.03,2.36,.41,.42),
  niche([-12.817,-4.598],[-1,0],.52,10.04,11.50,.19,.24),
  niche([-10.89,-6.62],[0,-1],.53,10.04,11.50,.19,.24),
  niche([-10.92,-2.65],[0,1],.54,10.04,11.50,.19,.24),
  niche([-10.014,-9.207],[-1,0],1.17,2.91,4.56,.64,.34),
  niche([-10.071,-.142],[-1,0],1.18,2.90,4.59,.66,.33),
];
for (const [nx,ny] of [[-1,0],[1,0],[0,-1],[0,1]]) {
  for (const along of [-.54,.54]) {
    const x = tx+1.371*nx-along*ny;
    const y = ty+1.383*ny+along*nx;
    cuts.push(niche([x,y],[nx,ny],.78,16.43,17.67,.43,.32));
  }
}
for (const x of [-7.19,-3.45,.31,4.08]) {
  cuts.push(niche([x,-10.408],[0,-1],1.41,1.89,4.93,.79,.38));
  cuts.push(niche([x,1.227],[0,1],1.39,1.90,4.91,.79,.36));
}
// De voorste wijzerplaat en de platen rondom blijven zichtbaar als ondiep reliëf.
function clock([x,y],[nx,ny]) {
  const rim = (off, lift) => Array.from({length:12}, (_,i) => {
    const a = i * Math.PI / 6;
    const along = .535 * Math.cos(a);
    return [x+off*nx-along*ny,y+off*ny+along*nx,z(14.20+.535*Math.sin(a)+lift)];
  });
  return hull([...rim(-.175,0),...rim(.415,.607)]);
}
cuts.push(clock([-12.784,-4.624],[-1,0]),clock([-10.843,-6.575],[0,-1]),
  clock([-10.859,-2.678],[0,1]),clock([-8.897,-4.631],[1,0]));

const pilasters = [-8.958,-5.293,-1.518,2.208,5.372].flatMap(x => [
  roof(box(x-.474,x+.467,-10.535,-10.157),[[.006,.67,13.769]]),
  roof(box(x-.463,x+.476,.969,1.347),[[.023,-.68,6.697]]),
]);

const building = union([southNave,northNave,southEntry,northEntry,eastWing,northWing,tower,
  lantern,spire,...pilasters]).subtract(union(cuts)).simplify(.00023);
const unsupported = downFaces(building,base);
if (building.status()!=='NoError' || building.genus()!==0 || building.decompose().length!==1 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',building]],catalog:{
  name:'Dorpskerk (Zevenhoven)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-14.64,-7.32],[-14.58,-4.61],[-14.53,-2.01],[-12.43,.23],
    [-11.44,2.33],[-9.10,3.12],[-8.26,3.84],[-8.22,5.29],[-12.75,-9.49],
    [-11.44,-11.03],[-9.04,-12.39],[-6.61,-12.14],[-4.22,-12.18],[-1.95,-12.27],
    [.33,-12.01],[2.84,-11.95],[5.11,-12.15],[7.54,-11.89],[9.90,-12.02],
    [12.86,-11.11],[13.46,-8.53],[13.62,-6.45],[13.55,-4.27],[13.51,-2.13],
    [13.66,.25],[13.52,2.85],[13.61,5.40],[13.52,8.02],[13.60,10.10]],
  replacesBuildings:['NL.IMBAG.Pand.0569100000012481'],
  description:'Dorpskerk uit 1837 met een gemetselde westtoren, een slanke naaldspits, twee langskappen en een recent verlengde lage noordvleugel.',
  realWorld:{address:'Dorpsstraat 12, Zevenhoven',builtYearBAG:1837,towerYear:1937,
    municipalMonument:'2002.023',groundNapM:groundNap,bagFootprintM2:403,
    highestAHN5NapM:28.148,highestAHN4NapM:28.141,spireApexNapM:tipNap},
  sources:['https://www.nieuwkoop.nl/_flysystem/media/nota-erfgoed.pdf#page=43',
    'https://nieuwkoop.bestuurlijkeinformatie.nl/Document/View/0f48475f-c063-468b-a599-3a4e2b93014e#page=34',
    'https://pgzevenhoven.nl/',
    'https://www.burgy.nl/nieuws/restauratie-toren-dorpskerk-zevenhoven',
    'https://enjoybuilding.com/portfolio_page/kerk-zevenhoven/',
    'https://commons.wikimedia.org/wiki/Category:Hervormde_Kerk_(Zevenhoven)',
    'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?SERVICE=WMS&REQUEST=GetCapabilities',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0569100000012481',
    'https://www.ahn.nl/ahn-viewer'],
}});
