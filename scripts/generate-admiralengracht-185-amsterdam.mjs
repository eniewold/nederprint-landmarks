// Admiralengracht 185 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012068685",
  origin: [118854.02,487003.58],
  groundHeight: 43.343,
  groundSamplePoints: [[5.874,1.057],[6.188,-0.69],[5.559,2.804],[6.907,1.243]],
  groundNapM: 0.353,
  parts: [
  {
    vertices: [
      [5.174,-2.682,-0.55],
      [-3.917,-4.312,-0.55],
      [-5.169,2.675,-0.55],
      [3.917,4.304,-0.55],
      [-3.528,2.97,-0.55],
      [-0.274,-3.66,-0.55],
      [5.174,-2.682,15.082],
      [3.917,4.304,15.099],
      [-5.169,2.675,12.458],
      [-3.917,-4.312,12.462],
      [-3.528,2.97,12.587],
      [-3.528,2.97,14.987],
      [-2.257,-0.515,14.988],
      [-2.257,-0.515,12.638],
      [-0.725,-0.628,12.754],
      [-0.725,-0.628,15.009],
      [-0.274,-3.66,12.749],
      [-0.274,-3.66,15.0],
      [-2.419,0.441,12.638],
      [-2.419,0.441,14.99],
    ],
    faces: [
      [1,2,4],
      [5,3,0],
      [4,5,1],
      [3,5,4],
      [3,7,6],
      [6,0,3],
      [8,2,1],
      [1,9,8],
      [10,11,7],
      [3,4,10],
      [10,7,3],
      [12,13,14],
      [14,15,12],
      [17,14,16],
      [14,17,15],
      [11,10,18],
      [18,19,11],
      [9,1,5],
      [5,16,9],
      [16,5,0],
      [16,6,17],
      [6,16,0],
      [2,8,4],
      [10,4,8],
      [12,18,13],
      [18,12,19],
      [16,14,13],
      [8,9,13],
      [18,10,8],
      [16,13,9],
      [13,18,8],
      [7,11,19],
      [17,6,15],
      [19,12,15],
      [7,15,6],
      [7,19,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.174,-2.676],[3.916,4.312]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.84,0.72],[4.03,5.87,0.65],[6.88,8.71,0.65],[9.72,11.56,0.65],[12.57,14.4,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.04,
    sill: false,
    ledge: 3.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-185-amsterdam",
  name: "Admiralengracht 185",
  description: "De gevel aan de waterzijde is circa 7,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00141/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
