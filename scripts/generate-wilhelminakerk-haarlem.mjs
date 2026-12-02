// Wilhelminakerk, sinds 2025 Stadshartkerk. De kruisende dakvlakken
// komen samen bij de lage vieringruiter. De hoge toren staat aan de straat.
import { box, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'wilhelminakerk-haarlem';
const origin = [103647,488328];
const angle = 96 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.64;
const base = -.54;
const z = nap => nap-groundNap;
const outline = [
  [13.61,13.43],[8.77,13.42],[8.71,12.81],[-4.72,12.90],[-4.67,12.51],[-8.52,12.28],
  [-8.40,1.70],[-13.93,1.73],[-13.86,-4.43],[-13.04,-4.34],[-12.86,-10.12],
  [7.24,-14.93],[12.28,-.73],[12.76,-.65],[13.31,3.16],[12.98,8.56],[13.70,8.63],
];
const footprint = prism(outline,base,z(44));
function roof(bounds,planes) {
  const [x0,y0,x1,y1]=bounds;
  return planes.reduce((mesh,[a,b,c])=>{
    const len=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/len,b/len,-1/len],-z(c)/len);
  },footprint.intersect(box(x0,y0,base-.12,x1,y1,z(44))));
}
const west = roof([-5.34,1.90,9.20,13.51],[
  [-1.222,-.004,24.045],[1.225,.028,18.415],
]);
const east = roof([-5.45,-10.13,10.18,2.25],[
  [-1.213,-.025,23.992],[1.21,-.004,18.436],
]);
const south = roof([-10.22,-7.12,2.59,9.66],[
  [-.021,-1.240,24.027],[-.010,1.236,20.615],
]);
const north = roof([2.12,-6.99,13.33,9.09],[
  [.013,-1.237,24.103],[.017,1.246,20.391],
]);
const lowRoofs = [
  roof([-14.10,-11.22,-8.19,-2.07],[[-.010,-.002,9.40]]),
  roof([-14.05,-2.79,-8.13,1.82],[[-.025,-.039,7.667]]),
  roof([-8.48,-12.17,-4.01,-5.95],[[.027,.026,10.614]]),
  roof([-4.13,-14.87,8.99,-9.62],[[.008,.029,13.472],[-1.082,.423,23.932],[1.159,.028,15.186]]),
  roof([-8.59,9.20,-4.96,12.57],[[.281,-1.883,36.926],[.227,1.755,-2.616],[-1.581,-.068,4.994]]),
];

const tower = roof([8.52,8.32,13.82,13.59],[[0,0,27.56]]);
const towerRing = (dx,dy,h)=>ring3(rect(11.04-dx,11.02-dy,11.04+dx,11.02+dy),z(h));
const cornice = hull([
  ...towerRing(2.19,2.15,26.68), ...towerRing(2.77,2.68,27.48), ...towerRing(2.67,2.59,27.89),
]);
const spire = hull([
  ...towerRing(2.67,2.56,27.81),...towerRing(1.31,1.28,33.09),[11.08,11.12,z(38.47)],
]);

const crossing = hull([
  ...ring3(rect(.82,.19,3.55,2.73),z(20.13)),
  ...ring3(rect(1.14,.42,3.24,2.50),z(23.04)),[2.26,1.46,z(25.98)],
]);
const buttresses = [-4.62,8.69].map(x=>hull([
  ...ring3(rect(x-.28,12.54,x+.26,13.15),base),
  ...ring3(rect(x-.26,12.64,x+.25,13.05),z(9.65)),
  ...ring3(rect(x-.22,12.53,x+.20,12.78),z(14.20)),
]));

function arch(width,sill,head,rise,depth,project,pointed=false) {
  const half=width/2;
  const outline=pointed
    ? [[-half,sill],[half,sill],[half,head-rise],[.62*half,head-.44*rise],[0,head],[-.62*half,head-.44*rise],[-half,head-rise]]
    : [[-half,sill],[half,sill],...Array.from({length:11},(_,i)=>{
      const a=i*Math.PI/10;
      return [half*Math.cos(a),head-rise+rise*Math.sin(a)];
    })];
  const ring=(d,drop)=>outline.map(([u,lev],i)=>[...project(u,d),z(lev-(i>=2?drop:0))]);
  return hull([...ring(.64,-.83),...ring(-depth,depth+.22)]);
}

const front=(x,y)=>(u,d)=>[x+u,y+d];
const doorCuts = [
  arch(2.95,1.95,5.75,1.25,.51,front(1.68,12.85)),
  arch(1.87,1.89,4.76,.86,.46,front(11.17,13.43)),
  arch(1.57,1.92,4.57,.79,.43,front(-6.87,12.40)),
];
const windowGrp = [-1.13,-.25,.63,1.51,2.39,3.27,4.15].map((x,i)=>
  arch(.67,8.13,14.22-Math.abs(i-3)*.51,.64,.40,front(x,12.88),true)
);

const towerCuts = [-.61,0,.61].flatMap(d=>[
  arch(.45,8.48,10.77,.25,.29,front(11.10+d,13.43)),
  arch(.44,17.92,20.12,.24,.31,front(11.10+d,13.43)),
  arch(.40,17.96,20.16,.22,.33,(u,v)=>[13.64+v,11.03+d+u]),
]);
const clock = hull([
  ...ring3(rect(10.27,13.27,11.83,13.38),z(22.29)),
  ...ring3(rect(10.23,13.28,11.94,13.66),z(22.84)),
  ...ring3(rect(10.23,13.28,11.94,13.66),z(24.18)),
]);
const steepleDormer = hull([
  ...ring3(rect(10.51,11.82,11.62,12.33),z(32.45)),
  ...ring3(rect(10.45,11.66,11.66,12.63),z(32.88)),
  [11.04,12.40,z(34.15)],[11.03,11.68,z(34.29)],
]);
const church = union([
  prism(outline,base,z(7.78)),west,east,south,north,...lowRoofs,tower,cornice,spire,crossing,
  ...buttresses,clock,steepleDormer,
]).subtract(union([...doorCuts,...windowGrp,...towerCuts]));
const parts=church.decompose();
if (church.status() !== 'NoError' || church.genus() !== 0 || parts.length !== 1) {
  throw new Error(JSON.stringify({g:church.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(church,base);
if (steep.length) throw new Error(JSON.stringify(steep));

await writeLandmark({
  slug, base, nodes: [['building:kerk',church]],
  catalog: {
    name: 'Wilhelminakerk (Haarlem)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[8.9,14.7],[5.3,14.5],[1.6,14.46],[-2.8,14.6],[-6.3,14.64],[-10,9],
      [-15,-4],[-14,-9],[-6,-15],[0,-16],[7.2,-16.4],[10,-12],[14,-3],[15,6],[15,11]],
    replacesBuildings: ['NL.IMBAG.Pand.0392100000037678'],
    description: 'Kruiskerk van A. de Maaker, met een hoge hoektoren aan de Gedempte Oude Gracht, een kleine vieringtoren en een groot geleed spitsboogvenster.',
    realWorld: {construction:'1919–1921',groundNapM:groundNap,spireNapM:38.47,flècheNapM:25.98,bagFootprintM2:584.69},
    sources: [
      'https://www.stadshartkerkhaarlem.nl/',
      'https://commons.wikimedia.org/wiki/Category:Wilhelminakerk,_Haarlem',
      'https://rondje-om-de-kerk.blogspot.com/2026/07/wilhelminakerk-haarlem.html',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0071.php',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000037678',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
