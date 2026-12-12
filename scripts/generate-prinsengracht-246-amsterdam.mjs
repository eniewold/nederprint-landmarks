// Prinsengracht 246 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012173974",
  origin: [120626.82,487258.62],
  groundHeight: 44.182,
  groundSamplePoints: [[8.783,2.873],[8.691,1.179],[8.875,4.568],[9.832,2.816]],
  groundNapM: 1.192,
  parts: [
  {
    vertices: [
      [-6.098,-5.929,-0.55],
      [-8.693,-0.348,-0.55],
      [7.553,6.347,-0.55],
      [7.62,6.35,-0.55],
      [7.244,-0.32,-0.55],
      [7.253,-0.428,-0.55],
      [-4.372,1.432,-0.55],
      [-1.898,-4.198,-0.55],
      [7.244,-0.32,12.637],
      [7.62,6.35,12.677],
      [7.253,-0.428,12.637],
      [-4.372,1.432,12.465],
      [-4.372,1.432,3.19],
      [-1.898,-4.198,3.446],
      [-1.898,-4.198,12.474],
      [7.553,6.347,12.676],
      [-8.693,-0.348,3.202],
      [-6.098,-5.929,3.458],
    ],
    faces: [
      [4,2,3],
      [4,5,7],
      [6,0,1],
      [2,4,6],
      [6,4,7],
      [0,6,7],
      [3,9,8],
      [8,4,3],
      [4,8,10],
      [10,5,4],
      [11,12,13],
      [13,14,11],
      [2,15,3],
      [9,3,15],
      [16,1,0],
      [0,17,16],
      [13,7,5],
      [13,10,14],
      [10,13,5],
      [12,11,15],
      [2,6,12],
      [12,15,2],
      [13,0,7],
      [0,13,17],
      [1,16,12],
      [12,6,1],
      [8,9,15],
      [14,10,8],
      [15,11,8],
      [14,8,11],
      [17,13,12],
      [12,16,17],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.251,-0.442],[7.619,6.335]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.97,0.72],[4.16,6.08,0.65],[7.09,9.02,0.65],[10.03,11.96,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 12.6,
    sill: false,
    ledge: 3.49,
  },
];

await canalBuilding(survey, facades, {
  slug: "prinsengracht-246-amsterdam",
  name: "Prinsengracht 246",
  description: "De gevel aan de waterzijde is circa 6,79 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_04-42-37_03338/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
