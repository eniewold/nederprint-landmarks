// Ruysdaelkade 181 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012161001",
  origin: [120919.19,485074.13],
  groundHeight: 43.796,
  groundSamplePoints: [[-7.222,-1.288],[-7.171,0.076],[-7.273,-2.653],[-8.271,-1.248]],
  groundNapM: 0.806,
  parts: [
  {
    vertices: [
      [-5.976,-4.083,-0.55],
      [-5.771,1.376,-0.55],
      [6.638,4.043,-0.55],
      [7.073,1.585,-0.55],
      [4.526,1.041,-0.55],
      [5.072,-1.775,-0.55],
      [4.18,-1.992,-0.55],
      [-5.846,-0.611,-0.55],
      [-4.777,1.59,-0.55],
      [6.638,4.043,15.707],
      [-4.777,1.59,15.959],
      [7.073,1.585,15.703],
      [4.526,1.041,15.759],
      [-5.771,1.376,13.311],
      [-5.976,-4.083,15.997],
      [4.18,-1.992,15.773],
      [5.072,-1.775,15.753],
      [-5.846,-0.611,13.349],
      [-5.846,-0.611,15.987],
      [-4.806,0.928,15.961],
    ],
    faces: [
      [8,7,1],
      [4,8,2],
      [2,3,4],
      [4,5,6],
      [7,6,0],
      [6,8,4],
      [7,8,6],
      [8,10,9],
      [9,2,8],
      [2,9,11],
      [11,3,2],
      [11,4,3],
      [4,11,12],
      [1,13,8],
      [10,8,13],
      [15,0,6],
      [0,15,14],
      [4,12,16],
      [16,5,4],
      [16,6,5],
      [6,16,15],
      [13,1,7],
      [7,17,13],
      [17,18,19],
      [17,7,0],
      [17,14,18],
      [14,17,0],
      [13,19,10],
      [19,13,17],
      [9,10,12],
      [12,11,9],
      [15,16,12],
      [18,14,19],
      [19,12,10],
      [15,19,14],
      [12,19,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.77,1.39],[-5.976,-4.068]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.07,0.72],[5.15,7.52,0.58],[8.42,10.8,0.58],[11.7,14.08,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 14.72,
    sill: true,
    ledge: 4.59,
  },
];

await canalBuilding(survey, facades, {
  slug: "ruysdaelkade-181-amsterdam",
  name: "Ruysdaelkade 181",
  description: "De gevel aan de waterzijde is circa 5,46 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-30_13-20-52_00865/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
