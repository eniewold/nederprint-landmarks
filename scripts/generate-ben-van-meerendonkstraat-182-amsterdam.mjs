// Ben van Meerendonkstraat 182 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252102",
  origin: [129456.74,484591.04],
  groundHeight: 45.557,
  groundSamplePoints: [[4.785,5.446],[5.791,4.546],[3.778,6.346],[5.484,6.229]],
  groundNapM: 2.567,
  parts: [
  {
    vertices: [
      [5.898,2.641,-0.55],
      [-1.849,-6.203,-0.55],
      [-2.963,-5.226,-0.55],
      [-2.126,-4.337,-0.55],
      [-5.484,-3.011,-0.55],
      [-5.906,-2.639,-0.55],
      [1.872,6.241,-0.55],
      [2.384,5.727,-0.55],
      [-3.484,0.127,-0.55],
      [0.777,-3.205,-0.55],
      [2.384,5.727,9.041],
      [1.872,6.241,9.043],
      [-3.484,0.127,3.068],
      [-3.484,0.127,8.899],
      [5.898,2.641,9.03],
      [-1.849,-6.203,2.933],
      [0.777,-3.205,3.14],
      [0.777,-3.205,8.892],
      [-5.484,-3.011,2.883],
      [-2.126,-4.337,2.982],
      [-5.906,-2.639,2.877],
      [-2.963,-5.226,2.918],
    ],
    faces: [
      [8,4,5],
      [7,8,6],
      [7,0,9],
      [3,1,2],
      [8,3,4],
      [8,7,9],
      [1,3,9],
      [8,9,3],
      [6,11,10],
      [10,7,6],
      [12,6,8],
      [12,13,11],
      [6,12,11],
      [7,10,14],
      [14,0,7],
      [9,16,15],
      [15,1,9],
      [0,14,16],
      [16,9,0],
      [17,16,14],
      [18,4,3],
      [3,19,18],
      [20,5,4],
      [4,18,20],
      [20,8,5],
      [8,20,12],
      [21,2,1],
      [1,15,21],
      [21,3,2],
      [3,21,19],
      [13,12,16],
      [16,17,13],
      [21,15,19],
      [20,18,12],
      [16,12,19],
      [16,19,15],
      [18,19,12],
      [10,11,13],
      [17,14,10],
      [10,13,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.898,2.64],[1.872,6.239]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.66,0.65],[6.67,8.35,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 8.99,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-182-amsterdam",
  name: "Ben van Meerendonkstraat 182",
  description: "De gevel aan de waterzijde is circa 5,4 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-19_11-04-07_04558/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
