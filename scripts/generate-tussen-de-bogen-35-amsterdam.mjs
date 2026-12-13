// Tussen de Bogen 35 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176802",
  origin: [121004.15,488520.16],
  groundHeight: 44.925,
  groundSamplePoints: [[-4.046,-4.393],[-5.153,-3.389],[-2.939,-5.398],[-4.752,-5.171]],
  groundNapM: 1.935,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120995,488511,121013,488529&WIDTH=36&HEIGHT=36&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [5.355,1.39,2.949],
      [0.945,5.4,2.949],
      [-0.925,-5.405,2.949],
      [-0.925,-5.405,-0.55],
      [0.945,5.4,-0.55],
      [5.355,1.39,-0.55],
      [-5.355,-1.385,2.949],
      [-5.355,-1.385,-0.55],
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
    line: [[-5.355,-1.385],[-0.925,-5.405]],
    storeys: [[0.38,2.66,0.76]],
    bays: 1,
    entrance: 0,
    arch: 1.03,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[5.355,1.39],[0.945,5.4]],
    storeys: [[0.38,2.66,0.76]],
    bays: 1,
    entrance: -1,
    arch: 1.03,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-35-amsterdam",
  name: "Tussen de Bogen 35 (Amsterdam)",
  description: "Tussen de Bogen 35 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
