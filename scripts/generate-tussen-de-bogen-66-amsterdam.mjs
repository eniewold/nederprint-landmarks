// Tussen de Bogen 66 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173026",
  origin: [120789.17,488740.51],
  groundHeight: 44.544,
  groundSamplePoints: [[4.735,6.074],[7.294,4.182],[5.359,6.919],[7.918,5.026]],
  groundNapM: 1.554,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120777,488728,120802,488753&WIDTH=50&HEIGHT=50&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [9.05,1.205,4.149],
      [-1.185,8.775,4.149],
      [1.145,-8.8,4.149],
      [1.145,-8.8,-0.55],
      [-1.185,8.775,-0.55],
      [9.05,1.205,-0.55],
      [-9.045,-1.17,4.149],
      [-9.045,-1.17,-0.55],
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
    line: [[9.05,1.205],[-1.185,8.775]],
    storeys: [[0.38,3.86,0.76]],
    bays: 2,
    entrance: 0,
    arch: 1.45,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[-9.045,-1.17],[1.145,-8.8]],
    storeys: [[0.38,3.86,0.76]],
    bays: 2,
    entrance: -1,
    arch: 1.45,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-66-amsterdam",
  name: "Tussen de Bogen 66 (Amsterdam)",
  description: "Tussen de Bogen 66 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
