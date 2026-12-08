import { CrossSection, Manifold, union, writeLandmark } from './efteling-kit.mjs';

const spec = {"slug":"hilton-garden-inn-oegstgeest","ground":0.62,"base":-0.55};
const data = {
  origin: [91089,465035],
  angle: -30.6,
  main: [
    ["hilton", 4, [[[9.2,44.53],[-6.64,39.58],[-4.86,34.11],[-6.97,33.43],[-7.33,34.53],[-10.69,33.45],[-10.33,32.35],[-33.91,25.08],[-33.57,-8.86],[-26.57,-8.76],[-26.56,-13.55],[-2.7,-13.52],[-0.78,-11.37],[3.85,-9.88],[2.8,-13.52],[10.57,-13.51],[15.33,-28.75],[31.07,-23.49]],[[-9.69,-9.38],[-17.24,-8.91],[-16.79,0.27],[-13.12,1.41]]], [
      [[-0.000718,0.006478,11.798],[[[-17.25,-8.9],[-16.67,-12.32],[-22.74,-12.06],[-22.79,-5.64],[-17.05,-4.95]]]],
      [[0.005697,0.001017,25.609],[[[18.36,16.03],[20.38,9.76],[16.5,8.43],[15.96,9.73],[14.98,9.75],[15.56,10.69],[14.98,12.08],[10.35,9.75],[8.94,11.19],[8.66,12.13],[12.97,12.46],[13.17,12.92],[12.75,14.26],[13.9,14.05]]]],
      [[0.243478,0.006728,6.842],[[[-8.1,-8.69],[-4.44,-8.45],[-3.47,-13.52],[-16.53,-13.53],[-17.08,-8.91],[-9.69,-9.37],[-10.53,-6.75],[-8.53,-7.31]]]],
      [[0.003114,-0.000651,9.219],[[[-4.26,19.89],[-9.31,18.99],[-13.69,17.03],[-16.91,14.94],[-17.12,-4.95],[-22.79,-5.64],[-22.73,-13.54],[-26.57,-13.54],[-26.57,-8.75],[-33.57,-8.85],[-33.91,25.08],[-10.34,32.35],[-10.69,33.45],[-7.33,34.53],[-6.98,33.44],[-6.57,33.57],[-2.84,21.85],[-3.55,21.54]]]],
      [[0.013631,-0.049191,27.817],[[[2.62,3.68],[20.38,9.76],[29.98,-20.09],[14.15,-24.98],[10.56,-13.5],[8.13,-13.51]],[[9.78,-3.76],[14.61,-2],[13.8,0.53],[8.64,-1.18]]]],
      [[-0.000555,-0.000717,24.72],[[[18.36,16.03],[13.9,14.05],[12.75,14.26],[13.17,12.92],[12.97,12.46],[8.66,12.13],[8.94,11.19],[11.31,8.53],[13.6,9.17],[12.69,10.93],[14.98,12.08],[15.56,10.69],[14.98,9.75],[15.96,9.73],[16.5,8.43],[2.62,3.68],[-6.57,33.57],[-4.86,34.11],[-6.64,39.59],[9.2,44.54]],[[1.26,30.44],[-1.1,29.64],[0.07,25.07],[1.36,23.32],[4.12,24.13]]]],
      [[-0.011044,-0.003542,6.014],[[[8.13,-13.51],[2.8,-13.51],[3.85,-9.88],[-0.78,-11.37],[-2.7,-13.52],[-3.47,-13.52],[-4.44,-8.45],[-8.1,-8.69],[-12.74,6.15],[-17,6.1],[-16.91,14.94],[-15.73,15.69],[-15.53,15.07],[-16.09,14.27],[-14.89,13.03],[-12.45,13.95],[-13.1,15.57],[-13.29,17.23],[-9.31,18.99],[-4.26,19.89],[-3.55,21.54],[-2.84,21.85],[-2.33,20.23],[-2.66,20.17]]]],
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

const roofVolume=volumes[0][1];
// Alleen de hoge buitenwanden krijgen de kamertraveeën van het hotel.
const rooms=longWalls(groups[0][2][0],28).flatMap(([a,b])=>
  [5.8,9.0,12.25,15.46,18.75,22.0,25.25].flatMap(low=>facadeRow(a,b,low,low+1.52,3.35,1.52,.47)));
const shortWall=longWalls(groups[0][2][0],15).filter(([a,b])=>Math.abs(a[0]-b[0])>13&&Math.max(a[1],b[1])<1.5);
const lobby=shortWall.flatMap(([a,b])=>facadeRow(a,b,1.09,4.76,3.1,2.0,.62));
const refined=surfaceOnly(roofVolume.subtract(union([...rooms,...lobby])));
const nodes=[['building:hotel',refined]];
const catalog = {
  "name": "Hilton Garden Inn (Oegstgeest)",
  "origin": [
    91089,
    465035
  ],
  "groundOffsetMetres": 0,
  "replacesBuildings": [
    "NL.IMBAG.Pand.0579100000011804"
  ],
  "description": "Hotelgebouw naast CORPUS, met een laag ontvangstvolume en twee hogere hotelvleugels.",
  "realWorld": {
    "groundNapM": 0.62
  },
  "sources": [
    "https://corpuscongresscentre.nl/ons-verhaal/",
    "https://corpuscongresscentre.nl/wp-content/uploads/2025/06/NL-Brochure-2025-def.pdf",
    "https://www.ahn.nl/dataroom",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0579100000011804"
  ]
};
await writeLandmark({slug,base,nodes,catalog:{...catalog,xAxis}});
