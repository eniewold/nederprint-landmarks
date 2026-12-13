// Warmoesstraat 31 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171334",
  origin: [121744.83,487643.24],
  groundHeight: 45.088,
  groundSamplePoints: [[-9.103,5.329],[-8.398,6.171],[-9.809,4.488],[-9.908,6.004]],
  groundNapM: 2.098,
  parts: [
  {
    vertices: [
      [9.226,-2.616,-0.55],
      [6.988,-6.292,-0.55],
      [-8.932,2.48,-0.55],
      [-8.644,2.97,-0.55],
      [-9.106,3.232,-0.55],
      [-6.801,6.009,-0.55],
      [-6.657,6.147,-0.55],
      [8.198,-4.304,-0.55],
      [-7.803,4.803,-0.55],
      [9.226,-2.616,8.786],
      [-6.657,6.147,9.056],
      [-8.932,2.48,7.751],
      [6.988,-6.292,8.152],
      [-6.801,6.009,9.31],
      [8.198,-4.304,11.409],
      [-8.644,2.97,8.546],
      [-9.106,3.232,8.544],
      [-7.803,4.803,11.359],
    ],
    faces: [
      [3,1,2],
      [3,4,8],
      [3,5,6],
      [6,0,7],
      [1,3,7],
      [5,3,8],
      [6,7,3],
      [6,10,9],
      [9,0,6],
      [11,2,1],
      [1,12,11],
      [5,13,10],
      [10,6,5],
      [7,14,12],
      [12,1,7],
      [11,3,2],
      [3,11,15],
      [16,4,3],
      [3,15,16],
      [16,8,4],
      [8,16,17],
      [13,5,8],
      [8,17,13],
      [0,9,7],
      [14,7,9],
      [15,17,16],
      [15,11,12],
      [12,17,15],
      [17,12,14],
      [10,13,14],
      [14,9,10],
      [17,14,13],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-6.658,6.145],[-9.48,2.779]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.53,3.39,0.72],[4.47,6.23,0.58],[7.13,8.88,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.52,
    sill: true,
    ledge: 3.91,
  },
  {
    line: [[6.988,-6.294],[9.225,-2.618]],
    margin: 0.44,
    bays: 1,
    entrance: -1,
    storeys: [[0.53,3.35,0.72],[4.43,6.16,0.58],[7.06,8.78,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "warmoesstraat-31-amsterdam",
  name: "Warmoesstraat 31 (Amsterdam)",
  description: "Warmoesstraat 31 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-30_05-16-46_01823/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004817?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
