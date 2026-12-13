// Kromme Palmstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172073",
  origin: [120638.38,488399.75],
  groundHeight: 43.416,
  groundSamplePoints: [[1.521,3.74],[3.212,3.053],[-0.169,4.427],[1.917,4.713]],
  groundNapM: 0.426,
  parts: [
  {
    vertices: [
      [2.367,-3.868,-0.55],
      [-4.394,-1.12,-0.55],
      [-2.368,3.868,-0.55],
      [4.395,1.118,-0.55],
      [-3.29,1.597,-0.55],
      [3.473,-1.147,-0.55],
      [0.086,-2.941,-0.55],
      [4.395,1.118,7.609],
      [-2.368,3.868,7.727],
      [-3.29,1.597,9.078],
      [-4.394,-1.12,9.061],
      [0.086,-2.941,5.973],
      [0.086,-2.941,9.089],
      [-0.005,-1.523,7.655],
      [-0.005,-1.523,9.093],
      [3.473,-1.147,9.767],
      [2.367,-3.868,5.93],
      [-3.29,1.597,9.889],
      [0.323,0.131,9.101],
      [0.323,0.131,9.824],
      [0.214,-0.422,9.098],
    ],
    faces: [
      [5,2,3],
      [5,0,6],
      [6,1,4],
      [2,5,4],
      [5,6,4],
      [2,8,7],
      [7,3,2],
      [10,4,1],
      [4,10,9],
      [11,1,6],
      [11,12,10],
      [1,11,10],
      [13,14,12],
      [12,11,13],
      [3,7,5],
      [15,5,7],
      [5,15,16],
      [16,0,5],
      [16,6,0],
      [6,16,11],
      [8,2,4],
      [9,17,8],
      [8,4,9],
      [19,9,18],
      [9,19,17],
      [19,18,20],
      [13,20,14],
      [16,13,11],
      [20,16,15],
      [15,19,20],
      [16,20,13],
      [8,17,19],
      [15,7,19],
      [8,19,7],
      [10,12,14],
      [18,9,20],
      [14,20,10],
      [9,10,20],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.394,1.115],[-2.368,3.864]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.32,0.561],[5.4,7.42,0.561]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.06,
    sill: true,
    ledge: 4.84,
  },
];

await canalBuilding(survey, facades, {
  slug: "kromme-palmstraat-2-amsterdam",
  name: "Kromme Palmstraat 2 (Amsterdam)",
  description: "Kromme Palmstraat 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004052?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
