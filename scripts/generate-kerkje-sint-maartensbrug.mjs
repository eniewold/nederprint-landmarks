// Kerkje aan de Grote Sloot in Sint Maartensbrug.
import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='kerkje-sint-maartensbrug';
const origin=[110576,532982];
const angle=-26.19*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.88;
const base=-1.05;
const z=nap=>nap-groundNap;
const churchPlan=[
  [-11.26,-6.73],[10.93,-6.73],[10.93,5.16],[-6.37,5.12],[-6.37,4.90],[-11.26,4.90],
];
const longitudinal=[[-.002,1.269,15.451],[.022,-1.268,13.696]];
function roof(plan,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const length=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/length,b/length,-1/length],-z(c)/length);
  },prism(plan,base,z(25)));
}
const hall=roof(churchPlan,[...longitudinal,[1.211,.016,18.038]]);
const frontGable=roof(rect(10.49,-6.74,11.06,5.14),longitudinal.map(([a,b,c])=>[a,b,c+.22]));

function square(x,y,hx,hy,height) {
  return ring3(rect(x-hx,y-hy,x+hx,y+hy),z(height));
}
function octave(x,y,hx,hy,corner,height) {
  return ring3([
    [x+hx,y+hy-corner],[x+hx-corner,y+hy],[x-hx+corner,y+hy],[x-hx,y+hy-corner],
    [x-hx,y-hy+corner],[x-hx+corner,y-hy],[x+hx-corner,y-hy],[x+hx,y-hy+corner],
  ],z(height));
}
const tx=9.57,ty=-.74;
const belfry=hull([
  ...square(tx,ty,1.12,1.11,12.58),...square(tx,ty,1.10,1.07,14.23),
  ...square(tx,ty,1.06,1.04,17.13),
]);
function torus(height,extension) {
  return hull([
    ...square(tx,ty,1.04,1.03,height-extension-.12),
    ...square(tx,ty,1.10+extension,1.08+extension,height),
    ...square(tx,ty,1.10+extension,1.08+extension,height+.16),
  ]);
}
const spire=hull([
  ...octave(tx,ty,.82,.83,.26,17.28),...octave(tx,ty,.39,.39,.14,19.93),
  [9.51,-.66,z(21.86)],
]);
function facade(x,y,nx,ny) {
  return (u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
}
const pediments=[];
for (const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]) {
  const at=facade(tx+1.05*nx,ty+1.04*ny,nx,ny);
  const section=(d,w,h)=>[[...at(-w,d),z(h)],[...at(w,d),z(h)]];
  pediments.push(hull([
    ...section(-.24,.97,16.98),...section(.12,1.12,17.25),...section(-.58,1.05,17.28),
    [...at(.01,.06),z(18.14)],[...at(.01,-.74),z(18.15)],
  ]));
}
const pilasters=[];
for (const [x,h] of [[-8.28,6.70],[-5.20,6.72],[-2.09,6.73],[.98,6.73],[4.12,6.74],[7.24,6.75]]) {
  const y= x < -6.37 ? 4.89 : 5.14;
  for (const [cy,side] of [[-6.70,-1],[y,1]]) {
    pilasters.push(hull([
      ...square(x,cy,.43,.27,groundNap+base),...square(x,cy+side*.01,.42,.26,h),
    ]));
  }
}
for (const [y,h] of [[-6.37,7.53],[-3.73,10.43],[2.65,10.47],[4.84,7.70]]) {
  pilasters.push(hull([
    ...square(10.82,y,.29,.43,groundNap+base),...square(10.82,y,.29,.41,h-.43),
    ...square(10.76,y,.24,.31,h),
  ]));
}

function arched(at,width,sill,spring,rise,depth) {
  const radius=width/2;
  const outline=[[-radius,sill],[radius,sill],...Array.from({length:7},(_,i)=>[
    radius*Math.cos(i*Math.PI/6),spring+rise*Math.sin(i*Math.PI/6),
  ])];
  const section=(d,drop)=>outline.map(([u,h],i)=>
    [...at(u,d),z(h-(i>=2 ? drop : 0))],
  );
  return hull([...section(.35,-.42),...section(-depth,depth+.13)]);
}
function orb(at,width,height,depth) {
  return hull([.28,-depth].flatMap(d=>Array.from({length:16},(_,i)=>{
    const angle=i*Math.PI/8;
    return [...at(width/2*Math.cos(angle),d),
      z(height+width/2*Math.sin(angle)-(d<0 ? depth+.43 : 0))];
  })));
}
function squareRecess(at,width,sill,head,depth) {
  const section=(d,drop)=>[
    [...at(-width/2,d),z(sill)],[...at(width/2,d),z(sill)],
    [...at(width/2,d),z(head-drop)],[...at(-width/2,d),z(head-drop)],
  ];
  return hull([...section(.31,-.34),...section(-depth,depth+.13)]);
}
const front=facade(11.06,-.73,1,0);
const recesses=[
  arched(front,2.01,1.37,3.55,.61,.53),
  arched(front,2.52,4.62,9.30,1.23,.53),
  orb(front,.98,12.59,.41),
  arched(facade(11.06,-4.75,1,0),1.31,4.23,7.00,.68,.44),
  arched(facade(11.06,3.33,1,0),1.31,4.20,7.01,.67,.44),
  squareRecess(facade(-9.75,-6.73,0,-1),1.17,1.65,3.57,.35),
  squareRecess(facade(-9.68,-6.73,0,-1),.98,4.62,6.22,.32),
  squareRecess(facade(-11.26,-3.15,-1,0),1.09,1.78,3.61,.34),
  squareRecess(facade(-11.26,1.38,-1,0),1.11,1.74,3.62,.35),
];
for (const x of [-6.76,-3.66,-.56,2.56,5.66,8.75]) {
  recesses.push(arched(facade(x,-6.73,0,-1),1.53,3.05,5.44,.74,.43));
  recesses.push(arched(facade(x,x < -6.37 ? 4.90 : 5.15,0,1),1.52,3.08,5.45,.74,.43));
}
for (const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]) {
  const at=facade(tx+nx*1.07,ty+ny*1.05,nx,ny);
  for (const u of [-.47,.47]) recesses.push(arched((v,d)=>at(u+v,d),.71,15.82,16.25,.25,.20));
  recesses.push(orb(at,.87,14.82,.33));
}

const body=union([
  hall,frontGable,belfry,torus(15.60,.14),torus(17.16,.19),spire,...pediments,...pilasters,
]).subtract(union(recesses));
const parts=body.decompose();
if(body.status()!=='NoError'||body.genus()!==0||parts.length!==1){
  throw new Error(JSON.stringify({
    genus:body.genus(),parts:parts.map(part=>[part.volume(),part.boundingBox()]),
  }));
}
const steepFaces=downFaces(body,base);
if(steepFaces.length) throw new Error(JSON.stringify(steepFaces));

await writeLandmark({
  slug,base,nodes:[['building:kerk',body]],
  catalog:{
    name:'Kerkje Sint-Maartensbrug (Sint Maartensbrug)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-13.2,-7.2],[-13.5,-4.5],[-13.5,-.4],[-13.6,3.2],[-12.6,6.9],
      [-9.7,7.5],[-6,7.8],[-2.2,7.9],[1.2,7.9],[4.9,7.7],[8.6,7.4],[12.5,6.5],
      [13.7,3.1],[13.7,-.6],[13.7,-4.1],[12.7,-8.1],[8.5,-8.3],[4.4,-8.4],
      [.2,-8.4],[-4.0,-8.5],[-8.3,-8.5]],
    replacesBuildings:['NL.IMBAG.Pand.0476100000004665'],
    description:'Brede gepleisterde stolpkerk met inpandige woning, houten geveltoren, uurwerken en geknikte geveltop.',
    realWorld:{
      construction:'1696',protection:'rijksmonument 41938',
      groundNapM:groundNap,naveRidgeNapM:14.55,towerTipNapM:21.86,bagFootprintM2:278.58,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/41938',
      'https://www.dbnl.org/tekst/sten009monu11_01/sten009monu11_01_0152.php',
      'https://reliwiki.nl/index.php/Sint_Maartensbrug,_Grote_Sloot_233_-_Hervormde_Kerk',
      'https://dodenakkers.nl/noord-holland/sint-maartensbrug-gemeentelijke-begraafplaats.html',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0476100000004665',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
