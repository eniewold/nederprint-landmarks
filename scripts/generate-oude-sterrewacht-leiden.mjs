import { prism, rect, union, writeLandmark, hull, dome, circle, ring3 } from './efteling-kit.mjs';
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
  observatoryDome([-.35,7.14],4.0,18.5,22.61),
  observatoryDome([-.16,-9.1],2.48,15.05,17.84),
  observatoryDome([-8.67,-2.43],2.40,16.25,18.83),
  observatoryDome([9.16,-2.10],2.43,16.30,18.87),
];
// Uitgesproken plinten, pilasters en ondiepe schuiframen aan beide zijden.
const windowCuts=[];
for(const [x0,x1,y,sign,h] of [
  [-43.1,-21.8,10.10,1,11.05],[21.8,43.2,10.28,1,11.20],
  [-43.0,-37.4,-9.30,-1,10.40],[-28.05,-21.7,-8.92,-1,10.65],
  [21.64,43.35,-6.05,-1,10.6],[-20.9,-10.65,-3.95,-1,8.48],[10.63,21.27,-3.88,-1,8.48],
]) {
  const count=Math.floor((x1-x0)/4.1);
  for(let i=0;i<count;i++){
    const x=x0+(x1-x0)*(i+.5)/count;
    windowCuts.push(niche([x,y],[0,sign],1.46,4.6,h-1.6,h-1.18,.43));
    if(h>9.6) windowCuts.push(niche([x,y],[0,sign],1.50,h-2.15,h-1.34,h-1.05,.34));
  }
}
for(const x of [-8.37,-4.83,0,4.83,8.37]){
  windowCuts.push(niche([x,10.89],[0,1],1.57,5.25,8.1,8.67,.43));
  windowCuts.push(niche([x,10.91],[0,1],1.65,10.08,12.00,12.55,.37));
}
function fascia(x0,x1,y,sign,bottom,top){
  const inner=y-.20*sign;
  const lower=y+.04*sign, outer=y+.59*sign;
  const line=(y0,y1)=>rect(x0,Math.min(y0,y1),x1,Math.max(y0,y1));
  return hull([...ring3(line(inner,lower),z(bottom)),...ring3(line(inner,outer),z(top))]);
}
const cornices=[
  fascia(-10.28,10.4,10.9,1,13.92,14.61),
  fascia(-7.52,7.50,-6.87,-1,13.85,14.58),
  fascia(-43.64,-21.58,10.10,1,11.66,12.25),
  fascia(21.54,43.58,10.28,1,11.04,11.72),
];
const pilasters=[-10.08,-7.2,-2.36,2.38,7.3,10.12].map(x=>
  prism(rect(x-.28,10.70,x+.28,11.28),base,z(14.55)));
const slots=[
  niche([-.38,10.99],[0,1],1.09,19.7,21.0,21.52,.38),
  niche([-8.67,-4.77],[0,-1],.97,16.3,17.1,17.58,.33),
  niche([9.16,-4.45],[0,-1],.97,16.35,17.16,17.61,.33),
];
const masonry=union([centre,mainFront,...wings,...domes]).subtract(union([...windowCuts,...slots]));
const building=union([masonry,...cornices,...pilasters]);

const westPlan=[[-37.55,25.81],[-39.46,27.63],[-42.2,27.64],[-44.05,25.67],
  [-44.05,23.13],[-42.13,21.34],[-39.54,21.38],[-37.6,23.3]];
const eastPlan=[[61.93,20.45],[61.55,21.93],[60.63,23.15],[59.32,23.93],[57.81,24.16],
  [56.33,23.8],[55.09,22.9],[54.28,21.61],[54.04,19.89],[54.54,18.26],
  [55.52,17.12],[56.85,16.42],[58.35,16.27],[59.79,16.69],[60.96,17.6],[61.69,18.82]];
function pavilion(footprint,centre,radius,spring,apex,n) {
  const vault=[[radius,z(spring-.05)],[radius*.96,z(spring+(apex-spring)*.22)],
    [radius*.76,z(spring+(apex-spring)*.61)],[radius*.43,z(spring+(apex-spring)*.89)],[.19,z(apex)]];
  return union([prism(footprint,base,z(spring)),dome(centre,vault,n)]);
}
const westDome=pavilion(westPlan,[-40.82,24.51],2.96,10.77,14.03,24);
const eastDome=pavilion(eastPlan,[57.98,20.21],3.71,10.66,13.88,32);

const closed = union(building.decompose().filter(part=>part.volume()>0)).simplify(.00015);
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
    "NL.IMBAG.Pand.0546100000040183", "NL.IMBAG.Pand.0546100000047550", "NL.IMBAG.Pand.0546100000047728"
  ],
  "description": "Hoofdgebouw van de Oude Sterrewacht aan de Witte Singel, met vier dakkoepels, twee zijvleugels en twee afzonderlijke waarneempaviljoens.",
  "realWorld": {
    "groundNapM": 2.43
  },
  "sources": [
    "https://monumentenregister.cultureelerfgoed.nl/monumenten/24978",
    "https://werkgroepleidsesterrewacht.nl/sterrewacht/",
    "https://commons.wikimedia.org/wiki/Category:Main_building_of_Old_Observatory,_Leiden",
    "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000040183",
    "https://www.ahn.nl/dataroom"
  ]
};
await writeLandmark({slug,base,nodes:[['building:sterrewacht',closed],['building:westelijke-waarneemkoepel',westDome],['building:oostelijke-waarneemkoepel',eastDome]],catalog:{...catalog,xAxis}});
