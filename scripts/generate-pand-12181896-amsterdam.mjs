// Pand 12181896 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012181896",
  origin: [122158.52,487104.36],
  groundHeight: 45.143,
  groundSamplePoints: [[-1.322,1.946],[-0.764,2.326],[-1.88,1.566],[-1.912,2.814]],
  groundNapM: 2.153,
  parts: [
  {
    vertices: [
      [-1.679,0.057,-0.55],
      [0.555,1.576,-0.55],
      [1.68,-0.079,-0.55],
      [-0.554,-1.598,-0.55],
      [0.555,1.576,2.543],
      [-1.679,0.057,2.542],
      [1.68,-0.079,2.332],
      [-0.554,-1.598,2.331],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,1],
      [4,1,5],
      [1,4,6],
      [6,2,1],
      [7,0,3],
      [0,7,5],
      [7,3,2],
      [2,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.554,1.589],[-1.679,0.07]],
    margin: 0.42,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,1.84,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12181896-amsterdam",
  name: "Pand 12181896 (Amsterdam)",
  description: "Pand 12181896 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
