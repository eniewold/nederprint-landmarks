import { circle, downFaces, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const slug = "kerk-van-de-heilige-antonius-van-padua-erp";
const origin = [168728, 399936];
const angle = .83 * Math.PI / 180;
const xAxis = [Math.cos(angle), Math.sin(angle)];
const groundNap = 11.20;
const base = -.40;
const z = (nap) => nap - groundNap;

function roofed(outline, planes, bottom = base) {
  return planes.reduce((solid, [a, b, c]) => {
    const n = Math.hypot(a, b, 1);
    return solid.trimByPlane([a / n, b / n, -1 / n], -z(c) / n);
  }, prism(outline, bottom, z(45)));
}
const ridgeAlongY = (x, h, west, east = west) => [[west, 0, h - west * x], [-east, 0, h + east * x]];
const ridgeAlongX = (y, h, south, north = south) => [[0, south, h - south * y], [0, -north, h + north * y]];
function hipFacets(arc, inside, eave, slope) {
  return arc.slice(1).map(([x1, y1], i) => {
    const [x0, y0] = arc[i];
    const distance = Math.hypot(x1-x0, y1-y0);
    let a = slope * (y0 - y1) / distance;
    let b = slope * (x1 - x0) / distance;
    if (a * (inside[0] - x0) + b * (inside[1] - y0) < 0) {
      a = -a;
      b = -b;
    }
    return [a, b, eave - a * x0 - b * y0];
  });
}
function loft(sections) {
  return hull(sections.flatMap(([ring, height]) => ring3(ring, z(height))));
}

// Langsschip en iets naar voren springende middenrisaliet aan de straat.
const naveRidge = 26.26;
const naveRoof = ridgeAlongY(.02, naveRidge, .990, .963);
const nave = roofed(rect(-5.41, -18.72, 5.47, 10.99), naveRoof);
const frontGable = roofed(rect(-2.23, -19.15, 2.26, -18.58), naveRoof);
const frontPortal = roofed(rect(-1.77, -19.55, 1.80, -19.01), ridgeAlongY(.02, 19.16, 1.17));

// Elke zijbeuk bestaat uit vier dwarskappen met kilgoten en geveltoppen.
const bays = [-10.10, -4.40, 1.28, 6.96];
const aisleRidge = 18.59;
const aisles = bays.flatMap((y, i) => {
  const south = i === 0 ? -12.56 : y - 2.85;
  const north = i === 3 ? 10.99 : y + 2.85;
  return [
    roofed(rect(5.23, south, 7.84, north), ridgeAlongX(y, aisleRidge, .724)),
    roofed(rect(-7.84, i === 0 ? -12.42 : south, -5.25, i === 3 ? 10.23 : north), ridgeAlongX(y, aisleRidge, .724)),
  ];
});
const baptismChapelFoot = [[-8.72,-16.96],[-5.28,-16.96],[-5.28,-12.39],[-8.67,-12.39],[-10.01,-13.73],[-10.01,-15.68]];
const baptismChapel = roofed(baptismChapelFoot, [...ridgeAlongX(-14.97,18.55,.965), [1.01,0,26.64]]);
const westAnnex = prism(rect(-8.80,-1.18,-7.64,4.14),base,z(14.14));

// Het lagere koor is rond gesloten en heeft een schild boven de ronding.
const choirRidge = 24.36;
const choirCentreY = 14.19;
const choirArc = Array.from({ length: 11 }, (_, i) => {
  const a = i * Math.PI / 10;
  return [4.23 * Math.cos(a), choirCentreY + 4.23 * Math.sin(a)];
});
const choir = roofed([[-4.23,10.86],[4.23,10.86],...choirArc], [
  ...ridgeAlongY(0, choirRidge, 1.00),
  ...hipFacets(choirArc,[0,13.55],19.86,.995),
]);
// Lage ronde zijkapel vanuit de noordwestelijke dwarskap.
const sideChapelArc = Array.from({ length: 9 }, (_, i) => {
  const a = i * Math.PI / 8;
  return [-5.71 + 1.30 * Math.cos(a), 10.29 + 1.33 * Math.sin(a)];
});
const sideChapel = roofed([[-7.02,9.78],[-4.42,9.78],...sideChapelArc], [[0,-.725,23.61]]);
const vestry = roofed([[3.71,10.66],[9.03,10.66],[9.06,16.10],[3.93,16.14]], [[0,-.012,15.78]]);
const vestryLink = prism(rect(7.59,8.07,9.02,11.02),base,z(14.96));

// Acht dakdriehoeken tussen de vier hoekdalen en de vier gemetselde
// spitsgevels. De 3D BAG-reconstructie van het pand mist deze kap en de schacht.
const tower = [7.23,-14.75];
const shaft = rect(5.25,-16.95,9.22,-12.56);
const towerEave = 25.07;
const towerGable = 31.52;
const towerTip = 39.38;
const [x0,y0] = shaft[0];
const [x1,y1] = shaft[2];
const towerOutline = [[x0,y0],[tower[0],y0],[x1,y0],[x1,tower[1]],
  [x1,y1],[tower[0],y1],[x0,y1],[x0,tower[1]]];
const spire = towerOutline.map((at, i) => {
  const next = towerOutline[(i+1) % towerOutline.length];
  return hull([
    ...ring3([tower,at,next],z(towerEave-.15)),
    [...tower,z(towerTip)], [...at,z(i%2 === 0 ? towerEave : towerGable)],
    [...next,z(i%2 === 0 ? towerGable : towerEave)],
  ]);
});
const bellTower = prism(shaft,base,z(towerEave+.04));
const towerCornice = loft([[shaft,22.94],[rect(5.10,-17.10,9.37,-12.41),23.17],
  [rect(5.10,-17.10,9.37,-12.41),23.27],[shaft,23.42]]);
const towerGableBase = loft([[shaft,24.83],[rect(5.12,-17.08,9.35,-12.43),25.03],
  [rect(5.12,-17.08,9.35,-12.43),25.12],[shaft,25.25]]);

// Rondbogige kapjes boven het hoofdvlak, op de zichtbare posities in de ortho.
// De langsranden liggen binnen het dakvlak en de voorzijde heeft een boogprofiel.
function dormer(xMin,xMax,y) {
  const profile = [[-.55,23.38],[-.40,23.72],[-.23,23.88],[0,23.94],[.23,23.88],[.40,23.72],[.55,23.38]];
  const planes = profile.slice(1).map(([v1,h1], i) => {
    const [v0,h0] = profile[i];
    const slope = (h1-h0)/(v1-v0);
    return [0,slope,h0-slope*(y+v0)];
  });
  return roofed(rect(xMin,y-.55,xMax,y+.55),planes,z(22.40));
}
const dormers = [
  ...[-12.20,-6.50,-.76,4.90].map((y) => dormer(2.42,3.54,y)),
  ...[-6.13,-.54].map((y) => dormer(-3.55,-2.42,y)),
];
// Licht uitstekende muurdammen dragen vanaf de voet en verjongen naar boven.
function pier([x,y], [nx,ny], width, projection, top) {
  const section = (d,h) => [-width/2,width/2].map((w) => [x+nx*d-ny*w,y+ny*d+nx*w,h]);
  return hull([...section(-.16,base),...section(projection,base),
    ...section(projection,z(top-.54)),...section(-.16,z(top))]);
}
const buttresses = [];
for (const y of [-7.26,-1.57,4.12,9.79]) {
  if (y !== -1.57) buttresses.push(pier([-7.84,y],[-1,0],.89,.23,16.96));
  if (y <= 4.12) buttresses.push(pier([7.84,y],[1,0],.89,.22,16.91));
}
for (const i of [1.5,3.5,5.5,7.5,9.5]) {
  const a = Math.PI*i/10;
  const nx = Math.cos(a), ny = Math.sin(a);
  buttresses.push(pier([4.13*nx,choirCentreY+4.13*ny],[nx,ny],.83,.24,19.7));
}

// Gevelopeningen zijn blinde nissen met een aflopend gewelf.
function recess([x,y],[nx,ny],width,sill,apex,depth,crown) {
  const r = width/2;
  const rim = (d,drop) => {
    const arch = Array.from({length:11},(_,i) => {
      const a = Math.PI*i/10;
      return [r*Math.cos(a),apex - crown*(1-Math.sin(a))-drop];
    });
    return [[-r,sill],[r,sill],...arch].map(([w,h]) => [x+nx*d-ny*w,y+ny*d+nx*w,z(h)]);
  };
  return hull([...rim(.18,-.22),...rim(0,0),...rim(-depth,1.22*depth)]);
}
function roundRecess([x,y],[nx,ny],height,r,depth) {
  const rim = (d,rad) => circle([0,height],rad,20).map(([w,h]) => [x+nx*d-ny*w,y+ny*d+nx*w,z(h)]);
  return hull([...rim(.13,r+.13),...rim(0,r),...rim(-depth,r-1.20*depth)]);
}
const south = [0,-1];
const niches = [
  recess([.02,-19.55],south,2.52,11.69,16.45,.62,1.21),
  recess([.02,-19.15],south,.94,19.39,23.32,.37,.45),
  recess([1.37,-19.15],south,.9,19.39,22.36,.32,.44),
  recess([-1.33,-19.15],south,.9,19.39,22.36,.32,.44),
  recess([-3.77,-18.72],south,.88,13.60,16.85,.30,.39),
  recess([3.80,-18.72],south,.88,13.60,16.85,.30,.39),
  recess([7.23,-16.95],south,1.35,11.65,15.06,.35,.55),
  recess([7.23,-16.95],south,1.03,16.89,22.71,.32,.49),
  recess([9.22,-14.75],[1,0],1.00,16.88,22.71,.31,.47),
  recess([-10.00,-14.66],[-1,0],.92,12.76,15.96,.29,.45),
  recess([9.04,13.76],[1,0],.94,12.14,14.61,.28,.40),
];
for (const [at,normal] of [
  [[tower[0],y0],south], [[tower[0],y1],[0,1]], [[x0,tower[1]],[-1,0]], [[x1,tower[1]],[1,0]],
]) {
  const move = (offset) => [at[0]-normal[1]*offset,at[1]+normal[0]*offset];
  for (const w of [-1.34,-.67,0,.67,1.34]) niches.push(recess(move(w),normal,.39,23.46,24.85,.13,.22));
  for (const w of [-.78,0,.78]) niches.push(recess(move(w),normal,.54,25.42,w === 0 ? 28.30 : 27.41,.24,.18));
  niches.push(roundRecess(at,normal,28.46,.57,.17));
}
for (const [nx,roofSide,lowerSide] of [[-1,-5.41,-7.84],[1,5.47,7.84]]) {
  for (const [i,y] of bays.entries()) {
    niches.push(recess([lowerSide,y],[nx,0],1.20,13.15,16.98,.33,.57));
    for (const dy of [-1.26,0,1.26]) {
      niches.push(recess([roofSide,y+dy],[nx,0],.81,18.88,20.49,.31,.36));
    }
    if (i===3 && nx===1) niches.push(recess([lowerSide,8.94],[nx,0],.87,12.16,15.32,.31,.43));
  }
}
for (const i of [0,2,4,6,8]) {
  const a = Math.PI*(i+.5)/10;
  const nx = Math.cos(a), ny = Math.sin(a), r = 4.23*Math.cos(Math.PI/20);
  niches.push(recess([r*nx,choirCentreY+r*ny],[nx,ny],.98,15.42,18.61,.32,.47));
}

const church = union([nave,frontGable,frontPortal,...aisles,baptismChapel,westAnnex,
  choir,sideChapel,vestry,vestryLink,bellTower,...spire,towerCornice,towerGableBase,...dormers,...buttresses])
  .subtract(union(niches)).simplify(.003);
const overhangs = downFaces(church,base);
if (church.status() !== "NoError" || church.decompose().length !== 1 || church.genus() !== 0 || overhangs.length > 0) {
  throw new Error(`Printcontrole: ${church.status()}, ${church.decompose().length} delen, genus ${church.genus()}, overhang ${JSON.stringify(overhangs)}`);
}
const bag = "NL.IMBAG.Pand.0860100001390929";
await writeLandmark({
  slug, base, nodes: [["building:kerk", church]],
  catalog: {
    name: "Kerk van de Heilige Antonius van Padua",
    origin, xAxis, groundOffsetMetres: 0,
    groundSamplePoints: [[-8.5,8],[-8.5,-5],[-10.8,-15],[-5,-20.3],[0,-21],[6,-20],[10.6,-17],[10,-7],[10,2],[3,19],[-6,14]],
    replacesBuildings: [bag],
    description: "Antonius van Paduakerk in Keldonk (Erp), met vier daktraveeën per zijbeuk, rond koor en toren met vier spitsgevels. +Y loopt van de Morgenstraat naar het koor.",
    realWorld: {groundNapM:groundNap,naveRidgeNapM:naveRidge,aisleRidgeNapM:aisleRidge,choirRidgeNapM:choirRidge,towerRoofTipNapM:towerTip},
    sources: [
      `https://api.3dbag.nl/collections/pand/items/${bag}`,
      "https://service.pdok.nl/lv/bag/wfs/v2_0",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://erfgoedbrabantverhalen.nl/religieuze-gebouwen/heilige-antonius-van-paduakerk-4/",
      "https://commons.wikimedia.org/wiki/Category:Antonius_van_Padua_(Keldonk)",
      "https://www.fundainbusiness.nl/religieus/erp/object-80045104-morgenstraat-55/",
    ],
  },
});
