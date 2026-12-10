import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 2.541;
const topNap = 12.72;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-10.114,-4.121], [-3.865,-4.186], [8.69,-4.186], [8.855,1.36],
  [9.027,5.396], [6.454,5.515], [6.347,4.117], [-5.804,4.512],
  [-6.065,2.585], [-9.547,2.142],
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

const nave=roof([[-7.23,-4.24],[8.93,-4.23],[9.03,4.24],[-5.83,4.56],[-7.05,2.38]],8.35,
 [[-2.65,-.25],[5.60,-.27],[5.60,.31],[-2.65,.34]],topNap);
const vestibule=roof([[-10.15,-2.14],[-6.33,-2.18],[-6.23,2.81],[-9.61,2.51]],8.25,
 rect(-9.51,-.47,-6.59,.67),8.36);
const southLean=roof(rect(-10.15,-4.23,-6.84,-1.69),5.41,rect(-10.09,-2.18,-6.89,-1.72),6.89);
const cornerLean=roof(rect(6.32,3.98,9.12,5.57),5.27,rect(6.36,4.03,9.07,4.38),6.12);
const front=tiers([[2.51,rect(7.85,-3.93,8.94,3.35)],[6.71,rect(7.87,-3.93,8.94,3.37)],
 [7.03,rect(7.91,-3.93,8.95,3.39)],[8.34,rect(7.93,-3.93,8.95,3.40)]]);
const cuts=[
 squareNiche([8.75,-.78],90,1.34,2.82,5.12,.64),
 squareNiche([8.79,-.79],90,1.31,5.64,7.77,.57),
 squareNiche([8.85,2.54],90,.91,2.85,5.06,.53),
 ...[-3.72,.05,4.02].map(x=>squareNiche([x,4.30-.031*(x+3.72)],180,1.27,4.73,7.50,.62)),
 squareNiche([-9.66,.61],-91,.97,4.39,7.43,.56),
];
const church=finish(footprint,[nave,vestibule,southLean,cornerLean,front],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "schuilkerk-gorinchem",
  base,
  nodes,
  catalog: {
    name: "Schuilkerk",
    origin: [126609.685,426750.224],
    xAxis: [0.9717328244,-0.2360832862],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0512100000046818"],
    description: "Lutherse zaalkerk Dit is in Abrahams Schoot achter de Langendijk, met schilddak, bescheiden entree en lage aanbouwen.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 12.691,
      estimatedSpireNapM: topNap,
      modelHeightM: 10.179,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0512100000046818",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/16640",
      "https://www.ahn.nl/ahn-viewer",
      "https://www.monumenten.nl/monument/16640",
      "https://www.mooigorinchem.nl/nl/locaties/3229775804/schuilkerk",
      "https://www.destadgorinchem.nl/agenda/2025/4/18/goede-vrijdag-viering-1158836",
    ],
  },
});
