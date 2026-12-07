import { downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'oostkerk-middelburg';
const origin = [32351,391899];
const angle = 18.85 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.77;
const base = -.72;
const z = nap => nap - groundNap;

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
  const lifted = outline.map(([w,h]) => [w,h + (h>shoulder-.28?depth+.46:0)]);
  return hull([...reliefProfile(point,normal,outline,-depth),
    ...reliefProfile(point,normal,lifted,.23)]);
}

const central = [-.10,-.04];
const rear = [-9.97,9.97];
const diagonal = Math.SQRT1_2;

function octagon([x,y],apothem) {
  const cornerRadius = apothem/Math.cos(Math.PI/8);
  return Array.from({length:8},(_,i) => {
    const t = Math.PI/8+i*Math.PI/4;
    return [x+cornerRadius*Math.cos(t),y+cornerRadius*Math.sin(t)];
  });
}

function octagonalLoft(center,sections) {
  return loft(sections.map(([height,r])=>[height,r>0?octagon(center,r):[center]]));
}

function surfacePoint([cx,cy],[nx,ny],depth,along) {
  return [cx+nx*depth-ny*along,cy+ny*depth+nx*along];
}

function panel([nx,ny],depthMin,depthMax,alongMin,alongMax,centre=central) {
  return [[depthMin,alongMin],[depthMax,alongMin],[depthMax,alongMax],[depthMin,alongMax]]
    .map(([depth,along])=>surfacePoint(centre,[nx,ny],depth,along));
}

function curvedRoof(sections,steps=9) {
  const controls = [[sections[0][0][1],sections[0][0][0]]];
  for (const curve of sections) {
    for (let i=1;i<=steps;i++) {
      const t=i/steps;
      const s=1-t;
      const weights=[s*s*s,3*s*s*t,3*s*t*t,t*t*t];
      const [radius,height]=[0,1].map(axis=>
        curve.reduce((sum,p,j)=>sum+p[axis]*weights[j],0));
      controls.push([height,radius]);
    }
  }
  return controls;
}

// De grote leiendaken volgen een gekromde doorsnede. De acht
// loden ribben volgen dezelfde kromme op de hoeken van de kap.
function ribbedRoof(center,sections,ribWidth,ribRise) {
  const roof = octagonalLoft(center,sections);
  const ribs = [];
  for (let i=0;i<8;i++) {
    const t=Math.PI/8+i*Math.PI/4;
    const c=Math.cos(t);
    const s=Math.sin(t);
    const section = apothem => {
      const [x,y]=center;
      const r=apothem/Math.cos(Math.PI/8);
      return [[r-.26,-ribWidth],[r-.26,ribWidth],[r+ribRise,ribWidth*.65],
        [r+ribRise,-ribWidth*.65]].map(([u,v])=>[x+c*u-s*v,y+s*u+c*v]);
    };
    ribs.push(loft(sections.map(([height,r])=>[height,section(r)])));
  }
  return union([roof,...ribs]);
}

// Basement, gevels, kroonlijst en attiek van de achtkante centraalbouw.
const baroqueBody = octagonalLoft(central,[
  [groundNap+base,13.42],[3.52,13.42],[3.70,13.27],[15.52,13.27],
  [16.12,13.65],[16.65,13.65],[17.71,14.48],[18.06,14.48],
  [18.41,13.73],[20.05,13.73],[20.60,14.24],[20.90,14.24],
]);
const mainRoof = ribbedRoof(central,curvedRoof([
  [[14.01,20.76],[13.62,21.29],[13.33,23.63],[12.18,25.55]],
  [[12.18,25.55],[10.78,28.26],[7.86,31.28],[4.99,33.55]],
]),.36,.18);

function ornament(center,scale,height) {
  return octagonalLoft(center,[
    [height,.62*scale],[height+.28*scale,.63*scale],[height+.47*scale,.46*scale],
    [height+.86*scale,.72*scale],[height+1.23*scale,.82*scale],
    [height+1.75*scale,.65*scale],[height+2.10*scale,.37*scale],
    [height+2.26*scale,.05*scale],
  ]);
}
const pilasters = [];
for (let i=0;i<8;i++) {
  const t = Math.PI/8+i*Math.PI/4;
  const normal = [Math.cos(t),Math.sin(t)];
  const pier = (d0,d1,w)=>panel(normal,d0,d1,-w,w);
  const foot = pier(12.88,15.30,.90);
  pilasters.push(loft([
    [groundNap+base,foot],[3.29,foot],[3.62,pier(12.93,15.12,.84)],
    [4.06,pier(12.94,14.89,.72)],[15.00,pier(12.94,14.89,.72)],
    [15.65,pier(12.98,15.23,1.00)],[16.03,pier(12.98,15.24,1.00)],
    [17.71,pier(13.13,15.91,.99)],[18.12,pier(13.18,15.91,.99)],
    [18.36,pier(13.29,15.10,.79)],[20.27,pier(13.29,15.10,.79)],
    [20.72,pier(13.45,15.49,.90)],[21.04,pier(13.67,15.49,.90)],
  ]));
  pilasters.push(ornament(surfacePoint(central,normal,14.70,0),1.16,20.90));
}

// De hoofdkoepel eindigt bij de galerij en de achtkante lantaarn.
const upperGallery = octagonalLoft(central,[
  [31.10,7.06],[31.25,7.16],[32.87,7.10],[33.05,7.11],
]);
const lantern = octagonalLoft(central,[
  [33.35,5.08],[34.46,5.03],[34.80,4.63],[41.32,4.47],
  [42.52,4.97],[42.89,4.97],[43.09,4.50],
]);
const lanternRoof = ribbedRoof(central,curvedRoof([
  [[4.51,42.92],[4.34,44.22],[3.68,46.19],[2.48,46.54]],
  [[2.48,46.54],[1.68,46.82],[1.23,47.02],[.73,47.47]],
],7),.20,.12);
const lanternPiers = [];
for (let i=0;i<8;i++) {
  const t = Math.PI/8+i*Math.PI/4;
  const normal = [Math.cos(t),Math.sin(t)];
  const post = surfacePoint(central,normal,4.77,0);
  lanternPiers.push(octagonalLoft(post,[
    [34.35,.49],[35.13,.50],[35.50,.36],[40.70,.36],[41.12,.53],[41.50,.53],
  ]));
  lanternPiers.push(ornament(surfacePoint(central,normal,7.14,0),.70,32.96));
}

// De bekroning met de Middelburgse burcht is als gesloten reliëf op de koepel geplaatst.
const crown = octagonalLoft(central,[
  [47.36,.73],[47.83,.68],[48.28,.49],[48.97,.50],[49.23,.67],
  [49.52,.68],[50.18,1.12],[50.84,1.16],[51.67,.88],[52.47,.56],
  [52.82,.48],[53.18,.49],[53.54,.38],[53.72,0],
]);

// De kleinere achtkante traptoren heeft een eigen koepel en lantaarn.
const stairTower = octagonalLoft(rear,[
  [groundNap+base,3.54],[3.51,3.54],[3.69,3.49],[15.75,3.49],
  [16.50,3.72],[17.88,3.93],[18.16,3.93],[18.43,3.57],[20.20,3.57],[20.68,3.89],
  [21.02,3.89],
]);
const stairRoof = ribbedRoof(rear,curvedRoof([
  [[3.69,20.81],[3.40,22.48],[3.16,23.59],[2.52,24.48]],
  [[2.52,24.48],[2.23,25.17],[1.96,25.55],[1.82,26.06]],
],7),.20,.13);
const stairLantern = octagonalLoft(rear,[
  [25.48,1.81],[26.24,1.91],[29.19,1.75],[29.95,2.25],[30.13,2.25],
]);
const stairCap = ribbedRoof(rear,curvedRoof([
  [[2.12,30.05],[1.88,31.34],[1.09,31.87],[.31,32.17]],
],8),.11,.07);
const stairFinial = ornament(rear,.48,32.02);

// Het toegangsbordes, de twee obelisken en de klassieke ingangsgevel.
const front = [diagonal,-diagonal];
const stairs = [];
for (let i=0;i<6;i++) {
  const foot = 16.97-i*.49;
  const half = 8.44-i*.40;
  const points = [[10.49,-half],[foot-.55,-half],[foot,-half+.57],
    [foot,half-.57],[foot-.55,half],[10.49,half]].map(([d,w])=>
    surfacePoint(central,front,d,w));
  stairs.push(prism(points,i===0?base:z(1.947+(i-1)*.231),z(2.07+i*.23)));
}
const obelisks = [-6.20,6.20].map(t=>octagonalLoft(surfacePoint(central,front,16.05,t),[
  [1.50,.61],[2.20,.61],[2.41,.47],[2.69,.46],[4.68,.22],[4.80,.12],
]));

const portal = loft([
  [2.77,panel(front,12.91,13.98,-2.62,2.62)],
  [11.50,panel(front,12.91,13.98,-2.62,2.62)],
]);
const pediment = hull([
  ...ring3(panel(front,12.96,13.21,-3.18,3.18),z(10.43)),
  ...ring3(panel(front,12.96,14.00,-3.18,3.18),z(11.39)),
  ...ring3(panel(front,13.02,14.11,-3.20,3.20),z(11.67)),
  ...ring3(panel(front,13.08,13.94,-.17,.17),z(13.04)),
]);
const doorPiers = [];
for (const w of [-2.22,2.22]) {
  doorPiers.push(loft([
    [3.19,panel(front,13.44,14.42,w-.57,w+.57)],
    [4.01,panel(front,13.48,14.37,w-.48,w+.48)],
    [10.40,panel(front,13.48,14.31,w-.38,w+.38)],
    [10.77,panel(front,13.48,14.54,w-.61,w+.61)],
    [11.32,panel(front,13.48,14.55,w-.61,w+.61)],
  ]));
}
for (const w of [-4.25,4.25]) {
  doorPiers.push(loft([
    [3.17,panel(front,12.98,13.78,w-.98,w+.98)],
    [5.66,panel(front,12.98,13.78,w-.98,w+.98)],
    [6.38,panel(front,13.01,13.72,w-.56,w+.56)],
    [7.03,panel(front,13.01,13.63,w-.42,w+.42)],
  ]));
}

// Guirlandes op de attiek en boven het portaal worden als ondiep
// doorlopend reliëf in de gevel opgenomen.
function garland(normal,depth,centre,width,low,sag) {
  function section(along) {
    const h=low+sag*(along/width)**2;
    return [[-.31,-.34],[-.08,-.34],[.27,.15],[.23,.28],[-.31,.32]]
      .map(([offset,dz])=>[...surfacePoint(central,normal,depth+offset,centre+along),z(h+dz)]);
  }
  return union(Array.from({length:6},(_,i)=>hull([
    ...section(width*(i/3-1)-.022),...section(width*((i+1)/3-1)+.022),
  ])));
}
const exteriorReliefs = [];
for (let i=0;i<8;i++) {
  if (i===3 || i===7) continue;
  const t=i*Math.PI/4;
  exteriorReliefs.push(garland([Math.cos(t),Math.sin(t)],13.73,0,2.38,19.18,.54));
}
exteriorReliefs.push(
  garland(front,13.27,-1.34,1.30,13.85,.50),
  garland(front,13.27,1.34,1.30,13.85,.50),
  loft([
    [18.64,panel(front,13.44,13.71,-.60,.60)],
    [19.10,panel(front,13.44,14.07,-.98,.98)],
    [19.85,panel(front,13.44,14.07,-1.04,1.04)],
    [20.10,panel(front,13.46,13.92,-.72,.72)],
  ]),
);

const cuts = [
  opening(surfacePoint(central,front,14.0,0),front,2.64,3.22,7.50,8.48,.78),
];
for (const w of [-4.25,4.25]) {
  cuts.push(opening(surfacePoint(central,front,13.78,w),front,1.15,3.22,4.78,5.56,.54));
  cuts.push(opening(surfacePoint(central,front,13.28,w),front,1.35,9.48,11.84,12.66,.47));
}
for (let i=0;i<8;i++) {
  const t=i*Math.PI/4;
  const normal=[Math.cos(t),Math.sin(t)];
  if (i!==7 && i!==3) {
    const point=surfacePoint(central,normal,13.28,0);
    cuts.push(opening(point,normal,7.20,4.16,11.33,14.83,.38));
    cuts.push(opening(point,normal,3.65,6.24,11.19,13.31,.87));
  }
  cuts.push(opening(surfacePoint(central,normal,4.49,0),normal,2.48,35.42,39.12,40.31,.47));
  const stairPoint=surfacePoint(rear,normal,3.55,0);
  if (i>=1 && i<=4) {
    cuts.push(opening(stairPoint,normal,1.50,4.28,6.54,7.55,.44));
  cuts.push(opening(stairPoint,normal,1.42,8.81,11.20,12.12,.39));
    cuts.push(opening(stairPoint,normal,1.13,13.24,14.43,14.76,.31));
  }
  cuts.push(opening(surfacePoint(rear,normal,1.79,0),normal,.90,26.43,28.39,28.99,.39));
}

const church = union([baroqueBody,mainRoof,upperGallery,lantern,lanternRoof,crown,...pilasters,...lanternPiers,
  stairTower,stairRoof,stairLantern,stairCap,stairFinial,portal,pediment,...doorPiers,...stairs,...obelisks,...exteriorReliefs])
  .subtract(union(cuts)).simplify(.00012);
const unsupported = downFaces(church,base);
if (church.status() !== 'NoError' || church.decompose().length !== 1 || church.genus() !== 0 || unsupported.length) {
  throw new Error(JSON.stringify({unsupported,genus:church.genus(),
    parts:church.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}

await writeLandmark({slug,base,nodes:[['building:kerk',church]],catalog:{
  name:'Oostkerk (Middelburg)',origin,xAxis,groundOffsetMetres:0,
  groundSamplePoints:[[-17,-7.8],[-18,-2.5],[-18,1.6],[-17.3,6.9],[-16.4,11.4],
    [-13.9,14.8],[-9.6,15.8],[-5.7,17.1],[.0,16.75],[5.3,16.5],[10.2,14.33],
    [14.5,11.25],[16.4,7.7],[16.7,2.65],[16.7,-2.5],[17.1,-8.7],[17.6,-12.3],
    [13.8,-15.0],[8.8,-17.4],[4.1,-17.6],[-1.0,-17.4],[-6.85,-17],[-12.6,-14.5]],
  replacesBuildings:['NL.IMBAG.Pand.0687100000028837'],
  description:'Hollands-classicistische achthoekige koepelkerk uit 1647–1667 met gebeeldhouwde hoofdentree, lantaarn en kleinere koepel op de traptoren.',
  realWorld:{address:'Oostkerkplein 1, Middelburg',rijksmonument:29376,builtPeriod:'1647–1667',builtYearBAG:1656,
    groundNapM:groundNap,mainDomeCrownNapM:33.55,upperDomeCrownNapM:47.47,finialNapM:53.72,highestAHN5NapM:55.37},
  sources:['https://monumentenregister.cultureelerfgoed.nl/monumenten/29376',
    'https://monumentenbezit.nl/monumenten/oostkerk/',
    'https://commons.wikimedia.org/wiki/Category:Oostkerk_(Middelburg)',
    'https://commons.wikimedia.org/wiki/File:Plan_naar_tekening_in_het_Zeeuws_Genootschap_van_Wetenschap_-_Middelburg_-_20154615_-_RCE.jpg',
    'https://deoostkerk.nl/', 'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0687100000028837',
    'https://www.ahn.nl/ahn-viewer'],
}});
