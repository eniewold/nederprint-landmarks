import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'immanuelkerk-driebergen-rijsenburg';
const origin = [147816,451249];
const angle = -140.35 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 4.96;
const base = -.72;
const floor = groundNap + base;
const z = nap=>nap-groundNap;
const rect = (x0,y0,x1,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const loft = sections=>hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,base,z(30)));
}

// Oorspronkelijke zaalkerk en de haaks daarop aangebouwde zaal uit 1937.
const hallPlanes = [[-.003,-.781,19.746],[0,.788,11.212]];
const hall = roofed([[-19.43,-.51],[.72,-.51],[.70,11.47],[-19.40,11.50]],hallPlanes);
const frontGable = roofed(rect(-19.62,-.48,-18.96,11.48),
  hallPlanes.map(([a,b,c])=>[a,b,c+.12]));
const sideHallPlanes = [[-.728,-.004,13.128],[.728,-.002,21.762]];
const sideHall = roofed([[-12.56,-14.03],[.65,-14.05],[.79,-3.45],[-12.53,-3.46]],
  sideHallPlanes);
const sideGable = roofed(rect(-12.57,-14.12,.62,-13.62),
  sideHallPlanes.map(([a,b,c])=>[a,b,c+.11]));
const sideInterior = roofed([[-12.54,-4.04],[.89,-4.13],[.91,4.14],[-12.52,4.12]],
  [[.723,.002,19.745],[-.716,.003,11.227]]);

// Achteraanbouw met platte kap en omliggende afzonderlijke gabledelen.
const rear = roofed([[.62,-12.84],[3.12,-12.86],[3.13,-14.06],[16.83,-14.07],
  [16.85,9.96],[.62,9.98]],[[-.002,0,8.93]]);
const rearNorthGable = roofed([[.59,.88],[4.43,.88],[4.42,10.06],[.55,11.45]],
  [[.014,-.827,18.453],[-.006,.827,9.462]]);
const rearMiddleGable = roofed([[-.21,-10.51],[4.41,-10.54],[4.40,-1.23],[-.22,-1.21]],
  [[-.001,.827,19.754],[.001,-.827,8.230]]);
const rearSouthGable = roofed([[3.14,-14.04],[10.49,-14.04],[10.23,-10.87],[3.14,-10.82]],
  [[-.007,1.667,32.255],[-.012,-1.732,-9.793]]);
const rearRoom = roofed(rect(.64,-12.80,4.01,-7.12),[[-.012,-.003,11.40]]);
const roofLantern = box(11.29,-6.34,z(8.57),14.27,-2.05,z(9.91));

const chimney = loft([[rect(.62,-7.53,1.61,-6.51),12.32],
  [rect(.62,-7.53,1.61,-6.51),17.57],[rect(.60,-7.55,1.63,-6.49),17.72]]);
const vent = loft([[rect(-8.40,4.77,-6.89,6.21),14.54],
  [rect(-8.40,4.77,-6.89,6.21),17.02],[rect(-8.43,4.74,-6.86,6.24),17.22]]);

function face(x,y,nx,ny) {
  return (u,d)=>[x-ny*u+nx*d,y+nx*u+ny*d];
}
function strip(f,u0,u1,d0,d1) {
  return [f(u0,d0),f(u1,d0),f(u1,d1),f(u0,d1)];
}
function buttress(f,width,reach,shoulder,head) {
  const section=(half,r)=>strip(f,-half,half,-.26,r);
  return loft([
    [section(width/2,reach),floor],
    [section(width/2,reach),shoulder],
    [section(width*.47,reach*.43),shoulder+.34],
    [section(width*.47,reach*.43),head],
  ]);
}
const flanks = [
  ...[-16.81,-13.56,-10.30,-7.04,-3.78,-.52].map(x=>
    buttress(face(x,11.49,0,1),.93,.36,7.44,9.63)),
  ...[-16.81,-13.56].map(x=>buttress(face(x,-.51,0,-1),.95,.36,7.42,9.61)),
];
const sideFace = face(-5.92,-14.11,0,-1);
const sideFlanks = [-3.61,3.55].map(u=>
  buttress(face(-5.92+u,-14.05,0,-1),.93,.42,8.17,10.53));

// Vierkante torenschacht, een lage overgangskap en achtkante lantaarn.
const tc = [-19.45,5.51];
const towerRect = (hw,hd)=>rect(tc[0]-hw,tc[1]-hd,tc[0]+hw,tc[1]+hd);
const towerOct = half=>circle(tc,half/Math.cos(Math.PI/8),8,Math.PI/8);
const body = loft([
  [rect(-21.18,3.76,-17.67,7.24),floor],
  [rect(-21.18,3.76,-17.67,7.24),15.57],
  [towerRect(1.70,1.70),16.33],
]);
const underCornice = loft([
  [towerRect(1.68,1.67),16.02],[towerRect(1.84,1.82),16.26],[towerRect(1.84,1.82),16.51],
]);
const foot = loft([[towerRect(1.82,1.80),16.47],[towerOct(1.16),17.53]]);
const lantern = loft([[towerOct(1.16),17.42],[towerOct(1.16),19.85]]);
const lanternCornice = loft([
  [towerOct(1.15),19.62],[towerOct(1.34),19.96],[towerOct(1.34),20.18],
]);
const spireTip = 27.28;
const spire = loft([[towerOct(1.29),20.12],[towerOct(.76),22.40],
  [towerOct(.28),25.78],[[tc],spireTip]]);

function recess(f,u,profile,depth,extent=.56) {
  return hull([-depth,extent].flatMap(d=>
    profile.map(([du,nap])=>[...f(u+du,d),z(nap+1.23*d)])));
}
function window(f,u,width,sill,head,depth) {
  const w=width/2;
  return recess(f,u,[[-w,sill],[w,sill],[w,head],[-w,head]],depth);
}
function arch(f,u,width,sill,spring,head,depth) {
  const w=width/2,r=head-spring;
  return recess(f,u,[[-w,sill],[w,sill],[w,spring],[.91*w,spring+.58*r],
    [.57*w,spring+.89*r],[0,head],[-.57*w,spring+.89*r],[-.91*w,spring+.58*r],[-w,spring]],depth);
}

const towerFace = face(-21.18,5.51,-1,0);
const towerDetails = [
  arch(towerFace,0,1.96,5.55,7.41,8.37,.34),
  arch(towerFace,0,1.10,10.44,12.76,13.37,.29),
  recess(towerFace,0,circle([0,14.85],.54,10),.28),
  ...[-1,1].map(n=>recess(face(-19.53,5.51+1.71*n,0,n),0,circle([0,14.85],.54,10),.24)),
];
const northWall = face(-9.65,11.50,0,1);
const southWall = face(-15.53,-.51,0,-1);
const hallDetails = [
  ...[-7.74,-4.48,-1.22,2.04,5.30,8.56].map(u=>
    arch(northWall,u,1.69,7.34,9.43,10.54,.34)),
  ...[-1.28,1.97].map(u=>arch(southWall,u,1.68,7.32,9.43,10.55,.34)),
  ...[-3.73,3.71].map(u=>arch(face(-19.62,5.51,-1,0),u,1.47,7.23,9.82,10.97,.31)),
];
const sideDetails = [
  arch(sideFace,0,2.08,7.52,10.76,12.10,.35),
  ...[-4.67,-2.95,-1.21,1.1,2.82,4.54].map(u=>
    window(face(16.85,-1.28,1,0),u,1.27,5.55,7.79,.27)),
];
const louvre = towerOct(1.16);
const lanternDetails = louvre.flatMap((p,i)=>{
  if(i%2!==0)return [];
  const q=louvre[(i+1)%louvre.length],dx=q[0]-p[0],dy=q[1]-p[1],l=Math.hypot(dx,dy);
  const f=face((p[0]+q[0])/2,(p[1]+q[1])/2,dy/l,-dx/l);
  return [arch(f,0,.91,17.92,18.97,19.50,.19)];
});

const whole = union([hall,frontGable,sideHall,sideGable,sideInterior,rear,rearNorthGable,
  rearMiddleGable,rearSouthGable,rearRoom,roofLantern,chimney,vent,...flanks,...sideFlanks,
  body,underCornice,foot,lantern,lanternCornice,spire]);
const landmark = whole.subtract(union([...towerDetails,...hallDetails,...sideDetails,...lanternDetails]));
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
    name:'Immanuëlkerk (Driebergen-Rijsenburg)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-22.95,3.64],[-23.09,6.99],[-21.74,9.94],[-20.20,13.11],
      [-16.86,13.19],[-13.50,13.18],[-10.14,13.25],[-6.78,13.24],[-3.42,13.19],
      [-.08,13.15],[2.78,11.70],[5.87,11.53],[9.18,11.58],[12.52,11.59],[15.81,11.58],
      [18.38,9.84],[18.43,6.48],[18.46,3.13],[18.49,-.23],[18.47,-3.59],
      [18.43,-6.94],[18.41,-10.30],[18.36,-13.67],[15.25,-15.58],[11.89,-15.61],
      [8.52,-15.63],[5.12,-15.64],[1.74,-15.62],[-1.62,-15.60],[-4.98,-15.59],
      [-8.33,-15.57],[-11.67,-15.55],[-20.33,1.87],[-21.02,.08]],
    replacesBuildings:['NL.IMBAG.Pand.1581100000000528'],
    description:'Neorenaissance-zaalkerk met rondboogvensters, vierkante halfingebouwde torenschacht, achtkante lantaarn en aangebouwde zalen.',
    realWorld:{
      address:'Engweg 30–32, Driebergen-Rijsenburg',construction:1888,sideHallExtension:1937,
      architect:'E.G. Wentink',monumentStatus:'Gemeentelijk monument Utrechtse Heuvelrug',
      bagFootprintM2:815.20,groundNapM:groundNap,originalHallRidgeNapM:15.49,
      sideHallRidgeNapM:17.49,highestAhn4SpireReturnNapM:27.227,spireTipNapM:spireTip,
    },
    sources:[
      'https://cuatro.sim-cdn.nl/heuvelrug/uploads/kerkenvisie_gemeente_utrechtse_heuvelrug_een_verkenning_naar_de_gebedshuizen_en_de_toekomstverwachtingen_januari_2025.pdf?cb=vvMqQHOU#page=46',
      'https://www.openmonumentendag.nl/wp-content/uploads/2023/08/3-Fiets-en-Wandelroutes-OMD-Driebergen-Rijsenburg-2025.pdf#page=22',
      'https://cgk.nl/gemeenten/driebergen/',
      'https://commons.wikimedia.org/wiki/Category:Immanuelkerk_(Driebergen-Rijsenburg)',
      'https://www.reliwiki.nl/index.php/Driebergen-Rijsenburg,_Engweg_30_-_Immanu%C3%ABlkerk',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1581100000000528',
      'https://www.ahn.nl/',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
    ],
  },
});
