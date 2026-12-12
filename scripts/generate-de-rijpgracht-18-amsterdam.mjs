// De Rijpgracht 18 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012103314",
  origin: [119175.21,487891.67],
  groundHeight: 43.499,
  groundSamplePoints: [[1.383,-6.036],[-0.16,-6.433],[2.926,-5.639],[1.645,-7.053]],
  groundNapM: 0.509,
  parts: [
  {
    vertices: [
      [-4.123,4.02,-0.55],
      [2.099,5.391,-0.55],
      [4.132,-3.934,-0.55],
      [0.079,-4.823,-0.55],
      [0.127,-5.048,-0.55],
      [-2.041,-5.522,-0.55],
      [2.596,3.111,-0.55],
      [3.084,0.871,-0.55],
      [-3.138,-0.492,-0.55],
      [-3.834,2.697,-0.55],
      [2.596,3.111,11.699],
      [2.596,3.111,9.739],
      [-3.834,2.697,9.561],
      [-3.834,2.697,11.177],
      [-3.138,-0.492,12.893],
      [-2.041,-5.522,9.986],
      [0.127,-5.048,9.99],
      [0.079,-4.823,10.12],
      [2.099,5.391,9.562],
      [-4.123,4.02,9.458],
      [4.132,-3.934,10.128],
      [3.084,0.871,12.905],
    ],
    faces: [
      [8,7,3],
      [7,2,3],
      [3,4,5],
      [9,0,1],
      [7,8,6],
      [3,5,8],
      [6,9,1],
      [9,6,8],
      [12,13,11],
      [10,11,13],
      [12,9,8],
      [12,14,13],
      [14,12,8],
      [15,5,4],
      [4,16,15],
      [3,17,16],
      [16,4,3],
      [0,19,1],
      [18,1,19],
      [17,3,2],
      [2,20,17],
      [7,21,20],
      [20,2,7],
      [19,0,9],
      [9,12,19],
      [11,10,21],
      [7,6,11],
      [11,21,7],
      [15,8,5],
      [8,15,14],
      [1,18,6],
      [11,6,18],
      [13,14,10],
      [21,10,14],
      [20,21,17],
      [15,16,17],
      [14,17,21],
      [14,15,17],
      [19,12,18],
      [11,18,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-2.04,-5.523],[4.133,-3.934]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,3.21,0.72],[4.4,6.51,0.65],[7.52,9.63,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 10.27,
    sill: false,
    ledge: 3.73,
  },
];

await canalBuilding(survey, facades, {
  slug: "de-rijpgracht-18-amsterdam",
  name: "De Rijpgracht 18",
  description: "De gevel aan de waterzijde is circa 6,37 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_07_41_39_00425/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
