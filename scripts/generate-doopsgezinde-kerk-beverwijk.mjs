import { box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'doopsgezinde-kerk-beverwijk';
const origin = [105414, 499428];
const heading = -50.7 * Math.PI / 180;
const xAxis = [Math.cos(heading), Math.sin(heading)];
const groundNap = 1.70;
const base = -.40;
const nap = height => height - groundNap;
const outline = [
  [-9.734,5.048], [-10.009,-5.197], [-2.266,-5.247], [10.616,-5.163],
  [10.662,-2.014], [11.632,-2.027], [11.687,1.883], [10.717,1.896], [10.762,5.036],
];

function under(solid, ax, by, height) {
  const scale = Math.hypot(ax, by, 1);
  return solid.trimByPlane([ax / scale, by / scale, -1 / scale], -nap(height) / scale);
}

const footprint = prism(outline,base,16);
const hall = footprint.intersect(box(-10.2,-5.33,base-.12,10.82,5.14,17));
const southRoof = under(hall, .020, .970, 14.43);
const roofedHall = under(southRoof, .005,-.990,14.45)
  .subtract(box(-10.2,-2.65,nap(11.69),-7.86,2.97,17));
const portal = under(footprint.intersect(box(10.31,-2.12,base-.1,11.8,1.99,13)),
  .10,.035,6.42);

const front = y => 10.687+.0142*y;
const porchFront = y => 11.660+.0142*y;
function faceStrip(y0,y1,inside,exterior,face=front) {
  return [[face(y0)-inside,y0],[face(y0)+exterior,y0],
    [face(y1)+exterior,y1],[face(y1)-inside,y1]];
}

function taper(lower,upper,low,high) {
  return hull([...ring3(lower,nap(low)),...ring3(upper,nap(high))]);
}

// Zijpenanten, bekroningen en de uitkragende omlijsting van de middenpartij.
const pilasters = [-4.84,4.72].map(y => {
  const shape = faceStrip(y-.37,y+.37,.36,.15);
  const lip = faceStrip(y-.43,y+.43,.39,.24);
  return union([
    prism(shape,base,nap(10.19)),
    taper(shape,lip,10.08,10.28),
    taper(lip,shape,10.28,10.49),
  ]);
});
const crown = faceStrip(-.70,.57,.54,.24);
const narrower = faceStrip(-.64,.52,.62,-.08);
const crownRing = hull([...ring3(narrower,nap(12.82)),...ring3(crown,nap(13.24)),
  ...ring3(crown,nap(14.98))]);

const towerX=10.05, towerY=-.07;
const octagon = radius => circle([towerX,towerY],radius,8,Math.PI/8);
const body = octagon(.96);
const lip = octagon(1.11);
const tower = union([
  taper(body,lip,13.60,16.77),
  taper(lip,octagon(.95),16.77,17.00),
  taper(octagon(.95),octagon(.14),17.00,18.75),
]);

function recess(width,sill,head,rise,depth,project) {
  const w=width/2;
  const path=[[-w,sill],[w,sill],...Array.from({length:11},(_,i)=>{
    const a=Math.PI*i/10;
    return [w*Math.cos(a),head-rise+rise*Math.sin(a)];
  })];
  const face=(depth,drop)=>path.map(([u,z])=>[...project(u,depth),nap(z===sill?z:z-drop)]);
  return hull([...face(.54,-.74),...face(-depth,depth+.13)]);
}
const faceCut = (y,width,sill,head,rise,depth,frontLine=front) =>
  recess(width,sill,head,rise,depth,(u,d)=>[frontLine(y+u)+d,y+u]);
const frontCuts = [
  faceCut(-.07,2.47,2.45,7.44,1.32,.42,porchFront),
  faceCut(-.07,2.49,7.26,10.98,1.09,.22),
  ...[-.70,.56].map(y=>faceCut(y,1.00,7.26,9.99,.16,.42)),
  faceCut(-.07,.91,12.97,13.87,.37,.17,y=>front(y)+.24),
  ...[-3.57,3.44].flatMap(y=>[
    faceCut(y,1.73,3.84,7.66,.68,.22),
    ...[y-.41,y+.41].map(s=>faceCut(s,.69,3.93,7.21,.34,.34)),
    ...[y-.84,y,y+.84].map(s=>faceCut(s,.67,8.14,9.37,.32,.24)),
  ]),
];
const belfryCuts=Array.from({length:8},(_,i)=>{
  const a=i*Math.PI/4, c=Math.cos(a),s=Math.sin(a);
  return recess(.44,15.10,16.05,.26,.20,(u,d)=>{
    const rad=.96*Math.cos(Math.PI/8)+d;
    return [towerX+rad*c-u*s,towerY+rad*s+u*c];
  });
});
const step=taper(faceStrip(-1.32,1.18,.19,1.26,porchFront),
  faceStrip(-1.22,1.08,.22,.20,porchFront),groundNap+base,2.43);

const roofLights = [-5.7,-1.7,2.4,6.7].flatMap(x => [-1,1].map(side => {
  const y=2.24*side;
  const height=(i,j)=> nap(Math.min(.020*i+.970*j+14.43,.005*i-.990*j+14.45));
  const bounds = rect(x-.50,y-.46,x+.50,y+.46);
  return hull([...bounds.map(([a,b])=>[a,b,height(a,b)-.24]),
    ...bounds.map(([a,b])=>[a,b,height(a,b)+.16])]);
}));
const church=union([roofedHall,portal,crownRing,tower,step,...pilasters,...roofLights])
  .subtract(union([...frontCuts,...belfryCuts]));
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0) {
  throw new Error('Verwacht één gesloten verbonden kerkvolume');
}
const overlaps=downFaces(church,base);
if(overlaps.length) throw new Error('Neerwaartse vlakken: '+JSON.stringify(overlaps));

await writeLandmark({
  slug, base, nodes:[['building:kerk',church]],
  catalog:{
    name:'Doopsgezinde Kerk (Vermaning, Beverwijk)',
    origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[13,-7],[13,-4],[13,0],[13,4],[13,7],[15,0],[-1,-6.5],[1,6.55],[-10,6.9]],
    replacesBuildings:['NL.IMBAG.Pand.0375100000013087'],
    description:'Vermaning uit 1912 aan Meerstraat 62 met vooruitgeschoven portaal, boogvensters en achtzijdige dakruiter. De lokale +X-as wijst naar de Meerstraat.',
    realWorld:{naveRidgeMetresAboveNap:14.48,estimatedSpireMetresAboveNap:18.75,referenceGroundMetresAboveNap:groundNap},
    sources:[
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0375100000013087',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.openmonumentendag.nl/wp-content/uploads/2019/01/OMD2021-2023.pdf#page=16',
      'https://commons.wikimedia.org/wiki/File:Meerstraat_62,_Beverwijk.jpg',
      'https://fotos.serc.nl/noord-holland/beverwijk/beverwijk-26509/',
    ],
  },
});
