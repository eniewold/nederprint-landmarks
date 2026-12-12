// Admiralengracht 226 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012078904",
  origin: [118856.06,487388.62],
  groundHeight: 43.522,
  groundSamplePoints: [[-6.67,-1.195],[-6.393,-2.736],[-6.947,0.345],[-7.703,-1.381]],
  groundNapM: 0.532,
  parts: [
  {
    vertices: [
      [5.892,-2.124,-0.55],
      [-4.786,-4.044,-0.55],
      [-5.894,2.117,-0.55],
      [4.785,4.035,-0.55],
      [1.443,3.436,-0.55],
      [2.982,-2.648,-0.55],
      [-3.225,2.595,-0.55],
      [-0.857,3.022,-0.55],
      [0.251,-3.139,-0.55],
      [-2.105,-3.561,-0.55],
      [4.785,4.035,12.295],
      [1.443,3.436,12.339],
      [2.982,-2.648,14.557],
      [2.982,-2.648,12.412],
      [1.443,3.436,14.578],
      [-5.894,2.117,14.191],
      [-4.786,-4.044,14.165],
      [-3.225,2.595,17.358],
      [5.892,-2.124,12.373],
      [0.251,-3.139,14.703],
      [-0.857,3.022,14.7],
      [-2.105,-3.561,17.347],
    ],
    faces: [
      [1,2,6],
      [5,4,3],
      [3,0,5],
      [9,1,6],
      [8,4,5],
      [4,8,7],
      [7,9,6],
      [9,7,8],
      [4,11,10],
      [10,3,4],
      [11,14,13],
      [12,13,14],
      [16,2,1],
      [2,16,15],
      [2,15,6],
      [17,6,15],
      [3,10,0],
      [18,0,10],
      [18,5,0],
      [5,18,13],
      [13,8,5],
      [13,12,19],
      [8,13,19],
      [7,20,11],
      [11,4,7],
      [14,11,20],
      [6,17,20],
      [20,7,6],
      [16,1,9],
      [9,21,16],
      [19,9,8],
      [9,19,21],
      [10,11,13],
      [13,18,10],
      [12,14,19],
      [20,19,14],
      [15,21,17],
      [21,15,16],
      [20,17,19],
      [21,19,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.895,2.124],[-4.787,-4.037]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.79,0.72],[3.98,5.75,0.65],[6.76,8.54,0.65],[9.55,11.32,0.65],[12.33,14.11,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.75,
    sill: false,
    ledge: 3.31,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-226-amsterdam",
  name: "Admiralengracht 226",
  description: "De gevel aan de waterzijde is circa 6,26 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00231/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
