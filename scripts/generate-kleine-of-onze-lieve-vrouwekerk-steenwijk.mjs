import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'kleine-of-onze-lieve-vrouwekerk-steenwijk';
const origin = [204300,533551];
const angle = 8.92 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 7.08;
const base = -.72;
const floor = groundNap + base;
const z = nap => nap-groundNap;
const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(36)));
}

const naveRidge = 28.53;
const navePlanes = [[.002,1.506,24.209],[.001,-1.496,32.820]];
const nave = roofed(rect(-19.22,-2.36,17.90,8.10),navePlanes);
const gableVerge = roofed(rect(-19.38,-2.40,-18.95,8.11),
  navePlanes.map(([a,b,c])=>[a,b,c+.17]));
const southAisle = roofed(rect(-19.22,-7.07,3.35,-2.17),[[.002,.849,21.861]]);
const northAisle = roofed(rect(-19.22,7.88,3.36,13.14),[[.002,-.857,27.025]]);
const choirOutline = [[16.92,-2.26],[18.22,-2.23],[21.21,.76],
  [21.21,5.16],[18.28,8.09],[16.92,8.09]];
const choir = roofed(choirOutline,[...navePlanes,[-1.870,-.022,60.679],
  [-1.104,1.256,43.802],[-1.151,-1.295,52.130]]);

// De lange smalle aanbouw volgt de BAG-grens met het afzonderlijke achterpand.
const annex = roofed([[3.30,-6.55],[2.43,-14.21],[7.25,-14.83],
  [8.19,-5.51],[3.32,-5.29]],[[1.196,-.163,4.93],[-1.212,.159,22.64]]);
const annexLink = roofed(rect(2.84,-5.73,3.56,-2.17),[[.002,.848,21.864]]);

const tc = [-18.91,2.77];
const towerRect = (hw,hd)=>rect(tc[0]-hw,tc[1]-hd,tc[0]+hw,tc[1]+hd);
const towerOct = half=>circle(tc,half/Math.cos(Math.PI/8),8,Math.PI/8);
const pierBase = loft([
  [rect(-19.28,1.72,-17.59,3.84),23.42],
  [rect(-19.95,1.45,-17.61,4.09),26.21],
  [rect(-19.97,1.51,-17.62,4.01),30.81],
]);
const bellBase = loft([[towerRect(1.05,1.20),30.27],[towerRect(1.05,1.20),32.16],
  [towerRect(.94,1.05),32.61]]);
const bellFrame = loft([[towerRect(.94,1.00),32.35],[towerRect(.93,1.00),34.45]]);
const bellCornice = loft([[towerRect(.89,.94),34.14],[towerRect(1.11,1.15),34.50],
  [towerRect(1.11,1.15),34.68]]);
const tip = 38.83;
const spire = union([
  loft([[towerRect(1.095,1.13),34.65],[towerOct(.53),35.34]]),
  loft([[towerOct(.54),35.25],[towerOct(.36),36.30],[towerOct(.18),37.90],[[tc],tip]]),
]);

function face(x,y,nx,ny) {
  return (u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
}
function edgeFace(a,b) {
  const dx=b[0]-a[0],dy=b[1]-a[1];
  const len=Math.hypot(dx,dy);
  return face((a[0]+b[0])/2,(a[1]+b[1])/2,dy/len,-dx/len);
}
function pier(project,width,reach,shoulder,head) {
  const section=(half,front)=>[project(-half,-.26),project(half,-.26),
    project(half,front),project(-half,front)];
  return loft([
    [section(width/2,reach),floor],
    [section(width/2,reach),shoulder],
    [section(width*.47,.35),head-.61],
    [section(width*.44,-.08),head],
  ]);
}

const s = Math.SQRT1_2;
const navePiers = [
  ...[-14.28,-8.60,-3.04,2.76].flatMap(x=>[
    pier(face(x,-7.07,0,-1),1.04,.98,14.53,16.39),
    pier(face(x,13.14,0,1),1.00,.79,14.22,16.19),
  ]),
  pier(face(-19.18,-7.00,-s,-s),1.14,1.13,13.51,16.47),
  pier(face(-19.18,13.05,-s,s),1.10,1.00,13.48,16.37),
  pier(face(-19.27,-2.24,-1,0),1.16,.94,16.79,21.02),
  pier(face(-19.27,8.11,-1,0),1.17,.92,16.77,20.72),
  pier(face(3.28,12.95,s,s),1.03,1.06,14.26,16.26),
];
const choirPiers = [
  pier(face(13.45,-2.35,0,-1),1.03,.86,17.80,20.73),
  pier(face(13.27,8.09,0,1),1.03,.83,17.86,20.69),
  pier(face(18.20,-2.20,.36,-.933),1.04,.92,18.05,20.84),
  pier(face(21.14,.72,.95,-.31),1.04,.88,18.03,20.83),
  pier(face(21.14,5.20,.95,.31),1.04,.86,18.09,20.82),
  pier(face(18.23,8.06,.36,.933),1.03,.86,17.96,20.73),
];

function recess(project,profile,depth,extent=.56) {
  return hull([-depth,extent].flatMap(d=>profile.map(([u,nap])=>[...project(u,d),z(nap+1.24*d)])));
}
function arch(project,width,sill,spring,head,depth,pointed=true,extent=.56) {
  const h=width/2;
  const r=head-spring;
  const flank=pointed?.49:.65;
  return recess(project,[[-h,sill],[h,sill],[h,spring],[.88*h,spring+flank*r],
    [.50*h,spring+.84*r],[0,head],[-.50*h,spring+.84*r],[-.88*h,spring+flank*r],
    [-h,spring]],depth,extent);
}
const offset = (project,u0)=>(u,d)=>project(u+u0,d);
const west = face(-19.38,2.88,-1,0);
const belfryFaces = [face(-19.84,2.77,-1,0),face(-17.98,2.77,1,0),
  face(-18.91,1.77,0,-1),face(-18.91,3.77,0,1)];
const cuts = [
  arch(west,3.31,7.67,10.48,12.36,.63),
  arch(west,2.27,7.98,10.12,10.63,.88,false),
  arch(west,2.87,12.78,17.45,19.37,.68),
  arch(west,2.82,20.13,22.40,24.33,.68),
  ...[-.73,.73].map(u=>arch(offset(west,u),.61,20.57,22.36,23.41,.84)),
  arch(face(-19.23,-4.37,-1,0),2.02,9.96,13.67,15.10,.64),
  arch(face(-19.23,10.52,-1,0),2.08,10.04,13.58,15.17,.64),
  ...[-.46,.46].map(u=>arch(offset(face(-19.98,2.77,-1,0),u),
    .55,25.15,27.85,29.06,.43)),
  ...belfryFaces.map(project=>arch(project,1.16,32.62,33.66,34.21,.37,false)),
  ...belfryFaces.flatMap(project=>[-.34,.34].map(u=>
    arch(offset(project,u),.50,30.93,31.70,32.08,.20,false))),
  ...[-16.82,-11.43,-5.84,-.23].flatMap((x,i)=>[
    arch(face(x,-7.07,0,-1),2.36,i===3?11.60:9.55,13.29,15.15,.62),
    arch(face(x,13.14,0,1),2.29,9.66,13.13,15.00,.56),
  ]),
  arch(face(-.21,-7.07,0,-1),1.28,7.77,9.04,9.77,.57),
  arch(face(7.84,-2.36,0,-1),1.79,10.50,16.96,19.12,.54),
  arch(face(15.72,-2.36,0,-1),1.84,10.48,17.04,19.01,.60),
  arch(face(8.27,8.10,0,1),1.75,10.52,17.09,19.04,.58),
  arch(face(15.80,8.10,0,1),1.84,10.51,17.03,19.08,.62),
  ...choirOutline.slice(1,4).map((p,i)=>
    arch(edgeFace(p,choirOutline[i+2]),1.75,10.20,16.90,19.06,.59)),
  arch(face(4.81,-14.53,.125,-.992),1.12,7.72,9.58,10.06,.41,false),
];

const entranceStep = box(-19.91,1.03,base,-19.05,4.64,z(7.49));
const blank = union([nave,gableVerge,southAisle,northAisle,choir,annex,annexLink,
  pierBase,bellBase,bellFrame,bellCornice,spire,...navePiers,...choirPiers,entranceStep]);
const landmark = blank.subtract(union(cuts));
const parts=landmark.decompose();
if(landmark.status()!=='NoError'||parts.length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({status:landmark.status(),genus:landmark.genus(),
    parts:parts.map(part=>[part.volume(),part.boundingBox()])}));
}
const unsupported=downFaces(landmark,base);
if(unsupported.length) throw Error(JSON.stringify(unsupported));

await writeLandmark({
  slug,base,nodes:[['building:kerk',landmark]],
  catalog:{
    name:'Kleine of Onze-Lieve-Vrouwekerk (Steenwijk)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-20.96,-8.02],[-20.96,-5.12],[-20.78,-1.54],[-21.08,2.22],
      [-20.72,6.11],[-20.92,9.83],[-20.74,13.68],[-17.46,14.34],[-14.26,14.25],
      [-10.45,14.31],[-8.26,14.36],[-4.53,14.21],[-2.63,14.37],[1.77,14.28],
      [4.12,14.31],[4.63,11.86],[4.80,9.49],[8.95,9.47],[12.15,9.49],[15.24,9.36],
      [18.77,9.40],[20.67,7.40],[22.38,5.46],[22.34,2.42],[22.31,.43],[20.34,-2.01],
      [18.55,-3.38],[15.72,-3.38],[12.15,-3.54],[9.28,-3.47],[7.72,-4.53],
      [6.82,-15.99],[4.40,-15.70],[1.47,-14.38],[1.66,-11.66],[1.95,-8.73],
      [-1.02,-8.10],[-3.72,-8.38],[-6.50,-8.21],[-8.55,-8.47],[-12.02,-8.32],
      [-14.14,-8.52],[-17.06,-8.35]],
    replacesBuildings:['NL.IMBAG.Pand.1708100000009988'],
    description:'Laatgotische driebeukige pseudobasiliek uit 1477 met een driezijdig koor, een hoge westgevel en een slanke dakruiter.',
    realWorld:{
      address:'Vrouwenstraat 5, Steenwijk',construction:1477,monumentStatus:'Rijksmonument 34599',
      bagFootprintM2:675.33,groundNapM:groundNap,naveRidgeNapM:naveRidge,
      highestAhn6ReturnNapM:38.171,spireTipNapM:tip,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/34599',
      'https://www.kleinekerk-steenwijk.nl/',
      'https://commons.wikimedia.org/wiki/Category:Kleine_of_Onze-Lieve-Vrouwekerk_(Steenwijk)',
      'https://commons.wikimedia.org/wiki/File:Dakruiter,_reproductie_van_foto_-_Steenwijk_-_20205563_-_RCE.jpg',
      'https://commons.wikimedia.org/wiki/File:Overzicht_zuidwestgevel_-_Steenwijk_-_20350468_-_RCE.jpg',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1708100000009988',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
