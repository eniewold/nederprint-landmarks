// Ben van Meerendonkstraat 154 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252051",
  origin: [129391.69,484647.36],
  groundHeight: 44.811,
  groundSamplePoints: [[-5.185,-5.899],[-6.199,-5.007],[-4.171,-6.79],[-5.878,-6.687]],
  groundNapM: 1.821,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.266,-6.666,-0.55],
      [-6.322,-3.101,-0.55],
      [2.281,6.685,-0.55],
      [2.826,6.208,-0.55],
      [4.26,4.915,-0.55],
      [6.18,2.942,-0.55],
      [-3.818,-0.253,-0.55],
      [-0.345,-4.481,-0.55],
      [6.18,2.942,9.617],
      [4.26,4.915,9.615],
      [2.826,6.208,9.611],
      [-6.322,-3.101,6.705],
      [-2.266,-6.666,6.757],
      [2.281,6.685,9.61],
      [-3.818,-0.253,6.708],
      [-3.818,-0.253,9.5],
      [-2.081,-1.792,6.73],
      [-2.081,-1.792,9.505],
      [-0.345,-4.481,6.76],
      [-0.345,-4.481,9.5],
    ],
    faces: [
      [7,1,6],
      [6,2,3],
      [7,4,5],
      [1,7,0],
      [4,6,3],
      [7,6,4],
      [4,9,5],
      [8,5,9],
      [3,10,4],
      [9,4,10],
      [11,1,0],
      [0,12,11],
      [2,13,3],
      [10,3,13],
      [14,2,6],
      [14,15,13],
      [2,14,13],
      [15,14,16],
      [16,17,15],
      [11,6,1],
      [6,11,14],
      [17,16,18],
      [18,19,17],
      [7,18,12],
      [12,0,7],
      [5,8,18],
      [18,7,5],
      [19,18,8],
      [14,11,16],
      [18,16,12],
      [11,12,16],
      [13,15,10],
      [9,17,8],
      [19,8,17],
      [17,10,15],
      [10,17,9],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.322,-3.102],[-2.266,-6.667]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.06,0.72],[4.25,6.04,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.68,
    sill: false,
    ledge: 3.58,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-154-amsterdam",
  name: "Ben van Meerendonkstraat 154",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-19_11-04-07_04541/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
