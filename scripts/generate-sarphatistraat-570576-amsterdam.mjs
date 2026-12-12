// Sarphatistraat 570–576 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012180672",
  origin: [123236.94,486375.15],
  groundHeight: 44.495,
  groundSamplePoints: [[-5.103,6.12],[-6.23,5.011],[-3.975,7.229],[-5.839,6.869]],
  groundNapM: 1.505,
  parts: [
  {
    vertices: [
      [-6.415,2.939,-0.55],
      [-1.904,7.375,-0.55],
      [6.859,-1.532,-0.55],
      [0.582,-7.707,-0.55],
      [-5.692,3.65,-0.55],
      [5.818,-0.475,-0.55],
      [2.014,-6.298,-0.55],
      [1.648,-6.658,-0.55],
      [-1.904,7.375,15.503],
      [-5.692,3.65,13.04],
      [-5.692,3.65,15.303],
      [5.818,-0.475,15.521],
      [-6.415,2.939,13.007],
      [0.582,-7.707,12.986],
      [1.648,-6.658,13.034],
      [6.859,-1.532,12.671],
      [5.818,-0.475,16.742],
      [2.014,-6.298,15.268],
      [2.014,-6.298,12.814],
      [4.554,-2.41,15.437],
      [1.648,-6.658,15.249],
    ],
    faces: [
      [4,1,5],
      [5,2,6],
      [7,3,0],
      [6,4,5],
      [0,6,7],
      [6,0,4],
      [9,10,8],
      [1,4,9],
      [9,8,1],
      [1,8,5],
      [11,5,8],
      [13,0,3],
      [0,13,12],
      [13,3,7],
      [7,14,13],
      [11,16,15],
      [2,5,15],
      [11,15,5],
      [18,19,17],
      [16,11,19],
      [15,6,2],
      [6,15,18],
      [0,12,4],
      [9,4,12],
      [18,7,6],
      [14,17,20],
      [7,18,14],
      [17,14,18],
      [20,9,14],
      [9,20,10],
      [19,15,16],
      [15,19,18],
      [12,13,14],
      [14,9,12],
      [11,8,19],
      [17,19,10],
      [10,20,17],
      [10,19,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.901,7.376],[-6.411,2.94]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.2,0.72],[5.28,7.79,0.58],[8.69,11.2,0.58],[12.1,14.6,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.24,
    sill: true,
    ledge: 4.72,
  },
];

await canalBuilding(survey, facades, {
  slug: "sarphatistraat-570576-amsterdam",
  name: "Sarphatistraat 570–576",
  description: "De gevel aan de waterzijde is circa 6,33 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_10-17-35_00468/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
