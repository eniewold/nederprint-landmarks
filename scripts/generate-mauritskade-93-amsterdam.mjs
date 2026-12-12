// Mauritskade 93 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012152891",
  origin: [123446.62,486353.33],
  groundHeight: 43.494,
  groundSamplePoints: [[-3.171,2.876],[-2.014,3.99],[-4.328,1.761],[-3.899,3.632]],
  groundNapM: 0.504,
  parts: [
  {
    vertices: [
      [5.048,-0.98,-0.55],
      [-1.974,-3.439,-0.55],
      [-2.03,-3.221,-0.55],
      [-1.8,-3.107,-0.55],
      [-4.551,-0.325,-0.55],
      [-0.136,3.757,-0.55],
      [-0.204,3.829,-0.55],
      [0.075,4.132,-0.55],
      [0.775,3.412,-0.55],
      [-4.116,-0.766,-0.55],
      [5.048,-0.98,15.772],
      [0.775,3.412,15.105],
      [0.775,3.412,15.631],
      [-0.204,3.829,13.604],
      [-0.136,3.757,13.755],
      [0.075,4.132,13.575],
      [-4.551,-0.325,13.462],
      [-1.974,-3.439,15.718],
      [-4.116,-0.766,14.407],
      [-2.03,-3.221,15.713],
      [-1.8,-3.107,15.714],
      [-4.116,-0.766,15.638],
    ],
    faces: [
      [3,1,2],
      [5,9,4],
      [5,6,7],
      [1,3,0],
      [8,9,5],
      [5,7,8],
      [8,0,3],
      [9,8,3],
      [11,12,10],
      [0,8,11],
      [11,10,0],
      [13,6,5],
      [5,14,13],
      [15,7,6],
      [6,13,15],
      [4,16,5],
      [14,5,16],
      [17,1,0],
      [0,10,17],
      [16,4,9],
      [9,18,16],
      [19,2,1],
      [1,17,19],
      [2,19,3],
      [20,3,19],
      [18,21,11],
      [12,11,21],
      [18,9,3],
      [18,20,21],
      [20,18,3],
      [7,15,8],
      [11,8,15],
      [10,12,20],
      [19,17,20],
      [21,20,12],
      [10,20,17],
      [16,18,14],
      [15,13,14],
      [11,14,18],
      [11,15,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.079,4.132],[-4.548,-0.325]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.25,3.64,0.72],[4.72,6.99,0.58],[7.89,10.16,0.58],[11.06,13.33,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 14.25,
    sill: true,
    ledge: 4.44,
  },
];

await canalBuilding(survey, facades, {
  slug: "mauritskade-93-amsterdam",
  name: "Mauritskade 93",
  description: "De gevel aan de waterzijde is circa 6,42 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-26_12-26-58_00726/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
