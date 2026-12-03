import { box, circle, downFaces, hull, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

// De grondcontour volgt BAG. LoD2.2 en AHN leveren de dakvlakken in NAP.
// De details van de toren, de vieringruiter en de raamopeningen volgen de bronfoto’s.
const slug = 'sint-jan-de-doperkerk-noord-scharwoude';
const origin = [116043, 523583];
const rotation = -.0973 * Math.PI / 180;
const xAxis = [Math.cos(rotation), Math.sin(rotation)];
const groundNap = -.134;
const base = -.72;
const z = nap => nap - groundNap;
const outline = [
  [-25.89,2.09], [-25.55,2.09], [-25.64,-3.43], [-25.97,-3.45], [-25.9,-4.47], [-25.32,-4.54],
  [-25.26,-5.12], [-24.37,-5.21], [-23.72,-6.01], [-23.66,-10.63], [-24.3,-10.64], [-24.3,-11.27],
  [-23.66,-11.27], [-23.73,-11.98], [-23.52,-12], [-23.41,-13.33], [-23.93,-13.54], [-23.77,-13.94],
  [-23.25,-13.74], [-21.91,-15.06], [-22.12,-15.57], [-21.71,-15.83], [-21.51,-15.23], [-19.63,-15.2],
  [-19.44,-15.81], [-18.94,-15.61], [-19.23,-15.05], [-17.87,-13.78], [-17.35,-13.99], [-17.14,-13.47],
  [-17.66,-13.25], [-17.76,-12.1], [-17.47,-12.1], [-17.47,-11.35], [-13.24,-11.31], [-13.25,-12.06],
  [-12.48,-12.07], [-12.52,-11.3], [-8.39,-11.34], [-8.34,-15.52], [-9.1,-15.52], [-9.1,-16.01],
  [-10.27,-16.02], [-10.23,-25.14], [-11.81,-25.14], [-11.76,-39.65], [-2.11,-39.63], [-2.07,-25.26],
  [-2.42,-25.18], [-2.32,-20.13], [-0.63,-18.44], [0.06,-19.17], [-0.34,-19.57], [0.25,-20.3],
  [1.16,-19.41], [4.32,-19.44], [4.87,-20.21], [5.26,-19.87], [9.03,-23.52], [12.23,-20.39],
  [11.09,-19.35], [11.85,-18.86], [12.84,-18.72], [13.86,-18.2], [13.91,-19.35], [20.27,-19.28],
  [20.41,-11.31], [19.71,-11.23], [19.58,-6.42], [19.97,-5.97], [19.47,-5.61], [21.11,-2.78],
  [22.03,-3.1], [21.9,-2.4], [21.16,-2.11], [21.21,1.11], [22.02,1.15], [22.04,1.79],
  [21.14,1.65], [19.56,4.28], [19.96,4.6], [19.69,5.13], [18.65,4.74], [17.42,5.38],
  [17.59,5.77], [16.97,6.07], [16.97,7.87], [17.82,7.94], [17.65,8.48], [16.93,8.44],
  [15.68,9.73], [15.91,10.3], [15.43,10.47], [15.08,9.68], [13.09,9.75], [13.56,10.58],
  [14.39,10.21], [14.63,10.79], [14,11.12], [13.91,12.58], [15.01,12.96], [14.62,13.42],
  [13.88,13.1], [12.43,14.26], [12.46,15.1], [12.06,15.19], [12.11,14.39], [11.52,14.56],
  [11.48,15.67], [8.75,15.79], [8.78,14.97], [7.78,14.61], [5.17,17.34], [5.26,18.2],
  [4.66,18.54], [4.07,17.89], [0.67,17.82], [0.1,18.85], [-0.58,18.31], [-0.13,17.31],
  [-2.95,15.07], [-3.79,15.15], [-3.66,16.06], [-6.41,16.2], [-6.7,15.27], [-7.76,15.25],
  [-7.74,15.91], [-8.41,15.96], [-8.51,15.21], [-8.99,15.26], [-9.09,14.7], [-8.22,14.55],
  [-8.34,10.03], [-12.51,10.2], [-12.41,10.81], [-13.04,10.84], [-13.13,10.08], [-17.54,10.09],
  [-17.5,10.91], [-18.06,10.96], [-17.88,11.61], [-17.35,12], [-17.49,12.52], [-18.34,12.35],
  [-19.23,13.43], [-18.95,14.16], [-19.34,14.32], [-19.54,13.8], [-21.43,13.79], [-21.65,14.3],
  [-22.04,14.14], [-21.82,13.63], [-23.16,12.3], [-23.69,12.51], [-23.84,12.11], [-23.32,11.9],
  [-23.6,9.85], [-24.24,9.84], [-24.23,9.2], [-23.72,9.21], [-23.55,4.64], [-24.28,3.69],
  [-25.26,3.69], [-25.25,3.05], [-25.89,3.05],
];
const footprint = prism(outline, base, z(26));

function covered([x0, y0, x1, y1], planes) {
  return planes.reduce((mesh, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }, footprint.intersect(box(x0,y0,base-.12,x1,y1,z(26))));
}

const roofs = [
  // Middenbeuk en vijfzijdige koorsluiting.
  covered([-17.90,-6.84,22.15,6.21], [[-.004,1.3511,24.4767],[.003,-1.360,22.968],
    [-1.1293,.702,39.6045],[-1.1239,-.7373,38.8614]]),
  // Transeptarmen met driezijdige sluitingen.
  covered([-3.77,-20.4,9.15,18.95], [[1.349,0,20.65],[-1.357,0,26.83],
    [.9536,-.9055,32.3599],[-.12,-1.3035,39.8869],[-.9238,-.9294,37.1952],
    [.9575,.9202,33.8008],[.0962,1.3076,40.9206],[-.9193,.9441,38.3446]]),
  // De lessenaarsdaken en driezijdige zijkapellen aan de westgevel.
  covered([-20.66,4.35,-4.58,10.96], [[.0013,-.5517,14.2979]]),
  covered([-20.70,-12.11,-3.55,-4.85], [[-.0003,.5544,15.0042]]),
  covered([-24.38,3.54,-17.30,14.38], [[1.2885,-.0762,39.6171],[-1.3109,-.023,-14.1708],[.0428,-1.2958,27.4601]]),
  covered([-24.38,-15.86,-17.10,-4.79], [[1.2579,.0488,38.8038],[-1.2953,.0167,-14.0641],
    [-.3183,1.3368,22.315],[.9314,.9322,43.0793]]),
  covered([-10.35,-16.73,-3.04,-6.10], [[.4859,.0632,13.6916],[.0078,.5837,18.2554]]),
  covered([-9.16,5.91,-3.05,16.28], [[.5091,-.0468,13.5685],[.0361,-.5448,17.1641]]),
  // De lagere oostkapellen tegen het transept en de korte aanbouw om de koorsluiting.
  covered([7.81,4.71,17.87,10.55], [[-.0075,1.3154,3.5622],[-.0367,-1.3391,22.6113],
    [-1.0437,-.7638,32.8852],[-1.2876,.7163,26.3191]]),
  covered([7.64,8.17,15.09,15.89], [[-.0264,-1.3165,28.8223],[-.0027,1.2955,-2.835],
    [-1.0028,.7574,14.5865],[-.9244,-.9429,34.2787],[.56,0,7.00]]),
  covered([7.80,-12.43,17.43,-5.80], [[-.0431,1.3469,24.2312],[.0074,-1.2209,2.6794],
    [-.7621,.9932,31.3112],[-1.257,-.3344,27.6781]]),
  covered([7.54,-16.62,15.41,-10.98], [[-.0441,1.3613,31.1635],[-.1011,-1.2934,-3.3107],
    [-1.3087,.1307,28.9256],[.68,0,6.17]]),
  covered([16.18,-7.22,22.17,5.25], [[-.5409,-.1474,17.4675]]),
  // Sacristie, gang en de lage zuidvleugel van hetzelfde BAG-pand.
  covered([12.53,-19.45,20.50,-10.89], [[1.2985,-.0288,-13.7458],[-1.2651,-.0216,29.7303],
    [.0159,-1.4479,-11.9587]]),
  covered([15.76,-12.67,20.49,-6.34], [[-.0209,.0035,4.4586]]),
  covered([6.08,-23.59,12.37,-15.46], [[-.5469,-.5449,-1.6915],[.577,.5957,11.2887],
    [-.5832,.5902,21.6042],[.59,-.60,-13.38]]),
  covered([-10.34,-25.72,.23,-15.68], [[-.0052,.0075,3.0761]]),
  covered([-11.85,-39.78,-1.98,-24.12], [[-.6376,-.0121,4.6759],[.6706,.0019,14.158]]),
];

const tower = [-21.26,-.77];
const spireCentre = [-21.47,-.79];
const tr = (dx,dy) => [tower[0]+dx,tower[1]+dy];
const towerBox = (sx,sy,nap0,nap1) =>
  box(tower[0]-sx,tower[1]-sy,z(nap0),tower[0]+sx,tower[1]+sy,z(nap1));

function square(centre, hx, hy) {
  const [x,y] = centre;
  return [[x-hx,y-hy],[x+hx,y-hy],[x+hx,y+hy],[x-hx,y+hy]];
}
const loft = sections => hull(sections.flatMap(([poly,nap])=>ring3(poly,z(nap))));
const squareStage = (centre,sections) => loft(sections.map(([rx,ry,nap])=>[square(centre,rx,ry),nap]));
const octagon = (centre, radius) => circle(centre,radius,8,Math.PI/8);
const tieredSpire = (centre, sections) => union(sections.slice(1).map(([radius,nap],index) =>
  loft([[octagon(centre,sections[index][0]),sections[index][1]],
    [radius ? octagon(centre,radius) : [centre],nap]])));

const towerSolids = [
  towerBox(4.35,4.22,groundNap+base,14.90),
  towerBox(4.25,4.15,14.80,23.20),
  towerBox(4.20,4.04,23.05,32.29),
  squareStage(tower,[[4.21,4.06,22.22],[4.43,4.27,22.53],[4.43,4.27,22.83],[4.23,4.07,23.08]]),
  squareStage(tower,[[4.20,4.04,26.64],[4.37,4.21,26.88],[4.37,4.21,27.16],[4.20,4.04,27.35]]),
  squareStage(tower,[[4.20,4.04,31.76],[4.47,4.31,32.16],[4.45,4.29,33.24],[4.27,4.15,33.44]]),
  tieredSpire(spireCentre,[[3.22,32.96],[2.55,35.82],[2.05,39.82],[1.44,44.31],[.82,49.70],[0,55.38]]),
];

function face([x,y], nx, ny) {
  return (u,d) => [x+nx*d-ny*u,y+ny*d+nx*u];
}

function opening(project,width,sill,shoulder,head,depth=.46,outside=.56) {
  const w=width/2;
  const shape=[[-w,sill],[w,sill],[w,shoulder],[.55*w,head-.33*(head-shoulder)],
    [0,head],[-.55*w,head-.33*(head-shoulder)],[-w,shoulder]];
  return hull([-depth,outside].flatMap(d=>shape.map(([u,nap],i)=>
    [...project(u,d),z(nap+(i>1?1.19*d:0))])));
}

function wallLoft(project,sections) {
  return loft(sections.map(([width,back,out,nap])=>[
    [project(-width/2,back),project(width/2,back),project(width/2,out),project(-width/2,out)],nap,
  ]));
}

const cuts = [];
for (const [nx,ny,half] of [[-1,0,4.20],[1,0,4.20],[0,-1,4.04],[0,1,4.04]]) {
  const makeFace = (along,extra=0) => face(tr(nx*(half+extra)-ny*along,ny*(half+extra)+nx*along),nx,ny);
  for (const offset of [-2.16,0,2.16]) {
    cuts.push(opening(makeFace(offset),1.48,27.35,29.52,offset===0?31.33:30.80,.53));
  }
  cuts.push(opening(makeFace(0),.97,22.91,25.25,26.20,.40));
  // Wijzergevel en de gesloten bakstenen borstwering onder de achtzijdige spits.
  towerSolids.push(wallLoft(makeFace(0),[
    [2.78,-.60,.14,32.13],[2.78,-.60,.49,32.78],[2.70,-.60,.50,34.02],
    [.88,-.43,.34,35.25],
  ]));
  const clock = makeFace(0,.54);
  towerSolids.push(hull([-.58,-.06,.02].flatMap((depth,j)=>
    Array.from({length:12},(_,k)=>{
      const theta=k*Math.PI/6, r=j===2?.63:.74;
      return [...clock(r*Math.cos(theta),depth),z(33.54+r*Math.sin(theta))];
    }))));
  // De kleine dakkapellen steken net uit het dakvlak van de bovenste spits.
  towerSolids.push(wallLoft(face([spireCentre[0]+1.07*nx,spireCentre[1]+1.07*ny],nx,ny),[
    [1.01,-.72,-.03,45.92],[1.01,-.72,.23,47.00],[.18,-.68,.03,47.66],
  ]));
}
const door = face(tr(-4.38,0),-1,0);
towerSolids.push(wallLoft(door,[[3.91,-.44,.63,groundNap+base],[3.91,-.44,.62,5.10],[.29,-.48,.61,8.30]]));
cuts.push(opening(face(tr(-5.01,0),-1,0),2.72,.36,4.61,6.91,.54));
for (const offset of [-2.00,0,2.00]) {
  const f=face(tr(-4.38,offset),-1,0);
  cuts.push(opening(f,offset===0?1.56:1.04,8.14,offset===0?16.70:14.40,offset===0?18.52:16.05,.64));
}
for (const sx of [-1,1]) for (const sy of [-1,1]) {
  const centre=tr(sx*3.79,sy*3.83);
  towerSolids.push(squareStage(centre,[
    [.86,.90,groundNap+base],[.86,.90,6.85],[.69,.73,10.1],[.63,.66,16.30],
    [.56,.60,22.15],[.39,.42,26.72],
  ]));
}

const turretPos = [-17.62,-4.67];
towerSolids.push(prism(octagon(turretPos,1.38),base,z(20.64)));
towerSolids.push(tieredSpire(turretPos,[[1.27,19.5],[1.46,20.36],[1.27,21.02],[0,25.28]]));
const sacristyTurret=[12.10,-17.02];
const minorTowers=[
  prism(octagon(sacristyTurret,1.47),base,z(10.73)),
  tieredSpire(sacristyTurret,[[1.36,9.82],[1.55,10.52],[1.13,11.25],[0,15.07]]),
];
const crossing=[2.19,-.62];
const roofRider=[
  prism(octagon(crossing,1.27),z(21.10),z(29.05)),
  tieredSpire(crossing,[[1.22,28.47],[1.60,29.00],[1.24,29.67],[.42,32.48],[0,35.25]]),
];
for (const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]) {
  cuts.push(opening(face([crossing[0]+1.17*nx,crossing[1]+1.17*ny],nx,ny),.78,25.54,27.56,28.11,.36));
}

function edgeOpening(start,end,width,sill,shoulder,head,depth=.49) {
  const [x,y]=[(start[0]+end[0])*.5,(start[1]+end[1])*.5];
  const dx=end[0]-start[0],dy=end[1]-start[1];
  const length=Math.hypot(dx,dy);
  return opening(face([x,y],dy/length,-dx/length),width,sill,shoulder,head,depth);
}

// Vensterassen van de zijbeuken en de hoger gelegen lichtbeuk.
for (const [direction,sideWall,clerestory] of [[-1,-11.32,-6.43],[1,10.12,6.14]]) {
  for (const x of [-15.24,-10.46,-5.04]) {
    if (x < -6) cuts.push(opening(face([x,sideWall],0,direction),1.64,1.92,5.75,7.38,.56));
    for (const shift of [-1.04,0,1.04]) {
      cuts.push(opening(face([x+shift,clerestory],0,direction),.76,11.45,shift===0?14.23:13.12,
        shift===0?15.04:14.02,.52));
    }
  }
  const cheek=direction > 0 ? 13.79 : -15.21;
  cuts.push(opening(face([-20.53,cheek],0,direction),1.74,2.64,5.62,7.47,.53));
  cuts.push(opening(face([-23.39,direction>0?8.23:-8.1],-1,0),1.43,.15,3.30,4.54,.50));
}
for (const edges of [
  [[-.13,17.31],[-2.95,15.07]], [[4.07,17.89],[.67,17.82]], [[7.78,14.61],[5.17,17.34]],
  [[1.16,-19.41],[4.32,-19.44]], [[5.26,-19.87],[7.94,-17.13]],
  [[19.47,-5.61],[21.11,-2.78]], [[21.16,-2.11],[21.21,1.11]], [[21.14,1.65],[19.56,4.28]],
  [[17.93,-6.42],[19.47,-5.61]], [[19.56,4.28],[17.42,5.38]],
]) cuts.push(edgeOpening(...edges,1.72,7.68,13.44,15.38));

// De kleine dakkapellen op de leien daken, met geknikte gesloten kap.
const roofDormers=[];
function slopeDormer(x,y,nx,ny,floor) {
  return wallLoft(face([x,y],nx,ny),[
    [1.0,-.90,-.28,floor-1.55],[1.0,-.90,.34,floor+.26],[.18,-.81,.22,floor+1.05],
  ]);
}
for (const x of [-15.6,-10.9,-6.2,8.87,13.67]) {
  roofDormers.push(slopeDormer(x,-3.71,0,-1,19.86),slopeDormer(x,2.48,0,1,19.86));
}
for (const y of [-12.03,-7.77,7.02,12.08]) {
  roofDormers.push(slopeDormer(-.47,y,-1,0,20.34),slopeDormer(5.18,y,1,0,19.96));
}

const silhouette = union([
  prism(outline,base,z(2.16)),...roofs,...towerSolids,...minorTowers,...roofRider,...roofDormers,
]);
const landmark = silhouette.subtract(union(cuts));
if (landmark.status() !== 'NoError' || landmark.decompose().length !== 1 || landmark.genus() !== 0) {
  throw Error(JSON.stringify({g:landmark.genus(),p:landmark.decompose().map(part=>[part.volume(),part.boundingBox()])}));
}
const steep=downFaces(landmark,base);
if (steep.length) throw Error(JSON.stringify(steep));

await writeLandmark({
  slug, base, nodes: [['building:kerk',landmark]],
  catalog: {
    name: 'Sint-Jan-de-Doperkerk (Noord-Scharwoude)', origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-27,-2],[-27,3],[-25,12],[-22,16],[-16,12],[-12,12],[-9,17],[-5,18],[-1,20],[3,20],
      [8,17],[12,17],[17,12],[20,8],[23,4],[23,0],[23,-5],[22,-10],[22,-17],
      [19,-21],[14,-22],[9,-25],[2,-22],[-13,-19],[-14,-15],[-17,-15],[-22,-17],[-25,-14]],
    replacesBuildings: ['NL.IMBAG.Pand.0416100000214133'],
    description: 'Neogotische kruisbasiliek met westtoren, achtzijdige naald, vieringruiter en driezijdige dwarsarmen.',
    realWorld: {
      nationalMonument: 508247, construction: '1905–1906', bagFootprintM2: 1555.85,
      groundNapM:groundNap, churchRoofRidgeNapM:23.72, towerHeightReportedM:56,
      towerRoofTipNapM:55.38, ahnHighestTowerReturnNapM:55.275, roofTurretTopNapM:35.25,
    },
    sources: [
      'https://kennis.cultureelerfgoed.nl/index.php/Monumenten/508247',
      'https://sintjandedoper.nl/kerkgebouw',
      'https://commons.wikimedia.org/wiki/Category:Johannes_de_Doperkerk_(Noord-Scharwoude)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0416100000214133',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
    ],
  },
});
