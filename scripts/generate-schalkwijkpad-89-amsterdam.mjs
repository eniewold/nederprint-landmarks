// Schalkwijkpad 89 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012107484",
  origin: [127177.49,478543.84],
  groundHeight: 41.628,
  groundSamplePoints: [[0.353,6.616],[-0.771,6.675],[1.476,6.556],[0.408,7.664]],
  groundNapM: -1.362,
  parts: [
  {
    vertices: [
      [-1.965,5.386,-0.55],
      [2.529,5.148,-0.55],
      [1.967,-5.386,-0.55],
      [-2.526,-5.152,-0.55],
      [-1.965,5.386,11.391],
      [1.049,-5.338,-0.55],
      [-2.443,-3.603,-0.55],
      [-2.443,-3.603,8.779],
      [-2.443,-3.603,11.387],
      [-0.081,-3.563,8.563],
      [-0.081,-3.563,11.388],
      [-2.526,-5.152,8.73],
      [1.967,-5.386,11.387],
      [2.529,5.148,11.392],
      [1.049,-5.338,8.394],
      [1.049,-5.338,11.387],
    ],
    faces: [
      [5,3,6],
      [6,0,1],
      [1,2,5],
      [5,6,1],
      [7,0,6],
      [7,8,4],
      [0,7,4],
      [10,7,9],
      [7,10,8],
      [11,6,3],
      [6,11,7],
      [1,13,12],
      [12,2,1],
      [0,4,1],
      [13,1,4],
      [15,9,14],
      [9,15,10],
      [14,5,2],
      [14,12,15],
      [12,14,2],
      [14,3,5],
      [3,14,11],
      [4,8,10],
      [12,13,10],
      [10,15,12],
      [4,10,13],
      [9,7,11],
      [11,14,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.528,5.148],[-1.966,5.387]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.66,0.72],[3.85,5.46,0.65],[6.47,8.09,0.65],[9.1,10.71,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.35,
    sill: false,
    ledge: 3.18,
  },
];

await canalBuilding(survey, facades, {
  slug: "schalkwijkpad-89-amsterdam",
  name: "Schalkwijkpad 89",
  description: "De gevel aan de waterzijde is circa 4,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-12_08-17-10_00691/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
