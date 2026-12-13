// Prinsengracht 109 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012177323",
  origin: [120979.14,487956.66],
  groundHeight: 43.98,
  groundSamplePoints: [[-3.647,2.049],[-3.057,3.094],[-4.236,1.003],[-4.561,2.565]],
  groundNapM: 0.99,
  parts: [
  {
    vertices: [
      [-3.485,-0.785,-0.55],
      [-3.426,-0.676,-0.55],
      [-3.59,-0.586,-0.55],
      [-1.293,3.487,-0.55],
      [3.642,0.709,-0.55],
      [1.288,-3.472,-0.55],
      [1.008,2.193,-0.55],
      [-1.352,-1.986,-0.55],
      [1.288,-3.472,8.045],
      [3.642,0.709,8.012],
      [-1.293,3.487,8.431],
      [-3.59,-0.586,8.473],
      [-3.426,-0.676,8.732],
      [1.008,2.193,12.088],
      [-3.485,-0.785,8.737],
      [-1.352,-1.986,12.13],
    ],
    faces: [
      [1,3,6],
      [6,4,5],
      [1,7,0],
      [3,1,2],
      [7,6,5],
      [7,1,6],
      [4,9,5],
      [8,5,9],
      [10,3,2],
      [2,11,10],
      [11,2,1],
      [1,12,11],
      [3,10,6],
      [13,6,10],
      [12,1,0],
      [0,14,12],
      [14,0,7],
      [7,15,14],
      [8,7,5],
      [7,8,15],
      [6,13,9],
      [9,4,6],
      [12,13,10],
      [10,11,12],
      [12,14,15],
      [13,12,15],
      [15,8,9],
      [9,13,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.292,3.476],[-3.65,-0.705]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.23,0.52],[4.31,5.96,0.52],[6.86,8.5,0.52]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.14,
    sill: true,
    ledge: 3.75,
  },
  {
    line: [[-3.65,-0.705],[1.289,-3.485]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,3.24,0.607],[4.32,5.97,0.58],[6.87,8.52,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-109-amsterdam",
  name: "Prinsengracht 109 (Amsterdam)",
  description: "Prinsengracht 109 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004580?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
