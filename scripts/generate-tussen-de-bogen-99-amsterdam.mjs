// Tussen de Bogen 99 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173023",
  origin: [120837.05,488675.26],
  groundHeight: 44.946,
  groundSamplePoints: [[-4.111,-4.53],[-3.031,-5.53],[-5.19,-3.53],[-4.824,-5.3]],
  groundNapM: 1.956,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120828,488666,120846,488684&WIDTH=36&HEIGHT=36&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [5.345,1.535,3.075],
      [1.02,5.555,3.075],
      [-5.35,-1.54,3.075],
      [-5.35,-1.54,-0.55],
      [1.02,5.555,-0.55],
      [5.345,1.535,-0.55],
      [-1.035,-5.54,3.075],
      [-1.035,-5.54,-0.55],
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
    line: [[5.345,1.535],[1.02,5.555]],
    storeys: [[0.38,2.79,0.76]],
    bays: 1,
    entrance: 0,
    arch: 1.08,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[-5.35,-1.54],[-1.035,-5.54]],
    storeys: [[0.38,2.79,0.76]],
    bays: 1,
    entrance: -1,
    arch: 1.08,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-99-amsterdam",
  name: "Tussen de Bogen 99 (Amsterdam)",
  description: "Tussen de Bogen 99 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
