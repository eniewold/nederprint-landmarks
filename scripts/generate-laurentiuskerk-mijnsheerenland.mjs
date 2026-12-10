import { circle, hull, prism, rect, ring3, union, writeLandmark } from "./efteling-kit.mjs";

const base = -0.3;
const groundHeight = -0.382;
const topNap = 46;
const z = (nap) => nap - groundHeight;

// BAG-contour in het lokale assenstelsel, in meters.
const footprint = [
  [13.792,13.405], [8.805,13.409], [8.795,5.626], [-15.805,5.656],
  [-15.806,3.761], [-21.277,3.766], [-21.279,2.571], [-22.404,2.572],
  [-22.405,1.738], [-21.346,1.738], [-21.352,-2.938], [-22.444,-2.937],
  [-22.445,-3.752], [-21.293,-3.754], [-21.295,-5.022], [-15.428,-5.028],
  [-15.431,-7.051], [-14.444,-7.052], [-14.446,-9.66], [-10.71,-9.664],
  [-10.707,-7.002], [9.387,-7.026], [9.388,-5.294], [17.641,-5.303],
  [21.61,-3.16], [21.615,1.285], [22.125,1.56], [21.805,2.152],
  [21.094,1.768], [17.534,3.751], [13.782,3.757],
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

const nave=roof(rect(-16.00,-6.62,9.58,5.30),8.09,rect(-15.89,-1.14,9.40,-.48),17.79);
const choir=roof([[9.08,-5.34],[17.74,-5.34],[21.69,-3.17],[21.68,1.53],[17.56,3.83],[9.09,3.83]],
 7.98,rect(9.14,-1.22,17.92,-.53),15.75);
const shoulder=roof(rect(8.76,-7.07,9.56,5.71),8.42,rect(8.80,-1.19,9.48,-.41),18.11);
const vestry=roof(rect(8.73,3.55,13.87,13.49),3.76,rect(10.98,5.43,11.63,10.98),6.93);
const southPorch=roof(rect(-14.50,-9.73,-10.65,-6.53),4.34,rect(-13.04,-9.64,-12.39,-6.62),5.65);
const tower=tiers([[-.36,rect(-21.41,-5.09,-13.89,3.85)],[8.49,rect(-21.37,-5.03,-13.94,3.81)],
 [9.18,rect(-21.44,-5.08,-13.86,3.86)],[18.88,rect(-21.29,-4.94,-14.15,3.69)],
 [19.42,rect(-21.24,-4.86,-14.20,3.61)],[25.16,rect(-20.94,-4.55,-14.51,3.33)],
 [25.84,rect(-20.98,-4.61,-14.44,3.40)],[26.36,circle([-17.57,-1.16],3.54,8,Math.PI/8)]]);
const spire=radial([-17.57,-1.16],8,[[24.99,2.94],[26.00,3.31],[27.73,2.73],[32.75,1.90],
 [38.74,1.13],[43.99,.53],[topNap,.45]],Math.PI/8);
const props=[
 ...[-14.94,-9.75,-4.53,.61,5.91].flatMap(x=>[-1,1].map(side=>{
   const y=side>0?5.25:-6.61;
   return tiers([[-.38,rect(x-.53,y-.57,x+.53,y+.57)],[6.99,rect(x-.48,y-.46,x+.48,y+.46)],
    [9.92,rect(x-.30,y-.31,x+.30,y+.31)]]);
 })),
 ...[[-21.45,-3.34],[-21.45,2.16]].map(([x,y])=>tiers([[-.31,rect(x-1.10,y-.45,x+.47,y+.45)],
 [9.24,rect(x-.94,y-.39,x+.40,y+.39)],[13.23,rect(x-.65,y-.31,x+.34,y+.31)]])),
];
const cuts=[
 arch([-21.23,-.64],-90,2.28,.25,6.38,.67),
 arch([-21.16,-.63],-90,1.43,8.66,17.13,.62),
 ...[-2.15,1.19].map(y=>arch([-20.84,y],-90,1.23,20.23,24.78,.65)),
 ...[-19.02,-16.18].flatMap(x=>[
  arch([x,-4.46],0,1.19,20.08,24.84,.61),
  arch([x,3.26],180,1.19,20.08,24.84,.61),
 ]),
 ...[-12.64,-7.15,-1.96,3.30,7.50].flatMap((x,i)=>[
  ...(i===0?[]:[arch([x,-6.54],0,1.86,2.52,8.86,.64)]),
  arch([x,5.24],180,1.84,2.55,8.77,.63),
 ]),
 ...[11.43,14.61,17.14].map(x=>arch([x,-5.20],0,1.65,2.62,8.17,.54)),
 ...[[21.46,-.73,90],[19.81,-4.06,63],[19.49,2.62,118]].map(([x,y,a])=>arch([x,y],a,1.52,2.55,8.12,.60)),
 roundArch([-12.71,-9.54],0,1.24,.15,4.18,.59),
 squareNiche([11.28,13.25],180,1.48,.29,3.01,.57),
];
const church=finish(footprint,[nave,choir,shoulder,vestry,southPorch,tower,spire,...props],cuts);

const nodes = [["building:kerk", church]];
for (const [label, solid] of nodes) {
  if (solid.status() !== "NoError" || solid.decompose().length !== 1 || solid.genus() !== 0) {
    throw new Error(`${label}: ${solid.status()}, ${solid.decompose().length} componenten, genus ${solid.genus()}`);
  }
}

await writeLandmark({
  slug: "laurentiuskerk-mijnsheerenland",
  base,
  nodes,
  catalog: {
    name: "Laurentiuskerk",
    origin: [93317.14,423637.443],
    xAxis: [0.996820491,-0.0796800393],
    groundHeight,
    groundOffsetMetres: 0,
    replacesBuildings: ["NL.IMBAG.Pand.0585100001327908"],
    description: "Laatgotische kerk met een hoge westtoren en slanke naaldspits, eenbeukig schip, smaller driezijdig koor en lage consistorie.",
    realWorld: {
      ahnGroundNapM: groundHeight,
      ahnTopNapM: 45.843,
      estimatedSpireNapM: topNap,
      modelHeightM: 46.382,
    },
    sources: [
      "https://api.3dbag.nl/collections/pand/items/NL.IMBAG.Pand.0585100001327908",
      "https://service.pdok.nl/rws/ahn/wcs/v1_0",
      "https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/30147",
      "https://www.ahn.nl/ahn-viewer",
      "https://monumentenregister.cultureelerfgoed.nl/monumenten/30148",
      "https://commons.wikimedia.org/wiki/Category:Laurentiuskerk,_Mijnsheerenland",
      "https://www.hetkompasonline.nl/nieuws/algemeen/169518/kerkproeverij-laurentiuskerk-mijnsheerenland",
    ],
  },
});
