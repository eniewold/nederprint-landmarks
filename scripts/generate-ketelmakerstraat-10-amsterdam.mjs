// Ketelmakerstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167544",
  origin: [121109.83,488448.04],
  groundHeight: 43.845,
  groundSamplePoints: [[6.934,11.394],[5.737,12.103],[8.13,10.686],[7.469,12.298]],
  groundNapM: 0.855,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=121098,488433,121122,488463&WIDTH=48&HEIGHT=60&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [8.64,8.815,4.105],
      [3.855,11.65,4.105],
      [-3.86,-11.67,4.105],
      [-3.86,-11.67,-0.55],
      [3.855,11.65,-0.55],
      [8.64,8.815,-0.55],
      [-8.62,-8.77,4.105],
      [-8.62,-8.77,-0.55],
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
    line: [[-8.62,-8.77],[-3.86,-11.67]],
    storeys: [[0.38,3.82,0.76]],
    bays: 1,
    entrance: 0,
    arch: 1.44,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[8.64,8.815],[3.855,11.65]],
    storeys: [[0.38,3.82,0.76]],
    bays: 1,
    entrance: -1,
    arch: 1.44,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "ketelmakerstraat-10-amsterdam",
  name: "Ketelmakerstraat 10 (Amsterdam)",
  description: "Ketelmakerstraat 10 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: ["https://arcam.nl/architectuur-gids/tussen-de-bogen/"],
});
