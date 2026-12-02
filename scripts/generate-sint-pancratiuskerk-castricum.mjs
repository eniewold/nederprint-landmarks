import { box, circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-pancratiuskerk-castricum';
const origin = [106263,506981];
const angle = -31.25 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .51;
const base = -.62;
const z = nap => nap - groundNap;
const outline = [
  [-15,-25.15],[13.86,-25.18],[13.62,-20.85],[14.29,-20.56],[13.82,-19.88],
  [16.56,-17.48],[18.78,-17.08],[18.62,-19.96],[27.15,-19.81],[26.92,-9.16],
  [30.12,-7.98],[31.96,-4.31],[32.86,-4.29],[32.82,-3.51],[31.77,-3.51],
  [30.62,-.31],[26.8,1.52],[27.03,10.59],[21.66,10.54],[19.68,12.62],
  [16.52,9.79],[13.99,12.03],[13.64,13.10],[13.34,12.32],[9.53,12.33],
  [9.16,13.3],[8.67,12.86],[8.92,11.91],[6.04,9.8],[5.91,8.97],[6.02,5.27],
  [-3.51,5.17],[-3.60,6.14],[-4.18,6.20],[-4.13,5.20],[-8.54,5.2],
  [-8.56,6.15],[-9.06,6.11],[-9.03,5.16],[-10.06,5.21],[-10.09,6.44],
  [-12.64,6.28],[-12.66,5.23],[-13.74,5.2],[-13.73,5.98],[-14.33,5.97],
  [-14.39,5.19],[-16.89,5.06],[-18.46,3.77],[-18.34,2.02],[-17.06,.82],
  [-17.05,.2],[-21.97,.13],[-22.03,-8.08],[-19.30,-8.04],[-19.32,-9.42],
  [-18.65,-10.20],[-18.64,-17.08],[-16.54,-17.06],[-16.54,-21.33],
  [-11.31,-21.25],[-11.27,-24.02],[-14.97,-24.03],
];
const envelope = prism(outline,base,27);
function roof([x0,y0,x1,y1],planes) {
  const part = envelope.intersect(box(x0,y0,base-.12,x1,y1,26));
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },part);
}
const navePlanes = [[-.002,1.537,25.751],[.001,-1.52,14.051]];
const nave = roof([-16.5,-13.80,28.10,5.35],navePlanes);
const cross = roof([5.31,-17.95,17.41,12.66],[[1.51,0,2.62],[-1.50,0,37.04]]);
const crossEnds = [
  roof([5.84,-20.64,17.43,-14.45],[[1.51,0,2.70],[-1.50,0,37.05],[0,1.15,36.55]]),
  roof([5.44,6.82,17.41,13.32],[[1.51,0,2.65],[-1.50,0,37.05],[0,-1.24,28.34]]),
];
const choir = roof([26.9,-9.20,33.02,1.62],[
  ...navePlanes,[-1.468,.641,61.374],[-.672,-1.395,32.232],
]);
function smallGable(x,y0,y1,peak,slope,sidePlane) {
  return roof([x-2.53,y0,x+2.53,y1],[
    [slope,0,peak-slope*x],[-slope,0,peak+slope*x],...sidePlane,
  ]);
}
const aisleSpans = [-11.38,-6.04,-1.32,3.73];
const aisleGables = aisleSpans.flatMap(x => [
  smallGable(x,-14.32,-8.40,11.85,1.51,[[0,0,12.33]]),
  smallGable(x,1.85,6.56,11.85,1.50,[[0,0,12.33]]),
]);
const endRooms = [
  roof([16.80,-19.98,25.92,-8.83],[[1.38,0,-13.1],[-1.37,0,39.58],[0,1.33,32.2],[0,-1.66,-4.46]]),
  roof([16.48,1.05,25.90,12.63],[[1.33,0,-12.1],[-1.34,0,39.00],[0,1.72,7.53],[0,-1.34,21.53]]),
  roof([20.80,-20.0,27.18,-10.35],[[1.285,0,-23.32],[-1.307,0,39.74],[0,1.27,29.35]]),
  roof([20.75,4.49,27.18,10.81],[[1.22,0,-21.78],[-1.31,0,39.85],[0,-1.29,17.87]]),
];
const southLink = roof([-18.8,-25.23,14.31,-11.69],[[0,.040,5.22]]);
const frontAnnex = [
  roof([-18.68,-17.15,-13.7,-9.44],[[1.255,0,27.37],[-1.122,0,-10.98],[0,1.135,23.20],[0,-1.135,-3.46]]),
  roof([-18.58,.15,-13.3,6.54],[[0,-1.55,13.82],[0,1.55,6.84]]),
];

// De terugwijkende voet van de leien naald volgt de gemeten torenschouder.
const tower = box(-22.0,-8.08,base,-13.83,.17,z(27.89));
function rectangularRing(cx,cy,hx,hy,level) {
  return ring3(rect(cx-hx,cy-hy,cx+hx,cy+hy),z(level));
}
const lowMoulding = hull([
  ...rectangularRing(-17.92,-3.95,4.07,4.10,27.28),
  ...rectangularRing(-17.92,-3.95,4.32,4.29,27.77),
  ...rectangularRing(-17.92,-3.95,4.17,4.15,28.05),
]);
const spire = hull([
  ...rectangularRing(-17.92,-3.95,4.17,4.15,28.03),
  ...rectangularRing(-17.95,-3.90,3.42,3.48,29.20),
  [-17.99,-3.61,z(48.46)],
]);
const stairCenter = [-18.10,-8.95];
const stairOutline = circle(stairCenter,1.70,8,Math.PI/8);
const stairs = prism(stairOutline,base,z(22.40));
const stairSpire = hull([
  ...ring3(stairOutline,z(21.54)),
  ...ring3(circle(stairCenter,1.79,8,Math.PI/8),z(22.08)),
  [stairCenter[0],stairCenter[1],z(27.65)],
]);

function cut(width,sill,head,rise,depth,project) {
  const w = width/2;
  const path = [[-w,sill],[w,sill],...Array.from({length:11},(_,i) => {
    const a = i*Math.PI/10;
    return [w*Math.cos(a),head-rise+rise*Math.sin(a)];
  })];
  const face = (d,drop) => path.map(([u,lev]) => [...project(u,d),z(lev===sill?lev:lev-drop)]);
  return hull([...face(.74,-.87),...face(-depth,depth+.20)]);
}
const west = (wall,at) => (u,d) => [wall-d,at+u];
const side = (wall,at,sgn) => (u,d) => [at+u,wall+sgn*d];
const portal = [
  cut(2.85,.86,4.83,1.25,.57,west(-22,-3.93)),
  cut(2.92,5.70,16.3,2.36,.51,west(-22,-3.93)),
];
const louvres = [-2.32,0,2.32].flatMap(t => [
  cut(1.46,20.36,26.00,1.06,.45,west(-22,-3.93+t)),
  cut(1.42,20.36,26.00,1.06,.41,side(-8.08,-17.93+t,-1)),
  cut(1.42,20.36,26.00,1.06,.41,side(.17,-17.93+t,1)),
  cut(1.42,20.36,26.00,1.06,.41,(u,d)=>[-13.83+d,-3.93+t+u]),
]);
const aisleWindows = aisleSpans.flatMap((x,i)=>[
  cut(1.88,3.51,9.60,1.18,.39,side(-13.80,x,-1)),
  cut(1.88,3.51,9.24,1.18,.26,side(i===0 ? 6.35 : 5.23,x,1)),
]);
const transeptWindows = [-1.57,0,1.57].flatMap(a=>[
  cut(1.22,5.10,14.21+(.4-Math.abs(a)*.5),1.01,.36,side(12.32,11.44+a,1)),
  cut(1.22,5.10,14.04+(.4-Math.abs(a)*.5),1.01,.36,side(-19.89,11.44+a,-1)),
]);
const rearWindows = [
  cut(1.80,7.26,14.59,1.23,.42,(u,d)=>[32.13+d,-3.85+u]),
  cut(1.45,7.16,14.07,1.14,.39,(u,d)=>[31.24+.88*d+.34*u,-6.10-.34*d+.88*u]),
  cut(1.45,7.16,14.07,1.14,.39,(u,d)=>[31.24+.88*d-.34*u,-1.49+.34*d+.88*u]),
];
const clock = hull([
  [-22.47,-3.94,z(18.5)],[-22.47,-4.65,z(17.67)],[-22.47,-3.94,z(16.85)],
  [-22.47,-3.23,z(17.67)],[-21.72,-3.94,z(18.9)],[-21.72,-4.8,z(17.48)],
  [-21.72,-3.94,z(16.85)],[-21.72,-3.08,z(17.48)],
]);
const groundFloor = prism(outline,base,z(3.21));
const church = union([groundFloor,nave,cross,...crossEnds,choir,...aisleGables,
  ...endRooms,southLink,...frontAnnex,tower,lowMoulding,spire,stairs,stairSpire])
  .subtract(union([...portal,...louvres,...aisleWindows,...transeptWindows,...rearWindows,clock]));

if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Verwacht één gesloten kerkgebouw zonder onbedoelde openingen');
}
const steepFaces = downFaces(church,base);
if (steepFaces.length) throw new Error(JSON.stringify(steepFaces));

await writeLandmark({
  slug,base,nodes:[['building:kerk',church]],
  catalog: {
    name:'Sint-Pancratiuskerk (Castricum)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-24,-8],[-24,-1],[-19,6],[-8,8],[1,8],[6,14],[16,15],[24,13],
      [31,5],[34,-3],[31,-11],[29,-18],[21,-23],[10,-28],[-4,-28],[-19,-19]],
    replacesBuildings:['NL.IMBAG.Pand.0383100000016034'],
    description:'Neogotische driebeukige kruiskerk met vierkante westtoren, achtzijdige traptoren, reeksen zijtopgevels en een driezijdig koor.',
    realWorld:{naveRidgeMetresAboveNap:19.88,spireMetresAboveNap:48.46,towerShoulderMetresAboveNap:27.9,referenceGroundMetresAboveNap:groundNap},
    sources:[
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0383100000016034',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://www.openmonumentendag.nl/monument/rooms-katholieke-kerk-sint-pancratiuskerk/',
      'https://www.castricum.nl/fileadmin/Castricum/documenten-per-onderwerp/erfgoed-archeologie/Gemeentelijk-erfgoedregister-Castricum-2025.pdf',
      'https://www.oud-castricum.nl/categorie-activiteiten/categorie-jaarboeken/stuyt-jan-architect-jaarboek-33-2010-pg-75-84/',
    ],
  },
});
