// Pand 12176522 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176522",
  origin: [120893.22,486677.69],
  groundHeight: 44.076,
  groundSamplePoints: [[2.201,2.399],[1.136,3.376],[3.266,1.423],[2.91,3.173]],
  groundNapM: 1.086,
  source: "BAG en AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [-0.84,3.355,3.08],
      [-3.38,0.505,3.08],
      [0.78,-3.32,3.08],
      [0.78,-3.32,-0.55],
      [-3.38,0.505,-0.55],
      [-0.84,3.355,-0.55],
      [3.42,-0.55,3.08],
      [3.42,-0.55,-0.55],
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
    line: [[3.419,-0.549],[-0.842,3.357]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.4,0.616]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[0.778,-3.322],[3.419,-0.549]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,2.4,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12176522-amsterdam",
  name: "Pand 12176522 (Amsterdam)",
  description: "Pand 12176522 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
