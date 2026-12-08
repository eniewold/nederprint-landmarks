import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='protestantse-kerk-warmond';
const origin=[94636,468220];
const angle=141.46*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=1.45;
const base=-.72;
const z=nap=>nap-groundNap;
const box=(x0,x1,y0,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];

function roof(outline,planes) {
  return planes.reduce((mesh,[a,b,h])=>{
    const d=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/d,b/d,-1/d],-z(h)/d);
  },prism(outline,base,z(36)));
}

function loft(stations) {
  return union(stations.slice(1).map(([top,upper],i)=>{
    const [below,lower]=stations[i];
    return hull([...ring3(lower,z(below)),...ring3(upper,z(top))]);
  }));
}

// De brede zaalkerk heeft een dwarse nok; de hoge middenrisaliet staat onder een dwarskap.
const hall=roof([[-11.192,-5.22],[-11.062,-5.251],[-11.066,-10.991],[3.567,-10.990],
  [3.566,-10.612],[3.723,-10.611],[3.711,10.556],[-11.193,10.555]],[
  [1.024,-.002,22.248],[-1.018,.001,14.307],
]);
const frontBay=roof([[-15.325,-5.282],[-4.910,-5.280],[-4.945,4.987],[-15.326,4.987]],
  [[-.044,-1.518,17.375],[-.032,1.52,18.648]]);
const gable=roof([[ -15.377,-5.112],[-14.630,-5.08],[-14.614,4.869],[-15.372,4.916]],
  [[0,1.47,19.315],[0,-1.47,18.197]]);
const plinth=loft([
  [base+groundNap,box(-15.409,-14.852,-5.193,4.865)],
  [2.192,box(-15.403,-14.854,-5.187,4.860)],
  [2.321,box(-15.356,-14.879,-5.148,4.823)],
]);
const plasterBand=loft([
  [4.25,box(-15.304,-14.80,-5.15,4.831)],
  [4.53,box(-15.448,-14.81,-5.23,4.910)],
  [4.72,box(-15.452,-14.813,-5.232,4.905)],
  [4.85,box(-15.362,-14.854,-5.16,4.852)],
]);

// De lage aanbouw ’t Zenit sluit aan op de achtergevel en de zijingangen.
const zenit=roof([[3.282,-10.611],[7.544,-10.613],[7.549,-9.821],[12.776,-9.823],
  [12.681,-4.917],[14.045,-4.917],[14.043,2.610],[12.829,2.609],[12.926,8.295],
  [7.871,8.296],[7.871,10.215],[3.557,10.216]],[[ -.015,0,5.607]]);
const roofLight=loft([
  [5.26,box(8.931,11.098,-2.433,-.205)],
  [5.82,box(8.938,11.083,-2.42,-.22)],
  [8.88,[[10.058,-1.463]]],
]);
const smallRoofLights=[[-.20,5.86],[4.73,6.21]].map(([y,top])=>loft([
  [5.28,box(4.746,5.747,y-.45,y+.45)],
  [top,box(4.805,5.694,y-.395,y+.395)],
]));
const southShelter=roof(box(5.551,7.728,-11.621,-10.29),
  [[-1.041,.167,13.148]]);

function frontPier(x,y,height,tip) {
  const section=(hx,hy)=>box(x-hx,x+hx,y-hy,y+hy);
  return loft([
    [base+groundNap,section(.536,.45)],[2.43,section(.521,.439)],
    [2.70,section(.397,.355)],[height-1.17,section(.397,.351)],
    [height-.89,section(.453,.409)],[height-.69,section(.444,.40)],
    [height-.25,section(.287,.274)],[height,section(.258,.242)],
    [tip,[[x+.022,y]]],
  ]);
}
const pilasters=[
  frontPier(-15.021,-4.95,14.08,14.75),frontPier(-15.032,4.625,14.08,14.70),
  frontPier(-10.911,-10.559,12.41,13.08),frontPier(-10.999,10.137,12.51,13.19),
];

// De achtzijdige lantaarn draagt een ingesnoerde spits onder de smalle bekroning.
const tx=-12.934,ty=-.415;
const oct=(r)=>Array.from({length:8},(_,i)=>{
  const a=Math.PI/8+i*Math.PI/4;
  return [tx+r*Math.cos(a),ty+r*Math.sin(a)];
});
const roofRider=loft([
  [15.30,oct(1.34)],[18.80,oct(1.34)],[19.28,oct(1.27)],
  [19.54,oct(1.38)],[19.73,oct(1.34)],[20.01,oct(1.21)],[22.08,oct(1.21)],
  [22.47,oct(1.39)],[22.65,oct(1.38)],[22.87,oct(1.19)],
  [23.38,oct(.93)],[24.65,oct(.68)],[26.24,oct(.342)],[27.58,oct(.143)],
  [28.18,oct(.192)],[28.48,oct(.116)],[30.12,[[-12.846,-.325]]],
]);

function niche([x,y],[nx,ny],profile,depth) {
  const high=Math.max(...profile.map(point=>point[1]));
  const surface=(off,raise)=>profile.map(([along,h])=>
    [x+off*nx-along*ny,y+off*ny+along*nx,z(h+(h>high-.75?raise:0))]);
  return hull([...surface(-depth,0),...surface(.40,depth+.57)]);
}
function arch(point,normal,width,sill,shoulder,rise,depth) {
  const w=width/2;
  const round=Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [w*Math.cos(a),shoulder+rise*Math.sin(a)];
  });
  return niche(point,normal,[[-w,sill],[w,sill],...round],depth);
}
function rondel(point,normal,rise,mid,depth) {
  const round=Array.from({length:20},(_,i)=>{
    const a=2*Math.PI*i/20;
    return [rise*Math.cos(a),mid+rise*Math.sin(a)];
  });
  return niche(point,normal,round,depth);
}
const cuts=[
  arch([-15.359,-.24],[-1,0],2.42,1.56,4.08,1.07,.59),
  ...[-2.63,2.25].map(y=>arch([-15.363,y],[-1,0],1.90,6.12,10.4,.94,.52)),
  rondel([-15.365,-.20],[-1,0],1.29,13.48,.46),
  ...[-7.84,7.48].map(y=>arch([-11.081,y],[-1,0],1.80,4.80,9.23,.86,.54)),
  ...[-8.37,-3.42,1.54].flatMap(x=>[
    arch([x,10.551],[0,1],1.66,4.44,8.97,.91,.39),
    arch([x,-10.989],[0,-1],1.66,4.43,8.99,.91,.39),
  ]),
  arch([14.040,-1.12],[1,0],1.27,1.69,3.98,.17,.35),
];

for(let i=0;i<8;i++){
 const a=i*Math.PI/4,nx=Math.cos(a),ny=Math.sin(a);
 cuts.push(arch([tx+1.123*nx,ty+1.123*ny],[nx,ny],.65,20.18,21.42,.34,.27));
}
for(const [y,h] of [[-4.11,12.88],[-3.14,14.15],[-2.12,15.46],[-1.09,16.75],
  [.76,16.80],[1.76,15.48],[2.78,14.20],[3.83,12.91]]) {
  cuts.push(arch([-15.367,y],[-1,0],.83,h-.64,h,.27,.25));
}

const building=union([hall,frontBay,gable,plinth,plasterBand,zenit,roofLight,...smallRoofLights,southShelter,roofRider,...pilasters])
  .subtract(union(cuts)).simplify(.00023);
const unsupported=downFaces(building,base);
if(building.status()!=='NoError'||building.genus()!==0||building.decompose().length!==1||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',building]],catalog:{
  name:'Protestantse Kerk (Warmond)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17.13,-5.69],[-17.40,-3.58],[-17.44,-.90],[-17.45,1.77],[-17.08,4.27],
    [-16.13,6.29],[-13.49,6.84],[-12.81,9.49],[-12.12,12.11],[-9.64,12.41],[-6.82,12.57],
    [-3.76,12.62],[-.55,12.62],[2.49,12.62],[5.41,12.91],[7.42,14.88],[9.18,13.22],
    [9.58,10.15],[12.25,9.83],[14.65,9.30],[14.71,6.93],[14.90,4.40],[15.68,1.82],
    [15.69,-1.07],[15.57,-3.92],[14.43,-6.32],[14.33,-8.89],[13.74,-11.21],[11.27,-11.67],
    [8.98,-12.56],[7.52,-15.08],[5.56,-13.80],[3.02,-12.76],[-.05,-12.66],
    [-3.20,-12.68],[-6.12,-12.75],[-9.25,-12.78],[-12.18,-12.31],[-12.71,-9.50],[-13.83,-7.12]],
  replacesBuildings:['NL.IMBAG.Pand.1525100000000385'],
  description:'Eclectische zaalkerk met hoge middenrisaliet, rondvenster, achtzijdige klokkenlantaarn en verbonden aanbouw ’t Zenit.',
  realWorld:{address:'Herenweg 82, Warmond',builtYearBAG:1875,churchOpenedYear:1874,architect:'A. van der Wilk',
    rijksmonument:521948,groundNapM:groundNap,bagFootprintM2:549.6,
    highestAHN5NapM:30.122,highestAHN4NapM:22.686,spireApexNapM:30.12},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/521948',
    'https://monumentenregister.cultureelerfgoed.nl/complexen/521947',
    'https://www.pgwarmond.nl/HistKrkPst.aspx','https://pgwarmond.nl/Reserveringen.aspx',
    'https://commons.wikimedia.org/wiki/Category:Protestantse_Kerk_(Warmond)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1525100000000385',
    'https://www.ahn.nl/ahn-viewer'],
}});
