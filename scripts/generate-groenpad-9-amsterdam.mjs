// Groenpad 9 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012143429",
  origin: [115250.61,486016.65],
  groundHeight: 42.251,
  groundSamplePoints: [[1.429,-4.471],[2.953,-3.984],[-0.095,-4.959],[1.749,-5.471]],
  groundNapM: -0.739,
  courts: 0,
  parts: [
  {
    vertices: [
      [-4.069,2.226,-0.55],
      [2.026,4.174,-0.55],
      [4.065,-2.204,-0.55],
      [-2.03,-4.154,-0.55],
      [-3.042,-0.99,-0.55],
      [3.042,0.997,-0.55],
      [-4.069,2.226,2.922],
      [-3.042,-0.99,5.197],
      [2.026,4.174,2.935],
      [3.042,0.997,5.183],
      [-2.03,-4.154,2.926],
      [4.065,-2.204,2.886],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [0,6,1],
      [8,1,6],
      [1,8,5],
      [9,5,8],
      [10,4,3],
      [4,10,7],
      [11,3,2],
      [3,11,10],
      [5,9,11],
      [11,2,5],
      [6,7,9],
      [9,8,6],
      [7,10,11],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.03,-4.161],[4.065,-2.21]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.57,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "groenpad-9-amsterdam",
  name: "Groenpad 9",
  description: "De gevel aan de waterzijde is circa 6,4 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-09_06-44-43_02049/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
