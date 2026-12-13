// Westerstraat 116 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173572",
  origin: [120691.95,487976.1],
  groundHeight: 43.531,
  groundSamplePoints: [[1.87,-6.262],[0.778,-6.581],[2.962,-5.944],[2.164,-7.27]],
  groundNapM: 0.541,
  parts: [
  {
    vertices: [
      [3.639,-4.195,-0.55],
      [0.018,-5.205,-0.55],
      [0.074,-5.368,-0.55],
      [-0.691,-5.592,-0.55],
      [-3.67,4.326,-0.55],
      [0.686,5.633,-0.55],
      [1.345,3.441,-0.55],
      [-3.282,4.442,-0.55],
      [-3.19,2.725,-0.55],
      [1.345,3.441,7.447],
      [0.686,5.633,7.105],
      [-0.691,-5.592,16.114],
      [0.074,-5.368,16.13],
      [0.018,-5.205,16.129],
      [-3.19,2.725,16.052],
      [-3.67,4.326,14.644],
      [-2.72,2.799,16.062],
      [-2.72,2.799,7.988],
      [-3.282,4.442,7.739],
      [-3.282,4.442,14.606],
      [3.639,-4.195,16.203],
      [1.345,3.441,16.147],
    ],
    faces: [
      [6,0,1],
      [1,2,3],
      [7,8,4],
      [7,5,6],
      [8,1,3],
      [6,8,7],
      [8,6,1],
      [5,10,6],
      [9,6,10],
      [11,3,2],
      [2,12,11],
      [1,13,2],
      [12,2,13],
      [14,8,3],
      [3,11,14],
      [15,4,8],
      [8,14,15],
      [18,19,17],
      [16,17,19],
      [7,18,10],
      [10,5,7],
      [4,15,18],
      [18,7,4],
      [19,18,15],
      [13,1,0],
      [0,20,13],
      [9,21,20],
      [0,6,9],
      [9,20,0],
      [17,16,21],
      [21,9,17],
      [14,16,19],
      [19,15,14],
      [13,20,21],
      [11,12,13],
      [16,14,13],
      [13,21,16],
      [11,13,14],
      [10,18,17],
      [17,9,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.692,-5.604],[3.675,-4.329]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.05,0.72],[4.24,6.29,0.65],[7.3,9.34,0.65],[10.35,12.4,0.65],[13.41,15.45,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 16.09,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "westerstraat-116-amsterdam",
  name: "Westerstraat 116 (Amsterdam)",
  description: "Westerstraat 116 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004855?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
