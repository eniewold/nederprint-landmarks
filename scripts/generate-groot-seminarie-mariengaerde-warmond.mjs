import { prism, rect, union, writeLandmark, circle, spire, hull, ring3 } from './efteling-kit.mjs';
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

// Het uurwerk, de opengewerkte klokverdieping als blind reliëf en de slanke spits
// van de hoofdtoren zijn van elkaar gescheiden. Het AHN6-maximum bepaalt de top.
const crownBase=[-12.80,.70];
const towerFoot=rect(-14.59,-1.02,-11.03,2.45);
const lantern = [
  prism(towerFoot,z(14.70),z(23.74)),
  hull([...ring3(rect(-14.34,-.81,-11.20,2.27),z(23.36)),
    ...ring3(rect(-14.54,-1.03,-11.06,2.42),z(23.86))]),
  prism(circle(crownBase,1.28,8,Math.PI/8),z(23.71),z(26.63)),
  spire(crownBase,1.23,z(26.55),z(34.96),8,Math.PI/8),
];
const turrets = [
  ...lantern,
  turret([-24.68,-47.18],1.52,22.28,27.78,8,Math.PI/8,11.8),
];
function dormer(x,y,sign,eave,peak) {
  const wallY=y+sign*.91;
  return hull([...ring3(rect(x-1.03,Math.min(y-.54,wallY),x+1.03,Math.max(y+.54,wallY)),z(eave-.63)),
    ...ring3(rect(x-1.03,Math.min(y-.5,wallY),x+1.03,Math.max(y+.5,wallY)),z(eave+.59)),
    [x,y-sign*.51,z(peak)],[x,wallY,z(peak-.20)]]);
}
const dormers=[
  ...[-18,-11,-4,4,11,18].map(y=>dormer(3.13,y,1,15.77,17.38)),
  ...[-42,-35,-28].map(y=>dormer(2.42,y,1,15.45,17.08)),
  ...[26.0,32.4,39.0,45.1].map(y=>dormer(2.55,y,1,15.77,17.53)),
  ...[-35.9,-29.3].map(x=>dormer(x,3.54,1,16.44,17.99)),
];
const hippedDormers=[[-8.35,51.58],[.42,51.30],[8.93,51.56],[-12.6,-53.9],[-3.9,-54.1],[6.4,-53.7]]
  .map(([x,y])=>dormer(x,y,Math.sign(y),15.43,17.32));
const relief = [
  ...[-42,-36.6,-31.2,-25.7].map(x=>niche([x,12.18],[0,1],1.55,6.2,11.4,13.5,.42)),
  ...[-17.9,-12.1,-6.0,0,6,12.02,18].flatMap(y=>
    [2.78,6.63,10.11].map(h=>niche([7.7,y],[1,0],1.73,h,h+1.87,h+2.10,.42))),
  ...[-43,-37,-31,-25,26,32,38,44].flatMap(y=>
    [2.74,6.05,9.55].map(h=>niche([y>0?6.68:6.78,y],[1,0],1.61,h,h+1.79,h+2.04,.43))),
  niche([7.71,0],[1,0],2.76,.91,4.82,5.76,.54),
  niche([-11.03,.7],[1,0],1.28,20.10,21.48,22.27,.41),
  niche([-11.58,.72],[1,0],1.0,24.28,25.39,25.90,.35),
];
const all=union([front,northWing,southWing,...pavilions,...rows,chapel,link,...turrets,...dormers,...hippedDormers])
  .subtract(union(relief));
const building=union(all.decompose().filter(part=>part.volume()>2.4));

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
    "https://www.ahn.nl/dataroom"
  ]
};
await writeLandmark({slug,base,nodes:[['building:seminarie',closed]],catalog:{...catalog,xAxis}});
