// Admiralengracht 186 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012122749",
  origin: [118887.45,487211.65],
  groundHeight: 44.021,
  groundSamplePoints: [[-6.282,-1.115],[-6.019,-2.592],[-6.544,0.362],[-7.315,-1.299]],
  groundNapM: 1.031,
  parts: [
  {
    vertices: [
      [5.47,-2.083,-0.55],
      [-4.428,-3.84,-0.55],
      [-5.477,2.068,-0.55],
      [4.42,3.826,-0.55],
      [-2.014,2.683,-0.55],
      [1.094,3.235,-0.55],
      [4.42,3.826,12.355],
      [1.094,3.235,12.407],
      [0.934,1.708,12.71],
      [0.934,1.708,12.404],
      [1.094,3.235,13.209],
      [-2.014,2.683,12.455],
      [-5.477,2.068,12.509],
      [-2.014,2.683,13.237],
      [-1.402,1.484,12.441],
      [-1.402,1.484,12.795],
      [5.47,-2.083,12.315],
      [-4.428,-3.84,12.47],
    ],
    faces: [
      [5,3,0],
      [4,1,2],
      [4,5,0],
      [1,4,0],
      [5,7,6],
      [6,3,5],
      [7,10,8],
      [8,9,7],
      [2,12,11],
      [11,4,2],
      [15,11,14],
      [11,15,13],
      [3,6,16],
      [16,0,3],
      [17,2,1],
      [2,17,12],
      [16,1,0],
      [1,16,17],
      [11,13,10],
      [5,4,7],
      [11,10,7],
      [11,7,4],
      [8,14,9],
      [14,8,15],
      [6,7,9],
      [17,16,9],
      [11,12,14],
      [6,9,16],
      [17,14,12],
      [17,9,14],
      [10,13,15],
      [15,8,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.477,2.075],[-4.428,-3.833]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.93,0.72],[4.12,6.0,0.65],[7.01,8.9,0.65],[9.91,11.79,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.43,
    sill: false,
    ledge: 3.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-186-amsterdam",
  name: "Admiralengracht 186",
  description: "De gevel aan de waterzijde is circa 6,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00083/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
