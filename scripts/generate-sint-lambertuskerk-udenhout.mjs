// Sint-Lambertuskerk Udenhout. De lokale x-as loopt van straatfront naar koor.
import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-lambertuskerk-udenhout';
const origin = [137936, 402478];
const angle = -32.05 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 10.83;
const base = -.55;
const z = nap => nap - groundNap;

const outline = [
  [-26.62,12.65],[-26.51,-6.77],[6.87,-6.87],[7.08,-16.54],
  [10.68,-16.41],[10.70,-18.36],[14.88,-18.32],[14.86,-16.36],
  [18.38,-16.39],[18.23,-11.55],[19.90,-11.52],[19.85,-10.95],
  [22.62,-10.90],[24.71,-12.99],[30.38,-7.20],[29.14,-5.04],
  [23.74,.33],[23.71,5.75],[27.70,9.76],[23.81,13.64],
  [21.71,11.53],[20.41,12.82],[19.87,12.82],[19.85,18.02],
  [18.27,18.01],[18.24,22.94],[6.77,22.88],[6.83,12.83],
];
const footprint = prism(outline,base,z(52));

function roofed(plan, planes) {
  let solid = prism(plan,base,z(52));
  for (const [a,b,c] of planes) {
    const n = Math.hypot(a,b,1);
    solid = solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  }
  return solid;
}
const range = (x0,y0,x1,y1,planes) => roofed(rect(x0,y0,x1,y1),planes);

// De twee grote dakvlakken van het driebeukige schip lopen door tot de zijgevels.
const nave = range(-26.01,-7.00,18.92,12.94,[
  [.008,-1.029,33.491],[-.008,1.024,27.142],[1.144,0,49.94],
]);
const northFrontWing = range(-26.63,6.17,-21.24,12.95,[
  [1.143,-.006,49.885],[-.453,.033,8.545],
]);
const southFrontWing = range(-26.62,-6.93,-21.97,.45,[
  [1.154,.011,50.083],[-.502,-.017,7.545],
]);

// De in 1950–1951 toegevoegde dwarsarmen hebben eigen nokken en hogere topgevels.
const southTransept = range(6.76,-16.65,20.05,-1.58,[
  [.953,.016,13.739],[-.951,-.013,37.548],
]);
const northTransept = range(6.61,7.61,20.05,23.01,[
  [.957,-.005,13.826],[-.951,-.007,37.612],
]);
const southGable = range(6.97,-16.59,18.47,-15.08,[
  [.961,-.009,13.908],[-.958,-.012,38.438],
]);
const northGable = range(6.69,21.76,18.33,23.00,[
  [.961,-.004,14.440],[-.961,.033,37.511],
]);
const transeptPorch = range(10.59,-18.42,14.99,-16.22,[
  [-.035,1.333,39.296],[.628,.027,8.066],[-.811,.043,26.80],
]);

// Het veelhoekige koor rijst boven de lage sacristieën aan de tuinzijde uit.
const choir = roofed([
  [17.90,-2.71],[18.77,-2.27],[19.39,-.56],[19.88,-.25],[21.69,1.51],
  [21.25,2.60],[20.59,4.10],[21.28,4.96],[21.58,5.17],[20.25,6.18],
  [19.89,6.47],[19.62,7.87],[18.40,8.15],[17.71,7.16],
],[
  [.008,-1.029,33.491],[-.008,1.024,27.142],
  [-1.2045,.9147,49.745],[-1.6681,-.0169,61.3105],[-1.039,-.9491,52.5491],
]);
const southVestry = roofed([
  [17.91,-8.70],[22.08,-8.73],[24.72,-10.04],[28.73,-5.02],[23.73,.34],
  [22.16,.60],[21.65,1.75],[18.57,-1.50],
],[
  [.556,.616,6.710],[-.566,-.589,28.755],[-.966,.969,47.554],
]);
const northVestry = roofed([
  [18.07,6.57],[20.13,5.88],[22.25,5.41],[23.79,5.77],
  [27.73,9.76],[23.80,13.70],[21.68,11.53],[20.34,12.98],[17.78,10.81],
],[
  [.615,-.628,9.436],[-.619,.581,26.175],[-.897,-.914,48.765],
]);
// Laat de gang onder de kilgoot overlappen om een smalle open naad te sluiten.
const choirWalk = range(19.01,-.85,23.80,5.98,[[-.667,.003,30.727]]);
const southFlatAnnex = roofed([
  [17.97,-10.96],[19.30,-11.12],[19.92,-11.58],[22.59,-11.06],[24.75,-13.02],
  [30.44,-7.19],[29.15,-4.99],[25.20,-7.87],[22.19,-6.20],[19.46,-5.04],
],[[0,0,14.22]]);
const foundation = prism(outline,base,z(13.45));
const church = union([foundation,nave,northFrontWing,southFrontWing,
  southTransept,northTransept,southGable,northGable,transeptPorch,choir,
  southVestry,northVestry,choirWalk,southFlatAnnex]).intersect(footprint);

const archFront = range(-26.67,-.56,-24.99,6.48,[
  [0,.406,35.27],[0,-.389,37.65],
]);
const lowerWall = rect(-26.59,-.60,-20.47,6.51);
const lowerTower = prism(lowerWall,base,z(35.43));

// Geledingen van baksteen, de vierkante bovenbouw en de opengewerkte koepellantaarn.
// In de afdruk staan de galmgaten en lantaarnramen als blinde nissen.
const [tx,ty] = [-23.80,2.88];
const towerRect = (dx,dy) => rect(tx-dx,ty-dy,tx+dx,ty+dy);
function cornice(core,wide,bottom,bevel,top) {
  return hull([...ring3(core,z(bottom)),...ring3(wide,z(bevel)),...ring3(wide,z(top))]);
}
const bellStage = [
  prism(towerRect(2.22,2.32),z(35.20),z(41.55)),
  cornice(towerRect(2.17,2.26),towerRect(2.66,2.67),40.94,41.55,41.83),
  prism(towerRect(1.43,1.51),z(41.70),z(45.75)),
  cornice(towerRect(1.34,1.43),towerRect(1.86,1.87),45.14,45.80,46.01),
  hull([...ring3(towerRect(1.82,1.83),z(45.99)),...ring3(towerRect(1.17,1.18),z(46.43))]),
];
const oct = radius => circle([tx,ty],radius,8,Math.PI/8);
const lantern = [
  prism(oct(1.25),z(46.29),z(48.55)),
  cornice(oct(1.18),oct(1.40),48.19,48.55,48.72),
  hull([...ring3(oct(1.36),z(48.69)),...ring3(oct(1.19),z(49.07)),
    ...ring3(oct(.81),z(49.53)),...ring3(oct(.34),z(49.94)),[tx,ty,z(50.02)]]),
];

function facePrism([x,y],[nx,ny],width,reach,knee,top) {
  const shape = [[-.31,base],[reach,base],[reach,z(knee)],[-.28,z(top)]];
  return hull(shape.flatMap(([offset,h])=>[-width/2,width/2].map(s=>[
    x+nx*offset-ny*s,y+ny*offset+nx*s,h,
  ])));
}
const piers = [
  ...[-6.15,12.11].map(y=>facePrism([-26.57,y],[-1,0],.92,.25,19.84,20.55)),
  ...[-.27,6.19].map(y=>facePrism([-26.59,y],[-1,0],.98,.24,33.91,34.49)),
  ...[7.06,17.92].map(x=>facePrism([x,22.86],[0,1],.97,.23,20.09,21.28)),
  ...[7.42,18.06].map(x=>facePrism([x,-16.42],[0,-1],.97,.25,20.04,21.22)),
];
for (const x of [-23.52,-18.56,-13.64,-8.72,-3.81,1.10,6.04]) {
  const wallY = 12.65+(x+26.62)*.18/33.45;
  piers.push(facePrism([x,wallY],[0,1],.90,.14,18.76,20.07));
}

function niche([x,y],[nx,ny],width,sill,spring,apex,depth=.34) {
  const w = width/2;
  const profile = [[-w,sill],[w,sill],[w,spring],[.88*w,spring+.47*(apex-spring)],
    [.52*w,spring+.84*(apex-spring)],[0,apex],[-.52*w,spring+.84*(apex-spring)],
    [-.88*w,spring+.47*(apex-spring)],[-w,spring]];
  const ring = (d,drop) => profile.map(([s,h],i)=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h-(i>=2?drop:0)),
  ]);
  return hull([...ring(.32,0),...ring(-depth,1.66*(depth+.32))]);
}

function oculus([x,y],[nx,ny],nap,r,depth) {
  const ring = (d,radius,drop) => circle([0,nap-drop],radius,16).map(([s,h])=>[
    x+nx*d-ny*s,y+ny*d+nx*s,z(h),
  ]);
  return hull([...ring(.25,r,0),...ring(-depth,r*.89,1.65*(depth+.25))]);
}

const relief = [
  niche([-26.63,2.86],[-1,0],2.08,10.93,14.02,15.48,.46),
  oculus([-26.62,2.86],[-1,0],17.54,.99,.38),
  niche([-26.63,2.87],[-1,0],2.13,21.04,28.36,30.20,.46),
  oculus([-26.67,2.88],[-1,0],35.24,.57,.26),
  niche([-26.56,-3.44],[-1,0],1.66,13.10,17.30,18.78,.44),
  niche([-26.61,9.29],[-1,0],1.65,13.11,17.29,18.78,.44),
  niche([12.79,-18.35],[0,-1],2.24,10.96,12.69,13.48,.33),
  oculus([12.89,-16.45],[0,-1],19.37,1.59,.48),
  oculus([12.53,22.93],[0,1],19.35,1.59,.48),
  niche([12.89,-16.45],[0,-1],2.10,22.28,23.32,24.01,.31),
  niche([12.53,22.93],[0,1],2.10,22.28,23.32,24.01,.31),
];
for (const x of [-21.02,-16.09,-11.17,-6.25,-1.35,3.59]) {
  const yy = 12.65+(x+26.62)*.18/33.45;
  relief.push(niche([x,yy],[0,1],2.36,13.18,17.79,19.41,.44));
  relief.push(niche([x,-6.77-(x+26.51)*.10/33.38],[0,-1],2.36,13.19,17.74,19.39,.44));
}
for (const [x,y,nx,ny] of [
  [tx-2.22,ty,-1,0],[tx+2.22,ty,1,0],[tx,ty-2.32,0,-1],[tx,ty+2.32,0,1],
]) {
  for (const s of [-.79,.79]) {
    relief.push(niche([x-ny*s,y+nx*s],[nx,ny],1.03,36.59,39.42,40.46,.40));
  }
}
for (const [nx,ny] of [[-1,0],[1,0],[0,-1],[0,1]]) {
  relief.push(niche([tx+1.43*nx,ty+1.51*ny],[nx,ny],1.24,42.33,44.22,44.99,.40));
}
for (let i=0;i<8;i++) {
  const rad=i*Math.PI/4;
  const [nx,ny]=[Math.cos(rad),Math.sin(rad)];
  const r=1.25*Math.cos(Math.PI/8);
  relief.push(niche([tx+r*nx,ty+r*ny],[nx,ny],.60,46.70,47.76,48.18,.26));
}
relief.push(
  niche([25.72,7.78],[.71,-.70],1.08,12.13,13.78,14.42,.31),
  niche([23.72,3.48],[1,0],1.28,11.84,13.39,14.18,.36),
  niche([28.58,-4.47],[.70,.71],1.08,11.77,13.25,13.81,.32),
);

const model = union([church,archFront,lowerTower,...bellStage,...lantern,...piers])
  .subtract(union(relief));
const parts = model.decompose();
if (model.status() !== 'NoError' || model.genus() !== 0 || parts.length !== 1) {
  throw new Error('Gesloten kerkvolume verwacht: '+JSON.stringify(
    [model.status(),model.genus(),parts.map(part=>[part.volume(),part.boundingBox()])]));
}
const overhangs = downFaces(model,base);
if (overhangs.length) throw new Error('Steile ondervlakken: '+JSON.stringify(overhangs));

await writeLandmark({
  slug, base, nodes: [['building:kerk',model]],
  catalog: {
    name: 'Sint-Lambertuskerk (Udenhout)',
    origin,xAxis,groundOffsetMetres:-.035,
    groundSamplePoints: [[-30,2.9],[-30,-7],[-24,-10],[-18,-9],[-10,-9],[0,-9],[6,-10],
      [12,-20],[19,-17],[26,-16],[28,4],[25,15],[22,22],[12,25],[0,16],[-10,16],[-20,15]],
    replacesBuildings: ['NL.IMBAG.Pand.0855100000463592'],
    description: 'Neoclassicistische waterstaatskerk met gelaagde fronttoren, brede dwarsarmen en een veelhoekige koorsluiting.',
    realWorld: {groundNapM:groundNap,naveRidgeNapM:30.32,towerDomeNapM:50.02,bagFootprintM2:1313.35},
    sources: [
      'https://kennis.cultureelerfgoed.nl/index.php/Complexen/521140',
      'https://www.openmonumentendag.nl/monument/lambertuskerk-3/',
      'https://johannesxxiiiparochie.nl/vieringenrooster-73/',
      'https://service.pdok.nl/lv/bag/wfs/v2_0',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0855100000463592',
      'https://service.pdok.nl/rws/ahn/wcs/v1_0',
      'https://service.pdok.nl/hwh/luchtfotorgb/wmts/v1_0',
      'https://commons.wikimedia.org/wiki/Category:Exterior_of_Sint-Lambertuskerk_(Udenhout)',
    ],
  },
});
