// Burgemeester Van Tienhovengracht 32 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012108493",
  origin: [116968.51,487834.24],
  groundHeight: 43.556,
  groundSamplePoints: [[3.496,5.518],[4.098,5.273],[3.801,6.439],[4.368,6.288]],
  groundNapM: 0.566,
  parts: [
  {
    vertices: [
      [-4.869,-3.912,-0.55],
      [-2.289,5.93,-0.55],
      [2.7,4.6,-0.55],
      [2.616,4.282,-0.55],
      [4.888,3.677,-0.55],
      [2.358,-5.822,-0.55],
      [2.687,4.263,-0.55],
      [0.125,-5.232,-0.55],
      [4.888,3.677,2.841],
      [2.687,4.263,2.839],
      [-2.289,5.93,3.503],
      [-4.869,-3.912,3.47],
      [2.616,4.282,3.517],
      [2.7,4.6,3.518],
      [0.125,-5.232,2.862],
      [0.125,-5.232,3.485],
      [2.687,4.263,3.517],
      [2.358,-5.822,2.864],
    ],
    faces: [
      [3,1,2],
      [6,4,5],
      [3,7,0],
      [1,3,0],
      [7,6,5],
      [6,7,3],
      [6,9,4],
      [8,4,9],
      [11,1,0],
      [1,11,10],
      [2,13,12],
      [12,3,2],
      [1,10,2],
      [13,2,10],
      [14,0,7],
      [14,15,11],
      [0,14,11],
      [9,16,15],
      [15,14,9],
      [14,7,5],
      [5,17,14],
      [4,8,5],
      [17,5,8],
      [3,12,9],
      [9,6,3],
      [16,9,12],
      [9,14,17],
      [17,8,9],
      [11,15,12],
      [13,10,12],
      [16,12,15],
      [11,12,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[4.886,3.666],[-2.291,5.92]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.16,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "burgemeester-van-tienhovengracht-32-amsterdam",
  name: "Burgemeester Van Tienhovengracht 32",
  description: "De gevel aan de waterzijde is circa 7,52 m breed. Het model heeft 3 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-18_12-13-00_00845/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
