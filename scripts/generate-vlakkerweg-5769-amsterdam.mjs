// Vlakkerweg 57–69 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012154828",
  origin: [121847.25,490848.03],
  groundHeight: 44.642,
  groundSamplePoints: [[4.476,5.72],[1.627,7.948],[5.122,6.547],[2.274,8.775]],
  groundNapM: 1.652,
  parts: [
  {
    vertices: [
      [9.339,0.196,-0.55],
      [2.564,-8.465,-0.55],
      [-0.591,-6.007,-0.55],
      [-1.665,-7.348,-0.55],
      [-6.697,-3.436,-0.55],
      [-5.622,-2.095,-0.55],
      [-8.838,0.434,-0.55],
      [-2.055,9.106,-0.55],
      [-1.665,-7.348,11.148],
      [-0.591,-6.007,11.145],
      [-8.838,0.434,11.168],
      [-5.622,-2.095,11.159],
      [-2.055,9.106,11.148],
      [2.564,-8.465,11.136],
      [9.339,0.196,11.115],
      [-6.697,-3.436,11.163],
    ],
    faces: [
      [0,1,2],
      [5,3,4],
      [5,6,7],
      [5,0,2],
      [3,5,2],
      [0,5,7],
      [2,9,3],
      [8,3,9],
      [11,6,5],
      [6,11,10],
      [12,7,6],
      [6,10,12],
      [0,14,1],
      [13,1,14],
      [13,2,1],
      [2,13,9],
      [11,5,4],
      [4,15,11],
      [8,4,3],
      [4,8,15],
      [7,12,14],
      [14,0,7],
      [9,13,14],
      [15,8,11],
      [12,10,11],
      [9,14,11],
      [9,11,8],
      [12,11,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[9.341,0.201],[-2.053,9.112]],
    margin: 0.24,
    bays: 6,
    entrance: 3,
    storeys: [[0.75,2.81,0.72],[3.9,5.44,0.65],[6.51,8.05,0.65],[9.17,10.72,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 11.08,
    sill: false,
    ledge: 3.11,
  },
];

await canalBuilding(survey, facades, {
  slug: "vlakkerweg-5769-amsterdam",
  name: "Vlakkerweg 57–69",
  description: "De gevel aan de waterzijde is circa 14,46 m breed met een uitstekende daklijst. Het model heeft 6 vensterassen en 4 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-09-15_12-05-19_00741/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
