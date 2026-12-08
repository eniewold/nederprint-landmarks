import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'mariakerk-bears';
const origin = [178138, 574391];
const angle = -.62 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 2.96;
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

// De vroeggotische zaalkerk loopt onder twee langsschilden door tot de afgeschuinde koorsluiting.
const nave = roof([[-10.673,-3.585],[-8.822,-3.574],[-8.817,-3.426],[11.897,-3.851],
  [14.143,-3.292],[14.919,-2.875],[15.936,-1.152],[16.204,-.420],[15.994,1.515],
  [15.756,2.197],[14.658,3.745],[14.144,4.034],[12.293,4.629],[11.536,4.806],
  [-10.733,4.825]], [
  [-.013,-1.229,14.929],[.015,1.294,13.396],[-1.069,.623,26.226],[-1.063,-.722,27.043],
]);

const choirLisenes = [
  [[14.884,-3.253],[14.723,-2.898],.59,8.05],
  [[16.377,-.940],[16.013,-.701],.46,7.90],
  [[16.203,1.959],[15.831,1.750],.480,8.01],
  [[14.555,4.172],[14.289,3.857],.52,8.17],
  [[11.968,4.991],[11.897,4.635],.625,8.26],
  [[6.255,5.251],[6.241,4.696],.570,8.30],
].map(([outer,inner,width,top]) => {
  const d = Math.hypot(outer[0]-inner[0],outer[1]-inner[1]);
  const px = (inner[1]-outer[1])/d*width/2;
  const py = (outer[0]-inner[0])/d*width/2;
  const wx = inner[0]+(inner[0]-outer[0])*.37;
  const wy = inner[1]+(inner[1]-outer[1])*.37;
  return roof([[outer[0]+px,outer[1]+py],[outer[0]-px,outer[1]-py],
    [wx-px,wy-py],[wx+px,wy+py]], [[0,0,top]]);
});

// De latere westtoren heeft een lijst met afgeschuinde onderkant en een ingesnoerde spits.
const shaft = loft([
  [base+groundNap,box(-15.432,-10.572,-1.993,3.217)],
  [4.23,box(-15.445,-10.583,-2.008,3.231)],
  [4.62,box(-15.407,-10.616,-1.969,3.193)],
  [15.98,box(-15.394,-10.625,-1.953,3.180)],
  [16.28,box(-15.550,-10.472,-2.122,3.351)],
  [16.45,box(-15.581,-10.437,-2.148,3.381)],
  [16.83,box(-15.868,-10.174,-2.428,3.660)],
  [17.12,box(-15.878,-10.165,-2.445,3.673)],
  [17.26,box(-15.818,-10.216,-2.387,3.620)],
]);
const tx = -13.005, ty = .620;
const oct = (rx,ry) => Array.from({length:8}, (_,i) => {
  const a = i * Math.PI / 4;
  return [tx + rx*Math.cos(a), ty + ry*Math.sin(a)];
});
const tipNap = 28.452;
const spire = loft([
  [17.04,box(-15.810,-10.251,-2.390,3.597)],
  [17.33,box(-15.748,-10.330,-2.326,3.535)],
  [19.08,oct(1.47,1.525)],
  [20.12,oct(1.095,1.12)],
  [21.37,oct(.896,.906)],
  [24.38,oct(.581,.594)],
  [26.83,oct(.282,.281)],
  [tipNap,[[tx,ty]]],
]);

function niche([x,y],[nx,ny],width,sill,spring,rise,depth) {
  const w = width/2;
  const profile = [[-w,sill],[w,sill],[w,spring],[.76*w,spring+.59*rise],[.45*w,spring+.88*rise],
    [0,spring+rise],[-.45*w,spring+.88*rise],[-.76*w,spring+.59*rise],[-w,spring]];
  const surface = (off,raise) => profile.map(([along,h]) =>
    [x+off*nx-along*ny,y+off*ny+along*nx,z(h+(h>=spring?raise:0))]);
  return hull([...surface(-depth,0),...surface(.43,depth+.57)]);
}
function roundWindow([x,y],[nx,ny],radius,nap) {
  const rim = (off,lift) => Array.from({length:12}, (_,i) => {
    const a = i * Math.PI / 6;
    const across = radius * Math.cos(a);
    return [x+off*nx-across*ny,y+off*ny+across*nx,z(nap+radius*Math.sin(a)+lift)];
  });
  return hull([...rim(-.21,0),...rim(.38,.602)]);
}

const cuts = [
  niche([-15.404,.611],[-1,0],1.22,3.00,4.95,.49,.43),
  niche([-15.393,.618],[-1,0],.55,7.22,8.26,.28,.32),
  niche([-13.024,-1.950],[0,-1],.60,6.53,7.59,.31,.25),
  niche([-13.020,3.18],[0,1],.55,6.62,7.66,.25,.23),
  roundWindow([-12.992,-1.951],[0,-1],.492,11.02),
  roundWindow([-12.999,3.178],[0,1],.492,11.06),
  niche([-6.362,4.821],[0,1],1.18,3.01,4.91,.37,.45),
  niche([-6.822,-3.467],[.018,-.99984],1.09,3.07,4.79,.49,.23),
  niche([16.076,.524],[1,.105],1.00,2.98,4.80,.24,.46),
  niche([15.423,-2.010],[.864,-.504],1.37,5.19,7.63,.65,.42),
  niche([15.234,2.930],[.815,.58],1.06,5.29,7.43,.67,.20),
  niche([13.272,4.312],[.303,.953],1.13,5.05,7.65,.64,.20),
  niche([13.054,-3.557],[.246,-.970],1.22,5.04,7.45,.64,.20),
  niche([16.075,.583],[1,.100],.98,5.55,7.45,.50,.12),
];
for (const x of [-9.280,-3.751,1.268,7.850]) {
  const y = x < -8.816 ? -3.584 : -3.426-.02053*(x+8.817);
  cuts.push(niche([x,y],[.0205,-.9998],1.40,5.18,7.41,.63,.40));
}
for (const x of [-1.960,4.098,8.951]) {
  cuts.push(niche([x,4.811],[0,1],1.38,5.01,7.45,.69,x===8.951?.27:.41));
}
for (const x of [-8.680,-4.839,1.013,10.574]) {
  cuts.push(niche([x,4.822],[0,1],.82,5.55,7.24,.49,.115));
}
for (const offset of [-.901,.901]) {
  cuts.push(niche([-15.398,.612+offset],[-1,0],1.015,13.32,14.86,.52,.62));
  cuts.push(niche([-10.619,.613+offset],[1,0],1.014,13.34,14.86,.51,.62));
  cuts.push(niche([-12.995+offset,-1.959],[0,-1],1.014,13.30,14.86,.54,.60));
  cuts.push(niche([-13.003+offset,3.185],[0,1],1.009,13.34,14.90,.50,.60));
}

const building = union([nave,...choirLisenes,shaft,spire]).subtract(union(cuts)).simplify(.00023);
const unsupported = downFaces(building,base);
if (building.status()!=='NoError' || building.genus()!==0 || building.decompose().length!==1 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',building]],catalog:{
  name:'Mariakerk (Bears)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17.18,-2.90],[-17.22,-.76],[-17.29,1.61],[-17.16,4.14],
    [-14.39,4.85],[-11.91,5.63],[-8.56,6.30],[-5.65,6.29],[-2.90,6.32],
    [.13,6.24],[3.07,6.37],[6.16,6.56],[9.24,6.22],[11.91,6.58],
    [14.96,5.59],[16.63,4.16],[17.31,2.62],[18.03,.22],[17.73,-2.44],
    [16.60,-4.13],[13.84,-5.18],[11.28,-5.39],[8.46,-5.34],[5.50,-5.30],
    [2.41,-5.26],[-.60,-5.22],[-3.63,-5.20],[-6.50,-5.20],[-9.65,-5.04],[-12.52,-3.68]],
  replacesBuildings:['NL.IMBAG.Pand.0140100000165997'],
  description:'Vroeggotische Friese zaalkerk met een afgeschuind koor en een negentiende-eeuwse westtoren met paren galmgaten en een ingesnoerde spits.',
  realWorld:{address:'Tsjerkepaad 3, Bears',builtYearBAG:1230,towerYear:1857,rijksmonument:8470,
    groundNapM:groundNap,bagFootprintM2:245.5,highestAHN5NapM:28.452,highestAHN4NapM:28.406,
    spireApexNapM:tipNap},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/8470','https://aldefrysketsjerken.nl/bears',
    'https://www.visitnoardwestfryslan.nl/nl/locaties/3863082057/mariakerk-bears',
    'https://commons.wikimedia.org/wiki/Category:Mariakerk_(Bears)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0140100000165997',
    'https://www.ahn.nl/ahn-viewer'],
}});
