// Haarlemmerdijk 26 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012167820",
  origin: [121054.35,488358.17],
  groundHeight: 45.349,
  groundSamplePoints: [[-6.626,-7.324],[-7.316,-6.674],[-5.936,-7.974],[-7.346,-8.088]],
  groundNapM: 2.359,
  parts: [
  {
    vertices: [
      [-6.637,-4.551,-0.55],
      [5.792,8.85,-0.55],
      [7.232,7.503,-0.55],
      [4.07,3.973,-0.55],
      [5.337,2.785,-0.55],
      [-4.32,-7.629,-0.55],
      [-4.493,-7.467,-0.55],
      [-4.049,-6.99,-0.55],
      [0.545,3.194,-0.55],
      [3.36,0.653,-0.55],
      [4.07,3.973,4.295],
      [7.232,7.503,4.249],
      [5.337,2.785,4.324],
      [5.792,8.85,4.216],
      [0.545,3.194,4.289],
      [3.36,0.653,9.729],
      [3.36,0.653,4.352],
      [0.545,3.194,10.007],
      [-4.32,-7.629,9.936],
      [-6.637,-4.551,10.2],
      [-4.049,-6.99,9.941],
      [-4.493,-7.467,9.953],
    ],
    faces: [
      [7,0,8],
      [3,1,2],
      [3,4,9],
      [7,5,6],
      [1,3,8],
      [5,7,9],
      [9,8,3],
      [8,9,7],
      [2,11,3],
      [10,3,11],
      [3,10,4],
      [12,4,10],
      [13,1,8],
      [8,14,13],
      [1,13,2],
      [11,2,13],
      [14,17,15],
      [15,16,14],
      [4,12,9],
      [16,9,12],
      [16,15,18],
      [5,9,16],
      [16,18,5],
      [20,0,7],
      [0,20,19],
      [14,8,0],
      [14,19,17],
      [19,14,0],
      [18,6,5],
      [6,18,21],
      [20,7,6],
      [6,21,20],
      [11,13,10],
      [16,12,10],
      [14,10,13],
      [14,16,10],
      [17,19,20],
      [18,15,20],
      [20,21,18],
      [17,20,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.071,3.961],[7.232,7.491]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.57,0.513]],
    depth: 0.41,
    arch: 0.35,
    crown: 4.21,
    sill: true,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "haarlemmerdijk-26-amsterdam",
  name: "Haarlemmerdijk 26 (Amsterdam)",
  description: "Haarlemmerdijk 26 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003780?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
