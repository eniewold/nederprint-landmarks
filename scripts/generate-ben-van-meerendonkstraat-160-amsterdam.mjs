// Ben van Meerendonkstraat 160 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012252092",
  origin: [129403.86,484636.66],
  groundHeight: 44.719,
  groundSamplePoints: [[-5.188,-5.894],[-4.175,-6.785],[-6.201,-5.004],[-5.881,-6.683]],
  groundNapM: 1.729,
  courts: 0,
  parts: [
  {
    vertices: [
      [-2.104,-6.47,-0.55],
      [-5.899,-2.618,-0.55],
      [2.264,6.667,-0.55],
      [5.779,3.581,-0.55],
      [6.335,3.129,-0.55],
      [-2.652,1.075,-0.55],
      [1.41,-2.474,-0.55],
      [5.779,3.581,9.727],
      [2.264,6.667,9.723],
      [1.41,-2.474,9.612],
      [1.41,-2.474,6.711],
      [6.335,3.129,9.728],
      [-2.104,-6.47,6.657],
      [-2.652,1.075,9.607],
      [-2.652,1.075,6.743],
      [-2.341,0.812,6.741],
      [-2.341,0.812,9.608],
      [-2.756,0.255,6.733],
      [-2.756,0.255,9.597],
      [-5.899,-2.618,6.693],
    ],
    faces: [
      [3,5,2],
      [3,4,6],
      [6,0,1],
      [6,5,3],
      [5,6,1],
      [2,8,3],
      [7,3,8],
      [4,11,10],
      [10,6,4],
      [9,10,11],
      [6,10,12],
      [12,0,6],
      [3,7,4],
      [11,4,7],
      [16,14,15],
      [14,16,13],
      [14,2,5],
      [14,13,8],
      [2,14,8],
      [18,15,17],
      [15,18,16],
      [12,1,0],
      [1,12,19],
      [19,5,1],
      [5,19,14],
      [9,17,10],
      [17,9,18],
      [19,12,17],
      [15,14,17],
      [10,17,12],
      [19,17,14],
      [8,13,16],
      [9,11,7],
      [16,18,9],
      [7,8,16],
      [16,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.322,-3.1],[-2.271,-6.661]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,3.04,0.72],[4.23,5.98,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 6.62,
    sill: false,
    ledge: 3.56,
  },
];

await canalBuilding(survey, facades, {
  slug: "ben-van-meerendonkstraat-160-amsterdam",
  name: "Ben van Meerendonkstraat 160",
  description: "De gevel aan de waterzijde is circa 5,39 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 2 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2024/360geo/recording_2024-09-19_11-04-07_04543/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
