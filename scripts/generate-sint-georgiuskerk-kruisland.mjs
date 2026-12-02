import { downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "sint-georgiuskerk-kruisland";
const origin = [87000, 398279];
const groundNap = .85;
const base = -.40;
const z = (nap) => nap - groundNap;

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid, [a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,bottom,z(47)));
}
const ridgeAlongX = (y,h,south,north=south) => [[0,south,h-south*y],[0,-north,h+north*y]];
const ridgeAlongY = (x,h,west,east=west) => [[west,0,h-west*x],[-east,0,h+east*x]];
function loft(sections) {
  return hull(sections.flatMap(([ring,height]) => ring3(ring,z(height))));
}
function pyramidalPlanes(outline, tip, tipNap, eaveNap) {
  return outline.map(([x0,y0],i) => {
    const [x1,y1] = outline[(i+1)%outline.length];
    const nx = y0-y1, ny = x1-x0;
    const rise = (tipNap-eaveNap)/(nx*(tip[0]-x0)+ny*(tip[1]-y0));
    return [rise*nx,rise*ny,eaveNap-rise*(nx*x0+ny*y0)];
  });
}

// De hoogten van de kruisende zadeldaken volgen dwarsprofielen in het AHN.
const naveRidge = 19.30;
const crossRidge = 19.33;
const nave = roofed(rect(-16.02,-1.05,6.45,7.53),ridgeAlongX(3.43,naveRidge,1.23,1.25));
const crossRoof = ridgeAlongY(6.36,crossRidge,1.215,1.205);
const transept = roofed(rect(1.81,-10.84,10.96,17.35),crossRoof);
const choir = roofed([
  [6.04,-1.06],[11.33,-1.06],[12.35,-1.97],[17.96,-1.76],
  [19.35,.28],[20.33,1.98],[20.54,4.38],[19.17,6.51],[17.08,7.44],[6.04,7.45],
], [...ridgeAlongX(3.39,naveRidge,1.24,1.25),[-1.28,0,40.44],
  [-.73,.63,29.03],[-.72,-.63,33.02]]);

// De lage zijbeuken sluiten aan op de bovenlichten van het middenschip.
const northAisle = roofed([
  [-17.15,7.36],[2.28,7.30],[2.28,9.12],[-2.25,12.02],[-3.43,11.86],[-17.18,11.86],
],[[0,-.55,14.46]]);
const northwestOutline = [[-18.96,8.73],[-18.70,8.06],[-17.30,6.18],[-14.99,6.20],
  [-15.81,10.07],[-17.16,11.85],[-18.75,10.68],[-18.96,10.07]];
const northwestBay = roofed(northwestOutline,
  pyramidalPlanes(northwestOutline,[-16.49,9.50],9.37,7.42));
const southAisle = roofed([
  [-16.07,-5.30],[-13.86,-5.30],[-7.63,-5.80],[-5.37,-5.32],[-4.83,-5.93],[-2.71,-6.12],
  [2.28,-1.18],[2.28,-.89],[-16.04,-.91],
],[[0,.55,10.19]]);
const northTranseptAisle = roofed([
  [-2.40,11.62],[-.4,8.35],[2.38,7.90],[2.38,17.31],[-2.38,17.31],
],[[.55,-.15,11.22]]);
const southTranseptAisle = roofed([
  [-2.80,-10.79],[2.17,-10.84],[2.17,-.97],[-1.85,-.97],[-2.82,-5.15],
],[[.58,0,9.00]]);
const northeastFoot = [[10.53,7.25],[15.51,7.25],[16.04,9.46],[15.05,11.86],
  [12.54,12.43],[10.78,12.41],[10.64,10.66]];
const northeastChapel = roofed(northeastFoot,
  pyramidalPlanes(northeastFoot,[12.78,9.44],11.75,8.07));

// De sacristie vormt een lage U rondom het platte tussendak aan het koor.
const vestryCourt = prism([[10.65,-10.16],[18.06,-10.17],[18.24,-1.54],[15.10,-1.44],
  [11.05,-.90],[10.62,-1.28]],base,z(5.55));
const vestryEast = roofed([
  [16.86,-10.05],[22.60,-10.30],[22.59,-2.26],[19.98,-2.25],[19.98,-.61],[19.41,-.91],[17.04,-1.72],
], [...ridgeAlongY(19.77,9.08,1.22,1.20),[0,-1.18,3.16]]);
const vestrySouth = roofed([
  [10.78,-12.74],[22.60,-12.69],[22.60,-9.72],[20.36,-7.77],[16.94,-8.70],[13.84,-7.50],[10.68,-9.63],
], [...ridgeAlongX(-9.94,9.08,1.21,1.18),[1.20,0,-7.53],[-1.20,0,32.80]]);
const choirAnnex = roofed([
  [10.64,-6.20],[14.60,-5.45],[15.33,-5.41],[15.55,-1.87],[11.28,-.98],[10.64,-.97],
],[[0,.53,10.50]]);
const southwestAnnex = prism([
  [-13.88,-9.08],[-8.19,-9.15],[-7.50,-11.26],[-3.12,-11.43],[-2.53,-10.78],[-2.53,-5.68],
  [-4.78,-5.83],[-5.34,-5.12],[-7.62,-5.64],[-13.88,-5.17],
],base,z(3.43));
const southwestVestibule = roofed(rect(3.98,-12.29,8.03,-10.74),[[0,.83,14.02]]);
const northVestibule = roofed(rect(4.29,17.23,8.32,18.70),[[0,-.91,20.87]]);

// Herbouwde toren met hoeklisenen, een uitkragende kroonlijst en naaldspits.
const towerX = -18.39, towerY = 3.34;
const towerFoot = rect(-21.62,.26,-15.16,6.42);
const tower = prism(towerFoot,base,z(26.75));
const crownInner = rect(-21.70,.17,-15.08,6.50);
const crownOuter = rect(-21.94,-.07,-14.86,6.74);
const cornice = loft([[towerFoot,26.50],[crownInner,26.68],[crownOuter,27.05],[crownOuter,27.48]]);
function bevelSquare(x,y,r,bevel) {
  return [[x-r+bevel,y-r],[x+r-bevel,y-r],[x+r,y-r+bevel],[x+r,y+r-bevel],
    [x+r-bevel,y+r],[x-r+bevel,y+r],[x-r,y+r-bevel],[x-r,y-r+bevel]];
}
const lowerSpire = bevelSquare(towerX,towerY,2.79,.24);
const upperSpire = bevelSquare(towerX,towerY,2.03,.62);
const spireTip = 43.94;
const spireApron = loft([[lowerSpire,27.34],[upperSpire,28.80]]);
const spire = hull([...ring3(upperSpire,z(28.70)),[towerX,towerY,z(spireTip)]]);

const stairFoot = [[-19.87,.42],[-19.79,-.67],[-19.02,-1.45],[-18.12,-1.45],
  [-17.28,-.43],[-17.28,.42]];
const stairTurret = roofed(stairFoot,pyramidalPlanes(stairFoot,[-18.59,-.34],19.12,16.76));

function dormer(outline, roof, wall) {
  return roofed(outline,roof,z(wall-.9));
}
const dormers = [
  dormer(rect(-9.98,5.75,-8.71,7.29),ridgeAlongY(-9.34,17.64,1.42),15.12),
  dormer(rect(-9.52,-.65,-8.20,.85),ridgeAlongY(-8.86,17.28,1.45),14.84),
  dormer(rect(10.43,5.05,11.67,6.53),ridgeAlongY(11.05,18.05,1.40),15.92),
  dormer(rect(10.76,.25,12.02,1.74),ridgeAlongY(11.39,17.38,1.38),15.03),
  ...[-7.50,-3.04,8.74,13.07].map(y => dormer(rect(8.12,y-.64,9.52,y+.64),
    ridgeAlongX(y,18.22,1.39),15.33)),
];

function buttress([x,y],[nx,ny],width,depth,top) {
  const edge = (d,h) => [-width/2,width/2].map(w=>[x+nx*d-ny*w,y+ny*d+nx*w,h]);
  return hull([...edge(-.32,base),...edge(depth,base),...edge(depth,z(top-depth-.32)),...edge(-.32,z(top))]);
}
const masonry = [
  buttress([-21.62,1.16],[-1,0],.73,.28,18.15),buttress([-21.62,5.49],[-1,0],.72,.28,18.22),
  buttress([-20.66,.26],[0,-1],.72,.26,17.96),buttress([-16.04,.26],[0,-1],.72,.26,17.96),
  buttress([-20.66,6.42],[0,1],.72,.27,17.91),buttress([-16.04,6.42],[0,1],.72,.26,17.91),
  buttress([2.43,17.35],[0,1],.80,.42,12.65),buttress([10.67,17.35],[0,1],.84,.49,13.50),
  buttress([2.28,-10.84],[0,-1],.87,.42,12.52),buttress([10.57,-10.84],[0,-1],.85,.45,13.38),
  buttress([10.96,15.77],[1,0],.81,.74,12.58),
  buttress([18.52,6.96],[.39,.92],.74,.47,12.75),
  buttress([20.42,3.11],[1,0],.76,.36,12.55),
  buttress([19.76,1.00],[.85,-.52],.69,.36,12.62),
  buttress([16.08,-1.84],[0,-1],.73,.43,11.88),
];
for (const x of [-14.04,-10.35,-6.64,-2.72]) {
  masonry.push(buttress([x,11.86],[0,1],.66,.32,7.59));
  if(x < -4) masonry.push(buttress([x,-5.52],[0,-1],.72,.39,7.81));
}

function pointedNiche([x,y],[nx,ny],width,sill,apex,depth,crownHeight) {
  const r = width/2;
  const rim = (d,drop) => [[-r,sill],[r,sill],[r,apex-crownHeight-drop],
    [.63*r,apex-.36*crownHeight-drop],[0,apex-drop],[-.63*r,apex-.36*crownHeight-drop],[-r,apex-crownHeight-drop],
  ].map(([w,h]) => [x+nx*d-ny*w,y+ny*d+nx*w,z(h)]);
  return hull([...rim(.36,-.44),...rim(0,0),...rim(-depth,1.27*depth)]);
}
const west = [-1,0], east = [1,0], north = [0,1], south = [0,-1];
const niches = [
  pointedNiche([-21.62,towerY],west,2.13,1.05,5.50,.50,1.64),
  pointedNiche([-21.62,towerY],west,2.32,7.32,12.85,.45,1.63),
  pointedNiche([-21.62,2.27],west,1.53,13.03,19.65,.30,1.10),
  pointedNiche([-21.62,4.40],west,1.53,13.03,19.65,.30,1.10),
  pointedNiche([-18.58,-1.45],south,.65,13.50,15.58,.27,.54),
  pointedNiche([-19.58,-.89],[-.72,-.70],.60,13.51,15.44,.24,.52),
  pointedNiche([-17.72,-.95],[.77,-.64],.61,13.54,15.44,.25,.52),
  pointedNiche([towerX,6.42],north,2.21,6.95,15.14,.45,1.50),
  pointedNiche([6.36,17.35],north,3.07,6.37,15.63,.66,1.92),
  pointedNiche([6.36,-10.84],south,3.02,6.29,15.66,.64,1.88),
  pointedNiche([6.30,18.70],north,1.67,.96,3.87,.44,.67),
  pointedNiche([6.03,-12.29],south,1.72,.96,3.91,.44,.64),
  pointedNiche([15.73,10.31],[.92,.39],1.09,3.40,6.55,.29,.71),
  pointedNiche([20.49,3.99],[1,0],1.51,5.71,12.42,.37,1.12),
  pointedNiche([19.59,5.86],[.84,.54],1.53,5.72,12.75,.41,1.17),
  pointedNiche([19.67,1.09],[.86,-.51],1.52,5.74,12.50,.40,1.16),
  pointedNiche([17.94,7.06],[.39,.92],1.35,5.75,12.63,.40,1.08),
  pointedNiche([17.96,-1.76],[.74,-.67],1.42,5.75,12.66,.40,1.13),
];
for (const f of [[-21.62,towerY,...west],[-15.16,towerY,...east],[towerX,6.42,...north],[towerX,.26,...south]]) {
  const [x,y,nx,ny] = f;
  for (const w of [-.80,.80]) {
    niches.push(pointedNiche([x-ny*w,y+nx*w],[nx,ny],1.11,21.87,25.18,.57,.90));
  }
}
for (const x of [-13.65,-9.98,-6.30,-2.61]) {
  niches.push(pointedNiche([x,7.53],north,1.31,10.48,13.83,.40,.71));
  niches.push(pointedNiche([x,-1.05],south,1.31,10.47,13.83,.40,.71));
}
for (const x of [-15.71,-12.18,-8.50,-4.75]) {
  niches.push(pointedNiche([x,11.86],north,1.29,2.80,6.78,.41,.81));
}
for (const x of [-14.81,-11.90,-8.26,-4.15]) {
  niches.push(pointedNiche([x,-5.30],south,1.21,3.51,6.84,.58,.75));
}
for (const y of [-7.47,-3.87,10.55,13.99]) {
  niches.push(pointedNiche([10.96,y],east,1.52,5.60,12.63,.45,1.15));
}
for (const x of [13.49,16.46,20.06]) {
  niches.push(pointedNiche([x,-12.70],south,1.14,2.19,5.28,.37,.75));
}
for (const y of [-10.80,-7.62,-4.73]) {
  niches.push(pointedNiche([22.60,y],east,1.13,2.32,5.15,.39,.69));
}

const church = union([nave,transept,choir,northAisle,northwestBay,southAisle,northTranseptAisle,
  southTranseptAisle,northeastChapel,vestryCourt,vestryEast,vestrySouth,choirAnnex,southwestAnnex,
  southwestVestibule,northVestibule,tower,cornice,spireApron,spire,stairTurret,...dormers,...masonry]).subtract(union(niches)).simplify(.003);
const overhangs = downFaces(church,base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length > 0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}

const bag = "NL.IMBAG.Pand.0851100000005602";
await writeLandmark({
  slug, base, nodes: [["building:kerk",church]],
  catalog: {
    name: "Sint-Georgiuskerk", origin, xAxis: [1,0], groundOffsetMetres: 0,
    groundSamplePoints: [[-24,4],[-20,10],[-14,13],[-3,14],[1,19],[7,20],[13,15],
      [17,11],[22,4],[24,-9],[5,-14],[-7,-13],[-17,-8],[-22,-3]],
    replacesBuildings: [bag],
    description: "Neogotische kruisbasiliek in Kruisland met vierkante westtoren, naaldspits, lage zijbeuken, veelhoekig koor en sacristie.",
    realWorld: {groundNapM:groundNap,naveRidgeNapM:naveRidge,transeptRidgeNapM:crossRidge,
      towerCorniceNapM:27.48,towerTipNapM:spireTip,towerCentreLocalMetres:[towerX,towerY]},
    sources: [
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://sintannaparochie.com/h-georgius/",
      "https://reliwiki.nl/index.php/Kruisland,_Langeweg_2_-_Georgius",
      "https://commons.wikimedia.org/wiki/Category:Sint-Gregoriuskerk_(Kruisland)",
      "https://www.breda-en-omgeving.nl/fotos-kruisland-deel-1.htm",
      "https://www.breda-en-omgeving.nl/fotos-kruisland-deel-2.htm",
    ],
  },
});
