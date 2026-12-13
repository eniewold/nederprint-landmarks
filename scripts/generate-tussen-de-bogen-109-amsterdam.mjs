// Tussen de Bogen 109 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173027",
  origin: [120791.42,488719.98],
  groundHeight: 44.698,
  groundSamplePoints: [[-6.121,-7.801],[-3.598,-9.732],[-8.643,-5.871],[-6.759,-8.635]],
  groundNapM: 1.708,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120778,488706,120805,488734&WIDTH=54&HEIGHT=56&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [10.325,2.795,3.878],
      [0.32,10.63,3.878],
      [-0.255,-10.59,3.878],
      [-0.255,-10.59,-0.55],
      [0.32,10.63,-0.55],
      [10.325,2.795,-0.55],
      [-10.345,-2.87,3.878],
      [-10.345,-2.87,-0.55],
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
    line: [[10.325,2.795],[0.32,10.63]],
    storeys: [[0.38,3.59,0.76]],
    bays: 2,
    entrance: 0,
    arch: 1.36,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[-10.345,-2.87],[-0.255,-10.59]],
    storeys: [[0.38,3.59,0.76]],
    bays: 2,
    entrance: -1,
    arch: 1.36,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-109-amsterdam",
  name: "Tussen de Bogen 109 (Amsterdam)",
  description: "Tussen de Bogen 109 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
