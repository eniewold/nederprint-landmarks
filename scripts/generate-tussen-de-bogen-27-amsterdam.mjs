// Tussen de Bogen 27 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176287",
  origin: [121025.85,488501.18],
  groundHeight: 44.79,
  groundSamplePoints: [[-3.839,-4.528],[-2.668,-5.509],[-5.011,-3.546],[-4.513,-5.333]],
  groundNapM: 1.8,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121017,488492,121035,488510&WIDTH=36&HEIGHT=36&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [5.315,1.635,3.121],
      [0.665,5.43,3.121],
      [-0.63,-5.455,3.121],
      [-0.63,-5.455,-0.55],
      [0.665,5.43,-0.55],
      [5.315,1.635,-0.55],
      [-5.315,-1.53,3.121],
      [-5.315,-1.53,-0.55],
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
    line: [[-5.315,-1.53],[-0.63,-5.455]],
    storeys: [[0.38,2.83,0.76]],
    bays: 1,
    entrance: 0,
    arch: 1.09,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[5.315,1.635],[0.665,5.43]],
    storeys: [[0.38,2.83,0.76]],
    bays: 1,
    entrance: -1,
    arch: 1.09,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-27-amsterdam",
  name: "Tussen de Bogen 27 (Amsterdam)",
  description: "Tussen de Bogen 27 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
