// Hobbemakade 29 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012065390",
  origin: [120856.34,485569.63],
  groundHeight: 43.592,
  groundSamplePoints: [[7.452,-0.457],[7.329,-2.529],[7.575,1.614],[8.5,-0.519]],
  groundNapM: 0.602,
  parts: [
  {
    vertices: [
      [5.859,-4.535,-0.55],
      [-6.319,-3.755,-0.55],
      [-5.914,4.458,-0.55],
      [6.35,3.748,-0.55],
      [4.155,-4.427,-0.55],
      [-4.903,-3.846,-0.55],
      [-4.432,4.372,-0.55],
      [4.674,3.845,-0.55],
      [6.35,3.748,11.11],
      [4.674,3.845,13.744],
      [-4.432,4.372,10.68],
      [-5.914,4.458,10.587],
      [-4.432,4.372,13.603],
      [5.859,-4.535,11.16],
      [-6.319,-3.755,10.677],
      [-4.903,-3.846,13.699],
      [-4.903,-3.846,10.767],
      [4.155,-4.427,13.839],
    ],
    faces: [
      [1,6,5],
      [6,1,2],
      [4,7,0],
      [7,3,0],
      [7,5,6],
      [5,7,4],
      [7,9,8],
      [8,3,7],
      [2,11,6],
      [10,6,11],
      [10,12,9],
      [7,6,10],
      [10,9,7],
      [3,8,0],
      [13,0,8],
      [11,2,1],
      [1,14,11],
      [16,5,4],
      [16,17,15],
      [17,16,4],
      [13,4,0],
      [4,13,17],
      [12,10,16],
      [16,15,12],
      [14,1,5],
      [5,16,14],
      [8,9,17],
      [17,13,8],
      [17,9,15],
      [12,15,9],
      [10,11,14],
      [14,16,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.859,-4.52],[6.35,3.765]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.8,0.72],[3.99,5.74,0.65],[6.75,8.51,0.65],[9.52,11.27,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.91,
    sill: false,
    ledge: 3.32,
  },
];

await canalBuilding(survey, facades, {
  slug: "hobbemakade-29-amsterdam",
  name: "Hobbemakade 29",
  description: "De gevel aan de waterzijde is circa 8,3 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-29_08-09-56_01784/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
