// Falckstraat 14 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171725",
  origin: [121646.52,485933.63],
  groundHeight: 43.882,
  groundSamplePoints: [[1.754,-6.265],[0.144,-6.743],[3.364,-5.788],[2.052,-7.272]],
  groundNapM: 0.892,
  parts: [
  {
    vertices: [
      [-1.849,-5.924,-0.55],
      [-4.615,4.004,-0.55],
      [1.79,5.958,-0.55],
      [3.936,-1.501,-0.55],
      [4.591,-4.015,-0.55],
      [4.252,-2.717,-0.55],
      [-3.174,-1.167,-0.55],
      [1.87,5.679,-0.55],
      [3.936,-1.501,11.019],
      [1.87,5.679,10.949],
      [-3.174,-1.167,15.099],
      [-1.849,-5.924,11.077],
      [1.79,5.958,10.712],
      [-4.615,4.004,10.732],
      [4.591,-4.015,10.981],
      [4.252,-2.717,12.072],
      [4.252,-2.717,11.066],
      [3.282,-2.908,12.162],
      [-0.241,-0.262,15.082],
    ],
    faces: [
      [5,4,0],
      [7,1,2],
      [0,3,5],
      [3,0,6],
      [1,7,6],
      [3,6,7],
      [7,9,3],
      [8,3,9],
      [11,6,0],
      [6,11,10],
      [1,13,12],
      [12,2,1],
      [14,0,4],
      [0,14,11],
      [2,12,7],
      [9,7,12],
      [13,1,6],
      [6,10,13],
      [16,17,15],
      [3,8,5],
      [16,5,8],
      [16,15,14],
      [4,5,14],
      [16,14,5],
      [13,10,18],
      [9,12,13],
      [13,18,9],
      [18,17,8],
      [8,9,18],
      [16,8,17],
      [10,11,18],
      [17,18,11],
      [14,15,17],
      [14,17,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.827,5.834],[-4.615,4.002]],
    margin: 0.44,
    bays: 3,
    entrance: 1,
    storeys: [[0.53,4.07,0.515],[5.15,7.37,0.515],[8.27,10.5,0.515]],
    depth: 0.41,
    arch: 0.35,
    crown: 11.14,
    sill: true,
    ledge: 4.59,
  },
  {
    line: [[-1.85,-5.926],[4.59,-4.016]],
    margin: 0.44,
    bays: 3,
    entrance: -1,
    storeys: [[0.53,4.15,0.517],[5.23,7.54,0.517],[8.44,10.75,0.517]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "falckstraat-14-amsterdam",
  name: "Falckstraat 14 (Amsterdam)",
  description: "Falckstraat 14 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 3 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_07-34-51_00232/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000002863?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
