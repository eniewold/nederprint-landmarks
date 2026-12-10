import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = -0.689;
const topNap = 14.29;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [-12.188,-3.338], [-12.358,-3.101], [-12.41,-2.707], [-12.854,-2.656],
  [-13,-12.382], [-11.947,-12.023], [12.002,-12.382], [11.245,-1.968],
  [11.009,10.625], [-10.393,10.768], [-10.419,3.135], [-12.935,3.144],
  [-12.978,-1.634], [-10.438,-1.644], [-10.436,-1.744], [7.201,-1.926],
  [7.19,-2.904], [4.904,-2.874], [4.893,-10.397], [-3.089,-10.267],
  [-3.117,-9.035],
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

const nave=roof([[-10.60,-1.98],[11.30,-2.08],[11.10,10.76],[-10.46,10.85]],10.14,
 [[-7.77,2.23],[8.48,2.12],[8.45,6.86],[-7.76,6.93]],topNap);
const vestibule=roof(rect(-13.03,-1.67,-9.78,3.19),5.96,rect(-10.52,-1.62,-9.92,3.16),8.07);
const southWing=prism([[-13.05,-12.43],[5.17,-12.43],[5.17,-2.60],[-13.05,-2.60]],base,z(2.84));
const rearWing=prism(rect(4.84,-12.44,12.07,-1.59),base,z(3.66));
const cuts=[
 ...[-7.21,-2.76,1.70,6.16].map(x=>roundArch([x,10.57],180,1.31,5.18,9.38,.54)),
 ...[-6.69,-2.19,2.27,6.73].map(x=>roundArch([x,-1.70],0,1.30,5.11,9.31,.52)),
 roundArch([-12.84,.77],-90,1.47,.05,4.38,.60),
 ...[-.01,8.43].map(y=>roundArch([11.10,y],90,1.14,5.07,9.35,.49)),
];
const church=finish(footprint,[nave,vestibule,southWing,rearWing],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "schuilkerk-delft",
  base,
  nodes,
  catalog: {
    name: "Schuilkerk H.H. Maria en Ursula",
    origin: [84016.975,447725.248],
    xAxis: [0.537863726,-0.8430317979],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0503100000009481"],
    description: "Schuilkerk achter de gevelwand van het Bagijnhof, met een brede kap, lage toegang en lagere volumes langs het schip.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 14.463,
      estimatedSpireNapM: topNap,
      modelHeightM: 14.979,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0503100000009481",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/11709",
      "https://www.ahn.nl/ahn-viewer",
      "https://delft.oudkatholiek.nl/wie-zijn-wij/gebouw/",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/525325",
      "https://api.pdok.nl/kadaster/brk-kadastrale-kaart/ogc/v1/collections/perceel/items",
    ],
  },
});
