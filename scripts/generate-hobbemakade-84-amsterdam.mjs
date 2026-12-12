// Hobbemakade 84 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012166864",
  origin: [120847.27,485094.2],
  groundHeight: 43.793,
  groundSamplePoints: [[7.993,-0.505],[7.944,-2.014],[8.042,1.004],[9.043,-0.539]],
  groundNapM: 0.803,
  parts: [
  {
    vertices: [
      [-7.312,3.212,-0.55],
      [6.741,2.542,-0.55],
      [6.545,-3.493,-0.55],
      [-6.167,-2.6,-0.55],
      [-6.021,0.169,-0.55],
      [-7.381,0.285,-0.55],
      [-5.75,-2.629,-0.55],
      [-5.835,3.142,-0.55],
      [-5.835,3.142,14.561],
      [-7.312,3.212,14.299],
      [6.741,2.542,17.016],
      [-5.835,3.142,17.467],
      [-7.381,0.285,14.362],
      [-6.021,0.169,14.604],
      [-6.167,-2.6,14.648],
      [6.545,-3.493,16.932],
      [-5.75,-2.629,14.722],
      [-5.75,-2.629,17.377],
    ],
    faces: [
      [6,3,4],
      [7,5,0],
      [4,7,1],
      [4,2,6],
      [5,7,4],
      [2,4,1],
      [0,9,7],
      [8,7,9],
      [8,11,10],
      [1,7,8],
      [8,10,1],
      [12,5,4],
      [4,13,12],
      [9,0,5],
      [5,12,9],
      [13,4,3],
      [3,14,13],
      [1,10,15],
      [15,2,1],
      [14,3,6],
      [6,16,14],
      [16,6,2],
      [16,15,17],
      [15,16,2],
      [11,8,16],
      [16,17,11],
      [13,14,16],
      [9,12,8],
      [13,16,8],
      [13,8,12],
      [15,10,17],
      [11,17,10],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[6.546,-3.479],[6.742,2.557]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.81,4.33,0.72],[5.33,8.33,0.65],[8.98,11.99,0.65],[13.0,16.01,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 16.93,
    sill: false,
    ledge: 4.57,
  },
];

await canalBuilding(survey, facades, {
  slug: "hobbemakade-84-amsterdam",
  name: "Hobbemakade 84",
  description: "De gevel aan de waterzijde is circa 6,04 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-30_09-59-09_00551/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
