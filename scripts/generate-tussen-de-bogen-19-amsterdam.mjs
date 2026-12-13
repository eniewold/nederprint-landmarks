// Tussen de Bogen 19 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175523",
  origin: [121059.14,488475.51],
  groundHeight: 44.512,
  groundSamplePoints: [[-3.585,-4.925],[-2.375,-5.829],[-4.794,-4.021],[-4.213,-5.767]],
  groundNapM: 1.522,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121050,488466,121068,488485&WIDTH=36&HEIGHT=38&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [5.245,2.0,3.413],
      [0.23,5.625,3.413],
      [-5.195,-2.035,3.413],
      [-5.195,-2.035,-0.55],
      [0.23,5.625,-0.55],
      [5.245,2.0,-0.55],
      [-0.355,-5.65,3.413],
      [-0.355,-5.65,-0.55],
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
    line: [[5.245,2.0],[0.23,5.625]],
    storeys: [[0.38,3.12,0.76]],
    bays: 1,
    entrance: 0,
    arch: 1.19,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[-5.195,-2.035],[-0.355,-5.65]],
    storeys: [[0.38,3.12,0.76]],
    bays: 1,
    entrance: -1,
    arch: 1.19,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-19-amsterdam",
  name: "Tussen de Bogen 19 (Amsterdam)",
  description: "Tussen de Bogen 19 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
