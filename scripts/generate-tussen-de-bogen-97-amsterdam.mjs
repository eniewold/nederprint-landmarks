// Tussen de Bogen 97 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173125",
  origin: [120842.2,488670.49],
  groundHeight: 44.95,
  groundSamplePoints: [[-4.127,-4.516],[-3.042,-5.521],[-5.212,-3.51],[-4.841,-5.286]],
  groundNapM: 1.96,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120833,488661,120851,488680&WIDTH=36&HEIGHT=38&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [5.385,1.49,3.058],
      [1.025,5.535,3.058],
      [-5.38,-1.515,3.058],
      [-5.38,-1.515,-0.55],
      [1.025,5.535,-0.55],
      [5.385,1.49,-0.55],
      [-1.04,-5.535,3.058],
      [-1.04,-5.535,-0.55],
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
    line: [[5.385,1.49],[1.025,5.535]],
    storeys: [[0.38,2.77,0.76]],
    bays: 1,
    entrance: 0,
    arch: 1.07,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[-5.38,-1.515],[-1.04,-5.535]],
    storeys: [[0.38,2.77,0.76]],
    bays: 1,
    entrance: -1,
    arch: 1.07,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-97-amsterdam",
  name: "Tussen de Bogen 97 (Amsterdam)",
  description: "Tussen de Bogen 97 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
