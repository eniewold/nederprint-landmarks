// Tussen de Bogen 107 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173025",
  origin: [120800.49,488708.06],
  groundHeight: 44.759,
  groundSamplePoints: [[-3.843,-4.865],[-1.368,-6.875],[-6.319,-2.855],[-4.505,-5.68]],
  groundNapM: 1.769,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120789,488697,120812,488719&WIDTH=46&HEIGHT=44&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [-1.865,7.9,3.52],
      [-7.945,0.205,3.52],
      [7.915,-0.3,3.52],
      [7.915,-0.3,-0.55],
      [-7.945,0.205,-0.55],
      [-1.865,7.9,-0.55],
      [1.96,-7.835,3.52],
      [1.96,-7.835,-0.55],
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
    line: [[7.915,-0.3],[-1.865,7.9]],
    storeys: [[0.38,3.23,0.76]],
    bays: 2,
    entrance: 0,
    arch: 1.23,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[-7.945,0.205],[1.96,-7.835]],
    storeys: [[0.38,3.23,0.76]],
    bays: 2,
    entrance: -1,
    arch: 1.23,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-107-amsterdam",
  name: "Tussen de Bogen 107 (Amsterdam)",
  description: "Tussen de Bogen 107 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
