// Czaar Peterstraat 153 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012185399",
  origin: [123899.24,487105.53],
  groundHeight: 43.936,
  groundSamplePoints: [[3.969,-3.894],[3.209,-4.647],[4.729,-3.14],[4.708,-4.639]],
  groundNapM: 0.946,
  parts: [
  {
    vertices: [
      [1.499,-4.44,-0.55],
      [-4.871,1.958,-0.55],
      [-3.709,3.111,-0.55],
      [-2.977,2.374,-0.55],
      [-1.1,4.236,-0.55],
      [4.538,-1.427,-0.55],
      [-4.356,1.44,-0.55],
      [-2.505,2.842,-0.55],
      [3.139,-2.815,-0.55],
      [-2.977,2.374,12.917],
      [-3.709,3.111,12.833],
      [-2.505,2.842,12.923],
      [-4.871,1.958,12.82],
      [-4.356,1.44,12.879],
      [-2.505,2.842,16.748],
      [-2.332,2.668,12.943],
      [-2.332,2.668,16.746],
      [-1.1,4.236,13.791],
      [1.499,-4.44,13.302],
      [3.139,-2.815,16.676],
      [4.538,-1.427,13.73],
      [-4.356,1.44,13.388],
    ],
    faces: [
      [2,6,1],
      [6,2,3],
      [8,4,5],
      [3,8,0],
      [6,3,0],
      [4,8,7],
      [7,8,3],
      [2,10,3],
      [9,3,10],
      [3,9,7],
      [11,7,9],
      [1,12,2],
      [10,2,12],
      [12,1,6],
      [6,13,12],
      [14,11,15],
      [15,16,14],
      [11,14,17],
      [4,7,11],
      [11,17,4],
      [18,0,8],
      [8,19,18],
      [4,17,20],
      [20,5,4],
      [20,8,5],
      [8,20,19],
      [13,21,15],
      [16,15,21],
      [13,6,0],
      [13,18,21],
      [18,13,0],
      [14,16,17],
      [20,17,16],
      [19,20,16],
      [10,12,13],
      [15,11,9],
      [9,10,13],
      [13,15,9],
      [16,18,19],
      [18,16,21],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[1.499,-4.442],[4.538,-1.428]],
    margin: 0.44,
    bays: 1,
    entrance: 0,
    storeys: [[0.25,3.71,0.72],[4.79,7.11,0.58],[8.01,10.33,0.58],[11.23,13.55,0.58]],
    depth: 0.41,
    arch: 0,
    crown: 14.47,
    sill: true,
    ledge: 4.51,
  },
];

await canalBuilding(survey, facades, {
  slug: "czaar-peterstraat-153-amsterdam",
  name: "Czaar Peterstraat 153 (Amsterdam)",
  description: "Czaar Peterstraat 153 in Amsterdam. 1 uitgewerkte gevel. De eerste gevel heeft 1 raamas.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-06-19_09-55-15_00026/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000003178?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
