// Mezquitalaan 3 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012073037",
  origin: [117254.67,487025.91],
  groundHeight: 42.297,
  groundSamplePoints: [[-0.841,6.851],[0.426,6.995],[-2.108,6.707],[-0.96,7.894]],
  groundNapM: -0.693,
  parts: [
  {
    vertices: [
      [3.444,-5.038,-0.55],
      [-1.998,-5.658,-0.55],
      [-3.222,5.234,-0.55],
      [-2.616,5.303,-0.55],
      [-2.63,5.432,-0.55],
      [-0.94,5.625,-0.55],
      [-0.926,5.495,-0.55],
      [1.845,5.808,-0.55],
      [2.624,-1.112,-0.55],
      [3.009,-1.068,-0.55],
      [-0.926,5.495,8.305],
      [-0.94,5.625,8.304],
      [1.845,5.808,8.312],
      [-2.63,5.432,8.299],
      [-2.616,5.303,8.3],
      [-3.222,5.234,8.298],
      [-1.998,-5.658,8.376],
      [3.444,-5.038,8.391],
      [3.009,-1.068,8.363],
      [2.624,-1.112,8.362],
    ],
    faces: [
      [8,2,3],
      [6,4,5],
      [6,7,8],
      [8,9,0],
      [8,3,6],
      [4,6,3],
      [1,8,0],
      [2,8,1],
      [5,11,6],
      [10,6,11],
      [6,10,7],
      [12,7,10],
      [4,13,5],
      [11,5,13],
      [13,4,3],
      [3,14,13],
      [2,15,3],
      [14,3,15],
      [16,1,0],
      [0,17,16],
      [9,18,0],
      [17,0,18],
      [8,19,9],
      [18,9,19],
      [7,12,8],
      [19,8,12],
      [15,2,1],
      [1,16,15],
      [11,13,10],
      [19,12,10],
      [17,18,19],
      [14,15,19],
      [14,10,13],
      [17,19,16],
      [16,19,15],
      [10,14,19],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.845,5.797],[-3.223,5.222]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.14,0.72],[5.33,7.91,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.27,
    sill: false,
    ledge: 4.38,
  },
];

await canalBuilding(survey, facades, {
  slug: "mezquitalaan-3-amsterdam",
  name: "Mezquitalaan 3",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_25_07_10_15_00870/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
