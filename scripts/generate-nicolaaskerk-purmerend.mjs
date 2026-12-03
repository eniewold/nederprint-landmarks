import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

// De grondcontour volgt BAG. LoD2.2 en AHN geven de dakvlakken in NAP.
// De gevelindeling en open lantaarn volgen de bronfoto’s.
const slug='nicolaaskerk-purmerend';
const origin=[125072,502522];
const angle=-32.5065*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.092;
const base=-.89;
const z=nap=>nap-groundNap;
const outline=[
  [-18.37,-6.65],[-17.28,-6.67],[-15.17,-6.66],[-14.12,-7.79],[-15.33,-8.97],[-15.33,-12.42],
  [-12.86,-14.81],[-9.38,-14.82],[-8.19,-13.68],[-7.02,-14.96],[-5.87,-14.99],[-5.88,-14.88],
  [3.7,-14.95],[3.67,-15.09],[4.84,-15.06],[6.03,-13.79],[7.2,-14.86],[10.64,-14.87],[13.19,-12.54],
  [13.25,-9],[12.14,-7.81],[13.43,-6.61],[15.21,-6.58],[17.67,-6.6],[17.69,-6.66],[18.9,-6.63],
  [18.81,-3.42],[18.82,2.31],[18.82,4.31],[18.88,4.33],[18.89,5.47],[14.71,5.41],[13.12,5.38],
  [11.91,6.44],[13.09,7.67],[13.09,11.11],[10.62,13.69],[7.31,13.77],[6.12,12.48],[4.8,13.9],
  [-7.2,13.85],[-8.27,12.64],[-9.59,13.7],[-13.08,13.68],[-15.39,11.26],[-15.39,7.82],[-14.08,6.58],
  [-15.28,5.4],[-18.37,5.44],[-18.38,4.36],[-18.31,4.34],[-18.28,-5.5],[-18.38,-5.51],
];
const footprint=prism(outline,base,z(25));

function trimRoof(solid,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },solid);
}
function roofed([x0,y0,x1,y1],planes) {
  return trimRoof(footprint.intersect(box(x0,y0,base-.12,x1,y1,z(25))),planes);
}

// Vier topgevels en vier vijfzijdige straalkapellen rond de achthoekige zaal.
const vestibules=[
  roofed([-18.50,-6.76,-9.41,5.62], [[-.0109,.6236,16.354],[-.005,-.6126,15.7652]]),
  roofed([8.55,-6.72,19.00,5.65], [[.0002,.6084,16.422],[.0077,-.6069,15.6337]]),
  roofed([-7.42,8.85,4.89,14.01], [[.6455,.0403,16.4525],[-.6588,.0377,15.0022]]),
  roofed([-7.10,-15.20,4.90,-9.45], [[.655,-.0171,16.5891],[-.656,-.0171,15.218]]),
];
// AHN toont hogere kapvlakken dan de LoD2.2-fit rond de vier straalkapellen.
const raised=planes=>planes.map(([a,b,c])=>[a,b,c+.54]);
const chapels=[
  roofed([-15.49,-14.92,-5.73,-5.43], raised([[.3839,.4596,24.6463],[-.2575,.5146,18.1563],
    [.5296,-.2016,19.1964],[.4836,.2754,22.2471],[.2337,.5095,22.1376],[0,0,16.25]])),
  roofed([-15.48,5.22,-5.86,13.79], raised([[.4524,.4452,16.5908],[-.3235,-.484,16.5836],
    [.2301,-.5709,23.7468],[.583,-.0704,22.7084],[.4985,-.3252,22.4528],[.2164,-.5152,21.667],[0,0,16.30]])),
  roofed([4.52,-14.99,13.48,-5.32], raised([[-.5587,.2039,21.632],[-.2207,.5492,22.1629],
    [-.4816,-.2141,17.3376],[.2315,.4961,18.5418],[-.4368,.5043,25.0025],[0,0,16.27]])),
  roofed([4.52,5.22,13.29,13.91], raised([[-.5176,.2203,18.0396],[-.4446,-.3852,23.182],
    [.156,-.5212,19.0338],[-.499,-.266,21.0216],[0,0,16.29]])),
];

// De acht dakvlakken vormen een licht asymmetrisch tentdak om de lantaarn.
const drum=[
  [-11.55,-4.43],[-4.97,-11.03],[4.35,-10.36],[9.39,-4.58],
  [9.42,3.98],[2.98,9.82],[-5.13,10.15],[-10.86,4.61],
];
const centre=[-1.24,-.58];
const roofPlanes=[
  [.4326,.4487,28.2573],[-.0391,.6184,27.7862],[-.4397,.4459,27.3115],
  [-.6236,.0527,26.8578],[-.4354,-.4476,26.761],[-.0019,-.6119,27.0812],
  [.374,-.4566,27.4259],[.6116,-.0453,28.1265],
];
const scaleRing=(ring,factor)=>ring.map(([x,y])=>[centre[0]+(x-centre[0])*factor,centre[1]+(y-centre[1])*factor]);
const loft=sections=>hull(sections.flatMap(([poly,level])=>ring3(poly,z(level))));
const centralHall=trimRoof(prism(drum,base,z(28)),roofPlanes);
const drumFrieze=loft([
  [scaleRing(drum,.992),19.87],[scaleRing(drum,1.024),20.31],
  [scaleRing(drum,1.025),20.59],[scaleRing(drum,.998),20.86],
]);

const oct = r => circle(centre,r,8,Math.PI/8);
const lanternBase=loft([
  [oct(2.42),24.52],[oct(2.42),26.23],[oct(2.47),26.38],[oct(2.42),27.44],
]);
const lanternBody=prism(oct(2.27),z(27.29),z(31.73));
const lanternCapital=loft([
  [oct(2.26),31.28],[oct(2.52),31.63],[oct(2.53),31.87],[oct(2.48),32.06],
]);
const lanternRoof=loft([[oct(2.43),31.98],[oct(1.92),32.50],[oct(.93),33.02],[[centre],33.31]]);

function face([x,y],nx,ny) {
  return (u,d)=>[x+nx*d-ny*u,y+ny*d+nx*u];
}
function planeFace([a,b]) {
  const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);
  return face([(a[0]+b[0])/2,(a[1]+b[1])/2],dy/l,-dx/l);
}
function roundedOpening(project,width,sill,shoulder,head,depth=.46,outside=.52) {
  const r=width/2;
  const shape=[[-r,sill],[r,sill],[r,shoulder],
    ...[1,2,3,4,5].map(i=>[r*Math.cos(i*Math.PI/6),shoulder+(head-shoulder)*Math.sin(i*Math.PI/6)]),
    [-r,shoulder]];
  return hull([-depth,outside].flatMap(d=>shape.map(([u,h],i)=>[
    ...project(u,d),z(h+(i>=2?1.18*d:0)),
  ])));
}
function shiftFace(project,offset) {
  return (u,d)=>project(u+offset,d);
}
const recesses=[];

// De rondboogvensters op de hoge, achthoekige lichtbeuk.
for (let i=0;i<drum.length;i++) {
  const a=drum[i],b=drum[(i+1)%drum.length];
  const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const p=planeFace([a,b]);
  for (const step of [-2.5,-1.5,-.5,.5,1.5,2.5]) {
    recesses.push(roundedOpening(shiftFace(p,step*length/7.00),.94,16.73,18.77,19.42,.40));
  }
}

// Op schaal is de open lantaarn uitgewerkt met diepe, gebogen nissen achter de stijlen.
const lanternRing=oct(2.27);
for (let i=0;i<lanternRing.length;i++) {
  const p=planeFace([lanternRing[i],lanternRing[(i+1)%lanternRing.length]]);
  recesses.push(roundedOpening(p,.98,27.79,30.25,31.02,.52,.33));
}

const vestibuleFronts=[
  {p:face([18.84,-.58],1,0),entrance:true,grouped:true},
  {p:face([-1.07,13.87],0,1),entrance:true,grouped:true},
  {p:face([-18.35,-.55],-1,0),entrance:false,grouped:false},
  {p:face([-1.09,-14.96],0,-1),entrance:true,grouped:true},
];
for (const {p,entrance,grouped} of vestibuleFronts) {
  if (grouped) {
    recesses.push(roundedOpening(p,7.90,4.99,9.57,14.82,.33,.62));
    // De drie hoge lichten liggen achter de gemeenschappelijke rondboog.
    for (const [t,w,h] of [[-2.24,1.53,11.25],[0,1.88,13.84],[2.24,1.53,11.25]]) {
      recesses.push(roundedOpening(shiftFace(p,t),w,5.42,h-.91,h,.75,.41));
    }
  } else {
    for (const [t,w,h] of [[-3.13,1.42,10.23],[0,1.78,11.22],[3.13,1.42,10.23]]) {
      recesses.push(roundedOpening(shiftFace(p,t),w,5.31,h-1.12,h,.47));
    }
    recesses.push(roundedOpening(p,1.09,13.20,13.73,14.30,.40));
  }
  for (const offset of [-2.95,0,2.95]) {
    if (entrance || offset) {
      recesses.push(roundedOpening(shiftFace(p,offset),offset===0?2.45:1.47,1.49,3.50,offset===0?4.20:3.88,.51));
    }
  }
}

const diagonalFronts=[
  [[-15.33,-8.97],[-15.33,-12.42]],[[-15.33,-12.42],[-12.86,-14.81]],[[-12.86,-14.81],[-9.38,-14.82]],
  [[7.20,-14.86],[10.64,-14.87]],[[10.64,-14.87],[13.19,-12.54]],[[13.19,-12.54],[13.25,-9.00]],
  [[13.09,7.67],[13.09,11.11]],[[13.09,11.11],[10.62,13.69]],[[10.62,13.69],[7.31,13.77]],
  [[-9.59,13.70],[-13.08,13.68]],[[-13.08,13.68],[-15.39,11.26]],[[-15.39,11.26],[-15.39,7.82]],
];
for (const [i,e] of diagonalFronts.entries()) {
  const w=i%3===1?1.98:1.53;
  recesses.push(roundedOpening(planeFace(e),w,4.60,9.84,11.57,.54));
}

const lowerFloor=prism(outline,base,z(11.80));
const steps=[
  box(18.66,-3.42,base,20.22,2.30,z(1.29)),
  box(18.67,-3.18,base,19.61,2.07,z(1.54)),
  box(18.68,-2.95,base,19.15,1.82,z(1.75)),
];
const silhouette=union([
  lowerFloor,...vestibules,...chapels,centralHall,drumFrieze,lanternBase,lanternBody,lanternCapital,lanternRoof,...steps,
]);
const landmark=silhouette.subtract(union(recesses));
const parts=landmark.decompose();
if (landmark.status()!=='NoError'||parts.length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({g:landmark.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(landmark,base);
if (steep.length) throw Error(JSON.stringify(steep));

await writeLandmark({
  slug, base, nodes:[['building:kerk',landmark]],
  catalog:{
    name:'Nicolaaskerk (Purmerend)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints:[[-20,-6],[-20,-2],[-20,2],[-19.5,6],[-16,9],[-14,15.3],[-10,15.2],[-6,15.4],[-1,15.6],
      [4,15.3],[8,15.1],[12,14.8],[15,11],[15,7],[20,6],[22,3],[22,-2],[20,-7],[15,-10],
      [13,-16],[9,-16.3],[4,-16.5],[-1,-16.5],[-7,-16.5],[-12,-16.2],[-16,-14],[-16.9,-9]],
    replacesBuildings:['NL.IMBAG.Pand.0439100000008959'],
    description:'Achthoekige Koepelkerk met tentdak, opengewerkte daklantaarn, vier topgevels en vijfzijdige straalkapellen.',
    realWorld:{
      nationalMonument:32192, construction:'1851–1853', architect:'W.A. Scholten', bagFootprintM2:903.82,
      groundNapM:groundNap, drumEavesNapM:20.8, lanternRoofTipNapM:33.31, ahnHighestLanternReturnNapM:33.498,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/32192',
      'https://www.rkparochiemariamoedervangodkerkpurmerend.nl/h-nicolaas-en-h-catharina-kerk-purmerend',
      'https://commons.wikimedia.org/wiki/Category:Nicolaaskerk,_Purmerend',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0439100000008959',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
