import { prism, rect, union, writeLandmark, circle, spire, hull } from './efteling-kit.mjs';
const slug = 'sint-martinuskerk-utrecht';
const angle = 2.1 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const base = -0.65;
const z = nap => nap - 4.19;

function roof(outline, planeGroups) {
  return planeGroups.flatMap(group => typeof group[0] === 'number' ? [group] : group)
    .reduce((solid,[a,b,c]) => {
      const length = Math.hypot(a,b,1);
      return solid.trimByPlane([a/length,b/length,-1/length],-z(c)/length);
    },prism(outline,base,z(84)));
}
const ridgeY = (y,h,s) => [[0,s,h-s*y],[0,-s,h+s*y]];
const ridgeX = (x,h,s) => [[s,0,h-s*x],[-s,0,h+s*x]];
function turret(centre,radius,shoulder,tip,n,phase,bottom) {
  const shape = circle(centre,radius,n,phase);
  return union([prism(shape,bottom === undefined ? base : z(bottom),z(shoulder+.02)),
    spire(centre,radius-.015,z(shoulder),z(tip),n,phase)]);
}
function niche([x,y],[nx,ny],width,sill,spring,tip,depth) {
  const half=width/2;
  const profile=[[-half,sill],[half,sill],[half,spring],[0,tip],[-half,spring]];
  const section=(offset,raise)=>profile.map(([along,h])=>[
    x+nx*offset-ny*along,y+ny*offset+nx*along,z(h<spring?h:h+raise)]);
  return hull([...section(-depth,0),...section(.32,depth+.44)]);
}

const nave = roof(rect(-25.5,-4.4,20.8,6.1), [ridgeY(0.9,28.7,1.33)]);
const west = roof([[-30,-0.5],[-20.8,2],[-16.1,-11.4],[-10.6,-11.3],[-9,-8.6],[-9,10.8],[-17,13.4],[-24,11.8],[-28,12.35]], [ridgeY(1.0,28.65,0.87), [1.4,0,66.4]]);
const aisles = [
  roof(rect(-17,5.9,18.55,10.55), [[0,-1.05,27.0]]),
  roof(rect(-11,-9.12,17,-4.0), [[0,0.99,23.0]]),
  roof(rect(8,-10.16,17,-7.95), [[0,0.72,22.0]]),
  roof(rect(-27.7,8.0,-19.9,12.2), [[0,-0.6,21.8]]),
];
const crossing = turret([-13.25,1.15],4.0,31.0,47.97,8,Math.PI/8);
const facadeTower = turret([17.1,-5.45],2.25,25.9,35.53,8,Math.PI/8);
const front = roof(rect(18.6,-3.9,21.40,5.55), [ridgeY(0.85,29.3,1.80)]);
const braces = [-7.4,-2.9,2.9,8.45,14.4].flatMap(x => [
  roof(rect(x-.52,10.25,x+.52,11.45),[[0,-1.1,29.1]]),
  roof(rect(x-.48,-10.02,x+.48,-8.8),[[0,.96,24.4]]),
]);
const relief = [
  niche([21.4,0.9],[1,0],4.4,13.3,20,25.6,.57),
  niche([21.4,0.9],[1,0],2.9,4.35,8.1,11.0,.62),
  ...[-6.2,-.4,5.4,11.2,15.2].map(x => niche([x,10.55],[0,1],1.7,8.9,14.0,16.3,.35)),
];
const parts = [nave,west,...aisles,crossing,facadeTower,front,...braces];
const building = union(parts).subtract(union(relief));

const closed = building.simplify(.00015);
if (closed.status() !== 'NoError' || closed.decompose().length !== 1) {
  throw new Error(JSON.stringify({status:closed.status(),parts:closed.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const catalog = {
  "name": "Sint-Martinuskerk (Utrecht)",
  "origin": [
    136814,
    454981
  ],
  "groundOffsetMetres": 0,
  "groundSamplePoints": [
    [
      24,
      -4
    ],
    [
      24,
      1
    ],
    [
      24,
      6
    ]
  ],
  "replacesBuildings": [
    "NL.IMBAG.Pand.0344100000003044"
  ],
  "description": "Voormalige neogotische kerk met een hoge vieringtoren, minder hoge geveltoren en een lang schip.",
  "realWorld": {
    "groundNapM": 4.19
  },
  "sources": [
    "https://www.monumenten.nl/monument/36590",
    "https://commons.wikimedia.org/wiki/Category:Sint-Martinuskerk_(Utrecht)",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0344100000003044",
    "https://www.ahn.nl/ahn-viewer"
  ]
};
await writeLandmark({slug,base,nodes:[['building:kerk',closed]],catalog:{...catalog,xAxis}});
