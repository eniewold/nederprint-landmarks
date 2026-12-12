// Admiralengracht 236 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012137731",
  origin: [118850.52,487419.43],
  groundHeight: 43.544,
  groundSamplePoints: [[-6.67,-1.199],[-6.393,-2.74],[-6.947,0.341],[-7.703,-1.385]],
  groundNapM: 0.554,
  parts: [
  {
    vertices: [
      [5.892,-2.131,-0.55],
      [-4.787,-4.05,-0.55],
      [-5.895,2.112,-0.55],
      [4.784,4.031,-0.55],
      [1.689,3.476,-0.55],
      [3.263,-2.602,-0.55],
      [-3.125,2.61,-0.55],
      [-0.815,3.025,-0.55],
      [0.225,-3.149,-0.55],
      [-2.052,-3.557,-0.55],
      [-3.125,2.61,17.349],
      [-5.895,2.112,14.122],
      [5.892,-2.131,12.241],
      [4.784,4.031,12.236],
      [-4.787,-4.05,14.148],
      [-0.815,3.025,14.694],
      [-2.052,-3.557,17.334],
      [0.225,-3.149,14.717],
      [1.689,3.476,14.563],
      [1.689,3.476,12.3],
      [3.263,-2.602,14.559],
      [3.263,-2.602,12.294],
    ],
    faces: [
      [3,5,4],
      [5,3,0],
      [6,9,2],
      [9,1,2],
      [8,4,5],
      [9,6,8],
      [4,8,7],
      [7,8,6],
      [2,11,6],
      [10,6,11],
      [3,13,0],
      [12,0,13],
      [11,2,1],
      [1,14,11],
      [6,10,15],
      [15,7,6],
      [14,1,9],
      [9,16,14],
      [17,9,8],
      [9,17,16],
      [7,15,19],
      [19,4,7],
      [18,19,15],
      [4,19,13],
      [13,3,4],
      [19,18,20],
      [20,21,19],
      [21,8,5],
      [21,20,17],
      [8,21,17],
      [12,5,0],
      [5,12,21],
      [11,16,10],
      [16,11,14],
      [10,16,17],
      [17,15,10],
      [18,15,17],
      [17,20,18],
      [13,19,21],
      [21,12,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.895,2.12],[-4.787,-4.041]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.73,0.65],[6.74,8.51,0.65],[9.52,11.28,0.65],[12.29,14.06,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.7,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-236-amsterdam",
  name: "Admiralengracht 236",
  description: "De gevel aan de waterzijde is circa 6,26 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00237/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
