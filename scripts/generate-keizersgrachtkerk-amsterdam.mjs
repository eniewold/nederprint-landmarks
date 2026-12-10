import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = 0.383;
const topNap = 24.53;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [14.25,-7.376], [14.251,7.376], [-14.25,7.375], [-14.25,-7.376],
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

function rose([x,y], direction, radius, height, depth) {
  // De opening blijft rond en het plafond loopt naar binnen af.
  const rings = [-depth,.83].flatMap(d =>
    ring3(circle([0,z(height)+1.2*d], radius, 16, Math.PI/16),d));
  return hull(rings).rotate([90,0,direction]).translate([x,y,0]);
}

function finish(outline, masses, cuts) {
  const foundation = prism(outline, base, 0.68);
  const clip = prism(outline, base, z(topNap) + 1);
  return union([foundation, ...masses]).intersect(clip).subtract(union(cuts));
}

const sideGalleries = [
  roof(rect(-14.35,-7.43,14.34,7.43),15.46,rect(-14.24,-4.54,14.29,4.54),15.97),
  prism(rect(-10.90,-4.68,12.34,-2.14),base,z(18.96)),
  prism(rect(-10.50,2.24,11.31,4.71),base,z(18.90)),
];
const upperHall = roof(rect(-14.32,-1.92,14.34,2.04),18.67,rect(-13.57,-.13,14.29,.21),22.18);
const organBay = [
  prism(rect(-14.35,-7.39,-12.93,7.40),base,z(17.01)),
  roof(rect(-14.36,-4.12,-12.2,4.2),16.01,rect(-14.34,-.03,-12.1,.15),21.13),
];
const facade = [
  prism(rect(13.71,-7.47,14.38,7.47),base,z(16.17)),
  roof(rect(13.50,-4.61,14.39,4.63),16.38,rect(13.51,-.08,14.38,.13),22.45),
  prism(rect(13.42,-4.33,14.38,4.43),z(7.36),z(8.01)),
];
const cornerTowers = [-5.62,5.65].flatMap(y=>[
  prism(rect(10.83,y-1.82,14.42,y+1.82),base,z(17.83)),
  roof(rect(11.19,y-1.77,14.41,y+1.78),17.23,rect(11.21,y-.08,14.40,y+.10),21.80),
  tiers([[16.69,rect(11.01,y-1.31,14.39,y+1.29)],
    [22.08,circle([12.75,y],1.13,8,Math.PI/8)],[topNap,circle([12.75,y],.41,8,Math.PI/8)]]),
]);
const cuts = [
  arch([14.26,.01],90,4.41,1.68,8.04,1.28),
  rose([14.26,.02],90,1.73,16.75,.65),
  ...[-3.49,-2.36,-1.18,0,1.18,2.36,3.49].map(y=>arch([14.26,y],90,.86,9.19,13.36,.63)),
  ...[-5.63,5.65].flatMap(y=>[
    arch([14.26,y],90,1.10,10.18,14.86,.59),
    rose([14.26,y],90,.85,17.79,.67),
    squareNiche([14.26,y],90,.96,2.22,5.85,.57),
  ]),
  ...[-8.26,-4.44,-.45,3.5,7.43].flatMap(x=>[
    arch([x,-7.39],0,.86,8.38,13.76,.50),
    arch([x,7.39],180,.86,8.38,13.76,.50),
  ]),
];
const church = finish(footprint,[...sideGalleries,upperHall,...organBay,...facade,...cornerTowers],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "keizersgrachtkerk-amsterdam",
  base,
  nodes,
  catalog: {
    name: "Keizersgrachtkerk",
    origin: [120999.312,486415.664],
    xAxis: [0.68740081,0.72627828],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0363100012177272"],
    description: "Keizersgrachtkerk met neovenetiaanse grachtgevel, zeven gekoppelde spitsboogvensters, roosvenster en twee kleine torenspitsen.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 23.879,
      estimatedSpireNapM: topNap,
      modelHeightM: 24.147,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0363100012177272",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/518347",
      "https://www.keizersgrachtkerk.nl/geschiedenis-van-de-keizersgrachtkerk/",
      "https://www.amsterdamopdekaart.nl/1850-1940/Keizersgracht/Keizersgrachtkerk"
    ],
  },
});
