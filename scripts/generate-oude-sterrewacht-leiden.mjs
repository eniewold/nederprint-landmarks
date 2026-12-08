import { prism, rect, union, writeLandmark, hull, dome, circle } from './efteling-kit.mjs';
const slug = 'oude-sterrewacht-leiden';
const angle = -0.9 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const base = -0.58;
const z = nap => nap - 2.43;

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

const centre = roof([[-10.35,-4],[-7.6,-4],[-7.6,-6.9],[-2.15,-6.9],[-2.15,-11],[2.15,-11],[2.15,-6.9],[7.56,-6.9],[7.56,-4],[10.48,-4],[10.48,10.9],[-10.35,10.9]], [[0,0,14.55]]);
const mainFront = roof(rect(-4.2,10.65,4.3,12.0), [ridgeX(.05,16.3,.40)]);
const wings = [
  roof([[-43.7,-9.3],[-37.35,-9.3],[-36.9,-6.5],[-28.05,-6.5],[-28.05,-9.0],[-21.45,-8.9],[-21.45,10.1],[-43.7,10.1]], [ridgeY(1,14.6,.27),[.47,0,32.8],[-.47,0,3.8]]),
  roof([[21.42,-6.05],[43.72,-6.05],[43.72,-.3],[45.56,1.7],[45.56,3],[43.72,4.5],[43.72,10.28],[21.42,10.28]], [ridgeY(1.9,13.95,.28),[.47,0,5.6],[-.47,0,32.9]]),
  roof(rect(-21.7,-3.95,-10.1,3.32), [ridgeY(-.1,10.85,.29)]),
  roof(rect(10.2,-3.88,21.7,3.37), [ridgeY(-.1,10.85,.29)]),
];
function observatoryDome(centre,radius,spring,apex) {
  const shape = [[radius,z(spring)],[.98*radius,z(spring+(apex-spring)*.22)],
    [.83*radius,z(spring+(apex-spring)*.56)],[.55*radius,z(spring+(apex-spring)*.83)],[.15*radius,z(apex)]];
  return union([prism(circle(centre,radius,32),z(10),z(spring+.1)), dome(centre,shape,32)]);
}
const domes = [
  observatoryDome([-.35,7.14],4.0,18.5,22.59),
  observatoryDome([-.16,-9.1],2.48,15.05,17.8),
  observatoryDome([-8.67,-2.43],2.40,16.25,18.78),
  observatoryDome([9.16,-2.10],2.43,16.30,18.81),
];
const windowCuts = [-38,-33,-28,26,31,36,41].map(x =>
  niche([x,x<0?10.10:10.28],[0,1],1.38,4.5,9.0,10.1,.30));
const building = union([centre,mainFront,...wings,...domes]).subtract(union(windowCuts));

const closed = building.simplify(.00015);
if (closed.status() !== 'NoError' || closed.decompose().length !== 1) {
  throw new Error(JSON.stringify({status:closed.status(),parts:closed.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const catalog = {
  "name": "Oude Sterrewacht (Leiden)",
  "origin": [
    93182,
    463347
  ],
  "groundOffsetMetres": 0,
  "groundSamplePoints": [
    [
      -23,
      -10
    ],
    [
      0,
      14
    ],
    [
      14,
      9
    ],
    [
      24,
      -9
    ]
  ],
  "replacesBuildings": [
    "NL.IMBAG.Pand.0546100000040183"
  ],
  "description": "Hoofdgebouw van de Oude Sterrewacht aan de Witte Singel, met vier koepels en twee zijvleugels.",
  "realWorld": {
    "groundNapM": 2.43
  },
  "sources": [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/24978",
    "https://werkgroepleidsesterrewacht.nl/sterrewacht/",
    "https://commons.wikimedia.org/wiki/Category:Main_building_of_Old_Observatory,_Leiden",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000040183",
    "https://www.ahn.nl/ahn-viewer"
  ]
};
await writeLandmark({slug,base,nodes:[['building:sterrewacht',closed]],catalog:{...catalog,xAxis}});
