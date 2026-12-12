// Egelantiersgracht 5 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174780",
  origin: [120734.51,487731.13],
  groundHeight: 43.376,
  groundSamplePoints: [[-1.118,4.169],[0.844,4.901],[-3.081,3.436],[-1.485,5.152]],
  groundNapM: 0.386,
  parts: [
  {
    vertices: [
      [-4.57,1.446,-0.55],
      [3.281,4.376,-0.55],
      [4.713,0.376,-0.55],
      [-2.115,-5.417,-0.55],
      [-4.034,-0.052,-0.55],
      [3.676,3.269,-0.55],
      [4.092,2.11,-0.55],
      [-2.602,-4.057,-0.55],
      [-4.57,1.446,11.214],
      [-4.034,-0.052,12.685],
      [3.281,4.376,11.576],
      [3.676,3.269,12.662],
      [-2.602,-4.057,12.642],
      [-2.115,-5.417,11.288],
      [4.713,0.376,10.923],
      [4.092,2.11,12.649],
    ],
    faces: [
      [5,0,1],
      [4,2,7],
      [2,3,7],
      [0,5,4],
      [2,4,6],
      [6,4,5],
      [8,0,4],
      [4,9,8],
      [0,8,1],
      [10,1,8],
      [1,10,5],
      [11,5,10],
      [13,7,3],
      [7,13,12],
      [14,3,2],
      [3,14,13],
      [5,11,15],
      [15,6,5],
      [6,15,14],
      [14,2,6],
      [12,4,7],
      [4,12,9],
      [8,9,11],
      [11,10,8],
      [13,14,12],
      [15,12,14],
      [15,11,9],
      [9,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.279,4.369],[-4.571,1.439]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,4.27,0.72],[5.35,7.77,0.58],[8.67,11.1,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.74,
    sill: true,
    ledge: 4.79,
  },
];

await canalBuilding(survey, facades, {
  slug: "egelantiersgracht-5-amsterdam",
  name: "Egelantiersgracht 5",
  description: "De gevel aan de waterzijde is circa 8,38 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_01213/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
