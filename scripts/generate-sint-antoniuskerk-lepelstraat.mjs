import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "sint-antoniuskerk-lepelstraat";
const origin = [77952,396208];
const angle = 120.55*Math.PI/180;
const xAxis = [Math.cos(angle),Math.sin(angle)];
const groundNap = 5.50;
const base = -.50;
const z = (nap) => nap-groundNap;

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid,[a,b,c]) => {
    const n = Math.hypot(a,b,1);
    return solid.trimByPlane([a/n,b/n,-1/n],-z(c)/n);
  },prism(outline,bottom,z(29)));
}
const ridgeAlongX = (y,h,south,north=south) => [[0,south,h-south*y],[0,-north,h+north*y]];
const ridgeAlongY = (x,h,west,east=west) => [[west,0,h-west*x],[-east,0,h+east*x]];
const box = (x0,y0,x1,y1,h) => prism(rect(x0,y0,x1,y1),base,z(h));

// De huidige basiliek heeft een breed voorportaal, een lang zadeldak
// en zijbeuken onder twee langgerekte lessenaarsdaken.
const naveRidge = 24.03;
const naveRoof = ridgeAlongX(.98,naveRidge,.806,.785);
const nave = roofed(rect(-20.87,-4.00,24.04,6.25),naveRoof);
const frontFoot = rect(-21.41,-4.02,-20.56,6.24);
const frontGable = roofed(frontFoot,naveRoof.map(([a,b,c])=>[a,b,c+.12]));
const frontCornice = hull([
  ...ring3(rect(-21.29,-3.96,-20.65,6.18),z(19.71)),
  ...ring3(rect(-21.48,-4.17,-20.63,6.37),z(20.00)),
  ...ring3(rect(-21.48,-4.17,-20.63,6.37),z(20.19)),
]);
const entry = roofed([[-25.42,-9.34],[-20.54,-9.35],[-20.54,11.63],[-25.33,11.65]],
  [[.609,0,25.86]]);
const entryEave = hull([
  ...ring3(rect(-25.26,-9.25,-25.03,11.56),z(9.78)),
  ...ring3(rect(-25.48,-9.46,-25.00,11.76),z(10.06)),
  ...ring3(rect(-25.48,-9.46,-25.00,11.76),z(10.29)),
]);
const northAisle = roofed([
  [-20.94,-3.72],[23.97,-3.72],[24.33,-8.40],[17.08,-8.48],[-3.16,-8.40],
  [-3.16,-8.94],[-15.98,-8.94],[-19.92,-8.89],[-20.43,-9.36],[-20.92,-9.36],
],[[0,.542,18.19]]);
const southAisle = roofed([
  [-20.98,5.91],[23.15,5.89],[23.14,10.76],[8.14,10.76],[8.07,11.37],[-6.50,11.23],
  [-6.51,10.82],[-20.09,10.79],[-20.07,11.62],[-20.98,11.64],
],[[0,-.526,19.09]]);

// De kap van het halfronde koor loopt vanaf de hoge muur tegen het schip
// terug naar één gebogen gootlijn.
const apseCentre = [23.67,.88];
const apseRadii = [4.41,4.63];
function apseAt(t) {
  return [apseCentre[0]+apseRadii[0]*Math.cos(t),apseCentre[1]+apseRadii[1]*Math.sin(t)];
}
const apseCurve = Array.from({length:19},(_,i)=>apseAt((i/18-.5)*Math.PI));
const apseFoot = [[23.34,-3.75],...apseCurve,[23.34,5.51]];
const apseRoof = apseCurve.slice(0,-1).map(([x0,y0],i) => {
  const [x1,y1] = apseCurve[i+1];
  const nx = y0-y1, ny = x1-x0;
  const factor = (19.19-16.04)/(nx*(24.01-x0)+ny*(.94-y0));
  return [factor*nx,factor*ny,16.04-factor*(nx*x0+ny*y0)];
});
const apse = roofed(apseFoot,apseRoof);

const northAnnex = box(-12.97,-17.28,-3.16,-8.25,9.00);
const southAnnex = prism([
  [-6.46,10.74],[8.09,10.73],[8.09,11.36],[7.67,11.37],[7.67,11.88],[3.49,11.89],
  [3.49,15.17],[-6.45,15.19],
],base,z(9.12));
const entrySideRoom = box(-20.43,-11.33,-15.99,-8.80,8.06);
const sacristyRidge = 12.46;
const sacristy = roofed([
  [17.05,-15.82],[22.71,-15.87],[22.78,-8.21],[17.09,-8.25],
], ridgeAlongY(19.97,sacristyRidge,.72,.69));

// De twee kleine dakopbouwen bij het koor raken de onderliggende daken ruim.
const southDormer = roofed(rect(16.36,4.67,18.82,6.40),ridgeAlongY(17.59,24.29,1.04),z(14.55));
const northDormer = roofed(rect(16.28,-5.30,18.86,-2.16),ridgeAlongY(17.57,24.28,1.03),z(13.45));

function buttress([x,y],[nx,ny],width,depth,top) {
  const ring = (d,h) => [-width/2,width/2].map(w=>[x+nx*d-ny*w,y+ny*d+nx*w,h]);
  return hull([...ring(-.32,base),...ring(depth,base),
    ...ring(depth,z(top-depth-.37)),...ring(-.32,z(top))]);
}
const masonry = [];
for (const x of [-18.25,-13.68,-9.02,-4.38,.26,4.87,9.51,14.18,18.82]) {
  masonry.push(buttress([x,6.25],[0,1],.91,.37,19.85),buttress([x,-4.00],[0,-1],.91,.38,19.88));
}
for (const x of [-16.90,-12.24,-7.62,-2.98,1.64,6.27,10.93,15.56,20.18]) {
  masonry.push(buttress([x,10.76],[0,1],.91,.32,13.00),buttress([x,-8.46],[0,-1],.91,.40,12.95));
}
for (const a of [-80,-54,-27,0,27,54,80]) {
  const t = a*Math.PI/180;
  const norm = [Math.cos(t),Math.sin(t)];
  masonry.push(buttress(apseAt(t),norm,.91,.38,16.08));
}

// De galerij blijft leesbaar door drie diepe nissen met een ronde boog.
// De binnenbovenkant loopt af zodat de boog volledig zonder steun print.
function arch([x,y],[nx,ny],width,sill,apex,depth) {
  const r = width/2;
  const spring = apex-r;
  const ring = (d,drop) => [[-r,sill],[r,sill],
    ...Array.from({length:13},(_,i)=>[r*Math.cos(i*Math.PI/12),spring+r*Math.sin(i*Math.PI/12)-drop]),
  ].map(([w,h])=>[x+nx*d-ny*w,y+ny*d+nx*w,z(h)]);
  return hull([...ring(.41,-.49),...ring(0,0),...ring(-depth,1.19*depth)]);
}
function circularNiche([x,y],centreNap,radius,depth) {
  const ring = (d,r) => circle([y,centreNap],r,32).map(([v,h])=>[x-d,v,z(h)]);
  return hull([...ring(.31,radius+.15),...ring(0,radius),...ring(-depth,radius-1.23*depth)]);
}
const west = [-1,0], east = [1,0], north = [0,-1], south = [0,1];
const niches = [
  circularNiche([-21.41,1.05],16.87,2.18,.54),
  circularNiche([-21.41,1.05],21.48,.67,.23),
  ...[-2.65,1.09,4.83].map(y => arch([-25.34,y],west,2.79,5.55,9.13,1.95)),
];
for (const y of [-7.58,-6.37,8.54,9.75]) niches.push(arch([-25.38,y],west,.87,6.34,8.19,.25));
for (const x of [-23.70,-22.30]) {
  niches.push(arch([x,11.64],south,.88,6.37,8.17,.25),arch([x,-9.35],north,.88,6.37,8.17,.25));
}
for (const x of [-16.03,-11.35,-6.72,-2.10,2.54,7.19,11.82,16.47,21.03]) {
  niches.push(arch([x,6.25],south,1.63,16.24,19.27,.38), arch([x,-4],north,1.63,16.24,19.27,.38));
}
for (const x of [-18.65,-14.60,-9.93,-5.32,-.64,3.98,8.61,13.25,17.90,21.83]) {
  const aboveAnnex = x > -6.51 && x < 8.10;
  niches.push(arch([x,aboveAnnex ? 11.26 : 10.77],south,1.68,aboveAnnex ? 9.77 : 8.59,12.59,.41));
  const y = x < -3.2 ? -8.97 : -8.46;
  niches.push(arch([x,y],north,1.68,8.60,12.48,.45));
}
for (const a of [-67,-40,-13,13,40,67]) {
  const t = a*Math.PI/180;
  const [x,y] = apseAt(t);
  niches.push(arch([x,y],[Math.cos(t),Math.sin(t)],1.30,8.36,15.27,.47));
}
for (const x of [-10.60,-6.04]) niches.push(arch([x,-17.26],north,1.10,6.63,8.39,.33));
for (const x of [-4.70,-.85,1.57]) niches.push(arch([x,15.18],south,1.10,6.65,8.49,.33));
for (const y of [-13.84,-11.15]) niches.push(arch([22.74,y],east,1.09,7.13,9.70,.29));
const church = union([nave,frontGable,frontCornice,entry,entryEave,northAisle,southAisle,apse,
  northAnnex,southAnnex,entrySideRoom,sacristy,northDormer,southDormer,...masonry])
  .subtract(union(niches)).simplify(.003);
const overhangs = downFaces(church,base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length > 0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}

const bag = "NL.IMBAG.Pand.0748100000000406";
await writeLandmark({
  slug, base, nodes: [["building:kerk",church]],
  catalog: {
    name: "Sint-Antoniuskerk", origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-27,0],[-22,13],[-12,13],[-7,16],[4,16],[12,12],[22,12],
      [27,8],[30,1],[27,-7],[-1,-13],[-7,-18],[-18,-13],[-24,-12]],
    replacesBuildings: [bag],
    description: "Driebeukige Sint-Antoniusbasiliek in Lepelstraat, met naoorlogse voorgevel, rond venster, drie portaalbogen en halfrond koor.",
    realWorld: {groundNapM:groundNap,naveRidgeNapM:naveRidge,apseRidgeNapM:19.19,
      entryRoofHighNapM:13.12,sacristyRidgeNapM:sacristyRidge},
    sources: [
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://sint-christoffel.nl/parochiekern-lepelstraat",
      "https://www.erfgoedroosendaal.nl/htmlpag/uitleg/lepelstraatkerkstraat053.pdf",
      "https://www.openmonumentendag.nl/monument/lepelstraat-antonius-van-padua-kerk/",
      "https://reliwiki.nl/index.php/Lepelstraat,_Kerkstraat_53_-_Antonius_van_Padua",
      "https://commons.wikimedia.org/wiki/Category:Sint-Antonius_van_Paduakerk_(Lepelstraat)",
    ],
  },
});
