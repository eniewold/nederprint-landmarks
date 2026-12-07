import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'onze-lieve-vrouw-en-sint-jacob-vlissingen';
const origin = [28625,386005];
const angle = -58.12 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = .80;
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

// Het schip en koor delen één lange nok. De zijbeuken houden onder de
// lichtbeuk een eigen, lagere lessenaarskap.
const nave = fromPlanes([[-21.61,-3.29],[-12.36,-3.22],[-11.74,-3.51],
  [11.34,-3.19],[20.16,-3.27],[23.74,-2.90],[23.75,-3.29],
  [24.28,-3.29],[24.30,10.42],[20.14,10.29],[-21.02,10.03],[-21.54,9.74]],
  [[.000,1.123,17.195],[.002,-1.118,24.82]]);
const southAisle = fromPlanes([[1.21,-7.23],[4.96,-7.23],[4.96,-6.02],
  [6.16,-6.43],[6.16,-5.89],[19.34,-5.89],[19.34,-6.24],
  [20.12,-6.24],[20.13,-2.93],[1.22,-2.93]], [[0,.678,12.95]]);
const northAisle = fromPlanes([[1.23,9.61],[20.15,9.78],[20.14,13.37],[19.30,13.37],
  [19.30,13.11],[14.63,13.35],[14.63,12.99],[10.97,12.88],[10.96,13.13],[1.27,13.15]],
  [[.004,-.682,17.458]]);

// Beide dwarsarmen eindigen in een apsis met een eigen lagere dakvorm.
const southTransept = fromPlanes([[-11.82,-8.80],[-8.99,-8.81],[-8.88,-9.11],
  [-1.03,-8.84],[.72,-8.74],[.72,-9.41],[1.46,-9.41],[1.46,-8.70],[2.01,-8.70],
  [2.01,-8.06],[1.44,-8.06],[1.37,3.54],[-11.85,3.61]],
  [[1.125,-.019,26.897],[-1.126,-.016,15.072]]);
const northTransept = fromPlanes([[-12.38,3.07],[1.34,3.09],[1.30,16.27],[-.75,16.27],
  [-9.27,16.23],[-9.52,15.43],[-11.0,15.47],[-10.99,16.07],[-11.74,16.10],[-11.73,15.45],[-12.38,15.45]],
  [[1.126,.006,26.972],[-1.107,-.003,15.219]]);

function roundEnd(outline,center,normal,eaves,peak) {
  function cornice(width) {
    return outline.map(([x,y]) => {
      const along = (x-center[0])*normal[0]+(y-center[1])*normal[1];
      return [x+width*((x-center[0])+.45*along*normal[0]),
        y+width*((y-center[1])+.45*along*normal[1])];
    });
  }
  return loft([[groundNap+base,outline],[eaves-.32,outline],[eaves-.06,cornice(.026)],
    [eaves+.10,cornice(.026)],[peak,[center]]]);
}
const apses = [
  {outline:[[-21.05,-1.55],[-23.34,-1.12],[-24.84,.28],[-25.48,1.51],[-25.81,3.15],
    [-25.41,5.16],[-24.92,6.04],[-23.59,7.36],[-21.23,7.90],[-20.77,3.33]],
    center:[-21.07,3.38],normal:[-1,0],eaves:13.9,peak:18.93},
  {outline:[[-8.98,-8.52],[-8.65,-10.36],[-7.11,-12.19],[-5.92,-12.57],[-4.41,-12.74],
    [-2.94,-12.15],[-2.01,-11.41],[-1.46,-10.24],[-1.03,-8.57]],
    center:[-5.31,-8.64],normal:[0,-1],eaves:13.69,peak:17.75},
  {outline:[[-9.55,15.28],[-8.78,17.15],[-7.39,18.39],[-5.9,18.74],[-4.66,18.89],
    [-3.22,18.49],[-2.20,17.63],[-1.43,16.58],[-.75,15.83]],
    center:[-5.30,16.06],normal:[0,1],eaves:13.93,peak:17.44},
];
const curvedWalls = apses.map(({outline,center,normal,eaves,peak}) => roundEnd(outline,center,normal,eaves,peak));

// Tegen de koorsluiting zijn twee kleine trapvolumes met eigen helmen opgenomen.
function circle(x,y,r,count) {
  return Array.from({length:count},(_,i) => {
    const angle=(i+.5)*2*Math.PI/count;
    return [x+r*Math.cos(angle),y+r*Math.sin(angle)];
  });
}
function turret(x,y,eaves,peak) {
  return loft([[groundNap+base,circle(x,y,1.04,12)],[eaves-.32,circle(x,y,1.04,12)],
    [eaves-.13,circle(x,y,1.19,12)],[eaves,circle(x,y,1.19,12)],[peak,[[x,y]]]]);
}
const choirTurrets=[turret(-21.82,-2.25,16.74,18.58),turret(-21.55,8.48,17.06,19.01)];

const southChapel = fromPlanes(rect(-17.40,-8.82,-11.78,-3.16),
  [[-.006,.597,13.829],[-.005,-.629,6.827]]);
const northChapel = fromPlanes([[-17.16,9.68],[-17.08,13.66],[-16.32,14.61],
  [-16.40,15.99],[-15.55,16.05],[-15.54,15.51],[-11.82,15.49],[-11.79,9.61]],
  [[.008,-.580,17.744],[-.007,.622,2.617]]);
const rearStore = fromPlanes([[-22.59,-10.24],[-18.86,-10.11],[-18.87,-8.78],
  [-16.58,-8.80],[-16.61,-6.45],[-17.51,-2.62],[-22.54,-2.62]],[[.002,0,5.925]]);
const northAnnex = fromPlanes([[-.05,13.08],[10.97,13.09],[10.73,19.79],
  [-.28,19.75],[-.32,16.27]],[[.003,-.997,24.292],[-.005,1.017,-8.465]]);
const northLink = prism([[-2.38,17.77],[-1.65,15.52],[.71,15.31],[1.27,19.74],[-.28,19.75]],base,z(4.81));
const southLink = fromPlanes([[1.14,-8.72],[4.96,-8.72],[4.96,-7.23],[6.16,-6.43],
  [6.16,-5.98],[1.12,-5.98]],[[-.003,.587,8.492]]);

// De lage uitbouw heeft twee doorgetrokken venstergavels.
function northGable(x) {
  return fromPlanes(rect(x-.81,17.74,x+.81,19.81),
    [[1.13,0,6.58-1.13*x],[-1.13,0,6.58+1.13*x]]);
}
function dormerOnNave(x,y,side) {
  const peak = (side>0 ? 24.82-1.118*y : 17.195+1.123*y)+1.18;
  return fromPlanes(rect(x-.59,Math.min(y,y-side*1.1),x+.59,Math.max(y,y-side*1.1)),
    [[1.16,0,peak-1.16*x],[-1.16,0,peak+1.16*x]]);
}
const gables=[northGable(4.24),northGable(8.05)];
const dormers=[dormerOnNave(5.34,6.83,1),dormerOnNave(7.7,.26,-1),
  dormerOnNave(-14.63,6.76,1),dormerOnNave(-15.53,.39,-1)];

// Het kleine ronde vieringstorentje heeft een verdiepte arcadenkrans onder de koepel.
const bellX=-5.22;
const bellY=3.36;
const lantern = loft([
  [19.35,circle(bellX,bellY,1.01,18)],[21.60,circle(bellX,bellY,1.01,18)],
  [21.79,circle(bellX,bellY,1.17,18)],[22.00,circle(bellX,bellY,1.17,18)],
  [22.26,circle(bellX,bellY,.99,18)],[23.14,circle(bellX,bellY,.99,18)],
  [23.38,circle(bellX,bellY,1.22,18)],[23.53,circle(bellX,bellY,1.22,18)],
  [23.84,circle(bellX,bellY,.96,18)],[24.12,circle(bellX,bellY,.63,18)],
  [24.32,[[bellX,bellY]]],
]);

const cuts = [
  ...[4.24,8.05].map(x=>opening([x,19.81],[0,1],.71,2.52,4.52,5.40,.29)),
  opening([24.29,3.40],[1,0],2.65,1.62,4.27,5.75,.65),
];
for (const [y,high] of [[1.75,13.41],[3.38,14.12],[5.01,13.41]]) {
  cuts.push(opening([24.29,y],[1,0],.99,8.65,high-.52,high,.45));
}
for (const y of [-.65,.24,6.58,7.47]) cuts.push(opening([24.29,y],[1,0],.57,2.26,3.57,3.98,.29));
for (const [wall,side] of [[-3.20,-1],[10.17,1]]) {
  for (const x of [3.35,7.60,11.99,16.33]) {
    cuts.push(opening([x,wall],[0,side],2.42,10.92,11.82,13.01,.33));
  }
}
for (const [wall,side] of [[-5.9,-1],[13.17,1]]) {
  for (const x of [7.95,12.01,16.46]) {
    for (const shift of [-.73,0,.73]) {
      cuts.push(opening([x+shift,wall],[0,side],.57,3.43,6.52,7.04,.36));
    }
  }
}

function windowOnFacet(a,b,normal,width,sill,shoulder,apex,depth) {
  const x = (a[0]+b[0])/2;
  const y = (a[1]+b[1])/2;
  return opening([x,y],normal,width,sill,shoulder,apex,depth);
}
for (const {outline,normal:[ax,ay],eaves} of apses) {
  for (let i=1;i<outline.length-1;i++) {
    const a=outline[i-1];
    const b=outline[i];
    const d=Math.hypot(b[0]-a[0],b[1]-a[1]);
    let normal=[-(b[1]-a[1])/d,(b[0]-a[0])/d];
    if (normal[0]*ax+normal[1]*ay<0) normal=normal.map(v=>-v);
    if (d>=1.55) cuts.push(windowOnFacet(a,b,normal,Math.min(1.13,d*.67),4.90,eaves-3.01,eaves-2.23,.32));
  }
}
for (const a of [0,Math.PI/3,2*Math.PI/3,Math.PI,4*Math.PI/3,5*Math.PI/3]) {
  const u=[Math.cos(a),Math.sin(a)];
  cuts.push(opening([bellX+.975*u[0],bellY+.975*u[1]],u,.59,22.17,22.63,22.89,.25));
}

function pier(x,y,dx,dy,height) {
  function outline(depth) {
    return rect(x-.40-Math.max(-dx*depth,0),y-.40-Math.max(-dy*depth,0),
      x+.40+Math.max(dx*depth,0),y+.40+Math.max(dy*depth,0));
  }
  return loft([[groundNap+base,outline(.08)],[height-.45,outline(.08)],[height,outline(0)]]);
}
const piers = [];
for (const x of [5.82,10.34,14.96,19.71]) {
  piers.push(pier(x,-5.92,0,-1,8.88));
}
for (const [x,y] of [[14.8,13.05],[19.71,13.14]]) piers.push(pier(x,y,0,1,8.84));
const church=union([nave,southAisle,northAisle,southTransept,northTransept,...curvedWalls,
  ...choirTurrets,southChapel,northChapel,rearStore,northAnnex,northLink,southLink,lantern,...piers,...gables,...dormers])
  .subtract(union(cuts)).simplify(.00012);
const unsupported=downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Onze Lieve Vrouw en Sint Jacob (Vlissingen)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-28.4,2.98],[-27.75,-.53],[-26.40,-4.50],[-24.73,-7.57],[-23.96,-11.57],
    [-20.67,-12.82],[-16.18,-11.23],[-13.08,-11.68],[-10.52,-12.55],[-6.34,-14.42],
    [-3.09,-14.15],[.36,-11.76],[3.33,-10.97],[6.70,-7.73],[9.92,-7.70],[12.35,-7.65],
    [15.57,-7.98],[19.56,-7.97],[22.93,-6.06],[26.29,-4.66],[27.73,-.37],[27.68,3.87],
    [27.64,8.14],[26.70,12.05],[23.00,14.62],[18.69,15.38],[15.06,15.30],
    [12.96,19.08],[10.01,22.34],[6.43,22.41],[2.01,22.18],[-2.49,21.03],
    [-5.47,20.87],[-9.68,18.76],[-12.82,17.65],[-16.97,17.45],[-19.47,14.67],
    [-21.92,12.37],[-24.90,9.28],[-27.18,7.16]],
  replacesBuildings:['NL.IMBAG.Pand.0718100000002458'],
  description:'Neoromaanse driebeukige kruisbasiliek uit 1910–1911, met drie halfronde apsissen, een hoge voorgevel en een rond vieringstorentje.',
  realWorld:{address:'Singel 106, Vlissingen',builtYearBAG:1911,builtPeriod:'1910–1911',
    architect:'A.A.J. Margry',expansionYear:1938,expansionArchitect:'J. van Velsen',groundNapM:groundNap,naveRidgeNapM:21.10,
    lanternApexNapM:24.32,highestAHN5NapM:24.969},
  sources:['https://www.dbnl.org/tekst/sten009monu09_01/sten009monu09_01_0102.php',
    'https://www.zeeland.com/nl-nl/visit/570_nl/onze-lieve-vrouwekerk-in-vlissingen',
    'https://commons.wikimedia.org/wiki/Category:Onze-Lieve-Vrouw_van_de_Heilige_Rozenkrans_en_Sint-Jacobus_de_Meerderekerk_(Vlissingen)',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0718100000002458',
    'https://www.ahn.nl/ahn-viewer'],
}});
