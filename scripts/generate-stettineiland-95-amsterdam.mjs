// Stettineiland 95 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012249563",
  origin: [120518.97,489786.88],
  groundHeight: 42.612,
  groundSamplePoints: [[1.022,4.615],[-4.727,-0.197]],
  groundNapM: -0.378,
  courts: 0,
  parts: [
  {
    vertices: [
      [5.543,-2.89,-0.55],
      [1.863,-5.968,-0.55],
      [-5.544,2.886,-0.55],
      [-1.866,5.965,-0.55],
      [4.014,-1.062,-0.55],
      [0.274,-4.068,-0.55],
      [-3.01,-0.143,-0.55],
      [0.672,2.931,-0.55],
      [0.672,2.931,14.964],
      [-1.866,5.965,11.382],
      [-3.01,-0.143,14.94],
      [0.274,-4.068,8.108],
      [0.274,-4.068,10.356],
      [-5.544,2.886,11.364],
      [1.863,-5.968,8.268],
      [5.543,-2.89,8.231],
      [3.15,-1.146,8.05],
      [3.15,-1.146,10.735],
      [4.014,-1.062,10.299],
      [4.014,-1.062,8.077],
    ],
    faces: [
      [4,0,1],
      [3,6,2],
      [6,3,7],
      [5,4,1],
      [6,7,5],
      [4,5,7],
      [3,9,7],
      [8,7,9],
      [11,6,5],
      [11,12,10],
      [6,11,10],
      [13,2,6],
      [6,10,13],
      [11,5,1],
      [1,14,11],
      [2,13,3],
      [9,3,13],
      [15,1,0],
      [1,15,14],
      [16,17,12],
      [12,11,16],
      [7,8,19],
      [19,4,7],
      [18,19,8],
      [18,16,19],
      [16,18,17],
      [4,19,0],
      [15,0,19],
      [10,8,9],
      [9,13,10],
      [10,12,17],
      [18,8,17],
      [10,17,8],
      [11,14,16],
      [19,16,15],
      [14,15,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.866,5.962],[-5.544,2.883]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.77,0.72],[3.96,5.69,0.65],[6.7,8.43,0.65],[9.44,11.17,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.81,
    sill: false,
    ledge: 3.29,
  },
];

await canalBuilding(survey, facades, {
  slug: "stettineiland-95-amsterdam",
  name: "Stettineiland 95",
  description: "De gevel aan de waterzijde is circa 4,8 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
