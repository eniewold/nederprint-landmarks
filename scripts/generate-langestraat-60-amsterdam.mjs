// Langestraat 60 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179679",
  origin: [121239.86,487882.88],
  groundHeight: 43.583,
  groundSamplePoints: [[1.763,3.058],[3.232,2.123],[0.294,3.992],[2.327,3.944]],
  groundNapM: 0.593,
  parts: [
  {
    vertices: [
      [1.78,-3.873,-0.55],
      [-3.975,0.08,-0.55],
      [-1.898,3.774,-0.55],
      [3.977,0.035,-0.55],
      [2.879,0.733,-0.55],
      [0.459,-2.967,-0.55],
      [3.977,0.035,6.082],
      [2.879,0.733,3.283],
      [0.459,-2.967,3.311],
      [-3.975,0.08,3.379],
      [1.78,-3.873,6.756],
      [-1.898,3.774,3.356],
    ],
    faces: [
      [5,3,0],
      [4,5,1],
      [1,2,4],
      [3,5,4],
      [4,7,3],
      [6,3,7],
      [8,1,5],
      [1,8,9],
      [3,6,0],
      [10,0,6],
      [11,2,1],
      [1,9,11],
      [8,5,0],
      [0,10,8],
      [2,11,7],
      [7,4,2],
      [8,10,6],
      [6,7,8],
      [9,8,7],
      [7,11,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.976,0.05],[-1.899,3.788]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.65,0.536]],
    depth: 0.41,
    arch: 0.35,
    crown: 3.29,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "langestraat-60-amsterdam",
  name: "Langestraat 60 (Amsterdam)",
  description: "Langestraat 60 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004126?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
