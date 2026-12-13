// Tussen de Bogen 93 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171448",
  origin: [120852.58,488660.87],
  groundHeight: 44.702,
  groundSamplePoints: [[4.111,4.498],[5.219,3.469],[3.003,5.527],[4.825,5.268]],
  groundNapM: 1.712,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120844,488652,120861,488670&WIDTH=34&HEIGHT=36&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [5.41,1.45,3.281],
      [0.975,5.565,3.281],
      [-5.4,-1.49,3.281],
      [-5.4,-1.49,-0.55],
      [0.975,5.565,-0.55],
      [5.41,1.45,-0.55],
      [-1.03,-5.545,3.281],
      [-1.03,-5.545,-0.55],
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
    line: [[5.41,1.45],[0.975,5.565]],
    storeys: [[0.38,2.99,0.76]],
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
    line: [[-5.4,-1.49],[-1.03,-5.545]],
    storeys: [[0.38,2.99,0.76]],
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
  slug: "tussen-de-bogen-93-amsterdam",
  name: "Tussen de Bogen 93 (Amsterdam)",
  description: "Tussen de Bogen 93 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
