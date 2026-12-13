// Baanbrugsteeg 1 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172123",
  origin: [120806.74,488544.13],
  groundHeight: 44.14,
  groundSamplePoints: [[-3.386,2.879],[-3.944,2.279],[-2.828,3.479],[-4.155,3.594]],
  groundNapM: 1.15,
  parts: [
  {
    vertices: [
      [0.769,-3.192,-0.55],
      [-3.514,0.763,-0.55],
      [-1.28,3.163,-0.55],
      [1.448,0.535,-0.55],
      [2.247,1.328,-0.55],
      [3.615,-0.052,-0.55],
      [2.247,1.328,7.093],
      [1.448,0.535,7.1],
      [3.615,-0.052,7.116],
      [-3.514,0.763,7.077],
      [0.769,-3.192,7.143],
      [-1.28,3.163,7.057],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [3,7,6],
      [6,4,3],
      [4,6,5],
      [8,5,6],
      [9,1,0],
      [0,10,9],
      [11,2,1],
      [1,9,11],
      [2,11,3],
      [7,3,11],
      [5,8,0],
      [10,0,8],
      [11,9,7],
      [8,6,7],
      [10,7,9],
      [10,8,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.281,3.159],[-3.514,0.759]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.24,0.72],[4.43,6.39,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 7.03,
    sill: false,
    ledge: 3.76,
  },
];

await canalBuilding(survey, facades, {
  slug: "baanbrugsteeg-1-12172123-amsterdam",
  name: "Baanbrugsteeg 1 (Amsterdam)",
  description: "Baanbrugsteeg 1 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002771?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
