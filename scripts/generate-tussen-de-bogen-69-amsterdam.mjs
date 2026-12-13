// Tussen de Bogen 69 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177032",
  origin: [120915.19,488602.78],
  groundHeight: 44.909,
  groundSamplePoints: [[-4.131,-4.435],[-3.02,-5.465],[-5.243,-3.404],[-4.845,-5.205]],
  groundNapM: 1.919,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120906,488594,120924,488612&WIDTH=36&HEIGHT=36&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [5.42,1.41,3.012],
      [1.02,5.5,3.012],
      [-0.99,-5.505,3.012],
      [-0.99,-5.505,-0.55],
      [1.02,5.5,-0.55],
      [5.42,1.41,-0.55],
      [-5.435,-1.385,3.012],
      [-5.435,-1.385,-0.55],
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
    line: [[-5.435,-1.385],[-0.99,-5.505]],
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
    line: [[5.42,1.41],[1.02,5.5]],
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
  slug: "tussen-de-bogen-69-amsterdam",
  name: "Tussen de Bogen 69 (Amsterdam)",
  description: "Tussen de Bogen 69 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
