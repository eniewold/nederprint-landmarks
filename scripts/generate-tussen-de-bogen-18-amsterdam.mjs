// Tussen de Bogen 18 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176805",
  origin: [121029.99,488520.24],
  groundHeight: 44.034,
  groundSamplePoints: [[4.865,5.746],[2.254,8.018],[7.477,3.474],[5.555,6.538]],
  groundNapM: 1.044,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121017,488507,121043,488533&WIDTH=52&HEIGHT=52&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [2.22,6.06,4.052],
      [-1.245,9.27,4.052],
      [-9.26,0.305,4.052],
      [-9.26,0.305,-0.55],
      [-1.245,9.27,-0.55],
      [2.22,6.06,-0.55],
      [1.43,-9.385,4.052],
      [1.43,-9.385,-0.55],
      [9.205,0.185,4.052],
      [9.205,0.185,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [8,0,6],
      [7,5,9],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [7,9,6],
      [6,9,8],
      [9,5,8],
      [8,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-9.26,0.305],[1.43,-9.385]],
    storeys: [[0.38,3.76,0.76]],
    bays: 3,
    entrance: 0,
    arch: 1.3,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[9.205,0.185],[-1.245,9.27]],
    storeys: [[0.38,3.76,0.76]],
    bays: 2,
    entrance: -1,
    arch: 1.42,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-18-amsterdam",
  name: "Tussen de Bogen 18 (Amsterdam)",
  description: "Tussen de Bogen 18 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
