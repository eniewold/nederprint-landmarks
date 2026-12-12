// Cromme Camp 16 in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012090703",
  origin: [115065.9,485957.32],
  groundHeight: 42.211,
  groundSamplePoints: [[1.425,-4.481],[2.924,-4.0],[-0.075,-4.963],[1.746,-5.481]],
  groundNapM: -0.779,
  parts: [
  {
    vertices: [
      [-4.042,2.227,-0.55],
      [2.005,4.17,-0.55],
      [4.012,-2.227,-0.55],
      [-1.986,-4.152,-0.55],
      [-3.011,-0.973,-0.55],
      [3.013,0.958,-0.55],
      [-4.042,2.227,2.917],
      [-3.011,-0.973,5.18],
      [2.005,4.17,2.917],
      [3.013,0.958,5.183],
      [-1.986,-4.152,2.917],
      [4.012,-2.227,2.923],
    ],
    faces: [
      [5,0,1],
      [4,5,2],
      [2,3,4],
      [0,5,4],
      [6,0,4],
      [4,7,6],
      [0,6,8],
      [8,1,0],
      [1,8,5],
      [9,5,8],
      [10,4,3],
      [4,10,7],
      [10,3,2],
      [2,11,10],
      [5,9,11],
      [11,2,5],
      [6,7,9],
      [9,8,6],
      [7,10,11],
      [11,9,7],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-1.987,-4.159],[4.011,-2.233]],
    margin: 0.24,
    bays: 2,
    entrance: 1,
    storeys: [[0.53,2.59,0.72]],
    depth: 0.36,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "cromme-camp-16-amsterdam",
  name: "Cromme Camp 16",
  description: "De gevel aan de waterzijde is circa 6,3 m breed. Het model heeft 2 vensterassen en 1 bouwlaag aan deze zijde.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/2025_09_23_10_57_25_00975/equirectangular/panorama_4000.jpg","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
