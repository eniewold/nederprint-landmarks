import { circle, hull, ring3, CrossSection, Manifold, union, writeLandmark } from './efteling-kit.mjs';

const spec = {"slug":"corpus-oegstgeest","ground":0.65,"base":-0.6};
const data = {
  origin: [91124,465106],
  angle: -12.8,
  main: [
    ["corpus", 5.5, [[[-12.72,-21.23],[16.86,-21.21],[17.15,-0.53],[21.02,-0.53],[21,32.49],[-20.45,32.57],[-31.08,-0.56],[-9.5,-0.6],[-9.48,-1.67],[-10.48,-2.16],[-10.78,-3.01],[-10.48,-3.85],[-9.48,-4.34],[-9.49,-5.46],[-12.72,-5.46]]], [
      [[0.009659,-0.004723,18.515],[[[-17.08,24.1],[-17.04,6.84],[-26.2,10.1],[-21.4,24.17]]]],
      [[-0.00139,0.00776,8.182],[[[5.99,-15.53],[8.09,-20.01],[7.11,-21.21],[-12.73,-21.22],[-12.72,-15.34]]]],
      [[-0.001196,-0.003148,33.287],[[[-12.72,-5.45],[-9.49,-5.46],[-9.49,-4.34],[-10.32,-4.01],[-10.78,-3],[-10.48,-2.16],[-9.49,-1.67],[-9.5,-0.59],[-12.31,-0.59],[-12.24,4.74],[-12.86,5.53],[-12.23,5.67],[-12.18,9.3],[18.15,-0.52],[17.15,-0.52],[17.16,-14.87],[16.86,-14.87],[16.86,-15.26],[13.91,-15.21],[12.95,-13.86],[12.79,-12.98],[10.68,-12.34],[8.84,-13.1],[7.92,-16.42],[6.28,-16.14],[5.99,-15.53],[-12.72,-15.34]]]],
      [[-0.006643,-0.006897,8.589],[[[-15.4,-0.58],[-31.08,-0.56],[-28.92,6.2],[-15.09,1.59]]]],
      [[-0.000589,-0.002321,15.765],[[[18.15,-0.52],[16.61,0],[16.59,0.74],[20.19,0.9],[19.73,3.75],[14,0.84],[-12.18,9.3],[-12.23,5.67],[-12.86,5.53],[-12.24,4.74],[-12.31,-0.59],[-15.4,-0.58],[-15.09,1.59],[-28.92,6.2],[-20.45,32.58],[20.99,32.45],[21.02,-0.52]],[[5.9,22.79],[9.09,22.51],[8.98,28.3],[5.86,28.3]],[[-21.4,24.17],[-26.2,10.1],[-17.04,6.84],[-17.08,24.1]]]],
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

// Facetvlakken van de zittende figuur. De voeten liggen aan de A44-zijde.
function sculpt(sections) {
  return hull(sections.flatMap(([height,x,y,rx,ry]) => ring3(
    circle([0,0],1,10,Math.PI/10).map(([a,b]) => [x+a*rx,y+b*ry]), z(height))));
}
const thighs = [-2.2,2.2].map(shift => sculpt([
  [0.2,18.75,-19.7+shift,2.53,1.58],
  [5.0,18.10,-19.57+shift,2.20,1.58],
  [10.4,17.90,-19.25+shift,2.62,1.93],
  [13.4,14.95,-18.48+shift,4.14,2.10],
  [14.9,11.38,-17.87+shift,3.8,2.22],
]));
const hips = sculpt([[0.2,10.9,-17.8,4.0,3.9],[8.0,10.67,-17.8,4.88,4.07],
  [13.8,10.02,-17.13,5.75,4.32],[15.65,9.87,-16.70,5.2,4.65]]);
const torso = sculpt([[13.2,9.86,-16.57,5.2,4.31],[19.9,8.94,-16.08,4.36,4.16],
  [25.9,8.33,-16.40,4.66,4.14],[28.7,8.62,-15.58,2.80,2.70]]);
const shoulders = sculpt([[17,9.0,-17.17,4.75,3.49],
  [22.1,8.52,-17.14,4.34,4.46],[26.55,8.53,-16.45,3.30,4.55]]);
const head = sculpt([[26.25,8.75,-16.25,2.12,2.19],[29.6,9.18,-16.70,2.39,2.43],
  [31.5,9.36,-16.96,2.79,2.50],[34.13,8.75,-16.45,2.73,2.52],[35.75,8.30,-16.22,1.34,1.50]]);
const brow = sculpt([[29.93,10.96,-18.57,1.18,.92],[32.6,11.62,-17.88,.84,.83],
  [33.82,10.12,-17.18,1.28,1.28]]);
const additions = [...thighs,hips,torso,shoulders,head,brow];
const museum = union([volumes[0][1],...additions]).simplify(.0002);
const outer = union(museum.decompose().filter(part => part.volume() > 0));
const nodes = [['building:museum',outer]];
const catalog = {
  "name": "CORPUS (Oegstgeest)",
  "origin": [
    91124,
    465106
  ],
  "groundOffsetMetres": 0,
  "replacesBuildings": [
    "NL.IMBAG.Pand.0579100000000056"
  ],
  "description": "Museum en congrescentrum met de zittende CorTen-figuur van ongeveer 35 m op de hoek van het glazen hoofdgebouw.",
  "realWorld": {
    "groundNapM": 0.65
  },
  "sources": [
    "https://corpuscongresscentre.nl/ons-verhaal/",
    "https://imdbv.nl/storage/files/bouwwereld-2008-07-corpus.pdf",
    "https://www.ahn.nl/ahn-viewer",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0579100000000056"
  ]
};
await writeLandmark({slug,base,nodes,catalog:{...catalog,xAxis}});
