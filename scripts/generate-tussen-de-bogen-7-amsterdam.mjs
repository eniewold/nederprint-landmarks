// Tussen de Bogen 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012165207",
  origin: [121098.0,488456.15],
  groundHeight: 44.301,
  groundSamplePoints: [[-6.449,-10.575],[-7.651,-9.832],[-5.247,-11.319],[-7.001,-11.468]],
  groundNapM: 1.311,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121086,488442,121110,488471&WIDTH=48&HEIGHT=58&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [8.16,7.99,3.683],
      [3.305,10.865,3.683],
      [-3.335,-10.915,3.683],
      [-3.335,-10.915,-0.55],
      [3.305,10.865,-0.55],
      [8.16,7.99,-0.55],
      [-8.14,-7.94,3.683],
      [-8.14,-7.94,-0.55],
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
    line: [[-8.14,-7.94],[-3.335,-10.915]],
    storeys: [[0.38,3.39,0.76]],
    bays: 1,
    entrance: 0,
    arch: 1.29,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[8.16,7.99],[3.305,10.865]],
    storeys: [[0.38,3.39,0.76]],
    bays: 1,
    entrance: -1,
    arch: 1.29,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-7-amsterdam",
  name: "Tussen de Bogen 7 (Amsterdam)",
  description: "Tussen de Bogen 7 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
