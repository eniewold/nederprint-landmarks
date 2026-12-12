// Lauriergracht 117 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174201",
  origin: [120319.21,487075.0],
  groundHeight: 43.177,
  groundSamplePoints: [[-3.177,7.751],[-4.06,7.38],[-2.294,8.121],[-3.583,8.719]],
  groundNapM: 0.187,
  parts: [
  {
    vertices: [
      [-4.419,5.754,-0.55],
      [-0.887,7.235,-0.55],
      [4.426,-5.772,-0.55],
      [0.895,-7.253,-0.55],
      [-2.679,1.495,-0.55],
      [0.877,2.915,-0.55],
      [3.831,-4.316,-0.55],
      [0.273,-5.729,-0.55],
      [-4.419,5.754,15.688],
      [-2.679,1.495,16.224],
      [0.877,2.915,16.514],
      [0.877,2.915,16.235],
      [-2.679,1.495,16.52],
      [-0.887,7.235,15.691],
      [0.273,-5.729,15.954],
      [0.895,-7.253,12.517],
      [4.426,-5.772,12.661],
      [3.831,-4.316,15.948],
    ],
    faces: [
      [5,0,1],
      [6,2,3],
      [0,5,4],
      [7,6,3],
      [4,5,7],
      [6,7,5],
      [8,0,4],
      [4,9,8],
      [9,12,11],
      [10,11,12],
      [0,8,1],
      [13,1,8],
      [1,13,5],
      [11,5,13],
      [15,7,3],
      [7,15,14],
      [15,3,2],
      [2,16,15],
      [6,17,16],
      [16,2,6],
      [14,4,7],
      [9,14,12],
      [4,14,9],
      [11,10,17],
      [6,5,17],
      [11,17,5],
      [8,9,11],
      [11,13,8],
      [17,14,15],
      [15,16,17],
      [12,14,10],
      [17,10,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.889,7.246],[-4.421,5.765]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.25,4.03,0.72],[5.11,7.74,0.58],[8.64,11.26,0.58],[12.16,14.79,0.58]],
    depth: 0.36,
    arch: 0,
    crown: 15.71,
    sill: true,
    ledge: 4.83,
  },
];

await canalBuilding(survey, facades, {
  slug: "lauriergracht-117-amsterdam",
  name: "Lauriergracht 117",
  description: "De gevel aan de waterzijde is circa 3,83 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_08-35-58_01740/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
