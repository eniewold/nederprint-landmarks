import { box, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug='theater-aan-het-vrijthof';
const origin=[176181,317856];
const angle=3.32*Math.PI/180;
const xAxis=[Math.cos(angle),Math.sin(angle)];
const groundNap=50.20;
const base=-1.125;
const h=nap=>nap-groundNap;
const bag=['NL.IMBAG.Pand.0935100000017579','NL.IMBAG.Pand.0935100000017335',
  'NL.IMBAG.Pand.0935100000105077','NL.IMBAG.Pand.0935100000108261'];

const oldPlan=[[-11.74,-26.29],[1.70,-26.57],[12.54,-26.86],[12.55,-26.71],
  [22.16,-26.99],[22.15,-27.14],[25.99,-27.26],[26.06,-11.07],[-11.34,-11.07]];
const theaterPlan=[[-16.10,-8.31],[-11.31,-8.64],[-11.34,-11.29],[26.06,-11.26],
  [26.27,-1.11],[26.13,3.69],[26.54,3.62],[26.32,14.04],[26.0,18.54],
  [20.96,18.44],[20.89,20.18],[21.09,20.26],[20.98,27.80],
  [1.01,26.86],[-8.37,26.44],[-8.20,22.64],[-22.5,21.88],[-22.35,18.56],
  [-29.36,18.23],[-29.30,17.46],[-32.51,17.35],[-32.58,17.72],[-33.81,17.70],
  [-33.60,15.81],[-18.79,16.28],[-18.54,8.31],[-19.32,-1.47],[-15.66,-1.71]];
const outline=[...oldPlan.slice(0,7),[26.06,-11.19],[26.27,-1.11],[26.13,3.69],
  [26.54,3.62],[26.32,14.04],[26.0,18.54],[20.96,18.44],[20.89,20.18],[21.09,20.26],
  [20.58,36.98],[21.12,36.93],[21.06,39.09],[19.43,39.03],[19.32,40.88],
  [12.97,40.65],[12.99,39.98],[6.63,40.39],[3.63,40.35],[.24,40.17],[-5.26,39.4],
  [-10.99,38.2],[-13.26,43.99],[-16.75,42.59],[-34.5,35.6],[-34.25,33.84],
  [-35.53,33.65],[-33.60,15.81],[-18.79,16.28],[-18.54,8.31],[-19.32,-1.47],
  [-15.66,-1.71],[-16.1,-8.31],[-11.31,-8.64],[-11.34,-11.19]];
const whole=prism(outline,base,h(83));

function roofed(outline,planes) {
  return planes.reduce((mesh,[a,b,c])=>{
    const n=Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-h(c)/n);
  },prism(outline,base,h(83)));
}
const block=(x0,x1,y0,y1,z0,z1)=>box(x0,y0,h(z0),x1,y1,h(z1));
const rect=(x0,x1,y0,y1)=>[[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
const nGon=(x,y,r,n=10,phase=0)=>Array.from({length:n},(_,i)=>{
  const t=phase+i*Math.PI*2/n;
  return [x+r*Math.cos(t),y+r*Math.sin(t)];
});
function placedProfile(profile,q0,q1) {
  return prism(profile.map(([x,nap])=>[x,h(nap)]),q0,q1)
    .transform([1,0,0,0, 0,0,1,0, 0,1,0,0, 0,0,0,1]);
}

// Generaalshuis met steilere voet van de mansarde, vier dakvlakken
// en de twee rijen herkenbare dakkapellen.
const house=roofed(oldPlan,[[-.01333,-.52712,60.66530],[.01575,.64597,83.57011],
  [.62733,-.01005,74.33187],[-.65794,.00698,84.53968],[.037,1.48,104.6328]]);
const parts=[house];
const southY=x=>-26.59-.0256*x;
const eaveZ=65.22;

function curvedCap(centre,width,foot,spring,rise) {
  const r=width/2;
  const arc=Array.from({length:9},(_,i)=>{
    const t=i*Math.PI/8;
    return [centre+r*Math.cos(t),spring+rise*Math.sin(t)];
  });
  return [[centre-r,foot],[centre+r,foot],...arc];
}

for(const x of [-8.08,-4.18,-.21,14.61,18.57,22.64]) {
  const y=southY(x)+1.08;
  parts.push(placedProfile(curvedCap(x,1.94,65.72,69.13,.53),y,y+2.09));
}
for(const x of [-8.47,-.74,7.14,15.09,22.93]) {
  const y=-22.20-.0256*x;
  parts.push(placedProfile(curvedCap(x,1.31,68.62,70.99,.53),y,y+1.58));
}
for(const [x,y,z] of [[-6.46,-19.58,72.88],[2.12,-19.76,72.95],[11.68,-20.01,72.95],[20.18,-20.27,72.91]]) {
  parts.push(hull([...ring3(rect(x-.86,x+.86,y-1.11,y+1.11),h(69.31)),
    ...ring3(rect(x-.98,x+.98,y-1.23,y+1.23),h(z))]));
}

function wall(a,b) {
  const length=Math.hypot(b[0]-a[0],b[1]-a[1]);
  const dx=(b[0]-a[0])/length;
  const dy=(b[1]-a[1])/length;
  return {length,point:(u,v,z)=>[a[0]+u*dx-v*dy,a[1]+u*dy+v*dx,h(z)]};
}

function wallShape(face,profile,front,back) {
  return hull(profile.flatMap(([u,z])=>[face.point(u,front,z),face.point(u,back,z)]));
}

function supportBand(face,u0,u1,start,top,extension) {
  return hull([u0,u1].flatMap(u=>[
    face.point(u,.22,start),face.point(u,.22,top),
    face.point(u,-extension,start+1.25*(extension+.22)),face.point(u,-extension,top),
  ]));
}

function wallCut(face,profile,depth,out=.58,rise=1.22) {
  return hull(profile.flatMap(([u,nap])=>[
    face.point(u,-out,nap+out*rise),face.point(u,depth,nap-depth*rise),
  ]));
}

function rectCut(face,centre,width,foot,top,depth,out) {
  const r=width/2;
  return wallCut(face,[[centre-r,foot],[centre+r,foot],[centre+r,top],[centre-r,top]],depth,out);
}

const facade=wall([-11.74,-26.29],[25.99,-27.26]);
const middle=facade.length*.50;
parts.push(wallShape(facade,[[middle-5.62,groundNap+base],[middle+5.62,groundNap+base],
  [middle+5.62,eaveZ],[middle,67.73],[middle-5.62,eaveZ]],-.24,.54));
for(const centre of [2.05,35.69]) {
  parts.push(wallShape(facade,curvedCap(centre,3.69,groundNap+base,64.78,1.04),-.17,.53));
}
parts.push(supportBand(facade,.20,37.41,64.18,65.14,.28),
  supportBand(facade,.26,37.35,56.20,57.23,.25),
  supportBand(facade,middle-2.03,middle+2.03,56.36,57.98,.93));
parts.push(wallShape(facade,[[middle-5.8,groundNap+base],[middle+5.8,groundNap+base],
  [middle+5.8,52.19],[middle-5.8,52.19]],-1.62,.49));
const cuts=[];
for(let i=0;i<11;i++) {
  const u=1.84+i*3.395;
  cuts.push(rectCut(facade,u,i%5===0?1.57:1.55,57.48,62.76,.46,.66));
  if(i===0||i===10) {
    cuts.push(wallCut(facade,curvedCap(u,2.38,51.25,54.67,1.03),.44,.63));
  } else {
    cuts.push(rectCut(facade,u,i===5?1.82:1.56,i===5?51.60:52.77,56.09,.46,.67));
  }
}
cuts.push(wallCut(facade,nGon(middle,65.94,.52,12),.36,.71));
for(const x of [-8.08,-4.18,-.21,14.61,18.57,22.64]) {
  const y=southY(x)+1.08;
  cuts.push(rectCut(wall([x-.97,y],[x+.97,y]),.97,1.14,66.34,68.94,.29,.26));
}

const stairCentre=[20.47,-13.40];
parts.push(prism(nGon(...stairCentre,2.30,8,Math.PI/8),base,h(67.04)),
  hull([...ring3(nGon(...stairCentre,2.28,8,Math.PI/8),h(66.66)),
    ...ring3(nGon(...stairCentre,1.08,8,Math.PI/8),h(69.53)),[...stairCentre,h(70.11)]]));

// De Papyruszaal, de lage foyers en de modernere westvleugel hebben eigen
// dakcontouren. De korte kanten van de zaal zijn licht gebogen.
const lobby=roofed(theaterPlan,[[.00038,-.00182,62.75584]]);
const lowEast=prism([[23.1,-4.16],[26.72,-4.32],[26.72,18.65],[15.48,18.40],
  [15.50,8.59],[22.14,9.01]],h(60.53),h(85));
const lowWest=prism([[-19.44,-1.78],[-14.99,-1.92],[-13.62,7.10],[-13.66,16.20],
  [-18.90,16.37]],h(60.53),h(85));
parts.push(lobby.subtract(union([lowEast,lowWest])));
parts.push(roofed([[-13.84,7.10],[-6.72,7.12],[-6.83,18.66],[-13.85,18.31]],
  [[-.01162,-.00679,63.83678]]));
const hallFoot=[[-6.84,-5.7],[-2.8,-7.03],[1.3,-7.49],[5,-7.48],[9.33,-7.04],
  [15.42,-5.38],[16.29,-3.15],[15.51,19.72],[-6.99,18.75]];
const hallTop=[[-4.61,-4.61],[.06,-5.5],[4.77,-5.81],[9.21,-5.54],[14.60,-3.98],
  [13.79,19.67],[-5.49,18.73]];
parts.push(hull([...ring3(hallFoot,base),...ring3(hallFoot,h(64.93)),...ring3(hallTop,h(68.29))]));

// Een doorlopend toneelhuis overspant hier twee BAG-panden. De boog van de
// noordgevel blijft zichtbaar in de aansluitende, terugliggende dakvlakken.
const stageFoot=[[-13.66,18.92],[2.47,19.47],[20.99,20.21],[20.55,37.93],
  [19.42,39.13],[19.33,40.88],[15.25,40.72],[12.98,39.98],[6.61,40.40],
  [3.12,40.37],[.24,40.19],[-5.28,39.41],[-10.99,38.25],[-12.68,37.84],[-13.93,36.89]];
const stageTop=[[-10.55,21.36],[18.54,22.39],[18.04,37.10],[13.93,37.62],
  [8.44,38.13],[3.14,38.27],[-1.88,37.94],[-6.87,37.09],[-11.05,36.03]];
parts.push(hull([...ring3(stageFoot,base),...ring3(stageFoot,h(72.57)),
  ...ring3(stageTop,h(75.98))]).intersect(whole));
const westWing=roofed([[-35.57,33.73],[-33.86,17.55],[-33.68,15.73],[-18.66,16.17],
  [-18.71,14.84],[-13.71,16.03],[-13.28,22.31],[-13.82,37.06],[-34.52,36.11]],
  [[-.00412,-.00123,67.04956]]).intersect(whole);
const rearWing=roofed([[-26.90,36.27],[-13.78,36.97],[-11.04,37.78],[-13.24,44.01],
  [-16.75,42.59],[-26.52,38.88]],[[.00095,-.01778,61.21421]]).intersect(whole);
parts.push(westWing,rearWing);
parts.push(roofed([[-6.95,18.61],[-5.49,18.60],[15.71,19.54],[20.97,19.72],
  [21.02,21.06],[-12.66,20.30],[-12.60,18.41]],[[.01183,-.28532,78.27648]]).intersect(whole));
parts.push(roofed([[15.45,17.34],[24.85,18.41],[20.94,18.67],[20.92,19.90],
  [15.53,20.12]],[[.01858,-.07913,66.2451]]).intersect(whole));
parts.push(block(-2.01,-.48,28.27,34.87,75.81,77.62),
  block(3.00,4.52,28.91,30.67,75.78,80.81),block(6.51,8.08,29.74,31.00,75.83,78.29));
for(const [x,y,top] of [[-10.43,-2.09,63.94],[-10.34,3.49,63.95],[-18.83,32.13,68.91]]) {
  parts.push(block(x-1.12,x+1.12,y-1.39,y+1.39,61.9,top));
}

const dock=wall([-34.83,33.31],[-33.48,18.03]);
for(const u of [3.30,7.68,12.12]) cuts.push(rectCut(dock,u,3.08,57.03,64.66,.47,1.04));
cuts.push(rectCut(dock,7.42,11.02,51.15,55.82,.79,1.20));
const backCurve=[[18.50,39.73],[14.67,39.82],[11.74,40.10],[8.65,40.31],[5.41,40.37],
  [2.22,40.30],[-.78,40.01],[-3.72,39.50],[-6.88,38.95],[-9.93,38.18]];
for(let i=0;i<backCurve.length-1;i++) {
  const face=wall(backCurve[i],backCurve[i+1]);
  cuts.push(rectCut(face,face.length*.49,.92,66.88,70.30,.42,1.12));
}

const theater=union(parts).subtract(union(cuts));
const unsupported=downFaces(theater,base);
console.log('Overhang',unsupported,'verbonden delen',theater.decompose().length,'genus',theater.genus());
if(theater.status()!=='NoError'||theater.decompose().length!==1||theater.genus()!==0||unsupported.length) {
  throw new Error('Controleer de aansluiting van voorhuis, zaal en toneeltoren');
}

await writeLandmark({
  slug,base,nodes:[['building:theater',theater]],catalog:{
    name:'Theater aan het Vrijthof (Maastricht)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-11.22,-27.57],[-7.39,-27.68],[-3.50,-27.78],[.37,-27.87],
      [4.23,-27.97],[8.1,-28.06],[11.96,-28.16],[15.83,-28.26],[19.7,-28.36],
      [23.58,-28.46],[-17.18,-9.41],[-17.25,-5.94],[-20.37,-.76],[-20.23,4.05],
      [-19.94,9.48],[-20.06,14.74],[-24.22,14.92],[-29.5,14.76],[-34.55,14.73],
      [-35.23,20.55],[-35.96,27.85],[-36.52,32.72],[-33.9,36.88],
      [-25.30,40.28],[-18.50,43.17],[-12.82,44.99],[-10.31,39.41],
      [-5.71,40.54],[-.33,41.55],[4.88,41.43],[10.23,41.45],[15.73,42.07],
      [20.33,41.59],[22.27,36.46],[21.99,29.16],[22.23,21.85],
      [27.05,19.67],[27.58,14.03],[27.63,9.16],[27.67,3.85],[27.48,-1.15],
      [27.34,-6.46],[27.24,-12.18],[27.32,-18.54],[27.29,-24.29]],
    replacesBuildings:bag,
    description:'Het Generaalshuis aan het Vrijthof met frontons en mansardekap, de Papyruszaal achter de foyer en de brede toneeltoren met gebogen achtergevel.',
    realWorld:{
      address:'Vrijthof 47, Maastricht',houseRegisteredYear:1809,openedYear:1992,
      stageTowerRaisedYear:2004,houseArchitect:'Hermans',theaterArchitect:'Arno Meijs',
      monumentNumber:27715,currentUse:'Theater aan het Vrijthof',
      groundNapM:groundNap,forecourtNapM:51.55,bagFootprintM2:3107.07,houseChimneysNapM:72.95,hallRoofNapM:68.29,
      stageRoofNapM:75.98,topAhn4NapM:80.767,topAhn5NapM:80.840,modelTopNapM:80.81,
    },
    sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/27715',
      'https://www.theateraanhetvrijthof.nl/ons-huis/ontdek-theater-aan-het-vrijthof/geschiedenis',
      'https://www.theateraanhetvrijthof.nl/je-bezoek/locaties/theater-aan-het-vrijthof',
      'https://www.theateraanhetvrijthof.nl/je-bezoek/nieuws/nieuwe-zaal-voor-theater-aan-het-vrijthof',
      'https://commons.wikimedia.org/wiki/Category:Theater_aan_het_Vrijthof_(Maastricht)',
      'https://commons.wikimedia.org/wiki/Category:Statenstraat_(Maastricht)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0935100000017579',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
