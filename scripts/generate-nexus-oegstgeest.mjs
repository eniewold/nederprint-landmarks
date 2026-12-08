import { prism, rect, CrossSection, Manifold, union, writeLandmark } from './efteling-kit.mjs';

const spec = {"slug":"nexus-oegstgeest","ground":0.67,"base":-0.65};
const data = {
  origin: [90988,465040],
  angle: -30.6,
  main: [
    ["nexus", 3.8, [[[-32.18,17.46],[-32.18,-17.57],[-28.59,-17.57],[-28.55,-27.83],[23.35,-27.83],[23.4,-14.83],[29.38,-15.14],[29.37,24.08],[-28.57,24.09],[-28.59,17.45]]], [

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
const groups = data.main;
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
function surfaceOnly(solid) {
  return union(solid.decompose().filter(part=>part.volume()>0)).simplify(.0002);
}

// Vier bouwlagen boven een sokkel, met een hoger middendeel aan de straatkant.
const sockel=footprint(groups[0][2],4.65);
const plan=groups[0][2];
const body=footprint(plan,21.40);
const setbacks=[
  prism(rect(-34,-26.4,-28.08,23.64),z(5.15),z(24.39)),
  prism(rect(-29.2,-28.5,23.85,-23.25),z(4.4),z(24.39)),
  prism(rect(24.3,-17.4,31,13.55),z(4.55),z(24.39)),
];
const crowns=[
  prism(rect(-16.9,-22.0,17.8,-13.1),z(20.9),z(24.05)),
  prism(rect(-26.1,-10.7,-20.56,14.15),z(20.8),z(23.96)),
  prism(rect(19.15,-3.18,26.4,13.5),z(20.82),z(23.92)),
  prism(rect(-2.2,-6.8,10.4,-1.7),z(20.78),z(23.6)),
];
const perimeter=[
  [[-28.08,-23.25],[23.35,-23.25]],
  [[23.34,-13.05],[24.3,13.1]],
  [[29.36,24.08],[-28.56,24.08]],
  [[-28.08,20.32],[-28.08,-23.24]],
];
const glazing=perimeter.flatMap(([a,b])=>[6.15,10.05,13.95,17.85]
  .flatMap(low=>facadeRow(a,b,low,low+2.18,4.62,3.32,.56)));
const recessed=body.subtract(union(setbacks));
const refined=surfaceOnly(union([sockel,recessed,...crowns]).subtract(union(glazing)));
const nodes=[['building:kantoor',refined]];
const catalog = {
  "name": "NeXus (Oegstgeest)",
  "origin": [
    90988,
    465040
  ],
  "groundOffsetMetres": 0,
  "replacesBuildings": [
    "NL.IMBAG.Pand.0579100000016390"
  ],
  "description": "NeXus Labs & Offices met vier bouwlagen, een parkeersokkel, terugliggende gevelzones en technische dakopbouwen.",
  "realWorld": {
    "groundNapM": 0.67
  },
  "sources": [
    "https://www.duravermeer.nl/projecten/nexus",
    "https://leidenbioscienceparkprojects.nl/bouwprojecten/nexus/",
    "https://facedo.nl/portfolio-item/nexus/",
    "https://www.ahn.nl/dataroom",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0579100000016390"
  ]
};
await writeLandmark({slug,base,nodes,catalog:{...catalog,xAxis}});
