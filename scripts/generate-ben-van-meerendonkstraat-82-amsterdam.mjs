// Ben van Meerendonkstraat 82 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012143949",
  origin: [129165.88,484847.39],
  groundHeight: 45.238,
  groundSamplePoints: [[-4.205,-4.784],[-5.04,-4.041],[-3.369,-5.526],[-4.903,-5.568]],
  groundNapM: 2.248,
  courts: 0,
  parts: [
  {
    vertices: [
      [-4.978,-2.289,-0.55],
      [1.768,5.423,-0.55],
      [1.992,5.23,-0.55],
      [1.825,5.039,-0.55],
      [4.99,2.262,-0.55],
      [-1.637,-5.259,-0.55],
      [1.825,5.039,9.224],
      [1.992,5.23,9.227],
      [4.99,2.262,9.239],
      [1.768,5.423,9.226],
      [-4.978,-2.289,9.094],
      [-1.637,-5.259,9.11],
    ],
    faces: [
      [3,1,2],
      [3,4,5],
      [1,3,0],
      [3,5,0],
      [2,7,6],
      [6,3,2],
      [3,6,4],
      [8,4,6],
      [10,1,0],
      [1,10,9],
      [1,9,2],
      [7,2,9],
      [10,0,5],
      [5,11,10],
      [4,8,11],
      [11,5,4],
      [9,10,6],
      [6,7,9],
      [11,8,6],
      [11,6,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-4.979,-2.289],[-1.637,-5.26]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.81,0.72],[4.0,5.71,0.65],[6.72,8.42,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.06,
    sill: false,
    ledge: 3.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-82-amsterdam",
  name: "Ben van Meerendonkstraat 82",
  description: "De gevel aan de waterzijde is circa 4,47 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_14-30-30_00128/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
