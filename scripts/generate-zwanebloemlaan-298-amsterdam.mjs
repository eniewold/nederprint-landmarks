// Zwanebloemlaan 298 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012135690",
  origin: [128484.93,484997.88],
  groundHeight: 43.759,
  groundSamplePoints: [[4.519,5.144],[5.477,4.303],[3.561,5.986],[5.212,5.933]],
  groundNapM: 0.769,
  parts: [
  {
    vertices: [
      [1.713,5.81,-0.55],
      [5.545,2.443,-0.55],
      [-1.718,-5.817,-0.55],
      [-5.55,-2.451,-0.55],
      [1.173,-2.529,-0.55],
      [-0.629,3.146,-0.55],
      [1.173,-2.529,9.314],
      [1.173,-2.529,6.562],
      [5.545,2.443,9.349],
      [-0.594,-1.233,9.342],
      [-0.594,-1.233,6.574],
      [-1.718,-5.817,6.556],
      [1.713,5.81,9.418],
      [-5.55,-2.451,6.584],
      [-0.305,2.37,9.387],
      [-0.305,2.37,6.59],
      [0.378,2.467,6.589],
      [0.378,2.467,9.383],
      [-0.629,3.146,6.595],
      [-0.629,3.146,9.399],
      [-0.305,3.036,6.594],
      [-0.305,3.036,9.395],
    ],
    faces: [
      [4,2,3],
      [5,0,1],
      [5,4,3],
      [4,5,1],
      [1,8,7],
      [7,4,1],
      [6,7,8],
      [6,10,7],
      [10,6,9],
      [4,7,11],
      [11,2,4],
      [0,12,8],
      [8,1,0],
      [11,3,2],
      [3,11,13],
      [17,15,16],
      [15,17,14],
      [9,16,10],
      [16,9,17],
      [18,0,5],
      [18,19,12],
      [0,18,12],
      [13,5,3],
      [5,13,18],
      [21,18,20],
      [18,21,19],
      [14,20,15],
      [20,14,21],
      [10,16,15],
      [11,7,10],
      [18,13,15],
      [15,20,18],
      [11,10,13],
      [15,13,10],
      [12,19,21],
      [6,8,17],
      [17,9,6],
      [21,14,17],
      [12,17,8],
      [12,21,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.544,2.447],[1.712,5.813]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,3.17,0.72],[4.36,6.16,0.65],[6.93,8.73,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.32,
    sill: false,
    ledge: 3.41,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-298-amsterdam",
  name: "Zwanebloemlaan 298",
  description: "De gevel aan de waterzijde is circa 5,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00974/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
