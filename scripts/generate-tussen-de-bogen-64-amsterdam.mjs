// Tussen de Bogen 64 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173024",
  origin: [120800.7,488731.7],
  groundHeight: 44.511,
  groundSamplePoints: [[4.778,6.058],[2.278,8.018],[7.277,4.099],[5.426,6.885]],
  groundNapM: 1.521,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120788,488719,120813,488744&WIDTH=50&HEIGHT=50&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [8.945,1.075,4.191],
      [-1.055,8.915,4.191],
      [1.045,-8.925,4.191],
      [1.045,-8.925,-0.55],
      [-1.055,8.915,-0.55],
      [8.945,1.075,-0.55],
      [-8.96,-1.09,4.191],
      [-8.96,-1.09,-0.55],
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
    line: [[-8.96,-1.09],[1.045,-8.925]],
    storeys: [[0.38,3.9,0.76]],
    bays: 2,
    entrance: 0,
    arch: 1.47,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[8.945,1.075],[-1.055,8.915]],
    storeys: [[0.38,3.9,0.76]],
    bays: 2,
    entrance: -1,
    arch: 1.47,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-64-amsterdam",
  name: "Tussen de Bogen 64 (Amsterdam)",
  description: "Tussen de Bogen 64 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
