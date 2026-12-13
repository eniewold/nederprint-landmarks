// Alexanderkade 17 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012244366",
  origin: [123275.78,486329.87],
  groundHeight: 44.186,
  groundSamplePoints: [[2.796,2.79],[2.284,3.304],[3.307,2.276],[3.54,3.531]],
  groundNapM: 1.196,
  parts: [
  {
    vertices: [
      [0.812,2.864,-0.55],
      [2.858,0.81,-0.55],
      [-0.828,-2.858,-0.55],
      [-2.873,-0.804,-0.55],
      [2.858,0.81,2.585],
      [0.812,2.864,2.586],
      [-0.828,-2.858,2.474],
      [-2.873,-0.804,2.475],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [6,2,1],
      [1,4,6],
      [3,7,0],
      [5,0,7],
      [6,3,2],
      [3,6,7],
      [4,5,6],
      [7,6,5],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.862,0.81],[0.816,2.865]],
    margin: 0.43,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,1.9,0.72]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "alexanderkade-17-12244366-amsterdam",
  name: "Alexanderkade 17 (Amsterdam)",
  description: "Alexanderkade 17 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002683?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
