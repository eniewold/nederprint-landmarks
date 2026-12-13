// Blankenstraat 378 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180810",
  origin: [123993.03,487098.19],
  groundHeight: 43.81,
  groundSamplePoints: [[2.03,2.0],[1.01,3.031],[3.05,0.969],[2.776,2.739]],
  groundNapM: 0.82,
  parts: [
  {
    vertices: [
      [3.11,-1.01,-0.55],
      [0.98,-3.117,-0.55],
      [-3.102,1.005,-0.55],
      [-0.97,3.113,-0.55],
      [0.98,-3.117,13.884],
      [3.11,-1.01,13.697],
      [-0.97,3.113,13.812],
      [-3.102,1.005,13.999],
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
    line: [[3.11,-1.011],[-0.97,3.112]],
    margin: 0.44,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.25,0.618],[4.44,6.64,0.618],[7.65,9.86,0.618],[10.87,13.07,0.618]],
    depth: 0.41,
    arch: 0,
    crown: 13.71,
    sill: false,
    ledge: 3.77,
  },
];

await canalBuilding(survey, facades, {
  slug: "blankenstraat-378-amsterdam",
  name: "Blankenstraat 378 (Amsterdam)",
  description: "Blankenstraat 378 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002951?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
