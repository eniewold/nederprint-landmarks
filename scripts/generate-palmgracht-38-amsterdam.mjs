// Palmgracht 38 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176774",
  origin: [120720.8,488386.14],
  groundHeight: 43.418,
  groundSamplePoints: [[0.938,-4.204],[-0.206,-4.465],[2.081,-3.943],[1.172,-5.228]],
  groundNapM: 0.428,
  parts: [
  {
    vertices: [
      [-2.923,2.401,-0.55],
      [1.66,3.409,-0.55],
      [2.924,-2.354,-0.55],
      [-1.649,-3.4,-0.55],
      [-0.601,2.911,-0.55],
      [1.899,2.316,-0.55],
      [2.394,0.058,-0.55],
      [-1.727,-3.05,-0.55],
      [1.899,2.316,6.679],
      [1.899,2.316,6.602],
      [1.39,1.497,7.907],
      [-2.923,2.401,6.57],
      [-1.727,-3.05,6.4],
      [1.66,3.409,6.574],
      [-0.601,2.911,11.004],
      [-1.649,-3.4,6.373],
      [2.924,-2.354,6.323],
      [-1.727,-3.05,7.046],
      [-1.404,-2.993,7.009],
      [2.394,0.058,10.951],
      [0.243,-0.474,10.902],
      [0.186,-0.438,10.992],
    ],
    faces: [
      [4,1,5],
      [7,2,3],
      [7,0,4],
      [4,5,6],
      [2,7,6],
      [7,4,6],
      [8,9,10],
      [12,0,7],
      [0,12,11],
      [4,14,13],
      [13,1,4],
      [1,13,5],
      [9,5,13],
      [16,3,2],
      [3,16,15],
      [17,18,12],
      [9,8,19],
      [6,5,9],
      [9,19,6],
      [0,11,4],
      [14,4,11],
      [15,7,3],
      [12,15,17],
      [7,15,12],
      [6,19,16],
      [16,2,6],
      [14,21,20],
      [9,13,10],
      [14,20,10],
      [14,10,13],
      [21,14,11],
      [11,12,18],
      [18,21,11],
      [8,10,19],
      [20,19,10],
      [20,21,18],
      [18,17,15],
      [20,16,19],
      [16,20,18],
      [16,18,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.65,-3.411],[2.923,-2.365]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.9,0.507],[4.98,6.63,0.507]],
    depth: 0.41,
    arch: 0.35,
    crown: 7.27,
    sill: true,
    ledge: 4.42,
  },
];

await canalBuilding(survey, facades, {
  slug: "palmgracht-38-amsterdam",
  name: "Palmgracht 38 (Amsterdam)",
  description: "Palmgracht 38 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00766/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004798?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
