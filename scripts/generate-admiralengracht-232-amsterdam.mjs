// Admiralengracht 232 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012146475",
  origin: [118852.73,487407.11],
  groundHeight: 43.529,
  groundSamplePoints: [[-6.664,-1.202],[-6.387,-2.742],[-6.941,0.339],[-7.697,-1.388]],
  groundNapM: 0.539,
  parts: [
  {
    vertices: [
      [5.899,-2.132,-0.55],
      [-4.78,-4.052,-0.55],
      [-5.889,2.111,-0.55],
      [4.791,4.03,-0.55],
      [1.505,3.439,-0.55],
      [2.801,-2.688,-0.55],
      [-2.023,-3.557,-0.55],
      [-3.1,2.611,-0.55],
      [-0.83,3.019,-0.55],
      [0.2,-3.156,-0.55],
      [4.791,4.03,12.226],
      [1.505,3.439,12.308],
      [-0.83,3.019,14.693],
      [-3.1,2.611,17.348],
      [5.899,-2.132,12.262],
      [-5.889,2.111,14.138],
      [-4.78,-4.052,14.171],
      [2.801,-2.688,12.339],
      [1.505,3.439,14.537],
      [-2.023,-3.557,17.344],
      [0.2,-3.156,14.744],
      [2.801,-2.688,14.571],
    ],
    faces: [
      [6,1,2],
      [5,4,3],
      [3,0,5],
      [7,6,2],
      [9,4,5],
      [4,9,8],
      [6,7,9],
      [8,9,7],
      [4,11,10],
      [10,3,4],
      [7,13,12],
      [12,8,7],
      [3,10,0],
      [14,0,10],
      [15,2,1],
      [1,16,15],
      [14,5,0],
      [5,14,17],
      [8,12,11],
      [11,4,8],
      [18,11,12],
      [2,15,7],
      [13,7,15],
      [20,6,9],
      [6,20,19],
      [16,1,6],
      [6,19,16],
      [11,18,17],
      [21,17,18],
      [17,9,5],
      [17,21,20],
      [9,17,20],
      [12,13,20],
      [19,20,13],
      [15,19,13],
      [19,15,16],
      [14,10,17],
      [11,17,10],
      [18,12,20],
      [20,21,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-5.889,2.118],[-4.781,-4.044]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.78,0.72],[3.97,5.73,0.65],[6.74,8.51,0.65],[9.52,11.29,0.65],[12.3,14.07,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 14.71,
    sill: false,
    ledge: 3.3,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-232-amsterdam",
  name: "Admiralengracht 232",
  description: "De gevel aan de waterzijde is circa 6,26 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_09_12_44_00234/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
