// Willemsstraat 175 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172958",
  origin: [120570.04,488201.37],
  groundHeight: 43.474,
  groundSamplePoints: [[-3.079,-0.717],[-2.84,-1.747],[-3.317,0.314],[-4.102,-0.953]],
  groundNapM: 0.484,
  parts: [
  {
    vertices: [
      [-2.24,1.649,-0.55],
      [1.286,2.465,-0.55],
      [2.239,-1.656,-0.55],
      [-1.287,-2.472,-0.55],
      [1.286,2.465,4.902],
      [-2.24,1.649,4.917],
      [2.239,-1.656,4.914],
      [-1.287,-2.472,4.929],
    ],
    faces: [
      [0,1,2],
      [2,3,0],
      [0,5,4],
      [4,1,0],
      [1,4,2],
      [6,2,4],
      [5,0,3],
      [3,7,5],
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
    line: [[-2.24,1.648],[-1.287,-2.473]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.24,0.72]],
    depth: 0.41,
    arch: 0,
    crown: 4.88,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-175-amsterdam",
  name: "Willemsstraat 175 (Amsterdam)",
  description: "Willemsstraat 175 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
