// Tussen de Bogen 39 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176800",
  origin: [120993.66,488529.87],
  groundHeight: 44.908,
  groundSamplePoints: [[-4.059,-4.402],[-5.151,-3.389],[-2.967,-5.416],[-4.773,-5.172]],
  groundNapM: 1.918,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120985,488521,121002,488539&WIDTH=34&HEIGHT=36&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [5.32,1.375,2.983],
      [0.945,5.45,2.983],
      [-5.325,-1.385,2.983],
      [-5.325,-1.385,-0.55],
      [0.945,5.45,-0.55],
      [5.32,1.375,-0.55],
      [-0.955,-5.44,2.983],
      [-0.955,-5.44,-0.55],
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
    line: [[5.32,1.375],[0.945,5.45]],
    storeys: [[0.38,2.69,0.76]],
    bays: 1,
    entrance: 0,
    arch: 1.04,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[-5.325,-1.385],[-0.955,-5.44]],
    storeys: [[0.38,2.69,0.76]],
    bays: 1,
    entrance: -1,
    arch: 1.04,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-39-amsterdam",
  name: "Tussen de Bogen 39 (Amsterdam)",
  description: "Tussen de Bogen 39 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
