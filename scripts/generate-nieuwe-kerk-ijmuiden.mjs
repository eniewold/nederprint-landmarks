// Nieuwe Kerk in IJmuiden, W.A. Forsyth en G. Meppelink, 1910–1911.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'nieuwe-kerk-ijmuiden';
const origin = [101729, 497481];
const angle = Math.atan2(-0.004, 1);
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 8.02;
const base = 0;
const nap = z => z - groundNap;

function roofed(plan, planes) {
  let solid = prism(plan, base, 33);
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n], -nap(c)/n);
  }
  return solid;
}
function taper(lower, upper, lo, hi) {
  return hull([...ring3(lower,nap(lo)),...ring3(upper,nap(hi))]);
}

// Middenschip en rechte koorafsluiting. De nok helt licht naar de viering.
const northNave = [[-5.62,-3.22],[5.64,-3.21],[5.54,19.65],
  [5.50,20.18],[-5.61,20.14]];
const southChoir = [[-4.49,-13.95],[-4.47,-15.57],[-3.62,-15.52],[-3.62,-14.67],
  [4.50,-14.69],[4.50,-15.43],[5.39,-15.43],[5.25,-9.50],[5.65,-9.04],
  [6.07,-8.60],[6.36,-8.02],[5.59,-3.00],[-5.94,-3.00],[-5.95,-13.94]];
const parts = [
  roofed(northNave,[[1.209,0.008,23.165],[-1.219,-0.013,23.297]]),
  roofed(southChoir,[[1.209,0.008,23.165],[-1.235,-0.014,23.252]]),
];

// Beide transeptarmen en de lage beuken onder lessenaardaken.
const westArm = [[-14.12,0.28],[-13.90,-8.52],[0.44,-8.52],
  [0.41,2.38],[-14.28,2.38]];
const eastArm = [[-0.44,-8.04],[14.98,-8.08],[14.98,-7.22],
  [14.56,-7.24],[14.42,1.24],[14.28,2.38],[-0.48,2.38]];
parts.push(roofed(westArm,[[-0.010,1.223,26.519],[0.009,-1.216,18.901]]),
  roofed(eastArm,[[-0.009,1.231,26.526],[-0.002,-1.213,18.934]]),
  roofed([[-7.62,2.13],[-5.38,2.12],[-5.42,19.58],[-7.64,19.57]],[[0.982,0.005,21.245]]),
  roofed([[5.36,2.13],[7.87,2.14],[7.71,19.57],[5.37,19.59]],[[-0.978,-0.011,21.279]]),
  roofed([[-14.05,2.08],[-5.63,2.10],[-5.62,4.14],[-9.15,4.10],
    [-13.33,4.10],[-14.06,4.61]],[[0.013,-0.977,17.764]]),
  roofed([[5.78,2.10],[14.28,2.09],[14.22,4.73],[13.64,4.74],[13.65,4.21],
    [7.89,4.17],[5.77,4.16]],[[-0.002,-0.971,17.692]]));
parts.push(roofed([[-6.80,-13.95],[-4.43,-13.97],[-4.43,-8.28],[-6.79,-8.23]],
  [[0.527,0.006,19.552]]));

// Consistorie aan de zuidwestkant en het verbindingsdak tussen beide kappen.
const consistory = [[-14.12,0.28],[-13.57,-20.47],[-13.56,-20.78],[-7.61,-20.78],
  [-7.77,-17.98],[-7.80,-17.42],[-7.95,-13.86],[-7.56,-8.38],[-13.94,-8.31]];
parts.push(roofed(consistory,[[1.254,0.007,30.033],[-1.232,-0.003,1.950]]),
  roofed([[-11.09,-14.46],[-6.61,-13.94],[-6.61,-8.30],[-11.10,-8.30]],
    [[-0.013,0.648,21.051]]));

// Portaaluitbouw met eigen lessenaardak, kleine puntgevel en gemetselde stoep.
parts.push(roofed(rect(-5.60,19.52,5.48,20.16),[[0.009,-0.76,28.68]]),
  roofed(rect(-2.086,19.76,1.916,20.472),[[1.04,0,15.92],[-1.04,0,15.81]]),
  taper(rect(-1.75,20.26,1.63,21.17),rect(-1.58,20.20,1.47,20.79),8.02,8.48));

// De gerestaureerde achtzijdige dakruiter staat op de viering. De voet
// doordringt beide dakvlakken, zodat ook de overgangen geprint kunnen worden.
const [tx,ty] = [0.12,-3.15];
const oct = r => circle([tx,ty],r,8,Math.PI/8);
const spireNap = 31.83;
parts.push(taper(oct(1.47),oct(1.18),21.25,24.83),
  taper(oct(1.16),oct(0.94),24.76,25.32),
  prism(oct(0.94),nap(25.24),nap(27.27)),
  taper(oct(0.92),oct(1.12),26.76,27.33),
  taper(oct(1.09),oct(0.56),27.31,28.41),
  taper(oct(0.555),oct(0.065),28.36,spireNap));

// Gemetselde steunberen met afgeschuinde afdekking.
function buttress([x,y],[nx,ny],width,depth,top) {
  function plan(d0,d1,half) {
    return [[d0,-half],[d1,-half],[d1,half],[d0,half]].map(([u,v])=>[
      x+nx*u-ny*v,y+ny*u+nx*v,
    ]);
  }
  return hull([...ring3(plan(-0.58,depth,width/2),base),
    ...ring3(plan(-0.51,depth,width/2),nap(top-0.92)),
    ...ring3(plan(-0.51,0.04,width/2-0.04),nap(top))]);
}
for(const [x,side,ys] of [
  [-7.65,-1,[6.81,11.23,15.74,19.15]],
  [7.77,1,[6.85,11.35,15.82,19.23]],
]) {
  for(const y of ys) parts.push(buttress([x,y],[side,0],.72,.46,13.43));
}
for(const [x,y,nx,ny,w,d,top] of [
  [5.31,19.85,.57,.82,.83,.47,15.91],[-5.37,19.85,-.57,.82,.83,.47,16.01],
  [9.78,4.22,0,1,.75,.49,13.68],[-9.48,4.19,0,1,.76,.49,13.72],
  [13.90,4.38,.67,.74,.75,.41,13.67],[-13.80,4.38,-.67,.74,.75,.46,13.67],
  [14.39,1.70,1,0,.84,.42,16.19],[-14.03,1.42,-1,0,.80,.52,16.29],
  [9.98,-8.04,0,-1,.88,.49,15.55],[-10.39,-8.40,0,-1,.80,.40,15.49],
  [5.04,-14.85,.55,-.835,.86,.61,16.01],[-4.12,-14.85,-.58,-.815,.85,.58,16.08],
  [-13.43,-20.63,-.71,-.71,.66,.55,13.06],[-7.74,-20.56,.71,-.71,.66,.56,13.07],
  [-7.77,-17.74,1,0,.65,.38,12.76],
]) parts.push(buttress([x,y],[nx,ny],w,d,top));

function pointed(width, foot, head, rise) {
  const h=width/2;
  const outline=[[-h,foot],[h,foot],[h,head-rise]];
  for(let i=1;i<=7;i+=1) {
    const t=i/7;
    outline.push([h*Math.cos(t*Math.PI/2),head-rise+rise*(.42*t+.58*Math.sin(Math.PI*t/2))]);
  }
  for(let i=outline.length-2;i>=2;i-=1) outline.push([-outline[i][0],outline[i][1]]);
  return outline;
}
function recess([x,y],[nx,ny],profile,depth=0.36) {
  const foot=Math.min(...profile.map(p=>p[1]));
  const rim=(d,drop)=>profile.map(([u,z])=>[
    x+nx*d-ny*u,y+ny*d+nx*u,nap(z<=foot+0.02?z:Math.max(foot,z-drop)),
  ]);
  return hull([...rim(0.62,-0.86),...rim(-depth,1.58*depth)]);
}
const windows=[];
for(const [y,side,low,top,width] of [[20.15,1,13.30,21.19,5.11],[-14.69,-1,12.03,20.82,4.93]]) {
  windows.push(recess([-0.07,y],[0,side],pointed(width,low,top,2.54),.40),
    recess([-0.06,y],[0,side],pointed(.62,top+0.87,top+1.23,.20),.22));
  for (const [x,head] of [[-1.83,top-1.53],[-.65,top-.69],[.62,top-.69],[1.82,top-1.53]]) {
    windows.push(recess([x,y],[0,side],pointed(.79,low+0.32,head,.65),.56));
  }
}
windows.push(recess([-.08,20.47],[0,1],pointed(2.26,8.38,12.89,1.34),.62));
for(const x of [-3.65,3.55]) {
  windows.push(recess([x,20.15],[0,1],pointed(1.38,9.79,11.95,.42),.34));
}

for(const [x,side] of [[7.77,1],[-7.64,-1]]) {
  for(const [y,w] of [[5.34,1.43],[9.04,2.28],[13.46,2.35],[17.78,1.72]]) {
    windows.push(recess([x,y],[side,0],pointed(w,9.54,12.88,.59),.42));
  }
}
for(const [x,y,w] of [[8.36,4.18,1.16],[11.68,4.20,2.18],[-8.37,4.11,1.16],[-11.63,4.10,2.15]]) {
  windows.push(recess([x,y],[0,1],pointed(w,9.60,12.82,.50),.45));
}
for(const [x,side] of [[14.49,1],[-14.03,-1]]) {
  windows.push(recess([x,-3.00],[side,0],pointed(5.42,10.31,20.54,2.64),.25),
    recess([x,-3.00],[side,0],circle([0,18.90],.59,16),.49));
  for(const [y,w,h] of [[-4.70,1.10,17.21],[-2.98,1.18,18.06],[-1.25,1.10,17.23]]) {
    windows.push(recess([x,y],[side,0],pointed(w,10.87,h,.75),.51));
  }
}
windows.push(recess([12.34,-8.06],[0,-1],pointed(1.92,8.19,11.45,.64),.40),
  recess([-10.56,-20.79],[0,-1],pointed(2.01,10.08,14.24,.54),.44),
  recess([-10.55,-20.79],[0,-1],pointed(.66,14.98,15.72,.25),.25),
  recess([-7.75,-19.05],[1,0],pointed(1.31,9.72,12.28,.45),.33),
  recess([-7.79,-16.30],[1,0],pointed(1.30,9.70,12.33,.45),.33),
  recess([-5.72,-13.96],[0,-1],pointed(1.31,8.25,11.56,.62),.44),
  recess([-5.35,-13.96],[0,-1],pointed(.67,12.04,12.98,.28),.25));

for(const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]) {
  const sh=.94*Math.cos(Math.PI/8);
  windows.push(recess([tx+nx*sh,ty+ny*sh],[nx,ny],pointed(.62,25.49,26.98,.29),.23));
}

const church=union(parts).subtract(union(windows));
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0) {
  throw new Error('Controle gesloten bouwvolume: '+JSON.stringify(
    church.decompose().map(part=>[part.genus(),part.volume(),part.boundingBox()])));
}
const slopes=downFaces(church,base);
if(slopes.length) throw new Error('Neerwaartse vlakken: '+JSON.stringify(slopes));

await writeLandmark({
  slug,base,nodes:[['building:nieuwe-kerk',church]],
  catalog:{
    name:'Nieuwe Kerk (IJmuiden)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-12,10],[-13,17],[-10,22],[-5,23],[0,23],[5,23],[10,22],[11,19],
      [11,14],[11,10],[15,7],[17,4],[17,0],[17,-4],[15,-10],[10,-12],[7,-17],[1,-18],[-4,-18],
      [-6,-19],[-7,-22],[-11,-22],[-14,-22]],
    replacesBuildings:['NL.IMBAG.Pand.0453100000018929'],
    description:'Neogotische kruiskerk met achtzijdige dakruiter, rechte koorsluiting en consistorie onder zadeldak.',
    realWorld:{referenceGroundMetresAboveNap:groundNap,estimatedSpireMetresAboveNap:spireNap},
    sources:[
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0453100000018929',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0',
      'https://kennis.cultureelerfgoed.nl/index.php/Monumenten/520708',
      'https://www.monumenten.nl/monument/520708',
      'https://denieuwekerk.nl/kerkgebouw-de-nieuwe-kerk/',
      'https://reliwiki.nl/index.php/IJmuiden,_Kanaalstraat_250_-_Nieuwe_Kerk',
    ],
  },
});
