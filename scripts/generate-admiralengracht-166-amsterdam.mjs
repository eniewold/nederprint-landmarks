// Admiralengracht 166 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012131368",
  origin: [118911.02,487080.77],
  groundHeight: 43.592,
  groundSamplePoints: [[-6.471,-1.157],[-6.195,-2.708],[-6.747,0.394],[-7.505,-1.341]],
  groundNapM: 0.602,
  parts: [
  {
    vertices: [
      [-5.693,2.175,-0.55],
      [4.595,4.007,-0.55],
      [5.699,-2.197,-0.55],
      [-4.59,-4.029,-0.55],
      [-1.172,2.98,-0.55],
      [2.829,3.692,-0.55],
      [4.259,-2.454,-0.55],
      [-1.25,-3.434,-0.55],
      [-1.25,-3.434,13.158],
      [-1.25,-3.434,12.735],
      [4.259,-2.454,12.67],
      [4.259,-2.454,13.0],
      [-1.172,2.98,13.146],
      [-1.172,2.98,12.679],
      [-5.693,2.175,12.869],
      [-4.59,-4.029,12.875],
      [5.699,-2.197,12.465],
      [4.595,4.007,12.46],
      [2.829,3.692,12.711],
      [2.829,3.692,13.031],
    ],
    faces: [
      [6,1,2],
      [4,6,7],
      [7,3,0],
      [6,4,5],
      [1,6,5],
      [4,7,0],
      [10,7,6],
      [9,11,8],
      [7,10,9],
      [11,9,10],
      [12,13,9],
      [9,8,12],
      [14,0,3],
      [3,15,14],
      [9,3,7],
      [3,9,15],
      [1,17,2],
      [16,2,17],
      [5,18,17],
      [17,1,5],
      [16,6,2],
      [6,16,10],
      [18,19,11],
      [11,10,18],
      [0,14,13],
      [13,4,0],
      [13,12,19],
      [5,4,13],
      [13,19,18],
      [18,5,13],
      [16,17,10],
      [18,10,17],
      [15,9,14],
      [13,14,9],
      [8,11,12],
      [19,12,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.694,2.181],[-4.59,-4.022]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.3,0.72],[3.95,5.93,0.65],[7.48,9.47,0.65],[10.48,12.46,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.82,
    sill: false,
    ledge: 3.54,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-166-amsterdam",
  name: "Admiralengracht 166",
  description: "De gevel aan de waterzijde is circa 6,3 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_12-53-19_00049/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
