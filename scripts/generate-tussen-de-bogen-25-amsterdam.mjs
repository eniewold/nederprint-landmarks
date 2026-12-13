// Tussen de Bogen 25 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176288",
  origin: [121031.5,488496.6],
  groundHeight: 44.738,
  groundSamplePoints: [[-3.868,-4.612],[-2.7,-5.572],[-5.036,-3.653],[-4.534,-5.423]],
  groundNapM: 1.748,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121023,488488,121040,488506&WIDTH=34&HEIGHT=36&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [5.425,1.545,3.181],
      [0.525,5.515,3.181],
      [-0.675,-5.49,3.181],
      [-0.675,-5.49,-0.55],
      [0.525,5.515,-0.55],
      [5.425,1.545,-0.55],
      [-5.345,-1.65,3.181],
      [-5.345,-1.65,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,2,1],
      [4,3,7],
      [3,5,2],
      [2,5,0],
      [5,4,0],
      [0,4,1],
      [4,7,1],
      [1,7,6],
      [7,3,6],
      [6,3,2],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.425,1.545],[0.525,5.515]],
    storeys: [[0.38,2.89,0.76]],
    bays: 1,
    entrance: 0,
    arch: 1.11,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[-5.345,-1.65],[-0.675,-5.49]],
    storeys: [[0.38,2.89,0.76]],
    bays: 1,
    entrance: -1,
    arch: 1.11,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-25-amsterdam",
  name: "Tussen de Bogen 25 (Amsterdam)",
  description: "Tussen de Bogen 25 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
