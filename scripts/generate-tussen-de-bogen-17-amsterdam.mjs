// Tussen de Bogen 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175525",
  origin: [121064.93,488471.25],
  groundHeight: 44.611,
  groundSamplePoints: [[-3.443,-4.963],[-4.666,-4.116],[-2.221,-5.809],[-4.041,-5.826]],
  groundNapM: 1.621,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121056,488462,121073,488480&WIDTH=34&HEIGHT=36&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [5.05,2.22,3.29],
      [0.395,5.58,3.29],
      [-5.12,-2.16,3.29],
      [-5.12,-2.16,-0.55],
      [0.395,5.58,-0.55],
      [5.05,2.22,-0.55],
      [-0.23,-5.545,3.29],
      [-0.23,-5.545,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,5,6],
      [6,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.12,-2.16],[-0.23,-5.545]],
    storeys: [[0.38,3.0,0.76]],
    bays: 1,
    entrance: 0,
    arch: 1.15,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[5.05,2.22],[0.395,5.58]],
    storeys: [[0.38,3.0,0.76]],
    bays: 1,
    entrance: -1,
    arch: 1.15,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-17-amsterdam",
  name: "Tussen de Bogen 17 (Amsterdam)",
  description: "Tussen de Bogen 17 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
