// Zwanebloemlaan 82–84 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012101350",
  origin: [128100.1,485334.13],
  groundHeight: 43.884,
  groundSamplePoints: [[5.331,6.067],[6.451,5.084],[4.211,7.05],[6.024,6.856]],
  groundNapM: 0.894,
  parts: [
  {
    vertices: [
      [-6.686,-3.089,-0.55],
      [2.202,7.015,-0.55],
      [6.681,3.083,-0.55],
      [-0.1,-4.641,-0.55],
      [-2.207,-7.022,-0.55],
      [2.772,-1.369,-0.55],
      [-1.398,-6.107,-0.55],
      [-5.449,-1.684,-0.55],
      [-2.271,1.93,-0.55],
      [-5.449,-1.684,6.283],
      [-6.686,-3.089,7.105],
      [2.202,7.015,9.174],
      [-2.271,1.93,6.294],
      [-2.271,1.93,9.159],
      [-2.207,-7.022,6.867],
      [-1.398,-6.107,6.331],
      [-0.1,-4.641,6.336],
      [-1.228,0.589,9.163],
      [-1.228,0.589,6.307],
      [2.772,-1.369,6.345],
      [2.772,-1.369,9.176],
      [6.681,3.083,9.189],
    ],
    faces: [
      [7,6,0],
      [6,4,0],
      [5,8,1],
      [1,2,5],
      [6,7,3],
      [3,8,5],
      [8,3,7],
      [9,7,0],
      [0,10,9],
      [12,1,8],
      [12,13,11],
      [1,12,11],
      [14,0,4],
      [0,14,10],
      [3,16,15],
      [15,6,3],
      [6,15,4],
      [14,4,15],
      [17,18,19],
      [19,20,17],
      [13,12,18],
      [18,17,13],
      [9,8,7],
      [8,9,12],
      [2,21,19],
      [19,5,2],
      [20,19,21],
      [1,11,2],
      [21,2,11],
      [5,19,16],
      [16,3,5],
      [9,10,15],
      [14,15,10],
      [17,20,11],
      [11,13,17],
      [21,11,20],
      [9,15,16],
      [18,12,9],
      [16,19,18],
      [18,9,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.68,3.086],[2.201,7.019]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.83,0.72],[4.02,5.75,0.65],[6.76,8.5,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.14,
    sill: false,
    ledge: 3.35,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-8284-amsterdam",
  name: "Zwanebloemlaan 82–84",
  description: "De gevel aan de waterzijde is circa 5,96 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-25_12-28-12_00872/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
