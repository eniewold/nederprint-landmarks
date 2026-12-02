import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "sint-bernarduskerk-made";
const origin = [113992,410330];
const angle = -77.66*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 2.55;
const base = -.65;
const z = (nap) => nap-groundNap;

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,bottom,z(43)));
}
const ridgeAlongX = (v,h,left,right=left) => [[0,left,h-left*v],[0,-right,h+right*v]];
const ridgeAlongY = (u,h,front,back=front) => [[front,0,h-front*u],[-back,0,h+back*u]];
function loft(sections) {
  return hull(sections.flatMap(([ring,height]) => ring3(ring,z(height))));
}

// Het langsschip en de beide armen van het transept dragen zadeldaken.
const naveRidge = 25.31;
const naveRoof = ridgeAlongX(-.86,naveRidge,1.22,1.19);
const nave = roofed(rect(-32.54,-5.46,.27,3.83),naveRoof);
const crossRidge = 25.49;
const crossRoof = ridgeAlongY(-.42,crossRidge,1.21,1.19);
const westTransept = roofed([
  [-5.13,-11.48],[4.21,-11.46],[4.44,-10.85],[4.44,1.03],[-5.13,1.03],
],crossRoof);
const eastTransept = roofed([
  [-5.21,-1.23],[4.42,-1.23],[4.38,9.40],[3.47,9.63],[-3.37,9.53],[-5.22,9.39],
],crossRoof);
const choir = roofed([
  [-.91,-5.41],[16.29,-5.37],[17.86,-4.75],[18.88,-2.39],[18.83,.55],
  [17.25,2.60],[16.40,3.69],[-.91,3.88],
], [...naveRoof,[-1.28,0,43.53],[-.72,.68,35.81],[-.74,-.70,35.18]]);

const westAisle = roofed(rect(-32.49,-10.89,-4.75,-5.19),[[0,.691,19.01]]);
const eastAisle = roofed(rect(-32.58,3.62,-4.84,9.34),[[0,-.685,17.78]]);
const westChoirChapel = roofed([
  [4.23,-10.84],[9.51,-10.82],[10.49,-10.40],[12.33,-9.43],[12.80,-8.12],
  [10.85,-6.22],[11.28,-5.10],[4.24,-5.10],
],[[0,.981,22.29],[0,-.971,6.32],[-1.10,0,23.32],[-.78,.56,25.39],[-.67,-.59,16.05]]);
const eastChoirChapel = roofed([
  [4.22,3.56],[11.05,3.55],[10.92,4.38],[11.74,5.94],[10.90,7.53],
  [9.56,8.52],[9.32,9.42],[4.22,9.40],
],[[0,.981,8.00],[0,-.988,20.78],[-.92,0,21.64],[-.65,.50,16.02],[-.65,-.47,22.71]]);

// Het afgeplatte rechthoekige voorportaal heeft een hoger middendeel.
// Ten oosten daarvan staat een kleine afgeschuinde zijkapel.
const porchCentre = roofed(rect(-35.75,-5.07,-32.33,3.76),[[.51,0,25.59]]);
const porchWest = roofed([
  [-35.73,-9.37],[-32.35,-9.36],[-32.35,-4.91],[-35.75,-4.91],
],[[.47,0,23.25]]);
const porchEast = roofed([
  [-35.76,3.59],[-32.34,3.60],[-32.34,7.77],[-35.76,7.73],
],[[.48,0,23.62]]);
const chapelFrontFoot = [[-32.87,9.06],[-26.60,9.04],[-26.60,12.81],[-28.46,14.68],
  [-31.03,14.64],[-32.86,12.80]];
const chapelFront = roofed(chapelFrontFoot,[...ridgeAlongY(-29.74,11.42,1.21,1.11),
  [0,-1.16,24.94]]);

// De lage entree en de verbindingsdaken volgen het pand na de verbouwing.
// Het gedraaide zuidelijke bouwdeel is de theateruitbouw met plat dak.
const currentEntrance = roofed(rect(-2.78,9.05,1.92,11.83),[[0,-.046,7.15]]);
const eastFoyer = prism([
  [8.52,3.54],[12.36,3.44],[16.21,2.50],[18.12,1.35],[20.41,1.03],
  [24.32,9.62],[22.98,9.85],[9.79,9.85],[9.79,9.54],[8.52,9.40],
],base,z(6.68));
const westFoyer = roofed([
  [4.19,-13.37],[23.58,-13.38],[23.24,-9.85],[13.31,-9.90],[10.20,-10.52],[4.19,-10.73],
],[[0,1.05,21.18],[0,0,9.97]]);
const stageLink = prism([
  [10.02,-10.81],[13.54,-10.71],[21.86,-12.98],[25.20,-7.2],
  [25.68,9.69],[23.50,9.69],[17.45,3.16],[17.47,-2.33],[16.91,-4.29],
  [14.20,-5.19],[11.25,-5.21],[10.32,-6.85],
],base,z(9.97));
const theatreFoot = [[22.94,-12.64],[28.17,-14.79],[37.78,7.97],[26.30,12.88],
  [22.05,2.76],[19.71,-2.53]];
const theatre = prism(theatreFoot,base,z(9.95));

// De geveltoren bestaat uit de gemetselde schacht, de verjongende voet,
// de vier galmgevels met topgeveltjes en de naaldspits.
const towerU = -30.79, towerV = -.91;
const towerFoot = rect(-32.80,-3.04,-28.92,1.24);
const towerShaft = prism(towerFoot,base,z(26.63));
const bellFoot = rect(towerU-1.42,towerV-1.40,towerU+1.42,towerV+1.40);
const towerApron = loft([[towerFoot,26.42],[bellFoot,29.89]]);
const belfry = prism(bellFoot,z(29.76),z(33.64));
const bellGables = [
  roofed(bellFoot,
    ridgeAlongY(towerU,35.22,1.28),z(32.75)),
  roofed(bellFoot,
    ridgeAlongX(towerV,35.22,1.28),z(32.76)),
];
const spireTip = 39.92;
const spire = hull([...ring3(rect(towerU-1.28,towerV-1.28,towerU+1.28,towerV+1.28),z(33.52)),
  [towerU,towerV,z(spireTip)]]);

function buttress([u,v],[nx,ny],width,depth,top) {
  const edge = (d,h) => [-width/2,width/2].map(w=>[u+nx*d-ny*w,v+ny*d+nx*w,h]);
  return hull([...edge(-.32,base),...edge(depth,base),...edge(depth,z(top-depth-.40)),...edge(-.32,z(top))]);
}
const front = [-1,0], back = [1,0], east = [0,1], west = [0,-1];
const masonry = [
  buttress([-32.52,-4.90],front,1.02,.52,20.43),buttress([-32.52,3.38],front,1.03,.54,20.38),
  buttress([-32.52,-10.40],front,.96,.53,12.22),buttress([-32.55,8.67],front,.96,.52,12.18),
  buttress([-4.59,-11.48],west,1.03,.55,20.20),buttress([3.78,-11.46],west,1.03,.55,20.15),
  buttress([-4.64,9.43],east,1.02,.52,20.06),buttress([3.86,9.44],east,1.03,.48,19.97),
  buttress([17.82,-4.70],[.69,-.72],.94,.39,19.71),
  buttress([18.80,-2.30],back,.93,.42,19.44),buttress([18.80,.43],back,.93,.41,19.43),
  buttress([17.49,2.08],[.69,.72],.94,.39,19.57),
  buttress([15.46,3.72],east,.94,.37,19.64),buttress([15.29,-5.36],west,.94,.40,19.69),
];
for (const x of [-26.77,-21.30,-15.80,-10.32]) {
  masonry.push(buttress([x,-10.89],west,.91,.60,11.29),buttress([x,9.34],east,.91,.60,11.23));
  masonry.push(buttress([x,-5.45],west,.91,.17,19.70),buttress([x,3.82],east,.91,.17,19.66));
}

function archedNiche([u,v],[nx,ny],width,sill,apex,depth,crownHeight=width/2) {
  const r = width/2;
  const edge = (d,drop) => [[-r,sill],[r,sill],
    ...Array.from({length:11},(_,i)=>[r*Math.cos(i*Math.PI/10),apex-crownHeight+crownHeight*Math.sin(i*Math.PI/10)-drop]),
  ].map(([w,h]) => [u+nx*d-ny*w,v+ny*d+nx*w,z(h)]);
  return hull([...edge(.47,-.61),...edge(0,0),...edge(-depth,1.28*depth)]);
}
function circularNiche([u,v],[nx,ny],height,radius,depth) {
  const rim = (d,r) => circle([0,height],r,28).map(([w,h])=>[u+nx*d-ny*w,v+ny*d+nx*w,z(h)]);
  return hull([...rim(.26,radius+.32),...rim(0,radius),...rim(-depth,radius-1.28*depth)]);
}
function doorway([u,v],[nx,ny],width,bottom,top,depth) {
  const side = (d,drop) => [[-width/2,bottom],[width/2,bottom],[width/2,top-drop],[-width/2,top-drop]]
    .map(([w,h])=>[u+nx*d-ny*w,v+ny*d+nx*w,z(h)]);
  return hull([...side(.32,-.44),...side(0,0),...side(-depth,1.27*depth)]);
}
function facadeBays(from,to,count,width,depth) {
  const du = to[0]-from[0], dv = to[1]-from[1];
  const length = Math.hypot(du,dv);
  const normal = [dv/length,-du/length];
  return Array.from({length:count},(_,i) => {
    const t = (i+.5)/count;
    return doorway([from[0]+t*du,from[1]+t*dv],normal,width,2.60,9.45,depth);
  });
}
const niches = [
  ...facadeBays(theatreFoot[1],theatreFoot[2],12,1.03,.47),
  ...facadeBays(theatreFoot[2],theatreFoot[3],6,1.03,.47),
  archedNiche([-35.75,-3.56],front,1.86,2.90,6.84,.64,1.05),
  archedNiche([-35.75,-.65],front,1.93,2.90,6.87,.64,1.06),
  archedNiche([-35.75,2.22],front,1.86,2.90,6.84,.64,1.05),
  archedNiche([-35.74,-7.23],front,1.10,3.73,5.71,.31,.59),
  archedNiche([-35.76,5.75],front,1.10,3.73,5.71,.31,.59),
  circularNiche([-32.80,-.90],front,20.08,1.34,.40),
  archedNiche([-32.80,-.91],front,2.47,10.36,17.63,.65,1.50),
  archedNiche([-32.48,-7.34],front,1.52,8.26,12.79,.42,.90),
  archedNiche([-32.58,6.19],front,1.55,8.21,12.75,.42,.90),
  doorway([-.41,11.83],east,3.27,2.58,5.53,.61),
  circularNiche([-.42,9.56],east,19.01,1.43,.39),
  circularNiche([-.43,-11.47],west,19.15,1.48,.41),
];
for (const [v,normal] of [[9.52,east],[-11.46,west]]) {
  for (const x of [-1.77,.91]) niches.push(archedNiche([x,v],normal,1.82,7.17,16.93,.53,1.13));
  for (const x of [-3.23,-1.84,-.43,.97,2.41]) {
    const apex = 24.74-1.03*Math.abs(x+.43);
    niches.push(archedNiche([x,v],normal,.65,apex-1.52,apex,.21,.38));
  }
}
for (const x of [-29.42,-24.00,-18.54,-13.06,-7.60]) {
  niches.push(circularNiche([x,3.83],east,17.40,1.27,.39),circularNiche([x,-5.46],west,17.42,1.28,.39));
  niches.push(archedNiche([x,-10.89],west,1.92,4.85,10.63,.44,1.10));
  if (x > -28) niches.push(archedNiche([x,9.34],east,1.92,4.89,10.57,.44,1.10));
}
for (const x of [6.60,10.51,13.59]) {
  niches.push(circularNiche([x,3.79],east,17.43,1.15,.28),circularNiche([x,-5.38],west,17.45,1.15,.28));
}
for (const [at,normal] of [[[18.85,-.91],back],[[18.28,-3.53],[.89,-.45]],
  [[18.03,1.49],[.84,.54]],[[16.52,3.58],[.45,.89]]]) {
  niches.push(archedNiche(at,normal,1.53,11.16,18.86,.50,1.08));
}
for (const [u,v,nx,ny] of [[towerU-1.42,towerV,...front],[towerU+1.42,towerV,...back],
  [towerU,towerV-1.40,...west],[towerU,towerV+1.40,...east]]) {
  for (const w of [-.54,.54]) {
    niches.push(archedNiche([u-ny*w,v+nx*w],[nx,ny],.79,30.23,32.87,.30,.40));
  }
  niches.push(circularNiche([u,v],[nx,ny],33.58,.44,.17));
}
for (const x of [-23.15,-17.61,-12.15,-6.72]) {
  niches.push(doorway([x,-10.89],west,2.29,2.69,4.53,.42));
}

const church = union([nave,westTransept,eastTransept,choir,westAisle,eastAisle,
  westChoirChapel,eastChoirChapel,porchCentre,porchWest,porchEast,chapelFront,currentEntrance,
  eastFoyer,westFoyer,stageLink,theatre,towerShaft,towerApron,belfry,...bellGables,spire,...masonry])
  .subtract(union(niches)).simplify(.003);
const overhangs = downFaces(church,base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length > 0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}

const bag = "NL.IMBAG.Pand.1719100000014232";
await writeLandmark({
  slug, base, nodes: [["building:kerk",church]],
  catalog: {
    name: "Sint-Bernarduskerk", origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-37,0],[-34,-10],[-33,12],[-20,14],[-9,15],[-1,15],[10,14],[18,10],
      [22,14],[35,14],[41,0],[39,-14],[-15,-13],[-27,-13]],
    replacesBuildings: [bag],
    description: "Neogotische kruisbasiliek in Made met geveltoren en ronde lichtbeukvensters, sinds 2024 sociaal-cultureel centrum De Bernardus met aangebouwde theaterzaal.",
    realWorld: {groundNapM:groundNap,naveRidgeNapM:naveRidge,transeptRidgeNapM:crossRidge,
      towerTipNapM:spireTip,towerCentreLocalMetres:[towerU,towerV],theatreRoofNapM:9.95},
    sources: [
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://www.boei.nl/projecten/nieuwe-kansen-voor-sint-bernarduskerk/",
      "https://drimmelen.nl/projecten-en-beleid/dorpshart-made",
      "https://oomenarchitecten.nl/projects-item/st-bernarduskerk-made/",
      "https://bredabouw.nl/projecten/herbestemming-bernarduskerk-made/",
      "https://commons.wikimedia.org/wiki/Category:Sint-Bernarduskerk",
    ],
  },
});
