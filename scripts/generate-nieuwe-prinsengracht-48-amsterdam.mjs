// Nieuwe Prinsengracht 48 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012182929",
  origin: [122339.67,486279.4],
  groundHeight: 44.222,
  groundSamplePoints: [[-2.863,8.985],[-4.058,8.63],[-1.667,9.341],[-3.162,9.992]],
  groundNapM: 1.232,
  parts: [
  {
    vertices: [
      [-4.871,6.983,-0.55],
      [-0.089,8.406,-0.55],
      [5.181,-9.379,-0.55],
      [3.066,-10.008,-0.55],
      [1.652,-5.23,-0.55],
      [-1.018,-6.021,-0.55],
      [3.739,-4.514,-0.55],
      [1.746,-5.549,-0.55],
      [-0.089,8.406,17.639],
      [-4.871,6.983,17.639],
      [-1.018,-6.021,16.78],
      [1.652,-5.23,16.78],
      [5.181,-9.379,14.108],
      [3.739,-4.514,14.162],
      [1.746,-5.549,16.759],
      [1.746,-5.549,14.178],
      [3.739,-4.514,16.786],
      [3.066,-10.008,14.128],
    ],
    faces: [
      [4,1,6],
      [7,2,3],
      [6,7,4],
      [4,5,0],
      [7,6,2],
      [1,4,0],
      [0,9,8],
      [8,1,0],
      [10,0,5],
      [0,10,9],
      [10,5,4],
      [4,11,10],
      [6,13,12],
      [12,2,6],
      [14,15,13],
      [13,16,14],
      [15,4,7],
      [15,14,11],
      [4,15,11],
      [1,8,13],
      [13,6,1],
      [16,13,8],
      [12,3,2],
      [3,12,17],
      [17,7,3],
      [7,17,15],
      [11,14,16],
      [9,10,11],
      [16,8,11],
      [9,11,8],
      [12,13,15],
      [15,17,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.086,8.403],[-4.869,6.98]],
    margin: 0.24,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.89,0.72],[4.97,7.29,0.58],[8.19,10.51,0.58],[11.41,13.72,0.58],[14.62,16.94,0.58]],
    depth: 0.36,
    arch: 0.35,
    crown: 17.58,
    sill: true,
    ledge: 4.41,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-prinsengracht-48-amsterdam",
  name: "Nieuwe Prinsengracht 48",
  description: "De gevel aan de waterzijde is circa 4,99 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_04-38-42_02392/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
