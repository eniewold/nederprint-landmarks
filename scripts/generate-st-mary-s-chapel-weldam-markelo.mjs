import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'st-mary-s-chapel-weldam-markelo';
const origin = [236360,470658];
const angle = 57.91 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 12.10;
const base = -.67;
const floor = groundNap + base;
const z = nap => nap - groundNap;
const rect = (x0,y0,x1,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections => hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(30)));
}

const naveRidge = 20.52;
const navePlanes = [[.001,1.088,20.099],[0,-1.124,20.945]];
const hall = roofed(rect(-9.71,-4.32,7.99,4.27),navePlanes);
const choir = roofed([[7.88,-2.49],[10.48,-2.49],[10.48,2.77],[8.99,2.78],
  [8.98,3.56],[7.87,3.54]],navePlanes);

// De onderste dakvlakken buigen aan beide kanten iets uit.
const eaves = [
  roofed(rect(-9.71,-4.40,7.99,-3.39),[[.001,.84,19.28]]),
  roofed(rect(-9.71,3.47,7.99,4.36),[[0,-.85,19.98]]),
];
const verge = roofed(rect(10.21,-2.47,10.52,2.75),
  navePlanes.map(([a,b,c])=>[a,b,c+.16]));

const vestry = roofed([[4.38,3.23],[8.97,3.18],[9.00,7.51],[4.39,7.52]],[
  [-1.251,-.010,26.175],[.021,-1.106,23.503],[1.252,-.012,10.100],
]);
const vestryDoor = roofed(rect(3.43,4.05,4.63,5.62),[
  [.020,-.91,19.85],[1.03,0,10.61],
]);
const chimneyCentre = [6.56,4.57];
const twinFlues = [-.25,.25].map(offset=>{
  const [x,y]=chimneyCentre;
  const oct = radius=>circle([x+offset,y],radius,8,Math.PI/8);
  return loft([[oct(.46),16.70],[oct(.44),20.03],[oct(.52),20.27],[oct(.52),20.57]]);
});

const porchPlanes = [[1.281,-.008,22.535],[-1.200,.027,11.583]];
const porch = roofed(rect(-5.71,-6.00,-2.71,-4.12),porchPlanes);
const porchVerge = roofed(rect(-5.78,-6.12,-2.65,-5.70),
  porchPlanes.map(([a,b,c])=>[a,b,c+.12]));
const porchStep = box(-5.12,-6.53,base,-3.28,-5.96,z(12.37));

function face(x,y,nx,ny) {
  return (u,d) => [x-ny*u+nx*d,y+nx*u+ny*d];
}

function pier(project,width,reach,shoulder,head) {
  const section=(half,front)=>[project(-half,-.39),project(half,-.39),
    project(half,front),project(-half,front)];
  return union([
    loft([[section(width/2,reach),floor],[section(width/2,reach),shoulder-.37],
      [section(width/2,.67*reach),shoulder]]),
    loft([[section(width*.47,.67*reach),shoulder-.04],
      [section(width*.47,.67*reach),head-.61],[section(width*.43,-.14),head]]),
  ]);
}

const d = Math.SQRT1_2;
const piers = [
  ...[-6.48,-2.53,1.67,4.60,7.69].map(x=>
    pier(face(x,-4.29,0,-1),.93,.48,13.70,16.23)),
  ...[-6.49,-2.66,1.37,4.14].map(x=>
    pier(face(x,4.22,0,1),.92,.47,13.71,16.42)),
  pier(face(-9.54,-4.15,-d,-d),1.08,.72,13.68,16.04),
  pier(face(-9.54,4.13,-d,d),1.08,.71,13.67,16.15),
  pier(face(10.29,-2.31,d,-d),1.03,.63,14.48,17.19),
  pier(face(10.30,2.62,d,d),1.03,.62,14.47,17.22),
];

function stringCourse(project,left,right,sill,shoulder,head) {
  const section=reach=>[project(left,-.24),project(right,-.24),
    project(right,reach),project(left,reach)];
  return loft([[section(-.06),sill],[section(.12),shoulder],[section(.12),head]]);
}

const courses = [
  stringCourse(face(0,-4.32,0,-1),-9.31,7.69,13.63,13.86,14.00),
  stringCourse(face(0,4.27,0,1),-4.25,9.33,13.65,13.87,14.01),
  stringCourse(face(-9.71,.12,-1,0),-4.00,4.17,13.63,13.85,14.02),
  stringCourse(face(10.48,.13,1,0),-2.37,2.48,13.67,13.91,14.06),
];

const bellY=.34;
const bellShaft = union([
  loft([[rect(-9.99,-.42,-9.41,1.09),floor],[rect(-9.99,-.42,-9.41,1.09),18.62],
    [rect(-10.00,-.44,-9.35,1.10),19.24]]),
  loft([[rect(-9.98,-.40,-9.42,1.08),18.81],[rect(-10.12,-.68,-8.70,1.36),20.08],
    [rect(-10.14,-.69,-8.65,1.37),21.30]]),
]);
const bellTip = 25.20;
const belfryProfile = [
  [-.675,21.14],[1.355,21.14],[1.37,22.96],[1.31,23.70],[1.16,23.76],
  [.87,24.07],[.61,24.64],[.48,bellTip],[.20,bellTip],[.06,24.61],
  [-.21,24.09],[-.50,23.78],[-.67,23.68],[-.69,22.94],
];
const belfry = prism(belfryProfile.map(([y,nap])=>[y,z(nap)]),-10.12,-8.67)
  .rotate([90,0,0]).rotate([0,0,90]);

function dormer(x,y,side,crest) {
  const back=y-side*1.04;
  return roofed(rect(x-.57,Math.min(y,back),x+.57,Math.max(y,back)),[
    [1.01,0,crest-1.01*x],[-1.01,0,crest+1.01*x],
  ]);
}

const dormers = [-7.67,-1.69,4.35].flatMap(x=>[
  dormer(x,-1.91,-1,19.21),dormer(x,2.54,1,19.36),
]);

function recess(project,profile,depth,bevel=1.27) {
  return hull([-depth,.52].flatMap(d=>profile.map(([u,nap],i)=>[
    ...project(u,d),z(nap+(i<2?0:bevel*d)),
  ])));
}

function arch(project,width,sill,spring,head,depth) {
  const h=width/2;
  const r=head-spring;
  return recess(project,[[-h,sill],[h,sill],[h,spring],[.81*h,spring+.49*r],
    [.46*h,spring+.83*r],[0,head],[-.46*h,spring+.83*r],[-.81*h,spring+.49*r],[-h,spring]],depth);
}
const flat = (project,width,sill,head,depth) => recess(project,
  [[-width/2,sill],[width/2,sill],[width/2,head],[-width/2,head]],depth);

const porchFace=face(-4.22,-6.10,0,-1);
const cuts = [
  arch(porchFace,1.21,12.39,14.54,15.10,1.14),
  ...[-4.53,-3.91].map(x=>flat(face(x,-6.12,0,-1),.35,15.47,16.18,.19)),
  ...[-7.67,-1.69,4.35].flatMap(x=>[
    flat(face(x,-1.91,0,-1),.60,18.43,18.83,.24),
    flat(face(x,2.54,0,1),.60,18.67,19.04,.24),
  ]),
  flat(face(-5.74,-5.22,-1,0),.74,13.95,15.11,.42),
  flat(face(-2.70,-5.22,1,0),.74,13.95,15.11,.42),
  ...[-7.91,-1.06,2.82,6.17].map((x,i)=>
    arch(face(x,-4.34,0,-1),i===0?1.27:1.55,14.02,15.19,15.65,.43)),
  ...[-7.95,-4.54,-.58,3.04].map(x=>
    arch(face(x,4.27,0,1),1.61,14.02,15.21,15.70,.47)),
  ...[-1.49,2.11].map(y=>arch(face(-9.72,y,-1,0),.83,14.18,16.41,17.14,.42)),
  ...[-1.28,.13,1.56].map((y,i)=>
    arch(face(10.51,y,1,0),.87,14.15,i===1?17.63:16.80,i===1?18.40:17.65,.43)),
  arch(face(9.14,-2.50,0,-1),.87,14.22,16.19,16.96,.42),
  flat(face(8.99,5.58,1,0),1.08,14.01,15.01,.41),
  flat(face(6.65,7.52,0,1),1.11,14.01,14.95,.41),
  flat(face(3.42,4.81,-1,0),.95,12.55,14.86,.42),
  arch(face(-10.12,bellY,-1,0),.85,21.41,22.91,23.59,.23),
  arch(face(-8.65,bellY,1,0),.85,21.41,22.91,23.59,.23),
];

const solid = union([hall,choir,...eaves,verge,vestry,vestryDoor,...twinFlues,
  porch,porchVerge,porchStep,...piers,...courses,bellShaft,belfry,...dormers]);
const landmark = solid.subtract(union(cuts));
if (landmark.status()!=='NoError'||landmark.decompose().length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({status:landmark.status(),genus:landmark.genus(),
    parts:landmark.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const tooSteep=downFaces(landmark,base);
if(tooSteep.length) throw Error(JSON.stringify(tooSteep));

await writeLandmark({
  slug,base,nodes:[['building:kapel',landmark]],
  catalog:{
    name:"St. Mary's Chapel, Weldam (Markelo)",origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-11.47,-4.32],[-11.42,-2.41],[-11.43,-.03],[-11.43,2.14],
      [-11.50,4.45],[-9.30,5.80],[-7.49,5.85],[-5.48,5.83],[-3.04,5.73],
      [-.95,5.61],[1.21,5.60],[2.30,6.75],[3.17,8.52],[5.16,8.75],[7.72,8.75],
      [10.02,8.21],[10.32,6.10],[10.63,4.36],[11.74,3.31],[11.76,.97],
      [11.77,-1.42],[11.49,-3.42],[9.56,-4.10],[8.75,-5.47],[6.79,-5.57],
      [3.89,-5.55],[1.40,-5.53],[-.68,-5.85],[-1.73,-7.07],[-3.97,-7.61],
      [-6.15,-7.54],[-7.12,-6.23],[-9.08,-5.67]],
    replacesBuildings:['NL.IMBAG.Pand.1735100000008870'],
    description:'Engelse neogotische zaalkapel met rechte koorsluiting, vakwerkportiek, klokkengevel, dakkapellen en consistorie met dubbele schoorsteen.',
    realWorld:{
      address:'Diepenheimseweg 102, Markelo',construction:1900,architect:'William Samuel Weatherley',
      monumentStatus:'Rijksmonument 480692',bagFootprintM2:187.37,groundNapM:groundNap,
      naveRidgeNapM:naveRidge,highestAhn4ReturnNapM:23.717,highestAhn6ReturnNapM:25.434,
      bellTopNapM:bellTip,chimneyTopNapM:20.57,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/480692',
      'https://anglicanchurchtwente.com/about-us/st.-mary-s-chapel.html',
      'https://anglicanchurchtwente.com/home/information/chapel-architecture.html',
      'https://commons.wikimedia.org/wiki/Category:St._Mary%27s_Chapel,_Weldam',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1735100000008870',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
