// Tussen de Bogen 10–16 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012169277",
  origin: [121043.5,488508.78],
  groundHeight: 44.105,
  groundSamplePoints: [[4.815,5.954],[8.949,2.586],[0.68,9.322],[5.478,6.768]],
  groundNapM: 1.115,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121028,488493,121059,488524&WIDTH=62&HEIGHT=62&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [3.445,-10.88,3.987],
      [2.825,-11.665,3.987],
      [3.54,-12.23,3.987],
      [3.54,-12.23,-0.55],
      [2.825,-11.665,-0.55],
      [3.445,-10.88,-0.55],
      [12.23,-1.83,3.987],
      [12.23,-1.83,-0.55],
      [-4.305,11.645,3.987],
      [-12.08,2.075,3.987],
      [-1.83,-6.7,3.987],
      [-1.83,-6.7,-0.55],
      [-12.08,2.075,-0.55],
      [-4.305,11.645,-0.55],
    ],
    faces: [
      [0,1,2],
      [3,4,5],
      [6,0,2],
      [3,5,7],
      [8,9,10],
      [11,12,13],
      [6,8,10],
      [11,13,7],
      [0,6,10],
      [11,7,5],
      [5,4,0],
      [0,4,1],
      [4,3,1],
      [1,3,2],
      [3,7,2],
      [2,7,6],
      [13,12,8],
      [8,12,9],
      [12,11,9],
      [9,11,10],
      [7,13,6],
      [6,13,8],
      [11,5,10],
      [10,5,0],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[12.23,-1.83],[-4.305,11.645]],
    storeys: [[0.38,3.7,0.76]],
    bays: 4,
    entrance: 0,
    arch: 1.4,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[-12.08,2.075],[3.445,-10.88]],
    storeys: [[0.38,3.7,0.76]],
    bays: 4,
    entrance: -1,
    arch: 1.36,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "tussen-de-bogen-1016-amsterdam",
  name: "Tussen de Bogen 10–16 (Amsterdam)",
  description: "Tussen de Bogen 10–16 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
