import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "sint-jan-s-onthoofdingskerk-nuland";
const origin = [158196,415793];
const angle = 21.92*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 6.10;
const base = -.60;
const z = (nap) => nap-groundNap;

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,bottom,z(40)));
}
const ridgeAlongX = (v,h,left,right=left) => [[0,left,h-left*v],[0,-right,h+right*v]];
const ridgeAlongY = (u,h,front,back=front) => [[front,0,h-front*u],[-back,0,h+back*u]];
function loft(sections) {
  return hull(sections.flatMap(([ring,height]) => ring3(ring,z(height))));
}

// De drie basilicale beuken hebben afzonderlijke zadeldaken.
const naveRidge = 23.22;
const nave = roofed([
  [-34.91,3.83],[6.36,3.60],[7.87,4.60],[7.89,14.57],[-34.92,14.92],
],ridgeAlongX(9.39,naveRidge,.914,.915));
const northAisle = roofed(rect(-35.10,14.55,4.19,21.58),ridgeAlongX(17.91,17.35,.72,.865));
const southAisle = roofed(rect(-35.05,-3.04,4.12,4.23),ridgeAlongX(.86,17.35,.88,.678));
const southDoorRoof = roofed(rect(-32.49,-4.35,-28.50,-2.83),ridgeAlongY(-30.55,10.15,.735));
const northDoorRoof = roofed(rect(-32.38,21.35,-28.37,22.86),ridgeAlongY(-30.53,10.14,.74));

function apsePosition([u,v,rx,ry],a) {
  return [u+rx*Math.cos(a),v+ry*Math.sin(a)];
}
function apseVolume(dimensions, eave, peak) {
  const [u,v,,ry] = dimensions;
  const outer = Array.from({length:15},(_,i)=>apsePosition(dimensions,(i/14-.5)*Math.PI));
  const inside = [u+.15,v];
  const planes = outer.slice(0,-1).map(([u0,v0],i) => {
    const [u1,v1] = outer[i+1];
    const nx = v0-v1, ny = u1-u0;
    const rise = (peak-eave)/(nx*(inside[0]-u0)+ny*(inside[1]-v0));
    return [rise*nx,rise*ny,eave-rise*(nx*u0+ny*v0)];
  });
  return roofed([[u-.52,v-ry],...outer,[u-.52,v+ry]],planes);
}
const middleApse = [7.89,9.20,4.05,3.88];
const northApse = [4.17,17.58,2.41,2.32];
const southApse = [4.04,.94,2.42,2.52];
const apses = [
  apseVolume(middleApse,15.55,18.75),
  apseVolume(northApse,11.38,14.19),
  apseVolume(southApse,11.37,13.42),
];

// Westtoren met drie galmgaten en een langgerekte zadeldakkap.
const towerRidge = 35.47;
const towerFoot = rect(-39.26,3.95,-34.82,14.75);
const towerWall = prism(towerFoot,base,z(26.65));
const bellFoot = rect(-39.19,4.035,-34.91,14.67);
const towerTop = roofed(bellFoot,ridgeAlongY(-37.00,towerRidge,1.22,1.27),z(26.48));
const cornice = loft([
  [towerFoot,26.35],[rect(-39.43,3.77,-34.65,14.93),26.58],
  [rect(-39.43,3.77,-34.65,14.93),26.84],[bellFoot,27.05],
]);

// De oorspronkelijke slanke klokkentoren staat achter de zuidelijke zijbeuk.
const oldBelfryWall = roofed(rect(3.96,2.95,7.88,4.65),[[0,0,22.43]]);
const oldBelfryRidge = 25.97;
const oldBelfry = roofed(rect(6.10,3.46,7.87,4.64),
  ridgeAlongX(4.05,oldBelfryRidge,.91),z(22.32));

// De achtkantige doopkapel draagt een tentdak. De lage koppeling
// volgt de knik vanaf de noordbeuk naar de kapel.
const baptismFoot = [[-42.96,21.55],[-42.21,18.83],[-39.71,17.43],[-36.98,18.18],
  [-35.56,20.49],[-36.36,23.37],[-38.85,24.77],[-41.57,24.02]];
const baptismCentre = [-39.31,21.12];
const baptism = prism(baptismFoot,base,z(12.92));
const baptismRoof = hull([...ring3(baptismFoot,z(12.70)),[...baptismCentre,z(15.51)]]);
const baptismLink = roofed([[-37.10,17.97],[-34.90,16.76],[-34.90,20.34],[-36.08,20.79]],
  [[-.92,.04,-20.56],[0,0,13.36]]);

// Tussenbouw, parochiezaal en pastorie zijn aaneengesloten op hetzelfde BAG-pand.
const vestry = roofed([
  [5.43,1.98],[7.75,2.51],[16.16,1.70],[16.30,3.83],[7.88,4.65],
  [7.88,5.08],[5.47,5.34],
],[[0,-.855,14.72],[.066,.74,10.31]]);
const churchLink = roofed([
  [5.97,.70],[16.04,-.20],[16.12,1.94],[5.91,2.87],
],[[.075,.66,9.41],[0,0,12.55]]);
const hall = roofed([
  [15.82,-.10],[28.68,-1.43],[29.30,5.97],[16.72,7.21],
],[[.079,.85,10.70],[-.080,-.858,19.28]]);
const hallLink = roofed([
  [28.48,-1.49],[33.36,-1.97],[37.33,-2.18],[37.52,1.19],[28.96,1.86],
],[[.050,.92,10.24],[-.062,-.91,14.24],[-1.10,0,50.96]]);

const rectoryFoot = [[25.35,-22.04],[37.55,-22.85],[38.40,-8.70],[25.96,-8.51]];
const rectoryRidge = 19.33;
const rectory = roofed(rectoryFoot,[
  [.96,-.042,-9.69],[-.98,.040,53.42],[.051,.895,33.96],[-.055,-.899,9.22],
  [0,0,rectoryRidge],
]);
const rectoryDormer = roofed(rect(25.73,-16.53,27.41,-14.49),ridgeAlongX(-15.53,17.39,1.10),z(15.20));
const rectoryNorthWing = prism([
  [33.03,-9.15],[38.36,-9.97],[39.50,-9.69],[40.14,-2.00],[33.34,-2.12],
],base,z(9.93));
const rectoryEastWing = prism([
  [37.17,-22.83],[41.10,-23.08],[41.43,-16.92],[40.59,-16.88],[40.75,-13.80],
  [37.59,-13.65],
],base,z(10.94));

function arch([u,v],[nx,ny],width,sill,apex,depth,crownHeight=width/2) {
  const r = width/2;
  const arc = (d,drop) => [[-r,sill],[r,sill],
    ...Array.from({length:13},(_,i) => [
      r*Math.cos(i*Math.PI/12),apex-crownHeight+crownHeight*Math.sin(i*Math.PI/12)-drop,
    ]),
  ].map(([w,h]) => [u+nx*d-ny*w,v+ny*d+nx*w,z(h)]);
  return hull([...arc(.42,-.50),...arc(0,0),...arc(-depth,1.24*depth)]);
}
function rectangularNiche([u,v],[nx,ny],width,bottom,top,depth) {
  const rim = (d,drop) => [[-width/2,bottom],[width/2,bottom],[width/2,top-drop],[-width/2,top-drop]]
    .map(([w,h])=>[u+nx*d-ny*w,v+ny*d+nx*w,z(h)]);
  return hull([...rim(.31,-.42),...rim(0,0),...rim(-depth,1.28*depth)]);
}
function circularNiche([u,v],[nx,ny],height,radius,depth) {
  const rim = (d,r) => circle([0,height],r,28).map(([w,h])=>[u+nx*d-ny*w,v+ny*d+nx*w,z(h)]);
  return hull([...rim(.28,radius+.16),...rim(0,radius),...rim(-depth,radius-1.28*depth)]);
}
const west = [-1,0], east = [1,0], north = [0,1], south = [0,-1];
const niches = [
  arch([-39.26,9.20],west,2.63,6.12,11.08,.90,1.37),
  arch([-37.21,3.95],south,1.10,6.24,9.80,.42,.59),
  circularNiche([-37.02,4.03],south,32.10,.88,.19),
  circularNiche([-37.02,14.67],north,32.10,.88,.19),
  arch([-35.05,.87],west,1.24,10.35,15.20,.39,.61),
  arch([-35.10,17.93],west,1.25,13.43,15.73,.34,.61),
  arch([-32.92,-3.00],south,.87,8.35,10.37,.28,.45),
  arch([-30.56,-4.35],south,1.20,5.88,8.90,.43,.69),
  arch([-30.50,22.86],north,1.20,6.13,8.93,.43,.69),
  arch([7.88,3.83],east,1.18,17.02,21.66,.47,.59),
  rectangularNiche([7.87,4.06],east,.53,23.79,25.12,.28),
  circularNiche([4.13,.97],east,15.96,.68,.23),
  circularNiche([4.19,17.74],east,16.18,.56,.18),
  ...[6.47,9.32,12.17].map(v=>arch([-39.19,v],west,1.74,28.11,32.17,.72,.83)),
  ...[6.47,9.32,12.17].map(v=>arch([-34.91,v],east,1.74,28.11,32.17,.65,.83)),
];
for (const h of [13.46,18.04,22.71]) {
  niches.push(rectangularNiche([-37.22,3.95],south,.47,h-.55,h+.53,.22));
  niches.push(rectangularNiche([-37.26,14.75],north,.47,h-.55,h+.53,.22));
}
for (const u of [-28.55,-23.60,-18.62,-13.65,-8.65,-3.66,1.34]) {
  niches.push(arch([u,-3.04],south,1.64,8.79,13.04,.42,.85),arch([u,21.58],north,1.62,8.84,13.10,.42,.86));
}
for (const [i,p0] of baptismFoot.entries()) {
  const p1 = baptismFoot[(i+1)%baptismFoot.length];
  const du = p1[0]-p0[0], dv = p1[1]-p0[1];
  const length = Math.hypot(du,dv);
  const mid = [(p0[0]+p1[0])/2,(p0[1]+p1[1])/2];
  if(i>=2 && i<=3) continue;
  niches.push(arch(mid,[dv/length,-du/length],1.09,9.05,11.98,.37,.57));
}
for (const [dimensions, angles, sill, apex] of [
  [middleApse,[-52,0,52],11.46,14.91],
  [northApse,[-38,39],8.37,10.90],
  [southApse,[-50,0],8.30,10.93],
]) {
  for (const degrees of angles) {
    const a=degrees*Math.PI/180;
    niches.push(arch(apsePosition(dimensions,a),[Math.cos(a),Math.sin(a)],1.00,sill,apex,.31,.52));
  }
}
for (const v of [-20.25,-17.67,-15.08,-12.49,-9.88]) {
  const u = 25.35+(v+22.04)*.044;
  niches.push(rectangularNiche([u,v],[-.999,.044],1.38,12.13,14.43,.34));
  if(v!==-15.08) niches.push(rectangularNiche([u,v],[-.999,.044],1.41,7.91,10.56,.36));
}
niches.push(rectangularNiche([25.65,-15.08],[-.999,.044],1.65,6.31,10.75,.48));
for (const u of [17.90,21.65,25.41,28.39]) {
  const v=7.20-.098*(u-16.72);
  niches.push(arch([u,v],[.098,.995],1.26,7.77,10.67,.33,.64));
}
for (const u of [9.07,11.43,13.85]) {
  niches.push(arch([u,-.091*(u-15.89)-.18],[-.094,-.996],1.0,7.87,9.80,.31,.51));
}

const church = union([nave,northAisle,southAisle,northDoorRoof,southDoorRoof,...apses,
  towerWall,towerTop,cornice,oldBelfryWall,oldBelfry,baptism,baptismRoof,baptismLink,
  vestry,churchLink,hall,hallLink,rectory,rectoryDormer,rectoryNorthWing,rectoryEastWing])
  .subtract(union(niches)).simplify(.003);
const overhangs = downFaces(church,base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length > 0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}

const bag = "NL.IMBAG.Pand.1671100000003407";
await writeLandmark({
  slug, base, nodes: [["building:kerk",church]],
  catalog: {
    name: "Sint-Jan's-Onthoofdingskerk", origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-42,4],[-44,11],[-42,16],[-43,22],[-37,26],[-28,24],[-5,24],[9,18],[13,13],
      [25,8],[39,0],[43,-8],[43,-16],[38,-25],[0,-8],[-13,-7],[-28,-7],[-42,-5]],
    replacesBuildings: [bag],
    description: "Driebeukige wederopbouwbasiliek in Nuland met massieve westtoren, achtkantige doopkapel, drie apsissen en de aangesloten historische pastorie.",
    realWorld: {groundNapM:groundNap,naveRidgeNapM:naveRidge,towerRidgeNapM:towerRidge,
      towerCentreLocalMetres:[-37,9.35],oldBelfryRidgeNapM:oldBelfryRidge,rectoryRoofNapM:rectoryRidge},
    sources: [
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://www.openmonumentendag.nl/monument/heilige-johannes-onthoofding/",
      "https://www.bossche-encyclopedie.nl/panden/nuland%2C%20kerkstraat%2034.htm",
      "https://www.bhic.nl/ontdekken/verhalen/r-k-kerken-in-nuland",
      "https://parochiedgh.nl/nuland/",
      "https://commons.wikimedia.org/wiki/Category:Sint-Jan%27s-Onthoofdingskerk_(Nuland)",
    ],
  },
});
