import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 2.7;
const topNap = 34.31;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-16.978,-2.857], [-13.616,-2.858], [-13.615,-4.948], [13.806,-4.947],
  [16.471,-2.31], [16.47,2.11], [13.67,4.938], [-13.663,4.938],
  [-13.663,3.125], [-16.695,3.124], [-16.977,2.844],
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

function rose([x,y], direction, radius, height, depth) {
  // De opening blijft rond en het plafond loopt naar binnen af.
  const rings = [-depth,.83].flatMap(d =>
    ring3(circle([0,z(height)+1.2*d], radius, 16, Math.PI/16),d));
  return hull(rings).rotate([90,0,direction]).translate([x,y,0]);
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

const nave=roof(rect(-13.71,-4.98,13.50,4.99),11.97,rect(-13.63,-.52,12.39,.14),18.74);
const choir=roof([[11.56,-4.99],[13.84,-4.98],[16.54,-2.32],[16.54,2.14],[13.76,4.98],[11.55,4.98]],
 11.89,rect(11.57,-.48,12.54,.18),18.43);
const tower=tiers([[2.65,rect(-17.05,-2.92,-10.65,3.17)],[9.20,rect(-16.99,-2.84,-10.70,3.11)],
 [9.80,rect(-17.00,-2.86,-10.70,3.13)],[16.81,rect(-16.96,-2.80,-10.80,3.08)],
 [17.36,rect(-16.98,-2.85,-10.74,3.12)],[25.73,rect(-16.95,-2.78,-10.82,3.09)],
 [26.13,rect(-17.00,-2.87,-10.76,3.15)],[26.66,rect(-16.95,-2.80,-10.84,3.10)]]);
const crown=tiers([[25.93,rect(-16.91,-2.73,-10.94,2.99)],[27.14,rect(-16.81,-2.65,-10.99,2.97)],
 [30.74,circle([-13.91,.13],1.28,8,Math.PI/8)],[32.61,circle([-13.90,.13],.63,8,Math.PI/8)],
 [topNap,circle([-13.88,.13],.45,8,Math.PI/8)]]);
const pilasters=[[-16.68,-2.52],[-16.68,2.81],[-11.09,-2.54],[-11.10,2.83]].map(([x,y])=>
 tiers([[2.7,rect(x-.48,y-.46,x+.48,y+.46)],[15.72,rect(x-.42,y-.44,x+.43,y+.45)],
 [16.82,rect(x-.49,y-.49,x+.49,y+.50)],[25.65,rect(x-.40,y-.41,x+.40,y+.41)]]));
const cuts=[
 roundArch([-16.90,.07],-90,1.79,3.13,8.33,.68),
 rose([-16.90,.08],-90,.81,10.28,.58),
 ...[-1.27,1.48].map(y=>arch([-16.83,y],-90,1.10,17.90,23.64,.63)),
 ...[-15.06,-12.64].flatMap(x=>[
  arch([x,-2.72],0,1.07,17.64,23.44,.58),
  arch([x,2.98],180,1.09,17.64,23.44,.58),
 ]),
 ...[[-16.88,.10,-90],[-10.86,.10,90],[-13.87,-2.76,0],[-13.88,3.01,180]].map(([x,y,a])=>rose([x,y],a,.68,24.80,.49)),
 ...[-8.23,-3.71,.85,5.44,9.93].flatMap(x=>[
  arch([x,-4.80],0,1.74,5.90,11.38,.56),
  arch([x,4.78],180,1.74,5.89,11.38,.56),
 ]),
 ...[[16.35,-.10,90],[15.00,3.37,135],[15.14,-3.56,47]].map(([x,y,a])=>arch([x,y],a,1.32,5.82,10.98,.59)),
];
const church=finish(footprint,[nave,choir,tower,crown,...pilasters],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "nederlands-hervormde-kerk-hoornaar",
  base,
  nodes,
  catalog: {
    name: "Nederlands Hervormde Kerk",
    origin: [124668.548,432510.451],
    xAxis: [0.998034171,0.0626721117],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0689100000002257"],
    description: "Dorpskerk aan de Dorpsweg met westtoren met drie geledingen en hoekpilasters, eenbeukig schip en vijfzijdig koor.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 35.304,
      estimatedSpireNapM: topNap,
      modelHeightM: 31.61,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0689100000002257",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/22623",
      "https://www.ahn.nl/ahn-viewer",
      "https://www.hervormdhoornaar.nl/wordpress/verenigingen/kerk/",
      "https://commons.wikimedia.org/wiki/Category:Nederlandse_Hervormde_Kerk,_Hoornaar",
    ],
  },
});
