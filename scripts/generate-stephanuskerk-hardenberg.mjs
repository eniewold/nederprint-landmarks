import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'stephanuskerk-hardenberg';
const origin = [238335,510463];
const angle = 10.14 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 11.40;
const base = -.72;
const floor = groundNap + base;
const z = nap => nap - groundNap;
const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(46)));
}

const naveRidge = 26.95;
const naveOutline = [[-14.73,-7.49],[14.45,-7.49],[14.41,8.35],[-14.60,8.40]];
const navePlanes = [
  [-.002,.676,26.483],[-.001,-.756,27.449],
  [.671,.022,31.399],[-.733,-.006,31.561],
  [-.002,1.203,28.745],[.002,-1.280,30.69],
  [1.057,.006,35.574],[-1.28,-.002,37.793],
];
const nave = roofed(naveOutline,navePlanes);
const annexHigh = roofed([[7.77,-7.18],[8.29,-8.32],[8.20,-10.66],
  [14.37,-10.79],[14.41,-7.16]],[[-.010,.007,18.783]]);
const annexLow = roofed([[3.60,-7.20],[14.37,-7.25],[14.36,-12.88],
  [3.62,-12.02]],[[-.006,.008,14.996]]);

// Het fronton ligt vóór het mansardedak en bekroont drie traveeën aan de Voorstraat.
const risaliet = roofed(rect(-4.70,7.90,4.32,8.59),[[.407,0,22.65],[-.407,0,22.47]]);
const frontonRoof = roofed(rect(-4.75,6.20,4.41,8.50),[
  [.414,0,22.72],[-.407,0,22.55],
]);
const frontonEdge = roofed(rect(-4.70,8.43,4.32,8.66),[
  [.415,0,22.80],[-.415,0,22.60],
]);

function face(x,y,nx,ny) {
  return (u,d) => [x-ny*u+nx*d,y+nx*u+ny*d];
}

const north = face(0,8.38,0,1);
const south = face(0,-7.48,0,-1);
const east = face(14.40,.44,1,0);
const west = face(-14.65,.44,-1,0);
const shifted = (project,u0)=>(u,d)=>project(u+u0,d);

function facadeStrip(project,lower,upper,sill,shoulder,head,reach) {
  const section = depth => [project(lower,-.32),project(upper,-.32),
    project(upper,depth),project(lower,depth)];
  return loft([[section(-.06),sill],[section(reach),shoulder],[section(reach),head]]);
}

const naveTrim = [
  facadeStrip(north,-14.45,14.25,18.73,19.24,19.57,.14),
  facadeStrip(south,-14.48,14.27,18.69,19.17,19.50,.14),
  facadeStrip(east,-7.62,7.60,18.58,18.94,19.23,.12),
  facadeStrip(west,-7.72,7.81,18.75,19.24,19.58,.11),
  facadeStrip(face(0,8.59,0,1),-4.24,4.57,19.32,19.72,20.06,.10),
];

const pilasters = [
  ...[-14.28,-10.20,-6.27,5.63,9.66,13.68].map(x=>
    facadeStrip(north,x-.21,x+.21,floor,11.02,19.40,.14)),
  ...[-4.54,4.01].map(x=>
    facadeStrip(face(0,8.58,0,1),x-.20,x+.20,floor,11.03,20.02,.08)),
  ...[-13.96,-10.04,-6.00,-2.16,1.80,5.80,9.77,13.74].map(x=>
    facadeStrip(south,x-.17,x+.17,floor,11.02,19.28,.10)),
  ...[-7.31,-2.69,2.52,7.47].map(y=>
    facadeStrip(face(14.40,0,1,0),y-.20,y+.20,floor,11.11,18.94,.09)),
];

const tc = [-13.98,.49];
const towerRect = (hw,hd) => rect(tc[0]-hw,tc[1]-hd,tc[0]+hw,tc[1]+hd);
const towerOct = (hw,hd) => circle([0,0],1/Math.cos(Math.PI/8),8,Math.PI/8)
  .map(([x,y])=>[tc[0]+x*hw,tc[1]+y*hd]);
const towerBody = loft([
  [towerRect(2.38,2.38),floor],[towerRect(2.38,2.38),21.98],
  [towerRect(2.27,2.24),22.42],[towerRect(2.25,2.23),32.18],
]);
const towerBands = [
  loft([[towerRect(2.36,2.35),20.80],[towerRect(2.48,2.45),21.03],
    [towerRect(2.48,2.45),21.31]]),
  loft([[towerRect(2.29,2.27),21.42],[towerRect(2.51,2.49),21.72],
    [towerRect(2.51,2.49),21.96],[towerRect(2.39,2.36),22.09]]),
  loft([[towerRect(2.22,2.20),31.69],[towerRect(2.62,2.60),32.18],
    [towerRect(2.62,2.60),32.42]]),
];

const tip = 42.39;
const spire = union([
  loft([[towerRect(2.58,2.56),32.36],[towerOct(1.63,1.64),34.14]]),
  loft([[towerOct(1.65,1.65),34.09],[towerOct(1.08,1.10),36.78],
    [towerOct(.42,.43),40.54],[[tc],tip]]),
]);

function recess(project,profile,depth,bevel=1.27) {
  return hull([-depth,.52].flatMap(d=>profile.map(([u,nap])=>[...project(u,d),z(nap+bevel*d)])));
}

function arch(project,width,sill,spring,head,depth,pointed=true) {
  const h=width/2;
  const r=head-spring;
  const flank=pointed?.50:.68;
  return recess(project,[[-h,sill],[h,sill],[h,spring],[.86*h,spring+flank*r],
    [.50*h,spring+.86*r],[0,head],[-.50*h,spring+.86*r],[-.86*h,spring+flank*r],[-h,spring]],depth);
}

const flat = (project,width,sill,head,depth) => recess(project,
  [[-width/2,sill],[width/2,sill],[width/2,head],[-width/2,head]],depth);
const ellipse = (project,width,height,centre,depth) => recess(project,
  circle([0,0],1,16).map(([x,y])=>[x*width/2,centre+y*height/2]),depth);

const towerFaces = [face(-16.23,.49,-1,0),face(-11.73,.49,1,0),
  face(-13.98,-1.75,0,-1),face(-13.98,2.73,0,1)];
const towerEntry = face(-16.36,.44,-1,0);
const westEntry = face(-14.61,5.40,-1,0);
const eastEntry = face(14.40,.47,1,0);

const doorFrames = [
  facadeStrip(westEntry,-1.03,-.74,floor,11.12,14.29,.21),
  facadeStrip(westEntry,.74,1.03,floor,11.12,14.29,.21),
  facadeStrip(westEntry,-1.15,1.15,14.04,14.36,14.54,.21),
  facadeStrip(eastEntry,-.98,-.73,floor,11.11,14.19,.17),
  facadeStrip(eastEntry,.73,.98,floor,11.11,14.19,.17),
  facadeStrip(eastEntry,-1.10,1.10,13.94,14.21,14.44,.19),
];
const doorSteps = [
  box(-16.62,-.52,base,-16.31,1.42,z(11.37)),
  box(-14.99,4.51,base,-14.56,6.28,z(11.40)),
  box(14.33,-.60,base,14.78,1.52,z(11.40)),
];

const cuts = [
  ...[-12.22,-8.20,7.69,11.76].map(x=>arch(shifted(north,x),1.46,13.47,17.26,18.52,.62)),
  ...[-4.00,3.55].map(x=>arch(face(x,8.58,0,1),1.47,13.45,17.27,18.55,.65)),
  flat(face(-.26,8.60,0,1),1.32,12.77,15.07,.23),
  ellipse(face(-.24,8.64,0,1),1.05,1.35,21.08,.24),
  ...[-12.06,-8.10,-4.12,-.16,3.79].map((x,i)=>
    arch(shifted(south,-x),1.44,i<3?13.38:14.19,17.13,18.49,.62)),
  arch(face(-14.60,5.44,-1,0),1.54,14.83,17.40,18.84,.30),
  arch(face(-14.67,-4.74,-1,0),1.44,13.69,17.19,18.61,.53),
  arch(face(14.40,5.20,1,0),1.59,13.60,17.03,18.47,.60),
  arch(face(14.41,-3.69,1,0),1.49,13.61,17.05,18.46,.60),
  flat(westEntry,1.50,11.55,14.11,.63),
  flat(eastEntry,1.48,11.43,13.99,.57),
  flat(towerEntry,1.55,11.42,14.17,.54),
  ...[-1.12,1.11].map((u,i)=>arch(shifted(towerEntry,u),.69,15.46+i*1.72,
    16.98+i*1.72,17.29+i*1.72,.44,false)),
  ellipse(towerEntry,1.05,1.00,20.10,.47),
  ...towerFaces.flatMap(project=>[
    arch(project,1.15,24.94,28.07,28.68,.74,false),
    ellipse(project,1.17,1.17,31.02,.26),
    ...[-1.57,-.52,.52,1.57].map(u=>
      arch(shifted(project,u),.79,28.85,29.88,30.25,.25,false)),
  ]),
  ...[8.91,10.64,12.22,13.56].map(x=>
    flat(face(x,-10.76,0,-1),.85,15.94,17.42,.34)),
  ...[5.20,7.26,10.15,12.43].map(x=>
    flat(face(x,-12.02-.08*(x-3.62),0,-1),.96,12.04,13.69,.34)),
  flat(face(14.35,-11.77,1,0),1.22,11.45,13.92,.47),
];

const solid = union([nave,annexHigh,annexLow,risaliet,frontonRoof,frontonEdge,
  ...naveTrim,...pilasters,towerBody,...towerBands,spire,...doorFrames,...doorSteps]);
const landmark = solid.subtract(union(cuts));
if (landmark.status()!=='NoError'||landmark.decompose().length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({status:landmark.status(),genus:landmark.genus(),
    parts:landmark.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const tooSteep=downFaces(landmark,base);
if(tooSteep.length) throw Error(JSON.stringify(tooSteep));

await writeLandmark({
  slug,base,nodes:[['building:kerk',landmark]],
  catalog:{
    name:'Stephanuskerk (Hardenberg)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-17.63,-3.04],[-17.68,-.46],[-17.66,1.96],[-17.35,3.89],
      [-15.91,5.36],[-15.98,7.52],[-15.48,9.68],[-12.16,9.59],[-8.23,9.58],
      [-4.68,9.63],[-1.62,9.65],[1.76,9.64],[5.01,9.59],[8.82,9.58],[11.84,9.59],
      [15.52,9.66],[15.51,7.00],[15.50,4.19],[15.56,1.22],[15.56,-1.98],
      [15.60,-5.27],[15.61,-8.46],[15.59,-11.44],[15.58,-13.75],[13.11,-14.05],
      [10.26,-13.85],[7.52,-13.66],[4.60,-13.43],[2.43,-12.66],[2.41,-9.20],
      [-.93,-8.63],[-4.21,-8.68],[-7.43,-8.66],[-10.84,-8.70],[-14.03,-8.71],
      [-16.07,-8.35],[-16.20,-5.14]],
    replacesBuildings:['NL.IMBAG.Pand.0160100001404099'],
    description:'Neoclassicistische zaalkerk onder een geknikt schilddak, met fronton aan de Voorstraat en ingebouwde westtoren met boogfries en achtzijdige spits.',
    realWorld:{
      address:'Voorstraat 36, Hardenberg',construction:'1847–1848',architect:'Baarslag uit Dalfsen',
      towerHistory:'Verhoogd in 1890, spits naar ontwerp van Jan Vis',
      monumentStatus:'Rijksmonumenten 20013 (kerk) en 20014 (toren)',bagFootprintM2:522.38,
      groundNapM:groundNap,naveRidgeNapM:naveRidge,highestAhn4ReturnNapM:42.787,
      highestAhn6ReturnNapM:42.015,spireTipNapM:tip,
    },
    sources:[
      'https://kennis.cultureelerfgoed.nl/index.php/Monumenten/20013',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/20014',
      'https://historischeprojecten.nl/geheugenvanhardenberg/archieven/oude-huisplaatsen/huisplaatsen-te-hardenberg-stad-en-ressort/de-stephanuskerk-voorstraat-36/',
      'https://www.pknhardenbergheemse.nl/uploads/klant229/files/Historie/Gebouwen/0a%20Stephanuskerk.pdf',
      'https://commons.wikimedia.org/wiki/Category:Stephanuskerk,_Hardenberg',
      'https://www.detoren.net/nieuws/hardenberg/78070/openkerk-samenzang-in-de-stephanuskerk',
      'https://www.omroepnoos.nl/nieuws/kerktorens-in-centrum-hardenberg-gerestaureerd/',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0160100001404099',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
