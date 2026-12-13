// Weteringstraat 24 (Amsterdam) in Amsterdam. RD-assen, lokale meters.
// Bewerkte geometrie © 3DBAG by tudelft3d and 3DGI (CC BY 4.0).
import { canalBuilding } from "./grachtenpand.mjs";

const survey = {
  id: "0363100012171981",
  origin: [121047.24,486084.61],
  groundHeight: 43.983,
  groundSamplePoints: [[4.189,-0.946],[4.479,0.366],[3.899,-2.258],[5.214,-1.173]],
  groundNapM: 0.993,
  parts: [
  {
    vertices: [
      [2.29,-3.285,-0.55],
      [-3.46,-1.974,-0.55],
      [-2.266,3.268,-0.55],
      [3.45,1.964,-0.55],
      [-0.403,-2.671,-0.55],
      [-3.069,-0.258,-0.55],
      [-0.597,2.887,-0.55],
      [0.767,2.575,-0.55],
      [-0.597,2.887,10.344],
      [-2.266,3.268,10.351],
      [-3.46,-1.974,8.205],
      [-0.403,-2.671,12.363],
      [-3.069,-0.258,8.162],
      [-3.069,-0.258,10.4],
      [0.767,2.575,12.198],
      [-1.359,-0.338,10.389],
      [3.45,1.964,8.397],
      [2.29,-3.285,8.548],
    ],
    faces: [
      [3,0,4],
      [4,1,5],
      [5,2,6],
      [4,7,3],
      [7,4,5],
      [7,5,6],
      [2,9,8],
      [8,6,2],
      [10,1,4],
      [4,11,10],
      [12,2,5],
      [12,13,9],
      [2,12,9],
      [6,8,7],
      [14,7,8],
      [13,12,15],
      [12,5,1],
      [1,10,12],
      [7,14,16],
      [16,3,7],
      [17,4,0],
      [4,17,11],
      [3,16,0],
      [17,0,16],
      [8,9,15],
      [13,15,9],
      [15,14,8],
      [15,12,10],
      [14,15,11],
      [15,10,11],
      [14,11,16],
      [17,16,11],
    ]
  }
  ],
};

// Meetlijnen met raamassen en vensterhoogten boven de straat.
const facades = [
  {
    line: [[2.291,-3.279],[3.451,1.969]],
    margin: 0.44,
    bays: 2,
    entrance: 0,
    storeys: [[0.53,3.22,0.582],[4.3,5.94,0.58],[6.84,8.48,0.58]],
    depth: 0.41,
    arch: 0.35,
    crown: 9.12,
    sill: true,
    ledge: 3.74,
  },
  {
    line: [[-2.265,3.272],[-3.46,-1.969]],
    margin: 0.44,
    bays: 2,
    entrance: -1,
    storeys: [[0.53,4.72,0.582],[5.8,8.21,0.58]],
    depth: 0.34,
    arch: 0,
    crown: null,
    sill: false,
    ledge: null,
  },
];

await canalBuilding(survey, facades, {
  slug: "weteringstraat-24-amsterdam",
  name: "Weteringstraat 24 (Amsterdam)",
  description: "Weteringstraat 24 in Amsterdam. 2 uitgewerkte gevels. De eerste gevel heeft 2 raamassen.",
  references: ["https://t1.data.amsterdam.nl/panorama/2025/360geo/recording_2025-07-14_05-25-22_00333/equirectangular/panorama_4000.jpg","https://api.data.amsterdam.nl/v1/bag/openbareruimtes/0363300000004863?volgnummer=2","https://docs.3dbag.nl/en/copyright/","https://creativecommons.org/licenses/by/4.0/"],
});
