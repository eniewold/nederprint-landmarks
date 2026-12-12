// Zwanebloemlaan 198 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012142023",
  origin: [128270.41,485185.57],
  groundHeight: 43.839,
  groundSamplePoints: [[4.848,5.529],[3.826,6.421],[5.87,4.636],[5.539,6.32]],
  groundNapM: 0.849,
  parts: [
  {
    vertices: [
      [1.92,6.291,-0.55],
      [6.005,2.724,-0.55],
      [-1.939,-6.299,-0.55],
      [-5.729,-2.972,-0.55],
      [-5.602,-2.818,-0.55],
      [-5.863,-2.579,-0.55],
      [1.815,6.178,-0.55],
      [-2.596,-5.721,-0.55],
      [5.905,2.81,-0.55],
      [6.005,2.724,11.934],
      [5.905,2.81,8.994],
      [5.905,2.81,12.013],
      [-1.939,-6.299,11.924],
      [-2.596,-5.721,12.448],
      [-2.596,-5.721,8.927],
      [1.815,6.178,9.155],
      [-5.863,-2.579,9.068],
      [-5.602,-2.818,9.057],
      [1.92,6.291,9.156],
      [-5.729,-2.972,9.055],
    ],
    faces: [
      [7,3,4],
      [4,5,6],
      [6,0,8],
      [8,1,2],
      [6,7,4],
      [7,6,8],
      [7,8,2],
      [10,11,9],
      [1,8,10],
      [10,9,1],
      [1,9,12],
      [12,2,1],
      [14,7,2],
      [14,12,13],
      [12,14,2],
      [16,6,5],
      [6,16,15],
      [17,5,4],
      [5,17,16],
      [15,0,6],
      [0,15,18],
      [0,18,10],
      [10,8,0],
      [19,4,3],
      [4,19,17],
      [14,3,7],
      [3,14,19],
      [11,10,14],
      [14,13,11],
      [17,19,14],
      [15,16,17],
      [10,18,15],
      [17,14,15],
      [10,15,14],
      [12,9,11],
      [11,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.004,2.727],[1.916,6.297]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.65,0.65],[6.66,8.34,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.98,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-198-amsterdam",
  name: "Zwanebloemlaan 198",
  description: "De gevel aan de waterzijde is circa 5,43 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00917/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
