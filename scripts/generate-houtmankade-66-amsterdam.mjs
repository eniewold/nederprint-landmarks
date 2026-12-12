// Houtmankade 66 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012073958",
  origin: [120682.15,488922.56],
  groundHeight: 44.362,
  groundSamplePoints: [[5.507,0.303],[5.939,-1.629],[5.075,2.236],[6.532,0.532]],
  groundNapM: 1.372,
  parts: [
  {
    vertices: [
      [3.327,3.878,-0.55],
      [5.053,-3.853,-0.55],
      [3.345,-4.233,-0.55],
      [0.241,-2.95,-0.55],
      [-0.979,-3.222,-0.55],
      [-4.623,-1.729,-0.55],
      [-5.437,1.921,-0.55],
      [-3.962,2.251,-0.55],
      [-4.28,3.674,-0.55],
      [-2.268,4.123,-0.55],
      [-1.949,2.699,-0.55],
      [-1.949,2.699,16.053],
      [-2.268,4.123,16.049],
      [3.327,3.878,16.129],
      [-4.28,3.674,16.02],
      [-3.962,2.251,16.023],
      [-5.437,1.921,16.002],
      [-4.623,-1.729,16.011],
      [-0.979,-3.222,16.062],
      [0.241,-2.95,16.08],
      [3.345,-4.233,16.124],
      [5.053,-3.853,16.149],
    ],
    faces: [
      [0,1,2],
      [10,5,7],
      [5,6,7],
      [7,8,9],
      [3,0,2],
      [5,10,4],
      [7,9,10],
      [0,3,10],
      [4,10,3],
      [9,12,10],
      [11,10,12],
      [10,11,0],
      [13,0,11],
      [8,14,9],
      [12,9,14],
      [14,8,7],
      [7,15,14],
      [6,16,7],
      [15,7,16],
      [16,6,5],
      [5,17,16],
      [17,5,4],
      [4,18,17],
      [18,4,3],
      [3,19,18],
      [19,3,2],
      [2,20,19],
      [20,2,1],
      [1,21,20],
      [0,13,1],
      [21,1,13],
      [19,20,13],
      [17,18,11],
      [15,16,17],
      [12,14,15],
      [21,13,20],
      [19,11,18],
      [12,15,11],
      [11,19,13],
      [17,11,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.053,-3.856],[3.326,3.874]],
    margin: 0.24,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,3.05,0.72],[4.24,6.29,0.65],[7.3,9.34,0.65],[10.35,12.4,0.65],[13.41,15.45,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.09,
    sill: false,
    ledge: 3.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "houtmankade-66-amsterdam",
  name: "Houtmankade 66",
  description: "De gevel aan de waterzijde is circa 7,92 m breed met een uitstekende daklijst. Het model heeft 4 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-17_10-48-55_00740/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
