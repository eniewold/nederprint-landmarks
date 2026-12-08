import { box, ccw, dome, downFaces, hull, prism, union, writeLandmark } from './efteling-kit.mjs';

const slug='stadsschouwburg-haarlem';
const origin=[103131,488062];
const angle=-18.82*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=.62;
const base=-1.125;
const h=nap=>nap-groundNap;
const bag='NL.IMBAG.Pand.0392100000077953';

const footprint=ccw([[-32.01,-18.31],[-11.65,-18.30],[-11.67,-16.37],[-6.93,-16.34],
  [-6.94,-14.95],[14.59,-15.0],[14.58,-16.37],[19.60,-16.37],[19.59,-14.72],
  [25.76,-14.71],[25.76,-8.60],[31.25,-8.60],[31.25,-5.82],[36.26,-5.78],
  [36.22,7.32],[31.25,7.1],[31.28,8.86],[25.74,8.86],[25.78,14.96],
  [19.64,14.98],[19.62,16.62],[14.61,16.63],[14.63,15.23],[-6.86,15.25],
  [-6.89,16.63],[-11.71,16.63],[-11.67,18.54],[-24.82,18.54],
  [-27.44,8.06],[-29.99,-5.13],[-31.62,-14.63]]);
const whole=prism(footprint,base,h(32));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-h(c)/n);
  },prism(outline,base,h(32)));
}

function block(x0,x1,y0,y1,z0,z1) {
  return box(x0,y0,h(z0),x1,y1,h(z1));
}

function crossProfile(profile,x0,x1) {
  return prism(profile.map(([y,nap])=>[y,h(nap)]),x0,x1)
    .transform([0,1,0,0, 0,0,1,0, 1,0,0,0, 0,0,0,1]);
}

// De oude zaal heeft een symmetrische kap en aan weerszijden lagere lessenaarsdaken.
const hall=roofed([[.24,-8.58],[23.43,-8.58],[23.43,8.93],[.24,8.93]],
  [[-.00035,-.56971,20.37833],[.00134,.57117,20.25118]]);
const southAisle=roofed([[-7.4,-15.04],[14.73,-15.04],[14.72,-8.25],[-7.4,-8.25]],
  [[.004,.59843,19.46039],[.00219,.05205,13.6609]]);
const northAisle=roofed([[-7.48,8.70],[14.7,8.70],[14.66,15.29],[-7.48,15.3]],
  [[-.00072,-.62165,19.9193],[.00089,-.06560,13.83422]]);
const southStair=roofed([[14.54,-16.41],[19.69,-16.41],[19.67,-14.71],
  [20.24,-14.69],[20.26,-8.35],[13.84,-8.34],[13.84,-15.04],[14.54,-15.04]],
  [[-.01806,-.00238,14.16021]]).intersect(whole);
const northStair=roofed([[14.22,8.71],[20.28,8.70],[20.27,14.99],[19.63,14.99],
  [19.62,16.63],[14.61,16.63],[14.57,15.22],[14.22,15.22]],[[0,0,13.91]]).intersect(whole);

// De twee zichtbare topgevels hebben rechte schilden en een korte getrapte hals.
const frontTop=[[-8.37,13.31],[-8.37,15.73],[-6.00,17.42],[-3.40,19.08],[-2.15,19.73],
  [-2.15,20.29],[-1.85,20.29],[-1.85,21.93],[2.05,21.93],[2.05,20.32],[2.33,20.32],
  [2.33,19.76],[3.58,19.05],[6.06,17.43],[8.49,15.79],[8.49,13.31]];
const rearTop=[[-8.39,15.02],[-8.39,16.73],[-2.20,20.06],[-2.20,20.57],
  [-1.57,20.57],[-1.57,22.26],[1.84,22.26],[1.84,20.56],[2.32,20.56],
  [2.32,20.02],[8.69,16.67],[8.69,15.02]];
const gables=[crossProfile(frontTop,22.42,23.46),crossProfile(rearTop,.18,1.56)];

const frontPorch=roofed([[23.26,-8.65],[25.78,-8.65],[25.76,-8.60],[31.25,-8.60],
  [31.28,8.86],[25.72,8.86],[23.29,8.65]],[[-.01281,-.00250,13.63426]]);
const oldWings=[roofed([[18.54,-14.71],[25.76,-14.71],[25.76,-8.48],[18.53,-8.48]],[[0,0,16.35]]),
  roofed([[18.54,8.64],[25.76,8.64],[25.78,14.96],[18.53,14.96]],[[0,0,16.36]])];
const loweredEntry=roofed([[30.21,-5.83],[36.26,-5.78],[36.22,7.32],
  [33.74,7.22],[33.73,6.27],[30.21,6.20]],[[.02412,-.01123,1.70332]]);
const entranceBridge=roofed([[30.31,-5.65],[34.20,-5.63],[34.22,6.20],[30.31,6.18]],
  [[.01759,-.0017,5.40979]]);

function domeTower(x,y) {
  const shape=dome([x,y],[[3.18,base],[3.18,h(15.36)],[3.22,h(15.57)],[3.22,h(16.22)],
    [3.14,h(16.60)],[3.04,h(17.16)],[2.78,h(17.88)],[2.35,h(18.57)],[1.71,h(19.13)],
    [1.01,h(19.61)],[.65,h(19.86)],[.45,h(19.92)],[0,h(19.92)]],32);
  return shape.intersect(whole);
}
const towers=[domeTower(22.29,-11.52),domeTower(22.31,11.72)];
for(const [x,y] of [[22.92,-14.17],[22.75,-8.89],[22.74,9.02],[22.95,14.44]]) {
  towers.push(dome([x,y],[[.79,base],[.79,h(16.93)],
    [.69,h(17.39)],[.45,h(17.61)],[0,h(17.69)]],12).intersect(whole));
}

// De oude achterbouw is vervangen door de toneeltoren en het
// getrapte achterhuis van Van Egeraat. De gemeten daken volgen elk hun eigen vlak.
const backstage=roofed([[-32.16,-18.4],[-11.56,-18.32],[-11.65,-16.39],[-6.79,-16.34],
  [-6.79,-14.87],[.46,-14.88],[.46,15.23],[-6.79,15.25],[-6.85,16.66],
  [-11.64,16.63],[-11.67,18.54],[-24.82,18.54],[-27.44,8.06],[-29.99,-5.13],
  [-31.62,-14.63]],[[0,0,10.75]]).intersect(whole);
const rearSouth=roofed([[-32.16,-18.4],[-23.69,-18.4],[-21.76,-13.02],[-21.62,-5.26],
  [-29.98,-3.84],[-31.67,-14.65]],[[-.0065,.00454,15.62387]]).intersect(whole);
const rearNorth=roofed([[-27.58,7.87],[-18.43,7.63],[-16.29,18.59],[-24.82,18.60]],
  [[-.00876,-.00308,15.64017]]).intersect(whole);
const rearMid=roofed([[-29.93,-3.97],[-26.53,-4.13],[-21.62,-5.47],[-22.97,-8.48],
  [-22.38,-10.48],[-22.85,-12.43],[-18.65,-12.52],[-16.08,-4.43],[-14.64,-4.64],
  [-14.68,7.76],[-27.53,8.10]],[[-.002,.00828,22.82761]]).intersect(whole);
const rearStepNorth=roofed([[-19.45,7.74],[-14.36,8.05],[-9.38,15.01],[-11.48,16.76],
  [-11.62,18.54],[-16.43,18.57],[-17.85,12.10]],[[.00420,.01560,19.67879]]).intersect(whole);
const stageNorth=roofed([[-18.69,7.6],[-14.8,7.53],[-14.97,9.86],[-.16,9.72],[.48,10.39],
  [.43,12.86],[-6.50,11.71],[-8.58,16.57],[-10.19,16.58],[-12.56,12.87],[-14.97,12.78],[-17.77,12.43]],
  [[.00198,-.00665,19.33772]]).intersect(whole);
const stage=roofed([[-14.98,9.97],[-14.83,-8.07],[-13.73,-9.41],[-10.17,-9.47],
  [-10.17,-11.00],[-9.49,-10.62],[-8.26,-12.42],[.43,-12.68],[.43,9.98],[-.04,10.74]],
  [[.00505,.00266,25.79792]]).intersect(whole);
const stageSouthScreen=roofed([[-24.13,-18.40],[-11.60,-18.31],[-11.65,-16.46],[-11.08,-16.45],
  [-11.12,-15.74],[-20.85,-15.53],[-21.68,-15.19],[-23.05,-14.42]],
  [[-.00850,.13382,21.29067]]).intersect(whole);
const stageSouth=roofed([[-22.86,-14.60],[-21.63,-15.91],[-21.83,-16.79],[-13.12,-16.84],
  [-14.69,-14.88],[-14.69,-13.68],[-13.84,-13.21],[-14.73,-12.71],[-14.75,-9.48],
  [-13.7,-9.48],[-14.71,-8.04],[-14.77,-4.48],[-16.25,-4.44],[-18.78,-12.44],[-22.14,-12.39]],
  [[-.01359,.00837,26.59461]]).intersect(whole);
const plantSupport=roofed([[-14.75,-16.85],[-7.75,-16.85],[-7.02,-12.32],[-10.12,-11.05],
  [-10.36,-9.43],[-14.69,-9.44]],[[.005,.00267,25.79749]]).intersect(whole);
const plant=roofed([[-14.76,-13.21],[-13.92,-13.22],[-13.10,-13.67],[-9.21,-13.66],
  [-8.25,-12.34],[-8.30,-9.50],[-14.74,-9.46]],
  [[-.00347,-.01351,27.9498],[0,0,28.19]]);

function wall(a,b) {
  const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const dx=(b[0]-a[0])/length;
  const dy=(b[1]-a[1])/length;
  return {length,point:(u,v,z)=>[a[0]+u*dx-v*dy,a[1]+u*dy+v*dx,h(z)]};
}

function pocket(face,u,width,z0,z1,depth,out=.50) {
  const corners=[];
  for(const s of [u-width/2,u+width/2]) for(const d of [-out,depth]) {
    corners.push(face.point(s,d,z0),face.point(s,d,z1-1.22*d));
  }
  return hull(corners);
}

function arch(face,u,w,sill,spring,rise,depth) {
  const pts=[];
  for(const d of [-.56,depth]) {
    pts.push(face.point(u-w/2,d,sill),face.point(u+w/2,d,sill));
    for(let i=0;i<=6;i++) {
      const t=i*Math.PI/6;
      pts.push(face.point(u+w/2*Math.cos(t),d,spring+rise*Math.sin(t)-1.22*d));
    }
  }
  return hull(pts);
}

function roundNiche(face,u,z,radius,depth) {
  const points=[];
  for(const d of [-.54,depth]) for(let i=0;i<12;i++) {
    const t=i*Math.PI/6;
    points.push(face.point(u+radius*Math.cos(t),d,z+radius*Math.sin(t)-1.22*d));
  }
  return hull(points);
}

function attachedBand(face,u0,u1,baseNap,capNap,reach) {
  const points=[];
  for(const u of [u0,u1]) {
    points.push(face.point(u,.22,baseNap),face.point(u,.22,capNap),
      face.point(u,-reach,baseNap+1.23*(reach+.22)),face.point(u,-reach,capNap));
  }
  return hull(points);
}

const front=wall([31.24,-8.59],[31.26,8.85]);
const parts=[backstage,rearSouth,rearNorth,rearMid,rearStepNorth,stageNorth,stage,
  stageSouthScreen,stageSouth,plantSupport,plant,hall,southAisle,northAisle,
  southStair,northStair,...gables,frontPorch,...oldWings,loweredEntry,
  entranceBridge,...towers];
parts.push(attachedBand(front,1.21,16.22,11.86,13.71,.41));
parts.push(attachedBand(front,1.36,16.10,5.21,7.16,1.06));
const cuts=[];
for(const u of [4.78,8.75,12.73]) {
  cuts.push(arch(front,u,2.52,2.64,4.93,1.07,.38));
  cuts.push(pocket(front,u,2.66,7.45,11.63,.37));
}
for(const u of [1.74,15.60]) {
  cuts.push(pocket(front,u,1.08,7.76,10.31,.28),roundNiche(front,u,11.44,.50,.30));
}
const modern=wall([34.195,-5.61],[34.219,6.18]);
for(const u of [1.24,3.54,5.88,8.2,10.52]) {
  cuts.push(pocket(modern,u,1.73,2.80,5.74,.29));
}

const south=wall([-6.93,-14.95],[14.59,-15]);
const north=wall([14.63,15.23],[-6.86,15.25]);
for(const face of [south,north]) for(const u of [1.65,5.28,9.08,12.75,16.48,20.05]) {
  cuts.push(pocket(face,u,1.44,3.61,6.76,.36),pocket(face,u,1.43,7.79,10.69,.32));
}
const flankingFront=[wall([25.76,-14.70],[25.76,-8.60]),wall([25.77,8.86],[25.78,14.95])];
for(const face of flankingFront) {
  cuts.push(arch(face,2.95,1.60,2.67,4.76,.66,.29),pocket(face,2.96,1.25,8.42,12.41,.33));
}
const sideFront=[wall([19.58,-14.72],[25.77,-14.71]),wall([25.77,14.96],[19.64,14.98])];
for(const face of sideFront) for(const u of [1.42,4.51]) {
  cuts.push(pocket(face,u,1.01,5.11,8.55,.29),pocket(face,u,1.12,11.05,14.45,.31));
}

// De verticale glasstroken van het achterhuis zijn ondiepe, verspringende nissen.
const rearWall=wall([-24.87,18.53],[-32.02,-18.28]);
for(const [u,z0,z1] of [[3.31,5.0,15.31],[7.24,1.83,13.76],[11.03,5.27,18.76],
  [14.86,2.16,20.83],[18.75,7.32,22.29],[22.89,4.72,21.55],[27.16,3.63,20.26],
  [31.05,6.55,15.41],[34.91,2.43,13.69]]) {
  cuts.push(pocket(rearWall,u,1.07,z0,z1,.60,1.42));
}
const rearSouthWall=wall([-31.97,-18.31],[-11.69,-18.30]);
for(const [u,z0,z1] of [[2.24,2.17,13.09],[5.60,6.88,14.77],[8.63,3.94,15.73],
  [11.77,5.89,17.40],[15.56,3.04,17.27],[18.56,5.04,16.79]]) {
  cuts.push(pocket(rearSouthWall,u,1.0,z0,z1,.39));
}
const stageSide=wall([-21.80,-16.81],[-13.20,-16.83]);
for(const [u,z0,z1] of [[1.82,20.01,25.93],[4.57,19.29,26.43],[7.18,20.76,26.41]]) {
  cuts.push(pocket(stageSide,u,1.06,z0,z1,.41));
}

const theater=union(parts).subtract(union(cuts));
const unsupported=downFaces(theater,base);
console.log('Overhang',unsupported,'verbonden delen',theater.decompose().length,'genus',theater.genus());
if(theater.status()!=='NoError'||theater.decompose().length!==1||theater.genus()!==0||unsupported.length) {
  throw new Error('Controleer de aansluiting van gevel, koepels en toneelhuis');
}

await writeLandmark({
  slug,base,nodes:[['building:theater',theater]],catalog:{
    name:'Stadsschouwburg Haarlem',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-30.35,-19.41],[-26.08,-19.41],[-21.81,-19.40],[-17.55,-19.40],
      [-13.28,-19.40],[-5.24,-16.10],[-1.54,-16.10],[2.15,-16.10],[5.85,-16.10],
      [9.54,-16.10],[13.24,-16.10],[20.38,-17.30],[25.55,-15.90],[28.24,-9.48],
      [32.81,-7.82],[31.97,9.79],[25.29,16.06],[20.13,16.08],[12.88,16.31],
      [8.34,16.34],[3.80,16.37],[-.71,16.40],[-5.28,16.28],[-13.0,19.56],
      [-17.32,19.66],[-21.64,19.65],[-25.93,16.68],[-28.13,6.31],[-29.69,-1.69],
      [-31.16,-9.27],[-32.69,-16.69]],
    replacesBuildings:[bag],
    description:'Stadsschouwburg aan het Wilsonsplein met de twee koepeltorentjes en de centrale topgevel van Van der Steur, de zaal onder zadeldak en het getrapte toneelhuis van Erick van Egeraat.',
    realWorld:{
      address:'Wilsonsplein 23, Haarlem',bagRegisteredYear:1917,openedYear:1918,
      architect:'J.A.G. van der Steur',stageHouseArchitect:'Erick van Egeraat',
      stageHouseCompletedYear:2008,monumentNumber:513430,currentUse:'Stadsschouwburg',
      bagFootprintM2:1940.35,groundNapM:groundNap,forecourtNapM:-.37,
      hallRidgeNapM:20.33,domeTopNapM:19.92,stageRoofNapM:25.83,
      topAhn4NapM:28.281,topAhn5NapM:32.861,modelTopNapM:28.19,
    },
    sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/513430',
      'https://stadsschouwburghaarlem.nl/geschiedenis',
      'https://stadsschouwburghaarlem.nl/over-ons',
      'https://www.architectuurhaarlem.nl/stadsschouwburg-haarlem',
      'https://www.architectuur.org/bouwwerk/209/Stadsschouwburg.html',
      'https://media.ssphaarlem.nl/01966cdd-110b-7a21-ac7a-465fa749a0d0/plattegrond-stadsschouwburg-langsdoorsnede.pdf',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0392100000077953',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
