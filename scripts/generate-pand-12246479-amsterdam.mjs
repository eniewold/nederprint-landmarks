// Pand 12246479 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246479",
  origin: [120689.7,488174.98],
  groundHeight: 43.581,
  groundSamplePoints: [[2.535,0.576],[2.346,1.405],[2.724,-0.253],[3.559,0.81]],
  groundNapM: 0.591,
  parts: [
  {
    vertices: [
      [-1.596,1.389,-0.55],
      [0.841,1.946,-0.55],
      [1.597,-1.369,-0.55],
      [-0.841,-1.926,-0.55],
      [1.597,-1.369,1.346],
      [0.841,1.946,2.005],
      [-0.841,-1.926,2.519],
      [-1.596,1.389,2.59],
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
    line: [[-1.596,1.379],[-0.841,-1.936]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.74,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12246479-amsterdam",
  name: "Pand 12246479 (Amsterdam)",
  description: "Pand 12246479 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
