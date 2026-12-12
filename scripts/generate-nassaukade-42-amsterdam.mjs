// Nassaukade 42 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012157629",
  origin: [120406.7,488402.6],
  groundHeight: 44.394,
  groundSamplePoints: [[5.939,-5.851],[6.993,-4.786],[4.884,-6.915],[6.685,-6.59]],
  groundNapM: 1.404,
  parts: [
  {
    vertices: [
      [7.089,-2.769,-0.55],
      [2.869,-7.028,-0.55],
      [-7.098,2.76,-0.55],
      [-2.869,7.029,-0.55],
      [-1.059,5.248,-0.55],
      [2.111,2.128,-0.55],
      [-5.33,1.024,-0.55],
      [-2.869,7.029,16.387],
      [-7.098,2.76,16.364],
      [-5.33,1.024,17.005],
      [-5.33,1.024,16.325],
      [2.869,-7.028,17.941],
      [7.089,-2.769,17.928],
      [-4.473,1.871,17.004],
      [-4.473,1.871,16.33],
      [-1.169,-0.947,18.958],
      [-1.169,-0.947,17.356],
      [2.111,2.128,17.36],
      [2.111,2.128,18.955],
      [-1.059,5.248,18.957],
      [-1.059,5.248,16.347],
      [-4.473,1.871,18.96],
    ],
    faces: [
      [5,0,1],
      [6,2,3],
      [6,4,5],
      [5,1,6],
      [4,6,3],
      [8,3,2],
      [3,8,7],
      [10,6,1],
      [10,11,9],
      [11,10,1],
      [10,2,6],
      [2,10,8],
      [0,12,1],
      [11,1,12],
      [10,9,14],
      [13,14,9],
      [15,16,17],
      [17,18,15],
      [5,17,0],
      [12,0,17],
      [13,21,19],
      [20,14,13],
      [13,19,20],
      [21,13,16],
      [16,15,21],
      [3,7,20],
      [20,4,3],
      [20,19,17],
      [5,4,20],
      [18,17,19],
      [17,5,20],
      [12,17,16],
      [13,9,16],
      [11,12,16],
      [11,16,9],
      [10,14,8],
      [7,8,14],
      [20,7,14],
      [21,15,19],
      [18,19,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.87,-7.03],[7.089,-2.771]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.83,0.72],[4.02,5.85,0.65],[6.86,8.7,0.65],[9.71,11.54,0.65],[12.55,14.39,0.65],[15.4,17.23,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 17.87,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "nassaukade-42-amsterdam",
  name: "Nassaukade 42",
  description: "De gevel aan de waterzijde is circa 5,99 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 6 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_11-17-15_01294/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
