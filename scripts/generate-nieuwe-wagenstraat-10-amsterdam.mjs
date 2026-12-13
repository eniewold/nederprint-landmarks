// Nieuwe Wagenstraat 10 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012176977",
  origin: [120693.35,488561.97],
  groundHeight: 43.657,
  groundSamplePoints: [[4.1,-3.827],[2.53,-5.516],[5.669,-2.139],[4.869,-4.542]],
  groundNapM: 0.667,
  parts: [
  {
    vertices: [
      [-6.258,-0.515,-0.55],
      [0.065,6.315,-0.55],
      [6.251,0.473,-0.55],
      [-0.027,-6.281,-0.55],
      [-3.228,2.758,-0.55],
      [2.962,3.579,-0.55],
      [-3.304,-3.248,-0.55],
      [-4.582,-2.065,-0.55],
      [0.065,6.315,11.806],
      [-3.228,2.758,11.7],
      [-3.228,2.758,14.049],
      [-1.603,1.311,14.166],
      [-6.258,-0.515,14.067],
      [-4.582,-2.065,14.189],
      [-3.304,-3.248,16.163],
      [2.962,3.579,16.322],
      [6.251,0.473,12.367],
      [-0.027,-6.281,12.259],
    ],
    faces: [
      [4,1,5],
      [6,2,3],
      [4,6,7],
      [7,0,4],
      [2,6,5],
      [5,6,4],
      [9,1,4],
      [1,9,8],
      [10,11,9],
      [9,4,0],
      [9,12,10],
      [12,9,0],
      [13,7,6],
      [6,14,13],
      [12,0,7],
      [7,13,12],
      [1,8,5],
      [15,5,8],
      [5,15,16],
      [16,2,5],
      [17,6,3],
      [6,17,14],
      [2,16,17],
      [17,3,2],
      [10,12,11],
      [13,11,12],
      [11,13,14],
      [8,9,11],
      [11,14,15],
      [15,8,11],
      [15,14,16],
      [17,16,14],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[-0.028,-6.285],[6.25,0.469]],
    margin: 0.44,
    bays: 4,
    entrance: 0,
    storeys: [[0.53,2.99,0.549],[4.18,6.13,0.549],[7.14,9.1,0.549],[10.11,12.06,0.549]],
    depth: 0.41,
    arch: 0,
    crown: 12.7,
    sill: false,
    ledge: 3.51,
  },
  {
    line: [[6.25,0.469],[0.064,6.312]],
    margin: 0.44,
    bays: 4,
    entrance: -1,
    storeys: [[0.53,3.06,0.507],[4.25,6.26,0.507],[7.27,9.29,0.507],[10.3,12.32,0.507]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "nieuwe-wagenstraat-10-amsterdam",
  name: "Nieuwe Wagenstraat 10 (Amsterdam)",
  description: "Nieuwe Wagenstraat 10 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 4 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-03_04-36-25_02123/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004686?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
