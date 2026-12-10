import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 15.203;
const topNap = 26.73;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-4.681,8.674], [-4.68,0.407], [-9.432,0.406], [-9.431,-8.63], [4.128,-8.628], [4.127,-2.088],
  [9.01,-2.087], [9.008,8.676],
];

function roof(plan, eaves, crown, ridge) {
  return hull([...ring3(plan, base), ...ring3(plan, z(eaves)), ...ring3(crown, z(ridge))]);
}

function tiers(levels) {
  return union(levels.slice(1).map(([high, top], index) => {
    const [low, bottom] = levels[index];
    return hull([...ring3(bottom, Math.max(base, z(low))), ...ring3(top, z(high))]);
  }));
}

function radial(center, sides, levels, phase = 0) {
  return tiers(levels.map(([nap, radius]) => [nap, circle(center, radius, sides, phase)]));
}

function squareNiche([x,y],direction,width,lo,hi,depth) {
  // Aflopende bovenzijde in de diepte houdt het rechthoekige venster steunvrij.
  const half=width/2;
  const corners=[-depth,.83].flatMap(d=>[
    [-half,z(lo),d],[half,z(lo),d],[half,z(hi)+1.2*d,d],[-half,z(hi)+1.2*d,d],
  ]);
  return hull(corners).rotate([90,0,direction]).translate([x,y,0]);
}

function finish(outline, masses, cuts) {
  const foundation = prism(outline, base, 0.68);
  const clip = prism(outline, base, z(topNap) + 1);
  return union([foundation, ...masses]).intersect(clip).subtract(union(cuts));
}

function roundArch([x,y], direction, width, lo, hi, depth) {
  const radius = width/2;
  const section = (d)=>[
    [-radius,z(lo),d],[radius,z(lo),d],
    ...Array.from({length:9},(_,i)=>{
      const angle = Math.PI*i/8;
      return [radius*Math.cos(angle),z(hi)-radius+radius*Math.sin(angle)+1.2*d,d];
    }),
  ];
  return hull([...section(-depth),...section(.83)]).rotate([90,0,direction]).translate([x,y,0]);
}

const nave = roof(rect(-9.48,-8.68,4.23,.47),19.24,rect(-9.46,-4.16,4.14,-3.89),25.03);
const hall = roof(rect(-4.75,-2.16,9.08,8.76),19.03,rect(1.92,-2.06,2.24,8.69),23.31);
const roofTurret = radial([-7.75,-4.05],4,[[24.06,1.00],[25.27,1.00],[25.67,1.12],
  [26.06,.65],[topNap,.45]],Math.PI/4);
const glazing = [
  roundArch([-9.42,-4.02],-90,1.62,19.71,22.80,.53),
  squareNiche([-9.42,-4.02],-90,1.72,15.53,18.60,.56),
  ...[-6.58,-1.52].map(y=>squareNiche([-9.41,y],-90,1.09,16.32,18.20,.50)),
  ...[-6.79,-2.97,1.20].map(x=>squareNiche([x,-8.63],0,1.23,16.70,18.53,.61)),
  ...[1.46,4.09,6.83].map(y=>squareNiche([-4.67,y],-90,1.25,16.41,18.00,.52)),
  squareNiche([-4.69,7.67],-90,1.02,15.51,17.75,.55),
  ...[0,90,180,270].map(a=>{const t=(a-90)*Math.PI/180;
    return squareNiche([-7.75+.70*Math.cos(t),-4.05+.70*Math.sin(t)],a,.68,24.78,25.33,.24);}),
];
const church = finish(footprint,[nave,hall,roofTurret],glazing);

// Afzonderlijke klokkenstoel. Twee kruisende spitsopeningen houden de vier poten zichtbaar.
const bellTop = 22.55;
const center = [-13.71,7.44];
const frame = roof(rect(-1.37,-1.37,1.37,1.37),21.28,rect(-.40,-.40,.40,.40),bellTop);
const clearance = prism([[ -.47,base-.17],[.47,base-.17],[.47,z(19.76)],[0,z(20.37)],[-.47,z(19.76)]],-1.6,1.6)
  .rotate([90,0,0]);
const bellFrame = frame.subtract(union([clearance,clearance.rotate([0,0,90])])).translate([...center,0]);

const nodes = [["building:kerk", church], ["building:klokkenstoel", bellFrame]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "nederlands-hervormde-kerk-nieuw-balinge",
  base,
  nodes,
  catalog: {
    name: "Nederlands Hervormde Kerk",
    origin: [237499.557,531651.357],
    xAxis: [0.8517269341,-0.523985906],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.1731100000018151"],
    description: "Bakstenen zaalkerk aan de Verlengde Middenraai met een kleine dakruiter, een dwars aangebouwde vleugel en een vrijstaande klokkenstoel.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 26.649,
      estimatedSpireNapM: topNap,
      modelHeightM: 11.527,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.1731100000018151",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/a4a8a27b-e36e-4dd5-a75b-f7b6c18d33ec",
      "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928",
      "https://www.ghardeman.nl/fotos600p/nieuw-balinge.htm",
      "https://www.rd.nl/artikel/kerkgebouw-hervormd-nieuw-balinge-gesloten",
      "https://dorpnieuwbalinge.nl/kerken-nieuw-balinge/",
    ],
  },
});
