// Sint-Josephkerk in Roosendaal. Positieve X loopt van het straatfront
// naar het koor. De dakvlakken zijn in lokale meters en NAP geschreven.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-josephkerk-roosendaal';
const origin = [91302,393780];
const angle = -25.10 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 4.60;
const base = -0.55;
const z = (nap) => nap-groundNap;

function roofed(outline, planes) {
  let solid = prism(outline,base,z(55));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const rectRoof = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);

// Lengtedak, plus de iets aflopende overgang naar de lagere koorkap.
const nave = roofed([
  [-23.82,-3.39],[-23.09,-7.75],[-9.04,-7.57],[-7.50,-8.60],
  [-3.34,-8.62],[4.12,-7.44],[4.12,12.85],[-16.72,13.85],
  [-23.75,9.43],[-23.82,6.83],
],[[-0.004,-1.250,36.144],[0.003,1.246,28.619]]);
const crossing = roofed([
  [3.69,-7.86],[14.73,-7.70],[15.62,-8.60],[17.59,-8.18],
  [19.42,-7.30],[19.65,9.42],[19.36,14.58],[18.46,14.54],
  [18.43,13.39],[15.64,13.54],[13.93,13.47],[3.69,13.27],
],[[-0.004,-1.250,36.144],[0.012,1.251,28.456]]);

const northTransept = roofed([
  [-6.64,13.89],[-6.56,19.58],[-2.35,22.45],[-0.93,23.91],
  [1.09,24.06],[1.07,24.43],[6.26,24.47],[6.33,24.04],
  [8.40,23.72],[13.39,18.75],[14.25,17.90],[15.81,17.96],
  [15.64,13.14],[14.31,13.36],[4.46,2.50],[3.62,2.94],
],[
  [1.249,0.005,27.362],[-1.244,0.001,37.185],
  [0.019,-1.234,48.881],[0.881,-0.880,40.776],[-0.876,-0.879,47.638],
]);
const southTransept = roofed([
  [-7.42,-8.15],[-7.22,-12.86],[-5.71,-12.93],[-0.92,-17.78],
  [1.41,-18.00],[1.43,-18.50],[6.51,-18.62],[6.54,-18.14],
  [7.71,-18.09],[8.46,-18.88],[9.10,-18.92],[11.62,-14.53],
  [13.55,-14.21],[13.64,-12.52],[14.84,-12.37],[14.77,-7.42],
  [4.23,1.72],[3.60,1.94],
],[
  [1.253,-0.019,27.364],[-1.244,0.001,37.185],[0.001,1.233,41.553],
  [0.887,0.859,35.296],[-0.876,0.878,42.353],
]);

// Zevenzijdige koorsluiting met twee lagere halfronde kapellen.
const apse = roofed([
  [19.20,-3.23],[22.64,-2.62],[24.51,-1.54],[25.57,-0.14],
  [26.24,1.62],[26.34,2.85],[26.19,4.02],[25.57,5.60],
  [24.39,7.04],[22.68,8.18],[20.06,8.74],[19.06,9.18],
],[
  [-0.331,-1.305,37.434],[-1.329,-0.292,55.349],[-0.413,1.265,31.378],
  [-1.124,0.686,48.066],
]);
const southChapel = roofed([
  [18.99,-6.96],[19.62,-6.94],[19.66,-6.48],[20.44,-6.42],[21.10,-5.96],
  [21.55,-5.39],[21.67,-4.69],[21.47,-3.76],[20.95,-3.11],[20.59,-3.14],
  [18.98,-3.13],
],[[-0.706,1.243,34.565],[-1.432,-0.007,43.302]]);
const northChapel = roofed([
  [19.10,8.24],[20.47,8.68],[20.97,8.94],[21.37,9.41],[21.53,10.21],
  [21.41,11.06],[21.05,11.50],[20.40,11.92],[19.64,12.09],[19.15,12.22],
],[[-1.312,-0.066,41.488],[0,-0.89,24.36]]);

const eastSacristy = roofed([
  [13.39,-19.16],[14.18,-19.56],[22.20,-19.65],[22.00,-12.26],
  [21.58,-12.24],[21.61,-12.48],[19.11,-12.52],[19.03,-9.03],
  [19.44,-9.03],[19.36,-7.72],[16.27,-7.48],[13.40,-11.83],
],[
  [1.046,0.005,-4.535],[-1.262,0.003,36.042],[0.002,1.243,34.235],
  [-0.003,-1.242,-6.621],
]);
const eastEndWing = roofed([
  [17.33,-19.60],[22.20,-19.65],[22.00,-12.26],[19.40,-12.47],[17.29,-15.99],
],[
  [0.002,1.243,34.235],[-1.276,0.009,38.799],[-0.003,-1.242,-6.621],
]);
const southFiller = rectRoof(8.62,-18.99,13.89,-14.21,[[-0.005,0.002,10.107]]);
const eastLink = rectRoof(13.13,-14.93,18.15,-7.38,[[0.324,-0.020,6.715]]);

// Lage nevenruimtes aan weerszijden van het schip en bij de ronde voorkapel.
const northAisle = roofed([
  [-17.62,12.70],[-5.92,12.66],[-5.96,18.94],[-6.48,19.83],
  [-6.70,19.84],[-11.07,19.13],[-12.07,19.85],[-12.00,18.20],
  [-16.57,18.05],[-16.67,19.66],[-17.42,19.61],[-17.38,16.22],
],[[0,-0.023,13.08]]);
const northWestEntry = roofed([
  [-22.70,12.11],[-16.68,12.30],[-16.90,15.58],[-17.29,17.38],
  [-18.85,17.26],[-19.39,17.35],[-20.42,17.31],[-21.45,16.10],[-22.70,15.64],
],[[-0.707,-1.059,16.976],[0,0,16.44]]);
const southAisle = roofed([
  [-17.65,-7.43],[-6.78,-7.51],[-6.70,-11.78],[-7.28,-13.10],
  [-9.02,-12.80],[-11.13,-13.16],[-12.0,-13.78],[-12.57,-12.12],
  [-16.73,-12.45],[-17.31,-12.75],
],[[0.004,0.019,12.925]]);
const westChapel = roofed([
  [-23.08,-7.19],[-23.09,-10.65],[-22.82,-12.00],[-22.35,-12.85],
  [-21.43,-13.72],[-20.25,-14.02],[-19.22,-13.87],[-18.75,-13.68],
  [-16.73,-12.45],[-16.60,-7.30],[-19.49,-7.38],
],[
  [1.249,0.040,41.249],[-1.218,0.057,-7.112],
  [0.329,1.219,36.112],[-0.673,1.190,16.458],
]);
const frontSouthEntry = rectRoof(-24.90,-7.35,-22.72,-3.28,[[-0.085,0.053,7.755]]);

function buttress([x,y],[nx,ny],reach,height,w=0.95) {
  const ring = (width,d) => [[-width/2,-0.32],[width/2,-0.32],[width/2,d],[-width/2,d]]
    .map(([s,r])=>[x+nx*r-ny*s,y+ny*r+nx*s]);
  return union([
    prism(ring(w,reach),base,z(height-1.10)),
    hull([...ring3(ring(w,reach),z(height-1.18)),...ring3(ring(w*0.88,0.12),z(height))]),
  ]);
}
const supports = [
  buttress([-0.37,23.85],[-0.35,0.937],1.53,18.31),
  buttress([8.09,23.78],[0.39,0.92],1.44,18.19),
  buttress([13.74,18.09],[0.35,0.937],1.32,18.19),
  buttress([-0.58,-17.94],[-0.48,-0.877],1.45,18.33),
  buttress([7.98,-18.20],[0.40,-0.916],1.27,18.36),
  buttress([24.75,-1.25],[0.71,-0.704],0.61,18.75),
  buttress([26.12,1.24],[0.958,-0.287],0.57,19.05),
  buttress([26.12,4.38],[0.942,0.337],0.59,19.00),
  buttress([24.76,6.84],[0.70,0.715],0.61,19.13),
];

const entrance = rectRoof(-25.06,1.27,-23.53,4.89,[[0,1.52,10.47],[0,-1.52,19.73]]);
const entrySides = [
  rectRoof(-25.01,-0.46,-23.44,1.72,[[0.045,-0.009,12.10]]),
  rectRoof(-25.00,4.62,-23.45,6.78,[[0.042,0.006,11.95]]),
];

// Hoge vierkante toren met ondiepe sleuven en een achtzijdige klokgeleding.
const [tx,ty] = [-19.60,12.55];
const shaftFoot = [[-24.44,9.49],[-23.71,8.73],[-20.60,8.79],[-16.55,9.45],
  [-16.57,14.73],[-17.11,15.47],[-21.92,16.07],[-22.68,15.59],[-22.63,13.69],[-24.44,13.32]];
const shaftTop = [[-23.74,9.63],[-16.78,9.39],[-16.87,14.81],[-22.41,15.52],[-23.74,13.25]];
const shaft = hull([...ring3(shaftFoot,base),...ring3(shaftTop,z(37.72))]);
const oct = (r) => circle([tx,ty],r,8,Math.PI/8);
const shoulderFoot = shaftTop.map(([x,y])=>[tx+(x-tx)*0.985,ty+(y-ty)*0.985]);
const shoulder = hull([...ring3(shoulderFoot,z(37.48)),...ring3(oct(3.08),z(39.62))]);
const belfry = hull([...ring3(oct(2.94),z(39.20)),...ring3(oct(3.08),z(39.68)),
  ...ring3(oct(3.08),z(43.69))]);
const brim = hull([...ring3(oct(3.04),z(43.25)),...ring3(oct(3.22),z(43.64)),
  ...ring3(oct(3.20),z(43.93))]);
const spire = hull([...ring3(oct(3.11),z(43.83)),[tx,ty,z(51.82)]]);

const [sx,sy] = [-21.38,-5.34];
const stairOct = (r) => circle([sx,sy],r,8,Math.PI/8);
const stairTower = prism(stairOct(1.86),base,z(26.69));
const stairCap = hull([...ring3(stairOct(1.80),z(26.28)),...ring3(stairOct(1.94),z(26.65)),
  ...ring3(stairOct(1.91),z(26.87))]);
const stairSpire = hull([...ring3(stairOct(1.83),z(26.79)),[sx,sy,z(31.47)]]);

function niche([x,y],[nx,ny],width,sill,spring,apex,depth) {
  const w = width/2;
  const shape = apex === spring ? [[-w,sill],[w,sill],[w,apex],[-w,apex]]
    : [[-w,sill],[w,sill],[w,spring],[0.82*w,0.51*(spring+apex)],
      [0.49*w,spring+0.85*(apex-spring)],[0,apex],
      [-0.49*w,spring+0.85*(apex-spring)],[-0.82*w,0.51*(spring+apex)],[-w,spring]];
  const ring = (d,drop) => shape.map(([s,h],i)=>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2 ? drop : 0))]);
  return hull([...ring(0.39,0),...ring(-depth,1.60*(depth+0.39))]);
}

const facadeWindows = [
  niche([-23.82,3.05],[-1,0],5.48,13.10,21.04,25.25,0.67),
  niche([-25.06,3.07],[-1,0],2.42,4.83,8.31,9.73,0.58),
  niche([-25.01,0.53],[-1,0],1.34,4.84,8.08,8.08,0.49),
  niche([-25.00,5.79],[-1,0],1.36,4.84,8.08,8.08,0.49),
  ...[-1.14,0,1.14].map(dx=>niche([-23.81,3.05+dx],[-1,0],0.91,26.11,28.15,28.90,0.36)),
];

// De lange inkepingen liggen in het deel van de torenschacht dat vrij boven
// het straatfront uitsteekt. De galmgaten en kloknissen zijn blind.
const shaftCuts = [
  ...[10.33,11.80,13.17].map(y=>
    niche([-23.95,y],[-1,0],1.01,20.80,34.17,35.78,0.45)),
  ...[-21.73,-20.28,-18.69].map(x=>
    niche([x,15.56],[0,1],1.02,20.74,34.14,35.81,0.46)),
];

function clockFace([x,y],[nx,ny],height,r) {
  const ring = (d,radius,drop) => Array.from({length:12},(_,i)=>{
    const a=2*Math.PI*i/12;
    const s=radius*Math.cos(a);
    return [x+nx*d-ny*s,y+ny*d+nx*s,z(height+radius*Math.sin(a)-drop)];
  });
  return hull([...ring(0.18,r,0),...ring(-0.3,r*0.85,0.78)]);
}
const belfryCuts = Array.from({length:8},(_,i)=>{
  const a=i*Math.PI/4;
  const [nx,ny]=[Math.cos(a),Math.sin(a)];
  const p=[tx+3.08*Math.cos(Math.PI/8)*nx,ty+3.08*Math.cos(Math.PI/8)*ny];
  return i%2===0 ? clockFace(p,[nx,ny],42.09,0.94)
    : niche(p,[nx,ny],0.96,39.94,42.15,42.98,0.31);
});
const stairCuts = Array.from({length:8},(_,i)=>{
  const a=i*Math.PI/4;
  const [nx,ny]=[Math.cos(a),Math.sin(a)];
  const p=[sx+1.86*Math.cos(Math.PI/8)*nx,sy+1.86*Math.cos(Math.PI/8)*ny];
  return niche(p,[nx,ny],0.93,22.51,25.04,25.72,0.27);
});

const sideWindows = [
  ...[-14.45,-10.17].map(x => niche([x,-7.65],[0,-1],1.36,12.79,16.97,17.95,0.39)),
  ...[-14.45,-10.17,-6.34].map(x => niche([x,13.32],[0,1],1.42,13.68,17.28,18.45,0.40)),
];
const endWindows = [
  niche([3.68,24.43],[0,1],4.20,7.97,14.32,16.84,0.64),
  niche([3.94,-18.53],[0,-1],4.10,7.93,14.21,16.77,0.64),
  niche([-3.95,21.36],[-0.69,0.72],1.46,8.03,13.65,15.19,0.45),
  niche([10.82,21.32],[0.71,0.70],1.42,8.15,13.61,15.10,0.45),
  niche([-3.20,-15.55],[-0.72,-0.69],1.45,8.05,13.55,15.16,0.43),
  niche([10.21,-16.93],[0.78,-0.62],1.35,8.01,13.46,15.02,0.41),
];
const apseWindows = [
  [23.68,-2.01,0.44,-0.899],[25.41,-0.41,0.84,-0.54],[26.30,2.19,1,0],
  [25.88,5.16,0.89,0.456],[23.58,7.75,0.486,0.874],
].map(([x,y,nx,ny])=>niche([x,y],[nx,ny],1.01,8.90,15.43,17.09,0.41));
const chapelWindows = [
  niche([-22.92,-11.69],[-0.91,-0.415],0.92,6.66,9.27,10.03,0.33),
  niche([-21.65,-13.51],[-0.55,-0.84],0.92,6.64,9.25,10.02,0.33),
  niche([-19.65,-13.97],[0,-1],0.94,6.65,9.26,10.03,0.33),
  niche([21.66,-4.65],[1,0],0.96,6.41,9.46,10.33,0.33),
  niche([21.51,10.24],[1,0],0.96,6.41,9.46,10.33,0.33),
];

const body = union([nave,crossing,northTransept,southTransept,apse,northChapel,southChapel,
  eastSacristy,eastEndWing,southFiller,eastLink,northAisle,northWestEntry,southAisle,westChapel,
  frontSouthEntry,...supports,entrance,...entrySides,shaft,shoulder,belfry,brim,spire,
  stairTower,stairCap,stairSpire]);
const model = body.subtract(union([
  ...facadeWindows,...shaftCuts,...belfryCuts,...stairCuts,...sideWindows,...endWindows,
  ...apseWindows,...chapelWindows,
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
    name: 'Sint-Josephkerk (Roosendaal)',
    origin,xAxis,groundOffsetMetres:-0.08,
    groundSamplePoints: [[-28,0],[-24,-16],[-12,-16],[0,-24],[16,-24],[24,-12],
      [28,8],[24,16],[16,20],[-20,20]],
    replacesBuildings: ['NL.IMBAG.Pand.1674100001012423'],
    description: 'Baksteenexpressionistische kruiskerk met asymmetrisch torenfront, brede afgeschuinde transeptkappen en lagere ronde koorkapellen.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:32.38,mainTowerTipNapM:51.82,
      stairTowerTipNapM:31.47,bagFootprintM2:1662.20},
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1674100001012423',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/517266',
      'https://www.roosendaal.nl/app/uploads/2025/11/kerken-in-beeld.pdf#page=14',
      'https://www.sint-norbertusparochie.nl/vieringen',
      'https://commons.wikimedia.org/wiki/Category:Sint-Josephkerk_(Roosendaal)',
    ],
  },
});
