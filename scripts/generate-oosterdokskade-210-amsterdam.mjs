// Oosterdokskade 210 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170750",
  origin: [122527.96,487850.52],
  groundHeight: 43.809,
  groundSamplePoints: [[8.356,1.036],[9.91,-11.389],[6.802,13.461],[9.397,1.166]],
  groundNapM: 0.819,
  source: "BAG en AHN6",
  sourceUrl: "https://api.ellipsis-drive.com/v3/ogc/wcs/22f5740b-1276-42e0-9d2d-dd2a9745e928?SERVICE=WCS&VERSION=1.0.0&REQUEST=GetCoverage&requestedEpsg=28992&CRS=EPSG:28992&COVERAGE=c936131a-2c4f-44ce-b321-a085c6c0ce3b&BBOX=122514,487821,122542,487880&WIDTH=56&HEIGHT=118&FORMAT=GeoTIFF",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour. Voor de ruimte onder het spoor is een dekdikte van circa 0,86 m aangehouden.",
  parts: [
  {
    vertices: [
      [10.125,-23.98,4.733],
      [3.91,25.72,4.733],
      [-3.945,-25.7,4.733],
      [-3.945,-25.7,-0.55],
      [3.91,25.72,-0.55],
      [10.125,-23.98,-0.55],
      [-10.11,24.02,4.733],
      [-10.11,24.02,-0.55],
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
    line: [[-10.11,24.02],[-3.945,-25.7]],
    storeys: [[0.38,4.44,0.76]],
    bays: 9,
    entrance: 0,
    arch: 1.5,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[10.125,-23.98],[3.91,25.72]],
    storeys: [[0.38,4.44,0.76]],
    bays: 9,
    entrance: -1,
    arch: 1.5,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[-3.945,-25.7],[10.125,-23.98]],
    storeys: [[0.38,4.44,0.76]],
    bays: 3,
    entrance: -1,
    arch: 1.28,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
  {
    line: [[3.91,25.72],[-10.11,24.02]],
    storeys: [[0.38,4.44,0.76]],
    bays: 3,
    entrance: -1,
    arch: 1.27,
    margin: 0.34,
    depth: 0.46,
    crown: null,
    ledge: null,
    sill: false,
  },
];

await canalBuilding(survey, facades, {
  slug: "oosterdokskade-210-amsterdam",
  name: "Oosterdokskade 210 (Amsterdam)",
  description: "Oosterdokskade 210 in Amsterdam. De hoge boognissen volgen de richting van het viaduct. Het dek is teruggerekend uit het AHN met 0,86 m gereserveerd voor de bovenbouw. De boogbreedtes en dagmaten zijn benaderingen.",
  references: [],
});
