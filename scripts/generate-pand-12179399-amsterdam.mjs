// Pand 12179399 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012179399",
  origin: [121366.86,486595.47],
  groundHeight: 43.847,
  groundSamplePoints: [[-7.59,1.469],[-7.412,2.628],[-7.768,0.31],[-8.628,1.628]],
  groundNapM: 0.857,
  parts: [
  {
    vertices: [
      [-6.612,-1.047,-0.55],
      [-5.899,3.588,-0.55],
      [6.62,1.056,-0.55],
      [5.907,-3.58,-0.55],
      [4.529,-3.301,-0.55],
      [5.144,1.354,-0.55],
      [-6.612,-1.047,15.128],
      [4.529,-3.301,9.287],
      [4.529,-3.301,15.075],
      [5.144,1.354,9.222],
      [5.144,1.354,15.041],
      [5.907,-3.58,9.157],
      [-5.899,3.588,15.093],
      [6.62,1.056,9.083],
    ],
    faces: [
      [5,0,1],
      [4,2,3],
      [0,5,4],
      [2,4,5],
      [7,0,4],
      [7,8,6],
      [0,7,6],
      [9,10,7],
      [8,7,10],
      [11,4,3],
      [4,11,7],
      [12,1,0],
      [0,6,12],
      [1,12,9],
      [9,5,1],
      [10,9,12],
      [2,13,3],
      [11,3,13],
      [5,9,13],
      [13,2,5],
      [6,8,10],
      [10,12,6],
      [7,11,13],
      [13,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.899,3.581],[-6.612,-1.054]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.15,0.506],[5.23,7.69,0.506],[8.59,11.06,0.506],[11.96,14.42,0.506]],
    depth: 0.41,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "pand-12179399-amsterdam",
  name: "Pand 12179399 (Amsterdam)",
  description: "Pand 12179399 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 2 raamassen.",
  references: ["https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
