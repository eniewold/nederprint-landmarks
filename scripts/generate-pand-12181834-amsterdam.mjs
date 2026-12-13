// Pand 12181834 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181834",
  origin: [122176.35,486314.94],
  groundHeight: 44.019,
  groundSamplePoints: [[-0.753,2.698],[-1.791,2.409],[0.285,2.986],[-1.034,3.709]],
  groundNapM: 1.029,
  source: "BAG en AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.685,1.975,5.245],
      [-2.465,0.82,5.245],
      [-1.67,-1.98,5.245],
      [-1.67,-1.98,-0.55],
      [-2.465,0.82,-0.55],
      [1.685,1.975,-0.55],
      [2.475,-0.795,5.245],
      [2.475,-0.795,-0.55],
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
    line: [[1.684,1.974],[-2.467,0.82]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.56,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
  {
    line: [[-1.671,-1.981],[2.476,-0.793]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,4.56,0.72]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181834-amsterdam",
  name: "Pand 12181834 (Amsterdam)",
  description: "Pand 12181834 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
