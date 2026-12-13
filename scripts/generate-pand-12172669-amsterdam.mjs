// Pand 12172669 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172669",
  origin: [120602.41,487825.14],
  groundHeight: 43.839,
  groundSamplePoints: [[1.3,-3.872],[2.906,-3.357],[-0.307,-4.387],[1.62,-4.872]],
  groundNapM: 0.849,
  parts: [
  {
    vertices: [
      [-4.09,1.491,-0.55],
      [0.444,3.064,-0.55],
      [1.986,-2.229,-0.55],
      [-2.323,-3.61,-0.55],
      [1.986,-2.229,2.812],
      [0.444,3.064,2.885],
      [-2.323,-3.61,2.82],
      [-4.09,1.491,2.893],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [1,5,4],
      [4,2,1],
      [4,3,2],
      [3,4,6],
      [6,0,3],
      [0,6,7],
      [0,7,5],
      [5,1,0],
      [6,4,7],
      [5,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.986,-2.229],[0.444,3.064]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,2.15,0.594]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12172669-amsterdam",
  name: "Pand 12172669 (Amsterdam)",
  description: "Pand 12172669 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/","https://api.pdok.nl/kadaster/bgt/ogc/v1/collections/pand"],
});
