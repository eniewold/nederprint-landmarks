// Lindengracht 151 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173647",
  origin: [120691.13,488078.57],
  groundHeight: 43.534,
  groundSamplePoints: [[3.933,0.96],[4.164,0.008],[3.702,1.912],[4.953,1.208]],
  groundNapM: 0.544,
  parts: [
  {
    vertices: [
      [3.083,-1.251,-0.55],
      [-2.326,-2.563,-0.55],
      [-2.453,-2.076,-0.55],
      [-2.264,-2.021,-0.55],
      [-3.068,1.286,-0.55],
      [2.16,2.557,-0.55],
      [0.742,-1.818,-0.55],
      [-0.231,1.976,-0.55],
      [3.083,-1.251,6.646],
      [2.16,2.557,6.465],
      [0.742,-1.818,10.739],
      [-0.231,1.976,10.644],
      [-2.264,-2.021,5.92],
      [-2.453,-2.076,5.601],
      [-3.068,1.286,5.908],
      [-2.326,-2.563,5.615],
    ],
    faces: [
      [5,0,6],
      [3,1,2],
      [3,4,7],
      [7,5,6],
      [1,3,6],
      [3,7,6],
      [5,9,0],
      [8,0,9],
      [8,6,0],
      [6,8,10],
      [7,11,9],
      [9,5,7],
      [2,13,3],
      [12,3,13],
      [14,4,3],
      [3,12,14],
      [13,2,1],
      [1,15,13],
      [4,14,7],
      [11,7,14],
      [15,1,6],
      [6,10,15],
      [10,8,11],
      [9,11,8],
      [14,10,11],
      [10,14,12],
      [12,13,15],
      [10,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.083,-1.262],[2.159,2.545]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.96,0.72],[5.04,6.73,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 7.37,
    sill: true,
    ledge: 4.48,
  },
  {
    line: [[-3.068,1.275],[-2.327,-2.576]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.41,0.72],[4.49,5.85,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "lindengracht-151-amsterdam",
  name: "Lindengracht 151 (Amsterdam)",
  description: "Lindengracht 151 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004184?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
