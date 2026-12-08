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

const group = footprint(groups[0][2],22.45);
const cuts = [
  prism(rect(-33,-17.4,-26.2,17.3),z(4.0),z(24)),
  prism(rect(-24.4,-29,21.5,-23.7),z(4.0),z(24)),
  prism(rect(24.8,-13.7,32,14.8),z(4.0),z(24)),
  prism(rect(-17.3,-13.0,14.5,12.7),z(20.1),z(24)),
];
const additions = [
  group.subtract(union(cuts)),
  prism(rect(-18.1,12.05,-5.7,16.9),z(21.9),z(24.0)),
  prism(rect(9.7,-19.1,19.5,-13.0),z(21.9),z(23.9)),
];
const nodes = [['building:kantoor',union([volumes[0][1],...additions]).simplify(.0002)]];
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
    "https://www.ahn.nl/ahn-viewer",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0579100000016390"
  ]
};
await writeLandmark({slug,base,nodes,catalog:{...catalog,xAxis}});
