import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'brugkerk-koudekerk-aan-den-rijn';
const origin = [100485,460739];
const angle = 17.04 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .55;
const base = -.72;
const z = nap => nap - groundNap;

function fromPlanes(outline,planes) {
  return planes.reduce((mesh,[a,b,height]) => {
    const length = Math.hypot(a,b,1);
    return mesh.trimByPlane([a / length,b / length,-1 / length],-z(height) / length);
  },prism(outline,base,z(35)));
}

function loft(stations) {
  return union(stations.slice(1).map(([upperNap,upper], i) => {
    const [lowerNap,lower] = stations[i];
    return hull([...ring3(lower,z(lowerNap)),...ring3(upper,z(upperNap))]);
  }));
}

function reliefProfile([x,y],[nx,ny],outline,distance) {
  return outline.map(([along,h]) => [x + nx*distance - ny*along,
    y + ny*distance + nx*along,z(h)]);
}

function opening(point,normal,width,sill,shoulder,apex,depth) {
  const half = width / 2;
  const outline = [[-half,sill],[half,sill],[half,shoulder],
    [.75*half,shoulder + .62*(apex-shoulder)],[0,apex],
    [-.75*half,shoulder + .62*(apex-shoulder)],[-half,shoulder]];
  const lifted = outline.map(([w,h]) => [w,h + (h>shoulder-.28?depth+1.04:0)]);
  return hull([...reliefProfile(point,normal,outline,-depth),
    ...reliefProfile(point,normal,lifted,.69)]);
}

function roman(point,normal,width,sill,shoulder,rise,depth) {
  const r=width/2;
  const arc=Array.from({length:9},(_,i)=>{
    const a=i*Math.PI/8;
    return [r*Math.cos(a),shoulder+rise*Math.sin(a)];
  });
  const shape=[[-r,sill],[r,sill],...arc];
  const high=[[-r,sill],[r,sill],...arc.map(([x,h])=>[x,h+depth+.69])];
  return hull([...reliefProfile(point,normal,shape,-depth),
    ...reliefProfile(point,normal,high,.43)]);
}




const spireNap=36.80;
// Het brede schip en de lagere zijbeuken liggen onder een doorlopende kap.
const nave = fromPlanes([[-18.088,-6.625],[-4.31,-6.553],[.55,-6.50],[3.10,-6.49],
  [3.09,7.482],[-18.089,7.483]],[[.019,-1.304,15.16],[-.026,1.34,15.201]]);
const transept = fromPlanes([[.523,-8.326],[7.504,-8.207],[7.587,9.638],[.521,9.637]],[
  [2.079,.024,7.88],[-1.854,-.054,22.066],
]);
const northTransept = fromPlanes([[.519,4.19],[7.120,4.18],[7.135,9.63],[.517,9.64]],[
  [2.237,.157,6.914],[-1.796,-.044,21.971],
]);
const choir = fromPlanes([[4.27,-5.34],[15.72,-5.52],[15.918,-3.846],[16.619,-3.86],
  [16.609,-2.681],[18.086,-2.261],[18.507,-1.803],[19.660,-.435],[19.936,.281],
  [20.374,1.777],[19.899,2.284],[18.682,3.911],[18.107,4.297],[16.171,4.849],
  [16.186,5.955],[4.30,6.12]],[
  [-.048,-1.273,16.039],[-.047,1.321,15.673],[-1.415,-.338,37.803],
  [-1.150,.883,33.375],
]);

// Aleidkapel aan de noordzijde, zuidelijke consistorie en uitbouw bij het portaal.
const aleidChapel = fromPlanes([[7.116,5.62],[15.806,5.62],[15.809,10.229],[7.135,10.334]],
  [[-.039,-1.27,19.356],[.054,1.24,-.344]]);
const consistory = fromPlanes([[7.33,-8.196],[14.386,-8.109],[15.928,-6.863],
  [15.913,-4.153],[13.17,-4.09],[7.31,-4.59]],[
  [-.029,.045,7.963],[-.036,1.071,15.199],[-1.012,.059,21.622],
]);
const southPorch = loft([[base+groundNap,[[-4.29,-6.43],[-4.287,-7.895],[-3.538,-7.893],
  [-2.386,-9.223],[-.501,-9.251],[.769,-8.309],[.799,-6.35]]],
  [4.57,[[-4.293,-6.414],[-4.282,-7.90],[-3.531,-7.887],[-2.385,-9.221],
    [-.505,-9.246],[.764,-8.303],[.800,-6.34]]],
  [4.87,[[-4.173,-6.427],[-4.148,-7.849],[-3.483,-7.819],[-2.35,-9.109],
    [-.538,-9.137],[.725,-8.254],[.743,-6.36]]],
  [5.51,rect(-2.872,-8.36,.231,-6.986)],[6.02,rect(-2.18,-7.95,-.63,-7.07)],
  [6.22,[[-1.51,-7.51]]],
]);

// De naar buiten gerichte geveltoppen accentueren de hoge spitsboogvensters in de zijbeuken.
function aisleBay(x,y,width,direction,top) {
  const x0=x-width/2, x1=x+width/2;
  const outer=Math.min(y,y+direction*2.39);
  const inner=Math.max(y,y+direction*2.39);
  return fromPlanes(rect(x0,outer,x1,inner),[
    [1.667,0,top-1.667*x],[-1.633,0,top+1.633*x],
  ]);
}
const bays = [
  aisleBay(-10.67,7.484,5.11,-1,9.39),aisleBay(-5.84,7.483,4.49,-1,9.58),
  aisleBay(-10.68,-6.637,4.87,1,9.78),aisleBay(-5.98,-6.563,4.71,1,10.04),
];

function buttress([x,y],[nx,ny],width,depth,top) {
  const shape=(w,d)=>[[-w/2,-.44],[w/2,-.44],[w/2,d],[-w/2,d]]
    .map(([along,reach])=>[x+nx*reach-ny*along,y+ny*reach+nx*along]);
  return loft([[base+groundNap,shape(width,depth)],[top-2.42,shape(width,depth)],
    [top-1.65,shape(width*.96,depth*.69)],[top-.80,shape(width*.94,depth*.56)],
    [top,shape(width*.85,.15)]]);
}
const piers = [
  ...[-17.77,-13.14,-8.41,-3.942].map((x,i)=>buttress([x,-6.594+i*.019],[0,-1],.92,1.13,7.98)),
  buttress([-17.95,6.77],[-1,0],.93,.19,7.54),
  buttress([-17.68,-4.35],[-1,0],1.08,.42,8.85),
  buttress([-17.69,3.93],[-1,0],1.06,.40,8.88),
  buttress([18.36,-1.98],[.659,-.752],.98,1.27,8.17),
  buttress([19.84,-.083],[.341,-.940],.99,1.20,8.02),
  buttress([20.177,2.00],[.943,.332],1.00,1.10,8.03),
  buttress([18.526,4.075],[.551,.835],.99,1.02,8.31),
  buttress([16.08,4.71],[.997,.078],.92,.30,8.69),
];

const towerX=-16.04;
const towerY=-.16;
function baseTower(x0,x1,y0,y1) { return rect(x0,y0,x1,y1); }
function square(r,dx=0,dy=0) { return rect(towerX+dx-r,towerY+dy-r,towerX+dx+r,towerY+dy+r); }
function octagon(x,y,r) {
  const corner=r*(Math.sqrt(2)-1);
  return [[-r,-corner],[-corner,-r],[corner,-r],[r,-corner],
    [r,corner],[corner,r],[-corner,r],[-r,corner]].map(([dx,dy])=>[x+dx,y+dy]);
}
const tower = loft([
  [base+groundNap,baseTower(-18.085,-13.536,-2.576,2.436)],
  [12.42,baseTower(-18.075,-13.543,-2.549,2.411)],
  [12.66,baseTower(-18.027,-13.608,-2.478,2.343)],
  [19.25,baseTower(-18.028,-13.608,-2.471,2.338)],
]);
const cornice = loft([[18.92,baseTower(-17.97,-13.65,-2.439,2.286)],
  [19.31,baseTower(-18.191,-13.458,-2.615,2.45)],[19.52,baseTower(-18.182,-13.466,-2.617,2.442)]]);
const spire = loft([[19.46,square(2.286,.159,.094)],
  [21.54,octagon(-15.98,-.21,1.81)],[25.31,octagon(-16.13,-.25,1.202)],
  [30.40,octagon(-16.36,-.31,.607)],[35.66,octagon(-16.48,-.37,.142)],
  [spireNap,[[-16.54,-.397]]]]);

// De kleine vieringtoren staat boven de kruising. Openingen blijven ondiep op printschaal.
const riderX=3.79,riderY=-.23;
const riderFoot = loft([[14.03,octagon(riderX,riderY,.96)],[16.98,octagon(riderX,riderY,.92)],
  [17.96,octagon(riderX,riderY,.88)],[18.38,octagon(riderX,riderY,.96)]]);
const riderSpire = loft([[18.26,octagon(riderX,riderY,.84)],[18.64,octagon(riderX,riderY,.93)],
  [19.52,octagon(3.84,-.22,.54)],[21.0,octagon(3.875,-.18,.24)],
  [21.92,[[3.91,-.165]]]]);

function clockRecess(point,normal,level) {
  function ring(radius,shift) {
    return Array.from({length:16},(_,i)=>{
      const a=i*Math.PI/8;
      return [radius*Math.cos(a),level+shift+radius*Math.sin(a)];
    });
  }
  return hull([...reliefProfile(point,normal,ring(.49,0),-.27),
    ...reliefProfile(point,normal,ring(.49,.81),.42)]);
}
const cuts = [
  clockRecess([-15.78,-2.470],[0,-1],13.39),
  opening([-18.09,-.10],[-1,0],2.08,.63,3.17,4.52,.60),
  opening([-18.082,-5.43],[-1,0],1.94,1.89,4.73,5.86,.45),
  opening([-18.087,5.32],[-1,0],1.99,1.89,4.66,5.88,.45),
  opening([3.81,-8.28],[0,-1],3.05,3.32,9.00,11.37,.61),
  opening([3.82,9.641],[0,1],2.95,2.90,8.67,11.02,.58),
  roman([-1.53,-9.238],[0,-1],1.65,.61,3.05,.48,.42),
  opening([20.06,.99],[.959,-.283],1.76,3.17,8.33,9.92,.53),
  opening([19.405,3.11],[.801,.598],1.75,3.10,8.30,10.03,.49),
  opening([17.372,4.499],[.268,.963],1.66,3.07,8.05,9.71,.49),
  opening([17.33,-2.49],[.295,-.956],1.71,3.05,8.12,9.82,.48),
  opening([19.11,-1.17],[.757,-.653],1.72,3.04,8.14,9.87,.49),
  roman([10.42,-8.153],[0,-1],1.42,2.34,4.49,.12,.38),
  roman([13.92,-8.103],[0,-1],1.38,2.33,4.48,.13,.36),
  opening([12.81,10.272],[0,1],1.68,2.52,6.59,7.82,.49),
  opening([10.02,10.302],[0,1],1.69,2.46,6.48,7.73,.45),
];
for (const x of [-10.68,-5.98]) cuts.push(opening([x,-6.591],[0,-1],2.50,2.22,5.97,8.52,.53));
for (const x of [-10.67,-5.84]) cuts.push(opening([x,7.484],[0,1],2.37,2.19,5.86,8.27,.50));
cuts.push(opening([-15.532,-6.613],[0,-1],2.30,2.21,4.79,5.87,.41));
cuts.push(opening([-15.54,7.483],[0,1],2.21,2.25,4.57,5.73,.43));
for (const [px,py,nx,ny] of [[-18.028,-.091,-1,0],[-13.608,-.091,1,0],
  [-15.79,-2.469,0,-1],[-15.79,2.342,0,1]]) {
  cuts.push(roman([px,py],[nx,ny],1.56,14.59,17.33,.79,.53));
}
for (const [nx,ny] of [[-1,0],[1,0],[0,-1],[0,1]]) {
  cuts.push(roman([riderX+.883*nx,riderY+.883*ny],[nx,ny],.60,17.13,17.74,.22,.21));
}

const church = union([nave,transept,northTransept,choir,aleidChapel,consistory,southPorch,...bays,
  ...piers,tower,cornice,spire,riderFoot,riderSpire]).subtract(union(cuts)).simplify(.00012);
const unsupported=downFaces(church,base);
if (church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Brugkerk (Koudekerk aan den Rijn)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-20.2,-8.8],[-20.4,-5.5],[-20.4,-1.5],[-20.4,2.3],[-20.4,6],[-19.0,9.5],
    [-15.3,9.9],[-11.8,9.8],[-8,10.0],[-4.5,10.1],[-.8,11.8],[3.3,12.0],[7.4,12.3],[11.3,12.6],
    [15.5,12.2],[17.7,10.3],[18.8,7.7],[20.7,6.7],[22.2,4.3],[23.1,1.9],[22.8,-1.3],
    [21.5,-4.0],[19.8,-5.7],[17.8,-7.7],[15.2,-10],[11.1,-10],[7.6,-10.0],[4.0,-10.7],
    [.3,-11.2],[-3.2,-11.3],[-6.3,-9.7],[-10.6,-9.6],[-14.3,-9.6],[-17.5,-9.8]],
  replacesBuildings:['NL.IMBAG.Pand.1672100000000295'],
  description:'Laatgotische kruiskerk met ingebouwde westtoren, slanke spits, kleine vieringtoren, vijfzijdig koor en de Aleidkapel.',
  realWorld:{address:'Dorpsstraat 53, Koudekerk aan den Rijn',builtYearBAG:1400,monumentNumber:23797,
    bagFootprintM2:582.4,groundNapM:groundNap,naveRidgeNapM:15.30,highestAHN5NapM:38.038,
    spireApexNapM:spireNap,riderApexNapM:21.92},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/23797',
    'https://www.vriendenvandebrugkerkaanderijn.nl/bouwgeschiedenis-van-de-kerk/',
    'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Koudekerk_aan_den_Rijn',
    'https://www.openmonumentendag.nl/monument/brugkerk-voormalige-hervormde-kerk/',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1672100000000295',
    'https://www.ahn.nl/ahn-viewer'],
}});
