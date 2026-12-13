// Willemsstraat 165 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012172758",
  origin: [120586.9,488217.09],
  groundHeight: 43.254,
  groundSamplePoints: [[-0.948,3.974],[0.292,4.272],[-2.188,3.677],[-1.193,4.995]],
  groundNapM: 0.264,
  parts: [
  {
    vertices: [
      [-3.115,2.067,-0.55],
      [1.846,3.257,-0.55],
      [3.05,-1.798,-0.55],
      [2.904,-1.837,-0.55],
      [2.958,-2.105,-0.55],
      [-1.848,-3.244,-0.55],
      [-2.532,-0.377,-0.55],
      [2.429,0.81,-0.55],
      [-3.115,2.067,8.152],
      [-2.532,-0.377,11.722],
      [-1.848,-3.244,7.648],
      [1.846,3.257,8.183],
      [2.429,0.81,11.756],
      [2.904,-1.837,8.044],
      [3.05,-1.798,8.051],
      [2.958,-2.105,7.667],
    ],
    faces: [
      [3,5,6],
      [7,0,1],
      [3,7,2],
      [5,3,4],
      [0,7,6],
      [7,3,6],
      [8,0,6],
      [6,9,8],
      [10,6,5],
      [6,10,9],
      [0,8,1],
      [11,1,8],
      [1,11,7],
      [12,7,11],
      [13,3,2],
      [2,14,13],
      [3,13,15],
      [15,4,3],
      [7,12,14],
      [14,2,7],
      [10,5,4],
      [4,15,10],
      [8,9,11],
      [12,11,9],
      [10,15,13],
      [13,14,12],
      [12,9,10],
      [10,13,12],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.847,3.256],[-3.114,2.067]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.12,0.555],[4.2,5.77,0.555],[6.67,8.23,0.555]],
    depth: 0.41,
    arch: 0.35,
    crown: 8.87,
    sill: true,
    ledge: 3.64,
  },
  {
    line: [[-1.848,-3.245],[3.115,-2.068]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.47,0.555],[5.55,7.7,0.555]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "willemsstraat-165-amsterdam",
  name: "Willemsstraat 165 (Amsterdam)",
  description: "Willemsstraat 165 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-16_03-46-32_00203/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004915?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
