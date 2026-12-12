// Admiralengracht 199 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012076734",
  origin: [118845.22,487052.5],
  groundHeight: 43.385,
  groundSamplePoints: [[5.84,1.047],[6.156,-0.699],[5.524,2.794],[6.873,1.234]],
  groundNapM: 0.395,
  parts: [
  {
    vertices: [
      [5.144,-2.692,-0.55],
      [-3.892,-4.314,-0.55],
      [-5.147,2.675,-0.55],
      [3.881,4.294,-0.55],
      [-1.756,-3.93,-0.55],
      [-0.087,3.582,-0.55],
      [-0.087,3.582,12.385],
      [-5.147,2.675,12.444],
      [3.881,4.294,15.026],
      [-0.087,3.582,15.081],
      [-3.892,-4.314,12.356],
      [-1.756,-3.93,12.331],
      [-1.494,-2.75,15.203],
      [-1.494,-2.75,12.339],
      [-1.756,-3.93,15.226],
      [5.144,-2.692,15.132],
      [-1.134,-1.131,12.351],
      [-1.134,-1.131,15.172],
      [-0.057,-1.811,12.33],
      [-0.057,-1.811,15.172],
    ],
    faces: [
      [4,1,2],
      [5,3,0],
      [5,4,2],
      [4,5,0],
      [2,7,6],
      [6,5,2],
      [6,9,8],
      [3,5,6],
      [6,8,3],
      [11,1,4],
      [1,11,10],
      [12,13,11],
      [11,14,12],
      [3,8,0],
      [15,0,8],
      [10,2,1],
      [2,10,7],
      [11,4,0],
      [11,15,14],
      [15,11,0],
      [9,6,16],
      [16,17,9],
      [19,16,18],
      [16,19,17],
      [13,12,19],
      [19,18,13],
      [10,11,13],
      [6,7,16],
      [13,18,16],
      [7,10,16],
      [13,16,10],
      [9,17,19],
      [15,8,19],
      [12,14,19],
      [9,19,8],
      [15,19,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.143,-2.686],[3.88,4.3]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.84,0.72],[4.03,5.86,0.65],[6.87,8.69,0.65],[9.7,11.53,0.65],[12.54,14.37,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.01,
    sill: false,
    ledge: 3.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-199-amsterdam",
  name: "Admiralengracht 199",
  description: "De gevel aan de waterzijde is circa 7,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00151/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
