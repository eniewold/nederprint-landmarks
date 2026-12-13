// Tussen de Bogen 20 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176804",
  origin: [121019.63,488529.75],
  groundHeight: 43.987,
  groundSamplePoints: [[4.936,5.475],[2.387,7.837],[7.485,3.113],[5.649,6.245]],
  groundNapM: 0.997,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121007,488517,121032,488542&WIDTH=50&HEIGHT=50&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [-1.08,9.21,4.059],
      [-9.12,0.21,4.059],
      [9.115,-0.24,4.059],
      [9.115,-0.24,-0.55],
      [-9.12,0.21,-0.55],
      [-1.08,9.21,-0.55],
      [1.1,-9.205,4.059],
      [1.1,-9.205,-0.55],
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
    line: [[9.115,-0.24],[-1.08,9.21]],
    storeys: [[0.38,3.77,0.76]],
    bays: 2,
    entrance: 0,
    arch: 1.42,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[-9.12,0.21],[1.1,-9.205]],
    storeys: [[0.38,3.77,0.76]],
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
  slug: "tussen-de-bogen-20-amsterdam",
  name: "Tussen de Bogen 20 (Amsterdam)",
  description: "Tussen de Bogen 20 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
