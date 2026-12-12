// Ben van Meerendonkstraat 81 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012140967",
  origin: [129226.0,484838.37],
  groundHeight: 45.314,
  groundSamplePoints: [[-4.355,-4.96],[-5.369,-4.069],[-3.34,-5.851],[-5.048,-5.749]],
  groundNapM: 2.324,
  parts: [
  {
    vertices: [
      [1.438,5.722,-0.55],
      [5.497,2.159,-0.55],
      [-1.435,-5.727,-0.55],
      [-5.492,-2.163,-0.55],
      [1.679,-2.185,-0.55],
      [-2.258,1.517,-0.55],
      [5.497,2.159,6.065],
      [1.438,5.722,6.067],
      [-2.258,1.517,6.083],
      [1.679,-2.185,9.002],
      [1.679,-2.185,6.081],
      [-2.258,1.517,9.016],
      [-5.492,-2.163,9.068],
      [-1.435,-5.727,9.052],
    ],
    faces: [
      [5,1,4],
      [4,2,3],
      [1,5,0],
      [5,4,3],
      [0,7,6],
      [6,1,0],
      [7,0,5],
      [5,8,7],
      [8,11,9],
      [9,10,8],
      [1,6,4],
      [10,4,6],
      [8,5,3],
      [8,12,11],
      [12,8,3],
      [13,3,2],
      [3,13,12],
      [10,9,13],
      [2,4,10],
      [10,13,2],
      [7,8,6],
      [10,6,8],
      [11,12,9],
      [13,9,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.492,-2.164],[-1.435,-5.728]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.79,0.72],[3.98,5.67,0.65],[6.68,8.37,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.01,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-81-amsterdam",
  name: "Ben van Meerendonkstraat 81",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_13-31-04_00159/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
