import { Manifold, CrossSection, ccw, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'evangelisch-lutherse-kerk-leiden';
const origin = [93948,463797];
const angle = -2.30 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.61;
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




const rearCrestNap=19.99;
// De langskap helt loodrecht naar beide zijgevels. Het hogere zadel in het westen
// loopt van de straatgevel door tot aan de versmalling van de middenbeuk.
const hall=fromPlanes([[-18.15,-2.16],[-16.18,-4.42],[-14.64,-4.56],[-10.94,-3.74],
  [15.761,-7.59],[15.841,-6.05],[16.69,-6.12],[16.95,12.27],[-9.416,12.162],[-18.14,12.398]],[
  [-.053,-1.289,23.213],[.127,1.267,14.162],
]);
const westernRoof=fromPlanes([[-18.151,2.46],[-11.45,2.55],[-2.413,2.84],[-2.363,5.13],[-18.159,5.77]],[
  [.121,1.693,13.503],[-.105,-1.613,24.943],
]);

// De consistorie, zijportalen en oostelijke nevenruimten staan binnen hetzelfde BAG-pand.
const consistory=fromPlanes([[-30.059,-2.262],[-18.105,-2.004],[-16.243,-2.219],
  [-16.512,-11.221],[-19.245,-10.947],[-19.338,-11.484],[-29.803,-9.656]],[
  [.091,1.03,19.013],[-.048,-.98,2.49],
]);
const westDormers=[
  fromPlanes([[-30.011,-4.18],[-25.229,-4.17],[-25.253,-2.166],[-30.057,-2.266]],[[.011,.038,8.221]]),
  fromPlanes([[-25.258,-5.27],[-21.525,-5.27],[-21.541,-2.074],[-25.251,-2.162]],[[ -.006,.015,8.636]]),
];
const sideCorridor=fromPlanes([[-16.567,-5.56],[-14.64,-5.62],[-14.61,-4.54],[-12.84,-4.72],[-12.92,-2.94],
  [-16.178,-2.94]],[[.026,.062,6.486]]);
const sidePorch=fromPlanes([[-14.659,-5.663],[-10.88,-5.667],[-10.934,-3.69],[-14.651,-4.362]],[
  [-.012,.063,4.359],
]);
const eastLink=fromPlanes([[15.671,-6.20],[18.311,-6.331],[17.488,-9.898],[20.110,-10.32],
  [21.72,-8.70],[22.501,-4.821],[18.997,-4.222],[19.367,1.719],[16.386,3.353]],[
  [.012,0,4.282],
]);
const eastCourt=fromPlanes([[17.483,-9.895],[26.963,-11.411],[30.883,-2.502],[27.473,-2.707],
  [24.268,-.961],[22.495,-4.805],[19.006,-4.216]],[
  [.021,-.014,6.923],[-1.272,.544,45.762],
]);
const rearSouthPorch=fromPlanes([[11.12,-6.812],[15.637,-6.00],[15.766,-7.595],[15.810,-6.031],
  [16.27,-5.89],[16.209,-4.94],[11.070,-5.67]],[[.134,1.025,13.384]]);
const rearNorthPorch=fromPlanes([[8.46,10.26],[16.943,10.250],[16.955,12.261],[8.503,12.242]],
  [[-.007,-.866,18.656]]);

// De voorgevel uit 1888 staat schuin op de kerkzaal en heeft een spits middenrisaliet.
const frontX = y => -18.185-.0215*y;
function westFace(outline,depth=1.04) {
  const shape = new CrossSection([ccw(outline.map(([y,h])=>[y,z(h)]))]);
  return Manifold.extrude(shape,depth).transform([
    -.0215,1,0,0, 0,0,1,0, 1,0,0,0, -18.185,0,0,1,
  ]);
}
const westGable=westFace([[-2.018,base+groundNap],[12.417,base+groundNap],[12.407,8.11],
  [11.501,8.09],[8.253,12.99],[8.315,13.17],[8.403,13.43],[7.851,13.39],
  [5.084,19.49],[4.735,19.55],[1.734,13.43],[1.196,13.46],[1.295,13.19],[1.376,13.04],
  [-1.303,8.18],[-2.016,8.26]]);
const westRisalite = westFace([[1.714,base+groundNap],[7.818,base+groundNap],[7.807,13.35],
  [5.055,19.44],[4.722,19.47],[1.717,13.44]],.67).translate([-.197,0,0]);
const eastGable=fromPlanes([[15.902,-6.055],[16.54,-6.12],[16.986,12.275],[16.222,12.30]],[
  [.022,1.268,16.58],[-.071,-1.299,23.83],[.0,0,rearCrestNap],
]);
const rearCrest=loft([[17.86,rect(16.13,1.69,16.665,3.135)],
  [19.58,rect(16.15,1.741,16.762,3.078)],
  [rearCrestNap,rect(16.228,1.875,16.726,2.916)]]);

// De natuurstenen ingangsomlijsting en het fronton zijn als geïntegreerd reliëf gedrukt.
function portalRelief(outline,inside,outside) {
  const point=[frontX(4.79)-.19,4.79];
  return hull([...reliefProfile(point,[-1,0],outline,inside),
    ...reliefProfile(point,[-1,0],outline.map(([w,h])=>[w,h+.66]),outside)]);
}
const entryPediment=portalRelief([[-2.05,4.80],[2.04,4.80],[1.99,5.24],
  [.27,6.19],[-.16,6.19],[-2.04,5.24]],-.31,.25);
function pier(y,width,projection,head) {
  const point=[frontX(y)-.012,y];
  const outline=d=>[[-width/2,base+groundNap],[width/2,base+groundNap],[width/2,head-d],[-width/2,head-d]];
  return hull([...reliefProfile(point,[-1,0],outline(0),-.27),
    ...reliefProfile(point,[-1,0],outline(.48),projection)]);
}
const piers=[pier(1.70,.96,.29,13.22),pier(7.72,.94,.28,13.19),
  pier(-1.51,.91,.16,8.21),pier(11.94,.91,.17,8.15),
  pier(3.41,.94,.38,5.11),pier(6.15,.94,.38,5.12)];

function rose(point,normal,diameter,level,depth) {
  const shape=Array.from({length:20},(_,i)=>{
    const a=2*Math.PI*i/20;
    return [.5*diameter*Math.cos(a),level+.5*diameter*Math.sin(a)];
  });
  const shifted=shape.map(([w,h])=>[w,h+.91]);
  return hull([...reliefProfile(point,normal,shape,-depth),...reliefProfile(point,normal,shifted,.46)]);
}
const cuts = [
  roman([frontX(4.79)-.194,4.79],[-1,0],2.12,1.55,3.69,.67,.67),
  roman([frontX(4.76)-.20,4.76],[-1,0],2.87,6.44,12.16,1.22,.58),
  roman([frontX(.05),.05],[-1,0],1.51,3.89,6.57,.82,.44),
  roman([frontX(9.68),9.68],[-1,0],1.52,3.92,6.61,.80,.47),
  rose([frontX(4.75)-.20,4.75],[-1,0],1.12,15.31,.37),
  roman([16.65,2.38],[1,0],2.36,5.70,13.43,1.24,.52),
  roman([16.59,-2.15],[1,0],2.43,3.45,8.99,1.10,.51),
  roman([16.89,7.40],[1,0],2.44,3.61,8.89,1.14,.49),
  rose([16.77,2.31],[1,0],1.08,17.19,.30),
];
for (const x of [-14.45,-10.31,-6.15,-2.04,2.11,6.22,10.38,14.40]) {
  const y=x<-9.4?12.396-(x+18.14)*.0274:12.161+(x+9.416)*.0043;
  const head=23.213-.053*x-1.289*y-1.02;
  cuts.push(roman([x,y],[0,1],2.38,head-3.51,head-.95,.95,.42));
}
for (const x of [-8.65,-4.27,.1,4.44,8.83,13.12]) {
  const y=-3.749-(x+10.946)*.1440;
  const head=14.162+.127*x+1.267*y-1.02;
  cuts.push(roman([x,y],[-.1425,-.9898],2.39,head-3.57,head-.96,.96,.45));
}
for (const y of [-7.87,-6.15,-4.35]) {
  cuts.push(roman([-29.90,y],[-1,0],1.07,2.02,4.54,.12,.32));
}
const church = union([hall,westernRoof,consistory,...westDormers,sideCorridor,sidePorch,eastLink,
  eastCourt,rearSouthPorch,rearNorthPorch,westGable,westRisalite,eastGable,rearCrest,
  ...piers,entryPediment]).subtract(union(cuts)).simplify(.00012);
const unsupported=downFaces(church,base);
if (church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Evangelisch Lutherse kerk (Leiden)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-30.8,-1],[-28,.1],[-25,.2],[-22.4,.4],[-20,1.2],[-20,3.8],[-20,6.2],
    [-20,8.1],[-20.4,10.9],[-17.5,13.2],[-13.3,13.9],[-8.1,13.8],[-4.0,14.0],
    [1,13.6],[5.8,13.7],[10.4,13.8],[14.5,13.62],[18.5,13.3],[18.3,6.9],[19.5,5],
    [21.3,-1.1],[21.5,-2.6],[27.7,-1.43],[32.6,-2.3],[31.8,-5.0],[30.9,-8.0],[28.7,-9.3],
    [16,-9],[11.8,-8.6],[8.7,-8.2],[4.7,-7.7],[.4,-7.1],[-4,-6.7],[-8.7,-5.9],
    [-15.4,-6.7],[-17.2,-12.1],[-30.9,-10.06],[-31.8,-7.7],[-31.94,-5.1]],
  replacesBuildings:['NL.IMBAG.Pand.0546100000035317'],
  description:'Leidse voormalige Lutherse schuilkerk met lang zadeldak, bewaarde gevel van 1888, centraal fronton en verbonden consistorie.',
  realWorld:{address:'Hooglandse Kerkgracht 26–28, Leiden',builtYearBAG:1618,monumentNumber:382992,
    frontYear:1888,frontTowerRemovedYear:1937,bagFootprintM2:837.9,groundNapM:groundNap,
    highestAHN5NapM:20.026,rearCrestNapM:rearCrestNap},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/382992',
    'https://www.monumenten.nl/monument/519485',
    'https://www.omdleiden.nl/omd-monument/22-lutherse-kerk/',
    'https://icf.church/leiden/nl/de-kerk-om/',
    'https://commons.wikimedia.org/wiki/Category:Evangelisch_Lutherse_kerk,_Leiden',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0546100000035317',
    'https://www.ahn.nl/ahn-viewer'],
}});
