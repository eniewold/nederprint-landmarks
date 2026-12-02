// Sint-Rochuskerk in Rijkevoort. Positieve X loopt van het westfront
// naar het koor. De kapvlakken zijn in lokale meters en NAP geschreven.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-rochuskerk-rijkevoort';
const origin = [189576,407712];
const angle = -3.55 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 13.00;
const base = -0.55;
const z = (nap) => nap-groundNap;

function roofed(outline, planes) {
  let solid = prism(outline,base,z(60));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}

const rectRoof = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);
const nave = roofed([
  [-18.13,-4.86],[-9.73,-4.62],[1.68,-5.24],[13.93,-5.36],
  [14.23,-5.39],[14.19,4.52],[13.94,4.65],[1.78,4.87],[-17.99,5.35],
],[[0.011,1.195,30.724],[-0.002,-1.193,31.015]]);
const northAisle = roofed([
  [-18.09,3.54],[-9.7,4.20],[2.84,4.49],[2.71,8.94],[1.77,9.12],
  [1.78,8.85],[-9.65,8.68],[-17.52,8.67],[-17.52,5.43],[-18.09,5.43],
],[[0,0.019,17.272]]);
const southAisle = roofed([
  [-18.16,-5.18],[-17.58,-5.18],[-17.59,-12.73],[-5.37,-12.73],
  [-5.37,-8.38],[1.75,-8.38],[1.74,-9.12],[3.07,-9.12],
  [3.02,-4.42],[-9.73,-4.44],[-18.16,-4.69],
],[[0.002,0.035,17.632]]);
const baptistry = rectRoof(-14.56,8.30,-9.65,12.88,[
  [0.015,-0.822,28.832],[0.010,0.741,12.269],
  [0.826,0.002,30.074],[-0.744,-0.007,10.935],
]);

// Twee dwarskappen aan weerszijden van het schip. De buitenste dakvlakken
// sluiten de kappen af, op de gevels blijven de steunberen zichtbaar.
const northHip = [-0.003,-1.200,36.031];
const southHip = [0.005,1.197,35.757];
const lateralRoofs = [
  rectRoof(2.46,2.50,8.20,9.52,[[1.191,-0.005,21.989],[-1.214,-0.005,35.610],northHip]),
  roofed([[7.99,2.47],[14.13,2.19],[14.07,5.03],[13.74,5.03],
    [13.76,8.79],[13.29,9.29],[7.99,9.42]],[[1.216,-0.010,16.026],[-1.191,-0.005,41.203],northHip]),
  rectRoof(2.42,-9.12,8.15,-2.07,[[1.219,-0.015,21.829],[-1.222,0.006,35.597],southHip]),
  rectRoof(7.91,-9.12,13.54,-1.91,[[1.262,-0.010,15.551],[-1.212,0.011,41.417],southHip]),
];

const apseOutline = [[13.38,-4.53],[14.08,-5.79],[18.11,-5.49],
  [18.12,-4.29],[20.05,-3.69],[20.61,-3.33],[21.75,-1.65],
  [21.97,-1.03],[21.97,0.94],[21.75,1.57],[20.57,3.22],
  [20.01,3.63],[18.09,4.29],[14.03,4.52],[13.38,4.22]];
const choir = roofed(apseOutline,[
  [-0.099,1.237,31.284],[-0.116,-1.232,31.542],
  [-1.152,0.523,49.900],[-1.115,-0.635,49.315],
]);
const sacristy = roofed([
  [11.43,-9.12],[11.38,-13.18],[13.24,-13.21],[13.19,-16.39],
  [19.24,-16.47],[19.28,-5.50],[18.11,-5.49],[18.19,-4.42],
  [13.12,-4.79],[12.75,-8.89],
],[
  [0.021,1.143,36.789],[0.011,-1.112,12.004],
  [1.151,-0.009,3.116],[-1.142,0.007,40.208],
]);

function buttress([x,y],[nx,ny],reach,height,w=0.95) {
  const ring = (width,d) => [[-width/2,-0.29],[width/2,-0.29],[width/2,d],[-width/2,d]]
    .map(([s,r])=>[x+nx*r-ny*s,y+ny*r+nx*s]);
  return union([
    prism(ring(w,reach),base,z(height-1.10)),
    hull([...ring3(ring(w,reach),z(height-1.18)),...ring3(ring(w*0.88,0.12),z(height))]),
  ]);
}
const supports = [
  ...[3.24,8.17].flatMap(x=>[
    buttress([x,9.40],[0,1],1.05,23.80),
    buttress([x,-9.10],[0,-1],1.01,23.80),
  ]),
  buttress([13.82,9.02],[0.71,0.70],0.90,23.88),
  buttress([20.37,-3.52],[0.69,-0.72],0.97,23.51),
  buttress([21.88,-1.39],[0.940,-0.341],1.06,23.39),
  buttress([21.90,1.30],[0.946,0.323],1.06,23.39),
  buttress([20.33,3.47],[0.633,0.774],0.96,23.47),
];

// De westtoren bestaat uit drie gemetselde geledingen, hoekberen,
// een achtzijdige lantaarn met galmgaten en een versmalde leien spits.
const [tx,ty] = [-20.29,-0.01];
const towerFoot = [[-23.49,-2.39],[-17.99,-2.41],[-17.97,2.64],[-23.49,2.66]];
const towerUpper = [[-22.72,-2.10],[-18.10,-2.10],[-18.10,2.20],[-22.72,2.20]];
const shaft = hull([...ring3(towerFoot,base),...ring3(towerUpper,z(38.06))]);
const oct = (r) => circle([tx,ty],r,8,Math.PI/8);
const shoulder = hull([...ring3(towerUpper,z(37.72)),...ring3(oct(2.36),z(39.35))]);
const lantern = hull([...ring3(oct(2.25),z(39.17)),
  ...ring3(oct(2.36),z(39.41)),...ring3(oct(2.36),z(45.46))]);
const lanternTrim = hull([
  ...ring3(oct(2.34),z(44.86)),...ring3(oct(2.43),z(45.10)),...ring3(oct(2.43),z(45.50)),
]);
const spire = hull([...ring3(oct(2.42),z(45.47)),...ring3(oct(1.48),z(50.45)),
  [tx,ty,z(57.98)]]);
const corners = [
  [-22.35,-2.37,0,-1],[-22.33,2.60,0,1],[-18.54,-2.28,0,-1],[-18.54,2.54,0,1],
].map(([x,y,nx,ny])=>buttress([x,y],[nx,ny],0.84,35.06,0.99));

function niche([x,y],[nx,ny],width,sill,spring,apex,depth) {
  const w = width/2;
  const shape = apex === spring ? [[-w,sill],[w,sill],[w,apex],[-w,apex]]
    : [[-w,sill],[w,sill],[w,spring],[0.68*w,0.53*(spring+apex)],[0,apex],
      [-0.68*w,0.53*(spring+apex)],[-w,spring]];
  const ring = (d,drop) => shape.map(([s,h],i)=>
    [x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2 ? drop : 0))]);
  return hull([...ring(0.39,0),...ring(-depth,1.61*(depth+0.39))]);
}

function oculus([x,y],[nx,ny],nap,r,depth) {
  const ring = (d,radius,drop) => Array.from({length:12},(_,i)=>{
    const a=2*Math.PI*i/12;
    const s=radius*Math.cos(a);
    return [x+nx*d-ny*s,y+ny*d+nx*s,z(nap+radius*Math.sin(a)-drop)];
  });
  return hull([...ring(0.23,r,0),...ring(-depth,r*0.82,1.57*(depth+0.23))]);
}

const westX = (nap) => -23.49+0.77*(nap-(groundNap+base))/(38.06-(groundNap+base));
const towerOpenings = [
  niche([westX(16.1),0.13],[-1,0],2.20,13.15,16.93,18.43,0.59),
  oculus([westX(20.64),0.13],[-1,0],20.64,1.12,0.54),
  ...[-1.19,0.12,1.43].map((y,i)=>
    niche([westX(25.3),y],[-1,0],0.92,22.64,27.04,28.10+(i===1?0.34:0),0.47)),
  ...[-1.20,0.12,1.44].map((y,i)=>
    niche([westX(33.9),y],[-1,0],0.93,31.20,35.62,36.73+(i===1?0.27:0),0.44)),
  ...[-1,1].flatMap(s=>[-1.11,0,1.11].map(dx=>
    niche([tx+dx,s*2.15],[0,s],0.91,31.17,35.54,36.73,0.36))),
];
const lanternOpenings = Array.from({length:8},(_,i)=>{
  const a=i*Math.PI/4;
  const [nx,ny]=[Math.cos(a),Math.sin(a)];
  const r=2.36*Math.cos(Math.PI/8);
  return niche([tx+r*nx,ty+r*ny],[nx,ny],1.16,40.18,43.48,44.55,0.43);
});
const naveWindows = [-15.33,-11.27,-6.82,-2.37].flatMap(x=>[
  niche([x,5.13],[0,1],1.47,18.86,22.62,23.91,0.51),
  niche([x,-4.69],[0,-1],1.48,18.83,22.72,23.86,0.49),
]);
const lateralWindows = [[9.45,1],[-9.12,-1]].flatMap(([y,s])=>[
  ...[5.62,10.46].map(x=>niche([x,y],[0,s],1.95,15.64,21.07,22.86,0.47)),
]);
const choirWindows = [
  [[18.91,-4.00],[0.30,-0.954]],[[21.16,-2.47],[0.802,-0.597]],
  [[21.97,-0.03],[1,0]],[[21.16,2.38],[0.802,0.597]],[[18.93,3.97],[0.30,0.954]],
].map(([p,n])=>niche(p,n,1.19,16.77,21.52,22.98,0.45));
const lowWindows = [
  niche([-12.06,12.88],[0,1],1.02,14.31,16.07,16.69,0.30),
  niche([16.20,-16.44],[0,-1],1.12,14.27,16.62,17.06,0.33),
  ...[-15.04,-10.71,-6.90].map(x=>niche([x,-12.73],[0,-1],1.04,14.26,16.13,16.58,0.32)),
];

const body = union([nave,northAisle,southAisle,baptistry,...lateralRoofs,
  choir,sacristy,...supports,shaft,shoulder,lantern,lanternTrim,spire,...corners]);
const model = body.subtract(union([
  ...towerOpenings,...lanternOpenings,...naveWindows,...lateralWindows,...choirWindows,...lowWindows,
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
    name: 'Sint-Rochuskerk (Rijkevoort)',
    origin,xAxis,groundOffsetMetres:-0.08,
    groundSamplePoints: [[-27,0],[-21,-6],[-12,-15],[-3,12],[0,-15],[6,12],[9,-12],[21,9],[24,-9]],
    replacesBuildings: ['NL.IMBAG.Pand.0756100000000523'],
    description: 'Neogotische kerk van J. Kayser met een ranke westtoren, dubbele dwarskappen en veelhoekig koor.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:30.90,towerTipNapM:57.98,bagFootprintM2:808.07},
    sources: [
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0756100000000523',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0',
      'https://www.gemeentelandvancuijk.nl/beschermd-erfgoed-gemeente-land-van-cuijk',
      'https://beta.bhic.nl/verhalen/de-h-rochuskerk-in-rijkevoort',
      'https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/heilige-rochuskerk/',
      'https://www.dbnl.org/tekst/sten009monu02_01/sten009monu02_01.pdf#page=542',
      'https://www.archimon.nl/noordbrabant/landvancuijk.html',
    ],
  },
});
