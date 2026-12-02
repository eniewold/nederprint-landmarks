import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "heilige-antonius-van-paduakerk-heusden";
const origin = [181199,377238];
const angle = -8.63 * Math.PI / 180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 26.64;
const base = -.40;
const z = (nap) => nap-groundNap;

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,bottom,z(59)));
}
const ridgeAlongX = (y,h,south,north=south) => [[0,south,h-south*y],[0,-north,h+north*y]];
const ridgeAlongY = (x,h,west,east=west) => [[west,0,h-west*x],[-east,0,h+east*x]];
function loft(sections) {
  return hull(sections.flatMap(([ring,height]) => ring3(ring,z(height))));
}
function hipFacets(outline, tip, tipNap, eaveNap) {
  return outline.map(([x0,y0],i) => {
    const [x1,y1] = outline[(i+1)%outline.length];
    const nx = y0-y1, ny = x1-x0;
    const factor = (tipNap-eaveNap)/(nx*(tip[0]-x0)+ny*(tip[1]-y0));
    return [factor*nx,factor*ny,eaveNap-factor*(nx*x0+ny*y0)];
  });
}

// Hoofdvolumes vanaf de apsis aan de westzijde tot de oostelijke voorgevel.
const ridgeY = .27;
const naveRidge = 40.62;
const naveRoof = ridgeAlongX(ridgeY,naveRidge,1.015,1.045);
const nave = roofed([
  [1.50,-5.02],[15.55,-5.50],[15.74,-3.04],[16.00,-.84],[16.00,1.31],
  [15.66,2.68],[15.29,5.72],[1.60,5.72],
],naveRoof);
const westMain = roofed([
  [-13.39,-4.37],[-8.25,-6.02],[-.50,-5.07],[-.44,6.20],[-7.91,6.77],
  [-13.39,5.40],[-15.32,2.00],[-15.31,-1.40],
], [...naveRoof,[1.22,0,54.14],[.66,.57,45.55],[.66,-.59,45.83]]);

// Twee kleine daklichten op de zuidhelling, als ondiep rechthoekig reliëf.
const roofLights = [-9.20,12.06].map(x => roofed(rect(x-.51,-4.75,x+.51,-3.47),
  [[0,1.015,naveRidge-1.015*ridgeY+.23]],z(34.62)));
// De brede, afgeschuinde viering draagt een tentdak. De twee ondiepe
// transepttopgevels hebben eigen zadeldaken die daarin aansluiten.
const crossingFoot = [[-7.91,-6.02],[-4.24,-7.76],[6.26,-8.18],[9.55,-5.04],
  [9.56,5.72],[6.65,8.74],[-3.85,8.75],[-7.91,6.77]];
const crossingRidge = 42.50;
const rider = [1.50,.46];
const crossing = roofed(crossingFoot,hipFacets(crossingFoot,rider,crossingRidge,34.87));
const transeptRidge = 39.05;
const southEnd = roofed(rect(-.53,-8.16,3.88,-3.79),ridgeAlongY(1.48,transeptRidge,1.67));
const northEnd = roofed(rect(-.84,4.90,3.68,8.76),ridgeAlongY(1.45,transeptRidge,1.64));
const northTranseptProw = roofed(rect(-.62,8.57,2.31,9.52),ridgeAlongY(1.45,transeptRidge,1.64));

// Onder het kleine zadeldak ligt het portaal. De twee ronde voorkapellen
// grijpen met hun ingedraaide polygonen aan op het schip.
const portal = roofed(rect(15.32,-1.60,17.74,2.00),ridgeAlongX(.21,31.18,.79));
const chapelNorth = [[14.73,2.47],[16.91,2.80],[17.71,3.63],[17.73,4.87],[16.87,5.72],[15.10,5.72]];
const chapelSouth = [[15.13,-5.50],[16.12,-5.34],[16.87,-5.20],[17.78,-4.39],[17.77,-3.13],
  [16.91,-2.34],[14.78,-2.27]];
const eastChapelNorth = roofed(chapelNorth,hipFacets(chapelNorth,[15.91,4.32],32.89,29.77));
const eastChapelSouth = roofed(chapelSouth,hipFacets(chapelSouth,[15.93,-3.80],32.82,29.71));

// Platte achteraanbouwen met verschillende dakhoogtes op dezelfde BAG-voetafdruk.
const northAnnex = prism([
  [-19.92,10.28],[-19.90,5.28],[-18.95,5.27],[-14.99,5.27],
  [-13.20,4.71],[-8.99,4.65],[-6.24,6.19],[-5.46,8.75],[-6.69,8.75],[-6.69,10.24],
],base,z(30.40));
const northwestLow = prism([[-18.92,2.97],[-16.63,2.35],[-15.22,1.96],[-13.43,5.31],[-18.95,5.29]],base,z(29.72));
const southAnnex = prism([[-13.37,-11.22],[-6.53,-11.01],[-5.62,-10.98],[-5.67,-7.70],
  [-6.87,-5.37],[-8.27,-5.75],[-12.32,-4.46],[-13.39,-4.34]],base,z(30.36));
const southServiceRoom = prism([[-5.62,-13.15],[-.48,-13.18],[-.52,-8.15],[-.34,-8.15],
  [-.91,-7.32],[-3.02,-7.16],[-6.34,-6.58],[-6.53,-8.45],[-6.53,-11.01],[-5.65,-10.98]],base,z(29.80));

// Achtkante lantaarn boven een verjongende voet. Blinde galmnissen houden
// een dragende kern van ruim een millimeter op schaal 1:1000 over.
const lanternFoot = circle(rider,1.64,8,Math.PI/8);
const drum = circle(rider,.91,8,Math.PI/8);
const crown = circle(rider,1.06,8,Math.PI/8);
const riderTip = 54.10;
const lantern = union([
  loft([[lanternFoot,40.93],[lanternFoot,42.22],[drum,43.04]]),
  prism(drum,z(42.90),z(46.43)),
  loft([[drum,46.10],[crown,46.34],[crown,46.49]]),
  hull([...ring3(crown,z(46.46)),[...rider,z(riderTip)]]),
]);

function buttress([x,y],[nx,ny],width,depth,top) {
  const ring = (d,h) => [-width/2,width/2].map(w=>[x+nx*d-ny*w,y+ny*d+nx*w,h]);
  return hull([...ring(-.34,base),...ring(depth,base),...ring(depth,z(top-.60)),...ring(-.34,z(top))]);
}
const masonry = [
  buttress([15.20,5.10],[1,0],.93,.36,36.57),
  buttress([15.42,-4.89],[1,0],.94,.39,36.72),
  buttress([3.68,8.75],[0,1],.96,.28,35.42),
  buttress([-.86,8.75],[0,1],.92,.34,35.42),
  buttress([-.51,-8.12],[0,-1],.94,.31,35.28),
  buttress([3.84,-8.14],[0,-1],.95,.28,35.40),
];

function pointedNiche([x,y],[nx,ny],width,sill,apex,depth,crownHeight) {
  const radius = width/2;
  const rim = (d,drop) => [[-radius,sill],[radius,sill],
    [radius,apex-crownHeight-drop],[.61*radius,apex-.36*crownHeight-drop],
    [0,apex-drop],[-.61*radius,apex-.36*crownHeight-drop],[-radius,apex-crownHeight-drop],
  ].map(([w,h]) => [x+nx*d-ny*w,y+ny*d+nx*w,z(h)]);
  return hull([...rim(.21,-.26),...rim(0,0),...rim(-depth,1.23*depth)]);
}
function clockNiche() {
  const rim = (d,r) => circle([ridgeY,39.05],r,22).map(([v,h])=>[16.0+d,v,z(h)]);
  return hull([...rim(.18,.70),...rim(0,.60),...rim(-.28,.25)]);
}
const east = [1,0];
const niches = [
  pointedNiche([17.74,.21],east,1.98,26.99,30.14,.47,1.07),
  pointedNiche([15.84,.26],east,3.14,31.84,37.46,.65,1.53),
  pointedNiche([15.59,2.94],east,.86,31.17,36.70,.30,.71),
  pointedNiche([15.63,-2.57],east,.86,31.15,36.64,.30,.71),
  pointedNiche([17.69,4.12],east,.91,27.80,29.31,.27,.39),
  pointedNiche([17.75,-3.80],east,.91,27.78,29.32,.27,.39),
  pointedNiche([1.37,9.52],[0,1],1.61,30.13,36.50,.38,.96),
  pointedNiche([1.48,-8.16],[0,-1],1.61,30.12,36.92,.38,.96),
  pointedNiche([-15.30,.26],[-1,0],1.38,29.49,34.62,.35,.92),
  pointedNiche([-5.89,-6.98],[-.428,-.904],1.22,31.09,34.38,.33,.79),
  clockNiche(),
];
for (const [i,v] of [-3.84,-2.97,-2.10,-1.19,1.68,2.53,3.42,4.18].entries()) {
  const at = v<-1.8 ? 15.57 : v>1.8 ? 15.63 : 16.00;
  const apex = 40.08-1.08*Math.abs(v-ridgeY);
  niches.push(pointedNiche([at,v],east,i===3||i===4 ? .71 : .60,apex-.98,apex,.21,.33));
}
for (const x of [11.25,13.43]) {
  niches.push(pointedNiche([x,5.72],[0,1],1.16,30.09,34.00,.31,.73));
  if (x>8) niches.push(pointedNiche([x,-5.27],[0,-1],1.16,30.10,33.96,.45,.72));
}
for (const x of [-10.99,-7.93]) {
  niches.push(pointedNiche([x,-11.15],[0,-1],1.13,27.61,29.85,.30,.61));
  niches.push(pointedNiche([x,10.25],[0,1],1.13,27.63,29.86,.31,.60));
}
for (const [x,v,dir] of [[-2.37,8.75,1],[4.98,8.75,1],[-2.43,-8.04,-1],[4.98,-8.18,-1]]) {
  niches.push(pointedNiche([x,v],[0,dir],1.02,30.89,34.24,.32,.78));
}
for (let i=0;i<8;i++) {
  const a = i*Math.PI/4;
  const nx = Math.cos(a), ny = Math.sin(a), r = .91*Math.cos(Math.PI/8);
  niches.push(pointedNiche([rider[0]+r*nx,rider[1]+r*ny],[nx,ny],.39,43.54,45.85,.20,.25));
}
const church = union([nave,westMain,crossing,southEnd,northEnd,northTranseptProw,portal,eastChapelNorth,
  eastChapelSouth,northAnnex,northwestLow,southAnnex,southServiceRoom,lantern,...masonry,...roofLights])
  .subtract(union(niches)).simplify(.003);
const overhangs = downFaces(church,base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length > 0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}

const bag = "NL.IMBAG.Pand.0743100000002037";
await writeLandmark({
  slug, base, nodes: [["building:kerk",church]],
  catalog: {
    name: "Heilige Antonius van Paduakerk",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-20,2],[-21,9],[-10,11],[-3,11],[4,10],[10,8],[18,7],[20,0],[16,-7],[-4,-14],[-16,-5]],
    replacesBuildings: [bag],
    description: "Neogotische kruiskerk in Heusden bij Asten, met centrale achtkante dakruiter, oostelijk portaal tussen twee kleine kapellen en lage achteraanbouwen.",
    realWorld: {groundNapM:groundNap,naveRidgeNapM:naveRidge,crossingRoofNapM:crossingRidge,transeptRidgeNapM:transeptRidge,riderTipNapM:riderTip},
    sources: [
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/heilige-antonius-van-paduakerk-5/",
      "https://commons.wikimedia.org/wiki/Category:Heilige_Antonius_van_Padua_kerk_(Heusden)",
      "https://www.openmonumentendag.nl/monument/rk-kerk-h-antonius-van-padua-3/",
      "https://www.rkfranciscus.nl/?ids=geschiedenis&p=info",
    ],
  },
});
