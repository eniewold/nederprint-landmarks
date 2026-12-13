// Tussen de Bogen 13 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012175522",
  origin: [121077.05,488463.32],
  groundHeight: 44.597,
  groundSamplePoints: [[-3.518,-5.246],[-2.276,-6.042],[-4.76,-4.45],[-4.085,-6.13]],
  groundNapM: 1.607,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121068,488454,121086,488473&WIDTH=36&HEIGHT=38&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [5.17,2.625,3.296],
      [0.535,5.76,3.296],
      [-0.305,-5.7,3.296],
      [-0.305,-5.7,-0.55],
      [0.535,5.76,-0.55],
      [5.17,2.625,-0.55],
      [-5.275,-2.515,3.296],
      [-5.275,-2.515,-0.55],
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
    line: [[-5.275,-2.515],[-0.305,-5.7]],
    storeys: [[0.38,3.01,0.76]],
    bays: 1,
    entrance: 0,
    arch: 1.15,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[5.17,2.625],[0.535,5.76]],
    storeys: [[0.38,3.01,0.76]],
    bays: 1,
    entrance: -1,
    arch: 1.15,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-13-amsterdam",
  name: "Tussen de Bogen 13 (Amsterdam)",
  description: "Tussen de Bogen 13 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
