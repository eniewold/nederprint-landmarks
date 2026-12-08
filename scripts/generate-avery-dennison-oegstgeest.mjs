import { prism, rect, CrossSection, Manifold, union, writeLandmark } from './efteling-kit.mjs';

const spec = {"slug":"avery-dennison-oegstgeest","ground":0.63,"base":-0.55};
const data = {
  origin: [91029,464935],
  angle: -30.6,
  main: [
    ["avery", 6, [[[-34.96,-28.2],[-18.22,-28.2],[-18.22,-33.14],[17.91,-33.16],[27.93,-5.31],[32.98,11.94],[35.53,24.28],[37.43,36.82],[-34.94,17.85]]], [
      [[0.000349,0.000251,23.139],[[[19.61,-28.13],[-34.97,-28.09],[-34.94,17.67],[37.25,36.6],[35.53,24.29],[32.98,11.95],[27.93,-5.3]],[[21.68,2.58],[24.44,8.49],[26.96,17.5],[25.64,17.15]],[[21.16,18.16],[21.72,13.59],[22.41,12.81],[24.3,18.06]],[[21.84,-0.25],[22.42,1.99],[19.08,2.4],[18.79,0.87]],[[19.14,2.74],[20.37,9.23],[17.27,8.9]],[[14.36,21.22],[9.67,20.07],[8.69,20.38],[8.55,19.83],[7.2,19.55],[6.48,19.9],[6.52,19.41],[-12.12,15.48],[-12.6,16.48],[-14.93,14.23],[-14.46,13.87],[-14.92,13.1],[-15.34,13.83],[-15.76,13.44],[-16.24,13.89],[-18.43,13.1],[-19.84,16.92],[-20.72,16.72],[-19.66,12.79],[-26.29,11.12],[-26.06,6.42],[-25.19,5.95],[-20.99,6.85],[-19.74,7.59],[-19.45,7.17],[-19.99,6.7],[-21.08,-13.29],[-20.69,-14.63],[-25.45,-14.61],[-26.6,-18.69],[-27.64,-18.57],[-28.08,-20.48],[-18.73,-20.54],[-18.26,-17.51],[-14.83,-17.57],[-13.92,-17.25],[-13.74,-17.58],[-6.51,-17.7],[-6.38,-14.3],[-5.84,-14.8],[-5.35,-13.78],[1.42,-13.67],[1.75,-18.96],[0.94,-19.8],[1.27,-19.74],[0.53,-20.05],[1.31,-23.02],[1.1,-23.77],[-5.12,-23.66],[-5.61,-22.04],[-7.97,-23.02],[-7.95,-25.58],[12.73,-25.7],[12.59,-25.16],[13.09,-25.17],[13.15,-21.3],[14.63,-21.32],[14.63,-19.94],[11.78,-19.66],[12.25,-14.86],[12.55,-14.69],[12.59,-11.32],[8.46,-11.25],[16.99,14.4],[16.51,14.82],[15.65,14.06],[13.51,14.03],[13.92,15.27],[12.75,19.5],[12.83,20.23],[18.11,20.67],[18.66,20.04],[18.7,18.23],[19.92,18.19],[19.84,19.68],[20.12,20.14],[18.42,22.43],[14.96,21.4],[14.72,22.24]],[[13.42,0.2],[12.24,-0.71],[13.18,-1.09],[12.87,-1.9],[16.24,-2.39],[16.35,-0.25]],[[13.62,-3.87],[12.37,-3.2],[11.73,-4.89],[15.41,-6.02],[15.95,-4.25]],[[6.23,23.84],[7.2,26.04],[1.71,24.06],[1.7,22.81]],[[-28.07,-4.51],[-28.12,-7.04],[-26.64,-6.46],[-24.81,-6.64],[-24.47,-4.6]],[[-28.2,-0.69],[-28.06,-2.13],[-27.35,-2.11],[-27.03,-2.57],[-24.58,-2.03],[-24.68,0.04]]]],
      [[0.000077,0.000827,6.839],[[[-7.93,-28.11],[19.74,-28.13],[17.91,-33.15],[-7.89,-33.14]]]],
      [[0.047767,0.007784,24.955],[[[-19.52,-18.58],[-18.42,-18.55],[-18.73,-20.54],[-20.87,-20.52],[-20.89,-19.39],[-26.6,-18.69],[-25.45,-14.61],[-20.69,-14.63]]]],
      [[0.001898,0.001029,3.71],[[[-34.77,-28.19],[-7.93,-28.11],[-7.89,-33.14],[-18.23,-33.13],[-18.23,-28.19]]]],
      [[-0.006741,0.01888,25.124],[[[-14.72,13.03],[-14.46,13.87],[-14.93,14.23],[-12.6,16.48],[-12.12,15.48],[-2.47,17.51],[-2.09,15.72],[-4.75,15.02],[-4.7,14.79],[-13.65,12.67]]]],
      [[0.023041,-0.057322,26.635],[[[-18.37,8.12],[-18.58,8.28],[-19.74,7.59],[-21.69,10.42],[-26.21,9.42],[-26.29,11.12],[-18.43,13.1],[-16.88,10.63],[-14.72,11.39],[-14.22,9.46],[-17.33,9.04]]]],
      [[0.010686,-0.026995,23.965],[[[3.47,-11.77],[3.4,-15.01],[3.67,-15.02],[3.34,-16.11],[3.11,-16.69],[1.62,-16.95],[1.42,-13.67],[-8.31,-13.83],[-15.35,-12.24],[-17.06,-14.22],[-16.08,-14.65],[-19.99,-16.99],[-21.08,-13.29],[-20.99,-11.6]]]],
      [[-0.006056,-0.01317,24.531],[[[-13.74,-17.58],[-13.92,-17.25],[-14.83,-17.57],[-18.26,-17.51],[-18,-15.8],[-15.97,-14.59],[-15.21,-14.85],[-14.53,-16.11],[-10.23,-16.16],[-9.57,-13.54],[-5.35,-13.78],[-5.84,-14.8],[-6.38,-14.3],[-6.51,-17.7]]]],
      [[0.014875,0.033658,26.8],[[[9.7,-21.27],[1.88,-21.09],[2.33,-19.55],[7.59,-18.62],[6.48,-18.08],[7.96,-17.26],[7.12,-13.41],[8.07,-12.42],[8.46,-11.25],[12.59,-11.32],[12.55,-14.69],[12.25,-14.86],[11.78,-19.66],[14.63,-19.94],[14.63,-21.32],[11.83,-21.29],[11.84,-21.68]]]],
      [[-0.007573,0.020194,25.055],[[[11.9,-23.95],[11.83,-21.29],[13.15,-21.3],[13.09,-25.17],[-7.96,-24.97],[-7.97,-23.02],[-5.61,-22.04],[-5.12,-23.66]]]],
      [[0.000341,0.000253,23.139],[[[11.22,18.34],[11.72,15.89],[2.36,12.54],[2.01,13.29],[-0.96,11.75],[-1.25,9.69],[-2.81,9.29],[-4.51,10.78],[-5.93,10.59],[-7.67,8.02],[-9.02,7.67],[-9.99,9.64],[-11.16,9.6],[-12.26,6.83],[-14.16,6.33],[-15.09,9.35],[-14.22,9.46],[-14.72,11.39],[-15.62,11.07],[-15.72,11.4],[-14.72,13.03],[-13.65,12.67],[-4.7,14.79],[-4.75,15.02],[-2.09,15.72],[-1.89,14.75],[-0.59,14.73],[-0.41,14.12],[-0.44,15.86]]]],
      [[-0.009389,0.020656,26.071],[[[9.67,20.07],[12.49,20.66],[12.92,18.7],[12.65,18.65],[12.47,16.97],[11.39,17.49],[11.22,18.34],[-0.44,15.86],[-0.41,14.12],[-0.59,14.73],[-1.89,14.75],[-2.47,17.51],[6.52,19.41],[6.48,19.9],[7.2,19.55],[8.55,19.83],[8.69,20.38]]]],
      [[-0.000633,-0.054796,25.254],[[[16.99,14.4],[8.28,-11.8],[-20.99,-11.6],[-19.99,6.7],[-19.45,7.17],[-19.74,7.59],[-18.58,8.28],[-18.37,8.12],[-17.33,9.04],[-16.35,9.17],[-16.97,7.02],[-15.62,5.95],[4.18,11.1],[3.76,13.04],[11.72,15.89],[11.39,17.49],[12.47,16.97],[12.65,18.65],[12.92,18.7],[13.92,15.27],[13.51,14.03],[15.65,14.06],[16.51,14.82]]]],
    ]],
  ],
};
const slug = spec.slug;
const angle = data.angle*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const base = spec.base;
const z = nap => nap - spec.ground;

// De grondvormen komen uit de BAG. Elk gemeten dakvlak sluit een eigen
// bouwvolume af. Binnenhoven worden als gaten in de grondvorm behouden.
function polygonArea(ring) {
  return ring.reduce((sum,[x,y],i) => {
    const [nx,ny]=ring[(i+1)%ring.length];
    return sum+x*ny-y*nx;
  },0)/2;
}
function footprint(rings, top) {
  const section = new CrossSection(rings.map((ring,i) =>
    Math.sign(polygonArea(ring)) === (i===0?1:-1) ? ring : [...ring].reverse()),'NonZero');
  return Manifold.extrude(section,z(top)-base).translate([0,0,base]);
}
function buildPart(outline,[a,b,c]) {
  const length=Math.hypot(a,b,1);
  return footprint(outline,86).trimByPlane([a/length,b/length,-1/length],-z(c)/length);
}
const groups = data.main;
const volumes = groups.map(([label,low,outline,roofs]) => {
  const groundForm=footprint(outline,86);
  const component = union([footprint(outline,low), ...roofs.map(([plane,ring]) =>
    buildPart(ring,plane).intersect(groundForm))]).simplify(.0002);
  return [label,component];
});


// Ingewerkte gevelopeningen met een oplopende bovenzijde voor de print.
// De gevelbanden liggen in het bestaande gevelvlak over de volle hoogte.
function facadeRow(a,b,low,high,pitch,width,depth,margin=1.3) {
  const [dx,dy]=[b[0]-a[0],b[1]-a[1]];
  const length=Math.hypot(dx,dy);
  const [tx,ty]=[dx/length,dy/length];
  const [nx,ny]=[ty,-tx];
  const count=Math.floor((length-2*margin+pitch-width)/pitch);
  const start=(length-(count-1)*pitch-width)/2;
  const point=(along,offset,nap)=>[a[0]+along*tx+offset*nx,a[1]+along*ty+offset*ny,z(nap)];
  return Array.from({length:Math.max(count,0)},(_,i)=>{
    const x=start+i*pitch;
    const rise=depth+.48;
    return Manifold.hull([-depth,.35].flatMap(d=>
      [point(x,d,low),point(x+width,d,low),point(x,d,high+(d>0?rise:0)),point(x+width,d,high+(d>0?rise:0))]));
  });
}
function faceBand(a,b,levels,depth,margin=1.2) {
  const width=Math.hypot(b[0]-a[0],b[1]-a[1])-2*margin;
  return width>1?levels.flatMap(([low,high])=>facadeRow(a,b,low,high,width,width,depth,margin)):[];
}
function orderedWall(points) {
  return polygonArea(points)>0 ? points : [...points].reverse();
}
function longWalls(points,limit) {
  const p=orderedWall(points);
  return p.map((a,i)=>[a,p[(i+1)%p.length]]).filter(([a,b])=>Math.hypot(b[0]-a[0],b[1]-a[1])>=limit);
}
function surfaceOnly(solid) {
  return union(solid.decompose().filter(part=>part.volume()>0)).simplify(.0002);
}

const footprintOutline=groups[0][2][0];
const perimeter=longWalls(footprintOutline,11);
// Vijf bouwlagen, met langgerekte glasstroken op de twee middenlagen.
const cuts=perimeter.flatMap(([a,b])=>[
  ...[1.45,14.4,18.35].flatMap(low=>facadeRow(a,b,low,low+2.35,3.45,1.65,.50)),
  ...faceBand(a,b,[[6.0,7.77],[10.23,11.86]],.48,1.3),
]);
const atriumFrame=[
  prism(rect(-13.0,-5.7,-10.65,11.8),z(24.66),z(25.94)),
  prism(rect(8.7,-5.7,10.95,11.8),z(24.66),z(25.94)),
  prism(rect(-11.0,7.2,9.06,9.2),z(24.77),z(25.8)),
];
const body=volumes[0][1];
const glazing=union(atriumFrame).intersect(footprint(groups[0][2],50));
const refined=surfaceOnly(union([body,glazing]).subtract(union(cuts)));
const nodes=[['building:kantoor',refined]];
const catalog = {
  "name": "Avery Dennison (Oegstgeest)",
  "origin": [
    91029,
    464935
  ],
  "groundOffsetMetres": 0,
  "replacesBuildings": [
    "NL.IMBAG.Pand.0579100000012463"
  ],
  "description": "Kantoor langs de A44 met een onregelmatige driehoekige plattegrond, lagere entree en een terugliggende bovenbouw.",
  "realWorld": {
    "groundNapM": 0.63
  },
  "sources": [
    "https://www.breeam.nl/projecten/avery-dennison-17994",
    "https://paulderuiter.nl/en/projects/avery-dennison",
    "https://www.ahn.nl/dataroom",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0579100000012463"
  ]
};
await writeLandmark({slug,base,nodes,catalog:{...catalog,xAxis}});
