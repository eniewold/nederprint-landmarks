// Tussen de Bogen 47 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167833",
  origin: [120972.78,488549.3],
  groundHeight: 44.876,
  groundSamplePoints: [[-4.109,-4.399],[-5.204,-3.382],[-3.013,-5.416],[-4.823,-5.169]],
  groundNapM: 1.886,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120964,488540,120982,488558&WIDTH=36&HEIGHT=36&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [5.375,1.355,3.008],
      [0.975,5.455,3.008],
      [-1.0,-5.445,3.008],
      [-1.0,-5.445,-0.55],
      [0.975,5.455,-0.55],
      [5.375,1.355,-0.55],
      [-5.38,-1.375,3.008],
      [-5.38,-1.375,-0.55],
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
    line: [[5.375,1.355],[0.975,5.455]],
    storeys: [[0.38,2.72,0.76]],
    bays: 1,
    entrance: 0,
    arch: 1.05,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[-5.38,-1.375],[-1.0,-5.445]],
    storeys: [[0.38,2.72,0.76]],
    bays: 1,
    entrance: -1,
    arch: 1.05,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-47-amsterdam",
  name: "Tussen de Bogen 47 (Amsterdam)",
  description: "Tussen de Bogen 47 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
