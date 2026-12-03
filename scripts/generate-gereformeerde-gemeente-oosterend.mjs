import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

// De grondcontour volgt BAG. LoD2.2 en AHN geven de dakvlakken in NAP.
// De voor- en zijgevels zijn uitgewerkt aan de hand van schuine foto’s.
const slug = 'gereformeerde-gemeente-oosterend';
const origin = [120440,566496];
const angle = 16.5829 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.071;
const base = -.72;
const z = nap => nap - groundNap;
const outline = [
  [-8.83,7.84],[-8.85,.85],[-8.56,.85],[-8.55,-1.51],[-8.95,-1.52],[-8.93,-8.61],
  [8.91,-8.55],[8.89,-1.46],[8.49,-1.46],[8.49,.68],[8.89,.68],[8.91,7.78],
];
const footprint = prism(outline,base,z(12));

function roofed([x0,y0,x1,y1],planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },footprint.intersect(box(x0,y0,base-.12,x1,y1,z(12))));
}

// Het schoolgebouw heeft twee topgevels. Het dak van de jongere zaal heeft aan de oostzijde een schild.
const oldHall = roofed([-8.91,-.61,8.94,7.91], [[-.0044,-.7538,12.3269],[.0082,.7684,6.0185]]);
const eastHip = [-1.0014,.0107,15.7868];
const newHall = roofed([-9,-8.68,8.98,-.53], [[.0068,.7514,13.205],[-.0071,-.7394,5.6059],eastHip]);
const connection = [
  roofed([-8.66,-1.74,8.73,.91], [[-.0121,.0467,5.2494]]),
  roofed([-6.54,-2.83,-3.25,2.60], [[.0108,.0254,7.9943]]),
];

// De openingen worden als steunvrije ondiepe nissen in de gevel gesneden.
function opening([x,y],[nx,ny],width,sill,head,depth=.34,arched=false) {
  const w=width/2;
  const shape=arched
    ? [[-w,sill],[w,sill],[w,head-.37],[.54*w,head-.10],[0,head],[-.54*w,head-.10],[-w,head-.37]]
    : [[-w,sill],[w,sill],[w,head],[-w,head]];
  return hull([-depth,.35].flatMap(d=>shape.map(([u,nap],i)=>[
    x+nx*d-ny*u,y+ny*d+nx*u,z(nap+(i>=2?1.20*d:0)),
  ])));
}

const recesses = [
  opening([-8.84,4.26],[-1,0],1.90,2.95,6.53,.39,true),
  opening([-8.84,1.98],[-1,0],.89,2.84,4.93),
  opening([-8.84,6.43],[-1,0],.89,2.84,4.93),
  opening([-8.84,4.27],[-1,0],.77,8.05,8.82,.29),
  opening([-8.94,-6.85],[-1,0],1.24,2.74,4.76),
  opening([-8.94,-3.30],[-1,0],1.24,2.74,4.76),
  opening([-8.94,-5.13],[-1,0],.91,6.51,7.86,.32),
  opening([-8.55,-.26],[-1,0],1.67,1.87,4.93,.36),
  opening([-5.25,7.83],[0,1],1.42,1.99,4.44),
  opening([-5.54,-8.61],[0,-1],1.54,2.83,4.83,.29),
  opening([-2.29,-8.59],[0,-1],1.10,1.85,4.67,.37),
  opening([4.99,-8.57],[0,-1],1.04,2.85,4.77,.31),
];

for (const x of [-2.83,-.65,1.60,3.83,6.08]) {
  const y=7.84-(x+8.83)*.06/17.74;
  recesses.push(opening([x,y],[0,1],1.18,2.72,5.27,.33,true));
}

// Korte, brede dakdoorvoeren zoals zichtbaar op de schuine foto’s en in AHN.
const vent = (x,y,from,to) => hull([
  ...ring3(circle([x,y],.46,8,0),z(from)),
  ...ring3(circle([x,y],.49,8,0),z(to)),
]);
const fittings = [vent(-4.95,-4.33,8.14,9.91),vent(-4.97,4.01,8.24,9.69)];

const walls = union([
  prism(outline,base,z(3.50)),oldHall,newHall,...connection,...fittings,
]);
const landmark = walls.subtract(union(recesses));
const parts=landmark.decompose();
if (landmark.status()!=='NoError'||parts.length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({g:landmark.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(landmark,base);
if (steep.length) throw Error(JSON.stringify(steep));

await writeLandmark({
  slug, base, nodes: [['building:kerk',landmark]],
  catalog: {
    name: 'Gereformeerde Gemeente (Oosterend)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-11,-9],[-11,-6],[-11,-3],[-11,0],[-11,3],[-11,6],[-11,9],[-7,10],[-3,10],[1,10],
      [5,10],[9,9],[10,.06],[9,-10],[5,-10],[1,-10],[-3,-10],[-7,-10]],
    replacesBuildings: ['NL.IMBAG.Pand.0448100000004859'],
    description: 'Voormalige dorpsschool met een tweede vrijwel gelijke kerkzaal, twee parallelle kappen en een middenverbinding.',
    realWorld: {
      construction: '1865; als kerk in gebruik vanaf 1970; uitbreiding in 2016', bagFootprintM2:288.08,
      groundNapM:groundNap, churchRoofRidgesNapM:[9.22,9.38], roofVentTopNapM:9.91,
    },
    sources: [
      'https://www.texel.nl/wp-content/uploads/2023/12/Kerkpaspoorten-Gemeente-Texel.pdf#page=7',
      'https://www.gergeminfo.nl/nieuwsberichten/oosterend-texel-herdenkt-50-jarig-bestaan',
      'https://www.gergeminfo.nl/gemeenten/oosterend-texel',
      'https://www.texel.net/nl/onderneming/gereformeerde-gemeente/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0448100000004859',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
