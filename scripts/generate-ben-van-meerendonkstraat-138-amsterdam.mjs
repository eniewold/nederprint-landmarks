// Ben van Meerendonkstraat 138 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252099",
  origin: [129359.17,484675.94],
  groundHeight: 44.779,
  groundSamplePoints: [[-5.188,-5.908],[-4.173,-6.798],[-6.202,-5.017],[-5.88,-6.697]],
  groundNapM: 1.789,
  parts: [
  {
    vertices: [
      [-2.267,-6.673,-0.55],
      [-6.325,-3.111,-0.55],
      [2.276,6.688,-0.55],
      [2.821,6.209,-0.55],
      [5.9,3.484,-0.55],
      [5.705,3.238,-0.55],
      [6.146,2.91,-0.55],
      [1.66,-2.2,-0.55],
      [-2.731,0.982,-0.55],
      [-2.731,0.982,9.597],
      [-2.731,0.982,6.677],
      [1.66,-2.2,6.782],
      [1.66,-2.2,9.545],
      [-2.267,-6.673,6.679],
      [-6.325,-3.111,6.582],
      [2.821,6.209,9.822],
      [2.276,6.688,9.831],
      [5.9,3.484,9.77],
      [5.705,3.238,9.76],
      [6.146,2.91,9.755],
    ],
    faces: [
      [8,7,0],
      [0,1,8],
      [8,2,3],
      [3,4,5],
      [7,5,6],
      [7,3,5],
      [3,7,8],
      [9,10,11],
      [11,12,9],
      [7,11,13],
      [13,0,7],
      [14,1,0],
      [0,13,14],
      [14,8,1],
      [8,14,10],
      [2,16,15],
      [15,3,2],
      [10,2,8],
      [10,9,16],
      [2,10,16],
      [3,15,17],
      [17,4,3],
      [4,17,18],
      [18,5,4],
      [5,18,19],
      [19,6,5],
      [6,19,11],
      [11,7,6],
      [12,11,19],
      [13,11,10],
      [10,14,13],
      [16,9,15],
      [17,15,18],
      [12,19,18],
      [18,15,12],
      [9,12,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.326,-3.112],[-2.268,-6.674]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.01,0.72],[4.2,5.93,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.57,
    sill: false,
    ledge: 3.53,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-138-amsterdam",
  name: "Ben van Meerendonkstraat 138",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_02817/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
