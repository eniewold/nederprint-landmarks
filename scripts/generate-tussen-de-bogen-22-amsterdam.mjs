// Tussen de Bogen 22 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176803",
  origin: [121009.42,488539.18],
  groundHeight: 43.963,
  groundSamplePoints: [[4.948,5.494],[7.498,3.132],[2.399,7.856],[5.662,6.264]],
  groundNapM: 0.973,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120997,488526,121022,488552&WIDTH=50&HEIGHT=52&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [9.13,-0.22,4.103],
      [-1.07,9.23,4.103],
      [-9.125,0.215,4.103],
      [-9.125,0.215,-0.55],
      [-1.07,9.23,-0.55],
      [9.13,-0.22,-0.55],
      [1.09,-9.22,4.103],
      [1.09,-9.22,-0.55],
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
    line: [[-9.125,0.215],[1.09,-9.22]],
    storeys: [[0.38,3.81,0.76]],
    bays: 2,
    entrance: 0,
    arch: 1.44,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[9.13,-0.22],[-1.07,9.23]],
    storeys: [[0.38,3.81,0.76]],
    bays: 2,
    entrance: -1,
    arch: 1.44,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-22-amsterdam",
  name: "Tussen de Bogen 22 (Amsterdam)",
  description: "Tussen de Bogen 22 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
