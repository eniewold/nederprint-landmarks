// Pand 12174612 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174612",
  origin: [120714.97,487126.28],
  groundHeight: 43.943,
  groundSamplePoints: [[2.73,-0.168],[2.641,-1.615],[2.819,1.28],[3.778,-0.232]],
  groundNapM: 0.953,
  source: "BAG en AHN",
  sourceUrl: "https://service.pdok.nl/rws/ahn/wcs/v1_0",
  attribution: "Kadaster (BAG) en Actueel Hoogtebestand Nederland. Dak gereconstrueerd uit hoogtemetingen binnen de pandcontour.",
  parts: [
  {
    vertices: [
      [1.56,2.81,3.768],
      [-1.2,2.98,3.768],
      [1.205,-2.98,3.768],
      [1.205,-2.98,-0.55],
      [-1.2,2.98,-0.55],
      [1.56,2.81,-0.55],
      [-1.56,-2.81,3.768],
      [-1.56,-2.81,-0.55],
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
    line: [[1.204,-2.98],[1.561,2.811]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.09,0.618]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12174612-amsterdam",
  name: "Pand 12174612 (Amsterdam)",
  description: "Pand 12174612 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
