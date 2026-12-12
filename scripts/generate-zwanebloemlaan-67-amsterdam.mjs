// Zwanebloemlaan 67 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012164037",
  origin: [128256.26,485240.9],
  groundHeight: 44.47,
  groundSamplePoints: [[5.7,6.472],[6.887,5.427],[4.512,7.517],[6.394,7.261]],
  groundNapM: 1.48,
  parts: [
  {
    vertices: [
      [-2.414,-7.562,-0.55],
      [-7.177,-3.382,-0.55],
      [2.433,7.546,-0.55],
      [7.183,3.366,-0.55],
      [-3.679,-6.452,-0.55],
      [-6.149,-2.214,-0.55],
      [7.183,3.366,9.163],
      [2.433,7.546,9.116],
      [-6.149,-2.214,6.034],
      [-7.177,-3.382,5.967],
      [-6.149,-2.214,9.083],
      [-2.414,-7.562,9.126],
      [-3.679,-6.452,5.969],
      [-3.787,-4.637,9.107],
      [-3.787,-4.637,6.024],
      [-3.679,-6.452,9.113],
    ],
    faces: [
      [4,3,0],
      [5,4,1],
      [3,5,2],
      [3,4,5],
      [2,7,3],
      [6,3,7],
      [9,5,1],
      [5,9,8],
      [8,2,5],
      [8,10,7],
      [2,8,7],
      [3,6,11],
      [11,0,3],
      [9,1,4],
      [4,12,9],
      [15,14,12],
      [14,15,13],
      [10,8,14],
      [14,13,10],
      [12,4,0],
      [12,11,15],
      [11,12,0],
      [9,12,14],
      [14,8,9],
      [7,10,13],
      [11,6,13],
      [13,15,11],
      [7,13,6],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[7.183,3.369],[2.433,7.549]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.81,0.72],[4.0,5.72,0.65],[6.73,8.44,0.65]],
    depth: 0.36,
    arch: 0,
    crown: 9.08,
    sill: false,
    ledge: 3.33,
  },
];

await canalBuilding(survey, facades, {
  slug: "zwanebloemlaan-67-amsterdam",
  name: "Zwanebloemlaan 67",
  description: "De gevel aan de waterzijde is circa 6,33 m breed met een uitstekende daklijst. Het model heeft 2 vensterassen en 3 bouwlagen aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2021/02/04/TMX7316010203-001992/pano_0001_000085/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
