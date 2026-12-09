import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from './efteling-kit.mjs';

const slug = 'grote-kerk-loenen-aan-de-vecht';
const origin = [130088,469068.45];
const angle = -5.20 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 1.30;
const base = -.40;
const z = nap => nap - groundNap;

function profile(from, to, silhouette, transverse = false) {
  function at(part, cross, height) {
    return transverse ? [cross,part,height] : [part,cross,height];
  }
  return union(silhouette.slice(1).map(([right,high], i) => {
    const [left,low] = silhouette[i];
    return hull([from,to].flatMap(station => [
      at(station,left,base), at(station,right,base),
      at(station,left,z(low)), at(station,right,z(high)),
    ]));
  }));
}

const nave = profile(3.43,25.64,[
  [-8.59,7.79],[-6.50,9.24],[.14,18.75],[8.29,7.38],
]);
const northArm = profile(-.4,13.50,[[20.76,11.44],[25.39,18.84],[30.13,11.54]],true);
const southArm = profile(-13.76,.46,[[20.96,11.52],[25.50,18.90],[30.23,11.42]],true);
const crossing = profile(25.15,30.23,[[-4.74,11.45],[.09,18.82],[4.64,11.49]]);
const choir = profile(29.98,41.36,[[-4.59,10.36],[.16,16.75],[4.79,10.54]]);
const apsePlan = [[41.12,-4.58],[43.67,-3.61],[45.66,-1.66],[46.02,-.67],
  [46.10,.88],[45.79,1.71],[43.98,3.83],[41.81,4.52],[41.12,4.78]];
const apse = hull([
  ...ring3(apsePlan,base),...ring3(apsePlan,z(10.47)),
  [41.13,.14,z(16.74)],[41.75,.18,z(16.56)],
]);

// Sacristie tegen de noordgevel. Het dwarse zadeldak daalt rond het oosteinde af.
const sacristyPlan = [[30.18,5.27],[34.34,4.95],[35.22,5.62],[35.30,9.15],[30.22,9.22]];
const sacristy = union([
  prism(sacristyPlan,base,z(6.54)),
  hull([...ring3(sacristyPlan,z(6.42)),[31.93,5.30,z(9.63)],[31.93,9.20,z(9.58)]]),
]);
const choirVestibule = hull([
  ...ring3(rect(35.14,4.58,38.94,5.75),base),
  [35.14,4.58,z(5.04)],[38.94,4.58,z(5.04)],
  [35.14,5.75,z(4.09)],[38.94,5.75,z(4.09)],
]);

function lift(lower, upper, low, high) {
  return hull([...ring3(lower,z(low)),...ring3(upper,z(high))]);
}
function band(lower, upper, low, shoulder, top) {
  return hull([...ring3(lower,z(low)),...ring3(upper,z(shoulder)),...ring3(upper,z(top))]);
}
function shiftingRect([x0,y0,x1,y1], [dx,dy]) {
  return rect(x0+dx,y0+dy,x1+dx,y1+dy);
}
function beveledRect(cx,cy,hx,hy,bevel) {
  return [[cx-hx+bevel,cy-hy],[cx+hx-bevel,cy-hy],[cx+hx,cy-hy+bevel],
    [cx+hx,cy+hy-bevel],[cx+hx-bevel,cy+hy],[cx-hx+bevel,cy+hy],
    [cx-hx,cy+hy-bevel],[cx-hx,cy-hy+bevel]];
}

// De westtoren helt ongeveer 0,8 m bij de bovenste omgang; de richting volgt
// de hoge AHN-punten. De kap zelf staat verticaal op de verschoven torenromp.
const towerFoot = [-3.46,-4.43,3.65,3.86];
const firstTop = shiftingRect(towerFoot,[-.20,-.26]);
const secondTop = shiftingRect([-3.39,-4.34,3.46,3.75],[-.40,-.43]);
const bellFoot = beveledRect(-.38,-.58,3.14,3.54,.99);
const bellTop = beveledRect(-.58,-.80,3.09,3.41,.99);
const topRail = beveledRect(-.58,-.80,3.39,3.72,1.08);
const tower = union([
  prism(shiftingRect(towerFoot,[0,0]),base,z(1.71)),
  lift(shiftingRect(towerFoot,[0,0]),firstTop,1.60,14.31),
  lift(firstTop,secondTop,14.23,25.06),
  band(shiftingRect([-3.28,-4.23,3.42,3.66],[-.20,-.26]),
    shiftingRect([-3.67,-4.62,3.84,4.11],[-.20,-.26]),13.19,14.04,14.31),
  band(shiftingRect([-3.32,-4.27,3.38,3.65],[-.37,-.40]),
    shiftingRect([-3.69,-4.58,3.78,4.02],[-.40,-.43]),24.15,24.78,25.14),
  lift(bellFoot,bellTop,24.84,38.86),
  band(beveledRect(-.58,-.80,3.05,3.37,.99),topRail,37.93,38.65,39.04),
]);
const spireCentre = [-.58,-.80];
const oct = radius => circle(spireCentre,radius,8,Math.PI/8);
const spire = union([
  lift(oct(3.07),oct(2.46),38.93,40.44),
  lift(oct(2.49),oct(1.60),40.35,44.30),
  lift(oct(1.60),oct(.49),44.22,49.34),
  lift(oct(.49),oct(.26),49.26,51.25),
  band(oct(.28),oct(.46),50.46,50.88,51.98),
]);
const stairPlan = [[-1.49,3.63],[1.06,3.63],[.99,4.72],[.34,5.26],[-.72,5.24],[-1.43,4.74]];
const stairTop = stairPlan.map(([x,y])=>[x-.34,y-.28]);
const stairTower = union([
  prism(stairPlan,base,z(1.68)),
  lift(stairPlan,stairTop,1.56,23.91),
  hull([...ring3(stairTop,z(23.86)),[-.51,4.35,z(27.27)]]),
]);

// De dakruiter heeft een achtzijdige lantaarn met loodrechte, blinde galmnisjes.
const crossingCentre = [25.57,-.18];
const lanternRing = radius => circle(crossingCentre,radius,8,Math.PI/8);
const lantern = union([
  prism(lanternRing(.86),z(17.67),z(21.22)),
  band(lanternRing(.79),lanternRing(1.12),20.80,21.20,21.34),
  lift(lanternRing(1.11),lanternRing(.48),21.28,24.63),
  lift(lanternRing(.49),lanternRing(.45),24.52,25.79),
]);
const lanternBase = band(lanternRing(.68),lanternRing(.87),18.52,18.93,19.24);

function buttress([x,y], [nx,ny], width, reach, tip) {
  function outline(distance, half) {
    return [[-.25,-half],[distance,-half],[distance,half],[-.25,half]]
      .map(([u,v])=>[x+nx*u-ny*v,y+ny*u+nx*v]);
  }
  const plan=outline(reach,width/2);
  return union([
    prism(plan,base,z(tip-.82)),
    lift(plan,outline(Math.max(.12,reach-.63),width*.44),tip-.90,tip),
  ]);
}
const supports = [];
for (const x of [3.91,8.48,12.76,16.93]) {
  supports.push(buttress([x,-8.55],[0,-1],.91,.92,7.35),
    buttress([x,8.27],[0,1],.91,.80,6.83));
}
for (const x of [34.04,38.22,41.33]) {
  supports.push(buttress([x,-4.55],[0,-1],.91,1.17,9.26));
}
for (const [at,normal,tip] of [
  [[21.18,-13.58],[-.71,-.71],11.32], [[30.23,-13.51],[.71,-.71],11.03],
  [[20.98,13.30],[-.71,.71],11.22], [[30.08,13.19],[.71,.71],11.15],
  [[43.55,-3.57],[.52,-.85],9.31], [[45.65,-1.55],[.87,-.50],9.56],
  [[46.02,1.18],[.92,.38],9.45], [[44.11,3.59],[.59,.81],9.37],
  [[41.55,4.71],[.17,.98],9.44],
]) supports.push(buttress(at,normal,.93,1.02,tip));

function niche([x,y],[nx,ny],width,sill,spring,peak,depth,spread=.44) {
  function ring(fromWall,rise) {
    return [[-width/2,sill],[width/2,sill],[width/2,spring+rise],[.32*width,.61*spring+.39*peak+rise],
      [0,peak+rise],[-.32*width,.61*spring+.39*peak+rise],[-width/2,spring+rise]]
      .map(([u,h])=>[x+nx*fromWall-ny*u,y+ny*fromWall+nx*u,z(h)]);
  }
  return hull([...ring(-depth,0),...ring(spread,depth+spread+.15)]);
}
const cuts = [];
for (const x of [6.25,10.62,14.76,18.94]) {
  cuts.push(niche([x,-8.59],[0,-1],1.90,2.96,5.86,7.06,.40),
    niche([x,8.29],[0,1],1.86,2.66,5.25,6.72,.39));
}
cuts.push(
  niche([24.33,-13.76],[0,-1],2.20,1.49,4.09,5.43,.47),
  niche([25.47,-13.76],[0,-1],3.06,5.18,11.35,13.12,.42),
  niche([25.38,13.51],[0,1],3.18,4.44,11.28,13.01,.43),
  niche([30.21,-8.25],[1,0],1.88,3.96,7.18,8.91,.36),
  niche([30.11,10.78],[1,0],1.82,3.41,7.41,8.89,.36),
  niche([31.90,9.22],[0,1],1.42,1.62,3.78,4.57,.35),
  niche([35.31,7.43],[1,0],1.10,3.23,4.74,5.67,.31),
  niche([36.07,-4.59],[0,-1],2.03,4.18,7.01,8.52,.38),
  niche([39.78,-4.59],[0,-1],1.95,4.26,7.11,8.69,.39),
  niche([42.79,-4.04],[.36,-.93],1.55,4.31,7.42,8.93,.35),
  niche([44.72,-2.61],[.72,-.69],1.66,4.31,7.51,9.13,.37),
  niche([46.02,.16],[1,0],1.45,4.18,7.48,8.97,.36),
  niche([44.98,2.66],[.78,.63],1.62,4.25,7.52,9.08,.38),
  niche([42.98,4.14],[.37,.93],1.56,4.14,7.53,8.92,.38),
  niche([37.35,4.78],[0,1],1.82,5.71,7.70,9.21,.35),
  niche([-3.47,-.15],[-1,0],2.16,1.45,4.30,5.28,.49),
  niche([-3.58,-.20],[-1,0],1.43,6.07,8.50,9.94,.39),
  niche([-.22,-4.48],[0,-1],1.43,5.31,8.09,9.37,.36),
  niche([-3.66,-.42],[-1,0],2.40,14.79,20.80,22.72,.45),
  niche([-.32,-4.66],[0,-1],2.41,14.78,20.62,22.40,.41),
  niche([-.28,3.46],[0,1],2.29,15.10,20.68,22.38,.40),
);
for (const [at,normal] of [
  [[-3.74,-.70],[-1,0]],[[.01,-4.15],[0,-1]],[[2.60,-.70],[1,0]],[[-.48,2.73],[0,1]],
]) cuts.push(niche(at,normal,1.70,26.64,34.96,36.69,.58,.67));
for (const [nx,ny] of [[1,0],[-1,0],[0,1],[0,-1]]) {
  const [x,y]=crossingCentre;
  cuts.push(niche([x+.77*nx,y+.77*ny],[nx,ny],.58,19.42,19.92,20.24,.17,.15));
}

const church = union([
  nave,northArm,southArm,crossing,choir,apse,sacristy,choirVestibule,
  tower,spire,stairTower,lantern,lanternBase,...supports,
]).subtract(union(cuts)).simplify(.00012);
const unsupported=downFaces(church,base).filter(face=>face.area>.01);
if(church.status()!=='NoError'||church.decompose().length!==1||church.genus()!==0||unsupported.length){
  throw new Error(JSON.stringify({
    status:church.status(),genus:church.genus(),
    parts:church.decompose().map(part=>part.boundingBox()),unsupported,
  }));
}
await writeLandmark({
  slug,base,nodes:[['building:kerk-en-toren',church]],
  catalog:{
    name:'Grote Kerk (Loenen aan de Vecht)',origin,xAxis,groundOffsetMetres:0,
    groundSamplePoints:[[-5.66,.25],[-.25,-6.69],[12.25,10.25],
      [22.80,-15.58],[23.25,15.42],[40.46,-7.10]],
    replacesBuildings:['NL.IMBAG.Pand.0329100000000369','NL.IMBAG.Pand.0329100000002551'],
    description:'Driebeukige kruiskerk met lage vijfzijdige koorsluiting, dakruiter en scheefstaande westtoren.',
    realWorld:{
      address:'Dorpsstraat 49, Loenen aan de Vecht',monumentNumbers:[26008,26098],
      groundNapM:groundNap,naveRidgeNapM:18.75,choirRidgeNapM:16.75,towerGalleryNapM:39.04,
      towerLeanM:.80,tallestDsmPointNapM:49.27,
    },
    sources:[
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/26008',
      'https://monumentenregister.cultureelerfgoed.nl/monumenten/26098',
      'https://www.stichtsevecht.nl/fileadmin/stichtsevecht_website/Over_de_gemeente/Gemeentelijke_organisatie/Ambities/Kerkenvisie_Stichtse_Vecht.pdf#page=80',
      'https://www.niftarlake.com/bestanden/jaarboekje-2017-zonder-ledenlijst.pdf#page=77',
      'https://www.hgloenen.nl/werkaandekerk/',
      'https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Loenen_aan_de_Vecht',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0329100000000369',
      'https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0329100000002551',
      'https://www.ahn.nl/dataroom',
    ],
  },
});

