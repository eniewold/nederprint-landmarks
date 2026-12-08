import { prism, rect, union, writeLandmark, hull, dome, circle, box } from './efteling-kit.mjs';
const slug = 'kasteel-oud-poelgeest';
const angle = -35.4 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const base = -0.6;
const z = nap => nap - 0.86;

function roof(outline, planeGroups) {
  return planeGroups.flatMap(group => typeof group[0] === 'number' ? [group] : group)
    .reduce((solid,[a,b,c]) => {
      const length = Math.hypot(a,b,1);
      return solid.trimByPlane([a/length,b/length,-1/length],-z(c)/length);
    },prism(outline,base,z(84)));
}
const ridgeY = (y,h,s) => [[0,s,h-s*y],[0,-s,h+s*y]];
const ridgeX = (x,h,s) => [[s,0,h-s*x],[-s,0,h+s*x]];
function niche([x,y],[nx,ny],width,sill,spring,tip,depth) {
  const half=width/2;
  const profile=[[-half,sill],[half,sill],[half,spring],[0,tip],[-half,spring]];
  const section=(offset,raise)=>profile.map(([along,h])=>[
    x+nx*offset-ny*along,y+ny*offset+nx*along,z(h<spring?h:h+raise)]);
  return hull([...section(-depth,0),...section(.32,depth+.44)]);
}

const main = roof(rect(-5.65,-2.42,10.62,14.26), [ridgeY(6.08,19.5,1.12), [.88,0,19.3], [-.91,0,26.9]]);
const wings = [
  roof(rect(-9.29,-6.0,2.11,1.14),[ridgeY(-2.44,18.55,1.32),[1.1,0,23.1]]),
  roof(rect(-9.06,11.16,2.45,18.40),[ridgeY(14.68,18.50,1.25),[1.1,0,23.2]]),
  roof(rect(4.5,-.62,11.75,12.45), [[0,0,12.95]]),
];
function tower(centre,top) {
  const r=1.80;
  const deck=top-6.7;
  const spindle=[[r,z(deck)], [r*.9,z(deck+.6)],[r*.94,z(deck+1.8)],
    [r*.72,z(deck+3.0)],[r*.39,z(deck+4.3)],[r*.27,z(deck+5.25)],[r*.24,z(top)]];
  return union([prism(circle(centre,r,16),base,z(deck+.2)),dome(centre,spindle,24)]);
}
const entrance = roof(rect(-6.48,3.1,-5.2,8.8),[ridgeY(5.96,14.35,.76)]);
const steps = [
  box(-7.3,3.65,base,-5.35,8.28,z(2.73)),
  box(-8.14,4.0,base,-6.45,7.96,z(1.98)),
];
const relief = [-3.6,14.3].flatMap(y => [5.4,9.18].map(h =>
  niche([-9.15,y],[-1,0],1.44,h,h+2.0,h+2.3,.35)));
const building = union([main,...wings,tower([3.62,12.72],23.48),tower([3.11,-.52],22.26),entrance,...steps]).subtract(union(relief));

const closed = building.simplify(.00015);
if (closed.status() !== 'NoError' || closed.decompose().length !== 1) {
  throw new Error(JSON.stringify({status:closed.status(),parts:closed.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const catalog = {
  "name": "Kasteel Oud-Poelgeest (Oegstgeest)",
  "origin": [
    93279,
    466099
  ],
  "groundOffsetMetres": 0,
  "groundSamplePoints": [
    [
      -13,
      0
    ],
    [
      -12,
      6
    ],
    [
      -12,
      12
    ],
    [
      -12,
      17
    ]
  ],
  "replacesBuildings": [
    "NL.IMBAG.Pand.0579100000000864"
  ],
  "description": "Classicistisch landhuis Oud-Poelgeest met steile middenkap, ingangspartij en twee torentjes met peervormige spitsen.",
  "realWorld": {
    "groundNapM": 0.86
  },
  "sources": [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/515703",
    "https://www.oegstgeest.nl/inwoners/recreatie-sport-en-cultuur/recreatiegebieden/landgoed-oud-poelgeest",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0579100000000864",
    "https://www.ahn.nl/ahn-viewer"
  ]
};
await writeLandmark({slug,base,nodes:[['building:kasteel',closed]],catalog:{...catalog,xAxis}});
