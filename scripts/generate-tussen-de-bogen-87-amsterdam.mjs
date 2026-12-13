// Tussen de Bogen 87 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171361",
  origin: [120868.29,488646.29],
  groundHeight: 44.719,
  groundSamplePoints: [[4.13,4.476],[3.022,5.505],[5.239,3.447],[4.845,5.246]],
  groundNapM: 1.729,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120859,488637,120877,488655&WIDTH=36&HEIGHT=36&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [5.43,1.43,3.238],
      [0.995,5.545,3.238],
      [-5.425,-1.445,3.238],
      [-5.425,-1.445,-0.55],
      [0.995,5.545,-0.55],
      [5.43,1.43,-0.55],
      [-1.005,-5.54,3.238],
      [-1.005,-5.54,-0.55],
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
    line: [[5.43,1.43],[0.995,5.545]],
    storeys: [[0.38,2.95,0.76]],
    bays: 1,
    entrance: 0,
    arch: 1.13,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[-5.425,-1.445],[-1.005,-5.54]],
    storeys: [[0.38,2.95,0.76]],
    bays: 1,
    entrance: -1,
    arch: 1.13,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-87-amsterdam",
  name: "Tussen de Bogen 87 (Amsterdam)",
  description: "Tussen de Bogen 87 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
