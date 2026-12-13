// Korsjespoortsteeg 7 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179592",
  origin: [121235.07,487818.41],
  groundHeight: 43.721,
  groundSamplePoints: [[4.133,5.84],[4.691,5.454],[3.575,6.225],[4.73,6.704]],
  groundNapM: 0.731,
  parts: [
  {
    vertices: [
      [2.251,5.486,-0.55],
      [4.483,3.943,-0.55],
      [-2.256,-5.524,-0.55],
      [-4.486,-3.979,-0.55],
      [-3.194,-2.164,-0.55],
      [-0.673,-3.299,-0.55],
      [0.1,2.464,-0.55],
      [4.483,3.943,11.136],
      [2.251,5.486,11.074],
      [0.1,2.464,9.043],
      [0.1,2.464,10.808],
      [-3.194,-2.164,2.866],
      [-3.194,-2.164,8.946],
      [-0.673,-3.299,10.5],
      [-0.673,-3.299,3.982],
      [-4.486,-3.979,2.894],
      [-2.256,-5.524,4.017],
      [-2.495,-2.479,3.175],
      [-2.495,-2.479,8.766],
      [-2.495,-2.479,10.429],
    ],
    faces: [
      [6,1,5],
      [4,2,3],
      [1,6,0],
      [2,4,5],
      [6,5,4],
      [0,8,1],
      [7,1,8],
      [9,0,6],
      [9,10,8],
      [0,9,8],
      [11,6,4],
      [11,12,9],
      [6,11,9],
      [1,7,14],
      [14,5,1],
      [13,14,7],
      [11,4,3],
      [3,15,11],
      [15,3,2],
      [2,16,15],
      [12,11,17],
      [17,18,12],
      [19,9,18],
      [9,19,10],
      [18,17,14],
      [18,13,19],
      [13,18,14],
      [5,14,2],
      [16,2,14],
      [9,12,18],
      [8,10,7],
      [13,7,10],
      [19,13,10],
      [11,15,17],
      [16,14,17],
      [16,17,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.482,3.958],[2.25,5.5]],
    margin: 0.42,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,4.03,0.72],[5.11,7.3,0.58],[8.2,10.39,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "korsjespoortsteeg-7-amsterdam",
  name: "Korsjespoortsteeg 7 (Amsterdam)",
  description: "Korsjespoortsteeg 7 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004041?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
