import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

// De lokale x-as loopt van het westportaal naar de oostgevel.
// Alle dak- en gevelpeilen hieronder staan in meters NAP.
const slug='hervormde-kerk-sint-maarten';
const origin=[110121,528588];
const angle=-14.6848*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.472;
const base=-.70;
const z=nap=>nap-groundNap;
const floor=groundNap+base;
const rect=(west,south,east,north)=>[[west,south],[east,south],[east,north],[west,north]];
const loft=sections=>hull(sections.flatMap(([poly,level])=>ring3(poly,z(level))));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(25)));
}

const naveRoof=[
  [.023,1.36,11.06],
  [.022,-1.37,11.83],
];
const nave=roofed([[-2.25,-3.58],[9.34,-3.58],[9.34,3.44],[-2.32,3.45]],naveRoof);

function gable(west,east,south,north) {
  const parapet=roofed(rect(west,south,east,north),naveRoof.map(([a,b,c])=>[a,b,c+.32]));
  const corners=[south,north-.49].map(y=>box(west,y,base,east,y+.49,z(y<0?6.96:7.81)));
  return union([parapet,...corners]);
}
const westGable=gable(-2.39,-1.95,-3.55,3.43);
const eastGable=gable(8.97,9.37,-3.56,3.43);
const frontPier=box(-2.49,-1.46,base,-2.07,1.36,z(10.49));
const entrance=roofed([[-4.86,-1.35],[-2.03,-1.34],[-2.03,.93],[-4.86,.94]],
  [[.0097,-.0017,5.3543]]);
const lodge=roofed([[-9.08,-2.92],[-4.61,-2.92],[-4.68,2.89],[-9.08,2.89]],[
  [.0058,1.3248,8.1323],
  [1.2589,.0071,14.9617],
  [-1.1229,.0291,-.1845],
  [-.0265,-1.2926,7.2517],
]);

const turretBody=loft([
  [rect(-2.05,-1.14,.04,1.16),8.83],
  [rect(-2.47,-1.57,.43,1.62),9.41],
  [rect(-2.47,-1.57,.43,1.62),13.40],
]);
const eave=loft([
  [rect(-2.45,-1.55,.41,1.60),13.14],
  [rect(-2.64,-1.75,.61,1.80),13.40],
  [rect(-2.64,-1.75,.61,1.80),13.57],
]);
const tip=[-1.03,.03];
const octagon=(rx,ry)=>circle(tip,1,8,Math.PI/8).map(([x,y])=>[
  tip[0]+(x-tip[0])*rx,tip[1]+(y-tip[1])*ry,
]);
const flaredSkirt=loft([
  [rect(-2.63,-1.74,.60,1.79),13.52],
  [octagon(1.47,1.57),14.36],
]);
const spire=loft([
  [octagon(1.48,1.58),14.32],
  [octagon(.85,.89),16.63],
  [octagon(.31,.34),19.16],
  [[tip],20.12],
]);

function facade(x,y,nx,ny) {
  return (u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];
}

function opening(project,width,sill,shoulder,head,depth) {
  const w=width/2;
  const rise=head-shoulder;
  const profile=[[-w,sill],[w,sill],[w,shoulder],[.85*w,shoulder+.53*rise],
    [.50*w,shoulder+.87*rise],[0,head],[-.50*w,shoulder+.87*rise],
    [-.85*w,shoulder+.53*rise],[-w,shoulder]];
  return hull([-depth,.44].flatMap(d=>profile.map(([u,nap],i)=>[
    ...project(u,d),z(nap+(i>=2?1.15*d:0)),
  ])));
}

function oculus(project,rx,ry,nap,depth) {
  return hull([-depth,.42].flatMap(d=>Array.from({length:12},(_,i)=>{
    const angle=i*Math.PI/6;
    return [...project(rx*Math.cos(angle),d),
      z(nap+ry*Math.sin(angle)+1.15*d*Math.max(0,Math.sin(angle)))];
  })));
}

const niches=[
  ...[1.79,6.53].flatMap(x=>[
    opening(facade(x,-3.57,0,-1),1.58,2.79,5.12,5.85,.38),
    opening(facade(x,3.44,0,1),1.57,2.89,5.38,6.08,.38),
  ]),
  oculus(facade(-2.49,-.05,-1,0),.48,.49,9.16,.33),
  ...[-2.36,2.27].map(y=>oculus(facade(-2.39,y,-1,0),.46,.46,5.49,.32)),
  opening(facade(-9.08,-.03,-1,0),.97,1.96,2.84,3.35,.27),
  opening(facade(-7.23,-2.92,0,-1),.98,2.06,2.99,3.31,.27),
  opening(facade(-3.55,-1.35,0,-1),1.01,1.63,3.38,3.65,.34),
  opening(facade(-1.03,-1.57,0,-1),.96,11.82,12.66,13.01,.36),
  opening(facade(-1.03,1.62,0,1),.96,11.82,12.66,13.01,.36),
  oculus(facade(-2.47,.05,-1,0),.53,.53,12.36,.27),
];

const silhouette=union([nave,westGable,eastGable,frontPier,entrance,lodge,turretBody,eave,flaredSkirt,spire]);
const landmark=silhouette.subtract(union(niches));
const parts=landmark.decompose();
if (landmark.status()!=='NoError'||parts.length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({g:landmark.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(landmark,base);
if (steep.length) throw Error(JSON.stringify(steep));

await writeLandmark({
  slug, base, nodes:[['building:kerk',landmark]],
  catalog:{
    name:'Hervormde Kerk (Sint Maarten)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-10.5,-4],[-10.5,0],[-10.5,4],[-8,4.6],[-5,4.6],[-3,4.8],[0,4.85],
      [3,4.85],[6,4.8],[9,4.9],[10.7,3],[10.7,0],[10.7,-3.5],[9,-5],[6,-5],[3,-5],
      [0,-5],[-3,-4.7],[-6,-4.2],[-8,-4.2]],
    replacesBuildings:['NL.IMBAG.Pand.0395100000000623'],
    description:'Zaalkerk van Eenigenburg met hoofdvolume onder zadeldak, westelijk aanbouwtje onder schilddak en houten dakruiter met slanke leien spits.',
    realWorld:{
      nationalMonuments:[33623], construction:'1792', bagFootprintM2:112.60,
      groundNapM:groundNap, churchRoofRidgeNapM:11.44, roofTurretTipNapM:20.12,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/33623',
      'https://www.openmonumentendag.nl/monument/hervormde-kerk-eenigenburg/',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Eenigenburg)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0395100000000623',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
