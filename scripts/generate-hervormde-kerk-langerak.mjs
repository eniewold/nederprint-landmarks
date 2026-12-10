import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 1.041;
const topNap = 27.28;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [16.857,-2.025], [16.855,1.61], [14.616,3.752], [4.959,3.943],
  [4.958,10.792], [-0.524,10.792], [-0.524,6.206], [-13.414,6.202],
  [-13.413,1.682], [-15.293,1.682], [-15.293,-2.861], [-13.41,-2.861],
  [-13.409,-6.188], [-0.408,-6.183], [-0.407,-10.367], [5.037,-10.367],
  [5.037,-4.313], [14.688,-4.31],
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

function arch([x,y], direction, width, lo, hi, depth) {
  const half = width / 2;
  const shoulder = z(hi) - 1.16 * half;
  const section = [[-half,z(lo)],[half,z(lo)],[half,shoulder],[0,z(hi)],[-half,shoulder]];
  return prism(section, -depth, 0.83).rotate([90,0,direction]).translate([x,y,0]);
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

const nave=roof(rect(-13.46,-5.75,5.35,5.76),6.79,rect(-12.29,-.90,5.31,-.27),15.43);
const choir=roof([[4.06,-4.33],[14.72,-4.35],[16.93,-2.03],[16.92,1.62],[14.65,3.79],[4.06,3.96]],
 9.02,rect(4.10,-.92,14.04,-.30),14.79);
const transepts=[
 roof(rect(-.55,-10.42,5.09,-2.52),6.65,rect(1.95,-10.37,2.52,-2.57),11.10),
 roof(rect(-.56,1.85,5.02,10.84),6.84,rect(1.77,1.93,2.38,10.78),11.62),
];
const tower=tiers([[.97,rect(-15.35,-2.92,-10.57,1.77)],[8.80,rect(-15.31,-2.86,-10.64,1.71)],
 [9.33,rect(-15.25,-2.79,-10.72,1.68)],[14.39,rect(-15.26,-2.79,-10.72,1.68)],
 [14.86,rect(-15.32,-2.86,-10.65,1.74)],[17.78,rect(-15.21,-2.75,-10.75,1.63)],
 [18.38,rect(-15.27,-2.80,-10.69,1.71)],[19.14,circle([-13.13,-.61],2.20,8,Math.PI/8)]]);
const spire=radial([-13.13,-.64],8,[[18.50,1.91],[19.36,2.15],[20.41,1.70],[23.36,1.11],[26.04,.59],[topNap,.45]],Math.PI/8);
const buttresses=[
 ...[-12.14,-8.04,-3.96,-.73].flatMap(x=>[-1,1].map(side=>{
  const y=side*5.79;
  return tiers([[1.04,rect(x-.55,y-.56,x+.55,y+.56)],[4.63,rect(x-.49,y-.52,x+.49,y+.52)],
   [6.90,rect(x-.31,y-.30,x+.31,y+.30)]]);
 })),
 ...[[-.06,-10.07],[4.67,-10.07],[-.18,10.48],[4.58,10.48]].map(([x,y])=>
  tiers([[1.04,rect(x-.55,y-.54,x+.55,y+.54)],[5.00,rect(x-.49,y-.52,x+.49,y+.52)],
   [7.54,rect(x-.30,y-.30,x+.30,y+.30)]])),
];
const cuts=[
 arch([-15.18,-.64],-90,1.48,1.24,5.33,.62),
 arch([-15.16,-.64],-90,.92,6.13,10.42,.51),
 ...[[-15.14,-.60,-90],[-10.77,-.61,90],[-13.04,-2.67,0],[-13.04,1.54,180]].map(([x,y,a])=>arch([x,y],a,1.16,14.90,17.57,.57)),
 ...[-9.92,-5.81,-1.97].flatMap(x=>[
  arch([x,-5.63],0,1.46,2.57,7.17,.60),
  arch([x,5.64],180,1.48,2.53,7.15,.60),
 ]),
 arch([2.21,-10.23],0,2.10,2.56,8.96,.68),
 arch([2.10,10.66],180,2.27,2.72,9.41,.67),
 ...[7.06,10.58,13.30].flatMap(x=>[
  arch([x,-4.18],0,1.32,3.16,8.46,.53),
  arch([x,3.69],180,1.32,3.16,8.46,.53),
 ]),
 arch([16.71,-.19],90,1.63,3.34,8.69,.55),
];
const church=finish(footprint,[nave,choir,...transepts,tower,spire,...buttresses],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "hervormde-kerk-langerak",
  base,
  nodes,
  catalog: {
    name: "Hervormde Kerk",
    origin: [120300.059,438690.178],
    xAxis: [0.9986096994,0.0527130741],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0694100000001009"],
    description: "Gotische dorpskerk aan de Lekdijk met westtoren, lagere dwarsarmen en driezijdig gesloten koor.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 26.358,
      estimatedSpireNapM: topNap,
      modelHeightM: 26.239,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0694100000001009",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/23931",
      "https://www.ahn.nl/ahn-viewer",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/23932",
      "https://www.openmonumentendag.nl/monument/hervormde-kerk-langerak/",
      "https://commons.wikimedia.org/wiki/Category:Nederlands_Hervormde_Kerk,_Langerak",
    ],
  },
});
