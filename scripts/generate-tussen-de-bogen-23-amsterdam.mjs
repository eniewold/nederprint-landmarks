// Tussen de Bogen 23 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176806",
  origin: [121038.03,488491.36],
  groundHeight: 44.666,
  groundSamplePoints: [[-3.835,-4.694],[-5.456,-3.393],[-2.213,-5.996],[-4.492,-5.513]],
  groundNapM: 1.676,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121028,488482,121048,488501&WIDTH=40&HEIGHT=38&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [6.225,1.23,3.253],
      [-0.265,6.145,3.253],
      [0.255,-6.245,3.253],
      [0.255,-6.245,-0.55],
      [-0.265,6.145,-0.55],
      [6.225,1.23,-0.55],
      [-6.235,-1.04,3.253],
      [-6.235,-1.04,-0.55],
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
    line: [[-6.235,-1.04],[0.255,-6.245]],
    storeys: [[0.38,2.96,0.76]],
    bays: 1,
    entrance: 0,
    arch: 1.14,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[6.225,1.23],[-0.265,6.145]],
    storeys: [[0.38,2.96,0.76]],
    bays: 1,
    entrance: -1,
    arch: 1.14,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-23-amsterdam",
  name: "Tussen de Bogen 23 (Amsterdam)",
  description: "Tussen de Bogen 23 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
