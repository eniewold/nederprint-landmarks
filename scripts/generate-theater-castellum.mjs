import { downFaces, hull, Manifold, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'theater-castellum';
const origin = [105355,460407];
const angle = -2.055 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.41;
const base = -1.41;
const z = nap => nap-groundNap;
const box = (x0,x1,y0,y1) => [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const section = (plan,nap) => ring3(plan,z(nap));

const outline = [[9.4091,35.4152],[9.3065,34.7891],[-7.0837,34.7804],
  [-16.1553,36.28],[-17.832,29.2974],[-20.0942,20.8939],[-20.1043,-22.8026],
  [-19.9004,-22.7943],[-19.9011,-27.8505],[18.5538,-27.8556],[18.587,-21.2802],
  [18.5488,17.5174],[18.5313,34.8749],[10.787,36.1951],[10.6241,35.2136]];
const envelope = prism(outline,base,z(30));

function shed(plan,[a,b,c]) {
  const size=Math.hypot(a,b,1);
  return prism(plan,base,z(28)).trimByPlane([a/size,b/size,-1/size],-z(c)/size).intersect(envelope);
}
const foundation = prism(outline,base,z(1.66));

// Doorsneden van de golvende aluminium huid over foyer, zaal en toneeltoren.
// De terugliggende middenlijn bij de steile dakknik volgt de hoogtebeelden.
const span = [-20.25,-16,-11,-6,-1,4,9,14,18.75];
const profiles = [
  [-23.14, [14.03,14.47,14.96,15.28,15.41,15.36,15.12,14.69,14.15]],
  [-21.22, [14.31,14.75,15.13,15.47,15.62,15.54,15.34,14.99,14.28]],
  [-18.16, [14.66,15.10,15.43,15.67,15.80,15.73,15.59,15.22,14.70]],
  [-14.04, [15.19,15.47,15.70,15.87,15.99,15.96,15.81,15.55,15.25]],
  [-9.19, [15.85,15.99,16.10,16.18,16.26,16.25,16.16,16.03,15.86]],
  [-6.19, [16.44,16.51,16.53,16.57,16.62,16.61,16.57,16.51,16.47]],
  [-4.94, [16.86,16.96,16.93,16.96,16.94,16.91,16.90,16.88,16.85]],
  [-3.72, [17.63,17.67,17.63,17.56,17.60,17.60,17.56,17.60,17.52]],
  [-2.73, [18.69,18.85,18.69,18.57,18.60,18.54,18.59,18.45,18.46]],
  [-1.76, [20.29,20.26,20.55,20.71,21.14,21.04,20.54,20.10,20.04]],
  [-.52, [23.38,23.71,24.08,24.34,24.59,24.57,24.35,23.69,23.12]],
  [.62, [24.64,24.64,24.60,24.56,24.56,24.56,24.59,24.64,24.65]],
  [4.67, [24.53,24.49,24.47,24.45,24.44,24.45,24.47,24.49,24.53]],
  [11.11, [24.27,24.25,24.23,24.22,24.21,24.21,24.23,24.24,24.28]],
  [17.56, [23.98,23.96,23.95,23.94,23.94,23.94,23.96,23.97,24.00]],
];

function curvedShell() {
  const positions=[],faces=[];
  const width=span.length, stride=width+2;
  const bottomLeft=row=>row*stride+width;
  const bottomRight=row=>bottomLeft(row)+1;
  const triangle=(a,b,c)=>faces.push(a,b,c);
  const quad=(a,b,c,d)=>{triangle(a,b,c);triangle(a,c,d);};
  for (const [y,elevations] of profiles) {
    for (const [i,x] of span.entries()) positions.push(x,y,z(elevations[i]));
    positions.push(span[0],y,base,span[width-1],y,base);
  }
  for (let i=0;i<profiles.length-1;i++) {
    const start=i*stride,next=start+stride;
    for (let j=0;j<width-1;j++) quad(start+j,start+j+1,next+j+1,next+j);
    quad(bottomLeft(i),start,next,bottomLeft(i+1));
    quad(bottomRight(i+1),next+width-1,start+width-1,bottomRight(i));
    quad(bottomLeft(i+1),bottomRight(i+1),bottomRight(i),bottomLeft(i));
  }
  const cap=(row,reverse)=>{
    const start=row*stride;
    const ring=[bottomRight(row),...span.map((_,j)=>start+width-j-1)];
    for(let i=0;i<ring.length-1;i++) {
      if(reverse) triangle(bottomLeft(row),ring[i+1],ring[i]);
      else triangle(bottomLeft(row),ring[i],ring[i+1]);
    }
  };
  cap(0,false);
  cap(profiles.length-1,true);
  const Mesh=envelope.getMesh().constructor;
  return new Manifold(new Mesh({numProp:3,vertProperties:new Float32Array(positions),
    triVerts:new Uint32Array(faces)})).intersect(envelope);
}

const auditorium = curvedShell();

// Vlakke lagere bioscoopvleugel langs de historische winkelbebouwing.
const cinemaRoof = shed([[-20.28,17.19],[13.31,17.28],[12.79,19.41],[13.95,22.72],
  [16.42,22.10],[16.65,23.82],[17.86,25.24],[16.95,25.96],[9.84,26.50],
  [9.97,35.76],[-8.26,34.89],[-14.80,36.48],[-14.74,27.23],
  [-14.78,24.12],[-18.89,25.72],[-20.28,21.03]],[.003,.025,15.789]);
const northWestRoof = shed([[-14.23,27.15],[-14.58,36.33],[-16.32,36.57],
  [-18.95,25.32],[-14.41,23.91],[-14.56,26.92]],[-.007,.016,15.519]);
const northCore = shed(box(-20.33,18.83,16.91,36.47),[-.008,0,13.84]);
const sideRoof = shed([[12.96,17.24],[18.64,17.24],[18.77,35.16],[13.68,35.89],
  [14.49,26.12],[17.24,25.95],[17.94,25.23],[16.58,23.76],[16.55,22.05],
  [14.10,22.25],[13.11,19.22]],[-.009,0,13.899]);
const sideLink = shed([[9.61,26.27],[14.60,25.88],[13.99,34.63],[9.63,34.97]],
  [-.007,-.001,14.725]);
const northCorner = shed([[9.71,34.28],[14.07,34.44],[13.88,35.77],[10.72,36.32],
  [10.55,35.39],[9.76,35.51]],[.972,-.366,13.96]);

const southLobby = [
  shed([[-19.87,-24.97],[-13.43,-24.52],[-13.26,-22.68],[-20.13,-23.03]], [.019,.045,6.884]),
  shed([[-13.42,-25.03],[-7.86,-24.73],[-6.72,-24.88],[-6.37,-22.26],[-13.54,-22.61]],
    [0,.017,12.174]),
  shed([[-6.91,-24.99],[2.98,-24.41],[2.93,-21.56],[-6.61,-22.22]],[.003,-.02,9.888]),
  shed([[2.75,-24.46],[11.28,-24.21],[10.51,-21.27],[2.82,-21.43]],[.002,.007,11.86]),
  shed([[11.17,-24.28],[18.57,-23.42],[18.70,-20.88],[10.25,-21.35]],[-.011,.042,6.604]),
];

// Dakinrichtingen en brede groepen zonnepanelen met voldoende printbreedte.
const ventilation = [
  prism(box(-17.63,-14.68,4.85,5.95),z(24.37),z(25.57)),
  prism(box(-18.51,-17.29,2.13,3.58),z(24.43),z(24.89)),
  prism(box(12.43,15.35,-23.03,-21.83),z(13.71),z(14.86)),
];
const solar=[];
for (const [from,to] of [[-15.91,-8.25],[-7.67,-.64],[-.07,7.12],[7.74,14.47]]) {
  for (const [y,high] of [[3.46,24.83],[6.03,24.74],[8.65,24.64],[11.26,24.54],[13.89,24.42]]) {
    solar.push(hull([...section(box(from,to,y,y+1.452),high-.50),
      ...section(box(from+.012,to-.009,y+.011,y+1.431),high)]));
  }
}

function reveal([x,y],[nx,ny],width,sill,head,depth,lift) {
  const edge=(distance,top)=>[-width/2,width/2].flatMap(t=>
    [sill,top].map(nap=>[x+distance*nx+t*ny,y+distance*ny-t*nx,z(nap)]));
  return hull([...edge(-depth,head),...edge(.58,head+lift)]);
}
const cuts=[];
for (const y of [-20.36,-18.48,-16.55,-14.67,-12.74,-10.80,-8.89,-6.96,-5.04]) {
  cuts.push(reveal([18.553,y],[1,0],.956,5.05,7.48,.61,1.38),
    reveal([18.553,y],[1,0],.959,9.03,11.66,.59,1.32));
}
for (const y of [5.06,8.17,11.28,14.39]) {
  cuts.push(reveal([18.553,y],[1,0],2.59,3.23,18.15,.69,1.42));
}
for (const y of [-20.52,-16.61,-12.71,-8.81,-4.91,-1.01,2.88,6.78,10.68,14.58,18.47,23.18,27.25,31.28]) {
  cuts.push(reveal([18.55,y],[1,0],2.63,1.88,3.55,.46,1.25));
}
for (const x of [-10.80,-7.29,-3.78,-.26,3.26,6.76,10.29]) {
  cuts.push(reveal([x,-23.145],[0,-1],2.89,11.97,13.92,.59,1.36));
}
for (const [x,y,head] of [[-17.76,-24.78,4.78],[-14.68,-24.56,4.77],
  [-10.74,-24.80,10.01],[-7.98,-24.77,10.02],[-4.82,-24.85,7.91],
  [-1.73,-24.73,7.89],[1.39,-24.48,7.83],[4.70,-24.41,9.97],[8.11,-24.32,9.99],
  [11.98,-24.12,4.84],[15.35,-23.78,4.82]]) {
  cuts.push(reveal([x,y],[0,-1],x>0?2.16:2.08,1.93,head,.51,1.34));
}
for (const y of [-18.21,-14.29,-10.39,-6.47,-2.61,1.31,5.22,9.15,13.08,17.01]) {
  cuts.push(reveal([-20.099,y],[-1,0],2.43,2.24,4.88,.5,1.29));
}

const building = union([foundation,auditorium,cinemaRoof,northWestRoof,northCore,sideRoof,sideLink,
  northCorner,...southLobby,...ventilation,...solar]).subtract(union(cuts)).simplify(.00045);
const unsupported=downFaces(building,base);
if(building.status()!=='NoError'||building.genus()!==0
  ||building.decompose().length!==1||unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:building.genus(),
    parts:building.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:theater',building]],catalog:{
  name:'Theater Castellum (Alphen aan den Rijn)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-19,-31],[-12,-31],[-5,-31],[3,-31],[10,-31],[16,-31],[-24,-25],
    [-24,-20],[-24,-15],[-24,-10],[-24,-5],[-24,0],[-24,5],[-24,10],[-24,16],[-24,21],[-20,25],[-20,29]],
  replacesBuildings:['NL.IMBAG.Pand.0484100000013158'],
  description:'Het Alphense theater- en bioscoopgebouw aan de Oude Rijn, met golvende aluminium bekleding over de toneeltoren, de zalen en de glazen foyer.',
  realWorld:{address:'Rijnplein 1, Alphen aan den Rijn',openedYear:2005,renovationYear:2022,
    architect:'Dirk Jan Postel (Kraaijvanger Urbis)',bagFootprintM2:2408.26,
    groundNapM:groundNap,highestModelPointNapM:25.57},
  sources:['https://www.architectuur.org/bouwwerk/309/Theater_en_bioscoopcomplex_Castellum.html',
    'https://m2r.nl/project/theater-castellum/',
    'https://architectenweb.nl/nieuws/artikel.aspx?id=6241',
    'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0484100000013158',
    'https://www.ahn.nl/dataroom'],
}});
