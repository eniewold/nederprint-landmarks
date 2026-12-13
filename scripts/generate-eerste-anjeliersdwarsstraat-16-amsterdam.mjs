// Eerste Anjeliersdwarsstraat 16 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012174319",
  origin: [120689.46,487910.64],
  groundHeight: 43.507,
  groundSamplePoints: [[-6.769,1.707],[-7.865,1.331],[-5.673,2.084],[-7.11,2.7]],
  groundNapM: 0.517,
  parts: [
  {
    vertices: [
      [-7.037,-4.638,-0.55],
      [-8.523,-0.31,-0.55],
      [-4.138,1.196,-0.55],
      [-3.976,0.725,-0.55],
      [7.42,4.639,-0.55],
      [8.83,0.812,-0.55],
      [-3.825,0.777,-0.55],
      [-2.621,-3.122,-0.55],
      [7.331,0.297,-0.55],
      [5.987,4.147,-0.55],
      [-8.523,-0.31,4.026],
      [-7.037,-4.638,3.985],
      [7.42,4.639,9.681],
      [5.987,4.147,12.345],
      [7.331,0.297,12.194],
      [8.83,0.812,9.406],
      [-3.976,0.725,4.325],
      [-4.138,1.196,4.329],
      [-3.825,0.777,4.335],
      [-3.825,0.777,12.55],
      [-2.621,-3.122,4.291],
      [-2.621,-3.122,12.402],
    ],
    faces: [
      [3,7,0],
      [3,1,2],
      [4,8,9],
      [8,4,5],
      [6,7,3],
      [1,3,0],
      [9,8,6],
      [7,6,8],
      [11,1,0],
      [1,11,10],
      [9,13,12],
      [12,4,9],
      [15,8,5],
      [8,15,14],
      [4,12,15],
      [15,5,4],
      [2,17,16],
      [16,3,2],
      [3,16,6],
      [18,6,16],
      [1,10,2],
      [17,2,10],
      [21,18,20],
      [18,21,19],
      [18,19,13],
      [9,6,18],
      [18,13,9],
      [20,7,8],
      [20,14,21],
      [14,20,8],
      [11,0,7],
      [7,20,11],
      [15,12,13],
      [13,14,15],
      [13,19,14],
      [21,14,19],
      [17,10,16],
      [20,18,16],
      [11,16,10],
      [11,20,16],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[8.829,0.799],[7.419,4.626]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.24,0.72],[4.43,6.57,0.65],[7.58,9.73,0.65]],
    depth: 0.41,
    arch: 0,
    crown: 10.37,
    sill: false,
    ledge: 3.76,
  },
];

await canalBuilding(survey, facades, {
  slug: "eerste-anjeliersdwarsstraat-16-amsterdam",
  name: "Eerste Anjeliersdwarsstraat 16 (Amsterdam)",
  description: "Eerste Anjeliersdwarsstraat 16 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_07-31-54_00640/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002529?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
