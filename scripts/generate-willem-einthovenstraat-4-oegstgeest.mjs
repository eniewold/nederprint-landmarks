import { prism, rect, CrossSection, Manifold, union, writeLandmark } from './efteling-kit.mjs';

const spec = {"slug":"willem-einthovenstraat-4-oegstgeest","ground":0.59,"base":-0.55};
const data = {
  origin: [91023,465099],
  angle: -30.6,
  main: [
    ["bioscience4", 4.15, [[[28.66,28.33],[-28.26,9.97],[-28.3,-29.13],[28.71,-29.12],[23.37,-12.49],[28.69,-10.68]]], [
      [[-0.015851,-0.015757,19.551],[[[20.73,-16.7],[20.73,-20.24],[4.52,-20.14],[4.36,-16.07],[16.76,-14.24],[16.66,-15.45],[17.7,-16.16]]]],
      [[0.010341,0.00149,20.246],[[[-5.34,1.86],[-5.33,1.43],[-6.62,0.17],[-7.46,1.22],[-15.12,-1.06],[-15.34,2.3],[-6.36,5.09],[-4.75,2.03]]]],
      [[0.000545,0.000113,17.228],[[[16.76,6.88],[22.57,-10.98],[28.44,-10.76],[23.37,-12.48],[28.67,-28.98],[-28.3,-29.03],[-28.27,9.81],[28.59,28.32],[28.67,10.63]],[[4.36,-16.07],[4.52,-20.14],[20.73,-20.24],[20.73,-16.7],[17.7,-16.16],[16.66,-15.45],[16.76,-14.24]],[[17.83,-12.43],[12.5,5.44],[-17.89,-4.35],[-15.46,-12.48]],[[-1.9,3.07],[10.34,6.06],[10.52,7.78],[11.51,8.61],[12.56,8.29],[13.97,10.21],[12.56,11.3],[12.35,11.13],[12.24,13.26],[-3.54,7.96]],[[-6.36,5.09],[-15.34,2.3],[-15.28,1.29],[-19.25,-0.05],[-19.4,-1.11],[-15.16,-0.48],[-15.12,-1.06],[-7.46,1.22],[-6.62,0.17],[-5.33,1.43],[-5.34,1.86],[-4.75,2.03]],[[-5.06,-18.14],[-5.44,-14.95],[-18.24,-15.76],[-18.49,-16.96],[-15.45,-16.98],[-15.83,-17.84]],[[-24.67,-12.91],[-18.73,-12.24],[-19.21,-7.58],[-22.18,-6.93],[-22.34,-0.71],[-24.28,-0.89],[-24.19,-8.09],[-25.46,-8.14],[-25.6,-15.44],[-24.72,-15.57]]]],
      [[-0.002186,-0.001151,4.344],[[[28.67,10.63],[28.69,-10.68],[22.57,-10.98],[22.15,-9.68],[24.07,-8.03],[20.22,2.74],[17.97,3.15],[16.76,6.88]]]],
      [[-0.005874,-0.005501,20.194],[[[-1.9,3.07],[-3.54,7.96],[12.24,13.26],[12.49,8.31],[11.51,8.61],[10.52,7.78],[10.34,6.06]]]],
      [[0.001261,-0.000741,17.854],[[[12.5,5.44],[17.83,-12.43],[-15.46,-12.48],[-17.89,-4.35]]]],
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

const levels=[[5.1,7.66],[9.3,11.78],[13.2,15.66]];
const ribbon=longWalls(groups[0][2][0],23).flatMap(([a,b])=>faceBand(a,b,levels,.62,1.52));
const entrance=faceBand([28.64,11.45],[28.64,25.43],[[1.5,4.35]],.77,1.8);
// Het glazen atrium ligt terug achter de twee lichte gevelvleugels.
const valley=[[9.57,-1.44],[24.71,-8.95],[26.36,-7.10],[15.35,2.84],[23.63,9.75],
  [21.58,13.56],[9.06,6.14],[0.12,3.52],[.56,.16]];
const glass=prism(valley,z(15.7),z(18.07));
const seams=[
  prism([[7.3,-.13],[23.6,-7.31],[24.01,-6.49],[7.72,.80]],z(17.92),z(18.42)),
  prism([[7.66,4.59],[20.80,11.55],[21.21,10.66],[8.04,3.75]],z(17.92),z(18.42)),
];
const shape=union([volumes[0][1],glass,...seams]);
const refined=surfaceOnly(shape.subtract(union([...ribbon,...entrance])));
const nodes=[['building:bedrijfsgebouw',refined]];
const catalog = {
  "name": "Bedrijfsgebouw Willem Einthovenstraat 4 (Oegstgeest)",
  "origin": [
    91023,
    465099
  ],
  "groundOffsetMetres": 0,
  "replacesBuildings": [
    "NL.IMBAG.Pand.0579100000014812"
  ],
  "description": "Bedrijfsgebouw aan de Willem Einthovenstraat met terugliggende entree en gescheiden dakopbouwen.",
  "realWorld": {
    "groundNapM": 0.59
  },
  "sources": [
    "https://zoek.officielebekendmakingen.nl/gmb-2020-26291.html",
    "https://www.ectorhoogstad.com/nl/project/iff-leiden",
    "https://www.ahn.nl/dataroom",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0579100000014812"
  ]
};
await writeLandmark({slug,base,nodes,catalog:{...catalog,xAxis}});
