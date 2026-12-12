// Wethouder De Vriesplantsoen 52 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012099612",
  origin: [128132.86,478546.09],
  groundHeight: 42.114,
  groundSamplePoints: [[-1.519,8.391],[-1.017,8.392],[-2.021,8.39],[-1.521,9.441]],
  groundNapM: -0.876,
  parts: [
  {
    vertices: [
      [-2.491,-5.477,-0.55],
      [-2.52,7.028,-0.55],
      [-0.511,7.032,-0.55],
      [-0.508,4.844,-0.55],
      [0.243,4.127,-0.55],
      [2.859,4.127,-0.55],
      [2.859,-5.478,-0.55],
      [-0.204,4.553,-0.55],
      [-2.514,4.582,-0.55],
      [2.859,-2.01,-0.55],
      [-2.499,-2.001,-0.55],
      [2.859,4.127,2.859],
      [0.243,4.127,2.868],
      [-0.508,4.844,2.442],
      [-0.511,7.032,2.428],
      [-2.52,7.028,2.411],
      [-2.491,-5.477,5.493],
      [2.859,-5.478,5.49],
      [-2.499,-2.001,8.961],
      [2.859,-2.01,8.95],
      [-2.514,4.582,2.427],
      [-0.204,4.553,2.447],
    ],
    faces: [
      [4,5,9],
      [9,6,0],
      [4,8,7],
      [3,1,2],
      [10,4,9],
      [10,9,0],
      [1,3,8],
      [8,4,10],
      [7,8,3],
      [4,12,11],
      [11,5,4],
      [2,14,3],
      [13,3,14],
      [1,15,2],
      [14,2,15],
      [17,0,6],
      [0,17,16],
      [16,10,0],
      [10,16,18],
      [5,11,9],
      [19,9,11],
      [9,19,17],
      [17,6,9],
      [15,1,8],
      [8,20,15],
      [20,8,10],
      [10,18,20],
      [3,13,7],
      [21,7,13],
      [7,21,4],
      [12,4,21],
      [18,16,19],
      [17,19,16],
      [14,15,13],
      [20,21,13],
      [20,13,15],
      [19,11,12],
      [20,18,12],
      [12,21,20],
      [19,12,18],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.859,4.138],[0.242,4.139]],
    margin: 0.21,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,2.7,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "wethouder-de-vriesplantsoen-52-amsterdam",
  name: "Wethouder De Vriesplantsoen 52",
  description: "De gevel aan de waterzijde is circa 2,62 m breed. Het model heeft 1 vensteras en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2019/06/03/TMX7316010203-001210/pano_0001_003631/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
