// Rozengracht 140 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174084",
  origin: [120371.82,487396.23],
  groundHeight: 43.544,
  groundSamplePoints: [[1.329,-3.508],[0.084,-3.968],[2.575,-3.047],[1.694,-4.492]],
  groundNapM: 0.554,
  parts: [
  {
    vertices: [
      [3.356,-1.329,-0.55],
      [-1.627,-3.172,-0.55],
      [-3.358,1.311,-0.55],
      [1.643,3.16,-0.55],
      [-1.627,-3.172,3.667],
      [3.356,-1.329,3.626],
      [1.643,3.16,3.676],
      [-3.358,1.311,3.717],
    ],
    faces: [
      [3,1,2],
      [1,3,0],
      [5,1,0],
      [1,5,4],
      [3,6,5],
      [5,0,3],
      [4,2,1],
      [2,4,7],
      [2,7,6],
      [6,3,2],
      [4,5,6],
      [6,7,4],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.63,-3.163],[3.352,-1.32]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,2.96,0.576]],
    depth: 0.41,
    arch: 0.35,
    crown: 3.6,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "rozengracht-140-amsterdam",
  name: "Rozengracht 140 (Amsterdam)",
  description: "Rozengracht 140 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004424?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
