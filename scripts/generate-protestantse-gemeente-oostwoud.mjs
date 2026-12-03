import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

// De grondcontour volgt BAG. LoD2.2 en AHN geven de dakvlakken in NAP.
// De houten dakruiter en de raamopeningen volgen schuine foto’s en het AHN.
const slug = 'protestantse-gemeente-oostwoud';
const origin = [135036,526519];
const angle = -3.22 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .085;
const base = -.66;
const z=nap=>nap-groundNap;
const churchPlan = [
  [6.22,-9.12],[7.43,-8.71],[7.78,-9.09],[8.47,-8.70],[8.14,-7.98],[9.33,-6.55],
  [9.98,-6.58],[10.31,-5.45],[10.01,-2.87],[9.58,-3.10],[8.13,-1.26],[8.55,-.80],
  [8.04,-.52],[7.63,-1.01],[5.92,-.49],[5.91,.20],[4.87,.40],[4.69,6.45],[3.65,8.36],
  [1.88,10.11],[-.73,10.19],[-2.48,8.92],[-3.99,6.88],[-4.18,.52],[-4.94,.50],
  [-5.12,-.28],[-7.25,-.29],[-7.27,.58],[-8.34,.49],[-8.43,-.25],[-12.04,.05],
  [-12.12,.73],[-12.97,.78],[-13.27,-.21],[-13.98,-.32],[-13.92,-1.34],[-13.21,-1.36],
  [-13.27,-4.22],[-13.85,-4.21],[-13.78,-5.20],[-13.21,-5.28],[-13.36,-7.63],[-13.95,-7.72],
  [-13.85,-8.75],[-13.12,-8.75],[-13.15,-9.71],[-11.62,-9.77],[-11.66,-9.01],[-8.32,-9.05],
  [-8.17,-9.78],[-7.06,-9.72],[-7.01,-9.01],[-4.92,-9.04],[-4.93,-9.77],[-3.92,-9.72],
  [-3.88,-8.96],[-1.76,-9.08],[-1.63,-9.82],[-.51,-9.87],[-.47,-9.09],[1.71,-9.17],
  [1.64,-9.89],[2.87,-9.86],[2.86,-9.20],[4.87,-9.25],[4.98,-9.84],[6.16,-9.83],
];
const annexPlan = [[10.14,-5.49],[15.94,-3.38],[12.22,7.94],[7.05,6.05],[9.90,-2.90]];

function trimRoof(solid,planes) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },solid);
}

const footprint=prism(churchPlan,base,z(21));
function cappedChurch([x0,y0,x1,y1],planes) {
  return trimRoof(footprint.intersect(box(x0,y0,base-.12,x1,y1,z(21))),planes);
}

// Dakvlakken van het 18e-eeuwse schip en de vijfzijdige koorsluiting.
const nave = cappedChurch([-14.10,-10.04,10.43,.88], [
  [.0001,1.5237,20.6817],[.0066,-1.5608,6.262],[-1.4985,.0386,21.0588],
  [-1.2378,-.8292,15.4435],[-1.2245,1.0167,24.4643],
]);
// Noorderuitbouw met eigen vijf schildvlakken en lagere nok.
const northExtension = cappedChurch([-5.01,-3.07,5.97,10.32], [
  [1.067,-.0146,11.061],[-1.0217,-.0255,11.4489],[-.0068,-1.2632,19.4714],
  [-.7671,-.904,16.987],[.8096,-1.0546,18.0357],
]);
const consistory = trimRoof(prism(annexPlan,base,z(10)), [[.695,.2421,-2.1348],[-.6862,-.278,14.468]]);

function rectRing([x,y],a,b) {
  return [[x-a,y-b],[x+a,y-b],[x+a,y+b],[x-a,y+b]];
}
const loft=sections=>hull(sections.flatMap(([poly,level])=>ring3(poly,z(level))));
const lowerCentre=[-11.31,-4.86];
const topCentre=[-11.48,-4.93];
const riderBase=loft([
  [rectRing(lowerCentre,1.91,2.14),groundNap+base],
  [rectRing(lowerCentre,1.91,2.14),13.56],
  [rectRing(topCentre,1.49,1.52),16.33],
  [rectRing(topCentre,1.45,1.49),16.50],
]);

function octSquare([x,y],half,corner) {
  return [[x-half+corner,y-half],[x+half-corner,y-half],[x+half,y-half+corner],
    [x+half,y+half-corner],[x+half-corner,y+half],[x-half+corner,y+half],
    [x-half,y+half-corner],[x-half,y-half+corner]];
}
const upperTower=loft([
  [octSquare(topCentre,1.43,.53),16.44],
  [octSquare(topCentre,1.43,.53),18.86],
]);
const cap=loft([
  [octSquare(topCentre,1.43,.53),18.66],
  [octSquare(topCentre,1.66,.56),18.97],
  [octSquare(topCentre,1.65,.55),19.18],
]);
const spireCentre=[-11.47,-4.97];
const oct = r => circle(spireCentre,r,8,Math.PI/8);
const spire=union([
  loft([[oct(1.48),19.09],[oct(1.30),19.56],[oct(.78),22.45]]),
  loft([[oct(.78),22.45],[oct(.43),24.94],[oct(.21),26.43],[[spireCentre],26.99]]),
]);

function opening([x,y],[nx,ny],w,sill,shoulder,head,depth=.46,outside=.48) {
  const b=w/2;
  const shape=[[-b,sill],[b,sill],[b,shoulder],[.89*b,head-.47*(head-shoulder)],
    [.54*b,head-.14*(head-shoulder)],[0,head],[-.54*b,head-.14*(head-shoulder)],
    [-.89*b,head-.47*(head-shoulder)],[-b,shoulder]];
  return hull([-depth,outside].flatMap(d=>shape.map(([u,h],i)=>[
    x+nx*d-ny*u,y+ny*d+nx*u,z(h+(i>=2?1.18*d:0)),
  ])));
}

function edgeOpening(start,end,w,sill,shoulder,head,depth=.43) {
  const [x,y]=[(start[0]+end[0])*.5,(start[1]+end[1])*.5];
  const dx=end[0]-start[0],dy=end[1]-start[1],l=Math.hypot(dx,dy);
  return opening([x,y],[dy/l,-dx/l],w,sill,shoulder,head,depth);
}

function oculus([x,y],[nx,ny],nap,r,depth=.32) {
  return hull([-depth,.40].flatMap(d=>Array.from({length:12},(_,i)=>{
    const a=2*Math.PI*i/12;
    const u=r*Math.cos(a);
    return [x+nx*d-ny*u,y+ny*d+nx*u,z(nap+r*Math.sin(a)+Math.max(0,Math.sin(a))*1.18*d)];
  })));
}

const cuts = [];
const southBays = [
  [[-11.66,-9.01],[-8.32,-9.05]], [[-7.01,-9.01],[-4.92,-9.04]],
  [[-3.88,-8.96],[-1.76,-9.08]], [[-.47,-9.09],[1.71,-9.17]],
  [[2.86,-9.2],[4.87,-9.25]],
];
for (const [i,[start,end]] of southBays.entries()) {
  cuts.push(edgeOpening(start,end,i===0?1.72:1.55,i===0?3.29:2.52,4.90,i===0?5.93:6.11,.48));
}
cuts.push(edgeOpening(...southBays[0],1.50,.24,2.49,2.77,.52));
for (const [start,end] of [
  [[6.22,-9.12],[7.43,-8.71]],[[8.14,-7.98],[9.33,-6.55]],
  [[10.31,-5.45],[10.01,-2.87]],[[9.58,-3.10],[8.13,-1.26]],[[7.63,-1.01],[5.92,-.49]],
]) cuts.push(edgeOpening(start,end,1.10,2.46,4.58,5.53,.39));
for (const [start,end] of [
  [[4.69,6.45],[3.65,8.36]],[[3.65,8.36],[1.88,10.11]],[[1.88,10.11],[-.73,10.19]],
  [[-.73,10.19],[-2.48,8.92]],[[-2.48,8.92],[-3.99,6.88]],
  [[-3.99,6.88],[-4.18,.52]],[[4.87,.40],[4.69,6.45]],
]) cuts.push(edgeOpening(start,end,1.30,2.63,4.88,6.10,.47));
cuts.push(
  edgeOpening([-5.12,-.28],[-7.25,-.29],1.29,2.43,4.23,5.29,.49),
  opening([-10.17,-.10],[0,1],1.16,.19,2.15,2.46,.38),
  oculus([-10.17,-.10],[0,1],3.54,.56),
  oculus([-13.25,-4.75],[-1,0],8.17,.49),
  edgeOpening([12.22,7.94],[7.05,6.05],1.25,1.25,2.56,2.80,.36),
  edgeOpening([10.14,-5.49],[15.94,-3.38],1.34,1.25,2.58,2.81,.38),
);
for (const [nx,ny] of [[0,1],[0,-1],[1,0],[-1,0]]) {
  const point=[topCentre[0]+nx*1.43,topCentre[1]+ny*1.43];
  cuts.push(opening(point,[nx,ny],1.23,16.74,18.01,18.65,.50,.29));
}

const silhouette=union([nave,northExtension,consistory,riderBase,upperTower,cap,spire]);
const landmark=silhouette.subtract(union(cuts));
const parts=landmark.decompose();
if (landmark.status()!=='NoError'||parts.length!==1||landmark.genus()!==0) {
  throw Error(JSON.stringify({g:landmark.genus(),p:parts.map(p=>[p.volume(),p.boundingBox()])}));
}
const steep=downFaces(landmark,base);
if (steep.length) throw Error(JSON.stringify(steep));

await writeLandmark({
  slug, base, nodes: [['building:kerk',landmark]],
  catalog: {
    name: 'Protestantse Gemeente (Oostwoud)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-15,-9],[-15,-4],[-14,1],[-12,2],[-9,2],[-6,2],[-5,5],[-5,8],[-3,11],[-.8,11.4],
      [2,11.4],[5,9],[6,6],[9,9],[12,9],[14,7],[16,5],[17,-3],[14,-6],[11,-8],[8,-10], [4,-11.2],
      [0,-11.2],[-4,-11],[-8,-11],[-12,-11]],
    replacesBuildings: ['NL.IMBAG.Pand.0420100000011663'],
    description: 'Hervormde zaalkerk met vijfzijdig koor, noordelijke uitbouw, negentiende-eeuwse consistorie en een houten dakruiter met achtzijdige spits.',
    realWorld: {
      nationalMonuments:[30667,30668], construction:'1753; uitbouw en consistorie negentiende eeuw', bagFootprintM2:356.52,
      groundNapM:groundNap, churchRoofRidgeNapM:13.57, northExtensionRidgeNapM:11.32,
      roofTurretTipNapM:26.99, ahnHighestTurretReturnNapM:27.585,
    },
    sources: [
      'https://kennis.cultureelerfgoed.nl/index.php/Monumenten/30667',
      'https://www.monumenten.nl/monument/30668',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk_(Oostwoud)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0420100000011663',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
