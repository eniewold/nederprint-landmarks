// President Allendelaan 1 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012246311",
  origin: [116297.29,487171.19],
  groundHeight: 43.109,
  groundSamplePoints: [[-6.83,-4.844],[-7.499,-5.653],[-4.94,-6.405],[-5.609,-7.215]],
  groundNapM: 0.119,
  parts: [
  {
    vertices: [
      [7.96,2.437,-0.55],
      [-0.302,-8.487,-0.55],
      [-7.86,-2.24,-0.55],
      [0.127,8.347,-0.55],
      [-4.019,-5.415,-0.55],
      [4.081,5.364,-0.55],
      [-7.86,-2.24,2.984],
      [-4.019,-5.415,4.629],
      [-0.302,-8.487,2.917],
      [7.96,2.437,2.903],
      [4.081,5.364,4.63],
      [0.127,8.347,2.993],
    ],
    faces: [
      [0,1,4],
      [5,2,3],
      [4,5,0],
      [2,5,4],
      [6,2,4],
      [4,7,6],
      [0,9,1],
      [8,1,9],
      [8,4,1],
      [4,8,7],
      [5,10,9],
      [9,0,5],
      [6,3,2],
      [3,6,11],
      [3,11,5],
      [10,5,11],
      [7,8,9],
      [9,10,7],
      [6,7,10],
      [10,11,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[0.128,8.345],[-7.859,-2.241]],
    margin: 0.24,
    bays: 4,
    entrance: 2,
    storeys: [[0.53,2.48,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "president-allendelaan-1-amsterdam",
  name: "President Allendelaan 1",
  description: "De gevel aan de waterzijde is circa 13,26 m breed. Het model heeft 4 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2022/04/12/TMX7316010203-002508/pano_0004_000043/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
