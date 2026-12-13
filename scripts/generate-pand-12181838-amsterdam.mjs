// Pand 12181838 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181838",
  origin: [122172.13,486313.75],
  groundHeight: 44.102,
  groundSamplePoints: [[-0.761,2.712],[-1.837,2.413],[0.315,3.011],[-1.042,3.724]],
  groundNapM: 1.112,
  source: "BAG en AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.755,2.01,4.095],
      [-2.55,0.815,4.095],
      [-1.745,-2.02,4.095],
      [-1.745,-2.02,-0.55],
      [-2.55,0.815,-0.55],
      [1.755,2.01,-0.55],
      [2.55,-0.79,4.095],
      [2.55,-0.79,-0.55],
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
    line: [[1.753,2.01],[-2.551,0.813]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.41,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.745,-2.022],[2.549,-0.791]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.41,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181838-amsterdam",
  name: "Pand 12181838 (Amsterdam)",
  description: "Pand 12181838 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
