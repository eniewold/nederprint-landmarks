// Nieuwe Achtergracht 105 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012170356",
  origin: [122486.9,486248.79],
  groundHeight: 43.972,
  groundSamplePoints: [[2.077,-6.88],[0.737,-7.283],[3.418,-6.477],[2.38,-7.885]],
  groundNapM: 0.982,
  parts: [
  {
    vertices: [
      [4.365,-4.779,-0.55],
      [-0.995,-6.391,-0.55],
      [-4.374,4.789,-0.55],
      [0.988,6.408,-0.55],
      [1.226,5.622,-0.55],
      [-4.119,3.947,-0.55],
      [1.226,5.622,17.39],
      [1.226,5.622,16.527],
      [-4.119,3.947,16.452],
      [-4.119,3.947,17.459],
      [4.365,-4.779,16.934],
      [-4.374,4.789,16.308],
      [0.988,6.408,16.392],
      [-0.995,-6.391,17.005],
    ],
    faces: [
      [5,4,0],
      [0,1,5],
      [4,2,3],
      [2,4,5],
      [8,9,7],
      [6,7,9],
      [7,6,10],
      [0,4,7],
      [7,10,0],
      [11,2,5],
      [5,8,11],
      [2,11,3],
      [12,3,11],
      [3,12,4],
      [7,4,12],
      [8,5,1],
      [8,13,9],
      [13,8,1],
      [10,1,0],
      [1,10,13],
      [11,8,7],
      [7,12,11],
      [6,9,10],
      [13,10,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.992,-6.393],[4.369,-4.781]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.22,0.72],[4.41,6.62,0.65],[7.63,9.85,0.65],[10.86,13.07,0.65],[14.08,16.29,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.93,
    sill: false,
    ledge: 3.74,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-achtergracht-105-amsterdam",
  name: "Nieuwe Achtergracht 105",
  description: "De gevel aan de waterzijde is circa 5,6 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02325/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
