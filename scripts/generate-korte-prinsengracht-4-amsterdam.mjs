// Korte Prinsengracht 4 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176182",
  origin: [121110.85,488371.39],
  groundHeight: 44.809,
  groundSamplePoints: [[5.506,-4.801],[4.955,-5.781],[6.056,-3.821],[6.421,-5.315]],
  groundNapM: 1.819,
  parts: [
  {
    vertices: [
      [5.429,-2.188,-0.55],
      [3.228,-6.106,-0.55],
      [-4.386,0.796,-0.55],
      [-2.961,2.335,-0.55],
      [-5.643,4.817,-0.55],
      [-4.065,6.522,-0.55],
      [-3.747,3.062,-0.55],
      [-1.938,4.57,-0.55],
      [3.228,-6.106,15.981],
      [5.429,-2.188,15.988],
      [-5.643,4.817,13.453],
      [-3.747,3.062,13.394],
      [-1.938,4.57,13.693],
      [-4.065,6.522,13.757],
      [-2.961,2.335,15.929],
      [-4.386,0.796,15.922],
      [-3.747,3.062,15.923],
      [-1.938,4.57,15.932],
      [-2.457,2.647,13.441],
      [-2.457,2.647,15.931],
    ],
    faces: [
      [3,1,2],
      [5,6,4],
      [6,5,7],
      [1,3,0],
      [6,7,3],
      [7,0,3],
      [0,9,8],
      [8,1,0],
      [11,4,6],
      [4,11,10],
      [5,13,12],
      [12,7,5],
      [10,5,4],
      [5,10,13],
      [15,3,2],
      [3,15,14],
      [11,6,3],
      [11,14,16],
      [14,11,3],
      [15,2,1],
      [1,8,15],
      [12,17,9],
      [0,7,12],
      [12,9,0],
      [19,12,18],
      [12,19,17],
      [11,16,18],
      [19,18,16],
      [9,17,19],
      [15,8,19],
      [19,16,14],
      [9,19,8],
      [19,14,15],
      [13,10,11],
      [18,12,11],
      [13,11,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[3.228,-6.1],[5.429,-2.18]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.47,0.72],[4.55,6.57,0.58],[7.47,9.48,0.58],[10.38,12.39,0.58],[13.29,15.3,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 15.94,
    sill: true,
    ledge: 3.99,
  },
];

await canalBuilding(survey, facades, {
  slug: "korte-prinsengracht-4-amsterdam",
  name: "Korte Prinsengracht 4",
  description: "De gevel aan de waterzijde is circa 4,5 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_06-23-16_00528/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
