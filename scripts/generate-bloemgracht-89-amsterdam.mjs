// Bloemgracht 89 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174180",
  origin: [120438.24,487497.18],
  groundHeight: 43.578,
  groundSamplePoints: [[-2.707,7.091],[-3.568,6.775],[-1.846,7.407],[-3.069,8.077]],
  groundNapM: 0.588,
  parts: [
  {
    vertices: [
      [-3.959,5.183,-0.55],
      [-0.518,6.445,-0.55],
      [4.176,-6.319,-0.55],
      [2.392,-6.973,-0.55],
      [1.498,-4.533,-0.55],
      [-0.156,-5.138,-0.55],
      [3.458,-4.368,-0.55],
      [1.61,-4.839,-0.55],
      [1.287,-4.61,-0.55],
      [-2.427,5.745,-0.55],
      [-0.518,6.445,8.355],
      [-2.427,5.745,11.743],
      [1.61,-4.839,11.148],
      [1.61,-4.839,1.241],
      [3.458,-4.368,1.232],
      [3.458,-4.368,7.981],
      [2.392,-6.973,1.219],
      [1.498,-4.533,11.158],
      [4.176,-6.319,1.212],
      [-3.959,5.183,8.928],
      [-0.156,-5.138,8.88],
      [1.287,-4.61,11.53],
    ],
    faces: [
      [8,5,0],
      [4,1,6],
      [6,2,3],
      [6,7,4],
      [9,8,0],
      [1,4,9],
      [7,6,3],
      [8,9,4],
      [9,11,10],
      [10,1,9],
      [15,13,14],
      [13,15,12],
      [16,7,3],
      [7,16,13],
      [13,4,7],
      [13,12,17],
      [4,13,17],
      [18,3,2],
      [3,18,16],
      [1,10,14],
      [14,6,1],
      [15,14,10],
      [6,14,18],
      [18,2,6],
      [0,19,9],
      [11,9,19],
      [20,5,8],
      [8,21,20],
      [20,0,5],
      [0,20,19],
      [17,8,4],
      [8,17,21],
      [13,16,14],
      [18,14,16],
      [21,11,19],
      [19,20,21],
      [10,11,15],
      [12,15,17],
      [21,17,11],
      [17,15,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.521,6.455],[-3.963,5.192]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.47,0.72],[4.55,6.36,0.58],[7.26,9.07,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 9.71,
    sill: true,
    ledge: 3.99,
  },
];

await canalBuilding(survey, facades, {
  slug: "bloemgracht-89-amsterdam",
  name: "Bloemgracht 89",
  description: "De gevel aan de waterzijde is circa 3,67 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_00664/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
