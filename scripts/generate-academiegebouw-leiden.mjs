import { prism, rect, union, writeLandmark, circle, spire, hull } from './efteling-kit.mjs';
const slug = 'academiegebouw-leiden';
const angle = 14.2 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const base = -0.6;
const z = nap => nap - 0.81;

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

const chapel = roof(rect(2.40,-39.24,14.79,-6.38), [ridgeX(9.2,20.12,1.07)]);
const rapenburg = roof(rect(2.30,1.25,15.12,42.15), [ridgeX(10.4,17.37,.78)]);
const west = roof([[-20.25,-38.45],[-7.0,-38.45],[-7.0,-7],[-11.12,-6.6],[-11.12,1.3],[-19.45,2],[-19.18,-25.5]], [ridgeX(-16.2,13.2,.53)]);
const halls = [
  roof(rect(-19.85,-39.15,3.05,-30.2),[ridgeY(-34.4,17.70,.96)]),
  roof(rect(-9.0,-32.0,2.75,-7.0), [[0,0,12.1]]),
  roof(rect(-19.2,1.27,3,12.1),[ridgeY(7.1,12.5,.55)]),
  roof(rect(-22.2,10.25,-11.28,26.12),[ridgeX(-14.6,11.6,.64)]),
  roof(rect(-1.6,13.05,3.2,42.27),[ridgeX(2.77,14.4,.51)]),
];
const tower = turret([9.20,-8.87],1.58,25.5,32.96,8,Math.PI/8,17.4);
const gables = [[-34,18.2],[-8.75,18.0],[6.02,16.9],[14.5,16.5],[20.0,17.0],[30.4,18.4]]
  .map(([y,peak]) => roof(rect(13.71,y-2.95,15.12,y+2.95), [ridgeY(y,peak,1.37)]));
const cuts = [-31.0,-25.6,-20.3,-14.9].map(y =>
  niche([14.79,y],[1,0],1.78,4.20,11.17,13.53,.39));
const building = union([chapel,rapenburg,west,...halls,tower,...gables]).subtract(union(cuts));

const closed = building.simplify(.00015);
if (closed.status() !== 'NoError' || closed.decompose().length !== 1) {
  throw new Error(JSON.stringify({status:closed.status(),parts:closed.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const catalog = {
  "name": "Academiegebouw (Leiden)",
  "origin": [
    93281,
    463609
  ],
  "groundOffsetMetres": 0,
  "groundSamplePoints": [
    [
      16,
      -23
    ],
    [
      17,
      -16
    ],
    [
      17,
      -3
    ],
    [
      17,
      18
    ]
  ],
  "replacesBuildings": [
    "NL.IMBAG.Pand.0546100000040599"
  ],
  "description": "Leids Academiegebouw in de voormalige kloosterkapel van de Witte Nonnen, met dakruiter en hofvleugels.",
  "realWorld": {
    "groundNapM": 0.81
  },
  "sources": [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/25503",
    "https://www.omdleiden.nl/omd-monument/05-academiegebouw/",
    "https://commons.wikimedia.org/wiki/Category:Exterior_of_Academiegebouw_(Leiden)_at_canal_side",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000040599",
    "https://www.ahn.nl/ahn-viewer"
  ]
};
await writeLandmark({slug,base,nodes:[['building:academiegebouw',closed]],catalog:{...catalog,xAxis}});
