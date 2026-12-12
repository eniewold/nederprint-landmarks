// Jacob van Lennepkade 408 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012163695",
  origin: [119030.8,486170.52],
  groundHeight: 43.874,
  groundSamplePoints: [[2.567,-6.908],[3.56,-6.527],[1.574,-7.29],[2.943,-7.888]],
  groundNapM: 0.884,
  parts: [
  {
    vertices: [
      [4.069,-4.893,-0.55],
      [0.098,-6.419,-0.55],
      [-3.866,3.911,-0.55],
      [-1.878,4.674,-0.55],
      [-2.522,6.353,-0.55],
      [-0.538,7.115,-0.55],
      [-0.238,6.334,-0.55],
      [-3.469,4.064,-0.55],
      [-2.522,6.353,11.62],
      [-1.878,4.674,13.597],
      [-3.866,3.911,15.258],
      [0.098,-6.419,15.527],
      [4.069,-4.893,15.549],
      [-3.469,4.064,13.343],
      [-3.469,4.064,15.261],
      [-3.203,3.324,15.28],
      [-3.203,3.324,14.204],
      [-0.238,6.334,12.855],
      [-0.538,7.115,11.936],
      [-0.238,6.334,15.256],
    ],
    faces: [
      [6,4,5],
      [3,6,0],
      [7,1,2],
      [1,7,3],
      [4,6,3],
      [1,3,0],
      [8,4,3],
      [3,9,8],
      [10,2,1],
      [1,11,10],
      [11,1,0],
      [0,12,11],
      [7,13,3],
      [9,3,13],
      [2,10,13],
      [13,7,2],
      [14,13,10],
      [13,14,16],
      [15,16,14],
      [5,18,6],
      [17,6,18],
      [4,8,5],
      [18,5,8],
      [17,19,12],
      [0,6,17],
      [17,12,0],
      [19,17,16],
      [16,15,19],
      [11,12,15],
      [14,10,15],
      [19,15,12],
      [11,15,10],
      [9,13,16],
      [18,8,17],
      [9,16,17],
      [9,17,8],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.097,-6.411],[4.068,-4.885]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.81,3.21,0.72],[4.21,6.13,0.65],[7.26,9.18,0.65],[10.26,12.18,0.65],[13.2,15.13,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.49,
    sill: false,
    ledge: 3.45,
  },
];

await canalBuilding(survey, facades, {
  slug: "jacob-van-lennepkade-408-amsterdam",
  name: "Jacob van Lennepkade 408",
  description: "De gevel aan de waterzijde is circa 4,25 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-31_07-49-05_01551/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
