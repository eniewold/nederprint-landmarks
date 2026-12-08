import { prism, rect, union, writeLandmark, circle, spire, hull } from './efteling-kit.mjs';
const slug = 'groot-seminarie-mariengaerde-warmond';
const angle = -37.1 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const base = -0.66;
const z = nap => nap - 0.75;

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

const front = roof(rect(-9.2,-20.6,7.7,22.1), [ridgeX(-.5,17.24,.42)]);
const northWing = roof(rect(-11.82,21.4,6.68,49.05), [ridgeX(-1.1,17.16,.45)]);
const southWing = roof(rect(-6.58,-47.6,6.78,-20.25), [ridgeX(-.2,17.05,.64)]);
const pavilions = [
  roof(rect(-13.42,48.73,17.1,59.56),[ridgeY(54.18,18.44,.76),[.94,0,28.25],[-.94,0,33.2]]),
  roof(rect(-24.95,-58.72,16.95,-46.82),[ridgeY(-52.72,17.33,.68),[.76,0,34],[-.76,0,29.2]]),
];
const rows = [
  roof(rect(-22.73,-21.24,-6.52,-10.45), [ridgeY(-16.3,17.53,.66)]),
  roof(rect(-22.68,10.25,-8.96,22.12), [ridgeY(16.2,17.75,.69)]),
];
const chapel = roof([[-60.77,-3.08],[-55.5,-8.38],[-50.25,-8.38],[-50.25,-9.48],[-47.7,-10.2],
 [-22.46,-10.12],[-22.46,12.2],[-43.8,12.2],[-44.65,10.68],[-55.37,9.9],[-60.77,4.36]],
 [ridgeY(.76,18.9,1.11), [1.18,0,87.6]]);
const link = roof(rect(-23.1,-7.2,-8.9,9.85),[ridgeY(.84,16.70,.33)]);
const turrets = [
  turret([-13.55,.75],1.45,19.7,24.64,8,Math.PI/8,13.1),
  turret([-24.03,-47.35],1.32,18.9,24.17,8,Math.PI/8,12.9),
];
const relief = [-42,-36.6,-31.2,-25.7].map(x =>
  niche([x,12.18],[0,1],1.55,6.2,11.4,13.5,.42));
const building = union([front,northWing,southWing,...pavilions,...rows,chapel,link,...turrets]).subtract(union(relief));

const closed = building.simplify(.00015);
if (closed.status() !== 'NoError' || closed.decompose().length !== 1) {
  throw new Error(JSON.stringify({status:closed.status(),parts:closed.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const catalog = {
  "name": "Groot Seminarie Mariëngaerde (Warmond)",
  "origin": [
    94366,
    468292
  ],
  "groundOffsetMetres": 0,
  "groundSamplePoints": [
    [
      10,
      -14
    ],
    [
      12,
      3
    ],
    [
      12,
      15
    ],
    [
      11,
      28
    ]
  ],
  "replacesBuildings": [
    "NL.IMBAG.Pand.1525100000000018"
  ],
  "description": "Voormalig Theologicum van het Groot Seminarie Warmond met lange vleugels, achterliggende kapel en torentjes.",
  "realWorld": {
    "groundNapM": 0.75
  },
  "sources": [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/38285",
    "https://www.horsman.nl/projecten/mariengaerde/",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1525100000000018",
    "https://www.ahn.nl/ahn-viewer"
  ]
};
await writeLandmark({slug,base,nodes:[['building:seminarie',closed]],catalog:{...catalog,xAxis}});
