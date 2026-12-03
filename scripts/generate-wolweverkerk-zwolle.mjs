import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'wolweverkerk-zwolle';
const origin = [203119,502889];
const angle = -37.80 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.43;
const base = -.72;
const floor = groundNap + base;
const z = nap=>nap-groundNap;
const loft = sections=>hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(25)));
}

// Mansardekap op de kerkzaal. De knikken en wolfseinden volgen de gemeten dakvlakken.
const hallOutline = [[-10.31,-3.82],[-9.99,-3.82],[-10.01,-4.32],
  [-7.72,-4.46],[10.84,-4.81],[9.68,6.34],[4.48,6.31],[-10.21,6.53]];
const hall = roofed(hallOutline,[
  [.010,2.821,21.055],[-.008,-2.800,28.022],
  [0,.665,15.224],[0,-.653,16.844],
  [.986,.012,23.138],[-.976,-.010,23.142],
]);

// Straatvleugel met lessenaardak achter de gepleisterde gevel en een lage achterbouw.
const front = roofed([[-10.12,-7.10],[-5.91,-7.34],[-5.92,-7.59],
  [6.75,-8.15],[6.76,-7.98],[11.15,-8.16],[10.79,-4.62],[-7.76,-4.26],
  [-10.01,-4.18]],[[-.020,-.686,3.83]]);
const frontWest = roofed([[-10.12,-7.10],[-7.97,-7.22],[-7.62,-4.27],
  [-10.25,-3.88]],[[-.054,.007,8.232]]);
const rear = roofed([[-10.20,6.35],[4.48,6.13],[4.00,9.30],[4.11,9.33],
  [4.02,9.86],[-10.18,8.99]],[[-.004,.105,4.711]]);

function wallFace(a,b) {
  const dx=b[0]-a[0],dy=b[1]-a[1];
  const l=Math.hypot(dx,dy);
  const x=(a[0]+b[0])/2,y=(a[1]+b[1])/2;
  return {length:l,map:(u,d)=>[x+(dx*u+dy*d)/l,y+(dy*u-dx*d)/l]};
}
function strip(face,u0,u1,d0,d1) {
  return [face(u0,d0),face(u1,d0),face(u1,d1),face(u0,d1)];
}
function frontWall(w,top) {
  const {length,map}=w, half=length/2;
  const section=(d0,d1)=>strip(map,-half,half,d0,d1);
  return loft([
    [section(-.50,.018),floor],
    [section(-.50,.018),top-.59],
    [section(-.51,.19),top-.36],
    [section(-.51,.19),top-.25],
    [section(-.51,.34),top-.075],
    [section(-.51,.34),top],
  ]);
}
const west = wallFace([-10.12,-7.10],[-5.86,-7.342]);
const middle = wallFace([-5.96,-7.587],[6.81,-8.153]);
const east = wallFace([6.70,-7.978],[11.12,-8.158]);
const facades = [frontWall(west,8.88),frontWall(middle,9.49),frontWall(east,8.88)];

function pilaster(project,u) {
  const section=(half,reach)=>strip(project,u-half,u+half,-.15,reach);
  return loft([
    [section(.46,.13),floor],
    [section(.46,.13),8.43],
    [section(.46,.22),8.58],
    [section(.46,.22),9.19],
  ]);
}
const facadePilasters = [-5.64,5.63].map(u=>pilaster(middle.map,u));

function recess(project,u,profile,depth,extent=.45) {
  return hull([-depth,extent].flatMap(d=>
    profile.map(([du,nap])=>[...project(u+du,d),z(nap+1.23*d)])));
}
function window(project,u,width,sill,head,depth) {
  const w=width/2;
  return recess(project,u,[[-w,sill],[w,sill],[w,head],[-w,head]],depth);
}
function arch(project,u,width,sill,spring,head,depth) {
  const w=width/2,r=head-spring;
  return recess(project,u,[[-w,sill],[w,sill],[w,spring],[.88*w,spring+.58*r],
    [.54*w,spring+.89*r],[0,head],[-.54*w,spring+.89*r],[-.88*w,spring+.58*r],
    [-w,spring]],depth);
}

const doors = [
  ...[-3.72,3.55].map(u=>window(middle.map,u,1.42,2.62,6.47,.30)),
  arch(east.map,1.18,1.20,2.60,5.59,6.40,.27),
];
const streetWindows = [
  ...[-1.06,1.00].map(u=>window(west.map,u,1.12,3.48,6.18,.25)),
  ...[-1.75,.02,1.80].map(u=>arch(middle.map,u,1.12,3.40,5.53,6.23,.27)),
  window(east.map,-.72,1.13,3.41,6.13,.25),
  ...[-3.72,3.55].map(u=>window(middle.map,u,.98,7.23,8.19,.25)),
];
const rearFace = wallFace([9.68,6.34],[-10.21,6.53]);
const rearWindows = [-8.05,-5.80,-3.55,-1.34,.88,3.10,5.34,7.61].map(u=>
  arch(rearFace.map,u,1.25,4.55,7.53,8.34,.26));
const whole = union([hall,front,frontWest,rear,...facades,...facadePilasters]);
const landmark = whole.subtract(union([...doors,...streetWindows,...rearWindows]));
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
    name:'Wolweverkerk (Zwolle)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-11.47,-9.41],[-10.74,-8.83],[-9.68,-8.79],[-8.26,-8.83],
      [-7.01,-8.89],[-5.73,-9.24],[-4.32,-9.52],[-2.90,-9.54],[-1.58,-9.60],
      [-.14,-9.65],[1.29,-9.71],[2.72,-9.77],[4.05,-9.82],[5.50,-9.89],
      [6.99,-9.95],[8.46,-10.04],[9.83,-10.12],[11.28,-10.12],[-11.67,-6.12],
      [-11.64,-3.42],[-11.61,-.77],[-11.56,2.02],[-11.51,4.79],[-11.47,7.57],
      [-11.30,9.75],[-9.54,10.48],[-7.83,10.54],[-6.05,10.67],[-4.24,10.75],
      [-2.46,10.83],[-.62,10.98],[4.48,9.86],[5.60,8.19],[7.54,7.86],[8.26,7.83]],
    replacesBuildings:['NL.IMBAG.Pand.0193100000019348'],
    description:'Zwolse doopsgezinde schuilkerk aan de Wolweverstraat, met neoclassicistische straatgevel, afgewolfde mansardekap en lage platte achterbouw.',
    realWorld:{
      address:'Wolweverstraat 9, Zwolle',firstDocumentedWorship:1638,
      streetFacadePeriod:'1846–1856',mainRoofDesign:1868,frontRoofRenovation:1975,
      monumentStatus:'Rijksmonument 41893',bagFootprintM2:335.87,groundNapM:groundNap,
      hallRidgeNapM:16.04,highestAhn6RoofReturnNapM:16.047,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/41893',
      'https://www.zwolle.nl/erfgoed/doopsgezinde-kerk',
      'https://www.tijdbeeld.com/project/doopsgezinde-kerk/introductie',
      'https://www.tijdbeeld.com/project/doopsgezinde-kerk/tijdlijn',
      'https://www.tijdbeeld.com/project/doopsgezinde-kerk/waardering',
      'https://commons.wikimedia.org/wiki/Category:Doopsgezinde_Kerk_(Zwolle)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0193100000019348',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
