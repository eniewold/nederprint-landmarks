// Recht Boomssloot 53 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182873",
  origin: [122035.93,487299.75],
  groundHeight: 44.546,
  groundSamplePoints: [[-5.526,-5.568],[-6.469,-4.707],[-4.584,-6.428],[-6.234,-6.343]],
  groundNapM: 1.556,
  parts: [
  {
    vertices: [
      [-2.732,-6.291,-0.55],
      [-6.501,-2.851,-0.55],
      [0.393,4.502,-0.55],
      [1.896,3.136,-0.55],
      [4.663,6.089,-0.55],
      [7.108,3.938,-0.55],
      [2.014,3.262,-0.55],
      [4.67,1.403,-0.55],
      [-6.501,-2.851,11.194],
      [-2.732,-6.291,11.07],
      [4.663,6.089,7.958],
      [2.014,3.262,7.989],
      [7.108,3.938,8.013],
      [1.896,3.136,11.069],
      [0.393,4.502,11.118],
      [2.014,3.262,11.067],
      [4.67,1.403,8.039],
      [4.67,1.403,10.986],
    ],
    faces: [
      [3,1,2],
      [7,6,4],
      [4,5,7],
      [1,3,0],
      [6,7,3],
      [7,0,3],
      [9,1,0],
      [1,9,8],
      [10,4,6],
      [6,11,10],
      [4,10,5],
      [12,5,10],
      [2,14,13],
      [13,3,2],
      [11,6,3],
      [11,13,15],
      [13,11,3],
      [14,2,1],
      [1,8,14],
      [5,12,7],
      [16,7,12],
      [16,17,9],
      [0,7,16],
      [16,9,0],
      [11,15,17],
      [17,16,11],
      [8,9,13],
      [13,14,8],
      [17,15,13],
      [17,13,9],
      [12,10,16],
      [11,16,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.501,-2.85],[-2.731,-6.291]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,4.04,0.72],[5.12,7.31,0.58],[8.21,10.41,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 11.05,
    sill: true,
    ledge: 4.56,
  },
];

await canalBuilding(survey, facades, {
  slug: "recht-boomssloot-53-amsterdam",
  name: "Recht Boomssloot 53",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_01209/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
