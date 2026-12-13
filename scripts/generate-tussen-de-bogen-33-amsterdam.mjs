// Tussen de Bogen 33 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176289",
  origin: [121009.49,488515.34],
  groundHeight: 44.904,
  groundSamplePoints: [[-3.982,-4.433],[-2.867,-5.425],[-5.097,-3.441],[-4.68,-5.217]],
  groundNapM: 1.914,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121001,488506,121018,488524&WIDTH=34&HEIGHT=36&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [5.305,1.395,2.968],
      [0.865,5.44,2.968],
      [-0.855,-5.41,2.968],
      [-0.855,-5.41,-0.55],
      [0.865,5.44,-0.55],
      [5.305,1.395,-0.55],
      [-5.315,-1.44,2.968],
      [-5.315,-1.44,-0.55],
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
    line: [[5.305,1.395],[0.865,5.44]],
    storeys: [[0.38,2.68,0.76]],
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
    line: [[-5.315,-1.44],[-0.855,-5.41]],
    storeys: [[0.38,2.68,0.76]],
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
  slug: "tussen-de-bogen-33-amsterdam",
  name: "Tussen de Bogen 33 (Amsterdam)",
  description: "Tussen de Bogen 33 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
