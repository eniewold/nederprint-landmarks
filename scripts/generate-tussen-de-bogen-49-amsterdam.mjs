// Tussen de Bogen 49 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167836",
  origin: [120967.55,488554.15],
  groundHeight: 44.886,
  groundSamplePoints: [[-4.078,-4.422],[-2.981,-5.44],[-5.175,-3.404],[-4.792,-5.191]],
  groundNapM: 1.896,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=120959,488545,120976,488563&WIDTH=34&HEIGHT=36&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [5.355,1.4,3.012],
      [0.985,5.475,3.012],
      [-5.355,-1.395,3.012],
      [-5.355,-1.395,-0.55],
      [0.985,5.475,-0.55],
      [5.355,1.4,-0.55],
      [-0.965,-5.47,3.012],
      [-0.965,-5.47,-0.55],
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
    line: [[-5.355,-1.395],[-0.965,-5.47]],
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
    line: [[5.355,1.4],[0.985,5.475]],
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
  slug: "tussen-de-bogen-49-amsterdam",
  name: "Tussen de Bogen 49 (Amsterdam)",
  description: "Tussen de Bogen 49 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
