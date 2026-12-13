// Tussen de Bogen 11 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175521",
  origin: [121083.07,488459.29],
  groundHeight: 44.29,
  groundSamplePoints: [[3.657,5.716],[4.857,4.996],[2.457,6.437],[4.197,6.617]],
  groundNapM: 1.3,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121074,488450,121092,488469&WIDTH=36&HEIGHT=38&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [5.175,3.13,3.601],
      [0.56,6.0,3.601],
      [-0.605,-6.035,3.601],
      [-0.605,-6.035,-0.55],
      [0.56,6.0,-0.55],
      [5.175,3.13,-0.55],
      [-5.285,-3.005,3.601],
      [-5.285,-3.005,-0.55],
      [5.36,3.12,3.601],
      [5.36,3.12,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [8,0,2],
      [3,5,9],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [7,3,6],
      [6,3,2],
      [3,9,2],
      [2,9,8],
      [9,5,8],
      [8,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.36,3.12],[0.56,6.0]],
    storeys: [[0.38,3.31,0.76]],
    bays: 1,
    entrance: 0,
    arch: 1.26,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[-5.285,-3.005],[-0.605,-6.035]],
    storeys: [[0.38,3.31,0.76]],
    bays: 1,
    entrance: -1,
    arch: 1.26,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-11-amsterdam",
  name: "Tussen de Bogen 11 (Amsterdam)",
  description: "Tussen de Bogen 11 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
