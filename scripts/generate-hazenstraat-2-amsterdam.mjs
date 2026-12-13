// Hazenstraat 2 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174532",
  origin: [120436.16,487116.23],
  groundHeight: 43.668,
  groundSamplePoints: [[4.337,1.739],[3.423,3.959],[5.251,-0.48],[5.308,2.139]],
  groundNapM: 0.678,
  parts: [
  {
    vertices: [
      [1.937,4.013,-0.55],
      [4.917,-3.226,-0.55],
      [-0.989,-5.709,-0.55],
      [-5.104,3.004,-0.55],
      [0.194,5.209,-0.55],
      [0.783,3.889,-0.55],
      [4.11,-3.565,-0.55],
      [4.11,-3.565,10.188],
      [4.917,-3.226,10.209],
      [-0.989,-5.709,12.815],
      [4.11,-3.565,12.781],
      [0.783,3.889,10.13],
      [0.783,3.889,12.789],
      [0.194,5.209,12.791],
      [-5.104,3.004,12.825],
      [1.937,4.013,10.158],
    ],
    faces: [
      [0,1,6],
      [5,2,3],
      [3,4,5],
      [5,0,6],
      [2,5,6],
      [7,6,1],
      [1,8,7],
      [7,2,6],
      [7,10,9],
      [2,7,9],
      [11,12,7],
      [10,7,12],
      [3,14,13],
      [13,4,3],
      [9,3,2],
      [3,9,14],
      [4,13,11],
      [11,5,4],
      [12,11,13],
      [5,11,0],
      [15,0,11],
      [0,15,1],
      [8,1,15],
      [9,10,12],
      [13,14,12],
      [9,12,14],
      [11,7,15],
      [8,15,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.105,3.017],[-0.99,-5.697]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.01,0.678],[4.2,6.17,0.65],[7.18,9.15,0.65],[10.16,12.14,0.65]],
    depth: 0.16,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "hazenstraat-2-amsterdam",
  name: "Hazenstraat 2 (Amsterdam)",
  description: "Hazenstraat 2 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 3 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003353?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
