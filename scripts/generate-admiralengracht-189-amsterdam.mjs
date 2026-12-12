// Admiralengracht 189 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012100708",
  origin: [118851.51,487017.56],
  groundHeight: 43.322,
  groundSamplePoints: [[5.861,1.053],[6.177,-0.694],[5.545,2.799],[6.894,1.239]],
  groundNapM: 0.332,
  parts: [
  {
    vertices: [
      [5.165,-2.688,-0.55],
      [-3.913,-4.316,-0.55],
      [-5.167,2.672,-0.55],
      [3.902,4.299,-0.55],
      [0.491,-3.526,-0.55],
      [1.881,3.937,-0.55],
      [3.902,4.299,15.117],
      [1.881,3.937,12.236],
      [1.881,3.937,15.099],
      [5.165,-2.688,15.069],
      [-5.167,2.672,12.339],
      [-3.913,-4.316,12.422],
      [-0.953,0.182,15.048],
      [-0.953,0.182,12.323],
      [0.015,-0.773,12.325],
      [0.015,-0.773,15.047],
      [0.491,-3.526,12.358],
      [0.491,-3.526,15.028],
    ],
    faces: [
      [4,1,2],
      [0,5,3],
      [5,0,4],
      [5,4,2],
      [7,8,6],
      [3,5,7],
      [7,6,3],
      [3,6,9],
      [9,0,3],
      [10,2,1],
      [1,11,10],
      [12,13,14],
      [14,15,12],
      [8,7,13],
      [13,12,8],
      [2,10,7],
      [7,5,2],
      [16,1,4],
      [1,16,11],
      [15,14,16],
      [16,17,15],
      [16,4,0],
      [16,9,17],
      [9,16,0],
      [10,11,13],
      [13,7,10],
      [16,14,11],
      [13,11,14],
      [8,12,15],
      [9,6,8],
      [15,17,9],
      [9,8,15],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[5.164,-2.681],[3.901,4.306]],
    margin: 0.24,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,2.84,0.72],[4.03,5.87,0.65],[6.88,8.71,0.65],[9.72,11.55,0.65],[12.56,14.39,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 15.03,
    sill: false,
    ledge: 3.36,
  },
];

await canalBuilding(survey, facades, {
  slug: "admiralengracht-189-amsterdam",
  name: "Admiralengracht 189",
  description: "De gevel aan de waterzijde is circa 7,1 m breed met een uitstekende daklijst. Het model heeft 3 vensterassen en 5 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_26_10_36_44_00144/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
