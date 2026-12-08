import { downFaces, hull, Manifold, prism, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'sint-willibrorduskerk-wassenaar';
const origin = [86810,461746];
const angle = -44.2*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.12;
const base = -.72;
const h = nap => nap-groundNap;
const bag = 'NL.IMBAG.Pand.0629100000007076';

function rectangle(x0,x1,y0,y1) {
  return [[x0,y0],[x1,y0],[x1,y1],[x0,y1]];
}

function roofed(outline, planes, floor=base) {
  return planes.reduce((mesh,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return mesh.trimByPlane([a/n,b/n,-1/n],-h(c)/n);
  },prism(outline,floor,h(54)));
}

function facade(start,end) {
  const dx=end[0]-start[0];
  const dy=end[1]-start[1];
  const length=Math.hypot(dx,dy);
  return (u,d) => [start[0]+(u*dx+d*dy)/length,start[1]+(u*dy-d*dx)/length];
}

function opening(face, centre, profile, depth) {
  const [x,y]=face(centre,0);
  const [u,v]=face(centre+1,0);
  const tx=u-x;
  const ty=v-y;
  // De boognis loopt aan de achterkant naar beneden zodat hij steunvrij blijft.
  return prism(profile.map(([dx,z])=>[dx,h(z)]),-depth,.69).transform([
    tx,ty,0,0, 0,0,1,0, ty,-tx,1.22,0, x,y,0,1,
  ]);
}

function pointed(face,centre,width,sill,shoulder,head,depth) {
  const r=width/2;
  const dz=head-shoulder;
  return opening(face,centre,[[-r,sill],[r,sill],[r,shoulder],[.73*r,shoulder+.48*dz],
    [0,head],[-.73*r,shoulder+.48*dz],[-r,shoulder]],depth);
}

// De langs- en dwarskappen zijn echte dakvlakken. Over de drie veelhoekige
// sluitingen begrenzen afzonderlijke schilden de kap.
const longPlanes = [[-.004,1.313,29.310],[.004,-1.315,21.586]];
const nave = roofed(rectangle(-25.02,7.94,-8.70,2.65),longPlanes);
const choirOutline = [[6.94,-8.22],[19.92,-8.18],[22.48,-6.74],[24.01,-4.11],
  [24.02,-1.12],[22.49,1.47],[19.91,2.95],[6.94,2.83]];
const choir=roofed(choirOutline,[...longPlanes,[-1.038,.751,46.323],
  [-1.197,-.512,45.835],[-1.319,0,49.34],[-.628,-1.077,33.643]]);

const northEnd=[[-.03,-4.55],[12.15,-4.55],[12.07,8.77],[10.77,10.65],[8.95,12.28],
  [6.82,13.21],[4.32,12.82],[2.21,11.11],[.96,9.43],[.37,7.77]];
const southEnd=[[.22,-1.90],[.54,-13.21],[1.96,-16.26],[4.96,-18.65],[7.95,-18.67],
  [11.36,-16.35],[12.89,-15.08],[12.32,-8.38],[12.42,-1.90]];
const crossPlanes=[[1.306,.011,17.332],[-1.315,-.014,34.058]];
const northArm=roofed(northEnd,[...crossPlanes,[.96,-1.023,26.928],
  [-.312,-1.326,37.298],[-1.117,-.795,38.631]]);
const southArm=roofed(southEnd,[...crossPlanes,[.885,1.067,33.75],[-.657,1.161,44.933],
  [-.039,1.256,41.855]]);
const northAisle=roofed([[-26.43,2.39],[1.39,2.53],[1.82,7.77],[-26.72,7.73]],
  [[.003,-.557,14.009]]);
const southAisle=roofed([[-28.17,-6.37],[1.18,-6.52],[.95,-13.21],
  [-22.86,-13.58],[-28.17,-13.01]],[[-.003,.564,17.342]]);
const canopy=roofed([[-24.32,7.46],[1.89,7.55],[1.82,11.53],[-3.13,10.99],
  [-3.14,12.71],[-16.55,12.65],[-16.55,13.16],[-19.35,13.15],
  [-19.36,12.64],[-22.27,12.58],[-24.40,9.53]],[[.004,-.149,5.75]]);
const choirSouthAisle=roofed([[12.07,-8.12],[16.93,-7.95],[17.04,-14.53],[11.68,-14.19]],
  [[-.003,.564,17.343]]);
const choirNorthAisle=roofed([[12.05,2.62],[17.02,2.68],[17.06,8.32],[12.02,8.14]],
  [[.003,-.557,14.007]]);

const frontSouth=roofed([[-28.24,-7.69],[-23.36,-8.16],[-22.86,-13.58],
  [-23.95,-15.41],[-26.76,-15.53],[-28.17,-13.01]],[[1.593,1.03,68.105],
  [-1.609,.945,-14.43],[.05,-1.25,-2.61]]);
const frontNorth=roofed([[-27.25,2.35],[-23.10,2.36],[-23.43,8.02],[-24.40,9.53],
  [-26.45,9.52],[-27.25,9.81],[-28.11,7.16]],[[1.709,-.054,57.918],
  [-1.727,-.165,-28.734],[-1.287,-1.241,-9.79],[1.215,-1.438,55.329]]);
const sacristy=roofed([[8.73,-17.17],[12.06,-14.17],[17.04,-13.75],
  [17.06,-19.55],[13.17,-19.57],[12.63,-20.56],[10.73,-20.54],[10.62,-19.43],
  [8.14,-19.46]],[[1.371,-.009,-9.817],[-1.316,-.026,29.381],[.016,.26,11.24]]);
const southStair=roofed([[10.65,-18.94],[13.05,-18.95],[13.37,-19.61],
  [12.60,-21.06],[11.58,-21.08],[10.63,-20.32]],[[1.37,1.22,24.17],[-1.48,1.14,53.79]]);
const northAnnex=roofed([[3.96,14.07],[4.28,12.05],[8.88,11.73],[9.22,14.28]],
  [[.04,-.911,17.355]]);
const northLink=roofed([[8.84,11.88],[10.77,10.65],[11.94,8.13],[17.36,8.20],
  [16.8,11.78],[13.62,11.93],[13.43,14.15],[9.12,14.27]],[[0,0,3.98]]);
const utility=roofed(rectangle(12.04,17.34,8.18,11.87),[[.878,.046,-5.224],[-1.059,.019,23.325]]);
const eastLink=roofed([[16.82,2.83],[19.91,2.92],[20.0,8.77],[23.44,8.72],
  [23.49,11.88],[20.99,11.65],[20.05,10.53],[16.75,10.95]],[[.009,.02,3.587]]);
const passage=roofed([[20.73,10.91],[23.49,10.88],[22.98,19.42],[21.31,19.43],
  [21.4,12.15]],[[.032,-.847,22.462],[-.039,.839,-1.583]]);

const Mesh = nave.getMesh().constructor;
function facetedTower(profile,centre,apex) {
  const n=profile[0].length;
  const points=[...profile.flat(),centre,apex];
  const bottom=points.length-2;
  const tris=[];
  for (let row=0; row<profile.length-1; row++) {
    for (let i=0; i<n; i++) {
      const a=n*row+i;
      const b=n*row+(i+1)%n;
      tris.push(a,b,b+n,a,b+n,a+n);
    }
  }
  for(let i=0; i<n; i++) {
    const j=(i+1)%n;
    tris.push(bottom,j,i,bottom-n+i,bottom-n+j,bottom+1);
  }
  return new Manifold(new Mesh({
    numProp:3,vertProperties:new Float32Array(points.flat()),triVerts:new Uint32Array(tris),
  }));
}
function octagon(x,y,r) {
  return Array.from({length:8},(_,i) => {
    const a=(i-.5)*Math.PI/4;
    return [x+r*Math.cos(a),y+r*Math.sin(a)];
  });
}
function shaftShape(x0,x1,y0,y1,bevel) {
  return [[x1,y0+bevel],[x1,y1-bevel],[x1-bevel,y1],[x0+bevel,y1],
    [x0,y1-bevel],[x0,y0+bevel],[x0+bevel,y0],[x1-bevel,y0]];
}
const lower=shaftShape(-32.25,-24.78,-6.64,.76,.19);
const middle=shaftShape(-32.01,-24.81,-6.51,.60,.24);
const cornice=shaftShape(-32.12,-24.72,-6.68,.78,.28);
const towerCentre=[-28.50,-3.04];
const towerRings=[ring3(lower,base),ring3(lower,h(19.2)),
  ring3(middle,h(19.95)),ring3(middle,h(34.85)),ring3(cornice,h(35.23)),
  ring3(cornice,h(35.46)),
  ...[[3.41,37.30],[3.16,42.80],[2.55,45.55],[1.59,51.25],[.76,57.85]]
    .map(([r,z])=>ring3(octagon(...towerCentre,r),h(z)))];
const tower=facetedTower(towerRings,[...towerCentre,base],[-28.49,-3.02,h(62.98)]);

const towerGables=[];
for (const rotation of [0,90,180,270]) {
  const gable=roofed(rectangle(-1.43,1.43,-3.18,-1.40),
    [[1.87,0,44.74],[-1.87,0,44.74],[0,-1.29,41.18]],h(38.08));
  const n=Math.hypot(1,.80);
  const supported=gable.trimByPlane([0,1/n,.80/n],(-3.18+.80*h(40.50))/n);
  towerGables.push(supported.rotate([0,0,rotation]).translate([...towerCentre,0]));
}
const belfryPiers=[];
for (const [x,y] of [[-30.95,-5.48],[-25.93,-5.48],[-25.93,-.62],[-30.95,-.62]]) {
  belfryPiers.push(hull([...ring3(rectangle(x-.72,x+.72,y-.72,y+.72),h(34.94)),
    ...ring3(rectangle(x-.63,x+.63,y-.63,y+.63),h(37.72)),[x,y,h(39.45)]]));
}

const riderCentre=[6.54,-2.81];
const riderRings=[[1.29,22.94],[1.21,27.87],[1.32,28.28],[1.15,30.12],
  [1.32,30.32],[1.01,31.42],[.61,35.42],[.29,39.92]].map(([r,z])=>ring3(octagon(...riderCentre,r),h(z)));
const rider=facetedTower(riderRings,[...riderCentre,h(22.94)],[6.57,-2.80,h(43.55)]);

function pier(inner,outer,at,width,top) {
  const outline=(edge,w)=>rectangle(at-w/2,at+w/2,Math.min(inner,edge),Math.max(inner,edge));
  return hull([...ring3(outline(outer,width),base),...ring3(outline(outer,width),h(top-1.42)),
    ...ring3(outline(outer*.35+inner*.65,width*.82),h(top))]);
}
const piers=[];
for (const x of [-21.79,-15.02,-8.59,-2.29]) {
  piers.push(pier(-12.99,-13.56,x,.83,9.71),pier(7.43,8.02,x,.83,9.73),
    pier(-8.52,-9.16,x,.72,17.51),pier(2.40,3.23,x,.72,17.49));
}

const dormers=[];
for (const x of [-20.67,-14.11,-7.66,-1.27,13.75]) {
  dormers.push(roofed(rectangle(x-.65,x+.65,-7.65,-6.19),
    [[1.62,0,21.93-1.62*x],[-1.62,0,21.93+1.62*x],[0,1.87,36.16]],h(18.47)));
  dormers.push(roofed(rectangle(x-.65,x+.65,.32,1.78),
    [[1.62,0,21.96-1.62*x],[-1.62,0,21.96+1.62*x],[0,-1.87,25.39]],h(18.48)));
}

const details=[];
const northWall=facade([1.39,7.77],[-26.72,7.73]);
const southWall=facade([-22.86,-13.58],[.95,-13.21]);
const northClerestory=facade([7.94,2.65],[-25.02,2.65]);
const southClerestory=facade([-25.02,-8.70],[7.94,-8.70]);
for (const u of [3.83,10.27,16.76,23.29]) details.push(pointed(northWall,u,1.56,5.04,8.14,9.11,.54));
for (const u of [4.14,10.55,16.97,22.70]) details.push(pointed(southWall,u,1.62,2.84,7.52,8.61,.53));
for (const u of [5.08,11.53,18.05,24.50]) {
  details.push(pointed(southClerestory,u,1.80,13.42,16.13,17.42,.51),
    pointed(northClerestory,32.96-u,1.78,13.06,16.12,17.39,.51));
}
function polygonWindows(outline,sides,width,sill,shoulder,head) {
  for (const i of sides) {
    const a=outline[i];
    const b=outline[(i+1)%outline.length];
    const mid=Math.hypot(b[0]-a[0],b[1]-a[1])/2;
    details.push(pointed(facade(a,b),mid,width,sill,shoulder,head,.58));
  }
}
polygonWindows(choirOutline,[1,2,3,4,5],1.61,4.35,14.34,16.21);
polygonWindows(northEnd,[2,3,4,5,6,7],1.24,5.05,14.35,16.34);
polygonWindows(southEnd,[1,2,3,4,5,6],1.45,6.51,14.50,16.42);

const front=facade([-32.25,.76],[-32.25,-6.64]);
details.push(pointed(front,3.72,3.08,7.65,15.77,18.60,.70),
  pointed(front,3.72,2.25,1.20,3.89,5.62,.65));
const frontMiddle=facade([-32.01,.60],[-32.01,-6.51]);
for (const u of [1.98,5.10]) details.push(pointed(frontMiddle,u,1.50,21.00,30.20,32.39,.53));

const tallOct=octagon(...towerCentre,3.37);
for(const [i,a] of tallOct.entries()) {
  const b=tallOct[(i+1)%tallOct.length];
  const mid=Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  const face=facade(a,b);
  for(const delta of [-.57,.57]) details.push(pointed(face,mid+delta,.77,36.83,40.44,41.24,.47));
  if(i%2===0) {
    const clock=Array.from({length:12},(_,k)=>{
      const a=k*Math.PI/6;
      return [.72*Math.cos(a),42.65+.72*Math.sin(a)];
    });
    details.push(opening(face,mid,clock,.33));
  }
}
const riderOct=octagon(...riderCentre,1.17);
for(const [i,a] of riderOct.entries()) {
  const b=riderOct[(i+1)%riderOct.length];
  const mid=Math.hypot(b[0]-a[0],b[1]-a[1])/2;
  details.push(pointed(facade(a,b),mid,.49,28.54,29.43,29.80,.27));
}

const pieces=[nave,choir,northArm,southArm,northAisle,southAisle,canopy,choirSouthAisle,
  choirNorthAisle,frontSouth,frontNorth,sacristy,southStair,northAnnex,northLink,utility,
  eastLink,passage,tower,...towerGables,...belfryPiers,rider,...piers,...dormers];
const building=union(pieces).subtract(union(details));
const unsupported=downFaces(building,base);
console.log('Overhang',unsupported,'verbonden delen',building.decompose().length,'genus',building.genus());
if(building.decompose().length!==1 || building.genus()!==0 || unsupported.length) {
  throw new Error('Controleer de nissen, aansluitingen bij het koor en beide torens');
}

await writeLandmark({
  slug, base, nodes: [['building:kerk',building]], catalog: {
    name:'Sint-Willibrorduskerk (Wassenaar)', origin, xAxis, groundOffsetMetres:0,
    groundSamplePoints:[[-33.11,-6.01],[-33.15,-2.99],[-33.14,-.24],[-32.32,1.36],
      [-29.17,2.44],[-28.70,5.55],[-27.54,8.15],[-25.71,10.04],[-23.1,13.27],
      [-20.58,13.92],[-17.18,13.96],[-13.49,13.46],[-9.56,13.46],[-5.65,13.46],
      [-2.84,11.89],[-.36,11.82],[2.65,12.39],[4.22,14.91],[8.03,15.01],
      [11.82,14.95],[14.38,14.01],[15.03,12.48],[18.54,11.06],[24.1,8.49],
      [21.49,3.02],[23.60,1.58],[24.75,-1.72],[24.77,-4.63],[23.14,-7.26],
      [20.10,-8.88],[17.66,-10.51],[17.78,-15.24],[17.78,-19.09],[14.76,-20.44],
      [11.35,-21.86],[8.00,-20.19],[4.1,-19.26],[1.31,-16.59],[.04,-14.06],
      [-3.61,-14.01],[-7.55,-14.12],[-10.89,-14.14],[-27.97,-15.55],[-28.82,-12.49]],
    replacesBuildings:[bag],
    description:'Neogotische kruisbasiliek van Nicolaas Molenaar uit 1905 met een hoge fronttoren, slanke Angelustoren en vijfzijdig koor.',
    realWorld:{
      address:'Kerkstraat 77, Wassenaar',bagRegisteredYear:1905,openedYear:1905,
      architect:'Nicolaas Molenaar',monumentNumber:524511,currentUse:'Rooms-katholieke kerk, parochie H. Augustinus',
      bagFootprintM2:1406.06,groundNapM:groundNap,ridgeNapM:25.49,
      topAhn5NapM:63.40,topAhn4NapM:45.445,modelTopNapM:62.98,
      angelusTopAhn5NapM:43.812,angelusTopModelNapM:43.55,
    },
    sources:['https://kennis.cultureelerfgoed.nl/index.php/Monumenten/524511',
      'https://omdwassenaar.nl/sint-willibrorduskerk-2025/',
      'https://www.dewassenaarsekrant.nl/nieuws/achtergrond/21534/sterke-staaltjes-constructiewerk-zichtbaar-bij-toekomstig-joz',
      'https://commons.wikimedia.org/wiki/Category:Sint-Willibrorduskerk_(Wassenaar)',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0629100000007076',
      'https://www.ahn.nl/ahn-viewer'],
  },
});
