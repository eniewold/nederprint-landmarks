import { prism, rect, CrossSection, Manifold, union, writeLandmark } from './efteling-kit.mjs';

const spec = {"slug":"the-finch-oegstgeest","ground":0.56,"base":-0.65};
const data = {
  origin: [90970,464866],
  angle: -30.6,
  main: [
    ["finch", 5.2, [[[35.05,42.25],[-19.24,42.22],[-19.24,-47.92],[0.36,-47.84],[9.29,-10]]], [
      [[0.000771,-0.000461,25.284],[[[22.82,17.46],[16.83,5.32],[7.61,5.14],[7.68,14.48],[8.84,13.74],[9.51,16.41],[22.17,16.5]]]],
      [[-0.000295,-0.000067,29.793],[[[-19.09,19.53],[-19.24,18.5],[-19.13,42.23],[34.99,42.14],[22.17,16.5],[9.12,16.41],[7.69,16.05],[7.61,5.14],[16.83,5.32],[9.28,-9.99],[0.36,-47.84],[-19.24,-47.91],[-19.24,3.29],[-4.39,3.53],[-4.53,19.31]],[[-16.06,21.68],[21.63,21.57],[30.27,39.13],[-16.08,39.09]],[[-16.03,-45.01],[-2.06,-45.06],[5.64,-11.87],[-16.03,-11.79]],[[-11.59,-6.6],[-6.73,-7.21],[-5.5,-3.54],[-11.46,-3.7]]]],
      [[-0.001701,0.002772,34.746],[[[-16.03,-11.79],[5.64,-11.87],[-2.06,-45.06],[-16.03,-45.01]]]],
      [[-0.001628,-0.003674,16.29],[[[-11.22,7.68],[-19.24,5.7],[-19.24,14.99],[-18.97,15.99],[-11.23,15.47]]]],
      [[0.003906,-0.00404,20.744],[[[-8.05,5.03],[-19.24,4.75],[-19.24,5.7],[-11.22,7.68],[-11.23,15.47],[-18.97,15.99],[-19.24,14.99],[-19.24,17.43],[-8.19,16.87]]]],
      [[-0.000614,-0.006283,34.872],[[[-16.08,39.09],[30.27,39.13],[21.63,21.57],[-16.06,21.68]]]],
      [[0.002447,-0.00213,25.197],[[[-4.53,19.31],[-4.39,3.53],[-19.24,3.29],[-19.24,4.75],[-8.05,5.03],[-8.19,16.87],[-19.24,17.43],[-19.09,19.53]]]],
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

const walls=longWalls(groups[0][2][0],12);
const glassLevels=[4.45,8.35,12.26,16.17,20.06,23.96,27.87].map(h=>[h,h+2.07]);
const bands=walls.flatMap(([a,b])=>glassLevels.flatMap(([low,high])=>facadeRow(a,b,low,high,8.75,7.28,.43,2.1)));
const lobby=walls.filter(([a,b])=>Math.min(a[1],b[1])< -40).flatMap(([a,b])=>
  facadeRow(a,b,1.05,3.05,5.1,3.18,.79,2.0));
const frontTerraces=[
  prism(rect(-19.42,5.12,-12.1,15.9),z(20.8),z(31.3)),
  prism(rect(-19.42,3.75,-8.8,17.4),z(25.4),z(31.3)),
];
const refined=surfaceOnly(volumes[0][1].subtract(union([...bands,...lobby,...frontTerraces])));
const nodes=[['building:kantoor',refined]];
const catalog = {
  "name": "The Finch (Oegstgeest)",
  "origin": [
    90970,
    464866
  ],
  "groundOffsetMetres": 0,
  "replacesBuildings": [
    "NL.IMBAG.Pand.0579100000014999"
  ],
  "description": "Kantoorcomplex aan de Willem Einthovenstraat met twee hogere eindvolumes en een lager middendeel.",
  "realWorld": {
    "groundNapM": 0.56
  },
  "sources": [
    "https://www.fundainbusiness.nl/kantoor/oegstgeest/object-43941931-willem-einthovenstraat-13/print/",
    "https://leidenbioscienceparkprojects.nl/en/projects/the-finch/",
    "https://www.theurbanjungleproject.com/nl/projecten/the-finch-oegstgeest-majestueuze-bomen-decoreren-de-balkons-van-dit-gloednieuwe-kantoorgebouw/",
    "https://www.ahn.nl/dataroom",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0579100000014999"
  ]
};
await writeLandmark({slug,base,nodes,catalog:{...catalog,xAxis}});
