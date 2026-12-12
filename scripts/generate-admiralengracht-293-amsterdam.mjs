// Admiralengracht 293 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012151779",
  origin: [118792.04,487349.23],
  groundHeight: 43.466,
  groundSamplePoints: [[5.86,1.152],[5.556,2.875],[6.164,-0.572],[6.894,1.334]],
  groundNapM: 0.476,
  parts: [
  {
    vertices: [
      [5.139,-2.537,-0.55],
      [-4.492,-4.233,-0.55],
      [-5.148,-0.513,-0.55],
      [-3.926,-0.297,-0.55],
      [-4.486,2.875,-0.55],
      [3.923,4.357,-0.55],
      [-1.021,-3.622,-0.55],
      [-2.057,3.302,-0.55],
      [-4.492,-4.233,12.153],
      [-1.021,-3.622,12.298],
      [-4.486,2.875,12.391],
      [-3.926,-0.297,12.305],
      [-2.057,3.302,12.492],
      [5.139,-2.537,14.753],
      [3.923,4.357,14.596],
      [-5.148,-0.513,12.254],
      [-2.057,3.302,14.629],
      [-1.021,-3.622,14.787],
    ],
    faces: [
      [3,1,2],
      [3,4,7],
      [7,5,0],
      [1,3,6],
      [6,7,0],
      [7,6,3],
      [8,1,6],
      [6,9,8],
      [11,4,3],
      [4,11,10],
      [4,10,7],
      [12,7,10],
      [5,14,0],
      [13,0,14],
      [2,15,3],
      [11,3,15],
      [8,2,1],
      [2,8,15],
      [12,16,14],
      [5,7,12],
      [12,14,5],
      [9,6,0],
      [9,13,17],
      [13,9,0],
      [17,12,9],
      [12,17,16],
      [15,8,11],
      [12,10,11],
      [9,11,8],
      [9,12,11],
      [13,14,16],
      [16,17,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.138,-2.53],[3.922,4.364]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.75,0.72],[3.94,5.69,0.65],[6.7,8.44,0.65],[9.45,11.19,0.65],[12.2,13.94,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.58,
    sill: false,
    ledge: 3.27,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-293-amsterdam",
  name: "Admiralengracht 293",
  description: "De gevel aan de waterzijde is circa 7,0 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00386/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
